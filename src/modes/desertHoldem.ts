// Desert Hold'em: heads-up Hold'em against the dealer (Ante + Blind, Play bets of 4x / 3x / 2x / 1x).
// Pure, deterministic logic, no rendering. Shared by the app and scripts/test-desertholdem.mjs.
//
// Round:
//   1. Player posts equal Ante and Blind (1 unit each) + optional Mesa Trips side bet (1 unit).
//      The deal also keeps enough chips for the biggest Play bet (4x Ante), so every bet is always possible.
//   2. Player gets 2 hole cards face up, dealer gets 2 hole cards face down, 5 community cards face down in the middle.
//   3. Preflop (0 community cards): BET 4x, BET 3x or CHECK. A bet reveals everything -> showdown. CHECK reveals the Flop.
//   4. Flop (3 community cards): BET 2x or CHECK. BET 2x reveals Turn + River -> showdown. CHECK reveals Turn + River.
//   5. River (5 community cards): BET 1x or FOLD. FOLD forfeits Ante and Blind; Mesa Trips still pays if the player's
//      best 5-card hand is Three of a Kind or better (player-friendly house rule for this table, documented).
//   6. Showdown: best 5 of 7 cards each.
//      Dealer qualifies with a Pair or better.
//        player wins: Play 1:1, Ante 1:1, Blind per the Blind paytable (else push)
//        tie:         Ante, Blind, Play push
//        dealer wins: Ante, Blind, Play lose
//      Dealer does not qualify (high card): Ante pushes whatever happens; Play and Blind settle against the dealer.
//      Blind paytable (only when the player wins): Royal Flush 500:1, Straight Flush 50:1, Four of a Kind 10:1,
//        Full House 3:1, Flush 3:2, Straight 1:1, otherwise push.
//      Mesa Trips (independent of the dealer, pays even on a fold): Royal Flush 50:1, Straight Flush 40:1,
//        Four of a Kind 30:1, Full House 8:1, Flush 6:1, Straight 5:1, Three of a Kind 3:1.
// Payouts are "odds : 1": a winning bet returns its stake plus odds x stake. A push returns the stake.
import { money, newDeck, rankLabel, rankShort, shuffle, START_BANKROLL, type Card } from '../rules';

export type HCategory = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
// high card, pair, two pair, trips, straight, flush, full house, quads, straight flush, royal flush
export const H_CATEGORY_NAMES = ['High Card', 'One Pair', 'Two Pair', 'Three of a Kind', 'Straight', 'Flush', 'Full House', 'Four of a Kind', 'Straight Flush', 'Royal Flush'] as const;

export interface HHand {
  category: HCategory;
  name: string;
  keys: number[];  // tiebreak keys, most significant first
  score: number;   // packed category + 5 keys (4 bits each); higher = better, equal = tie
  cards: Card[];   // the 5 cards that make the hand
}

function pack(category: number, keys: number[]): number {
  let s = category;
  for (let i = 0; i < 5; i++) s = s * 16 + (keys[i] ?? 0);
  return s;
}
const plural = (r: number) => (r === 6 ? '6s' : rankLabel(r) + 's');

// Highest straight from a rank bitmask (bit r set = rank r present), 0 if none. A-2-3-4-5 (wheel) returns 5.
function straightHighMask(m: number): number {
  for (let hi = 14; hi >= 6; hi--) {
    const need = 0b11111 << (hi - 4);
    if ((m & need) === need) return hi;
  }
  const wheel = (1 << 14) | (1 << 5) | (1 << 4) | (1 << 3) | (1 << 2);
  return (m & wheel) === wheel ? 5 : 0;
}
function straightHigh(ranks: Set<number>): number {
  let m = 0;
  for (const r of ranks) m |= 1 << r;
  return straightHighMask(m);
}

// Evaluate exactly 5 cards.
export function evaluate5(cards: Card[]): HHand {
  if (cards.length !== 5) throw new Error('need 5 cards');
  const r = cards.map((c) => c.rank).sort((a, b) => b - a);
  const flush = cards.every((c) => c.suit === cards[0].suit);
  const counts = new Map<number, number>();
  for (const x of r) counts.set(x, (counts.get(x) ?? 0) + 1);
  // groups sorted by count, then rank
  const groups = [...counts.entries()].sort((a, b) => b[1] - a[1] || b[0] - a[0]);
  const sh = counts.size === 5 ? straightHigh(new Set(r)) : 0;
  const mk = (category: HCategory, keys: number[], name: string): HHand => ({ category, name, keys, score: pack(category, keys), cards: [...cards] });

  if (flush && sh) {
    if (sh === 14) return mk(9, [14], 'Royal Flush');
    return mk(8, [sh], 'Straight Flush, ' + rankLabel(sh) + ' high' + (sh === 5 ? ' (A-5)' : ''));
  }
  if (groups[0][1] === 4) return mk(7, [groups[0][0], groups[1][0]], 'Four of a Kind, ' + plural(groups[0][0]));
  if (groups[0][1] === 3 && groups[1][1] === 2) return mk(6, [groups[0][0], groups[1][0]], 'Full House, ' + plural(groups[0][0]) + ' over ' + plural(groups[1][0]));
  if (flush) return mk(5, r, 'Flush, ' + rankLabel(r[0]) + ' high');
  if (sh) return mk(4, [sh], 'Straight, ' + rankLabel(sh) + ' high' + (sh === 5 ? ' (A-5)' : ''));
  if (groups[0][1] === 3) return mk(3, [groups[0][0], groups[1][0], groups[2][0]], 'Three of a Kind, ' + plural(groups[0][0]));
  if (groups[0][1] === 2 && groups[1][1] === 2) return mk(2, [groups[0][0], groups[1][0], groups[2][0]], 'Two Pair, ' + plural(groups[0][0]) + ' and ' + plural(groups[1][0]));
  if (groups[0][1] === 2) return mk(1, [groups[0][0], groups[1][0], groups[2][0], groups[3][0]], 'Pair of ' + plural(groups[0][0]));
  return mk(0, r, rankLabel(r[0]) + ' high');
}

// Fast direct best-5-of-N score (no allocation-heavy combinations). Returns the packed score.
const RC = new Int8Array(15);
const SM = new Int32Array(4);   // rank mask per suit
const SN = new Int8Array(4);    // card count per suit
const SUIT_IX: Record<string, number> = { S: 0, H: 1, D: 2, C: 3 };
export function bestScore(cards: Card[]): number {
  RC.fill(0); SM.fill(0); SN.fill(0);
  let all = 0;
  for (let i = 0; i < cards.length; i++) {
    const c = cards[i], s = SUIT_IX[c.suit];
    RC[c.rank]++;
    SM[s] |= 1 << c.rank;
    SN[s]++;
    all |= 1 << c.rank;
  }
  // flush / straight flush
  let fs = -1;
  for (let s = 0; s < 4; s++) if (SN[s] >= 5) fs = s;
  if (fs >= 0) {
    const sf = straightHighMask(SM[fs]);
    if (sf) return pack(sf === 14 ? 9 : 8, [sf]);
  }
  let quad = 0, trip = 0, trip2 = 0, pair = 0, pair2 = 0;
  for (let r = 14; r >= 2; r--) {
    const n = RC[r];
    if (n === 4) { if (!quad) quad = r; }
    else if (n === 3) { if (!trip) trip = r; else if (!trip2) trip2 = r; }
    else if (n === 2) { if (!pair) pair = r; else if (!pair2) pair2 = r; }
  }
  const topKickers = (exclude: number[], count: number) => {
    const out: number[] = [];
    for (let r = 14; r >= 2 && out.length < count; r--) if (RC[r] > 0 && !exclude.includes(r)) out.push(r);
    return out;
  };
  if (quad) return pack(7, [quad, topKickers([quad], 1)[0]]);
  if (trip && (trip2 || pair)) return pack(6, [trip, Math.max(trip2, pair)]);
  if (fs >= 0) {
    const ks: number[] = [];
    for (let r = 14; r >= 2 && ks.length < 5; r--) if (SM[fs] & (1 << r)) ks.push(r);
    return pack(5, ks);
  }
  const st = straightHighMask(all);
  if (st) return pack(4, [st]);
  if (trip) return pack(3, [trip, ...topKickers([trip], 2)]);
  if (pair && pair2) return pack(2, [pair, pair2, topKickers([pair, pair2], 1)[0]]);
  if (pair) return pack(1, [pair, ...topKickers([pair], 3)]);
  return pack(0, topKickers([], 5));
}

function nameFor(category: HCategory, k: number[]): string {
  switch (category) {
    case 9: return 'Royal Flush';
    case 8: return 'Straight Flush, ' + rankLabel(k[0]) + ' high' + (k[0] === 5 ? ' (A-5)' : '');
    case 7: return 'Four of a Kind, ' + plural(k[0]);
    case 6: return 'Full House, ' + plural(k[0]) + ' over ' + plural(k[1]);
    case 5: return 'Flush, ' + rankLabel(k[0]) + ' high';
    case 4: return 'Straight, ' + rankLabel(k[0]) + ' high' + (k[0] === 5 ? ' (A-5)' : '');
    case 3: return 'Three of a Kind, ' + plural(k[0]);
    case 2: return 'Two Pair, ' + plural(k[0]) + ' and ' + plural(k[1]);
    case 1: return 'Pair of ' + plural(k[0]);
    default: return rankLabel(k[0]) + ' high';
  }
}

// Best 5-card hand out of 5, 6 or 7 cards.
export function evaluateBest(cards: Card[]): HHand {
  if (cards.length === 5) return evaluate5(cards);
  if (cards.length < 5 || cards.length > 7) throw new Error('need 5 to 7 cards');
  const score = bestScore(cards);
  let best: Card[] = [];
  const idx = [0, 0, 0, 0, 0];
  const n = cards.length;
  outer: for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) for (let d = c + 1; d < n; d++) for (let e = d + 1; e < n; e++) {
    const five = [cards[a], cards[b], cards[c], cards[d], cards[e]];
    if (evaluate5(five).score === score) { best = five; break outer; }
  }
  void idx;
  const category = Math.floor(score / 1048576) as HCategory;
  const keys: number[] = [];
  let rest = score % 1048576;
  for (let i = 0; i < 5; i++) { keys.unshift(rest % 16); rest = Math.floor(rest / 16); }
  while (keys.length > 1 && keys[keys.length - 1] === 0) keys.pop();
  return { category, name: nameFor(category, keys), keys, score, cards: best };
}

// > 0 if a beats b, < 0 if b beats a, 0 on a tie (suits never break ties)
export function compareH(a: HHand, b: HHand): number { return a.score - b.score; }

export const dealerQualifiesH = (dealer: HHand) => dealer.category >= 1;

// Blind odds when the player wins (0 = push)
export function blindOdds(player: HHand): number {
  switch (player.category) {
    case 9: return 500;
    case 8: return 50;
    case 7: return 10;
    case 6: return 3;
    case 5: return 1.5;
    case 4: return 1;
    default: return 0;
  }
}
// Mesa Trips odds (0 = loses)
export function mesaTripsOdds(player: HHand): number {
  switch (player.category) {
    case 9: return 50;
    case 8: return 40;
    case 7: return 30;
    case 6: return 8;
    case 5: return 6;
    case 4: return 5;
    case 3: return 3;
    default: return 0;
  }
}

export type HOutcome = 'fold' | 'player-wins' | 'tie' | 'dealer-wins';

export interface HSettlement {
  outcome: HOutcome;
  playerHand: HHand;
  dealerHand: HHand;
  dealerQualified: boolean;
  anteReturned: number;
  blindReturned: number;
  playReturned: number;
  blindOdds: number;     // odds paid on the Blind (0 = push or lost)
  tripsOdds: number;
  tripsReturned: number;
  returned: number;
  text: string;
}

export function settleDesertHoldem(player: Card[], dealer: Card[], board: Card[], ante: number, blind: number, play: number, trips: number, folded: boolean): HSettlement {
  const ph = evaluateBest([...player, ...board]);
  const dh = evaluateBest([...dealer, ...board]);
  const qualified = dealerQualifiesH(dh);
  let outcome: HOutcome;
  let anteReturned = 0, blindReturned = 0, playReturned = 0, bOdds = 0, tripsOdds = 0, tripsReturned = 0;

  if (trips > 0) {
    tripsOdds = mesaTripsOdds(ph);
    tripsReturned = tripsOdds > 0 ? trips * (tripsOdds + 1) : 0;
  }
  if (folded) {
    outcome = 'fold';
  } else {
    const c = compareH(ph, dh);
    if (c > 0) {
      outcome = 'player-wins';
      anteReturned = qualified ? ante * 2 : ante; // dealer high card: ante pushes
      playReturned = play * 2;
      bOdds = blindOdds(ph);
      blindReturned = bOdds > 0 ? blind * (bOdds + 1) : blind;
    } else if (c === 0) {
      outcome = 'tie';
      anteReturned = ante; blindReturned = blind; playReturned = play;
    } else {
      outcome = 'dealer-wins';
      anteReturned = qualified ? 0 : ante; // dealer high card: ante pushes
    }
  }
  const returned = anteReturned + blindReturned + playReturned + tripsReturned;
  const s: HSettlement = { outcome, playerHand: ph, dealerHand: dh, dealerQualified: qualified, anteReturned, blindReturned, playReturned, blindOdds: bOdds, tripsOdds, tripsReturned, returned, text: '' };
  s.text = settlementText(s, ante, blind, play, trips);
  return s;
}

const fmtOdds = (o: number) => (o === 1.5 ? '3:2' : o + ':1');

function settlementText(s: HSettlement, ante: number, blind: number, play: number, trips: number): string {
  const parts: string[] = [];
  if (s.outcome === 'fold') {
    parts.push('folded · ante + blind −' + money(ante + blind));
  } else {
    parts.push(s.outcome === 'player-wins' ? 'you win' : s.outcome === 'tie' ? 'tie, push' : 'dealer wins');
    if (!s.dealerQualified) parts.push('dealer does not qualify (' + s.dealerHand.name.toLowerCase() + '), ante push');
    parts.push('you: ' + s.playerHand.name.toLowerCase());
    parts.push('dealer: ' + s.dealerHand.name.toLowerCase());
    if (s.outcome === 'player-wins') {
      parts.push(s.blindOdds > 0 ? 'blind ' + fmtOdds(s.blindOdds) : 'blind push');
    }
  }
  if (trips > 0) parts.push(s.tripsOdds > 0 ? 'mesa trips ' + s.tripsOdds + ':1 +' + money(s.tripsReturned) : 'mesa trips −' + money(trips));
  void play;
  return parts.join(' · ');
}

export type HPhase = 'betting' | 'preflop' | 'flop' | 'river' | 'showdown';
export type HStreet = 'preflop' | 'flop' | 'river';

export class DesertHoldemGame {
  bankroll = START_BANKROLL;
  unit = 25;
  tripsOn = false;
  phase: HPhase = 'betting';
  player: Card[] = [];
  dealer: Card[] = [];
  board: Card[] = [];
  revealed = 0;          // community cards face up: 0, 3 or 5
  ante = 0;
  blind = 0;
  play = 0;
  playMult = 0;          // 4, 3, 2 or 1
  trips = 0;
  folded = false;
  result: HSettlement | null = null;
  rigged: Card[] | null = null; // test hook: [p1, p2, d1, d2, b1, b2, b3, b4, b5]
  message = 'pick a chip and press deal';
  roundStart = START_BANKROLL;

  get tripsWager(): number { return this.tripsOn ? this.unit : 0; }
  get postedCost(): number { return this.unit * 2 + this.tripsWager; }
  get dealCost(): number { return this.postedCost + this.unit * 4; }
  get canDeal(): boolean { return this.phase === 'betting' && this.bankroll >= this.dealCost; }
  get needsRebuy(): boolean { return (this.phase === 'betting' || this.phase === 'showdown') && this.bankroll < 5; }
  get deciding(): boolean { return this.phase === 'preflop' || this.phase === 'flop' || this.phase === 'river'; }
  get roundNet(): number { return this.bankroll - this.roundStart; }
  get inPlay(): number { return this.ante + this.blind + this.play + this.trips; }

  // legal bet multipliers on the current street
  betOptions(): number[] {
    if (this.phase === 'preflop') return [4, 3];
    if (this.phase === 'flop') return [2];
    if (this.phase === 'river') return [1];
    return [];
  }
  canBet(mult: number): boolean { return this.betOptions().includes(mult) && this.bankroll >= this.ante * mult; }

  setUnit(u: number): boolean {
    if (this.phase !== 'betting' || ![5, 25, 100].includes(u)) return false;
    this.unit = u;
    this.message = this.bettingMessage();
    return true;
  }
  setTrips(on: boolean): boolean {
    if (this.phase !== 'betting') return false;
    this.tripsOn = on;
    this.message = this.bettingMessage();
    return true;
  }
  toggleTrips(): boolean { return this.setTrips(!this.tripsOn); }

  bettingMessage(): string {
    if (this.needsRebuy) return 'out of chips: rebuy';
    if (this.bankroll < this.dealCost) return 'not enough chips for ante + blind + 4× play' + (this.tripsOn ? ' + mesa trips' : '') + ': lower the chip or reset chips';
    return 'ante ' + money(this.unit) + ' + blind ' + money(this.unit) + (this.tripsOn ? ' + mesa trips ' + money(this.unit) : '') + ' · press deal';
  }

  private riggedFrom(first: Card[]): Card[] {
    const used = new Set(first.map((c) => c.rank + c.suit));
    return [...first, ...shuffle(newDeck().filter((c) => !used.has(c.rank + c.suit)))];
  }

  deal(): boolean {
    if (this.phase === 'showdown') this.nextHand();
    if (this.phase !== 'betting') return false;
    if (this.bankroll < this.dealCost) { this.message = this.bettingMessage(); return false; }
    this.roundStart = this.bankroll;
    this.ante = this.unit;
    this.blind = this.unit;
    this.trips = this.tripsWager;
    this.play = 0; this.playMult = 0;
    this.folded = false;
    this.result = null;
    this.bankroll -= this.ante + this.blind + this.trips;
    const deck = this.rigged ? this.riggedFrom(this.rigged) : shuffle(newDeck());
    this.rigged = null;
    this.player = deck.slice(0, 2);
    this.dealer = deck.slice(2, 4);
    this.board = deck.slice(4, 9);
    this.revealed = 0;
    this.phase = 'preflop';
    this.message = 'preflop: bet 4×, bet 3× or check';
    return true;
  }

  bet(mult: number): boolean {
    if (!this.canBet(mult)) return false;
    this.playMult = mult;
    this.play = this.ante * mult;
    this.bankroll -= this.play;
    this.revealed = 5;
    this.showdown(false);
    return true;
  }

  check(): boolean {
    if (this.phase === 'preflop') {
      this.revealed = 3;
      this.phase = 'flop';
      this.message = 'flop: bet 2× or check';
      return true;
    }
    if (this.phase === 'flop') {
      this.revealed = 5;
      this.phase = 'river';
      this.message = 'river: bet 1× or fold';
      return true;
    }
    return false;
  }

  fold(): boolean {
    if (this.phase !== 'river') return false;
    this.folded = true;
    this.play = 0;
    this.showdown(true);
    return true;
  }

  private showdown(folded: boolean) {
    this.phase = 'showdown';
    this.revealed = 5;
    const s = settleDesertHoldem(this.player, this.dealer, this.board, this.ante, this.blind, this.play, this.trips, folded);
    this.result = s;
    this.bankroll += s.returned;
    const net = this.roundNet;
    this.message = s.text + ' · net ' + (net >= 0 ? '+' : '−') + money(Math.abs(net));
  }

  // chips still in play if the round is abandoned mid-hand (mode switch)
  abandonRefund(): number { return this.deciding ? this.ante + this.blind + this.trips : 0; }

  nextHand(): boolean {
    if (this.phase !== 'showdown') return false;
    this.resetRound();
    return true;
  }

  resetRound(): void {
    this.phase = 'betting';
    this.player = []; this.dealer = []; this.board = [];
    this.revealed = 0;
    this.ante = 0; this.blind = 0; this.play = 0; this.playMult = 0; this.trips = 0;
    this.folded = false;
    this.result = null;
    this.message = this.bettingMessage();
  }

  rebuy(amount = START_BANKROLL): void {
    this.bankroll = amount;
    if (this.phase === 'showdown') this.nextHand();
    this.message = this.bettingMessage();
  }

  snapshot() {
    const key = (c: Card) => rankShort(c.rank) + c.suit;
    const done = this.phase === 'showdown';
    return {
      mode: 'desert-holdem', bankroll: this.bankroll, unit: this.unit, phase: this.phase,
      tripsOn: this.tripsOn, ante: this.ante, blind: this.blind, play: this.play, playMult: this.playMult, trips: this.trips, folded: this.folded,
      player: this.player.map(key), dealer: this.dealer.map(key), board: this.board.map(key), revealed: this.revealed,
      playerHand: done ? evaluateBest([...this.player, ...this.board]).name : null,
      dealerHand: done ? evaluateBest([...this.dealer, ...this.board]).name : null,
      result: this.result ? { ...this.result, playerHand: { ...this.result.playerHand, cards: this.result.playerHand.cards.map(key) }, dealerHand: { ...this.result.dealerHand, cards: this.result.dealerHand.cards.map(key) } } : null,
      message: this.message, needsRebuy: this.needsRebuy, canDeal: this.canDeal, dealCost: this.dealCost, postedCost: this.postedCost,
      betOptions: this.betOptions(), roundNet: done ? this.roundNet : 0,
    };
  }
}

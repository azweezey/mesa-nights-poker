// Desert 3-Card: classic 3-card ante / play poker against the dealer.
// Pure, deterministic logic, no rendering. Shared by the app and scripts/test-desert3card.mjs.
//
// Hand ranking (3-card poker ranking, NOT 5-card):
//   Straight Flush > Three of a Kind > Straight > Flush > Pair > High Card
//   A-2-3 is a straight (the lowest, 3-high). A-K-Q is the highest straight.
//
// Round:
//   1. Player posts an Ante (+ optional Cactus Pair side bet, same size as the Ante).
//      The deal also requires enough chips left for the Play bet, so PLAY is always possible.
//   2. Player gets 3 cards face up, dealer gets 3 cards face down.
//   3. PLAY (post a Play bet equal to the Ante) or FOLD.
//      FOLD forfeits the Ante AND the Cactus Pair side bet (documented house rule for this table).
//   4. Showdown, dealer flips:
//      Dealer qualifies with Queen-high or better.
//        player wins: Ante 1:1, Play 1:1
//        tie:         Ante push, Play push
//        dealer wins: Ante and Play lose
//      Dealer does not qualify (Jack-high or worse): Ante 1:1, Play pushes.
//      Ante Bonus (whenever the player plays, whatever the dealer holds):
//        Straight Flush 5:1, Three of a Kind 4:1, Straight 1:1
//      Cactus Pair (whenever the player plays): Straight Flush 40:1, Three of a Kind 30:1,
//        Straight 6:1, Flush 3:1, Pair 1:1
// Payouts are "odds : 1": a winning bet returns its stake plus odds x stake. A push returns the stake.
import { money, newDeck, rankLabel, rankShort, shuffle, START_BANKROLL, type Card } from '../rules';

export type D3Category = 0 | 1 | 2 | 3 | 4 | 5; // high card, pair, flush, straight, trips, straight flush
export const D3_CATEGORY_NAMES = ['High Card', 'Pair', 'Flush', 'Straight', 'Three of a Kind', 'Straight Flush'] as const;

export interface D3Hand {
  category: D3Category;
  name: string;
  keys: number[];  // tiebreak keys, most significant first
  score: number;   // packed category + keys; higher score = better hand, equal score = tie
}

// Pack category (3 bits) + up to 3 tiebreak ranks (4 bits each, ranks <= 14).
function pack(category: D3Category, k0: number, k1 = 0, k2 = 0): number {
  return (category << 12) | (k0 << 8) | (k1 << 4) | k2;
}

export function evaluate3(cards: Card[]): D3Hand {
  if (cards.length !== 3) throw new Error('need 3 cards');
  const r = cards.map((c) => c.rank).sort((a, b) => b - a);
  const flush = cards[0].suit === cards[1].suit && cards[1].suit === cards[2].suit;
  const trips = r[0] === r[1] && r[1] === r[2];
  let straightHigh = 0;
  if (r[0] !== r[1] && r[1] !== r[2]) {
    if (r[0] - r[2] === 2) straightHigh = r[0];
    else if (r[0] === 14 && r[1] === 3 && r[2] === 2) straightHigh = 3; // A-2-3 wheel, 3-high
  }
  const straight = straightHigh > 0;
  const pairRank = r[0] === r[1] ? r[0] : r[1] === r[2] ? r[1] : 0;

  if (straight && flush) return { category: 5, name: 'Straight Flush' + (straightHigh === 3 ? ' (A-2-3)' : ''), keys: [straightHigh], score: pack(5, straightHigh) };
  if (trips) return { category: 4, name: 'Three of a Kind, ' + plural(r[0]), keys: [r[0]], score: pack(4, r[0]) };
  if (straight) return { category: 3, name: 'Straight' + (straightHigh === 3 ? ' (A-2-3)' : ', ' + rankLabel(straightHigh) + ' high'), keys: [straightHigh], score: pack(3, straightHigh) };
  if (flush) return { category: 2, name: 'Flush, ' + rankLabel(r[0]) + ' high', keys: [r[0], r[1], r[2]], score: pack(2, r[0], r[1], r[2]) };
  if (pairRank) {
    const kicker = r[0] === pairRank && r[1] === pairRank ? r[2] : r[0];
    return { category: 1, name: 'Pair of ' + plural(pairRank), keys: [pairRank, kicker], score: pack(1, pairRank, kicker) };
  }
  return { category: 0, name: rankLabel(r[0]) + ' high', keys: [r[0], r[1], r[2]], score: pack(0, r[0], r[1], r[2]) };
}
function plural(r: number): string { return r === 6 ? '6s' : rankLabel(r) + 's'; }

// > 0 if a beats b, < 0 if b beats a, 0 on a tie (suits never break ties)
export function compare3(a: D3Hand, b: D3Hand): number { return a.score - b.score; }

// Dealer qualifies with Queen-high or better: any pair or better, or a high-card hand led by a Queen, King or Ace.
export function dealerQualifies(h: D3Hand): boolean {
  return h.category >= 1 || h.keys[0] >= 12;
}

export const ANTE_BONUS: Record<number, number> = { 5: 5, 4: 4, 3: 1 }; // straight flush 5:1, trips 4:1, straight 1:1
export const CACTUS_PAIR: Record<number, number> = { 5: 40, 4: 30, 3: 6, 2: 3, 1: 1 }; // pair or better
export const anteBonusOdds = (h: D3Hand) => ANTE_BONUS[h.category] ?? 0;
export const cactusPairOdds = (h: D3Hand) => CACTUS_PAIR[h.category] ?? 0;

export type D3Outcome = 'fold' | 'dealer-no-qualify' | 'player-wins' | 'tie' | 'dealer-wins';

export interface D3Settlement {
  outcome: D3Outcome;
  playerHand: D3Hand;
  dealerHand: D3Hand;
  dealerQualified: boolean;
  anteReturned: number;    // credited back (stake + winnings), 0 if lost
  playReturned: number;
  bonusOdds: number;       // ante bonus odds paid (0 = none)
  bonusWon: number;        // ante bonus winnings (no stake attached)
  cactusOdds: number;
  cactusReturned: number;
  returned: number;        // total credited back to the bankroll at showdown
  text: string;
}

// Settle a finished round. folded = player folded (dealer cards are not compared).
export function settleDesert3Card(player: Card[], dealer: Card[], ante: number, play: number, cactus: number, folded: boolean): D3Settlement {
  const ph = evaluate3(player);
  const dh = evaluate3(dealer);
  const qualified = dealerQualifies(dh);
  let outcome: D3Outcome;
  let anteReturned = 0, playReturned = 0, bonusOdds = 0, bonusWon = 0, cactusOdds = 0, cactusReturned = 0;

  if (folded) {
    outcome = 'fold';
  } else {
    bonusOdds = anteBonusOdds(ph);
    bonusWon = bonusOdds * ante;
    if (cactus > 0) {
      cactusOdds = cactusPairOdds(ph);
      cactusReturned = cactusOdds > 0 ? cactus * (cactusOdds + 1) : 0;
    }
    if (!qualified) {
      outcome = 'dealer-no-qualify';
      anteReturned = ante * 2;
      playReturned = play; // push
    } else {
      const c = compare3(ph, dh);
      if (c > 0) { outcome = 'player-wins'; anteReturned = ante * 2; playReturned = play * 2; }
      else if (c === 0) { outcome = 'tie'; anteReturned = ante; playReturned = play; }
      else { outcome = 'dealer-wins'; }
    }
  }
  const returned = anteReturned + playReturned + bonusWon + cactusReturned;
  const s: D3Settlement = { outcome, playerHand: ph, dealerHand: dh, dealerQualified: qualified, anteReturned, playReturned, bonusOdds, bonusWon, cactusOdds, cactusReturned, returned, text: '' };
  s.text = settlementText(s, ante, play, cactus);
  return s;
}

function settlementText(s: D3Settlement, ante: number, play: number, cactus: number): string {
  if (s.outcome === 'fold') {
    return 'folded · ante −' + money(ante) + (cactus > 0 ? ' · cactus pair −' + money(cactus) : '');
  }
  const parts: string[] = [];
  const head = s.outcome === 'dealer-no-qualify' ? 'dealer does not qualify (' + s.dealerHand.name.toLowerCase() + ')'
    : s.outcome === 'player-wins' ? 'you win'
    : s.outcome === 'tie' ? 'tie, push'
    : 'dealer wins';
  parts.push(head);
  parts.push('you: ' + s.playerHand.name.toLowerCase());
  parts.push('dealer: ' + s.dealerHand.name.toLowerCase());
  if (s.outcome === 'dealer-no-qualify') parts.push('ante +' + money(s.anteReturned) + ', play push');
  else if (s.outcome === 'player-wins') parts.push('ante + play +' + money(s.anteReturned + s.playReturned));
  else if (s.outcome === 'tie') parts.push('ante + play returned');
  else parts.push('ante + play −' + money(ante + play));
  if (s.bonusOdds > 0) parts.push('ante bonus ' + s.bonusOdds + ':1 +' + money(s.bonusWon));
  if (cactus > 0) parts.push(s.cactusOdds > 0 ? 'cactus pair ' + s.cactusOdds + ':1 +' + money(s.cactusReturned) : 'cactus pair −' + money(cactus));
  return parts.join(' · ');
}

export type D3Phase = 'betting' | 'decision' | 'showdown';

export class Desert3CardGame {
  bankroll = START_BANKROLL;
  unit = 25;               // ante size (chip denomination)
  cactusOn = false;        // Cactus Pair placed for the next deal
  phase: D3Phase = 'betting';
  player: Card[] = [];
  dealer: Card[] = [];
  ante = 0;
  play = 0;
  cactus = 0;
  folded = false;
  result: D3Settlement | null = null;
  rigged: Card[] | null = null; // test hook: next cards in deal order [p1, p2, p3, d1, d2, d3]
  message = 'pick a chip for your ante and press deal';
  roundStart = START_BANKROLL;
  roundCost = 0;

  get cactusWager(): number { return this.cactusOn ? this.unit : 0; }
  // ante + cactus now, plus the ante-sized Play bet kept in reserve
  get dealCost(): number { return this.unit * 2 + this.cactusWager; }
  get postedCost(): number { return this.unit + this.cactusWager; }
  get canDeal(): boolean { return this.phase === 'betting' && this.bankroll >= this.dealCost; }
  get needsRebuy(): boolean { return this.phase !== 'decision' && this.bankroll < 5; }
  get canPlay(): boolean { return this.phase === 'decision' && this.bankroll >= this.ante; }
  get activeStake(): number {
    if (this.phase !== 'decision') return 0;
    return this.ante + this.cactus;
  }
  get roundNet(): number { return this.bankroll - this.roundStart; }

  setUnit(u: number): boolean {
    if (this.phase !== 'betting' || ![5, 25, 100].includes(u)) return false;
    this.unit = u;
    this.message = this.bettingMessage();
    return true;
  }
  setCactus(on: boolean): boolean {
    if (this.phase !== 'betting') return false;
    this.cactusOn = on;
    this.message = this.bettingMessage();
    return true;
  }
  toggleCactus(): boolean { return this.setCactus(!this.cactusOn); }

  bettingMessage(): string {
    if (this.needsRebuy) return 'out of chips: rebuy';
    if (this.bankroll < this.dealCost) return 'not enough chips for a ' + money(this.unit) + ' ante + play' + (this.cactusOn ? ' + cactus pair' : '') + ': lower the ante or reset chips';
    return 'ante ' + money(this.unit) + (this.cactusOn ? ' + cactus pair ' + money(this.unit) : '') + ' · press deal';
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
    this.cactus = this.cactusWager;
    this.play = 0;
    this.folded = false;
    this.result = null;
    this.roundCost = this.ante + this.cactus;
    this.bankroll -= this.roundCost;
    const deck = this.rigged ? this.riggedFrom(this.rigged) : shuffle(newDeck());
    this.rigged = null;
    this.player = deck.slice(0, 3);
    this.dealer = deck.slice(3, 6);
    this.phase = 'decision';
    this.message = 'play ' + money(this.ante) + ' or fold';
    return true;
  }

  playBet(): boolean {
    if (!this.canPlay) return false;
    this.play = this.ante;
    this.bankroll -= this.play;
    this.showdown(false);
    return true;
  }

  fold(): boolean {
    if (this.phase !== 'decision') return false;
    this.folded = true;
    this.play = 0;
    this.showdown(true);
    return true;
  }

  private showdown(folded: boolean) {
    this.phase = 'showdown';
    const s = settleDesert3Card(this.player, this.dealer, this.ante, this.play, this.cactus, folded);
    this.result = s;
    this.bankroll += s.returned;
    const net = this.roundNet;
    this.message = s.text + ' · net ' + (net >= 0 ? '+' : '−') + money(Math.abs(net));
  }

  // chips still in play if the round is abandoned mid-hand (mode switch): ante + cactus during the decision
  abandonRefund(): number {
    return this.phase === 'decision' ? this.ante + this.cactus : 0;
  }

  nextHand(): boolean {
    if (this.phase !== 'showdown') return false;
    this.resetRound();
    return true;
  }

  resetRound(): void {
    this.phase = 'betting';
    this.player = [];
    this.dealer = [];
    this.ante = 0; this.play = 0; this.cactus = 0;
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
    return {
      mode: 'desert-3card', bankroll: this.bankroll, unit: this.unit, phase: this.phase,
      cactusOn: this.cactusOn, ante: this.ante, play: this.play, cactus: this.cactus, folded: this.folded,
      player: this.player.map(key), dealer: this.dealer.map(key),
      playerHand: this.player.length === 3 ? evaluate3(this.player).name : null,
      dealerHand: this.dealer.length === 3 ? evaluate3(this.dealer).name : null,
      result: this.result ? { ...this.result } : null,
      message: this.message, needsRebuy: this.needsRebuy, canDeal: this.canDeal, canPlay: this.canPlay,
      dealCost: this.dealCost, postedCost: this.postedCost, activeStake: this.activeStake,
      roundNet: this.phase === 'showdown' ? this.roundNet : 0,
    };
  }
}

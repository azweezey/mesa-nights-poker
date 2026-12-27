// Mesa Nights Poker poker rules: pure logic, no rendering. Shared by the app and scripts/test-rules.mjs.

export type Suit = 'S' | 'H' | 'D' | 'C';
export interface Card { rank: number; suit: Suit } // rank 2..14 (11=J, 12=Q, 13=K, 14=A)
export type Phase = 'betting' | 'decision1' | 'decision2' | 'showdown';

export const SUITS: Suit[] = ['S', 'H', 'D', 'C'];
export const UNITS = [5, 25, 100] as const;
export const START_BANKROLL = 1000;
export const MIN_WAGER = 15; // 3 x $5

export const PAYTABLE: { name: string; odds: number }[] = [
  { name: 'Royal Flush', odds: 1000 },
  { name: 'Straight Flush', odds: 200 },
  { name: 'Four of a Kind', odds: 50 },
  { name: 'Full House', odds: 11 },
  { name: 'Flush', odds: 8 },
  { name: 'Straight', odds: 5 },
  { name: 'Three of a Kind', odds: 3 },
  { name: 'Two Pair', odds: 2 },
  { name: 'Pair of 10s or Better', odds: 1 },
];

export const RANK_LABEL: Record<number, string> = { 11: 'Jack', 12: 'Queen', 13: 'King', 14: 'Ace' };
export function rankLabel(r: number): string { return RANK_LABEL[r] ?? String(r); }
export function rankShort(r: number): string { return r === 14 ? 'A' : r === 13 ? 'K' : r === 12 ? 'Q' : r === 11 ? 'J' : String(r); }

export function parseCard(s: string): Card {
  const suit = s.slice(-1).toUpperCase() as Suit;
  const r = s.slice(0, -1).toUpperCase();
  const rank = r === 'A' ? 14 : r === 'K' ? 13 : r === 'Q' ? 12 : r === 'J' ? 11 : r === 'T' ? 10 : Number(r);
  if (!SUITS.includes(suit) || !(rank >= 2 && rank <= 14)) throw new Error('bad card ' + s);
  return { rank, suit };
}

export function newDeck(): Card[] {
  const d: Card[] = [];
  for (const suit of SUITS) for (let rank = 2; rank <= 14; rank++) d.push({ rank, suit });
  return d;
}

// Fisher-Yates with crypto randomness when available.
export function shuffle(deck: Card[], rnd: () => number = cryptoRandom): Card[] {
  const d = deck.slice();
  for (let i = d.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [d[i], d[j]] = [d[j], d[i]];
  }
  return d;
}
function cryptoRandom(): number {
  const a = new Uint32Array(1);
  crypto.getRandomValues(a);
  return a[0] / 4294967296;
}

export interface HandResult { name: string; odds: number; winning: number[] } // winning = indexes into the 5 cards

// Evaluate exactly 5 cards with the Mesa Nights Poker paytable.
export function evaluateHand(cards: Card[]): HandResult {
  if (cards.length !== 5) throw new Error('need 5 cards');
  const ranks = cards.map((c) => c.rank);
  const flush = cards.every((c) => c.suit === cards[0].suit);
  const uniq = [...new Set(ranks)].sort((a, b) => a - b);
  let straightHigh = 0;
  if (uniq.length === 5) {
    if (uniq[4] - uniq[0] === 4) straightHigh = uniq[4];
    else if (uniq[0] === 2 && uniq[1] === 3 && uniq[2] === 4 && uniq[3] === 5 && uniq[4] === 14) straightHigh = 5; // wheel
  }
  const straight = straightHigh > 0;
  const counts = new Map<number, number>();
  for (const r of ranks) counts.set(r, (counts.get(r) ?? 0) + 1);
  const groups = [...counts.entries()].sort((a, b) => b[1] - a[1] || b[0] - a[0]); // [rank, count]
  const all = [0, 1, 2, 3, 4];
  const idxOf = (pred: (c: Card) => boolean) => all.filter((i) => pred(cards[i]));

  if (straight && flush) {
    if (straightHigh === 14) return { name: 'Royal Flush', odds: 1000, winning: all };
    return { name: straightHigh === 5 ? 'Straight Flush (Steel Wheel)' : 'Straight Flush', odds: 200, winning: all };
  }
  if (groups[0][1] === 4) return { name: 'Four of a Kind', odds: 50, winning: idxOf((c) => c.rank === groups[0][0]) };
  if (groups[0][1] === 3 && groups[1][1] === 2) return { name: 'Full House', odds: 11, winning: all };
  if (flush) return { name: 'Flush', odds: 8, winning: all };
  if (straight) return { name: straightHigh === 5 ? 'Straight (Wheel)' : 'Straight', odds: 5, winning: all };
  if (groups[0][1] === 3) return { name: 'Three of a Kind', odds: 3, winning: idxOf((c) => c.rank === groups[0][0]) };
  if (groups[0][1] === 2 && groups[1][1] === 2) return { name: 'Two Pair', odds: 2, winning: idxOf((c) => counts.get(c.rank) === 2) };
  if (groups[0][1] === 2) {
    const pr = groups[0][0];
    const winning = idxOf((c) => c.rank === pr);
    if (pr >= 10) return { name: 'Pair of ' + plural(pr), odds: 1, winning };
    return { name: 'Pair of ' + plural(pr), odds: 0, winning: [] };
  }
  return { name: 'High Card', odds: 0, winning: [] };
}
function plural(r: number): string {
  if (r === 6) return '6s';
  return rankLabel(r) + 's';
}

export interface Payout {
  activeBets: number;
  stake: number;     // active stake still on the felt
  winnings: number;  // odds x unit per active bet
  returned: number;  // credited back to bankroll = stake + winnings (0 on a loss)
}

// Each active bet pays odds:1 and its stake comes back. Losing hands forfeit every active bet.
export function payoutFor(odds: number, unit: number, activeBets: number): Payout {
  const stake = unit * activeBets;
  if (odds <= 0) return { activeBets, stake, winnings: 0, returned: 0 };
  const winnings = odds * unit * activeBets;
  return { activeBets, stake, winnings, returned: stake + winnings };
}

export function money(n: number): string {
  return '$' + Math.round(n).toLocaleString('en-US');
}


export interface Showdown extends Payout { hand: HandResult; text: string }

export type SpotId = 'left' | 'center' | 'right';
export type HandCount = 1 | 2 | 3;
export const SPOT_ORDER: SpotId[] = ['left', 'center', 'right'];
// 1 hand = center only, 2 hands = left + right (symmetric), 3 hands = left + center + right
export function spotsFor(n: HandCount): SpotId[] {
  return n === 1 ? ['center'] : n === 2 ? ['left', 'right'] : ['left', 'center', 'right'];
}

export interface SpotState {
  spot: SpotId;
  cards: Card[];
  bets: [boolean, boolean, boolean]; // circles 1, 2, $ still in play
  result: Showdown | null;
  pulled: number; // chips refunded by pull back during this round
}

const cardKey = (c: Card) => rankShort(c.rank) + c.suit;

// ---------- side bets (original Mesa Nights desert side bets) ----------
export type SideBetId = 'desertTrio' | 'sunsetBoard' | 'monsoon' | 'heatWave' | 'tripleMesa';
export const SIDE_BET_IDS: SideBetId[] = ['desertTrio', 'sunsetBoard', 'monsoon', 'heatWave', 'tripleMesa'];
export interface SideBetInfo { id: SideBetId; name: string; short: string; perHand: boolean; desc: string; when: 'deal' | 'showdown'; pays: [string, number][] }
export const SIDE_BETS: SideBetInfo[] = [
  { id: 'desertTrio', name: 'Desert Trio', short: 'Trio', perHand: true, when: 'deal', desc: 'your 3 cards, pays right on the deal',
    pays: [['Straight Flush', 40], ['Three of a Kind', 30], ['Straight', 5], ['Flush', 3], ['Pair', 1]] },
  { id: 'sunsetBoard', name: 'Sunset Board', short: 'Sunset', perHand: false, when: 'showdown', desc: 'the 2 shared cards, pays at showdown',
    pays: [['Pocket Aces', 15], ['Any Pair (2s-Ks)', 5], ['Suited Connectors', 4]] },
  { id: 'monsoon', name: 'Monsoon', short: 'Monsoon', perHand: true, when: 'showdown', desc: '5-card high-hand chase, trips or better',
    pays: [['Royal Flush', 1000], ['Straight Flush', 200], ['Four of a Kind', 50], ['Full House', 15], ['Flush', 8], ['Straight', 5], ['Three of a Kind', 3]] },
  { id: 'heatWave', name: 'Heat Wave', short: 'Heat', perHand: true, when: 'showdown', desc: '5-card color & face sweat, best tier pays',
    pays: [['All Court / Ace Cards', 25], ['All Same Suit', 12], ['All Red or All Black', 5]] },
  { id: 'tripleMesa', name: 'Triple Mesa', short: 'Triple', perHand: false, when: 'showdown', desc: 'all 3 hands win together',
    pays: [['All 3 win, 2+ are Two Pair or better', 25], ['All 3 hands win', 8]] },
];
export const SIDE_STEPS = [0, 5, 10, 25]; // pill cycle: OFF -> $5 -> $10 -> $25 -> OFF
export const DEFAULT_SIDE_ACTIVE: Record<SideBetId, boolean> = { desertTrio: true, sunsetBoard: true, monsoon: false, heatWave: false, tripleMesa: false };
export const sideBetInfo = (id: SideBetId): SideBetInfo => SIDE_BETS.find((b) => b.id === id)!;

export interface SideHit { name: string; odds: number }
const NO_HIT: SideHit = { name: '', odds: 0 };

function rankCounts(cards: Card[]): Map<number, number> {
  const m = new Map<number, number>();
  for (const c of cards) m.set(c.rank, (m.get(c.rank) ?? 0) + 1);
  return m;
}
// n distinct ranks in a row; A can be high (Q-K-A) or low (A-2-3)
function isRun(ranks: number[]): boolean {
  const u = [...new Set(ranks)].sort((a, b) => a - b);
  if (u.length !== ranks.length) return false;
  if (u[u.length - 1] - u[0] === u.length - 1) return true;
  if (u[u.length - 1] === 14) { // ace low
    const low = [...u.slice(0, -1), 1].sort((a, b) => a - b);
    return low[low.length - 1] - low[0] === low.length - 1;
  }
  return false;
}

// Desert Trio: the player's 3 hole cards only.
export function desertTrio(cards: Card[]): SideHit {
  if (cards.length !== 3) throw new Error('need 3 cards');
  const flush = cards.every((c) => c.suit === cards[0].suit);
  const ranks = cards.map((c) => c.rank);
  const straight = isRun(ranks);
  const top = Math.max(...rankCounts(cards).values());
  if (straight && flush) return { name: 'Straight Flush', odds: 40 };
  if (top === 3) return { name: 'Three of a Kind', odds: 30 };
  if (straight) return { name: 'Straight', odds: 5 };
  if (flush) return { name: 'Flush', odds: 3 };
  if (top === 2) return { name: 'Pair', odds: 1 };
  return NO_HIT;
}

// Sunset Board: the 2 shared community cards.
export function sunsetBoard(cards: Card[]): SideHit {
  if (cards.length !== 2) throw new Error('need 2 cards');
  const [a, b] = cards;
  if (a.rank === b.rank) return a.rank === 14 ? { name: 'Pocket Aces', odds: 15 } : { name: 'Pair of ' + plural(a.rank), odds: 5 };
  const suited = a.suit === b.suit;
  const d = Math.abs(a.rank - b.rank);
  const connected = d === 1 || (Math.min(a.rank, b.rank) === 2 && Math.max(a.rank, b.rank) === 14); // A-2 wraps; K-A is d === 1
  if (suited && connected) return { name: 'Suited Connectors', odds: 4 };
  return NO_HIT;
}

// Monsoon: 5-card hand, Three of a Kind or better.
export function monsoon(cards: Card[]): SideHit {
  const h = evaluateHand(cards);
  if (h.name === 'Royal Flush') return { name: h.name, odds: 1000 };
  if (h.name.startsWith('Straight Flush')) return { name: 'Straight Flush', odds: 200 };
  if (h.name === 'Four of a Kind') return { name: h.name, odds: 50 };
  if (h.name === 'Full House') return { name: h.name, odds: 15 };
  if (h.name === 'Flush') return { name: h.name, odds: 8 };
  if (h.name.startsWith('Straight')) return { name: 'Straight', odds: 5 };
  if (h.name === 'Three of a Kind') return { name: h.name, odds: 3 };
  return NO_HIT;
}

// Heat Wave: 5 cards, highest qualifying tier pays.
export function heatWave(cards: Card[]): SideHit {
  if (cards.length !== 5) throw new Error('need 5 cards');
  if (cards.every((c) => c.rank >= 11)) return { name: 'All Court / Ace Cards', odds: 25 };
  if (cards.every((c) => c.suit === cards[0].suit)) return { name: 'All Same Suit', odds: 12 };
  const red = (c: Card) => c.suit === 'H' || c.suit === 'D';
  if (cards.every(red)) return { name: 'All Red', odds: 5 };
  if (cards.every((c) => !red(c))) return { name: 'All Black', odds: 5 };
  return NO_HIT;
}

// Triple Mesa: all 3 hands winners (10s or better); bigger if 2+ are Two Pair or better.
export function tripleMesa(hands: HandResult[]): SideHit {
  if (hands.length !== 3 || !hands.every((h) => h.odds > 0)) return NO_HIT;
  const strong = hands.filter((h) => h.odds >= 2).length;
  return strong >= 2 ? { name: 'All 3 win, ' + strong + ' Two Pair+', odds: 25 } : { name: 'All 3 hands win', odds: 8 };
}

export interface SideResult {
  id: SideBetId;
  name: string;       // side bet name
  spot: SpotId | null; // per-hand side bets name their spot
  wager: number;
  hit: string;        // tier that paid, '' on a loss
  odds: number;
  returned: number;   // stake + winnings on a win, 0 on a loss
  when: 'deal' | 'showdown';
  text: string;
}
function sideResult(id: SideBetId, spot: SpotId | null, wager: number, hit: SideHit, when: 'deal' | 'showdown'): SideResult {
  const name = sideBetInfo(id).name;
  const returned = hit.odds > 0 ? wager * (hit.odds + 1) : 0;
  const who = name + (spot ? ' (' + spot + ')' : '');
  const text = hit.odds > 0 ? who + ': ' + hit.name + ' ' + hit.odds + ':1 · +' + money(returned) : who + ': no win · −' + money(wager);
  return { id, name, spot, wager, hit: hit.name, odds: hit.odds, returned, when, text };
}

export class Game {
  bankroll = START_BANKROLL;
  unit = 25;
  handCount: HandCount = 3; // default: play 3 hands at once
  phase: Phase = 'betting';
  spots: SpotState[] = [];
  activeIndex = 0; // index into spots of the hand currently deciding
  community: Card[] = [];
  revealed: [boolean, boolean] = [false, false];
  deck: Card[] = [];
  rigged: Card[] | null = null; // test hook: next cards in deal order [spot cards..., c1, c2]
  message = 'pick a chip and press deal';
  roundStart = START_BANKROLL; // bankroll before the deal (for round net)
  roundCost = 0;
  roundReturned = 0;
  // side bets: which are active at the table (Settings), the chosen pill wager per side bet, and this round's results
  sideActive: Record<SideBetId, boolean> = { ...DEFAULT_SIDE_ACTIVE };
  sideWager: Record<SideBetId, number> = { desertTrio: 0, sunsetBoard: 0, monsoon: 0, heatWave: 0, tripleMesa: 0 };
  sideResults: SideResult[] = [];
  sidePlaced: { id: SideBetId; wager: number; hands: number }[] = []; // side bets charged on this round's deal

  get activeSpots(): SpotId[] { return spotsFor(this.handCount); }
  get mainCost(): number { return this.handCount * 3 * this.unit; }
  // a side bet is live when it is switched on in Settings (Triple Mesa also needs 3-hand mode)
  sideLive(id: SideBetId): boolean { return this.sideActive[id] && (id !== 'tripleMesa' || this.handCount === 3); }
  get liveSideBets(): SideBetId[] { return SIDE_BET_IDS.filter((id) => this.sideLive(id)); }
  // per-hand side bets charge the pill wager once per active hand; table-wide ones charge it once
  sideCostOf(id: SideBetId, wager = this.sideWager[id]): number {
    if (!this.sideLive(id) || wager <= 0) return 0;
    return sideBetInfo(id).perHand ? wager * this.handCount : wager;
  }
  get sideCost(): number { return SIDE_BET_IDS.reduce((n, id) => n + this.sideCostOf(id), 0); }
  get dealCost(): number { return this.mainCost + this.sideCost; }
  get current(): SpotState | null {
    if (this.phase !== 'decision1' && this.phase !== 'decision2') return null;
    return this.spots[this.activeIndex] ?? null;
  }
  get activeStake(): number { return this.spots.reduce((n, s) => n + s.bets.filter(Boolean).length * this.unit, 0); }
  get canDeal(): boolean { return this.phase === 'betting' && this.bankroll >= this.dealCost; }
  get needsRebuy(): boolean { return this.phase !== 'decision1' && this.phase !== 'decision2' && this.bankroll < MIN_WAGER; }
  get roundNet(): number { return this.bankroll - this.roundStart; }

  // ---- compatibility views (first/current hand) ----
  get bets(): [boolean, boolean, boolean] { return (this.current ?? this.spots[0])?.bets ?? [false, false, false]; }
  get player(): Card[] { return (this.current ?? this.spots[0])?.cards ?? []; }
  get activeBets(): number { return this.bets.filter(Boolean).length; }
  get result(): Showdown | null { return this.spots.length === 1 ? this.spots[0].result : null; }

  setUnit(u: number): boolean {
    if (this.phase !== 'betting' || !(UNITS as readonly number[]).includes(u)) return false;
    this.unit = u;
    this.trimSideBets();
    this.message = this.bettingMessage();
    return true;
  }

  setHandCount(n: number): boolean {
    if (this.phase !== 'betting' || ![1, 2, 3].includes(n)) return false;
    this.handCount = n as HandCount;
    this.trimSideBets();
    this.message = this.bettingMessage();
    return true;
  }

  // Settings toggle. Switching a side bet off also clears its wager.
  setSideActive(id: SideBetId, on: boolean): boolean {
    if (!SIDE_BET_IDS.includes(id)) return false;
    this.sideActive[id] = Boolean(on);
    if (!on) this.sideWager[id] = 0;
    if (this.phase === 'betting') this.message = this.bettingMessage();
    return true;
  }

  // Tap a side-bet pill: OFF -> $5 -> $10 -> $25 -> OFF, skipping amounts the bankroll can't cover.
  cycleSideBet(id: SideBetId): boolean {
    if (this.phase !== 'betting' || !this.sideLive(id)) return false;
    const cur = SIDE_STEPS.indexOf(this.sideWager[id]);
    for (let k = 1; k <= SIDE_STEPS.length; k++) {
      const next = SIDE_STEPS[(Math.max(cur, 0) + k) % SIDE_STEPS.length];
      if (next === 0 || this.mainCost + this.sideCost - this.sideCostOf(id) + this.sideCostOf(id, next) <= this.bankroll) {
        this.sideWager[id] = next;
        this.message = this.bettingMessage();
        return true;
      }
    }
    return false;
  }
  clearSideBets(): void { for (const id of SIDE_BET_IDS) this.sideWager[id] = 0; }
  // if a chip / hand-count change makes the placed side bets unaffordable, drop side bets (largest first) until they fit
  private trimSideBets(): void {
    const order = [...SIDE_BET_IDS].sort((a, b) => this.sideCostOf(b) - this.sideCostOf(a));
    for (const id of order) {
      if (this.dealCost <= this.bankroll) break;
      this.sideWager[id] = 0;
    }
  }

  bettingMessage(): string {
    if (this.needsRebuy) return 'out of chips: rebuy $1,000';
    if (this.bankroll < this.dealCost) return 'not enough chips for ' + this.handCount + (this.handCount === 1 ? ' hand' : ' hands') + ' at ' + money(this.unit) + (this.sideCost > 0 ? ' + side bets' : '') + ': lower bet, fewer hands, or reset $1,000';
    if (this.sideCost > 0) return 'deal ' + money(this.dealCost) + ' · side bets ' + money(this.sideCost);
    return 'pick a chip and press deal';
  }

  deal(): boolean {
    if (this.phase === 'showdown') this.nextHand();
    if (this.phase !== 'betting') return false;
    if (this.bankroll < this.dealCost) { this.message = this.bettingMessage(); return false; }
    this.roundStart = this.bankroll;
    this.roundCost = this.dealCost;
    this.roundReturned = 0;
    this.bankroll -= this.dealCost;
    this.sidePlaced = SIDE_BET_IDS.filter((id) => this.sideCostOf(id) > 0).map((id) => ({ id, wager: this.sideWager[id], hands: this.handCount }));
    this.sideResults = [];
    const deck = this.rigged ? this.riggedFrom(this.rigged) : shuffle(newDeck());
    this.rigged = null;
    this.deck = deck;
    const ids = this.activeSpots;
    this.spots = ids.map((spot, i) => ({ spot, cards: deck.slice(i * 3, i * 3 + 3), bets: [true, true, true], result: null, pulled: 0 }));
    this.community = deck.slice(ids.length * 3, ids.length * 3 + 2);
    this.revealed = [false, false];
    this.activeIndex = 0;
    this.phase = 'decision1';
    this.resolveDesertTrio();
    this.message = this.decisionMessage();
    return true;
  }

  private placed(id: SideBetId) { return this.sidePlaced.find((p) => p.id === id) ?? null; }

  // Desert Trio resolves immediately on the deal, before the first Hold/Pull decision.
  private resolveDesertTrio() {
    const p = this.placed('desertTrio');
    if (!p) return;
    for (const s of this.spots) {
      const r = sideResult('desertTrio', this.spots.length > 1 ? s.spot : null, p.wager, desertTrio(s.cards), 'deal');
      this.sideResults.push(r);
      this.bankroll += r.returned;
      this.roundReturned += r.returned;
    }
  }
  get desertTrioWon(): boolean { return this.sideResults.some((r) => r.id === 'desertTrio' && r.odds > 0); }

  private resolveShowdownSideBets() {
    const hands = this.spots.map((s) => s.result!.hand);
    for (const p of this.sidePlaced) {
      if (p.id === 'desertTrio') continue;
      const add = (r: SideResult) => { this.sideResults.push(r); this.bankroll += r.returned; this.roundReturned += r.returned; };
      if (p.id === 'sunsetBoard') add(sideResult(p.id, null, p.wager, sunsetBoard(this.community), 'showdown'));
      else if (p.id === 'tripleMesa') { if (this.spots.length === 3) add(sideResult(p.id, null, p.wager, tripleMesa(hands), 'showdown')); }
      else for (const s of this.spots) {
        const five = [...s.cards, ...this.community];
        add(sideResult(p.id, this.spots.length > 1 ? s.spot : null, p.wager, p.id === 'monsoon' ? monsoon(five) : heatWave(five), 'showdown'));
      }
    }
  }
  get sideBetWon(): boolean { return this.sideResults.some((r) => r.odds > 0); }
  sideSummary(when?: 'deal' | 'showdown'): string {
    return this.sideResults.filter((r) => !when || r.when === when).map((r) => r.text).join(' · ');
  }
  private riggedFrom(first: Card[]): Card[] {
    const used = new Set(first.map((c) => c.rank + c.suit));
    return [...first, ...shuffle(newDeck().filter((c) => !used.has(c.rank + c.suit)))];
  }

  decisionMessage(): string {
    const s = this.current;
    if (!s) return this.message;
    const n = this.spots.length;
    const bet = this.phase === 'decision2' ? 'bet 2' : 'bet 1';
    const who = n === 1 ? '' : 'hand ' + (this.activeIndex + 1) + '/' + n + ' (' + s.spot + '): ';
    return who + 'pull ' + bet + ' or hold bet';
  }

  pullBack(): boolean { return this.decide(true); }
  letItRide(): boolean { return this.decide(false); }

  // returns 'next' (moved to next hand), 'flip1', 'flip2' (community card to flip), or null if not deciding
  decideKind: 'next' | 'flip1' | 'flip2' | null = null;
  private decide(pull: boolean): boolean {
    const s = this.current;
    if (!s) { this.decideKind = null; return false; }
    const idx = this.phase === 'decision1' ? 0 : 1;
    if (pull) { s.bets[idx] = false; this.bankroll += this.unit; s.pulled += this.unit; }
    if (this.activeIndex < this.spots.length - 1) {
      this.activeIndex++;
      this.decideKind = 'next';
      this.message = this.decisionMessage();
      return true;
    }
    this.activeIndex = 0;
    if (this.phase === 'decision1') {
      this.revealed[0] = true;
      this.phase = 'decision2';
      this.decideKind = 'flip1';
      this.message = this.decisionMessage();
    } else {
      this.decideKind = 'flip2';
      this.showdown();
    }
    return true;
  }

  private showdown() {
    this.revealed[1] = true;
    this.phase = 'showdown';
    let returned = 0;
    for (const s of this.spots) {
      const hand = evaluateHand([...s.cards, ...this.community]);
      const active = s.bets.filter(Boolean).length;
      const p = payoutFor(hand.odds, this.unit, active);
      const tail = hand.odds > 0
          ? hand.odds + ':1 · ' + p.activeBets + (p.activeBets === 1 ? ' bet' : ' bets') + ' active → +' + money(p.returned)
          : 'no payout · ' + p.activeBets + (p.activeBets === 1 ? ' bet' : ' bets') + ' lost → −' + money(p.stake);
        // single hand keeps the classic breakdown text; multi-hand spots use the badge text
        s.result = { ...p, hand, text: this.spots.length === 1 ? hand.name + ' · ' + tail : this.spotText(hand, p) };
      returned += p.returned;
    }
    this.bankroll += returned;
    this.roundReturned += returned;
    this.resolveShowdownSideBets();
    this.message = this.showdownMessage();
  }

  private spotText(hand: HandResult, p: Payout): string {
    if (hand.odds > 0) return 'WIN · ' + hand.name + ' ' + hand.odds + ':1 · +' + money(p.returned);
    return 'NO WIN · ' + hand.name;
  }

  showdownMessage(): string {
    if (this.spots.length === 1) {
      const r = this.spots[0].result!;
      const p = r;
      const tail = r.hand.odds > 0
        ? r.hand.odds + ':1 · ' + p.activeBets + (p.activeBets === 1 ? ' bet' : ' bets') + ' active → +' + money(p.returned)
        : 'no payout · ' + p.activeBets + (p.activeBets === 1 ? ' bet' : ' bets') + ' lost → −' + money(p.stake);
      return r.hand.name + ' · ' + tail;
    }
    const parts = this.spots.map((s) => s.spot + ' ' + (s.result!.hand.odds > 0 ? s.result!.hand.name + ' +' + money(s.result!.returned) : 'no win'));
    const net = this.roundNet;
    return parts.join(' · ') + ' · net ' + (net >= 0 ? '+' : '−') + money(Math.abs(net));
  }

  nextHand(): boolean {
    if (this.phase !== 'showdown') return false;
    this.phase = 'betting';
    this.spots = [];
    this.community = [];
    this.revealed = [false, false];
    this.activeIndex = 0;
    this.sideResults = [];
    this.sidePlaced = [];
    this.message = this.bettingMessage();
    return true;
  }

  rebuy(): void {
    this.bankroll = START_BANKROLL;
    if (this.phase === 'showdown') this.nextHand();
    this.message = this.bettingMessage();
  }

  snapshot() {
    const cur = this.current ?? this.spots[0] ?? null;
    const single = this.spots.length === 1 ? this.spots[0].result : null;
    return {
      bankroll: this.bankroll, unit: this.unit, phase: this.phase, handCount: this.handCount,
      bets: cur ? [...cur.bets] : [false, false, false],
      activeBets: cur ? cur.bets.filter(Boolean).length : 0,
      player: cur ? cur.cards.map(cardKey) : [],
      community: this.community.map(cardKey), revealed: [...this.revealed],
      result: single ? { name: single.hand.name, odds: single.hand.odds, returned: single.returned, text: single.text, winning: single.hand.winning } : null,
      message: this.message, needsRebuy: this.needsRebuy,
      dealCost: this.dealCost, canDeal: this.canDeal, activeStake: this.activeStake,
      activeIndex: this.activeIndex, currentSpot: this.current?.spot ?? null,
      spots: this.spots.map((s) => ({
        spot: s.spot, cards: s.cards.map(cardKey), bets: [...s.bets], activeBets: s.bets.filter(Boolean).length, pulled: s.pulled,
        result: s.result ? { name: s.result.hand.name, odds: s.result.hand.odds, returned: s.result.returned, text: s.result.text, winning: s.result.hand.winning } : null,
      })),
      roundReturned: this.roundReturned, roundNet: this.phase === 'showdown' ? this.roundNet : 0, roundCost: this.roundCost,
      mainCost: this.mainCost, sideCost: this.sideCost,
      sideActive: { ...this.sideActive }, sideWager: { ...this.sideWager }, liveSideBets: this.liveSideBets,
      sideCosts: Object.fromEntries(SIDE_BET_IDS.map((id) => [id, this.sideCostOf(id)])),
      sidePlaced: this.sidePlaced.map((p) => ({ ...p })),
      sideResults: this.sideResults.map((r) => ({ ...r })),
      desertTrioWon: this.desertTrioWon, sideBetWon: this.sideBetWon,
    };
  }
}

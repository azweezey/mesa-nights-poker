// Jacks or Better: classic full-pay 9/6 video poker (99.54% with optimal play).
// Pure, deterministic logic, no rendering. Shared by the app and scripts/test-jacksorbetter.mjs.
//
// Round:
//   1. BET 1..5 coins (default 5, for the 5-coin Royal Flush bonus). Each coin = the selected chip unit.
//   2. DEAL posts coins x unit and deals 5 cards face up. Tap cards to HOLD them.
//   3. DRAW replaces every card that is not held with the next cards from the remaining 47-card deck.
//   4. The final 5 cards pay per the 9/6 paytable (total return in coins, stake included):
//        Royal Flush      250 / 500 / 750 / 1000 / 4000 coins for 1..5 coins (800 per coin at 5 coins)
//        Straight Flush   50 per coin
//        Four of a Kind   25 per coin
//        Full House        9 per coin
//        Flush             6 per coin
//        Straight          4 per coin
//        Three of a Kind   3 per coin
//        Two Pair          2 per coin
//        Jacks or Better   1 per coin (pair of Jacks, Queens, Kings or Aces: stake back)
//        Low pair (2..10) or nothing: 0
import { money, newDeck, rankShort, shuffle, START_BANKROLL, type Card } from '../rules';

export type VPRank = 'royal' | 'straight-flush' | 'four' | 'full-house' | 'flush' | 'straight' | 'three' | 'two-pair' | 'jacks-or-better' | 'low-pair' | 'high-card';

export const VP_NAMES: Record<VPRank, string> = {
  royal: 'Royal Flush', 'straight-flush': 'Straight Flush', four: 'Four of a Kind', 'full-house': 'Full House',
  flush: 'Flush', straight: 'Straight', three: 'Three of a Kind', 'two-pair': 'Two Pair',
  'jacks-or-better': 'Jacks or Better', 'low-pair': 'Low Pair', 'high-card': 'High Card',
};

// Return per coin for 1..4 coins (and for 5 coins, except the Royal Flush).
export const VP_PER_COIN: Record<VPRank, number> = {
  royal: 250, 'straight-flush': 50, four: 25, 'full-house': 9, flush: 6, straight: 4, three: 3, 'two-pair': 2,
  'jacks-or-better': 1, 'low-pair': 0, 'high-card': 0,
};
export const ROYAL_5_COINS = 4000;

export const SUIT_INDEX: Record<string, number> = { S: 0, H: 1, D: 2, C: 3 };
// card id 0..51 = suit * 13 + (rank - 2)
export const cardId = (c: Card) => SUIT_INDEX[c.suit] * 13 + (c.rank - 2);

// Classify exactly 5 card ids.
export function classifyIds(ids: ArrayLike<number>): VPRank {
  const cnt = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
  let mask = 0;
  const suit0 = (ids[0] / 13) | 0;
  let flush = true;
  for (let i = 0; i < 5; i++) {
    const id = ids[i];
    const r = id % 13;
    cnt[r]++;
    mask |= 1 << r;
    if (((id / 13) | 0) !== suit0) flush = false;
  }
  let pairs = 0, trips = false, four = false, pairRank = -1;
  for (let r = 0; r < 13; r++) {
    const c = cnt[r];
    if (c === 2) { pairs++; pairRank = r; }
    else if (c === 3) trips = true;
    else if (c === 4) four = true;
  }
  let straight = false;
  if (pairs === 0 && !trips && !four) {
    // 5 distinct ranks: straight if the span is 4, or the wheel A-2-3-4-5 (A,5,4,3,2)
    let lo = 0; while (!(mask & (1 << lo))) lo++;
    let hi = 12; while (!(mask & (1 << hi))) hi--;
    straight = hi - lo === 4 || mask === ((1 << 12) | 0b1111);
  }
  if (straight && flush) return (mask & (1 << 12)) && (mask & (1 << 8)) && !(mask & 0b1111) && (mask >> 8) === 0b11111 ? 'royal' : 'straight-flush';
  if (four) return 'four';
  if (trips && pairs === 1) return 'full-house';
  if (flush) return 'flush';
  if (straight) return 'straight';
  if (trips) return 'three';
  if (pairs === 2) return 'two-pair';
  if (pairs === 1) return pairRank >= 9 ? 'jacks-or-better' : 'low-pair';
  return 'high-card';
}

export function classifyHand(cards: Card[]): VPRank {
  if (cards.length !== 5) throw new Error('need 5 cards');
  return classifyIds(cards.map(cardId));
}

// Total coins returned (stake included) for a hand rank at a coin bet.
export function payoutCoins(rank: VPRank, coins: number): number {
  if (rank === 'royal' && coins === 5) return ROYAL_5_COINS;
  return VP_PER_COIN[rank] * coins;
}

export type VPPhase = 'betting' | 'hold' | 'showdown';

export interface VPResult { rank: VPRank; name: string; coinsWon: number; won: number; wager: number }

export class JacksOrBetterGame {
  bankroll = START_BANKROLL;
  unit = 25;
  coins = 5;
  phase: VPPhase = 'betting';
  cards: Card[] = [];
  dealt: Card[] = [];
  held: boolean[] = [false, false, false, false, false];
  bet = 0;
  result: VPResult | null = null;
  rigged: Card[] | null = null; // test hook: [5 dealt cards, ...draw order]
  message = 'pick a chip and coins, then press deal';
  roundStart = START_BANKROLL;
  private rest: Card[] = [];

  get wager(): number { return this.coins * this.unit; }
  get canDeal(): boolean { return (this.phase === 'betting' || this.phase === 'showdown') && this.bankroll >= this.wager; }
  get needsRebuy(): boolean { return (this.phase === 'betting' || this.phase === 'showdown') && this.bankroll < this.unit; }
  get holding(): boolean { return this.phase === 'hold'; }
  get roundNet(): number { return this.bankroll - this.roundStart; }
  get holdMask(): number { return this.held.reduce((m, h, i) => m | (h ? 1 << i : 0), 0); }

  setUnit(u: number): boolean {
    if (this.phase === 'hold' || ![5, 25, 100].includes(u)) return false;
    this.unit = u;
    this.message = this.bettingMessage();
    return true;
  }
  setCoins(n: number): boolean {
    if (this.phase === 'hold' || !(n >= 1 && n <= 5 && Number.isInteger(n))) return false;
    this.coins = n;
    this.message = this.bettingMessage();
    return true;
  }

  bettingMessage(): string {
    if (this.needsRebuy) return 'out of chips: rebuy';
    if (this.bankroll < this.wager) return 'not enough chips for ' + this.coins + ' coins: lower the coins or the chip, or reset chips';
    return this.coins + ' coin' + (this.coins === 1 ? '' : 's') + ' × ' + money(this.unit) + ' = ' + money(this.wager) + ' · press deal';
  }

  private riggedDeck(first: Card[]): Card[] {
    const used = new Set(first.map((c) => c.rank + c.suit));
    return [...first, ...shuffle(newDeck().filter((c) => !used.has(c.rank + c.suit)))];
  }

  deal(): boolean {
    if (this.phase === 'showdown') this.nextHand();
    if (this.phase !== 'betting') return false;
    if (this.bankroll < this.wager) { this.message = this.bettingMessage(); return false; }
    this.roundStart = this.bankroll;
    this.bet = this.wager;
    this.bankroll -= this.bet;
    const deck = this.rigged ? this.riggedDeck(this.rigged) : shuffle(newDeck());
    this.rigged = null;
    this.dealt = deck.slice(0, 5);
    this.cards = this.dealt.slice();
    this.rest = deck.slice(5);
    this.held = [false, false, false, false, false];
    this.result = null;
    this.phase = 'hold';
    this.message = 'tap cards to hold, then press draw';
    return true;
  }

  toggleHold(i: number): boolean {
    if (this.phase !== 'hold' || !(i >= 0 && i < 5)) return false;
    this.held[i] = !this.held[i];
    const n = this.held.filter(Boolean).length;
    this.message = n === 0 ? 'no cards held · draw 5 · press draw' : 'holding ' + n + ' card' + (n === 1 ? '' : 's') + ' · press draw';
    return true;
  }
  clearHolds(): boolean {
    if (this.phase !== 'hold') return false;
    this.held = [false, false, false, false, false];
    this.message = 'holds cleared · press draw';
    return true;
  }
  setHoldMask(mask: number): boolean {
    if (this.phase !== 'hold') return false;
    for (let i = 0; i < 5; i++) this.held[i] = Boolean(mask & (1 << i));
    return true;
  }

  draw(): boolean {
    if (this.phase !== 'hold') return false;
    let k = 0;
    for (let i = 0; i < 5; i++) if (!this.held[i]) this.cards[i] = this.rest[k++];
    const rank = classifyHand(this.cards);
    const coinsWon = payoutCoins(rank, this.coins);
    const won = coinsWon * this.unit;
    this.bankroll += won;
    this.result = { rank, name: VP_NAMES[rank], coinsWon, won, wager: this.bet };
    this.phase = 'showdown';
    const net = this.roundNet;
    this.message = (coinsWon > 0 ? this.result.name + ' · ' + coinsWon + ' coins · +' + money(won) : this.result.name + ' · no win')
      + ' · net ' + (net >= 0 ? '+' : '−') + money(Math.abs(net));
    return true;
  }

  // chips still in play if the round is abandoned mid-hand (mode switch)
  abandonRefund(): number { return this.phase === 'hold' ? this.bet : 0; }

  nextHand(): boolean {
    if (this.phase !== 'showdown') return false;
    this.resetRound();
    return true;
  }

  resetRound(): void {
    this.phase = 'betting';
    this.cards = []; this.dealt = []; this.rest = [];
    this.held = [false, false, false, false, false];
    this.bet = 0;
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
      mode: 'jacks-or-better', bankroll: this.bankroll, unit: this.unit, coins: this.coins, phase: this.phase,
      cards: this.cards.map(key), dealt: this.dealt.map(key), held: this.held.slice(), holdMask: this.holdMask,
      bet: this.bet, wager: this.wager, result: this.result ? { ...this.result } : null,
      message: this.message, needsRebuy: this.needsRebuy, canDeal: this.canDeal, roundNet: this.phase === 'showdown' ? this.roundNet : 0,
    };
  }
}

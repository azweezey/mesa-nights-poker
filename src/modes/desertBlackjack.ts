// Desert Blackjack: classic 6-deck Vegas blackjack, dealer stands on all 17s (S17), natural blackjack pays 3:2.
// Optional Sunburst Pairs side bet on your first 2 cards.
// Pure, deterministic logic, no rendering. Shared by the app and scripts/test-desertblackjack.mjs.
//
// Round:
//   1. Player posts the Main Bet (selected chip) + optional Sunburst Pairs (1 unit).
//   2. Player gets 2 cards face up. Dealer gets 2 cards: 1 face up, 1 hole card face down.
//   3. Sunburst Pairs settles right away on the player's first 2 cards (same rank):
//        Suited Pair 25:1, Same-Color Pair 12:1, Mixed-Color Pair 6:1.
//   4. Dealer Ace up: Insurance is offered (half the Main Bet, pays 2:1 if the dealer has blackjack).
//   5. Naturals: both blackjack = push; player only = 3:2 right away; dealer only = main bet loses (insurance pays 2:1).
//   6. Player turn: HIT, STAND, DOUBLE (any 2-card hand incl. after a split, 1 card then stand),
//      SPLIT (first 2 cards of equal point value, up to 2 hands; split Aces get 1 card each and stand;
//      21 on a split hand is a normal 21, pays 1:1).
//   7. Dealer turn (if any player hand did not bust): flips the hole card, hits on 16 or less, stands on all 17s.
//      Each hand: win 1:1, push returns the bet, lose forfeits the bet.
// Payouts are "odds : 1": a winning bet returns its stake plus odds x stake. A push returns the stake.
import { money, newDeck, rankShort, shuffle, START_BANKROLL, type Card } from '../rules';

export const SHOE_DECKS = 6;
export const SHOE_SIZE = 52 * SHOE_DECKS;
export const RESHUFFLE_BELOW = 52;

export function newShoe(): Card[] {
  const shoe: Card[] = [];
  for (let d = 0; d < SHOE_DECKS; d++) shoe.push(...newDeck());
  return shoe;
}

export const bjValue = (c: Card) => (c.rank === 14 ? 11 : Math.min(c.rank, 10));
export const isTenValue = (c: Card) => c.rank >= 10 && c.rank <= 13;

export interface BJScore { bestTotal: number; isSoft: boolean; isBlackjack: boolean; isBust: boolean }

// Best total: Aces count 11 unless that busts. isBlackjack = exactly 2 cards totalling 21.
export function scoreHand(cards: Card[]): BJScore {
  let total = 0, aces = 0;
  for (const c of cards) { total += bjValue(c); if (c.rank === 14) aces++; }
  let soft = aces > 0;
  while (total > 21 && aces > 0) { total -= 10; aces--; }
  if (aces === 0) soft = false;
  return { bestTotal: total, isSoft: soft && total <= 21, isBlackjack: cards.length === 2 && total === 21, isBust: total > 21 };
}

export type PairsKind = 'suited' | 'colored' | 'mixed' | null;
const isRed = (c: Card) => c.suit === 'H' || c.suit === 'D';

// Sunburst Pairs: the player's first 2 cards share a rank.
export function sunburstPairs(cards: Card[]): { kind: PairsKind; odds: number; name: string } {
  if (cards.length < 2 || cards[0].rank !== cards[1].rank) return { kind: null, odds: 0, name: 'no pair' };
  if (cards[0].suit === cards[1].suit) return { kind: 'suited', odds: 25, name: 'Suited Pair' };
  if (isRed(cards[0]) === isRed(cards[1])) return { kind: 'colored', odds: 12, name: 'Same-Color Pair' };
  return { kind: 'mixed', odds: 6, name: 'Mixed-Color Pair' };
}

export type BJPhase = 'betting' | 'insurance' | 'player' | 'showdown';
export type BJOutcome = 'blackjack' | 'win' | 'push' | 'lose' | 'bust';

export interface BJHand {
  cards: Card[];
  bet: number;
  done: boolean;
  doubled: boolean;
  fromSplit: boolean;
  splitAce: boolean;
  outcome: BJOutcome | null;
  returned: number;
}

export interface BJResult {
  hands: { cards: Card[]; total: number; bet: number; outcome: BJOutcome; returned: number; doubled: boolean }[];
  dealerTotal: number;
  dealerBlackjack: boolean;
  insuranceBet: number;
  insuranceReturned: number;
  pairsBet: number;
  pairsOdds: number;
  pairsReturned: number;
  returned: number;
  text: string;
}

const newHand = (cards: Card[], bet: number, fromSplit = false): BJHand => ({ cards, bet, done: false, doubled: false, fromSplit, splitAce: false, outcome: null, returned: 0 });

export class DesertBlackjackGame {
  bankroll = START_BANKROLL;
  unit = 25;
  pairsOn = false;
  phase: BJPhase = 'betting';
  hands: BJHand[] = [];
  active = 0;
  dealer: Card[] = [];
  dealerRevealed = false;
  bet = 0;
  pairs = 0;
  pairsResult: { kind: PairsKind; odds: number; name: string; returned: number } | null = null;
  insuranceBet = 0;
  insuranceTaken = false;
  insuranceReturned = 0;
  result: BJResult | null = null;
  shoe: Card[] = [];
  dealt = 0;          // cards dealt from the shoe since the last shuffle
  shuffles = 0;
  rigged: Card[] | null = null; // test hook: next cards in deal order [p1, dealer up, p2, dealer hole, ...]
  message = 'pick a chip and press deal';
  roundStart = START_BANKROLL;

  constructor() { this.reshuffle(); }

  get pairsWager(): number { return this.pairsOn ? this.unit : 0; }
  get dealCost(): number { return this.unit + this.pairsWager; }
  get canDeal(): boolean { return this.phase === 'betting' && this.bankroll >= this.dealCost; }
  get needsRebuy(): boolean { return (this.phase === 'betting' || this.phase === 'showdown') && this.bankroll < 5; }
  get roundNet(): number { return this.bankroll - this.roundStart; }
  get remaining(): number { return this.shoe.length - this.dealt; }
  get hand(): BJHand | null { return this.phase === 'player' ? this.hands[this.active] ?? null : null; }
  get insuranceOffer(): boolean { return this.phase === 'insurance'; }
  get deciding(): boolean { return this.phase === 'player' || this.phase === 'insurance'; }
  get canHit(): boolean { const h = this.hand; return Boolean(h && !h.done); }
  get canStand(): boolean { return this.canHit; }
  get canDouble(): boolean { const h = this.hand; return Boolean(h && !h.done && h.cards.length === 2 && !h.splitAce && this.bankroll >= h.bet); }
  get canSplit(): boolean {
    if (this.hands.length !== 1 || this.phase !== 'player') return false;
    const h = this.hands[0];
    return !h.done && h.cards.length === 2 && bjValue(h.cards[0]) === bjValue(h.cards[1]) && this.bankroll >= h.bet;
  }
  get canInsure(): boolean { return this.phase === 'insurance' && this.bankroll >= this.bet / 2; }
  get inPlay(): number {
    if (this.phase === 'betting' || this.phase === 'showdown') return 0;
    return this.hands.reduce((n, h) => n + h.bet, 0) + this.insuranceBet;
  }
  get playerCards(): Card[] { return this.hands.flatMap((h) => h.cards); }
  get dealerUp(): Card | null { return this.dealer.length ? this.dealer[0] : null; }

  // Dealer total shown to the player: only the upcard until the hole card flips.
  dealerShownTotal(): string {
    if (!this.dealer.length) return '';
    if (!this.dealerRevealed) return String(bjValue(this.dealer[0]) === 11 ? 'A' : bjValue(this.dealer[0]));
    return String(scoreHand(this.dealer).bestTotal);
  }

  reshuffle(): void {
    this.shoe = shuffle(newShoe());
    this.dealt = 0;
    this.shuffles++;
  }

  private draw(): Card {
    if (this.rigged && this.rigged.length) return this.rigged.shift()!;
    if (this.dealt >= this.shoe.length) this.reshuffle();
    return this.shoe[this.dealt++];
  }

  setUnit(u: number): boolean {
    if (this.phase !== 'betting' || ![5, 25, 100].includes(u)) return false;
    this.unit = u;
    this.message = this.bettingMessage();
    return true;
  }
  setPairs(on: boolean): boolean {
    if (this.phase !== 'betting') return false;
    this.pairsOn = on;
    this.message = this.bettingMessage();
    return true;
  }
  togglePairs(): boolean { return this.setPairs(!this.pairsOn); }

  bettingMessage(): string {
    if (this.needsRebuy) return 'out of chips: rebuy';
    if (this.bankroll < this.dealCost) return 'not enough chips for the bet' + (this.pairsOn ? ' + sunburst pairs' : '') + ': lower the chip or reset chips';
    return 'main bet ' + money(this.unit) + (this.pairsOn ? ' + sunburst pairs ' + money(this.unit) : '') + ' · press deal';
  }

  deal(): boolean {
    if (this.phase === 'showdown') this.nextHand();
    if (this.phase !== 'betting') return false;
    if (this.bankroll < this.dealCost) { this.message = this.bettingMessage(); return false; }
    if (this.remaining < RESHUFFLE_BELOW) this.reshuffle();
    this.roundStart = this.bankroll;
    this.bet = this.unit;
    this.pairs = this.pairsWager;
    this.bankroll -= this.bet + this.pairs;
    const p1 = this.draw(), d1 = this.draw(), p2 = this.draw(), d2 = this.draw();
    this.hands = [newHand([p1, p2], this.bet)];
    this.active = 0;
    this.dealer = [d1, d2];
    this.dealerRevealed = false;
    this.result = null;
    this.insuranceBet = 0; this.insuranceTaken = false; this.insuranceReturned = 0;

    // Sunburst Pairs settles on the initial 2 cards
    const sp = sunburstPairs([p1, p2]);
    const pairsReturned = this.pairs > 0 && sp.odds > 0 ? this.pairs * (sp.odds + 1) : 0;
    this.pairsResult = this.pairs > 0 ? { ...sp, returned: pairsReturned } : null;
    this.bankroll += pairsReturned;
    const pairsNote = this.pairsResult ? (sp.odds > 0 ? ' · sunburst pairs ' + sp.name.toLowerCase() + ' ' + sp.odds + ':1 +' + money(pairsReturned) : ' · sunburst pairs −' + money(this.pairs)) : '';

    if (d1.rank === 14) {
      this.phase = 'insurance';
      this.message = 'dealer shows an ace · insurance?' + pairsNote;
      return true;
    }
    if (this.checkNaturals()) return true;
    this.phase = 'player';
    this.message = 'hit, stand' + (this.canDouble ? ', double' : '') + (this.canSplit ? ' or split' : '') + pairsNote;
    this.autoAdvance();
    return true;
  }

  // Returns true if the round ended on naturals.
  private checkNaturals(): boolean {
    const pbj = scoreHand(this.hands[0].cards).isBlackjack;
    const dbj = scoreHand(this.dealer).isBlackjack;
    if (!pbj && !dbj) return false;
    this.dealerRevealed = true;
    this.settleNaturals(pbj, dbj);
    return true;
  }

  private settleNaturals(pbj: boolean, dbj: boolean) {
    const h = this.hands[0];
    h.done = true;
    if (this.insuranceTaken && dbj) this.insuranceReturned = this.insuranceBet * 3;
    if (pbj && dbj) { h.outcome = 'push'; h.returned = h.bet; }
    else if (pbj) { h.outcome = 'blackjack'; h.returned = h.bet * 2.5; }
    else { h.outcome = 'lose'; h.returned = 0; }
    this.finish();
  }

  insurance(take: boolean): boolean {
    if (this.phase !== 'insurance') return false;
    if (take && !this.canInsure) return false;
    this.insuranceTaken = take;
    this.insuranceBet = take ? this.bet / 2 : 0;
    this.bankroll -= this.insuranceBet;
    if (this.checkNaturals()) return true;
    // dealer has no blackjack: insurance loses
    this.phase = 'player';
    this.message = (take ? 'insurance lost · ' : '') + 'hit, stand' + (this.canDouble ? ', double' : '') + (this.canSplit ? ' or split' : '');
    return true;
  }

  hit(): boolean {
    const h = this.hand;
    if (!h || h.done) return false;
    h.cards.push(this.draw());
    const s = scoreHand(h.cards);
    if (s.isBust || s.bestTotal === 21) h.done = true;
    this.afterAction();
    return true;
  }

  stand(): boolean {
    const h = this.hand;
    if (!h || h.done) return false;
    h.done = true;
    this.afterAction();
    return true;
  }

  double(): boolean {
    const h = this.hand;
    if (!h || !this.canDouble) return false;
    this.bankroll -= h.bet;
    h.bet *= 2;
    h.doubled = true;
    h.cards.push(this.draw());
    h.done = true;
    this.afterAction();
    return true;
  }

  split(): boolean {
    if (!this.canSplit) return false;
    const h = this.hands[0];
    this.bankroll -= h.bet;
    const aces = h.cards[0].rank === 14;
    const a = newHand([h.cards[0]], h.bet, true);
    const b = newHand([h.cards[1]], h.bet, true);
    a.splitAce = aces; b.splitAce = aces;
    this.hands = [a, b];
    a.cards.push(this.draw());
    b.cards.push(this.draw());
    for (const x of this.hands) if (aces || scoreHand(x.cards).bestTotal === 21 || scoreHand(x.cards).isBust) x.done = true;
    this.active = 0;
    this.afterAction();
    return true;
  }

  private afterAction() {
    // move to the next unfinished hand
    while (this.active < this.hands.length && this.hands[this.active].done) this.active++;
    if (this.active < this.hands.length) {
      const h = this.hands[this.active];
      this.message = (this.hands.length > 1 ? 'hand ' + (this.active + 1) + ' · ' : '') + scoreHand(h.cards).bestTotal + ' · hit or stand' + (this.canDouble ? ' · double' : '') + (this.canSplit ? ' · split' : '');
      return;
    }
    this.dealerTurn();
  }

  private autoAdvance() { /* reserved: naturals are handled before the player turn */ }

  private dealerTurn() {
    this.dealerRevealed = true;
    const anyLive = this.hands.some((h) => !scoreHand(h.cards).isBust);
    if (anyLive) {
      while (scoreHand(this.dealer).bestTotal <= 16) this.dealer.push(this.draw());
    }
    const d = scoreHand(this.dealer);
    for (const h of this.hands) {
      const p = scoreHand(h.cards);
      if (p.isBust) { h.outcome = 'bust'; h.returned = 0; }
      else if (d.isBust || p.bestTotal > d.bestTotal) { h.outcome = 'win'; h.returned = h.bet * 2; }
      else if (p.bestTotal === d.bestTotal) { h.outcome = 'push'; h.returned = h.bet; }
      else { h.outcome = 'lose'; h.returned = 0; }
    }
    this.finish();
  }

  private finish() {
    this.phase = 'showdown';
    this.dealerRevealed = true;
    const handsReturned = this.hands.reduce((n, h) => n + h.returned, 0);
    this.bankroll += handsReturned + this.insuranceReturned;
    const pairsReturned = this.pairsResult?.returned ?? 0;
    const label = (o: BJOutcome | null) => o === 'blackjack' ? 'blackjack 3:2' : o === 'win' ? 'win' : o === 'push' ? 'push' : o === 'bust' ? 'bust' : 'lose';
    const parts: string[] = [];
    this.hands.forEach((h, i) => parts.push((this.hands.length > 1 ? 'hand ' + (i + 1) + ' ' : '') + scoreHand(h.cards).bestTotal + ' ' + label(h.outcome)));
    parts.push('dealer ' + scoreHand(this.dealer).bestTotal + (scoreHand(this.dealer).isBlackjack ? ' (blackjack)' : ''));
    if (this.insuranceTaken) parts.push(this.insuranceReturned > 0 ? 'insurance 2:1 +' + money(this.insuranceReturned) : 'insurance −' + money(this.insuranceBet));
    if (this.pairsResult) parts.push(this.pairsResult.odds > 0 ? 'sunburst pairs ' + this.pairsResult.odds + ':1' : 'sunburst pairs lost');
    const net = this.roundNet;
    this.result = {
      hands: this.hands.map((h) => ({ cards: h.cards.slice(), total: scoreHand(h.cards).bestTotal, bet: h.bet, outcome: h.outcome ?? 'lose', returned: h.returned, doubled: h.doubled })),
      dealerTotal: scoreHand(this.dealer).bestTotal,
      dealerBlackjack: scoreHand(this.dealer).isBlackjack,
      insuranceBet: this.insuranceBet, insuranceReturned: this.insuranceReturned,
      pairsBet: this.pairs, pairsOdds: this.pairsResult?.odds ?? 0, pairsReturned,
      returned: handsReturned + this.insuranceReturned + pairsReturned,
      text: parts.join(' · '),
    };
    this.message = this.result.text + ' · net ' + (net >= 0 ? '+' : '−') + money(Math.abs(net));
  }

  // chips still in play if the round is abandoned mid-hand (mode switch)
  abandonRefund(): number {
    if (this.phase === 'insurance') return this.bet;
    if (this.phase === 'player') return this.hands.reduce((n, h) => n + h.bet, 0);
    return 0;
  }

  nextHand(): boolean {
    if (this.phase !== 'showdown') return false;
    this.resetRound();
    return true;
  }

  resetRound(): void {
    this.phase = 'betting';
    this.hands = []; this.active = 0; this.dealer = [];
    this.dealerRevealed = false;
    this.bet = 0; this.pairs = 0; this.pairsResult = null;
    this.insuranceBet = 0; this.insuranceTaken = false; this.insuranceReturned = 0;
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
      mode: 'desert-blackjack', bankroll: this.bankroll, unit: this.unit, phase: this.phase,
      pairsOn: this.pairsOn, bet: this.bet, pairs: this.pairs,
      pairsResult: this.pairsResult ? { ...this.pairsResult } : null,
      hands: this.hands.map((h) => ({ cards: h.cards.map(key), total: scoreHand(h.cards).bestTotal, soft: scoreHand(h.cards).isSoft, bet: h.bet, done: h.done, doubled: h.doubled, fromSplit: h.fromSplit, outcome: h.outcome })),
      active: this.active,
      player: (this.hands[this.active] ?? this.hands[0])?.cards.map(key) ?? [],
      dealer: this.dealer.map((c, i) => (i === 1 && !this.dealerRevealed ? '??' : key(c))),
      dealerCards: this.dealer.map(key),
      dealerRevealed: this.dealerRevealed,
      dealerShown: this.dealerShownTotal(),
      insuranceBet: this.insuranceBet, insuranceTaken: this.insuranceTaken,
      canHit: this.canHit, canStand: this.canStand, canDouble: this.canDouble, canSplit: this.canSplit, canInsure: this.canInsure,
      result: this.result ? { ...this.result, hands: this.result.hands.map((h) => ({ ...h, cards: h.cards.map(key) })) } : null,
      message: this.message, needsRebuy: this.needsRebuy, canDeal: this.canDeal, dealCost: this.dealCost,
      roundNet: done ? this.roundNet : 0, remaining: this.remaining, shuffles: this.shuffles,
    };
  }
}

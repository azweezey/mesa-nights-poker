// Desert Blackjack: classic 6-deck Vegas blackjack with optional rules picker (S17/H17, 3:2/6:5, late surrender),
// Hi-Lo card counting trainer (seen cards only), and bankroll variance guide. For education only.
// Pure, deterministic logic, no rendering. Shared by the app and scripts/test-desertblackjack.mjs.
import { money, newDeck, rankShort, shuffle, START_BANKROLL, type Card } from '../rules';

export const SHOE_DECKS = 6;
export const SHOE_SIZE = 52 * SHOE_DECKS;
export const RESHUFFLE_BELOW = 52;
export const MAX_BET_UNITS = 8;

export interface BJRules {
  hitSoft17: boolean;            // false = S17 (default), true = H17
  blackjackPayout: '3:2' | '6:5'; // '3:2' (default) or '6:5'
  lateSurrender: boolean;        // false (default) or true
}

export const DEFAULT_BJ_RULES: BJRules = {
  hitSoft17: false,
  blackjackPayout: '3:2',
  lateSurrender: false,
};

export const BJ_EDUCATION_LABEL = 'For education only · play money only';

export const BJ_EDUCATIONAL_NOTE =
  'For education only · play money only. Counting in your head is legal, but using a phone or device to count in a real casino is illegal in some states. Follow house rules — casinos set table rules, limits, and continuous shufflers to manage risk and may ask a player to stop. The house keeps an edge on typical play, and short-run results vary widely.';

export const BJ_RULE_EXPLANATIONS = {
  soft17: 'S17 vs H17: dealer hitting soft 17 adds ~0.22% house edge. Casinos often use H17 on lower-minimum tables to cover costs, while S17 gives players a slightly higher return.',
  payout: '3:2 vs 6:5: paying 6:5 on a natural blackjack adds ~1.39% house edge. Casinos offer 6:5 on some lower-limit tables, while 3:2 is the traditional full-pay rule.',
  surrender: 'Late surrender: recovering half the bet on tough starting hands trims ~0.07%–0.09% off the house edge. Many tables omit it to keep play simple and preserve house margin.',
} as const;

export const BJ_BANKROLL_NOTE =
  'For education only · responsible limits & variance illustration. This is a rough estimate, not a guarantee. Short-run swings can be large even with careful sizing. Casinos also set table minimums and maximums to manage their own variance.';

export function newShoe(): Card[] {
  const shoe: Card[] = [];
  for (let d = 0; d < SHOE_DECKS; d++) shoe.push(...newDeck());
  return shoe;
}

export const bjValue = (c: Card) => (c.rank === 14 ? 11 : Math.min(c.rank, 10));
export const isTenValue = (c: Card) => c.rank >= 10 && c.rank <= 13;

// Hi-Lo tag: 2-6 = +1, 7-9 = 0, 10-A = -1.
export function hiLoValue(c: Card): -1 | 0 | 1 {
  if (c.rank >= 2 && c.rank <= 6) return 1;
  if (c.rank >= 10) return -1;
  return 0;
}

// Modest 1-8 counting spread: 1u at TC <= +1, 2u at +2, 4u at +3, 6u at +4, 8u at +5+.
export function suggestedSpreadUnits(trueCount: number): number {
  if (trueCount >= 5) return 8;
  if (trueCount >= 4) return 6;
  if (trueCount >= 3) return 4;
  if (trueCount >= 2) return 2;
  return 1;
}

export interface BJBankrollGuide {
  bankroll: number;
  spreadMax: number;
  recommendedUnit: number;     // conservative estimate: floor(bankroll / 200)
  playableChip: 5 | 25 | 100;  // closest table chip not exceeding recommendedUnit (or $5 min)
  maxSpreadBet: number;        // recommendedUnit * spreadMax
  underfundedForMinChip: boolean;
  est100HandSwing: number;     // rough 1-SD swing illustration (~1.15 * unit * sqrt(100))
  formulaNote: string;
}

// Conservative educational approximation: 1/200 of bankroll (~200 base units / 25 max bets for a 1-8 spread).
// Standard blackjack single-hand SD is ~1.15 units (variance ~1.32), so 100 flat-unit hands have 1-SD ~11.5 units.
export function estimateBankrollGuide(bankroll: number, spreadMax = MAX_BET_UNITS): BJBankrollGuide {
  const safeBank = Math.max(0, Math.floor(bankroll));
  const recommendedUnit = Math.max(1, Math.floor(safeBank / 200));
  const playableChip: 5 | 25 | 100 = recommendedUnit >= 100 ? 100 : recommendedUnit >= 25 ? 25 : 5;
  const underfundedForMinChip = safeBank < 1000; // $5 * 200 = $1,000
  const maxSpreadBet = recommendedUnit * spreadMax;
  const est100HandSwing = Math.round(1.15 * recommendedUnit * 10); // sqrt(100) = 10
  return {
    bankroll: safeBank,
    spreadMax,
    recommendedUnit,
    playableChip,
    maxSpreadBet,
    underfundedForMinChip,
    est100HandSwing,
    formulaNote: 'Estimate: ~1/200 of bankroll per base unit for a 1–' + spreadMax + ' spread (~25 max bets). Single-hand SD is ~1.15 units, so a normal 100-hand swing at 1 unit is roughly ±' + money(est100HandSwing) + '.',
  };
}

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
export type BJOutcome = 'blackjack' | 'win' | 'push' | 'lose' | 'bust' | 'surrender';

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
const roundCents = (v: number) => Math.round(v * 100) / 100;

export class DesertBlackjackGame {
  bankroll = START_BANKROLL;
  unit = 25;
  betUnits = 1;       // 1..8 multiplier so counting spreads are placeable with $5/$25/$100 chips
  pairsOn = false;
  rules: BJRules = { ...DEFAULT_BJ_RULES };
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
  runningCount = 0;   // Hi-Lo running count of seen cards only
  seenCards = 0;      // count of seen cards since last shuffle (excludes unrevealed hole card)
  private holeCounted = false;
  handsSinceShuffle = 0;
  rigged: Card[] | null = null; // test hook: next cards in deal order [p1, dealer up, p2, dealer hole, ...]
  message = 'pick a chip and press deal';
  roundStart = START_BANKROLL;

  constructor() { this.reshuffle(); }

  get mainBet(): number { return this.unit * this.betUnits; }
  get pairsWager(): number { return this.pairsOn ? this.unit : 0; }
  get dealCost(): number { return this.mainBet + this.pairsWager; }
  get canDeal(): boolean { return this.phase === 'betting' && this.bankroll >= this.dealCost; }
  get needsRebuy(): boolean { return (this.phase === 'betting' || this.phase === 'showdown') && this.bankroll < 5; }
  get roundNet(): number { return roundCents(this.bankroll - this.roundStart); }
  get remaining(): number { return this.shoe.length - this.dealt; }
  // Estimate remaining decks to the nearest half deck (minimum 0.5).
  get decksRemaining(): number {
    const unseen = Math.max(26, SHOE_SIZE - this.seenCards);
    return Math.max(0.5, Math.round((unseen / 52) * 2) / 2);
  }
  get trueCountExact(): number { return this.runningCount / this.decksRemaining; }
  get trueCount(): number { return Math.round(this.trueCountExact * 10) / 10; }
  get suggestedUnits(): number { return suggestedSpreadUnits(this.trueCountExact); }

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
  // Late surrender: only first decision on initial 2-card hand, after dealer checks for blackjack, not after split/hit/double.
  get canSurrender(): boolean {
    if (!this.rules.lateSurrender || this.phase !== 'player' || this.hands.length !== 1) return false;
    const h = this.hands[0];
    return Boolean(h && !h.done && !h.fromSplit && h.cards.length === 2);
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

  private observeCard(c: Card): void {
    this.runningCount += hiLoValue(c);
    this.seenCards++;
  }

  private revealDealerHole(): void {
    this.dealerRevealed = true;
    if (!this.holeCounted && this.dealer.length >= 2) {
      this.holeCounted = true;
      this.observeCard(this.dealer[1]);
    }
  }

  reshuffle(): void {
    this.shoe = shuffle(newShoe());
    this.dealt = 0;
    this.shuffles++;
    this.runningCount = 0;
    this.seenCards = 0;
    this.holeCounted = false;
    this.handsSinceShuffle = 0;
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

  setBetUnits(n: number): boolean {
    if (this.phase !== 'betting' && this.phase !== 'showdown') return false;
    const clamped = Math.max(1, Math.min(MAX_BET_UNITS, Math.round(n)));
    if (!Number.isFinite(clamped)) return false;
    this.betUnits = clamped;
    this.message = this.bettingMessage();
    return true;
  }

  stepBetUnits(delta: number): boolean {
    return this.setBetUnits(this.betUnits + delta);
  }

  setRules(partial: Partial<BJRules>): boolean {
    if (this.phase !== 'betting' && this.phase !== 'showdown') return false;
    this.rules = {
      hitSoft17: typeof partial.hitSoft17 === 'boolean' ? partial.hitSoft17 : this.rules.hitSoft17,
      blackjackPayout: partial.blackjackPayout === '6:5' || partial.blackjackPayout === '3:2' ? partial.blackjackPayout : this.rules.blackjackPayout,
      lateSurrender: typeof partial.lateSurrender === 'boolean' ? partial.lateSurrender : this.rules.lateSurrender,
    };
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
    if (this.bankroll < this.dealCost) return 'not enough chips for the bet' + (this.pairsOn ? ' + sunburst pairs' : '') + ': lower the bet or reset chips';
    const mult = this.betUnits > 1 ? ' (' + this.betUnits + '×' + money(this.unit) + ')' : '';
    return 'main bet ' + money(this.mainBet) + mult + (this.pairsOn ? ' + sunburst pairs ' + money(this.unit) : '') + ' · press deal';
  }

  deal(): boolean {
    if (this.phase === 'showdown') this.nextHand();
    if (this.phase !== 'betting') return false;
    if (this.bankroll < this.dealCost) { this.message = this.bettingMessage(); return false; }
    if (this.remaining < RESHUFFLE_BELOW) this.reshuffle();
    this.roundStart = this.bankroll;
    this.bet = this.mainBet;
    this.pairs = this.pairsWager;
    this.bankroll = roundCents(this.bankroll - (this.bet + this.pairs));
    const p1 = this.draw(), d1 = this.draw(), p2 = this.draw(), d2 = this.draw();
    this.hands = [newHand([p1, p2], this.bet)];
    this.active = 0;
    this.dealer = [d1, d2];
    this.dealerRevealed = false;
    this.holeCounted = false;
    this.handsSinceShuffle++;
    // Count only the 3 cards the player can actually see (not d2, the face-down hole card).
    this.observeCard(p1);
    this.observeCard(d1);
    this.observeCard(p2);
    this.result = null;
    this.insuranceBet = 0; this.insuranceTaken = false; this.insuranceReturned = 0;

    // Sunburst Pairs settles on the initial 2 cards
    const sp = sunburstPairs([p1, p2]);
    const pairsReturned = this.pairs > 0 && sp.odds > 0 ? this.pairs * (sp.odds + 1) : 0;
    this.pairsResult = this.pairs > 0 ? { ...sp, returned: pairsReturned } : null;
    this.bankroll = roundCents(this.bankroll + pairsReturned);
    const pairsNote = this.pairsResult ? (sp.odds > 0 ? ' · sunburst pairs ' + sp.name.toLowerCase() + ' ' + sp.odds + ':1 +' + money(pairsReturned) : ' · sunburst pairs −' + money(this.pairs)) : '';

    if (d1.rank === 14) {
      this.phase = 'insurance';
      this.message = 'dealer shows an ace · insurance?' + pairsNote;
      return true;
    }
    if (this.checkNaturals()) return true;
    this.phase = 'player';
    this.message = this.playerPrompt() + pairsNote;
    this.autoAdvance();
    return true;
  }

  private playerPrompt(): string {
    const opts = ['hit', 'stand'];
    if (this.canDouble) opts.push('double');
    if (this.canSplit) opts.push('split');
    if (this.canSurrender) opts.push('surrender');
    if (opts.length <= 2) return opts.join(' or ');
    return opts.slice(0, -1).join(', ') + ' or ' + opts[opts.length - 1];
  }

  // Returns true if the round ended on naturals.
  private checkNaturals(): boolean {
    const pbj = scoreHand(this.hands[0].cards).isBlackjack;
    const dbj = scoreHand(this.dealer).isBlackjack;
    if (!pbj && !dbj) return false;
    this.revealDealerHole();
    this.settleNaturals(pbj, dbj);
    return true;
  }

  private settleNaturals(pbj: boolean, dbj: boolean) {
    const h = this.hands[0];
    h.done = true;
    if (this.insuranceTaken && dbj) this.insuranceReturned = roundCents(this.insuranceBet * 3);
    const bjMult = this.rules.blackjackPayout === '6:5' ? 2.2 : 2.5;
    if (pbj && dbj) { h.outcome = 'push'; h.returned = h.bet; }
    else if (pbj) { h.outcome = 'blackjack'; h.returned = roundCents(h.bet * bjMult); }
    else { h.outcome = 'lose'; h.returned = 0; }
    this.finish();
  }

  insurance(take: boolean): boolean {
    if (this.phase !== 'insurance') return false;
    if (take && !this.canInsure) return false;
    this.insuranceTaken = take;
    this.insuranceBet = take ? roundCents(this.bet / 2) : 0;
    this.bankroll = roundCents(this.bankroll - this.insuranceBet);
    if (this.checkNaturals()) return true;
    // dealer has no blackjack: insurance loses
    this.phase = 'player';
    this.message = (take ? 'insurance lost · ' : '') + this.playerPrompt();
    return true;
  }

  surrender(): boolean {
    if (!this.canSurrender) return false;
    const h = this.hands[0];
    h.done = true;
    h.outcome = 'surrender';
    h.returned = roundCents(h.bet / 2);
    this.revealDealerHole();
    this.finish();
    return true;
  }

  hit(): boolean {
    const h = this.hand;
    if (!h || h.done) return false;
    const c = this.draw();
    h.cards.push(c);
    this.observeCard(c);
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
    this.bankroll = roundCents(this.bankroll - h.bet);
    h.bet = roundCents(h.bet * 2);
    h.doubled = true;
    const c = this.draw();
    h.cards.push(c);
    this.observeCard(c);
    h.done = true;
    this.afterAction();
    return true;
  }

  split(): boolean {
    if (!this.canSplit) return false;
    const h = this.hands[0];
    this.bankroll = roundCents(this.bankroll - h.bet);
    const [c1, c2] = h.cards;
    const aces = c1.rank === 14 && c2.rank === 14;
    const d1 = this.draw();
    const d2 = this.draw();
    this.observeCard(d1);
    this.observeCard(d2);
    const h1 = newHand([c1, d1], h.bet, true);
    const h2 = newHand([c2, d2], h.bet, true);
    if (aces) {
      h1.splitAce = true; h1.done = true;
      h2.splitAce = true; h2.done = true;
    } else {
      if (scoreHand(h1.cards).bestTotal === 21) h1.done = true;
      if (scoreHand(h2.cards).bestTotal === 21) h2.done = true;
    }
    this.hands = [h1, h2];
    this.active = 0;
    this.afterAction();
    return true;
  }

  private afterAction() {
    while (this.active < this.hands.length && this.hands[this.active].done) this.active++;
    if (this.active < this.hands.length) {
      const h = this.hands[this.active];
      this.message = (this.hands.length > 1 ? 'hand ' + (this.active + 1) + ' · ' : '') + scoreHand(h.cards).bestTotal + ' · ' + this.playerPrompt();
      return;
    }
    this.dealerTurn();
  }

  private autoAdvance() { /* reserved: naturals are handled before the player turn */ }

  private dealerShouldHit(): boolean {
    const d = scoreHand(this.dealer);
    if (d.bestTotal < 17) return true;
    if (d.bestTotal === 17 && d.isSoft && this.rules.hitSoft17) return true;
    return false;
  }

  private dealerTurn() {
    this.revealDealerHole();
    const anyLive = this.hands.some((h) => !scoreHand(h.cards).isBust);
    if (anyLive) {
      while (this.dealerShouldHit()) {
        const c = this.draw();
        this.dealer.push(c);
        this.observeCard(c);
      }
    }
    const d = scoreHand(this.dealer);
    for (const h of this.hands) {
      const p = scoreHand(h.cards);
      if (p.isBust) { h.outcome = 'bust'; h.returned = 0; }
      else if (d.isBust || p.bestTotal > d.bestTotal) { h.outcome = 'win'; h.returned = roundCents(h.bet * 2); }
      else if (p.bestTotal === d.bestTotal) { h.outcome = 'push'; h.returned = h.bet; }
      else { h.outcome = 'lose'; h.returned = 0; }
    }
    this.finish();
  }

  private finish() {
    this.phase = 'showdown';
    this.revealDealerHole();
    const handsReturned = roundCents(this.hands.reduce((n, h) => n + h.returned, 0));
    this.bankroll = roundCents(this.bankroll + handsReturned + this.insuranceReturned);
    const pairsReturned = this.pairsResult?.returned ?? 0;
    const label = (o: BJOutcome | null) =>
      o === 'blackjack' ? 'blackjack ' + this.rules.blackjackPayout
        : o === 'surrender' ? 'surrender'
          : o === 'win' ? 'win'
            : o === 'push' ? 'push'
              : o === 'bust' ? 'bust' : 'lose';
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
      returned: roundCents(handsReturned + this.insuranceReturned + pairsReturned),
      text: parts.join(' · '),
    };
    this.message = this.result.text + ' · net ' + (net >= 0 ? '+' : '−') + money(Math.abs(net));
  }

  // chips still in play if the round is abandoned mid-hand (mode switch)
  abandonRefund(): number {
    if (this.phase === 'insurance') return this.bet;
    if (this.phase === 'player') return roundCents(this.hands.reduce((n, h) => n + h.bet, 0));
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
    this.holeCounted = false;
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
    return {
      mode: 'desert-blackjack' as const,
      bankroll: this.bankroll, unit: this.unit, betUnits: this.betUnits, mainBet: this.mainBet,
      pairsOn: this.pairsOn, dealCost: this.dealCost,
      rules: { ...this.rules },
      phase: this.phase, active: this.active,
      hands: this.hands.map((h) => ({ cards: h.cards.map((c) => rankShort(c.rank) + c.suit), total: scoreHand(h.cards).bestTotal, soft: scoreHand(h.cards).isSoft, bet: h.bet, done: h.done, doubled: h.doubled, fromSplit: h.fromSplit, outcome: h.outcome, returned: h.returned })),
      dealer: this.dealer.map((c, i) => (i === 0 || this.dealerRevealed ? rankShort(c.rank) + c.suit : '??')),
      dealerTotal: this.dealerShownTotal(),
      dealerRevealed: this.dealerRevealed,
      canDeal: this.canDeal, canHit: this.canHit, canStand: this.canStand,
      canDouble: this.canDouble, canSplit: this.canSplit, canSurrender: this.canSurrender, canInsure: this.canInsure,
      remaining: this.remaining, shuffles: this.shuffles,
      runningCount: this.runningCount, trueCount: this.trueCount, decksRemaining: this.decksRemaining,
      seenCards: this.seenCards, suggestedUnits: this.suggestedUnits, handsSinceShuffle: this.handsSinceShuffle,
      insuranceBet: this.insuranceBet, insuranceTaken: this.insuranceTaken, pairs: this.pairs, pairsResult: this.pairsResult,
      result: this.result, message: this.message,
    };
  }
}

// Desert 5-Card Stud: classic 5-card stud against the dealer (Ante, Raise 2x or Fold, optional Saguaro Bonus).
// Pure, deterministic logic, no rendering. Shared by the app and scripts/test-desert5stud.mjs.
//
// Round:
//   1. Player posts Ante (1 unit) + optional Saguaro Bonus side bet (1 unit).
//      The deal also keeps 2x Ante in reserve so RAISE 2x is always possible.
//   2. Player gets 5 cards face up. Dealer gets 5 cards: the leftmost 4 face down, the 5th (rightmost) face up.
//   3. Player chooses RAISE 2x (posts Raise = 2 x Ante, dealer's hidden cards flip, showdown) or FOLD.
//      FOLD forfeits the Ante. Saguaro Bonus still pays if the player's 5 cards are a Flush or better.
//   4. Showdown. Dealer qualifies with Ace-King high or better (any Pair+, or high card with an Ace and a King).
//      Dealer qualifies:
//        player beats dealer: Ante 1:1, Raise per the Raise paytable
//        tie:                 Ante push, Raise push
//        dealer beats player: Ante and Raise lose
//      Dealer does not qualify (worse than A-K high): Ante pays 1:1, Raise pushes, whatever the hands.
//      Raise paytable: Royal Flush 100:1, Straight Flush 50:1, Four of a Kind 20:1, Full House 7:1, Flush 5:1,
//        Straight 4:1, Three of a Kind 3:1, Two Pair 2:1, One Pair or High Card 1:1.
//      Saguaro Bonus (independent of the dealer and of qualification, pays even on a fold):
//        Royal Flush 500:1, Straight Flush 100:1, Four of a Kind 50:1, Full House 25:1, Flush 10:1.
// Payouts are "odds : 1": a winning bet returns its stake plus odds x stake. A push returns the stake.
import { money, newDeck, rankShort, shuffle, START_BANKROLL, type Card } from '../rules';
import { compareH, evaluate5, type HHand } from './desertHoldem';

export { evaluate5, compareH };
export type { HHand };

// Dealer qualifies with Ace-King high or better.
export function dealerQualifies5(dealer: HHand): boolean {
  if (dealer.category >= 1) return true;
  return dealer.keys.includes(14) && dealer.keys.includes(13);
}

// Raise odds when the player beats a qualifying dealer.
export function raiseOdds(player: HHand): number {
  switch (player.category) {
    case 9: return 100;
    case 8: return 50;
    case 7: return 20;
    case 6: return 7;
    case 5: return 5;
    case 4: return 4;
    case 3: return 3;
    case 2: return 2;
    default: return 1;
  }
}

// Saguaro Bonus odds (0 = loses). Flush or better.
export function saguaroOdds(player: HHand): number {
  switch (player.category) {
    case 9: return 500;
    case 8: return 100;
    case 7: return 50;
    case 6: return 25;
    case 5: return 10;
    default: return 0;
  }
}

export type SOutcome = 'fold' | 'player-wins' | 'tie' | 'dealer-wins' | 'dealer-no-qualify';

export interface SSettlement {
  outcome: SOutcome;
  playerHand: HHand;
  dealerHand: HHand;
  dealerQualified: boolean;
  anteReturned: number;
  raiseReturned: number;
  raiseOdds: number;     // odds paid on the Raise (0 = push or lost)
  bonusOdds: number;
  bonusReturned: number;
  returned: number;
  text: string;
}

export function settleDesert5Stud(player: Card[], dealer: Card[], ante: number, raise: number, bonus: number, folded: boolean): SSettlement {
  const ph = evaluate5(player);
  const dh = evaluate5(dealer);
  const qualified = dealerQualifies5(dh);
  let outcome: SOutcome;
  let anteReturned = 0, raiseReturned = 0, rOdds = 0, bonusOdds = 0, bonusReturned = 0;

  if (bonus > 0) {
    bonusOdds = saguaroOdds(ph);
    bonusReturned = bonusOdds > 0 ? bonus * (bonusOdds + 1) : 0;
  }
  if (folded) {
    outcome = 'fold';
  } else if (!qualified) {
    outcome = 'dealer-no-qualify';
    anteReturned = ante * 2;
    raiseReturned = raise;
  } else {
    const c = compareH(ph, dh);
    if (c > 0) {
      outcome = 'player-wins';
      anteReturned = ante * 2;
      rOdds = raiseOdds(ph);
      raiseReturned = raise * (rOdds + 1);
    } else if (c === 0) {
      outcome = 'tie';
      anteReturned = ante; raiseReturned = raise;
    } else {
      outcome = 'dealer-wins';
    }
  }
  const returned = anteReturned + raiseReturned + bonusReturned;
  const s: SSettlement = { outcome, playerHand: ph, dealerHand: dh, dealerQualified: qualified, anteReturned, raiseReturned, raiseOdds: rOdds, bonusOdds, bonusReturned, returned, text: '' };
  s.text = settlementText(s, ante, bonus);
  return s;
}

function settlementText(s: SSettlement, ante: number, bonus: number): string {
  const parts: string[] = [];
  if (s.outcome === 'fold') {
    parts.push('folded · ante −' + money(ante));
  } else {
    if (s.outcome === 'dealer-no-qualify') parts.push('dealer does not qualify (' + s.dealerHand.name.toLowerCase() + ') · ante 1:1, raise push');
    else parts.push(s.outcome === 'player-wins' ? 'you win' : s.outcome === 'tie' ? 'tie, push' : 'dealer wins');
    parts.push('you: ' + s.playerHand.name.toLowerCase());
    parts.push('dealer: ' + s.dealerHand.name.toLowerCase());
    if (s.outcome === 'player-wins') parts.push('raise ' + s.raiseOdds + ':1');
  }
  if (bonus > 0) parts.push(s.bonusOdds > 0 ? 'saguaro bonus ' + s.bonusOdds + ':1 +' + money(s.bonusReturned) : 'saguaro bonus −' + money(bonus));
  return parts.join(' · ');
}

export type SPhase = 'betting' | 'decision' | 'showdown';

export class Desert5StudGame {
  bankroll = START_BANKROLL;
  unit = 25;
  bonusOn = false;
  phase: SPhase = 'betting';
  player: Card[] = [];
  dealer: Card[] = [];   // dealer[4] is the face-up card until showdown
  ante = 0;
  raise = 0;
  bonus = 0;
  folded = false;
  result: SSettlement | null = null;
  rigged: Card[] | null = null; // test hook: [p1..p5, d1..d5] (d5 = dealer's face-up card)
  message = 'pick a chip and press deal';
  roundStart = START_BANKROLL;

  get bonusWager(): number { return this.bonusOn ? this.unit : 0; }
  get postedCost(): number { return this.unit + this.bonusWager; }
  get dealCost(): number { return this.postedCost + this.unit * 2; }
  get canDeal(): boolean { return this.phase === 'betting' && this.bankroll >= this.dealCost; }
  get needsRebuy(): boolean { return (this.phase === 'betting' || this.phase === 'showdown') && this.bankroll < 5; }
  get deciding(): boolean { return this.phase === 'decision'; }
  get canRaise(): boolean { return this.phase === 'decision' && this.bankroll >= this.ante * 2; }
  get roundNet(): number { return this.bankroll - this.roundStart; }
  get inPlay(): number { return this.ante + this.raise + this.bonus; }
  get dealerUp(): Card | null { return this.dealer.length === 5 ? this.dealer[4] : null; }

  setUnit(u: number): boolean {
    if (this.phase !== 'betting' || ![5, 25, 100].includes(u)) return false;
    this.unit = u;
    this.message = this.bettingMessage();
    return true;
  }
  setBonus(on: boolean): boolean {
    if (this.phase !== 'betting') return false;
    this.bonusOn = on;
    this.message = this.bettingMessage();
    return true;
  }
  toggleBonus(): boolean { return this.setBonus(!this.bonusOn); }

  bettingMessage(): string {
    if (this.needsRebuy) return 'out of chips: rebuy';
    if (this.bankroll < this.dealCost) return 'not enough chips for ante + 2× raise' + (this.bonusOn ? ' + saguaro bonus' : '') + ': lower the chip or reset chips';
    return 'ante ' + money(this.unit) + (this.bonusOn ? ' + saguaro bonus ' + money(this.unit) : '') + ' · press deal';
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
    this.bonus = this.bonusWager;
    this.raise = 0;
    this.folded = false;
    this.result = null;
    this.bankroll -= this.ante + this.bonus;
    const deck = this.rigged ? this.riggedFrom(this.rigged) : shuffle(newDeck());
    this.rigged = null;
    this.player = deck.slice(0, 5);
    this.dealer = deck.slice(5, 10);
    this.phase = 'decision';
    this.message = 'raise 2× or fold';
    return true;
  }

  raiseBet(): boolean {
    if (!this.canRaise) return false;
    this.raise = this.ante * 2;
    this.bankroll -= this.raise;
    this.settle(false);
    return true;
  }

  fold(): boolean {
    if (this.phase !== 'decision') return false;
    this.folded = true;
    this.raise = 0;
    this.settle(true);
    return true;
  }

  private settle(folded: boolean) {
    this.phase = 'showdown';
    const s = settleDesert5Stud(this.player, this.dealer, this.ante, this.raise, this.bonus, folded);
    this.bankroll += s.returned;
    this.result = s;
    const net = this.roundNet;
    this.message = s.text + ' · net ' + (net >= 0 ? '+' : '−') + money(Math.abs(net));
  }

  // chips still in play if the round is abandoned mid-hand (mode switch)
  abandonRefund(): number { return this.deciding ? this.ante + this.bonus : 0; }

  nextHand(): boolean {
    if (this.phase !== 'showdown') return false;
    this.resetRound();
    return true;
  }

  resetRound(): void {
    this.phase = 'betting';
    this.player = []; this.dealer = [];
    this.ante = 0; this.raise = 0; this.bonus = 0;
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
      mode: 'desert-5stud', bankroll: this.bankroll, unit: this.unit, phase: this.phase,
      bonusOn: this.bonusOn, ante: this.ante, raise: this.raise, bonus: this.bonus, folded: this.folded,
      player: this.player.map(key), dealer: this.dealer.map(key), dealerUp: this.dealerUp ? key(this.dealerUp) : null,
      playerHand: this.player.length === 5 ? evaluate5(this.player).name : null,
      dealerHand: done ? evaluate5(this.dealer).name : null,
      result: this.result ? { ...this.result, playerHand: { ...this.result.playerHand, cards: this.result.playerHand.cards.map(key) }, dealerHand: { ...this.result.dealerHand, cards: this.result.dealerHand.cards.map(key) } } : null,
      message: this.message, needsRebuy: this.needsRebuy, canDeal: this.canDeal, dealCost: this.dealCost, postedCost: this.postedCost,
      canRaise: this.canRaise, roundNet: done ? this.roundNet : 0,
    };
  }
}

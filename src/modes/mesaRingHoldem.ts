// Mesa Ring Hold'em: no-limit Texas Hold'em, you against 5 computer players (6 seats). Play chips only.
// Pure, deterministic logic with no rendering. Shared by the app and scripts/test-mesaring.mjs.
//
// Rules (standard no-limit Texas Hold'em):
//   - The dealer button moves one seat clockwise after every hand. Small blind = next seat after the button,
//     big blind = next seat after the small blind (heads-up: the button posts the small blind).
//   - Each player gets 2 hole cards. Preflop action starts left of the big blind; on the flop, turn and river it
//     starts left of the button. Streets: preflop, flop (3 cards), turn (1), river (1).
//   - Actions: fold, check, call, bet, raise, all-in.
//   - Minimum bet = big blind. Minimum raise = the size of the last full bet or raise on this street.
//     A player may always go all-in, even for less than a full raise.
//   - An all-in that is less than a full raise does not reopen the betting for players who already acted:
//     they may call or fold, but not raise again.
//   - Side pots: when players are all-in for different amounts, the pot is split into a main pot and side pots.
//     A player can only win the pots they put chips into. Chips nobody matched are returned to the bettor.
//   - Showdown: best 5 of 7 cards. Tied pots are split; an odd chip goes to the first winner left of the button.
//   - If everyone else folds, the last player wins without showing cards.
// Chips are whole numbers and are always conserved: stacks + pot never changes during a hand.
import { newDeck, rankShort, shuffle, type Card } from '../rules';
import { evaluateBest, type HHand } from './desertHoldem';

export type RingStreet = 'preflop' | 'flop' | 'turn' | 'river';
export type RingPhase = 'idle' | 'betting' | 'showdown';
export type RingActionType = 'post-sb' | 'post-bb' | 'fold' | 'check' | 'call' | 'bet' | 'raise' | 'all-in' | 'return';
export type RingPlayerAction = 'fold' | 'check' | 'call' | 'raise' | 'allin';

export interface RingSeat {
  id: number;
  name: string;
  isBot: boolean;
  style: string;
  stack: number;
  bet: number;        // chips in front of the seat on this street
  committed: number;  // chips put in during this hand (all streets)
  hole: Card[];
  folded: boolean;
  allIn: boolean;
  inHand: boolean;    // dealt into the current hand
  acted: boolean;     // acted since the last full bet / raise
  mayRaise: boolean;  // false after an incomplete all-in raise for a player who already acted
  lastAction: string; // short label shown at the seat
  rebuys: number;
  sittingOut: boolean;
}

export interface RingActionRecord { seat: number; name: string; action: RingActionType; amount: number; to: number; allIn: boolean }
export interface RingStreetRecord { street: RingStreet; board: Card[]; actions: RingActionRecord[] }
export interface RingPotResult { amount: number; eligible: number[]; winners: number[]; payouts: Record<number, number> }
export interface HandHistory {
  handNo: number;
  button: number;
  smallBlind: number;
  bigBlind: number;
  blinds: { sb: number; bb: number; sbAmount: number; bbAmount: number };
  seats: { seat: number; name: string; stackStart: number; hole: Card[] }[];
  streets: RingStreetRecord[];
  board: Card[];
  shown: { seat: number; name: string; cards: Card[]; hand: string }[];
  pots: RingPotResult[];
  returned: { seat: number; amount: number } | null;
  wonByFold: boolean;
  stacksEnd: number[];
  rebuys: { seat: number; amount: number }[];
  playerNet: number;
  summary: string;
}

export interface LegalActions {
  fold: boolean;
  check: boolean;
  call: boolean;
  callAmount: number;  // chips needed to call (capped by the stack)
  raise: boolean;      // can bet or raise (a full raise, or all-in for more than the call)
  canBet: boolean;     // true when no bet is open (the action is a "bet", not a "raise")
  minTo: number;       // smallest legal raise-to total for this street (all-in total if the stack is short)
  maxTo: number;       // all-in total for this street
  allInTo: number;
}

export const RING_SEATS = 6;
export const RING_BOTS: { name: string; style: 'rock' | 'tag' | 'lag' | 'station' | 'balanced' }[] = [
  { name: 'Sage', style: 'rock' },
  { name: 'Dusty', style: 'station' },
  { name: 'Marisol', style: 'tag' },
  { name: 'Hank', style: 'lag' },
  { name: 'Rosa', style: 'balanced' },
];

const cardText = (c: Card) => rankShort(c.rank) + c.suit.toLowerCase();

export class MesaRingGame {
  seats: RingSeat[] = [];
  smallBlind = 5;
  bigBlind = 10;
  button = -1;
  sbSeat = -1;
  bbSeat = -1;
  phase: RingPhase = 'idle';
  street: RingStreet = 'preflop';
  board: Card[] = [];
  deck: Card[] = [];
  toAct = -1;
  currentBet = 0;
  minRaise = 10;
  handNo = 0;
  message = 'press deal to start a hand';
  history: HandHistory[] = [];
  lastHand: HandHistory | null = null;
  pots: RingPotResult[] = [];
  showdownSeats: number[] = [];
  rigged: Card[] | null = null; // debug: full deck order (top first)
  startStack = 1000;
  private cur: HandHistory | null = null;
  private stacksAtStart: number[] = [];
  private rnd: () => number;

  constructor(rnd: () => number = Math.random, startStack = 1000) {
    this.rnd = rnd;
    this.startStack = startStack;
    this.seats.push(this.mkSeat(0, 'You', false, 'player', startStack));
    RING_BOTS.forEach((b, i) => this.seats.push(this.mkSeat(i + 1, b.name, true, b.style, startStack)));
  }
  private mkSeat(id: number, name: string, isBot: boolean, style: string, stack: number): RingSeat {
    return { id, name, isBot, style, stack, bet: 0, committed: 0, hole: [], folded: false, allIn: false, inHand: false, acted: false, mayRaise: true, lastAction: '', rebuys: 0, sittingOut: false };
  }

  get player() { return this.seats[0]; }
  get bankroll() { return this.player.stack; }
  set bankroll(v: number) { this.player.stack = Math.max(0, Math.floor(v)); }
  get needsRebuy() { return this.phase !== 'betting' && this.player.stack <= 0; }
  get playerTurn() { return this.phase === 'betting' && this.toAct === 0; }
  get pot() { return this.seats.reduce((s, x) => s + x.committed, 0); }
  chipsInPlay() { return this.seats.reduce((s, x) => s + x.stack + x.committed, 0); }

  // blinds follow the chip selector: $5 -> 5/10, $25 -> 25/50, $100 -> 100/200
  setBlindsForUnit(unit: number) {
    if (this.phase === 'betting') return false;
    this.smallBlind = unit; this.bigBlind = unit * 2;
    return true;
  }

  private nextSeat(from: number, ok: (s: RingSeat) => boolean): number {
    for (let k = 1; k <= RING_SEATS; k++) {
      const i = (from + k) % RING_SEATS;
      if (ok(this.seats[i])) return i;
    }
    return -1;
  }
  private dealt = (s: RingSeat) => s.inHand;
  private canActSeat = (s: RingSeat) => s.inHand && !s.folded && !s.allIn;
  private live = (s: RingSeat) => s.inHand && !s.folded;

  private draw(): Card {
    const c = this.deck.shift();
    if (!c) throw new Error('deck empty');
    return c;
  }

  startHand(): boolean {
    if (this.phase === 'betting') return false;
    // rebuys: bots that busted buy back in with play chips; the player must press rebuy
    const rebuys: { seat: number; amount: number }[] = [];
    for (const s of this.seats) {
      if (s.isBot && s.stack <= 0) { s.stack = this.startStack; s.rebuys++; rebuys.push({ seat: s.id, amount: this.startStack }); }
      s.sittingOut = s.stack <= 0;
    }
    if (this.player.stack <= 0) { this.message = 'out of chips · press rebuy'; this.phase = 'showdown'; return false; }
    for (const s of this.seats) {
      s.bet = 0; s.committed = 0; s.hole = []; s.folded = false; s.allIn = false; s.acted = false; s.mayRaise = true;
      s.inHand = !s.sittingOut; s.lastAction = s.sittingOut ? 'sitting out' : '';
    }
    this.stacksAtStart = this.seats.map((s) => s.stack);
    this.handNo++;
    this.board = [];
    this.pots = [];
    this.showdownSeats = [];
    this.street = 'preflop';
    this.deck = this.rigged ? this.rigged.map((c) => ({ ...c })) : shuffle(newDeck(), this.rnd);
    this.rigged = null;

    this.button = this.button < 0 ? this.nextSeat(RING_SEATS - 1, this.dealt) : this.nextSeat(this.button, this.dealt);
    const n = this.seats.filter(this.dealt).length;
    if (n === 2) { this.sbSeat = this.button; this.bbSeat = this.nextSeat(this.button, this.dealt); }
    else { this.sbSeat = this.nextSeat(this.button, this.dealt); this.bbSeat = this.nextSeat(this.sbSeat, this.dealt); }

    this.cur = {
      handNo: this.handNo, button: this.button, smallBlind: this.smallBlind, bigBlind: this.bigBlind,
      blinds: { sb: this.sbSeat, bb: this.bbSeat, sbAmount: 0, bbAmount: 0 },
      seats: [], streets: [{ street: 'preflop', board: [], actions: [] }], board: [], shown: [], pots: [], returned: null,
      wonByFold: false, stacksEnd: [], rebuys, playerNet: 0, summary: '',
    };
    this.postBlind(this.sbSeat, this.smallBlind, 'post-sb');
    this.postBlind(this.bbSeat, this.bigBlind, 'post-bb');
    this.cur.blinds.sbAmount = this.seats[this.sbSeat].bet;
    this.cur.blinds.bbAmount = this.seats[this.bbSeat].bet;

    // deal two rounds, one card at a time, starting left of the button
    for (let round = 0; round < 2; round++) {
      let i = this.button;
      for (let k = 0; k < n; k++) { i = this.nextSeat(i, this.dealt); this.seats[i].hole.push(this.draw()); }
    }
    this.cur.seats = this.seats.filter(this.dealt).map((s) => ({ seat: s.id, name: s.name, stackStart: this.stacksAtStart[s.id], hole: s.hole.map((c) => ({ ...c })) }));

    this.currentBet = Math.max(...this.seats.map((s) => s.bet));
    this.minRaise = this.bigBlind;
    this.phase = 'betting';
    const first = n === 2 ? this.sbSeat : this.nextSeat(this.bbSeat, this.dealt);
    this.toAct = this.canActSeat(this.seats[first]) ? first : this.nextSeat(first, this.canActSeat);
    this.message = 'hand ' + this.handNo + ' · blinds ' + this.smallBlind + '/' + this.bigBlind;
    this.advanceIfClosed();
    return true;
  }

  private postBlind(i: number, amount: number, kind: 'post-sb' | 'post-bb') {
    const s = this.seats[i];
    const pay = Math.min(amount, s.stack);
    s.stack -= pay; s.bet += pay; s.committed += pay;
    if (s.stack === 0) s.allIn = true;
    s.lastAction = (kind === 'post-sb' ? 'SB ' : 'BB ') + pay;
    this.record(i, kind, pay, s.bet);
  }

  private record(seat: number, action: RingActionType, amount: number, to: number) {
    const s = this.seats[seat];
    const st = this.cur!.streets[this.cur!.streets.length - 1];
    st.actions.push({ seat, name: s.name, action, amount, to, allIn: s.allIn });
  }

  legal(i: number): LegalActions {
    const s = this.seats[i];
    const none: LegalActions = { fold: false, check: false, call: false, callAmount: 0, raise: false, canBet: false, minTo: 0, maxTo: 0, allInTo: 0 };
    if (this.phase !== 'betting' || this.toAct !== i || !this.canActSeat(s)) return none;
    const toCall = Math.max(0, this.currentBet - s.bet);
    const maxTo = s.bet + s.stack;
    const canBet = this.currentBet === 0;
    const fullMin = canBet ? this.bigBlind : this.currentBet + this.minRaise;
    const minTo = Math.min(fullMin, maxTo);
    // raising is allowed if the action is open to this player and the stack can put in more than a call
    const raise = s.mayRaise && maxTo > this.currentBet && s.stack > toCall;
    return {
      fold: true,
      check: toCall === 0,
      call: toCall > 0,
      callAmount: Math.min(toCall, s.stack),
      raise,
      canBet,
      minTo,
      maxTo,
      allInTo: maxTo,
    };
  }

  // raise "to" = total chips this seat will have in front on this street
  act(i: number, action: RingPlayerAction, to?: number): boolean {
    if (this.phase !== 'betting' || this.toAct !== i) return false;
    const s = this.seats[i];
    const L = this.legal(i);
    if (action === 'fold') {
      s.folded = true; s.acted = true; s.lastAction = 'fold';
      this.record(i, 'fold', 0, s.bet);
    } else if (action === 'check') {
      if (!L.check) return false;
      s.acted = true; s.lastAction = 'check';
      this.record(i, 'check', 0, s.bet);
    } else if (action === 'call') {
      if (!L.call) return false;
      const pay = L.callAmount;
      s.stack -= pay; s.bet += pay; s.committed += pay; s.acted = true;
      if (s.stack === 0) s.allIn = true;
      s.lastAction = (s.allIn ? 'all-in ' : 'call ') + pay;
      this.record(i, 'call', pay, s.bet);
    } else if (action === 'raise' || action === 'allin') {
      let target = action === 'allin' ? L.maxTo : Math.round(to ?? L.minTo);
      if (action === 'allin' && L.maxTo <= this.currentBet) {
        // all-in for less than or equal to the call = an all-in call
        const pay = s.stack;
        s.stack = 0; s.bet += pay; s.committed += pay; s.allIn = true; s.acted = true;
        s.lastAction = 'all-in ' + s.bet;
        this.record(i, 'all-in', pay, s.bet);
        this.afterAction();
        return true;
      }
      if (!L.raise) return false;
      target = Math.max(L.minTo, Math.min(L.maxTo, target));
      if (target <= s.bet) return false;
      const pay = target - s.bet;
      const prevBet = this.currentBet;
      const wasBet = prevBet === 0;
      s.stack -= pay; s.bet = target; s.committed += pay; s.acted = true;
      if (s.stack === 0) s.allIn = true;
      const raiseSize = target - prevBet;
      const full = wasBet ? target >= this.bigBlind : raiseSize >= this.minRaise;
      this.currentBet = Math.max(this.currentBet, target);
      if (full) {
        this.minRaise = wasBet ? target : raiseSize;
        for (const o of this.seats) if (o.id !== i && this.canActSeat(o)) { o.acted = false; o.mayRaise = true; }
      } else {
        // incomplete all-in raise: players who already acted may not re-raise
        for (const o of this.seats) if (o.id !== i && this.canActSeat(o)) {
          if (o.acted) o.mayRaise = false;
          if (o.bet < this.currentBet) o.acted = false;
        }
      }
      s.mayRaise = true;
      const verb = wasBet ? 'bet ' : 'raise ';
      s.lastAction = (s.allIn ? 'all-in ' : verb) + target;
      this.record(i, s.allIn ? 'all-in' : wasBet ? 'bet' : 'raise', pay, target);
    } else return false;
    this.afterAction();
    return true;
  }

  private afterAction() {
    const alive = this.seats.filter(this.live);
    if (alive.length === 1) { this.finishByFold(alive[0].id); return; }
    if (this.roundClosed()) { this.nextStreet(); return; }
    this.toAct = this.nextSeat(this.toAct, this.canActSeat);
  }

  private advanceIfClosed() {
    // e.g. everyone all-in from the blinds
    if (this.phase !== 'betting') return;
    const alive = this.seats.filter(this.live);
    if (alive.length === 1) { this.finishByFold(alive[0].id); return; }
    if (this.roundClosed()) this.nextStreet();
  }

  private roundClosed(): boolean {
    const actors = this.seats.filter(this.canActSeat);
    if (actors.length === 0) return true;
    const pending = actors.filter((s) => !s.acted || s.bet !== this.currentBet);
    if (pending.length > 0) return false;
    return true;
  }

  private nextStreet() {
    // if at most one player can still act and nobody owes chips, run the board out
    for (const s of this.seats) { s.bet = 0; s.acted = false; s.mayRaise = true; if (s.inHand && !s.folded && s.lastAction && !s.allIn) s.lastAction = ''; }
    this.currentBet = 0;
    this.minRaise = this.bigBlind;
    const order: RingStreet[] = ['preflop', 'flop', 'turn', 'river'];
    while (true) {
      const idx = order.indexOf(this.street);
      if (idx === 3) { this.showdown(); return; }
      this.street = order[idx + 1];
      this.draw(); // burn
      const n = this.street === 'flop' ? 3 : 1;
      for (let k = 0; k < n; k++) this.board.push(this.draw());
      this.cur!.streets.push({ street: this.street, board: this.board.map((c) => ({ ...c })), actions: [] });
      const actors = this.seats.filter(this.canActSeat);
      if (actors.length >= 2) break;
      // run out: no more betting possible
    }
    this.toAct = this.nextSeat(this.button, this.canActSeat);
    this.message = this.street + ' · pot ' + this.pot;
  }

  // main pot + side pots, with unmatched chips returned
  buildPots(): { pots: { amount: number; eligible: number[] }[]; returned: { seat: number; amount: number } | null } {
    const inHand = this.seats.filter((s) => s.inHand && s.committed > 0);
    const levels = [...new Set(inHand.map((s) => s.committed))].sort((a, b) => a - b);
    const pots: { amount: number; eligible: number[] }[] = [];
    let returned = null as { seat: number; amount: number } | null;
    let prev = 0;
    for (const lv of levels) {
      const contributors = inHand.filter((s) => s.committed >= lv);
      let amount = 0;
      for (const s of inHand) amount += Math.max(0, Math.min(s.committed, lv) - prev);
      prev = lv;
      if (amount === 0) continue;
      if (contributors.length === 1) {
        // nobody matched these chips: return them
        returned = { seat: contributors[0].id, amount: (returned?.amount ?? 0) + amount };
        continue;
      }
      const eligible = contributors.filter((s) => !s.folded).map((s) => s.id);
      const last = pots[pots.length - 1];
      if (last && eligible.length === last.eligible.length && eligible.every((e, k) => e === last.eligible[k])) last.amount += amount;
      else pots.push({ amount, eligible });
    }
    // a pot whose eligible players all folded can't happen (the last live player is always eligible), but guard anyway
    for (const p of pots) if (p.eligible.length === 0) p.eligible = this.seats.filter(this.live).map((s) => s.id);
    return { pots, returned };
  }

  private orderFromButton(): number[] {
    const out: number[] = [];
    for (let k = 1; k <= RING_SEATS; k++) out.push((this.button + k) % RING_SEATS);
    return out;
  }

  private award(pots: { amount: number; eligible: number[] }[], score: (seat: number) => number): RingPotResult[] {
    const results: RingPotResult[] = [];
    for (const p of pots) {
      let best = -Infinity;
      for (const e of p.eligible) best = Math.max(best, score(e));
      const winners = this.orderFromButton().filter((i) => p.eligible.includes(i) && score(i) === best);
      const share = Math.floor(p.amount / winners.length);
      let odd = p.amount - share * winners.length;
      const payouts: Record<number, number> = {};
      for (const w of winners) { payouts[w] = share + (odd > 0 ? 1 : 0); if (odd > 0) odd--; }
      for (const w of winners) this.seats[w].stack += payouts[w];
      results.push({ amount: p.amount, eligible: [...p.eligible], winners, payouts });
    }
    return results;
  }

  private finishByFold(winner: number) {
    const { pots, returned } = this.buildPots();
    if (returned) this.seats[returned.seat].stack += returned.amount;
    const total = pots.reduce((s, p) => s + p.amount, 0);
    this.seats[winner].stack += total;
    this.pots = [{ amount: total, eligible: [winner], winners: [winner], payouts: { [winner]: total } }];
    this.showdownSeats = [];
    this.endHand(true, returned, this.seats[winner].name + ' wins ' + total + ' (everyone else folded)');
  }

  private showdown() {
    // run out any remaining board cards
    while (this.board.length < 5) {
      this.draw();
      const need = this.board.length === 0 ? 3 : 1;
      for (let k = 0; k < need; k++) this.board.push(this.draw());
    }
    const contenders = this.seats.filter(this.live);
    this.showdownSeats = contenders.map((s) => s.id);
    const hands = new Map<number, HHand>();
    for (const s of contenders) hands.set(s.id, evaluateBest([...s.hole, ...this.board]));
    const { pots, returned } = this.buildPots();
    if (returned) this.seats[returned.seat].stack += returned.amount;
    this.pots = this.award(pots, (i) => hands.get(i)?.score ?? -1);
    for (const s of contenders) s.lastAction = hands.get(s.id)!.name;
    const parts = this.pots.map((p, k) => (this.pots.length > 1 ? (k === 0 ? 'main ' : 'side ') : '') + p.winners.map((w) => this.seats[w].name).join(' + ') + ' ' + p.amount);
    this.endHand(false, returned, parts.join(' · '), hands);
  }

  private endHand(byFold: boolean, returned: { seat: number; amount: number } | null, summary: string, hands?: Map<number, HHand>) {
    for (const s of this.seats) { s.committed = 0; s.bet = 0; }
    this.phase = 'showdown';
    this.toAct = -1;
    const h = this.cur!;
    h.board = this.board.map((c) => ({ ...c }));
    h.wonByFold = byFold;
    h.returned = returned;
    h.pots = this.pots.map((p) => ({ ...p, eligible: [...p.eligible], winners: [...p.winners], payouts: { ...p.payouts } }));
    h.shown = byFold ? [] : this.showdownSeats.map((i) => ({ seat: i, name: this.seats[i].name, cards: this.seats[i].hole.map((c) => ({ ...c })), hand: hands?.get(i)?.name ?? '' }));
    h.stacksEnd = this.seats.map((s) => s.stack);
    h.playerNet = this.player.stack - this.stacksAtStart[0];
    h.summary = summary;
    this.history.push(h);
    if (this.history.length > 200) this.history.shift();
    this.lastHand = h;
    this.cur = null;
    this.message = summary;
  }

  // leave the table mid-hand (mode switch / reset): give every seat back the chips it put in this hand
  abandonRefund(): number {
    if (this.phase !== 'betting') return 0;
    let refund = 0;
    for (const s of this.seats) {
      if (s.id === 0) refund = s.committed;
      s.stack += s.committed; s.committed = 0; s.bet = 0;
    }
    this.phase = 'idle';
    this.toAct = -1;
    this.cur = null;
    this.board = [];
    return refund;
  }

  resetRound() {
    this.abandonRefund();
    this.phase = 'idle';
    this.board = [];
    this.pots = [];
    this.showdownSeats = [];
    for (const s of this.seats) { s.hole = []; s.inHand = false; s.folded = false; s.allIn = false; s.lastAction = ''; s.bet = 0; s.committed = 0; }
    this.message = 'press deal to start a hand';
  }

  // full table reset: everyone back to the starting stack
  resetTable(start: number) {
    this.startStack = start;
    this.resetRound();
    for (const s of this.seats) { s.stack = start; s.rebuys = 0; s.sittingOut = false; }
    this.button = -1;
    this.message = 'table reset · press deal';
  }

  rebuyPlayer(start: number) {
    this.player.stack = start;
    this.phase = 'idle';
    this.message = 'rebought ' + start + ' · press deal';
  }

  // Public view for a bot: its own cards and public information only. Never contains other hole cards or the deck.
  botView(i: number) {
    const s = this.seats[i];
    const L = this.legal(i);
    const n = this.seats.filter(this.dealt).length;
    let pos = 0; // seats after the button
    for (let k = 1; k <= RING_SEATS; k++) { const j = (this.button + k) % RING_SEATS; if (this.seats[j].inHand) pos++; if (j === i) break; }
    return {
      seat: i,
      hole: s.hole.map((c) => ({ ...c })),
      board: this.board.map((c) => ({ ...c })),
      street: this.street,
      pot: this.pot,
      toCall: L.callAmount,
      currentBet: this.currentBet,
      myBet: s.bet,
      stack: s.stack,
      bigBlind: this.bigBlind,
      legal: { ...L },
      playersInHand: this.seats.filter(this.live).length,
      playersDealt: n,
      positionFromButton: pos,
      opponents: this.seats.filter((o) => o.id !== i && o.inHand).map((o) => ({ seat: o.id, stack: o.stack, bet: o.bet, folded: o.folded, allIn: o.allIn })),
    };
  }
  // kept for history / debug
  holeText(i: number) { return this.seats[i].hole.map(cardText).join(' '); }

  snapshot() {
    return {
      phase: this.phase, street: this.street, handNo: this.handNo, button: this.button, sbSeat: this.sbSeat, bbSeat: this.bbSeat,
      smallBlind: this.smallBlind, bigBlind: this.bigBlind, toAct: this.toAct, currentBet: this.currentBet, minRaise: this.minRaise,
      pot: this.pot, board: this.board.map(cardText), message: this.message, bankroll: this.player.stack, needsRebuy: this.needsRebuy,
      playerTurn: this.playerTurn, legal: this.legal(0), chipsInPlay: this.chipsInPlay(),
      seats: this.seats.map((s) => ({ id: s.id, name: s.name, style: s.style, stack: s.stack, bet: s.bet, committed: s.committed, folded: s.folded, allIn: s.allIn, inHand: s.inHand, lastAction: s.lastAction, rebuys: s.rebuys,
        hole: s.id === 0 || (this.phase === 'showdown' && this.showdownSeats.includes(s.id)) ? s.hole.map(cardText) : s.hole.map(() => '??') })),
      pots: this.pots, showdownSeats: this.showdownSeats, historyCount: this.history.length, lastHand: this.lastHand,
    };
  }
}

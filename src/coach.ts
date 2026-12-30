// Mesa Nights Poker Strategy Coach: exact combinatorial EV for the hold / pull decisions.
// Pure logic, no rendering. Shared by the app and scripts/test-coach.mjs.
//
// Profit per 1 unit bet at showdown: a winning k:1 hand earns +k, a losing hand earns -1.
// Holding a bet keeps that showdown result; pulling returns the bet, profit 0.
// So holdEV = average showdown profit over every equally likely way the unseen cards can fall,
// pullEV = 0, and holding is better exactly when holdEV > 0.
import { evaluateHand, newDeck, rankLabel, rankShort, type Card } from './rules';

export type Choice = 'hold' | 'pull' | 'play' | 'fold';
export type CoachMode = 'off' | 'learn' | 'quiz' | 'count';

export interface CoachEval {
  bet: 1 | 2;
  holdEV: number;      // average profit per unit if the bet is held
  pullEV: number;      // 0
  optimal: Choice;     // hold when holdEV > 0, otherwise pull (a tie counts as pull: same EV, no risk)
  tie: boolean;        // holdEV is exactly 0: both choices have the same EV
  edgeUnits: number;   // |holdEV|
  edgeDollars: number; // edgeUnits * unit
  boards: number;      // outcomes enumerated
  reason: string;
}

const EPS = 1e-9;
const key = (c: Card) => c.rank + c.suit;
const profit = (five: Card[]) => { const o = evaluateHand(five).odds; return o > 0 ? o : -1; };

function unseen(known: Card[]): Card[] {
  const used = new Set(known.map(key));
  return newDeck().filter((c) => !used.has(key(c)));
}

function finish(bet: 1 | 2, sum: number, boards: number, unit: number, reason: (optimal: Choice, tie: boolean) => string): CoachEval {
  const holdEV = sum / boards;
  const tie = Math.abs(holdEV) < EPS;
  const optimal: Choice = holdEV > EPS ? 'hold' : 'pull';
  return { bet, holdEV, pullEV: 0, optimal, tie, edgeUnits: Math.abs(holdEV), edgeDollars: Math.abs(holdEV) * unit, boards, reason: reason(optimal, tie) };
}

// ---------- hand shape helpers (for the plain-English reasons only; the decision always comes from the EV) ----------
interface Shape { counts: Map<number, number>; pairRank: number; trips: boolean; quads: boolean; twoPair: boolean; flush: boolean; suited3: boolean }
function shape(cards: Card[]): Shape {
  const counts = new Map<number, number>();
  for (const c of cards) counts.set(c.rank, (counts.get(c.rank) ?? 0) + 1);
  const pairs = [...counts.entries()].filter(([, n]) => n === 2).map(([r]) => r);
  const top = Math.max(...counts.values());
  return {
    counts, pairRank: pairs.length ? Math.max(...pairs) : 0, trips: top === 3, quads: top === 4, twoPair: pairs.length === 2,
    flush: cards.length >= 4 && cards.every((c) => c.suit === cards[0].suit),
    suited3: cards.length === 3 && cards.every((c) => c.suit === cards[0].suit),
  };
}
const plural = (r: number) => (r === 6 ? '6s' : rankLabel(r) + 's');

// straight windows: [low..low+4] for low 1..10, where 1 is the ace played low (wheel A-2-3-4-5)
const WINDOWS: number[][] = [];
for (let low = 1; low <= 10; low++) WINDOWS.push([0, 1, 2, 3, 4].map((i) => (low + i === 1 ? 14 : low + i)));

// windows of 5 consecutive ranks that contain every one of these distinct ranks
function containingWindows(ranks: number[]): number[][] {
  const u = [...new Set(ranks)];
  if (u.length !== ranks.length) return [];
  return WINDOWS.filter((w) => u.every((r) => w.includes(r)));
}
const isRoyalWindow = (w: number[]) => w[0] === 10;

// 4-card straight draw: outside = two or more completing ranks (open-ended or double gutshot), inside = one completing rank
function straightDraw(cards: Card[]): { kind: 'outside' | 'inside' | null; outs: number[] } {
  const ranks = cards.map((c) => c.rank);
  if (new Set(ranks).size !== 4) return { kind: null, outs: [] };
  const outs = new Set<number>();
  for (const w of WINDOWS) {
    const missing = w.filter((r) => !ranks.includes(r));
    if (missing.length === 1) outs.add(missing[0]);
  }
  if (!outs.size) return { kind: null, outs: [] };
  return { kind: outs.size >= 2 ? 'outside' : 'inside', outs: [...outs] };
}

const highCount = (cards: Card[]) => cards.filter((c) => c.rank >= 10).length;

// ---------- Bet 1: 3 player cards, both community cards unknown ----------
// knownCards = any other cards the player can see (other hands' face-up cards in 2/3-hand mode).
export function evaluateBet1(player3: Card[], knownCards: Card[] = [], unit = 1): CoachEval {
  if (player3.length !== 3) throw new Error('need 3 player cards');
  const rem = unseen([...player3, ...knownCards]);
  // With the three player cards fixed, only the two ranks and whether the
  // board completes a flush affect payout. Count every physical board, but
  // evaluate each equivalent outcome once. This cache lives for one decision.
  const suit = player3.every(c => c.suit === player3[0].suit) ? player3[0].suit : null;
  const payouts = new Int16Array(15 * 15 * 2); // ranks 2..14, flush or not
  let sum = 0, boards = 0;
  for (let i = 0; i < rem.length; i++) for (let j = i + 1; j < rem.length; j++) {
    const a = rem[i], b = rem[j];
    const flush = a.suit === suit && b.suit === suit;
    const pair = Math.min(a.rank, b.rank) * 15 + Math.max(a.rank, b.rank);
    const index = pair * 2 + Number(flush);
    if (!payouts[index]) payouts[index] = profit([player3[0], player3[1], player3[2], a, b]);
    sum += payouts[index];
    boards++;
  }
  return finish(1, sum, boards, unit, (opt, tie) => bet1Reason(player3, opt, tie));
}

function bet1Reason(p: Card[], opt: Choice, tie: boolean): string {
  const s = shape(p);
  const tail = tie ? ' — break-even, either choice is fine' : opt === 'hold' ? ' — positive EV hold' : ' — negative EV, pull bet 1';
  if (s.trips) return 'Made paying hand (Three ' + plural(p[0].rank) + ') — always hold';
  if (s.pairRank >= 10) return 'Made paying hand (Pair of ' + plural(s.pairRank) + ') — always hold';
  if (s.pairRank > 0) return 'Pair of ' + plural(s.pairRank) + ' does not pay by itself' + tail;
  if (s.suited3) {
    const wins = containingWindows(p.map((c) => c.rank));
    if (wins.some(isRoyalWindow)) return '3-card Royal Flush draw' + tail;
    if (wins.length) {
      const span = gapsOf(p);
      const gaps = span === 0 ? 'no gap' : span === 1 ? '1 gap' : span + ' gaps';
      return '3-card Straight Flush draw (' + gaps + ', ' + highCount(p) + ' high card' + (highCount(p) === 1 ? '' : 's') + ')' + tail;
    }
    return '3 suited cards, no straight-flush draw' + tail;
  }
  if (containingWindows(p.map((c) => c.rank)).length) return '3-card straight (not suited)' + tail;
  return (opt === 'hold' && !tie ? 'Positive EV hold' : 'No paying hand or straight-flush draw') + (tie ? ' — break-even, either choice is fine' : opt === 'hold' ? '' : ' — pulling saves EV');
}

// gaps inside the tightest span that holds the 3 suited ranks (ace low allowed)
function gapsOf(p: Card[]): number {
  const ranks = p.map((c) => c.rank);
  const variants = [ranks, ranks.map((r) => (r === 14 ? 1 : r))];
  let best = 9;
  for (const v of variants) {
    const u = [...new Set(v)];
    if (u.length !== 3) continue;
    const span = Math.max(...u) - Math.min(...u) + 1;
    if (span <= 5) best = Math.min(best, span - 3);
  }
  return best === 9 ? 2 : best;
}

// ---------- Bet 2: 3 player cards + community card 1, last card unknown ----------
export function evaluateBet2(player3: Card[], community1: Card, knownCards: Card[] = [], unit = 1): CoachEval {
  if (player3.length !== 3) throw new Error('need 3 player cards');
  const four = [...player3, community1];
  const rem = unseen([...four, ...knownCards]);
  let sum = 0;
  for (const c of rem) sum += profit([...four, c]);
  return finish(2, sum, rem.length, unit, (opt, tie) => bet2Reason(four, opt, tie));
}

function bet2Reason(four: Card[], opt: Choice, tie: boolean): string {
  const s = shape(four);
  const tieTxt = ' — break-even (holding and pulling have the same EV)';
  const tail = tie ? tieTxt : opt === 'hold' ? ' — positive EV hold' : ' — negative EV, pull bet 2';
  if (s.quads) return 'Made paying hand (Four of a Kind) — always hold';
  if (s.trips && s.pairRank) return 'Made paying hand (Full House) — always hold';
  if (s.trips) return 'Made paying hand (Three of a Kind) — always hold';
  if (s.twoPair) return 'Made paying hand (Two Pair) — always hold';
  if (s.pairRank >= 10) return 'Made paying hand (Pair of ' + plural(s.pairRank) + ') — always hold';
  const draw = straightDraw(four);
  if (s.flush) return '4-card Flush draw' + tail;
  if (draw.kind === 'outside') return '4-card Outside Straight draw' + tail;
  if (draw.kind === 'inside') return '4-card Inside Straight (' + highCount(four) + ' high card' + (highCount(four) === 1 ? '' : 's') + ')' + tail;
  if (highCount(four) === 4) return '4 high cards (10+)' + tail;
  if (s.pairRank > 0) return 'Pair of ' + plural(s.pairRank) + ' does not pay by itself' + tail;
  return (opt === 'hold' && !tie ? 'Positive EV hold' : 'No paying hand or 4-card draw') + (tie ? tieTxt : opt === 'hold' ? '' : ' — pulling saves EV');
}

export const cardText = (c: Card) => rankShort(c.rank) + c.suit;

// ---------- Quiz grading + session stats ----------
export interface DecisionRecord {
  t: string;            // ISO timestamp
  spot: string;         // left / center / right
  bet: 1 | 2;
  cards: string;        // player cards (+ community card 1 for bet 2)
  choice: Choice;
  optimal: Choice;
  tie: boolean;
  grade: 'optimal' | 'mistake';
  evLostUnits: number;  // 0 when optimal
  evLostDollars: number;
  holdEV: number;
  unit: number;
  reason: string;
}

export function gradeDecision(ev: CoachEval, choice: Choice, info: { spot: string; cards: string; unit: number; t?: string }): DecisionRecord {
  const ok = ev.tie || choice === ev.optimal;
  const lost = ok ? 0 : Math.abs(ev.holdEV);
  return {
    t: info.t ?? new Date().toISOString(), spot: info.spot, bet: ev.bet, cards: info.cards, choice, optimal: ev.optimal, tie: ev.tie,
    grade: ok ? 'optimal' : 'mistake', evLostUnits: lost, evLostDollars: lost * info.unit, holdEV: ev.holdEV, unit: info.unit, reason: ev.reason,
  };
}

export interface SessionStats { graded: number; optimal: number; mistakes: number; streak: number; bestStreak: number; evLostDollars: number; log: DecisionRecord[] }
export const emptyStats = (): SessionStats => ({ graded: 0, optimal: 0, mistakes: 0, streak: 0, bestStreak: 0, evLostDollars: 0, log: [] });
export const LOG_LIMIT = 200;

export function recordDecision(stats: SessionStats, rec: DecisionRecord): SessionStats {
  stats.graded++;
  if (rec.grade === 'optimal') { stats.optimal++; stats.streak++; stats.bestStreak = Math.max(stats.bestStreak, stats.streak); }
  else { stats.mistakes++; stats.streak = 0; stats.evLostDollars += rec.evLostDollars; }
  stats.log.push(rec);
  if (stats.log.length > LOG_LIMIT) stats.log.splice(0, stats.log.length - LOG_LIMIT);
  return stats;
}

export function accuracyPct(stats: SessionStats): number | null {
  return stats.graded ? (100 * stats.optimal) / stats.graded : null;
}

const csvCell = (v: string | number) => { const s = String(v); return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
export const CSV_HEADER = ['timestamp', 'hand spot', 'bet', 'cards', 'player choice', 'optimal choice', 'ev delta ($)', 'grade', 'reason'];
export function historyCsv(log: DecisionRecord[]): string {
  const rows = log.map((r) => [r.t, r.spot, 'bet ' + r.bet, r.cards, r.choice, r.tie ? r.optimal + ' (tie)' : r.optimal, r.evLostDollars.toFixed(2), r.grade, r.reason].map(csvCell).join(','));
  return [CSV_HEADER.join(','), ...rows].join('\n') + '\n';
}

export function money2(n: number): string {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

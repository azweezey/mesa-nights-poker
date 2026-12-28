// Desert Hold'em strategy coach.
//   Preflop: the standard optimal 4x-or-check chart (3x is never the best play preflop).
//   Flop:    the standard optimal 2x-or-check rule.
//   River:   exact EV of BET 1x vs FOLD over every unseen dealer 2-card hand: C(45, 2) = 990 combos.
// EV is in Ante units and counts the Ante + Blind already posted.
// Mesa Trips is left out: it pays the same whatever the player decides.
import { newDeck, rankShort, type Card } from '../rules';
import { blindOdds, compareH, dealerQualifiesH, evaluateBest } from './desertHoldem';
export type { HStreet };
import type { HStreet } from './desertHoldem';

export type HChoice = 'bet4' | 'bet3' | 'check' | 'bet2' | 'bet1' | 'fold';

export interface HCoachEval {
  street: HStreet;
  optimal: HChoice;
  tie: boolean;
  betEV: number | null;   // river only
  foldEV: number | null;  // river only (-2)
  edgeUnits: number;      // EV gap between best and second best (0 for chart streets)
  edgeDollars: number;
  hands: number;          // dealer hands enumerated (river)
  ms: number;
  reason: string;
}

const EPS = 1e-9;
const key = (c: Card) => c.rank + c.suit;
const SUIT_GLYPH: Record<string, string> = { S: '♠', H: '♥', D: '♦', C: '♣' };
const txt = (c: Card) => rankShort(c.rank) + SUIT_GLYPH[c.suit];

// Preflop: bet 4x with any Ace, K2s+, K5o+, Q6s+, Q8o+, J8s+, JTo, and pairs 33+.
export function preflopBets4(a: Card, b: Card): { bet: boolean; why: string } {
  const hi = Math.max(a.rank, b.rank), lo = Math.min(a.rank, b.rank);
  const suited = a.suit === b.suit;
  const hand = txt(a) + ' ' + txt(b);
  if (hi === lo) return hi >= 3 ? { bet: true, why: hand + ' — pair of ' + rankShort(hi) + 's, bet 4×' } : { bet: false, why: hand + ' — small pair, check' };
  if (hi === 14) return { bet: true, why: hand + ' — any ace bets 4×' };
  if (hi === 13) {
    if (suited) return { bet: true, why: hand + ' — suited king (K-2s or better), bet 4×' };
    return lo >= 5 ? { bet: true, why: hand + ' — king with a 5 or better, bet 4×' } : { bet: false, why: hand + ' — offsuit king below K-5, check' };
  }
  if (hi === 12) {
    if (suited) return lo >= 6 ? { bet: true, why: hand + ' — suited queen, Q-6s or better, bet 4×' } : { bet: false, why: hand + ' — suited queen below Q-6s, check' };
    return lo >= 8 ? { bet: true, why: hand + ' — queen with an 8 or better, bet 4×' } : { bet: false, why: hand + ' — offsuit queen below Q-8, check' };
  }
  if (hi === 11) {
    if (suited) return lo >= 8 ? { bet: true, why: hand + ' — suited jack, J-8s or better, bet 4×' } : { bet: false, why: hand + ' — suited jack below J-8s, check' };
    return lo === 10 ? { bet: true, why: hand + ' — J-10 offsuit, bet 4×' } : { bet: false, why: hand + ' — offsuit jack, only J-10 bets, check' };
  }
  return { bet: false, why: hand + ' — no ace, king, queen or jack, check' };
}

// Flop: bet 2x with two pair or better, a hidden pair of 3s+, or 4 to a flush with a hole card of 10+.
export function flopBets2(hole: Card[], flop: Card[]): { bet: boolean; why: string } {
  const five = [...hole, ...flop];
  const h = evaluateBest(five);
  if (h.category >= 2) return { bet: true, why: h.name.toLowerCase() + ' on the flop, bet 2×' };

  // hidden pair: a pair that uses at least one hole card, rank 3+
  const holeRanks = hole.map((c) => c.rank);
  if (holeRanks[0] === holeRanks[1] && holeRanks[0] >= 3) return { bet: true, why: 'pocket pair of ' + rankShort(holeRanks[0]) + 's, bet 2×' };
  for (const hc of hole) {
    if (hc.rank >= 3 && flop.some((f) => f.rank === hc.rank)) return { bet: true, why: 'hidden pair of ' + rankShort(hc.rank) + 's with your ' + txt(hc) + ', bet 2×' };
  }
  // 4 to a flush that uses a hole card of 10+
  for (const suit of ['S', 'H', 'D', 'C']) {
    const n = five.filter((c) => c.suit === suit).length;
    if (n === 4 && hole.some((c) => c.suit === suit && c.rank >= 10)) return { bet: true, why: '4 to a flush with your ' + hole.filter((c) => c.suit === suit).map(txt).join(' ') + ', bet 2×' };
  }
  if (holeRanks[0] === holeRanks[1]) return { bet: false, why: 'pocket 2s only, check' };
  return { bet: false, why: h.name.toLowerCase() + ', no hidden pair or flush draw, check' };
}

// Net result of BET 1x in ante units for one dealer hand (ante = blind = play = 1).
export function riverBetProfit(ph: ReturnType<typeof evaluateBest>, dh: ReturnType<typeof evaluateBest>): number {
  const q = dealerQualifiesH(dh);
  const c = compareH(ph, dh);
  if (c > 0) {
    const b = blindOdds(ph);
    return (q ? 1 : 0) + 1 + b;
  }
  if (c === 0) return 0;
  return (q ? -1 : 0) - 1 - 1;
}

export function riverEV(hole: Card[], board: Card[], ante = 1): HCoachEval {
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const ph = evaluateBest([...hole, ...board]);
  const used = new Set([...hole, ...board].map(key));
  const rem = newDeck().filter((c) => !used.has(key(c)));
  let sum = 0, hands = 0;
  for (let i = 0; i < rem.length; i++) for (let j = i + 1; j < rem.length; j++) {
    sum += riverBetProfit(ph, evaluateBest([rem[i], rem[j], ...board]));
    hands++;
  }
  const betEV = sum / hands;
  const foldEV = -2;
  const tie = Math.abs(betEV - foldEV) < EPS;
  const optimal: HChoice = betEV > foldEV + EPS ? 'bet1' : 'fold';
  const t1 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const edgeUnits = Math.abs(betEV - foldEV);
  const ev = (v: number) => (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(2);
  const reason = tie ? ph.name.toLowerCase() + ' — break-even, either choice'
    : optimal === 'bet1' ? ph.name.toLowerCase() + ' — bet 1× EV ' + ev(betEV) + ' beats fold −2.00'
    : ph.name.toLowerCase() + ' — bet 1× EV ' + ev(betEV) + ' is worse than fold −2.00';
  return { street: 'river', optimal, tie, betEV, foldEV, edgeUnits, edgeDollars: edgeUnits * ante, hands, ms: t1 - t0, reason };
}

export function evaluateDesertHoldem(street: HStreet, hole: Card[], board: Card[], ante = 1): HCoachEval {
  if (hole.length !== 2) throw new Error('need 2 hole cards');
  if (street === 'river') return riverEV(hole, board.slice(0, 5), ante);
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const r = street === 'preflop' ? preflopBets4(hole[0], hole[1]) : flopBets2(hole, board.slice(0, 3));
  const optimal: HChoice = street === 'preflop' ? (r.bet ? 'bet4' : 'check') : (r.bet ? 'bet2' : 'check');
  const t1 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  return { street, optimal, tie: false, betEV: null, foldEV: null, edgeUnits: 0, edgeDollars: 0, hands: 0, ms: t1 - t0, reason: r.why };
}

export const hChoiceLabel = (c: HChoice) => ({ bet4: 'BET 4×', bet3: 'BET 3×', check: 'CHECK', bet2: 'BET 2×', bet1: 'BET 1×', fold: 'FOLD' }[c]);

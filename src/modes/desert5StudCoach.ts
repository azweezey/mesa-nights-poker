// Desert 5-Card Stud strategy coach: the classic optimal raise-or-fold strategy.
// Depends on the player's 5 cards and the dealer's 1 face-up card.
//   Any Pair or better: always RAISE.
//   Less than Ace-King high: always FOLD.
//   Ace-King high: RAISE if
//     1. dealer's upcard is 2..Q and matches one of your 5 cards, OR
//     2. dealer's upcard is A or K and you also hold a Q or J, OR
//     3. dealer's upcard does not match any of your cards, you hold a Q, and the upcard is lower than your 4th-highest card.
//   Otherwise FOLD.
// Saguaro Bonus is left out: it pays the same whatever the player decides.
import { rankShort, type Card } from '../rules';
import { evaluate5 } from './desert5Stud';

export type SChoice = 'raise' | 'fold';

export interface SCoachEval {
  optimal: SChoice;
  reason: string;
  ms: number;
}

const SUIT_GLYPH: Record<string, string> = { S: '♠', H: '♥', D: '♦', C: '♣' };
const txt = (c: Card) => rankShort(c.rank) + SUIT_GLYPH[c.suit];

export function studDecision(player: Card[], up: Card): { raise: boolean; why: string } {
  if (player.length !== 5) throw new Error('need 5 player cards');
  const h = evaluate5(player);
  if (h.category >= 1) return { raise: true, why: h.name.toLowerCase() + ' — pair or better, always RAISE 2×' };
  const ranks = player.map((c) => c.rank).sort((a, b) => b - a);
  const hasA = ranks.includes(14), hasK = ranks.includes(13);
  if (!(hasA && hasK)) return { raise: false, why: h.name.toLowerCase() + ' — less than A-K high, FOLD' };

  const u = up.rank;
  const matches = ranks.includes(u);
  const hasQ = ranks.includes(12), hasJ = ranks.includes(11);
  if (u >= 2 && u <= 12 && matches) return { raise: true, why: "A-K high matching dealer's " + rankShort(u) + ' — RAISE 2×' };
  if ((u === 14 || u === 13) && (hasQ || hasJ)) return { raise: true, why: "A-K high with a " + (hasQ ? 'queen' : 'jack') + ", dealer's " + rankShort(u) + ' up — RAISE 2×' };
  if (!matches && hasQ && u < ranks[3]) return { raise: true, why: "A-K-Q high, dealer's " + rankShort(u) + ' is below your ' + rankShort(ranks[3]) + ' — RAISE 2×' };
  return { raise: false, why: "A-K high, no raise condition against dealer's " + txt(up) + ' — FOLD' };
}

export function evaluateDesert5Stud(player: Card[], up: Card): SCoachEval {
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const r = studDecision(player, up);
  const t1 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  return { optimal: r.raise ? 'raise' : 'fold', reason: r.why, ms: t1 - t0 };
}

export const sChoiceLabel = (c: SChoice) => (c === 'raise' ? 'RAISE 2×' : 'FOLD');

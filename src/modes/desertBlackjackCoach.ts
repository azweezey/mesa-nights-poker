// Desert Blackjack strategy coach: complete 6-deck, dealer stands on all 17s (S17), double after split allowed.
// Pure lookup, instant (< 1 ms). Shared by the app and scripts/test-desertblackjack.mjs.
import { rankShort, type Card } from '../rules';
import { bjValue, scoreHand } from './desertBlackjack';

export type BJChoice = 'hit' | 'stand' | 'double' | 'split' | 'insurance' | 'no-insurance';

export interface BJCoachEval {
  optimal: BJChoice;
  reason: string;
  ms: number;
}

export interface BJCoachInput {
  cards: Card[];
  dealerUp: Card;
  canDouble: boolean;
  canSplit: boolean;
  insurance?: boolean;
}

const SUIT_GLYPH: Record<string, string> = { S: '♠', H: '♥', D: '♦', C: '♣' };
const txt = (c: Card) => rankShort(c.rank) + SUIT_GLYPH[c.suit];
// dealer upcard as 2..11 (Ace = 11)
const upVal = (c: Card) => (c.rank === 14 ? 11 : Math.min(c.rank, 10));
const upName = (u: number) => (u === 11 ? 'A' : String(u));
const inRange = (u: number, lo: number, hi: number) => u >= lo && u <= hi;

export const INSURANCE_REASON = 'Insurance has a -7.4% house edge — always decline';

// Pair split decision by pair point value (2..11). Returns true if basic strategy splits.
export function shouldSplit(pairVal: number, u: number): boolean {
  switch (pairVal) {
    case 11: return true;               // A,A always
    case 10: return false;              // 10,10 never
    case 9: return inRange(u, 2, 6) || u === 8 || u === 9;
    case 8: return true;                // 8,8 always
    case 7: return inRange(u, 2, 7);
    case 6: return inRange(u, 2, 6);
    case 5: return false;               // 5,5 never (play as hard 10)
    case 4: return u === 5 || u === 6;
    case 3: case 2: return inRange(u, 2, 7);
    default: return false;
  }
}

type Raw = { move: 'hit' | 'stand' | 'double'; why: string };

function softStrategy(total: number, u: number): Raw {
  const d = upName(u);
  if (total >= 20) return { move: 'stand', why: 'soft ' + total + ' — always STAND' };
  if (total === 19) return { move: 'stand', why: 'soft 19 — always STAND' };
  if (total === 18) {
    if (inRange(u, 3, 6)) return { move: 'double', why: 'soft 18 vs ' + d + ' — DOUBLE' };
    if (u === 2 || u === 7 || u === 8) return { move: 'stand', why: 'soft 18 vs ' + d + ' — STAND' };
    return { move: 'hit', why: 'soft 18 vs ' + d + ' — HIT' };
  }
  if (total === 17) return inRange(u, 3, 6) ? { move: 'double', why: 'soft 17 vs ' + d + ' — DOUBLE' } : { move: 'hit', why: 'soft 17 vs ' + d + ' — HIT' };
  if (total === 16 || total === 15) return inRange(u, 4, 6) ? { move: 'double', why: 'soft ' + total + ' vs ' + d + ' — DOUBLE' } : { move: 'hit', why: 'soft ' + total + ' vs ' + d + ' — HIT' };
  return inRange(u, 5, 6) ? { move: 'double', why: 'soft ' + total + ' vs ' + d + ' — DOUBLE' } : { move: 'hit', why: 'soft ' + total + ' vs ' + d + ' — HIT' };
}

function hardStrategy(total: number, u: number): Raw {
  const d = upName(u);
  if (total >= 17) return { move: 'stand', why: 'hard ' + total + ' — STAND' };
  if (total >= 13) return inRange(u, 2, 6) ? { move: 'stand', why: 'hard ' + total + ' vs ' + d + ' — STAND' } : { move: 'hit', why: 'hard ' + total + ' vs ' + d + ' — HIT' };
  if (total === 12) return inRange(u, 4, 6) ? { move: 'stand', why: 'hard 12 vs ' + d + ' — STAND' } : { move: 'hit', why: 'hard 12 vs ' + d + ' — HIT' };
  if (total === 11) return u !== 11 ? { move: 'double', why: 'hard 11 vs ' + d + ' — DOUBLE' } : { move: 'hit', why: 'hard 11 vs A — HIT' };
  if (total === 10) return inRange(u, 2, 9) ? { move: 'double', why: 'hard 10 vs ' + d + ' — DOUBLE' } : { move: 'hit', why: 'hard 10 vs ' + d + ' — HIT' };
  if (total === 9) return inRange(u, 3, 6) ? { move: 'double', why: 'hard 9 vs ' + d + ' — DOUBLE' } : { move: 'hit', why: 'hard 9 vs ' + d + ' — HIT' };
  return { move: 'hit', why: 'hard ' + total + ' — always HIT' };
}

export function evaluateDesertBlackjack(input: BJCoachInput): BJCoachEval {
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;
  if (input.insurance) return { optimal: 'no-insurance', reason: INSURANCE_REASON, ms: now() };
  const u = upVal(input.dealerUp);
  const cards = input.cards;
  if (input.canSplit && cards.length === 2 && bjValue(cards[0]) === bjValue(cards[1])) {
    const pv = bjValue(cards[0]);
    if (shouldSplit(pv, u)) {
      return { optimal: 'split', reason: 'pair of ' + (pv === 11 ? 'Aces' : pv + 's') + ' vs ' + upName(u) + ' — SPLIT', ms: now() };
    }
  }
  const s = scoreHand(cards);
  const raw = s.isSoft ? softStrategy(s.bestTotal, u) : hardStrategy(s.bestTotal, u);
  if (raw.move === 'double' && !input.canDouble) {
    // can't double (more than 2 cards or not enough chips): soft 18 stands, everything else hits
    const fb: BJChoice = s.isSoft && s.bestTotal === 18 ? 'stand' : 'hit';
    return { optimal: fb, reason: raw.why.replace('DOUBLE', 'double') + ", can't double here — " + fb.toUpperCase(), ms: now() };
  }
  return { optimal: raw.move, reason: raw.why, ms: now() };
}

export const bjChoiceLabel = (c: BJChoice | string) => ({ hit: 'HIT', stand: 'STAND', double: 'DOUBLE', split: 'SPLIT', insurance: 'INSURANCE', 'no-insurance': 'NO INSURANCE' } as Record<string, string>)[c] ?? String(c).toUpperCase();
export const bjCardText = txt;

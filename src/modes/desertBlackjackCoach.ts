// Desert Blackjack strategy coach: 6-deck S17 & H17 basic strategy (DAS, optional late surrender)
// plus Hi-Lo Illustrious 18 & Fab 4 index deviations for education only.
// Pure logic, no rendering. Shared by the app and scripts/test-desertblackjack.mjs.
import { rankShort, type Card } from '../rules';
import { bjValue, DEFAULT_BJ_RULES, scoreHand, type BJRules } from './desertBlackjack';

export type BJChoice = 'hit' | 'stand' | 'double' | 'split' | 'surrender' | 'insurance' | 'no-insurance';

export interface BJCoachInput {
  cards: Card[];
  dealerUp: Card;
  canDouble: boolean;
  canSplit: boolean;
  canSurrender?: boolean;
  insurance?: boolean;
  rules?: Partial<BJRules>;
  counting?: boolean;
  trueCount?: number;
}

export interface BJCoachEval {
  optimal: BJChoice;
  reason: string;
  ms: number;
  deviation?: boolean;
  indexNote?: string;
}

export interface CountQuizGrade {
  ok: boolean;
  rcExact: boolean;
  tcClose: boolean;
  enteredRC: number;
  enteredTC: number;
  actualRC: number;
  actualTC: number;
  text: string;
}

const upVal = (c: Card) => bjValue(c); // 2..11 (11 = Ace)
const upName = (u: number) => (u === 11 ? 'A' : String(u));
const txt = (c: Card) => rankShort(c.rank) + ({ S: '♠', H: '♥', D: '♦', C: '♣' }[c.suit]);
const fmtTC = (tc: number) => (tc > 0 ? '+' + tc : String(tc));

export const INSURANCE_REASON = 'basic strategy skips insurance (about -7.4% EV on neutral shoes)';

function inRange(u: number, lo: number, hi: number) { return u >= lo && u <= hi; }

// Pair-splitting rules for 6-deck with DAS (S17 & H17 share the same split table; 8,8 vs A surrenders under H17 if surrender is on)
function shouldSplit(pairVal: number, u: number): boolean {
  if (pairVal === 11 || pairVal === 8) return true;
  if (pairVal === 9) return inRange(u, 2, 6) || u === 8 || u === 9;
  if (pairVal === 7 || pairVal === 3 || pairVal === 2) return inRange(u, 2, 7);
  if (pairVal === 6) return inRange(u, 2, 6);
  if (pairVal === 4) return u === 5 || u === 6;
  return false; // 5s and 10s never split in basic strategy
}

// Late surrender basic strategy (when lateSurrender rule is on and canSurrender is true)
function shouldBasicSurrender(total: number, isSoft: boolean, isPair8: boolean, u: number, h17: boolean): boolean {
  if (isSoft) return false;
  if (isPair8) return h17 && u === 11; // 6-deck H17: surrender 8,8 vs A; S17 splits
  if (total === 16) return u === 9 || u === 10 || u === 11;
  if (total === 15) return u === 10 || (h17 && u === 11);
  if (total === 17) return h17 && u === 11;
  return false;
}

interface Raw { move: BJChoice; why: string }

function softStrategy(total: number, u: number, h17: boolean): Raw {
  const d = upName(u);
  if (total >= 20) return { move: 'stand', why: 'soft ' + total + ' — always STAND' };
  if (total === 19) {
    if (h17 && u === 6) return { move: 'double', why: 'soft 19 vs 6 (H17) — DOUBLE' };
    return { move: 'stand', why: 'soft 19 — STAND' };
  }
  if (total === 18) {
    const dblLo = h17 ? 2 : 3;
    if (inRange(u, dblLo, 6)) return { move: 'double', why: 'soft 18 vs ' + d + (h17 && u === 2 ? ' (H17)' : '') + ' — DOUBLE' };
    if (u === 2 || u === 7 || u === 8) return { move: 'stand', why: 'soft 18 vs ' + d + ' — STAND' };
    return { move: 'hit', why: 'soft 18 vs ' + d + ' — HIT' };
  }
  if (total === 17) return inRange(u, 3, 6) ? { move: 'double', why: 'soft 17 vs ' + d + ' — DOUBLE' } : { move: 'hit', why: 'soft 17 vs ' + d + ' — HIT' };
  if (total === 16 || total === 15) return inRange(u, 4, 6) ? { move: 'double', why: 'soft ' + total + ' vs ' + d + ' — DOUBLE' } : { move: 'hit', why: 'soft ' + total + ' vs ' + d + ' — HIT' };
  return inRange(u, 5, 6) ? { move: 'double', why: 'soft ' + total + ' vs ' + d + ' — DOUBLE' } : { move: 'hit', why: 'soft ' + total + ' vs ' + d + ' — HIT' };
}

function hardStrategy(total: number, u: number, h17: boolean): Raw {
  const d = upName(u);
  if (total >= 17) return { move: 'stand', why: 'hard ' + total + ' — STAND' };
  if (total >= 13) return inRange(u, 2, 6) ? { move: 'stand', why: 'hard ' + total + ' vs ' + d + ' — STAND' } : { move: 'hit', why: 'hard ' + total + ' vs ' + d + ' — HIT' };
  if (total === 12) return inRange(u, 4, 6) ? { move: 'stand', why: 'hard 12 vs ' + d + ' — STAND' } : { move: 'hit', why: 'hard 12 vs ' + d + ' — HIT' };
  if (total === 11) {
    if (u !== 11) return { move: 'double', why: 'hard 11 vs ' + d + ' — DOUBLE' };
    return h17 ? { move: 'double', why: 'hard 11 vs A (H17) — DOUBLE' } : { move: 'hit', why: 'hard 11 vs A (S17) — HIT' };
  }
  if (total === 10) return inRange(u, 2, 9) ? { move: 'double', why: 'hard 10 vs ' + d + ' — DOUBLE' } : { move: 'hit', why: 'hard 10 vs ' + d + ' — HIT' };
  if (total === 9) return inRange(u, 3, 6) ? { move: 'double', why: 'hard 9 vs ' + d + ' — DOUBLE' } : { move: 'hit', why: 'hard 9 vs ' + d + ' — HIT' };
  return { move: 'hit', why: 'hard ' + total + ' — always HIT' };
}

// Reference tables for Hi-Lo deviations (Don Schlesinger's Blackjack Attack, 6-deck Hi-Lo).
export interface DeviationSpec {
  id: string;
  hand: string;
  dealer: number;      // 2..11
  indexS17: number;
  indexH17?: number;
  above: BJChoice;
  below: BJChoice;
  kind: 'i18' | 'fab4';
}

export const ILLUSTRIOUS_18: readonly DeviationSpec[] = [
  { id: 'ins-A', hand: 'Insurance', dealer: 11, indexS17: 3, above: 'insurance', below: 'no-insurance', kind: 'i18' },
  { id: 'h16-10', hand: 'Hard 16', dealer: 10, indexS17: 0, above: 'stand', below: 'hit', kind: 'i18' },
  { id: 'h15-10', hand: 'Hard 15', dealer: 10, indexS17: 4, above: 'stand', below: 'hit', kind: 'i18' },
  { id: 'p10-5', hand: 'Pair 10s', dealer: 5, indexS17: 5, above: 'split', below: 'stand', kind: 'i18' },
  { id: 'p10-6', hand: 'Pair 10s', dealer: 6, indexS17: 4, above: 'split', below: 'stand', kind: 'i18' },
  { id: 'h10-10', hand: 'Hard 10', dealer: 10, indexS17: 4, above: 'double', below: 'hit', kind: 'i18' },
  { id: 'h12-3', hand: 'Hard 12', dealer: 3, indexS17: 2, above: 'stand', below: 'hit', kind: 'i18' },
  { id: 'h12-2', hand: 'Hard 12', dealer: 2, indexS17: 3, above: 'stand', below: 'hit', kind: 'i18' },
  { id: 'h11-A', hand: 'Hard 11', dealer: 11, indexS17: 1, indexH17: -1, above: 'double', below: 'hit', kind: 'i18' },
  { id: 'h9-2', hand: 'Hard 9', dealer: 2, indexS17: 1, above: 'double', below: 'hit', kind: 'i18' },
  { id: 'h10-A', hand: 'Hard 10', dealer: 11, indexS17: 4, indexH17: 3, above: 'double', below: 'hit', kind: 'i18' },
  { id: 'h9-7', hand: 'Hard 9', dealer: 7, indexS17: 3, above: 'double', below: 'hit', kind: 'i18' },
  { id: 'h16-9', hand: 'Hard 16', dealer: 9, indexS17: 5, above: 'stand', below: 'hit', kind: 'i18' },
  { id: 'h13-2', hand: 'Hard 13', dealer: 2, indexS17: -1, above: 'stand', below: 'hit', kind: 'i18' },
  { id: 'h12-4', hand: 'Hard 12', dealer: 4, indexS17: 0, above: 'stand', below: 'hit', kind: 'i18' },
  { id: 'h12-5', hand: 'Hard 12', dealer: 5, indexS17: -2, above: 'stand', below: 'hit', kind: 'i18' },
  { id: 'h12-6', hand: 'Hard 12', dealer: 6, indexS17: -1, above: 'stand', below: 'hit', kind: 'i18' },
  { id: 'h13-3', hand: 'Hard 13', dealer: 3, indexS17: -2, above: 'stand', below: 'hit', kind: 'i18' },
];

export const FAB_4: readonly DeviationSpec[] = [
  { id: 'sur-14-10', hand: 'Hard 14', dealer: 10, indexS17: 3, above: 'surrender', below: 'hit', kind: 'fab4' },
  { id: 'sur-15-9', hand: 'Hard 15', dealer: 9, indexS17: 2, above: 'surrender', below: 'hit', kind: 'fab4' },
  { id: 'sur-15-10', hand: 'Hard 15', dealer: 10, indexS17: 0, above: 'surrender', below: 'hit', kind: 'fab4' },
  { id: 'sur-15-A', hand: 'Hard 15', dealer: 11, indexS17: 1, indexH17: -1, above: 'surrender', below: 'hit', kind: 'fab4' },
];

function applyFallback(move: BJChoice, why: string, isSoft: boolean, total: number, canDouble: boolean, canSplit: boolean): Raw {
  if (move === 'double' && !canDouble) {
    const fb: BJChoice = isSoft && (total === 18 || total === 19) ? 'stand' : 'hit';
    return { move: fb, why: why.replace('DOUBLE', 'double') + ", can't double here — " + fb.toUpperCase() };
  }
  if (move === 'split' && !canSplit) {
    return { move: 'stand', why: why.replace('SPLIT', 'split') + ", can't split here — STAND" };
  }
  return { move, why };
}

function basicEvaluate(input: BJCoachInput, rules: BJRules): Raw {
  if (input.insurance) return { move: 'no-insurance', why: INSURANCE_REASON };
  const u = upVal(input.dealerUp);
  const cards = input.cards;
  const s = scoreHand(cards);
  const isPair = cards.length === 2 && bjValue(cards[0]) === bjValue(cards[1]);
  const pairVal = isPair ? bjValue(cards[0]) : 0;

  // Late surrender check (first decision on initial 2-card hand)
  if (rules.lateSurrender && input.canSurrender) {
    if (shouldBasicSurrender(s.bestTotal, s.isSoft, pairVal === 8, u, rules.hitSoft17)) {
      const label = pairVal === 8 ? 'pair of 8s' : 'hard ' + s.bestTotal;
      return { move: 'surrender', why: label + ' vs ' + upName(u) + (rules.hitSoft17 ? ' (H17)' : '') + ' — SURRENDER' };
    }
  }

  if (input.canSplit && isPair && shouldSplit(pairVal, u)) {
    return { move: 'split', why: 'pair of ' + (pairVal === 11 ? 'Aces' : pairVal + 's') + ' vs ' + upName(u) + ' — SPLIT' };
  }

  const raw = s.isSoft ? softStrategy(s.bestTotal, u, rules.hitSoft17) : hardStrategy(s.bestTotal, u, rules.hitSoft17);
  return applyFallback(raw.move, raw.why, s.isSoft, s.bestTotal, input.canDouble, input.canSplit);
}

function findDeviation(input: BJCoachInput, rules: BJRules, tc: number, basicMove: BJChoice): { move: BJChoice; reason: string; indexNote: string } | null {
  const u = upVal(input.dealerUp);
  const h17 = rules.hitSoft17;

  // 1. Insurance index (Illustrious 18 #1: TC >= +3)
  if (input.insurance) {
    if (tc >= 3) {
      return {
        move: 'insurance',
        reason: 'Hi-Lo index TC ' + fmtTC(Math.round(tc * 10) / 10) + ' ≥ +3 — TAKE INSURANCE (shoe is 10-rich)',
        indexNote: 'I18 Insurance ≥ +3',
      };
    }
    return null;
  }

  const cards = input.cards;
  const s = scoreHand(cards);
  const isPair = cards.length === 2 && bjValue(cards[0]) === bjValue(cards[1]);
  const pairVal = isPair ? bjValue(cards[0]) : 0;

  // 2. Fab 4 surrender deviations (when late surrender is enabled and legal right now)
  if (rules.lateSurrender && input.canSurrender && !s.isSoft) {
    const fab = FAB_4.find((f) => {
      const t = Number(f.hand.replace('Hard ', ''));
      return t === s.bestTotal && f.dealer === u;
    });
    if (fab) {
      const idx = h17 && fab.indexH17 !== undefined ? fab.indexH17 : fab.indexS17;
      const move = tc >= idx ? fab.above : fab.below;
      if (move !== basicMove) {
        const cmp = tc >= idx ? '≥ ' + fmtTC(idx) : '< ' + fmtTC(idx);
        return {
          move,
          reason: 'Fab 4 index: ' + fab.hand.toLowerCase() + ' vs ' + upName(u) + ' at TC ' + cmp + ' — ' + move.toUpperCase(),
          indexNote: 'Fab 4 ' + fab.hand + ' vs ' + upName(u) + ' (' + fmtTC(idx) + ')',
        };
      }
      return null; // matches basic strategy, no deviation needed
    }
    // If basic strategy already surrenders (e.g. 16 vs 9/10/A or H17 17 vs A), keep surrender over I18 stand/hit
    if (basicMove === 'surrender') return null;
  }

  // 3. Pair of 10s split deviations (I18 #4 and #5)
  if (isPair && pairVal === 10 && input.canSplit && (u === 5 || u === 6)) {
    const spec = ILLUSTRIOUS_18.find((d) => d.id === (u === 5 ? 'p10-5' : 'p10-6'))!;
    const idx = spec.indexS17;
    if (tc >= idx) {
      return {
        move: 'split',
        reason: 'Hi-Lo index: pair of 10s vs ' + upName(u) + ' at TC ≥ ' + fmtTC(idx) + ' — SPLIT',
        indexNote: 'I18 10s vs ' + upName(u) + ' (' + fmtTC(idx) + ')',
      };
    }
    return null;
  }

  // 4. Hard total deviations in Illustrious 18 (skip soft hands and split pairs like 8,8)
  if (!s.isSoft && !(isPair && input.canSplit && shouldSplit(pairVal, u))) {
    const spec = ILLUSTRIOUS_18.find((d) => d.hand === 'Hard ' + s.bestTotal && d.dealer === u);
    if (spec) {
      const idx = h17 && spec.indexH17 !== undefined ? spec.indexH17 : spec.indexS17;
      let move = tc >= idx ? spec.above : spec.below;
      if (move === 'double' && !input.canDouble) move = 'hit';
      if (move !== basicMove) {
        const cmp = tc >= idx ? '≥ ' + fmtTC(idx) : '< ' + fmtTC(idx);
        return {
          move,
          reason: 'Hi-Lo index: hard ' + s.bestTotal + ' vs ' + upName(u) + ' at TC ' + cmp + ' — ' + move.toUpperCase(),
          indexNote: 'I18 ' + s.bestTotal + ' vs ' + upName(u) + ' (' + fmtTC(idx) + ')',
        };
      }
    }
  }

  return null;
}

export function evaluateDesertBlackjack(input: BJCoachInput): BJCoachEval {
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0;
  const rules: BJRules = {
    hitSoft17: input.rules?.hitSoft17 ?? DEFAULT_BJ_RULES.hitSoft17,
    blackjackPayout: input.rules?.blackjackPayout ?? DEFAULT_BJ_RULES.blackjackPayout,
    lateSurrender: input.rules?.lateSurrender ?? DEFAULT_BJ_RULES.lateSurrender,
  };
  const basic = basicEvaluate(input, rules);
  if (input.counting && typeof input.trueCount === 'number') {
    const dev = findDeviation(input, rules, input.trueCount, basic.move);
    if (dev) {
      return { optimal: dev.move, reason: dev.reason, ms: now(), deviation: true, indexNote: dev.indexNote };
    }
  }
  return { optimal: basic.move, reason: basic.why, ms: now(), deviation: false };
}

// Grade a count quiz entry: exact running count AND true count within 1.
export function gradeCountQuiz(enteredRC: number, enteredTC: number, actualRC: number, actualTC: number): CountQuizGrade {
  const rcExact = Math.round(enteredRC) === actualRC;
  const tcClose = Math.abs(enteredTC - actualTC) <= 1.0 + 1e-9;
  const ok = rcExact && tcClose;
  const text = ok
    ? '✓ Correct · RC ' + fmtTC(actualRC) + ', TC ' + fmtTC(actualTC)
    : '✗ Actual RC ' + fmtTC(actualRC) + ', TC ' + fmtTC(actualTC) + (!rcExact ? ' (RC off)' : ' (TC off >1)');
  return { ok, rcExact, tcClose, enteredRC, enteredTC, actualRC, actualTC, text };
}

export const bjChoiceLabel = (c: BJChoice | string) =>
  ({ hit: 'HIT', stand: 'STAND', double: 'DOUBLE', split: 'SPLIT', surrender: 'SURRENDER', insurance: 'INSURANCE', 'no-insurance': 'NO INSURANCE' } as Record<string, string>)[c] ?? String(c).toUpperCase();
export const bjCardText = txt;

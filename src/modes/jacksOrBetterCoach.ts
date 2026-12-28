// Jacks or Better exact-EV Strategy Coach.
// For a dealt 5-card hand, computes the exact expected return (in coins) of every one of the 32 hold masks.
//   hold 5 (1 combo), hold 4 (47), hold 3 (1,081), hold 2 (16,215): exact enumeration of the draws.
//   hold 1 (178,365) and hold 0 (1,533,939): exact closed-form counting by rank counts and suit counts.
// The 5-coin Royal Flush bonus (800 per coin) is included, so the best hold can depend on the coin bet.
import { rankShort, type Card } from '../rules';
import { cardId, classifyIds, payoutCoins, type VPRank } from './jacksOrBetter';

export interface VPCoachEval {
  coins: number;
  ev: number[];            // ev[mask] = expected coins returned for that hold mask
  bestMask: number;
  bestHoldIndices: number[];
  bestEv: number;
  bestLabel: string;
  dealtRank: VPRank;
  ms: number;
  evForMask: (mask: number) => number;
}

const SUIT_GLYPH = ['♠', '♥', '♦', '♣'];
const txt = (id: number) => rankShort((id % 13) + 2) + SUIT_GLYPH[(id / 13) | 0];
const RANK_WORD: Record<number, string> = { 9: 'Jacks', 10: 'Queens', 11: 'Kings', 12: 'Aces' };

// payout lookup by category index for the current coin bet
const ORDER: VPRank[] = ['high-card', 'low-pair', 'jacks-or-better', 'two-pair', 'three', 'straight', 'flush', 'full-house', 'four', 'straight-flush', 'royal'];
const CAT: Record<VPRank, number> = Object.fromEntries(ORDER.map((r, i) => [r, i])) as Record<VPRank, number>;
function payTable(coins: number): Float64Array {
  return Float64Array.from(ORDER.map((r) => payoutCoins(r, coins)));
}

// category index of 5 card ids (fast copy of classifyIds)
function cat5(a: number, b: number, c: number, d: number, e: number): number {
  return CAT[classifyIds([a, b, c, d, e])];
}

const binomCache = new Map<string, number>();
function C(n: number, k: number): number {
  if (k < 0 || n < k || n < 0) return 0;
  const key = n + ',' + k;
  const hit = binomCache.get(key);
  if (hit !== undefined) return hit;
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  r = Math.round(r);
  binomCache.set(key, r);
  return r;
}

// Straight patterns as rank-bit masks (rank index 0 = 2 ... 12 = A). Index 0 is the wheel.
const STRAIGHT_MASKS: number[] = [(1 << 12) | 0b1111];
for (let lo = 0; lo <= 8; lo++) STRAIGHT_MASKS.push(0b11111 << lo);
const ROYAL_MASK = 0b11111 << 8;

interface Deck { ids: number[]; rc: number[]; sc: number[]; src: number[][]; }

function remainingDeck(dealt: number[]): Deck {
  const used = new Set(dealt);
  const ids: number[] = [];
  const rc = new Array(13).fill(0), sc = new Array(4).fill(0);
  const src: number[][] = Array.from({ length: 4 }, () => new Array(13).fill(0));
  for (let id = 0; id < 52; id++) {
    if (used.has(id)) continue;
    ids.push(id);
    const r = id % 13, s = (id / 13) | 0;
    rc[r]++; sc[s]++; src[s][r]++;
  }
  return { ids, rc, sc, src };
}

// ---------- hold 0: draw 5 from 47 ----------
function countHold0(dk: Deck): Float64Array {
  const { rc, sc, src } = dk;
  const out = new Float64Array(ORDER.length);
  // straight flushes per pattern (incl. royal), and per suit
  let sfRoyal = 0, sfOther = 0;
  for (let p = 0; p < STRAIGHT_MASKS.length; p++) {
    const m = STRAIGHT_MASKS[p];
    for (let s = 0; s < 4; s++) {
      let ok = true;
      for (let r = 0; r < 13 && ok; r++) if ((m & (1 << r)) && !src[s][r]) ok = false;
      if (!ok) continue;
      if (m === ROYAL_MASK) sfRoyal++; else sfOther++;
    }
  }
  let flushes = 0;
  for (let s = 0; s < 4; s++) flushes += C(sc[s], 5);
  let straights = 0, sfAll = sfRoyal + sfOther;
  for (const m of STRAIGHT_MASKS) {
    let prod = 1;
    for (let r = 0; r < 13; r++) if (m & (1 << r)) prod *= rc[r];
    straights += prod;
  }
  let four = 0;
  for (let r = 0; r < 13; r++) four += C(rc[r], 4) * (47 - rc[r]);
  let full = 0;
  for (let a = 0; a < 13; a++) for (let b = 0; b < 13; b++) if (a !== b) full += C(rc[a], 3) * C(rc[b], 2);
  let trips = 0;
  for (let a = 0; a < 13; a++) {
    const n = 47 - rc[a];
    let pairsElsewhere = 0;
    for (let b = 0; b < 13; b++) if (b !== a) pairsElsewhere += C(rc[b], 2);
    trips += C(rc[a], 3) * (C(n, 2) - pairsElsewhere);
  }
  let twoPair = 0;
  for (let a = 0; a < 13; a++) for (let b = a + 1; b < 13; b++) twoPair += C(rc[a], 2) * C(rc[b], 2) * (47 - rc[a] - rc[b]);
  let highPair = 0, lowPair = 0;
  for (let p = 0; p < 13; p++) {
    const n = 47 - rc[p];
    let bad = 0;
    for (let b = 0; b < 13; b++) if (b !== p) bad += C(rc[b], 2) * (n - rc[b]) + C(rc[b], 3);
    const cnt = C(rc[p], 2) * (C(n, 3) - bad);
    if (p >= 9) highPair += cnt; else lowPair += cnt;
  }
  out[CAT.royal] = sfRoyal;
  out[CAT['straight-flush']] = sfOther;
  out[CAT.four] = four;
  out[CAT['full-house']] = full;
  out[CAT.flush] = flushes - sfAll;
  out[CAT.straight] = straights - sfAll;
  out[CAT.three] = trips;
  out[CAT['two-pair']] = twoPair;
  out[CAT['jacks-or-better']] = highPair;
  out[CAT['low-pair']] = lowPair;
  let paying = 0;
  for (let i = 1; i < out.length; i++) paying += out[i];
  out[0] = C(47, 5) - paying;
  return out;
}

// ---------- hold 1: held card h, draw 4 from 47 ----------
function countHold1(dk: Deck, h: number): Float64Array {
  const { rc, sc, src } = dk;
  const hr = h % 13, hs = (h / 13) | 0;
  const out = new Float64Array(ORDER.length);
  // straight flushes containing h
  let sfRoyal = 0, sfOther = 0, sfAll = 0;
  let straights = 0;
  for (const m of STRAIGHT_MASKS) {
    if (!(m & (1 << hr))) continue;
    let prod = 1, suited = true;
    for (let r = 0; r < 13; r++) {
      if (!(m & (1 << r)) || r === hr) continue;
      prod *= rc[r];
      if (!src[hs][r]) suited = false;
    }
    straights += prod;
    if (suited) { sfAll++; if (m === ROYAL_MASK) sfRoyal++; else sfOther++; }
  }
  const flushes = C(sc[hs], 4);
  // four of a kind
  let four = 0;
  if (rc[hr] === 3) four += 47 - 3;
  for (let b = 0; b < 13; b++) if (b !== hr && rc[b] === 4) four += 1;
  // full house: trips of h + pair, or pair of h + trips
  let full = 0;
  for (let b = 0; b < 13; b++) if (b !== hr) full += C(rc[hr], 2) * C(rc[b], 2) + C(rc[hr], 1) * C(rc[b], 3);
  // three of a kind
  let trips = 0;
  {
    const n = 47 - rc[hr];
    let pairsElsewhere = 0;
    for (let b = 0; b < 13; b++) if (b !== hr) pairsElsewhere += C(rc[b], 2);
    trips += C(rc[hr], 2) * (C(n, 2) - pairsElsewhere);
    for (let b = 0; b < 13; b++) if (b !== hr) trips += C(rc[b], 3) * (47 - rc[b] - rc[hr]);
  }
  // two pair
  let twoPair = 0;
  for (let b = 0; b < 13; b++) if (b !== hr) twoPair += C(rc[hr], 1) * C(rc[b], 2) * (47 - rc[hr] - rc[b]);
  for (let b = 0; b < 13; b++) for (let c = b + 1; c < 13; c++) if (b !== hr && c !== hr) twoPair += C(rc[b], 2) * C(rc[c], 2);
  // exactly one pair
  const onePair = (p: number) => {
    if (p === hr) {
      const n = 47 - rc[hr];
      let bad = 0;
      for (let b = 0; b < 13; b++) if (b !== hr) bad += C(rc[b], 2) * (n - rc[b]) + C(rc[b], 3);
      return C(rc[hr], 1) * (C(n, 3) - bad);
    }
    const n = 47 - rc[p] - rc[hr];
    let same = 0;
    for (let b = 0; b < 13; b++) if (b !== p && b !== hr) same += C(rc[b], 2);
    return C(rc[p], 2) * (C(n, 2) - same);
  };
  let highPair = 0, lowPair = 0;
  for (let p = 0; p < 13; p++) { if (p >= 9) highPair += onePair(p); else lowPair += onePair(p); }

  out[CAT.royal] = sfRoyal;
  out[CAT['straight-flush']] = sfOther;
  out[CAT.four] = four;
  out[CAT['full-house']] = full;
  out[CAT.flush] = flushes - sfAll;
  out[CAT.straight] = straights - sfAll;
  out[CAT.three] = trips;
  out[CAT['two-pair']] = twoPair;
  out[CAT['jacks-or-better']] = highPair;
  out[CAT['low-pair']] = lowPair;
  let paying = 0;
  for (let i = 1; i < out.length; i++) paying += out[i];
  out[0] = C(47, 4) - paying;
  return out;
}

function expected(counts: Float64Array, pay: Float64Array, combos: number): number {
  let s = 0;
  for (let i = 0; i < counts.length; i++) s += counts[i] * pay[i];
  return s / combos;
}

// Enumerate all ways to draw k cards from ids, completing the held cards.
function enumerate(held: number[], ids: number[], k: number, pay: Float64Array): number {
  const hand = [0, 0, 0, 0, 0];
  for (let i = 0; i < held.length; i++) hand[i] = held[i];
  const base = held.length;
  const n = ids.length;
  let sum = 0, combos = 0;
  const idx = [0, 1, 2, 3, 4];
  if (k === 0) return pay[cat5(hand[0], hand[1], hand[2], hand[3], hand[4])];
  for (;;) {
    for (let j = 0; j < k; j++) hand[base + j] = ids[idx[j]];
    sum += pay[cat5(hand[0], hand[1], hand[2], hand[3], hand[4])];
    combos++;
    let j = k - 1;
    while (j >= 0 && idx[j] === n - k + j) j--;
    if (j < 0) break;
    idx[j]++;
    for (let q = j + 1; q < k; q++) idx[q] = idx[q - 1] + 1;
  }
  return sum / combos;
}

export function holdLabel(dealt: number[], mask: number): string {
  const held = dealt.filter((_, i) => mask & (1 << i));
  const heldTxt = held.map(txt).join(' ');
  if (held.length === 0) return 'Draw 5';
  const cnt = new Array(13).fill(0);
  let suitMask = 0, sameSuit = true;
  for (const id of held) { cnt[id % 13]++; if (suitMask && !(suitMask & (1 << ((id / 13) | 0)))) sameSuit = false; suitMask |= 1 << ((id / 13) | 0); }
  const groups = cnt.map((c, r) => ({ c, r })).filter((g) => g.c >= 2).sort((a, b) => b.c - a.c || b.r - a.r);
  const plural = (r: number) => (r >= 9 ? RANK_WORD[r] : rankShort(r + 2) + 's');
  if (groups.length && groups[0].c === 4) return 'Hold Four ' + plural(groups[0].r) + ' (' + heldTxt + ')';
  if (groups.length && groups[0].c === 3) return 'Hold Three ' + plural(groups[0].r) + ' (' + heldTxt + ')';
  if (groups.length === 2) return 'Hold Two Pair (' + heldTxt + ')';
  if (groups.length === 1) {
    const r = groups[0].r;
    return 'Hold ' + (r >= 9 ? 'Pair of ' + plural(r) : 'Low Pair of ' + plural(r)) + ' (' + heldTxt + ')';
  }
  // suited draws
  if (sameSuit && held.length >= 3) {
    let rm = 0; for (const id of held) rm |= 1 << (id % 13);
    const royalCards = [12, 11, 10, 9, 8].filter((r) => rm & (1 << r)).length;
    const allRoyal = royalCards === held.length;
    if (held.length === 5) {
      const rank = classifyIds(held);
      return 'Hold ' + (rank === 'royal' ? 'Royal Flush' : rank === 'straight-flush' ? 'Straight Flush' : 'Flush') + ' (' + heldTxt + ')';
    }
    if (allRoyal) return 'Hold ' + held.length + '-to-a-Royal (' + heldTxt + ')';
    return 'Hold ' + held.length + '-to-a-Straight-Flush (' + heldTxt + ')';
  }
  if (held.length === 5) {
    const rank = classifyIds(held);
    if (rank === 'straight' || rank === 'full-house') return 'Hold ' + (rank === 'straight' ? 'Straight' : 'Full House') + ' (' + heldTxt + ')';
  }
  if (held.length >= 3) {
    let rm = 0; for (const id of held) rm |= 1 << (id % 13);
    for (const m of STRAIGHT_MASKS) {
      let inside = 0, bits = 0;
      for (let r = 0; r < 13; r++) if (rm & (1 << r)) { bits++; if (m & (1 << r)) inside++; }
      if (inside === bits && bits === held.length) return 'Hold ' + held.length + '-to-a-Straight (' + heldTxt + ')';
    }
  }
  if (held.length === 1) return 'Hold ' + heldTxt;
  return 'Hold ' + heldTxt;
}

export function evaluateJacksOrBetter(cards: Card[], coins = 5): VPCoachEval {
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  if (cards.length !== 5) throw new Error('need 5 cards');
  const dealt = cards.map(cardId);
  const dk = remainingDeck(dealt);
  const pay = payTable(coins);
  const ev = new Array(32).fill(0);
  let h0: number | null = null;
  for (let mask = 0; mask < 32; mask++) {
    const held: number[] = [];
    for (let i = 0; i < 5; i++) if (mask & (1 << i)) held.push(dealt[i]);
    const k = 5 - held.length;
    if (k === 0) ev[mask] = pay[cat5(held[0], held[1], held[2], held[3], held[4])];
    else if (k === 5) { if (h0 === null) h0 = expected(countHold0(dk), pay, C(47, 5)); ev[mask] = h0; }
    else if (k === 4) ev[mask] = expected(countHold1(dk, held[0]), pay, C(47, 4));
    else ev[mask] = enumerate(held, dk.ids, k, pay);
  }
  let bestMask = 0;
  for (let m = 1; m < 32; m++) if (ev[m] > ev[bestMask] + 1e-12) bestMask = m;
  const bestHoldIndices: number[] = [];
  for (let i = 0; i < 5; i++) if (bestMask & (1 << i)) bestHoldIndices.push(i);
  const t1 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  return {
    coins, ev, bestMask, bestHoldIndices, bestEv: ev[bestMask], bestLabel: holdLabel(dealt, bestMask),
    dealtRank: classifyIds(dealt), ms: t1 - t0,
    evForMask: (mask: number) => ev[mask & 31],
  };
}

// Brute-force reference (tests only): enumerate every draw for a mask, no closed forms.
export function bruteForceEv(cards: Card[], mask: number, coins = 5): number {
  const dealt = cards.map(cardId);
  const dk = remainingDeck(dealt);
  const held = dealt.filter((_, i) => mask & (1 << i));
  return enumerate(held, dk.ids, 5 - held.length, payTable(coins));
}

export const dealtIds = (cards: Card[]) => cards.map(cardId);
export function maskLabel(cards: Card[], mask: number): string { return holdLabel(cards.map(cardId), mask); }

// Mesa Ring Hold'em computer players. They only ever receive a BotView (their own cards + public info),
// so they cannot see your cards, each other's cards, or the deck. Play chips only, for practice.
import { bestScore } from './desertHoldem';
import type { Card } from '../rules';
import type { RingPlayerAction } from './mesaRingHoldem';

export type BotStyle = 'rock' | 'tag' | 'lag' | 'station' | 'balanced';
export interface BotView {
  seat: number;
  hole: Card[];
  board: Card[];
  street: 'preflop' | 'flop' | 'turn' | 'river';
  pot: number;
  toCall: number;
  currentBet: number;
  myBet: number;
  stack: number;
  bigBlind: number;
  legal: { fold: boolean; check: boolean; call: boolean; callAmount: number; raise: boolean; canBet: boolean; minTo: number; maxTo: number; allInTo: number };
  playersInHand: number;
  playersDealt: number;
  positionFromButton: number;
  opponents: { seat: number; stack: number; bet: number; folded: boolean; allIn: boolean }[];
}
export interface BotDecision { action: RingPlayerAction; to?: number; note: string }

export const BOT_STYLE_INFO: Record<BotStyle, { label: string; desc: string }> = {
  rock: { label: 'tight', desc: 'plays few hands and mostly strong ones' },
  tag: { label: 'tight-aggressive', desc: 'plays solid hands and raises with them' },
  lag: { label: 'loose-aggressive', desc: 'plays many hands and bets often' },
  station: { label: 'loose-passive', desc: 'likes to call and rarely raises' },
  balanced: { label: 'balanced', desc: 'mixes careful calls and raises' },
};

interface StyleParams { open: number; call: number; raise: number; bluff: number; aggro: number }
const STYLES: Record<BotStyle, StyleParams> = {
  rock: { open: 0.58, call: 0.56, raise: 0.74, bluff: 0.02, aggro: 0.45 },
  tag: { open: 0.52, call: 0.5, raise: 0.66, bluff: 0.06, aggro: 0.75 },
  lag: { open: 0.4, call: 0.42, raise: 0.58, bluff: 0.16, aggro: 0.85 },
  station: { open: 0.36, call: 0.34, raise: 0.8, bluff: 0.01, aggro: 0.15 },
  balanced: { open: 0.47, call: 0.46, raise: 0.66, bluff: 0.07, aggro: 0.55 },
};

// Preflop hand strength in 0..1 (simple, readable heuristic).
export function preflopStrength(hole: Card[]): number {
  const [a, b] = [...hole].sort((x, y) => y.rank - x.rank);
  if (!a || !b) return 0;
  let s: number;
  if (a.rank === b.rank) s = 0.5 + (a.rank - 2) / 12 * 0.5;
  else {
    s = ((a.rank - 2) / 12) * 0.42 + ((b.rank - 2) / 12) * 0.2;
    if (a.suit === b.suit) s += 0.07;
    const gap = a.rank - b.rank;
    if (gap === 1) s += 0.05; else if (gap === 2) s += 0.025; else if (gap > 4) s -= 0.04;
    if (a.rank === 14) s += 0.06;
  }
  return Math.max(0, Math.min(1, s));
}

// Equity vs random hands, estimated by sampling. Uses only the bot's own cards and the board.
export function estimateEquity(hole: Card[], board: Card[], opponents: number, samples: number, rnd: () => number): number {
  const used = new Set([...hole, ...board].map((c) => c.rank * 4 + 'SHDC'.indexOf(c.suit)));
  const deck: Card[] = [];
  for (const suit of ['S', 'H', 'D', 'C'] as const) for (let r = 2; r <= 14; r++) if (!used.has(r * 4 + 'SHDC'.indexOf(suit))) deck.push({ rank: r, suit });
  const opp = Math.max(1, opponents);
  let score = 0;
  const need = 5 - board.length;
  for (let k = 0; k < samples; k++) {
    const d = deck.slice();
    const take = () => { const j = Math.floor(rnd() * d.length); const c = d[j]; d[j] = d[d.length - 1]; d.pop(); return c; };
    const run = board.slice();
    for (let n = 0; n < need; n++) run.push(take());
    const mine = bestScore([...hole, ...run]);
    let lost = false, tie = 0;
    for (let o = 0; o < opp; o++) {
      const theirs = bestScore([take(), take(), ...run]);
      if (theirs > mine) { lost = true; break; }
      if (theirs === mine) tie++;
    }
    if (!lost) score += tie ? 1 / (tie + 1) : 1;
  }
  return score / samples;
}

export function decideBot(view: BotView, style: BotStyle, rnd: () => number = Math.random): BotDecision {
  const P = STYLES[style] ?? STYLES.balanced;
  const L = view.legal;
  const noise = (rnd() - 0.5) * 0.06;
  const raiseTo = (fraction: number) => {
    // raise by a fraction of the pot after calling
    const target = view.currentBet + Math.max(view.bigBlind, Math.round(fraction * (view.pot + view.toCall)));
    return Math.max(L.minTo, Math.min(L.maxTo, target));
  };
  const tryRaise = (fraction: number, note: string): BotDecision | null => (L.raise ? { action: 'raise', to: raiseTo(fraction), note } : null);

  if (view.street === 'preflop') {
    const s = preflopStrength(view.hole) + noise;
    const bb = view.bigBlind;
    const raised = view.currentBet > bb;
    const openAdj = view.positionFromButton >= view.playersDealt - 1 ? -0.04 : 0; // later position plays a bit wider
    if (L.check) {
      // big blind option or limped pot
      if (s >= P.raise && rnd() < P.aggro) return tryRaise(1, 'raise') ?? { action: 'check', note: 'check' };
      return { action: 'check', note: 'check' };
    }
    const potOdds = view.toCall / (view.pot + view.toCall);
    if (s >= P.raise + (raised ? 0.08 : 0) && rnd() < P.aggro + 0.1) {
      const r = tryRaise(raised ? 1 : 0.8, 'raise');
      if (r) return r;
    }
    const threshold = (raised ? P.call + 0.08 : P.open + openAdj) - 0.0;
    const cheap = view.toCall <= bb * 1.5;
    if (s >= threshold || (cheap && s >= threshold - 0.08 && style !== 'rock')) return { action: 'call', note: 'call' };
    if (potOdds < 0.12 && s >= threshold - 0.05) return { action: 'call', note: 'call' };
    if (s < P.bluff * 0.3 && L.raise && rnd() < P.bluff * 0.3) { const r = tryRaise(0.8, 'bluff'); if (r) return r; }
    return { action: 'fold', note: 'fold' };
  }

  const eq = estimateEquity(view.hole, view.board, view.playersInHand - 1, 80, rnd) + noise;
  if (L.check) {
    if (eq >= P.raise && rnd() < P.aggro) { const r = tryRaise(0.66, 'bet'); if (r) return r; }
    if (eq < 0.35 && L.raise && rnd() < P.bluff) { const r = tryRaise(0.5, 'bluff'); if (r) return r; }
    return { action: 'check', note: 'check' };
  }
  const potOdds = view.toCall / (view.pot + view.toCall);
  if (eq >= Math.max(P.raise, 0.7) && rnd() < P.aggro + 0.1) { const r = tryRaise(0.75, 'raise'); if (r) return r; }
  if (eq >= potOdds + (P.call - 0.4) * 0.5) return { action: 'call', note: 'call' };
  if (L.raise && rnd() < P.bluff * 0.4 && eq < 0.3) { const r = tryRaise(0.75, 'bluff'); if (r) return r; }
  return { action: 'fold', note: 'fold' };
}

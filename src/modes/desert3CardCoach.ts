// Desert 3-Card exact-EV coach.
// Enumerates every dealer 3-card hand from the unseen cards: C(49, 3) = 18,424 when only the player's 3 cards are known.
//
// EV is measured in ante units, counting the ante already posted:
//   FOLD: lose the ante                                  -> -1
//   PLAY: post a Play bet equal to the ante, then showdown.
//     dealer does not qualify: ante wins 1:1 (+1), play pushes (0)          -> +1 + bonus
//     dealer qualifies, player wins:  ante +1, play +1                      -> +2 + bonus
//     dealer qualifies, tie:          ante push, play push                  ->  0 + bonus
//     dealer qualifies, dealer wins:  ante -1, play -1                      -> -2 + bonus
//   Ante bonus (straight flush 5, trips 4, straight 1) is added whenever the player plays.
// Cactus Pair is left out: the PLAY / FOLD advice is about the ante game (the Q-6-4 rule).
// PLAY is recommended when Play EV > Fold EV.
import { newDeck, rankShort, type Card } from '../rules';
import { anteBonusOdds, dealerQualifies, evaluate3 } from './desert3Card';

export type D3Choice = 'play' | 'fold';

export interface D3CoachEval {
  playEV: number;       // per ante
  foldEV: number;       // -1
  optimal: D3Choice;
  tie: boolean;
  edgeUnits: number;    // |playEV - foldEV|
  edgeDollars: number;
  hands: number;        // dealer hands enumerated
  ms: number;           // enumeration time
  reason: string;
  playerHand: string;
}

const EPS = 1e-9;
const key = (c: Card) => c.rank + c.suit;

export function evaluateDesert3Card(player: Card[], known: Card[] = [], ante = 1): D3CoachEval {
  if (player.length !== 3) throw new Error('need 3 player cards');
  const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const ph = evaluate3(player);
  const bonus = anteBonusOdds(ph);
  const used = new Set([...player, ...known].map(key));
  const rem = newDeck().filter((c) => !used.has(key(c)));
  const n = rem.length;
  let sum = 0, hands = 0;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) {
    const dh = evaluate3([rem[i], rem[j], rem[k]]);
    let ev: number;
    if (!dealerQualifies(dh)) ev = 1;
    else {
      const c = ph.score - dh.score;
      ev = c > 0 ? 2 : c === 0 ? 0 : -2;
    }
    sum += ev + bonus;
    hands++;
  }
  const playEV = sum / hands;
  const foldEV = -1;
  const tie = Math.abs(playEV - foldEV) < EPS;
  const optimal: D3Choice = playEV > foldEV + EPS ? 'play' : 'fold';
  const t1 = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const edgeUnits = Math.abs(playEV - foldEV);
  return {
    playEV, foldEV, optimal, tie, edgeUnits, edgeDollars: edgeUnits * ante, hands, ms: t1 - t0,
    reason: reason(ph.name, optimal, tie), playerHand: ph.name,
  };
}

function reason(hand: string, optimal: D3Choice, tie: boolean): string {
  if (tie) return hand + ' — break-even, either choice is fine';
  return optimal === 'play' ? hand + ' — Q-6-4 or better, play' : hand + ' — worse than Q-6-4, fold';
}

export const d3CardText = (c: Card) => rankShort(c.rank) + c.suit;

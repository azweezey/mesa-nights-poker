import { money, type Card } from '../rules';
import type { HandHistory, RingActionRecord } from './mesaRingHoldem';

export interface ReplayStep {
  title: string;
  board: Card[];
  hero: Card[];
  action: string;
  detail: string;
  pot: number;
  shown: { name: string; cards: Card[]; hand: string }[];
}

const copyCards = (cards: Card[]) => cards.map(c => ({ ...c }));

// 'amount' is the cost of this action. 'to' includes chips already in on this street.
function describe(a: RingActionRecord, pot: number, bet: number, remaining: number) {
  const paid = money(a.amount);
  const allIn = a.allIn ? ' all-in' : '';
  const price = Math.min(remaining, bet - a.to);
  const before = money(pot);
  switch (a.action) {
    case 'post-sb':
    case 'post-bb':
      return [`${a.name} posted ${paid}${allIn}`, a.action === 'post-sb' ? 'Small blind' : 'Big blind'];
    case 'fold':
      return [`${a.name} folded`, price > 0 ? `It cost ${money(price)} to call with ${before} in the pot.` : 'Checking was free.'];
    case 'check':
      return [`${a.name} checked`, 'No chips needed to stay in the hand.'];
    case 'return':
      return [`${a.name} got ${paid} back`, 'Nobody matched those chips.'];
    case 'call':
    case 'bet':
    case 'raise':
    case 'all-in':
      if (a.to <= bet) {
        return [`${a.name} called ${paid}${allIn}`, a.to < bet
          ? `Short call against ${money(bet)}. Only matched chips count toward this seat’s pot.`
          : `${paid} to call with ${before} already in the pot.`];
      }
      if (bet === 0) return [`${a.name} bet ${paid}${allIn}`, `Opened the betting with ${before} in the pot.`];
      return [`${a.name} raised to ${money(a.to)}${allIn}`, `Added ${paid}, raising the bet from ${money(bet)} to ${money(a.to)}.`];
  }
}

// Build snapshots directly from the hand log. Never rerun the game or inspect opponents' private cards.
export function replaySteps(h: HandHistory): ReplayStep[] {
  const steps: ReplayStep[] = [];
  const hero = h.seats.find(s => s.seat === 0)!.hole;
  const name = (id: number) => h.seats.find(s => s.seat === id)!.name;
  const stacks = new Map(h.seats.map(s => [s.seat, s.stackStart]));
  let pot = 0;
  const add = (title: string, board: Card[], action: string, detail: string) => {
    steps.push({ title, board: copyCards(board), hero: copyCards(hero), action, detail, pot, shown: [] });
  };

  for (const { street, board, actions } of h.streets) {
    const title = street[0].toUpperCase() + street.slice(1);
    let bet = 0;
    if (!actions.length) add(title, board, `${title} dealt`, 'No more betting possible. The remaining cards are dealt automatically.');
    for (const a of actions) {
      const remaining = stacks.get(a.seat)!;
      const [action, detail] = describe(a, pot, bet, remaining);
      const paid = a.action === 'return' ? -a.amount : a.amount;
      stacks.set(a.seat, remaining - paid);
      pot += paid;
      bet = Math.max(bet, a.to);
      add(title, board, action, detail);
    }
  }

  // Mesa Ring settles uncalled chips separately, then distributes each pot.
  if (h.returned) {
    pot -= h.returned.amount;
    add('Result', h.board, `${name(h.returned.seat)} got ${money(h.returned.amount)} back`, 'Nobody matched those chips.');
  }
  const net = 'Your net ' + (h.playerNet > 0 ? '+' : h.playerNet < 0 ? '−' : '') + money(Math.abs(h.playerNet));
  for (const [i, p] of h.pots.entries()) {
    const split = p.winners.length > 1;
    const label = h.pots.length === 1 ? 'pot' : i === 0 ? 'main pot' : `side pot ${i}`;
    const winner = p.winners[0];
    const action = split ? `Split ${label} · ${money(p.amount)}` : `${name(winner)} won the ${label} · ${money(p.amount)}`;
    const detail = h.wonByFold ? 'Everyone else folded.' : split
      ? p.winners.map(w => name(w) + ' ' + money(p.payouts[w])).join(' · ')
      : h.shown.find(s => s.seat === winner)!.hand;
    add('Result', h.board, action, h.pots.length === 1 ? net + ' · ' + detail : detail);
  }
  if (h.pots.length > 1) {
    add('Result', h.board, net, `Distributed ${money(pot)} across ${h.pots.length} pots. Each pot went to its best eligible hand.`);
  }
  steps[steps.length - 1].shown = h.shown.map(s => ({ name: s.name, cards: copyCards(s.cards), hand: s.hand }));
  return steps;
}

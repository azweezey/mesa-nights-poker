// Server-authoritative Hold & Pull multiplayer game module.
// Reuses src/rules.ts directly so hand rankings, payouts, and side bets match single-player 100%.
import {
  UNITS,
  SIDE_STEPS,
  START_BANKROLL,
  MIN_WAGER,
  newDeck,
  evaluateHand,
  payoutFor,
  desertTrio,
  sunsetBoard,
  monsoon,
  heatWave,
  sideBetInfo,
} from '../../../src/rules.ts';
import { cryptoShuffle } from '../protocol.mjs';

export const LIVE_SIDE_BETS = ['desertTrio', 'sunsetBoard', 'monsoon', 'heatWave'];

function emptySideBets() {
  return { desertTrio: 0, sunsetBoard: 0, monsoon: 0, heatWave: 0 };
}

function sumSideBets(sb) {
  let total = 0;
  for (const id of LIVE_SIDE_BETS) total += sb[id] || 0;
  return total;
}

function makePlayerState(seatIndex) {
  return {
    seatIndex,
    bankroll: START_BANKROLL,
    roundStartBankroll: START_BANKROLL,
    unit: 25,
    sideBets: emptySideBets(),
    ready: false,
    inRound: false,
    cards: [],
    bets: [true, true, true],
    decided: false,
    lastDecision: null,
    pulled: 0,
    wagered: 0,
    sideResults: [],
    result: null,
    net: 0,
  };
}

function makeSideResult(id, wager, hit, when) {
  const info = sideBetInfo(id);
  const returned = hit.odds > 0 ? wager * (hit.odds + 1) : 0;
  return {
    id,
    name: info.name,
    wager,
    hit: hit.name,
    odds: hit.odds,
    returned,
    when,
    text: hit.odds > 0
      ? `${info.name}: ${hit.name} (${hit.odds}:1) +$${wager * hit.odds}`
      : `${info.name}: no hit`,
  };
}

function cloneCard(c) {
  return c ? { rank: c.rank, suit: c.suit } : null;
}

function clampAffordableBet(p) {
  if (p.bankroll < MIN_WAGER) return false;
  if (3 * p.unit + sumSideBets(p.sideBets) <= p.bankroll) return true;
  // Fall back to clearing side bets and lowering unit if bankroll shrank
  p.sideBets = emptySideBets();
  for (const u of [...UNITS].reverse()) {
    if (3 * u <= p.bankroll) {
      p.unit = u;
      return true;
    }
  }
  return false;
}

function allActiveDecided(state) {
  let any = false;
  for (const p of state.players.values()) {
    if (!p.inRound) continue;
    any = true;
    if (!p.decided) return false;
  }
  return any;
}

function advancePhase(state, ctx) {
  if (state.phase === 'decision1') {
    state.phase = 'decision2';
    for (const p of state.players.values()) {
      if (!p.inRound) continue;
      p.decided = false;
      p.lastDecision = null;
    }
    return { broadcast: true, scheduleTimer: true };
  }
  if (state.phase === 'decision2') {
    settleShowdown(state);
    state.phase = 'showdown';
    return { broadcast: true, scheduleTimer: false };
  }
  return { broadcast: true, scheduleTimer: false };
}

function settleShowdown(state) {
  const [c0, c1] = state.community;
  const sunsetHit = sunsetBoard([c0, c1]);

  for (const p of state.players.values()) {
    if (!p.inRound) continue;
    const five = [...p.cards, c0, c1];
    const hand = evaluateHand(five);
    const activeBets = (p.bets[0] ? 1 : 0) + (p.bets[1] ? 1 : 0) + (p.bets[2] ? 1 : 0);
    const pay = payoutFor(hand.odds, p.unit, activeBets);
    p.bankroll += pay.returned;

    let sideReturned = 0;
    // Include any deal-time side results already credited
    for (const sr of p.sideResults) sideReturned += sr.returned;

    if (p.sideBets.sunsetBoard > 0) {
      const sr = makeSideResult('sunsetBoard', p.sideBets.sunsetBoard, sunsetHit, 'showdown');
      p.bankroll += sr.returned;
      sideReturned += sr.returned;
      p.sideResults.push(sr);
    }
    if (p.sideBets.monsoon > 0) {
      const sr = makeSideResult('monsoon', p.sideBets.monsoon, monsoon(five), 'showdown');
      p.bankroll += sr.returned;
      sideReturned += sr.returned;
      p.sideResults.push(sr);
    }
    if (p.sideBets.heatWave > 0) {
      const sr = makeSideResult('heatWave', p.sideBets.heatWave, heatWave(five), 'showdown');
      p.bankroll += sr.returned;
      sideReturned += sr.returned;
      p.sideResults.push(sr);
    }

    p.result = {
      hand,
      activeBets: pay.activeBets,
      stake: pay.stake,
      winnings: pay.winnings,
      returned: pay.returned,
      text: hand.odds > 0
        ? `${hand.name} (${hand.odds}:1) — won $${pay.winnings}`
        : `${hand.name} — no win`,
    };
    p.net = p.bankroll - p.roundStartBankroll;

    // Chip conservation audit for house-banked settlement
    const expectedNet = pay.returned + sideReturned + p.pulled - p.wagered;
    if (p.net !== expectedNet) {
      throw new Error(`Chip accounting mismatch on seat ${p.seatIndex}: ${p.net} !== ${expectedNet}`);
    }
  }
}

function resetToBetting(state) {
  state.phase = 'betting';
  state.community = [];
  for (const p of state.players.values()) {
    p.ready = false;
    p.inRound = false;
    p.cards = [];
    p.bets = [true, true, true];
    p.decided = false;
    p.lastDecision = null;
    p.pulled = 0;
    p.wagered = 0;
    p.sideResults = [];
    p.result = null;
    p.net = 0;
    clampAffordableBet(p);
  }
}

function dealNewRound(state, seats, ctx) {
  const connectedIds = new Set(seats.filter((s) => s && s.connected).map((s) => s.seatIndex));
  const eligible = [];
  for (const p of state.players.values()) {
    if (!connectedIds.has(p.seatIndex)) continue;
    if (!clampAffordableBet(p)) continue;
    eligible.push(p);
  }
  if (eligible.length === 0) {
    return { ok: false, error: 'No seated players have enough chips to deal (rebuy first).' };
  }

  // Deterministic deck hook for unit tests when ctx.deck is provided; cryptoShuffle in production
  const deck = ctx && Array.isArray(ctx.deck) ? ctx.deck.slice() : cryptoShuffle(newDeck());
  let cursor = 0;
  const draw = () => deck[cursor++];

  state.round += 1;
  state.phase = 'decision1';
  state.community = [draw(), draw()];

  for (const p of state.players.values()) {
    p.ready = false;
    p.inRound = false;
    p.cards = [];
    p.bets = [true, true, true];
    p.decided = false;
    p.lastDecision = null;
    p.pulled = 0;
    p.wagered = 0;
    p.sideResults = [];
    p.result = null;
    p.net = 0;
  }

  for (const p of eligible) {
    const sideTotal = sumSideBets(p.sideBets);
    const totalWager = 3 * p.unit + sideTotal;
    p.roundStartBankroll = p.bankroll;
    p.bankroll -= totalWager;
    p.wagered = totalWager;
    p.inRound = true;
    p.cards = [draw(), draw(), draw()];
    p.bets = [true, true, true];

    if (p.sideBets.desertTrio > 0) {
      const hit = desertTrio(p.cards);
      const sr = makeSideResult('desertTrio', p.sideBets.desertTrio, hit, 'deal');
      p.bankroll += sr.returned;
      p.sideResults.push(sr);
    }
  }

  return { ok: true, broadcast: true, scheduleTimer: true };
}

export const holdPullModule = {
  id: 'hold-pull',
  name: 'Hold & Pull',
  minSeats: 1,
  maxSeats: 6,
  supportsBots: false,

  createState() {
    return {
      mode: 'hold-pull',
      round: 0,
      phase: 'betting', // 'betting' | 'decision1' | 'decision2' | 'showdown'
      community: [],
      players: new Map(),
    };
  },

  onSeatJoined(state, seat) {
    if (!state.players.has(seat.seatIndex)) {
      state.players.set(seat.seatIndex, makePlayerState(seat.seatIndex));
    }
  },

  onSeatLeft(state, seat, ctx) {
    const p = state.players.get(seat.seatIndex);
    if (!p) return { broadcast: false };
    const wasInRound = p.inRound;
    state.players.delete(seat.seatIndex);

    if (wasInRound && (state.phase === 'decision1' || state.phase === 'decision2')) {
      // Check if any players remain in the round
      const remaining = [...state.players.values()].filter((x) => x.inRound);
      if (remaining.length === 0) {
        resetToBetting(state);
        return { broadcast: true, scheduleTimer: false };
      }
      if (allActiveDecided(state)) {
        return advancePhase(state, ctx);
      }
    }
    return { broadcast: true };
  },

  canStart(state, seats) {
    if (state.phase !== 'betting' && state.phase !== 'showdown') {
      return { ok: false, error: 'A round is already in progress.' };
    }
    const connected = seats.filter((s) => s && s.connected);
    if (connected.length < this.minSeats) {
      return { ok: false, error: 'Need at least 1 connected player.' };
    }
    return { ok: true };
  },

  startRound(state, seats, ctx) {
    const chk = this.canStart(state, seats);
    if (!chk.ok) return chk;
    return dealNewRound(state, seats, ctx);
  },

  nextRound(state) {
    if (state.phase !== 'showdown') {
      return { ok: false, error: 'Round is not at showdown.' };
    }
    resetToBetting(state);
    return { ok: true, broadcast: true, scheduleTimer: false };
  },

  handleAction(state, seat, msg, seats, ctx) {
    const p = state.players.get(seat.seatIndex);
    if (!p) return { ok: false, error: 'Seat not in game.' };

    const action = msg.action;

    if (action === 'set_bet') {
      if (state.phase !== 'betting' && state.phase !== 'showdown') {
        return { ok: false, error: 'Cannot change bet mid-hand.' };
      }
      const unit = Number(msg.unit);
      if (!UNITS.includes(unit)) {
        return { ok: false, error: 'Invalid chip unit. Use 5, 25, or 100.' };
      }
      const nextSide = emptySideBets();
      if (msg.sideBets && typeof msg.sideBets === 'object') {
        for (const id of LIVE_SIDE_BETS) {
          const v = Number(msg.sideBets[id] ?? 0);
          if (!SIDE_STEPS.includes(v)) {
            return { ok: false, error: `Invalid side bet amount for ${id}.` };
          }
          nextSide[id] = v;
        }
      }
      const total = 3 * unit + sumSideBets(nextSide);
      if (total > p.bankroll) {
        return { ok: false, error: 'Not enough chips for that bet.' };
      }
      p.unit = unit;
      p.sideBets = nextSide;
      p.ready = false;
      return { ok: true, broadcast: true };
    }

    if (action === 'set_ready') {
      if (state.phase !== 'betting') {
        return { ok: false, error: 'Ready is only available during betting.' };
      }
      const on = Boolean(msg.ready);
      if (on) {
        if (!clampAffordableBet(p)) {
          return { ok: false, error: 'Not enough chips — press Rebuy first.' };
        }
      }
      p.ready = on;
      // Auto-deal when all connected seated players with enough chips are ready
      const connectedPlayers = seats
        .filter((s) => s && s.connected)
        .map((s) => state.players.get(s.seatIndex))
        .filter((x) => x && x.bankroll >= MIN_WAGER);
      if (connectedPlayers.length > 0 && connectedPlayers.every((x) => x.ready)) {
        return dealNewRound(state, seats, ctx);
      }
      return { ok: true, broadcast: true };
    }

    if (action === 'rebuy') {
      if (p.inRound && (state.phase === 'decision1' || state.phase === 'decision2')) {
        return { ok: false, error: 'Cannot rebuy mid-hand.' };
      }
      if (p.bankroll >= MIN_WAGER) {
        return { ok: false, error: 'Rebuy is only available when chips are below $15.' };
      }
      p.bankroll = START_BANKROLL;
      p.unit = 25;
      p.sideBets = emptySideBets();
      return { ok: true, broadcast: true };
    }

    if (action === 'pull' || action === 'hold') {
      if (state.phase !== 'decision1' && state.phase !== 'decision2') {
        return { ok: false, error: 'No decision is active right now.' };
      }
      if (!p.inRound) {
        return { ok: false, error: 'You are sitting out this round.' };
      }
      if (p.decided) {
        return { ok: false, error: 'You already made your choice for this step.' };
      }
      const betIdx = state.phase === 'decision1' ? 0 : 1;
      if (action === 'pull') {
        p.bets[betIdx] = false;
        p.bankroll += p.unit;
        p.pulled += p.unit;
      }
      p.decided = true;
      p.lastDecision = action;

      if (allActiveDecided(state)) {
        const res = advancePhase(state, ctx);
        return { ok: true, ...res };
      }
      return { ok: true, broadcast: true };
    }

    return { ok: false, error: 'Unknown Hold & Pull action.' };
  },

  onTimerExpired(state, ctx) {
    if (state.phase !== 'decision1' && state.phase !== 'decision2') {
      return { broadcast: false, scheduleTimer: false };
    }
    const betIdx = state.phase === 'decision1' ? 0 : 1;
    for (const p of state.players.values()) {
      if (!p.inRound || p.decided) continue;
      // Auto-PULL on timeout is safer for the player (returns their unit)
      p.bets[betIdx] = false;
      p.bankroll += p.unit;
      p.pulled += p.unit;
      p.decided = true;
      p.lastDecision = 'auto-pull';
    }
    return advancePhase(state, ctx);
  },

  serializeForSeat(state, viewerSeatIndex) {
    const showAll = state.phase === 'showdown';
    const community = [
      state.phase === 'decision2' || showAll ? cloneCard(state.community[0]) : null,
      showAll ? cloneCard(state.community[1]) : null,
    ];

    const players = [];
    for (const p of state.players.values()) {
      const isViewer = p.seatIndex === viewerSeatIndex;
      const revealCards = p.inRound && (isViewer || showAll);
      players.push({
        seatIndex: p.seatIndex,
        bankroll: p.bankroll,
        unit: p.unit,
        sideBets: { ...p.sideBets },
        ready: p.ready,
        inRound: p.inRound,
        cardCount: p.cards.length,
        cards: revealCards ? p.cards.map(cloneCard) : null,
        bets: [...p.bets],
        decided: p.decided,
        lastDecision: p.lastDecision,
        pulled: p.pulled,
        wagered: p.wagered,
        // Keep deal-time Desert Trio private until showdown so it never leaks hidden hole cards
        sideResults: (isViewer || showAll) ? p.sideResults.map((s) => ({ ...s })) : [],
        result: showAll ? p.result : null,
        net: showAll ? p.net : 0,
      });
    }
    players.sort((a, b) => a.seatIndex - b.seatIndex);

    return {
      mode: state.mode,
      round: state.round,
      phase: state.phase,
      community,
      players,
    };
  },
};

// Comprehensive unit tests for Mesa Nights Poker Live server & Hold & Pull module.
import assert from 'node:assert/strict';
import WebSocket from 'ws';
import { createLiveServer } from '../src/index.mjs';
import { parseCard } from '../../src/rules.ts';

let passed = 0;
let failed = 0;
async function test(name, fn) {
  try {
    await fn();
    console.log('PASS ', name);
    passed++;
  } catch (err) {
    console.error('FAIL ', name, '\n     ', err && err.stack ? err.stack : err);
    failed++;
  }
}

function connectWs(url, origin = 'http://localhost:4350') {
  return new Promise((resolve, reject) => {
    const headers = origin === null ? {} : { Origin: origin };
    const ws = new WebSocket(url, { headers });
    const queue = [];
    const waiters = [];
    ws.on('message', (data) => {
      const msg = JSON.parse(data.toString('utf8'));
      const idx = waiters.findIndex((w) => w.pred(msg));
      if (idx >= 0) {
        const w = waiters.splice(idx, 1)[0];
        clearTimeout(w.t);
        w.resolve(msg);
      } else {
        queue.push(msg);
      }
    });
    ws.nextMsg = (pred = () => true, timeoutMs = 3000) => {
      const idx = queue.findIndex(pred);
      if (idx >= 0) return Promise.resolve(queue.splice(idx, 1)[0]);
      return new Promise((res, rej) => {
        const t = setTimeout(() => {
          const i = waiters.findIndex((w) => w.t === t);
          if (i >= 0) waiters.splice(i, 1);
          rej(new Error('Timed out waiting for WS message'));
        }, timeoutMs);
        waiters.push({ pred, resolve: res, reject: rej, t });
      });
    };
    ws.sendJson = (obj) => ws.send(JSON.stringify(obj));
    ws.once('open', () => resolve(ws));
    ws.once('error', reject);
    ws.once('unexpected-response', (_req, res) => {
      const err = new Error(`HTTP ${res.statusCode}`);
      err.statusCode = res.statusCode;
      reject(err);
    });
  });
}

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

// 1. Health endpoint & Origin allowlist
await test('health endpoints return 200 and list hold-pull', async () => {
  const srv = createLiveServer({ port: 0 });
  const { port } = await srv.start();
  try {
    for (const p of ['/health', '/poker-live/health']) {
      const res = await fetch(`http://127.0.0.1:${port}${p}`);
      assert.equal(res.status, 200);
      const data = await res.json();
      assert.equal(data.ok, true);
      assert.equal(data.service, 'mesa-nights-poker-live');
      assert.ok(data.modes.some((m) => m.id === 'hold-pull'));
    }
  } finally {
    await srv.close();
  }
});

await test('origin allowlist accepts GitHub Pages & localhost, rejects unknown or missing origin', async () => {
  const srv = createLiveServer({ port: 0 });
  const { port } = await srv.start();
  const url = `ws://127.0.0.1:${port}/poker-live/ws`;
  try {
    const ok1 = await connectWs(url, 'https://azweezey.github.io');
    ok1.close();
    const ok2 = await connectWs(url, 'http://localhost:4350');
    ok2.close();

    await assert.rejects(() => connectWs(url, 'https://evil.example.com'), (e) => e.statusCode === 403);
    await assert.rejects(() => connectWs(url, null), (e) => e.statusCode === 403);
  } finally {
    await srv.close();
  }
});

// 2. Deterministic Hold & Pull round: privacy, payouts, side bets, chip conservation
await test('Hold & Pull round: private hole cards, exact payouts, side bets, chip conservation', async () => {
  // Deck order: community[0], community[1], p0(3), p1(3), p2(3)
  // Community: AS, KS (Suited Connectors + Broadway!)
  // P0: QS, JS, TS -> Royal Flush (1000:1), Desert Trio Straight Flush (40:1), Sunset Board Suited Connectors (4:1), Monsoon Royal Flush (1000:1), Heat Wave All Court/Ace (25:1)
  // P1: AH, 7D, 2C -> Pair of Aces (1:1), pulls bet 1, holds bet 2 -> 2 active bets
  // P2: 9C, 6D, 3H -> High Card (0:1), pulls bet 1 & bet 2 -> 1 active bet ($25 lost)
  const riggedDeck = [
    'AS', 'KS',
    'QS', 'JS', 'TS',
    'AH', '7D', '2C',
    '9C', '6D', '3H',
  ].map(parseCard);

  const srv = createLiveServer({ port: 0, turnTimeoutMs: 10000 }, { deckForRound: () => riggedDeck });
  const { port } = await srv.start();
  const url = `ws://127.0.0.1:${port}/ws`;
  const clients = [];
  try {
    const c0 = await connectWs(url);
    const c1 = await connectWs(url);
    const c2 = await connectWs(url);
    clients.push(c0, c1, c2);

    // Host creates room with sanitized display name
    c0.sendJson({ type: 'create_room', name: '  Josh <script>!  ', gameMode: 'hold-pull' });
    const w0 = await c0.nextMsg((m) => m.type === 'welcome');
    assert.equal(w0.code.length, 6);
    assert.equal(w0.seatIndex, 0);
    const s0Init = await c0.nextMsg((m) => m.type === 'room_state');
    assert.equal(s0Init.state.seats[0].name, 'Josh script');

    // Guests join
    c1.sendJson({ type: 'join_room', code: w0.code, name: 'Bree' });
    await c1.nextMsg((m) => m.type === 'welcome');
    await c1.nextMsg((m) => m.type === 'room_state');

    c2.sendJson({ type: 'join_room', code: w0.code, name: 'Sam' });
    await c2.nextMsg((m) => m.type === 'welcome');
    await c2.nextMsg((m) => m.type === 'room_state');

    // P0 sets $5 unit + all 4 side bets at $5 each (total wager = 15 + 20 = 35)
    c0.sendJson({
      type: 'game_action',
      action: 'set_bet',
      unit: 5,
      sideBets: { desertTrio: 5, sunsetBoard: 5, monsoon: 5, heatWave: 5 },
    });
    await c0.nextMsg((m) => m.type === 'room_state' && m.state.game.players[0].unit === 5);

    // Host starts round
    c0.sendJson({ type: 'host_start' });
    const [d1_0, d1_1, d1_2] = await Promise.all([
      c0.nextMsg((m) => m.type === 'room_state' && m.state.game.phase === 'decision1'),
      c1.nextMsg((m) => m.type === 'room_state' && m.state.game.phase === 'decision1'),
      c2.nextMsg((m) => m.type === 'room_state' && m.state.game.phase === 'decision1'),
    ]);

    // Privacy check in decision1: community hidden, each client only sees its own 3 cards & own desertTrio
    for (const [viewerIdx, msg] of [[0, d1_0], [1, d1_1], [2, d1_2]]) {
      assert.deepEqual(msg.state.game.community, [null, null]);
      for (const p of msg.state.game.players) {
        if (p.seatIndex === viewerIdx) {
          assert.equal(p.cards.length, 3);
        } else {
          assert.equal(p.cards, null, `viewer ${viewerIdx} must NOT see seat ${p.seatIndex} hole cards`);
          assert.deepEqual(p.sideResults, [], `viewer ${viewerIdx} must NOT see seat ${p.seatIndex} deal side results`);
        }
      }
    }
    // P0 sees their own Desert Trio Straight Flush (40:1) immediately on deal
    assert.equal(d1_0.state.game.players[0].sideResults.length, 1);
    assert.equal(d1_0.state.game.players[0].sideResults[0].odds, 40);

    // Decision 1: P0 holds, P1 pulls, P2 pulls
    c0.sendJson({ type: 'game_action', action: 'hold' });
    c1.sendJson({ type: 'game_action', action: 'pull' });
    c2.sendJson({ type: 'game_action', action: 'pull' });

    const [d2_0, d2_1, d2_2] = await Promise.all([
      c0.nextMsg((m) => m.type === 'room_state' && m.state.game.phase === 'decision2'),
      c1.nextMsg((m) => m.type === 'room_state' && m.state.game.phase === 'decision2'),
      c2.nextMsg((m) => m.type === 'room_state' && m.state.game.phase === 'decision2'),
    ]);

    // Privacy check in decision2: community[0] visible, community[1] null, hole cards still private
    assert.deepEqual(d2_1.state.game.community[0], { rank: 14, suit: 'S' });
    assert.equal(d2_1.state.game.community[1], null);
    assert.equal(d2_1.state.game.players[0].cards, null);
    assert.equal(d2_1.state.game.players[2].cards, null);

    // Decision 2: P0 holds, P1 holds, P2 pulls
    c0.sendJson({ type: 'game_action', action: 'hold' });
    c1.sendJson({ type: 'game_action', action: 'hold' });
    c2.sendJson({ type: 'game_action', action: 'pull' });

    const [sh_0, sh_1, sh_2] = await Promise.all([
      c0.nextMsg((m) => m.type === 'room_state' && m.state.game.phase === 'showdown'),
      c1.nextMsg((m) => m.type === 'room_state' && m.state.game.phase === 'showdown'),
      c2.nextMsg((m) => m.type === 'room_state' && m.state.game.phase === 'showdown'),
    ]);

    // At showdown, both community cards & all 3 players' cards are revealed
    assert.deepEqual(sh_0.state.game.community, [{ rank: 14, suit: 'S' }, { rank: 13, suit: 'S' }]);
    assert.equal(sh_1.state.game.players[0].cards.length, 3);
    assert.equal(sh_2.state.game.players[1].cards.length, 3);

    const p0 = sh_0.state.game.players[0];
    const p1 = sh_0.state.game.players[1];
    const p2 = sh_0.state.game.players[2];

    // P0: Royal Flush 3*$5 @ 1000:1 -> +15000 net on main
    // Side bets ($5 each): Trio 40:1 (+200), Sunset 4:1 (+20), Monsoon 1000:1 (+5000), Heat 25:1 (+125)
    // Total P0 net = 15000 + 200 + 20 + 5000 + 125 = +20345 -> bankroll 21345
    assert.equal(p0.result.hand.name, 'Royal Flush');
    // Heat Wave is All Same Suit (12:1 = +$60) because 10S is rank 10 (< J)
    assert.equal(p0.net, 20280);
    assert.equal(p0.bankroll, 21280);

    // P1: Pair of Aces 2*$25 @ 1:1 -> +50 net -> bankroll 1050
    assert.equal(p1.result.hand.name, 'Pair of Aces');
    assert.equal(p1.net, 50);
    assert.equal(p1.bankroll, 1050);

    // P2: High Card, pulled 2*$25 -> lost 1*$25 -> net -25 -> bankroll 975
    assert.equal(p2.result.hand.name, 'High Card');
    assert.equal(p2.net, -25);
    assert.equal(p2.bankroll, 975);
  } finally {
    for (const c of clients) c.close();
    await srv.close();
  }
});

// 3. Illegal actions rejected
await test('illegal actions rejected (double decision, non-host controls, bad bet)', async () => {
  const srv = createLiveServer({ port: 0, turnTimeoutMs: 10000 });
  const { port } = await srv.start();
  const url = `ws://127.0.0.1:${port}/ws`;
  const c0 = await connectWs(url);
  const c1 = await connectWs(url);
  try {
    c0.sendJson({ type: 'create_room', name: 'Host' });
    const w0 = await c0.nextMsg((m) => m.type === 'welcome');
    c1.sendJson({ type: 'join_room', code: w0.code, name: 'Guest' });
    await c1.nextMsg((m) => m.type === 'welcome');

    // Non-host cannot start, pause, or kick
    c1.sendJson({ type: 'host_start' });
    const e1 = await c1.nextMsg((m) => m.type === 'error');
    assert.match(e1.error, /host/i);

    c1.sendJson({ type: 'host_kick', seatIndex: 0 });
    const e2 = await c1.nextMsg((m) => m.type === 'error');
    assert.match(e2.error, /host/i);

    // Invalid chip unit
    c1.sendJson({ type: 'game_action', action: 'set_bet', unit: 77 });
    const e3 = await c1.nextMsg((m) => m.type === 'error');
    assert.match(e3.error, /unit/i);

    // Start round then double-decide
    c0.sendJson({ type: 'host_start' });
    await c0.nextMsg((m) => m.type === 'room_state' && m.state.game.phase === 'decision1');
    c0.sendJson({ type: 'game_action', action: 'hold' });
    c0.sendJson({ type: 'game_action', action: 'pull' });
    const e4 = await c0.nextMsg((m) => m.type === 'error');
    assert.match(e4.error, /already/i);
  } finally {
    c0.close();
    c1.close();
    await srv.close();
  }
});

// 4. Turn timer auto-PULL + Host pause freezes timer
await test('turn timer auto-pulls safely on expiry, and host pause freezes timer', async () => {
  const srv = createLiveServer({ port: 0, turnTimeoutMs: 300 });
  const { port } = await srv.start();
  const url = `ws://127.0.0.1:${port}/ws`;
  const c0 = await connectWs(url);
  const c1 = await connectWs(url);
  try {
    c0.sendJson({ type: 'create_room', name: 'Host' });
    const w0 = await c0.nextMsg((m) => m.type === 'welcome');
    c1.sendJson({ type: 'join_room', code: w0.code, name: 'SlowGuest' });
    await c1.nextMsg((m) => m.type === 'welcome');

    c0.sendJson({ type: 'host_start' });
    await c0.nextMsg((m) => m.type === 'room_state' && m.state.game.phase === 'decision1');

    // Pause immediately and wait longer than turnTimeoutMs: must remain in decision1!
    c0.sendJson({ type: 'host_pause', paused: true });
    await c0.nextMsg((m) => m.type === 'room_state' && m.state.paused === true);
    await delay(420);
    const snap = srv.rooms.serializeRoomForSeat(srv.rooms.rooms.get(w0.code), 0);
    assert.equal(snap.game.phase, 'decision1');

    // Resume: timer fires and auto-pulls both players into decision2, then showdown
    c0.sendJson({ type: 'host_pause', paused: false });
    const d2 = await c0.nextMsg((m) => m.type === 'room_state' && m.state.game.phase === 'decision2');
    assert.equal(d2.state.game.players[0].pulled, 25);
    assert.equal(d2.state.game.players[1].pulled, 25);
    const sh = await c0.nextMsg((m) => m.type === 'room_state' && m.state.game.phase === 'showdown');
    assert.equal(sh.state.game.players[0].pulled, 50);
    assert.equal(sh.state.game.players[1].pulled, 50);
  } finally {
    c0.close();
    c1.close();
    await srv.close();
  }
});

// 5. Reconnect with token preserves seat, bankroll, and cards
await test('dropped player reconnects to same seat with reconnectToken and keeps cards', async () => {
  const srv = createLiveServer({ port: 0, turnTimeoutMs: 10000 });
  const { port } = await srv.start();
  const url = `ws://127.0.0.1:${port}/ws`;
  const c0 = await connectWs(url);
  const c1 = await connectWs(url);
  let c1Re = null;
  try {
    c0.sendJson({ type: 'create_room', name: 'Host' });
    const w0 = await c0.nextMsg((m) => m.type === 'welcome');
    c1.sendJson({ type: 'join_room', code: w0.code, name: 'Guest' });
    const w1 = await c1.nextMsg((m) => m.type === 'welcome');

    c0.sendJson({ type: 'host_start' });
    const d1 = await c1.nextMsg((m) => m.type === 'room_state' && m.state.game.phase === 'decision1');
    const origCards = d1.state.game.players[1].cards;
    assert.equal(origCards.length, 3);

    // Drop c1
    c1.close();
    await c0.nextMsg((m) => m.type === 'room_state' && m.state.seats[1] && m.state.seats[1].connected === false);

    // Reconnect with token
    c1Re = await connectWs(url);
    c1Re.sendJson({ type: 'join_room', code: w0.code, reconnectToken: w1.reconnectToken });
    const w1Re = await c1Re.nextMsg((m) => m.type === 'welcome');
    assert.equal(w1Re.reconnected, true);
    assert.equal(w1Re.seatIndex, 1);
    const stRe = await c1Re.nextMsg((m) => m.type === 'room_state');
    assert.deepEqual(stRe.state.game.players[1].cards, origCards);
  } finally {
    c0.close();
    if (c1Re) c1Re.close();
    await srv.close();
  }
});

// 6. Host kick & host promotion
await test('host kick removes guest mid-hand without stalling; host leave promotes guest', async () => {
  const srv = createLiveServer({ port: 0, turnTimeoutMs: 10000 });
  const { port } = await srv.start();
  const url = `ws://127.0.0.1:${port}/ws`;
  const c0 = await connectWs(url);
  const c1 = await connectWs(url);
  const c2 = await connectWs(url);
  try {
    c0.sendJson({ type: 'create_room', name: 'Host' });
    const w0 = await c0.nextMsg((m) => m.type === 'welcome');
    c1.sendJson({ type: 'join_room', code: w0.code, name: 'G1' });
    await c1.nextMsg((m) => m.type === 'welcome');
    c2.sendJson({ type: 'join_room', code: w0.code, name: 'G2' });
    await c2.nextMsg((m) => m.type === 'welcome');

    c0.sendJson({ type: 'host_start' });
    await c0.nextMsg((m) => m.type === 'room_state' && m.state.game.phase === 'decision1');
    c0.sendJson({ type: 'game_action', action: 'hold' });
    c1.sendJson({ type: 'game_action', action: 'hold' });
    // c2 hasn't decided; host kicks c2 -> round advances to decision2 immediately!
    c0.sendJson({ type: 'host_kick', seatIndex: 2 });
    const kickedMsg = await c2.nextMsg((m) => m.type === 'kicked');
    assert.equal(kickedMsg.code, w0.code);
    const d2 = await c0.nextMsg((m) => m.type === 'room_state' && m.state.game.phase === 'decision2');
    assert.equal(d2.state.seats[2], null);

    // Host leaves -> G1 (seat 1) becomes host
    c0.sendJson({ type: 'leave' });
    const promoted = await c1.nextMsg((m) => m.type === 'room_state' && m.state.hostSeat === 1);
    assert.equal(promoted.state.seats[1].isHost, true);
  } finally {
    c0.close();
    c1.close();
    c2.close();
    await srv.close();
  }
});

// 7. Safety caps: maxRooms, rate limit, room capacity (6 seats)
await test('safety limits: maxRooms, 6-seat cap, and per-connection rate limit', async () => {
  const srv = createLiveServer({ port: 0, maxRooms: 1, rateLimitMax: 5, rateLimitWindowMs: 2000 });
  const { port } = await srv.start();
  const url = `ws://127.0.0.1:${port}/ws`;
  const clients = [];
  try {
    const c0 = await connectWs(url);
    clients.push(c0);
    c0.sendJson({ type: 'create_room', name: 'Host' });
    const w0 = await c0.nextMsg((m) => m.type === 'welcome');

    // Second room hits maxRooms=1
    const cExtra = await connectWs(url);
    clients.push(cExtra);
    cExtra.sendJson({ type: 'create_room', name: 'Second' });
    const errRoom = await cExtra.nextMsg((m) => m.type === 'error');
    assert.match(errRoom.error, /limit/i);

    // Fill remaining 5 seats (total 6)
    for (let i = 1; i <= 5; i++) {
      const ci = await connectWs(url);
      clients.push(ci);
      ci.sendJson({ type: 'join_room', code: w0.code, name: `P${i}` });
      await ci.nextMsg((m) => m.type === 'welcome');
    }
    // 7th player rejected (table full)
    const c7 = await connectWs(url);
    clients.push(c7);
    c7.sendJson({ type: 'join_room', code: w0.code, name: 'P7' });
    const errFull = await c7.nextMsg((m) => m.type === 'error');
    assert.match(errFull.error, /full/i);

    // Rate limit test on fresh connection
    const spammer = await connectWs(url);
    clients.push(spammer);
    const closed = new Promise((res) => spammer.once('close', (code) => res(code)));
    for (let i = 0; i < 8; i++) spammer.sendJson({ type: 'ping' });
    const closeCode = await closed;
    assert.equal(closeCode, 4008);
  } finally {
    for (const c of clients) c.close();
    await srv.close();
  }
});

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);

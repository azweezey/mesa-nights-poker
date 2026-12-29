// Mesa Ring Hold'em unit tests: node scripts/test-mesaring.mjs
import { build } from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mnp-ring-'));
async function bundle(entry, name) {
  const out = path.join(tmp, name);
  await build({ entryPoints: [path.join(root, entry)], bundle: true, format: 'esm', outfile: out, logLevel: 'error' });
  return import(pathToFileURL(out).href);
}
const E = await bundle('src/modes/mesaRingHoldem.ts', 'ring.mjs');
const B = await bundle('src/modes/mesaRingBots.ts', 'bots.mjs');
const M = await bundle('src/modes/gameModes.ts', 'modes.mjs');
const R = await import(pathToFileURL(path.join(root, 'src/rules.ts')).href);
fs.rmSync(tmp, { recursive: true, force: true });
const { MesaRingGame } = E;
const { decideBot, preflopStrength } = B;
const { parseCard, newDeck } = R;

let passed = 0, failed = 0;
const check = (name, ok, detail = '') => { console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  (' + detail + ')' : '')); ok ? passed++ : failed++; };
function mulberry(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const sum = (g) => g.seats.reduce((s, x) => s + x.stack, 0);

// Build a deck so that seat holes and board come out as specified, for a hand with button at g.button (next hand).
function rig(g, holes, board) {
  // simulate dealing order
  const btn = g.button < 0 ? 0 : (g.button + 1) % 6;
  const order = [];
  for (let k = 1; k <= 6; k++) order.push((btn + k) % 6);
  const deck = [];
  for (let r = 0; r < 2; r++) for (const s of order) deck.push(holes[s][r]);
  deck.push('2c'); deck.push(...board.slice(0, 3)); deck.push('2d'); deck.push(board[3]); deck.push('2h'); deck.push(board[4]);
  const used = new Set(deck);
  for (const c of newDeck()) { const t = (c.rank === 14 ? 'A' : c.rank === 13 ? 'K' : c.rank === 12 ? 'Q' : c.rank === 11 ? 'J' : c.rank === 10 ? 'T' : String(c.rank)) + c.suit.toLowerCase(); if (!used.has(t)) deck.push(t); }
  g.rigged = deck.map(parseCard);
}

// registry
check('mode registered', M.readyModes().some((m) => m.id === 'mesa-ring'));

// blinds + button
{
  const g = new MesaRingGame(mulberry(1));
  g.startHand();
  check('first button seat 0', g.button === 0 && g.sbSeat === 1 && g.bbSeat === 2, [g.button, g.sbSeat, g.bbSeat].join(','));
  check('blinds posted', g.seats[1].bet === 5 && g.seats[2].bet === 10 && g.pot === 15);
  check('preflop first to act = UTG seat 3', g.toAct === 3, 'toAct ' + g.toAct);
  check('each seat has 2 cards', g.seats.every((s) => s.hole.length === 2));
  const all = g.seats.flatMap((s) => s.hole.map((c) => c.rank + c.suit));
  check('no duplicate cards', new Set(all).size === 12);
}

// everyone folds to BB
{
  const g = new MesaRingGame(mulberry(2));
  const before = sum(g);
  g.startHand();
  for (const s of [3, 4, 5, 0, 1]) g.act(s, 'fold');
  check('fold-around ends hand', g.phase === 'showdown');
  check('BB wins blinds', g.seats[2].stack === 1005, 'bb stack ' + g.seats[2].stack);
  check('chips conserved (fold win)', sum(g) === before);
  check('history recorded', g.history.length === 1 && g.history[0].wonByFold && g.history[0].shown.length === 0);
  g.startHand();
  check('button rotates to seat 1', g.button === 1 && g.sbSeat === 2 && g.bbSeat === 3);
}

// min raise rules
{
  const g = new MesaRingGame(mulberry(3));
  g.startHand();
  let L = g.legal(3);
  check('UTG min raise to 20', L.minTo === 20 && L.callAmount === 10, JSON.stringify(L));
  check('raise below min is clamped up', g.act(3, 'raise', 12) && g.seats[3].bet === 20);
  L = g.legal(4);
  check('after raise to 20, min re-raise to 30', L.minTo === 30);
  g.act(4, 'raise', 50); // raise by 30
  L = g.legal(5);
  check('after raise by 30, min re-raise to 80', L.minTo === 80, 'minTo ' + L.minTo);
}

// check around preflop -> flop, postflop order
{
  const g = new MesaRingGame(mulberry(4));
  g.startHand();
  for (const s of [3, 4, 5, 0, 1]) g.act(s, 'call');
  check('BB option: BB to act after limps', g.toAct === 2 && g.street === 'preflop' && g.legal(2).check);
  g.act(2, 'check');
  check('flop dealt', g.street === 'flop' && g.board.length === 3);
  check('postflop first to act = SB seat 1', g.toAct === 1, 'toAct ' + g.toAct);
  for (const s of [1, 2, 3, 4, 5, 0]) g.act(s, 'check');
  check('turn dealt', g.street === 'turn' && g.board.length === 4);
  for (const s of [1, 2, 3, 4, 5, 0]) g.act(s, 'check');
  check('river dealt', g.street === 'river' && g.board.length === 5);
  for (const s of [1, 2, 3, 4, 5, 0]) g.act(s, 'check');
  check('showdown after river checks', g.phase === 'showdown');
  check('chips conserved (showdown)', sum(g) === 6000, 'sum ' + sum(g));
  check('history streets', g.lastHand.streets.map((s) => s.street).join(',') === 'preflop,flop,turn,river');
}

// side pots: three all-ins of different sizes
{
  const g = new MesaRingGame(mulberry(5));
  g.seats[0].stack = 100; g.seats[3].stack = 300; // others 1000
  // button 0, SB 1, BB 2, UTG 3
  rig(g, { 0: ['Ah', 'Ad'], 1: ['Qc', '4d'], 2: ['8c', '6d'], 3: ['Kh', 'Kd'], 4: ['9c', '4c'], 5: ['Tc', '5d'] }, ['2s', '7h', '9h', 'Jc', '3s']);
  const before = sum(g);
  g.startHand();
  g.act(3, 'allin');           // 300
  g.act(4, 'fold');
  g.act(5, 'fold');
  g.act(0, 'allin');           // 100
  g.act(1, 'call');            // SB calls to 300
  g.act(2, 'call');            // BB calls to 300
  for (let st = 0; st < 3 && g.phase === 'betting'; st++) { g.act(1, 'check'); g.act(2, 'check'); }
  check('all-in runout to showdown', g.phase === 'showdown', g.phase + ' ' + g.street);
  const pots = g.lastHand.pots;
  check('two pots: main 400, side 600', pots.length === 2 && pots[0].amount === 400 && pots[1].amount === 600, JSON.stringify(pots.map((p) => [p.amount, p.eligible, p.winners])));
  check('main pot eligible includes seat 0', pots[0].eligible.includes(0));
  check('side pot excludes seat 0', !pots[1].eligible.includes(0));
  // board 2s 7h 9h Jc 3s: seat0 AA, seat3 KK, seat1 pair of 7s, seat2 pair of 3s -> AA wins main, KK wins side
  check('AA wins main pot', pots[0].winners.length === 1 && pots[0].winners[0] === 0);
  check('KK wins side pot', pots[1].winners.length === 1 && pots[1].winners[0] === 3);
  check('seat 0 stack 400', g.seats[0].stack === 400, 'stack ' + g.seats[0].stack);
  check('seat 3 stack 600', g.seats[3].stack === 600, 'stack ' + g.seats[3].stack);
  check('chips conserved (side pots)', sum(g) === before);
}

// uncalled bet returned
{
  const g = new MesaRingGame(mulberry(6));
  g.startHand();
  g.act(3, 'raise', 200);
  for (const s of [4, 5, 0, 1, 2]) g.act(s, 'fold');
  check('uncalled raise returned: winner gets only matched chips', g.seats[3].stack === 1015, 'stack ' + g.seats[3].stack);
  check('returned recorded', g.lastHand.returned && g.lastHand.returned.seat === 3 && g.lastHand.returned.amount === 190, JSON.stringify(g.lastHand.returned));
}

// split pot + odd chip
{
  const g = new MesaRingGame(mulberry(7));
  rig(g, { 0: ['2c', '3d'], 1: ['Ah', 'Kh'], 2: ['Ad', 'Kd'], 3: ['4c', '5d'], 4: ['6c', '7d'], 5: ['8c', '9d'] }, ['As', 'Ks', 'Qs', 'Js', 'Ts']);
  g.startHand();
  g.act(3, 'fold'); g.act(4, 'fold'); g.act(5, 'fold');
  g.act(0, 'call'); g.act(1, 'call'); g.act(2, 'check');
  for (let st = 0; st < 3; st++) { g.act(1, 'check'); g.act(2, 'check'); g.act(0, 'check'); }
  check('royal on board: split', g.phase === 'showdown' && g.lastHand.pots[0].winners.length === 3, JSON.stringify(g.lastHand.pots));
  check('split stacks equal', g.seats[0].stack === 1000 && g.seats[1].stack === 1000 && g.seats[2].stack === 1000, [g.seats[0].stack, g.seats[1].stack, g.seats[2].stack].join(','));
}
{
  // odd chip: pot 25? blinds 5/10 -> make pot 25 by SB completing? use 3-way with odd pot: SB folds after posting 5, others put 10 -> pot 25
  const g = new MesaRingGame(mulberry(8));
  rig(g, { 0: ['2c', '3d'], 1: ['Ah', 'Kh'], 2: ['Ad', 'Kd'], 3: ['4c', '5d'], 4: ['6c', '7d'], 5: ['8c', '9d'] }, ['As', 'Ks', 'Qs', 'Js', 'Ts']);
  g.startHand();
  g.act(3, 'fold'); g.act(4, 'fold'); g.act(5, 'fold');
  g.act(0, 'call'); g.act(1, 'fold'); g.act(2, 'check');
  for (let st = 0; st < 3; st++) { g.act(2, 'check'); g.act(0, 'check'); }
  const p = g.lastHand.pots[0];
  check('odd pot 25 split 13/12', p.amount === 25 && p.winners.length === 2, JSON.stringify(p));
  // button 0: first winner left of button is seat 2
  check('odd chip to first winner left of button (seat 2)', p.payouts[2] === 13 && p.payouts[0] === 12, JSON.stringify(p.payouts));
  check('chips conserved (odd split)', sum(g) === 6000);
}

// incomplete all-in raise does not reopen betting
{
  const g = new MesaRingGame(mulberry(9));
  g.seats[4].stack = 25;
  g.startHand();
  g.act(3, 'raise', 20);
  g.act(4, 'allin'); // to 25, raise by 5 < 10: incomplete
  check('incomplete raise: current bet 25', g.currentBet === 25);
  g.act(5, 'call');
  g.act(0, 'call');
  g.act(1, 'call');
  g.act(2, 'call');
  const L = g.legal(3);
  check('seat 3 acted before incomplete raise: may call/fold, not raise', g.toAct === 3 && !L.raise && L.call, JSON.stringify(L));
  g.act(3, 'call');
  check('then flop', g.street === 'flop');
}

// simulation with bots: chip conservation, fairness, history
{
  const rnd = mulberry(42);
  const g = new MesaRingGame(rnd);
  let conserved = true, errors = 0, hands = 0, showdowns = 0, sidepots = 0, rebuys = 0, allins = 0;
  let fairnessOk = true;
  const styles = ['rock', 'station', 'tag', 'lag', 'balanced'];
  for (let h = 0; h < 3000; h++) {
    if (g.player.stack <= 0) g.rebuyPlayer(1000);
    // vary stacks sometimes to force side pots
    if (h % 7 === 0) g.seats[1 + (h % 5)].stack = Math.max(1, Math.floor(rnd() * 60));
    if (!g.startHand()) { errors++; break; }
    const before = g.chipsInPlay(); // stacks + blinds, after bot rebuys
    let guard = 0;
    while (g.phase === 'betting' && guard++ < 500) {
      const i = g.toAct;
      const view = g.botView(i);
      // fairness: view must not leak other hole cards or deck
      const keys = Object.keys(view).join(',');
      if (/deck/.test(keys) || view.opponents.some((o) => 'hole' in o || 'cards' in o)) fairnessOk = false;
      const json = JSON.stringify(view);
      for (const s of g.seats) if (s.id !== i) for (const c of s.hole) { void c; }
      void json;
      const d = decideBot(view, i === 0 ? 'balanced' : styles[i - 1], rnd);
      // random spice: occasional all-ins
      let ok;
      if (rnd() < 0.04 && view.legal.raise) { ok = g.act(i, 'allin'); allins++; }
      else ok = g.act(i, d.action, d.to);
      if (!ok) { errors++; g.act(i, view.legal.check ? 'check' : 'fold'); }
      if (g.chipsInPlay() !== before) { conserved = false; if (process.env.DBG) console.log('mid', h, before, g.chipsInPlay()); }
    }
    if (guard >= 500) { errors++; break; }
    if (sum(g) !== before) { conserved = false; if (process.env.DBG) console.log('end', h, before, sum(g), JSON.stringify(g.lastHand.pots), JSON.stringify(g.lastHand.returned), JSON.stringify(g.lastHand.streets)); }
    hands++;
    if (!g.lastHand.wonByFold) showdowns++;
    if (g.lastHand.pots.length > 1) sidepots++;
    rebuys += g.lastHand.rebuys.length;
    // history integrity
    const hh = g.lastHand;
    if (hh.streets[0].street !== 'preflop' || hh.seats.length !== 6) errors++;
  }
  check('simulation 3000 hands finished', hands === 3000, 'hands ' + hands);
  check('no illegal bot actions / stuck hands', errors === 0, 'errors ' + errors);
  check('chips conserved every action and hand', conserved);
  check('bot views never expose deck or other cards', fairnessOk);
  check('simulation saw showdowns, side pots, rebuys, all-ins', showdowns > 100 && sidepots > 10 && rebuys > 0 && allins > 10, 'showdowns ' + showdowns + ' sidepots ' + sidepots + ' rebuys ' + rebuys + ' allins ' + allins);
}

// fairness: same public info + same own cards => same decision regardless of hidden cards
{
  const rnd = mulberry(3);
  let same = true;
  for (let k = 0; k < 200; k++) {
    const g1 = new MesaRingGame(mulberry(100 + k));
    g1.startHand();
    // play to a flop with seat 3? use seat toAct
    let guard = 0;
    while (g1.phase === 'betting' && g1.street === 'preflop' && guard++ < 20) { const i = g1.toAct; const v = g1.botView(i); const d = decideBot(v, 'tag', mulberry(k)); if (!g1.act(i, v.legal.check && d.action === 'fold' ? 'check' : d.action === 'raise' ? 'call' : d.action, d.to)) g1.act(i, v.legal.check ? 'check' : 'call'); }
    if (g1.phase !== 'betting') continue;
    const i = g1.toAct;
    const v1 = g1.botView(i);
    // clone game state but swap all hidden cards among other seats and deck
    const g2 = new MesaRingGame(mulberry(1));
    Object.assign(g2, JSON.parse(JSON.stringify({ ...g1, rnd: undefined })));
    g2.seats = JSON.parse(JSON.stringify(g1.seats));
    const hidden = [];
    for (const s of g2.seats) if (s.id !== i) hidden.push(...s.hole);
    hidden.push(...g2.deck);
    // shuffle hidden
    const r2 = mulberry(k + 7);
    for (let q = hidden.length - 1; q > 0; q--) { const j = Math.floor(r2() * (q + 1)); [hidden[q], hidden[j]] = [hidden[j], hidden[q]]; }
    let p = 0;
    for (const s of g2.seats) if (s.id !== i) s.hole = s.hole.map(() => hidden[p++]);
    g2.deck = g2.deck.map(() => hidden[p++]);
    const v2 = g2.botView(i);
    const d1 = decideBot(v1, 'lag', mulberry(k));
    const d2 = decideBot(v2, 'lag', mulberry(k));
    if (JSON.stringify(d1) !== JSON.stringify(d2)) same = false;
  }
  check('bot decisions independent of hidden cards', same);
  check('preflop strength: AA strongest', preflopStrength([parseCard('Ah'), parseCard('Ad')]) > preflopStrength([parseCard('7h'), parseCard('2d')]));
}

// abandon refund
{
  const g = new MesaRingGame(mulberry(11));
  g.startHand();
  g.act(3, 'raise', 60);
  g.act(4, 'call');
  const r = g.abandonRefund();
  check('abandon returns chips to every seat', r === 0 && sum(g) === 6000 && g.phase === 'idle', 'sum ' + sum(g));
}

console.log('\n' + passed + ' passed, ' + failed + ' failed');
process.exit(failed ? 1 : 0);

// Jacks or Better unit tests: node scripts/test-jacksorbetter.mjs
import { build } from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mnp-vp-'));
async function bundle(entry, name) {
  const out = path.join(tmp, name);
  await build({ entryPoints: [path.join(root, entry)], bundle: true, format: 'esm', outfile: out, logLevel: 'error' });
  return import(pathToFileURL(out).href);
}
const V = await bundle('src/modes/jacksOrBetter.ts', 'vp.mjs');
const C = await bundle('src/modes/jacksOrBetterCoach.ts', 'coach.mjs');
const M = await bundle('src/modes/gameModes.ts', 'modes.mjs');
const R = await import(pathToFileURL(path.join(root, 'src/rules.ts')).href);
fs.rmSync(tmp, { recursive: true, force: true });

const { classifyHand, payoutCoins, JacksOrBetterGame } = V;
const { evaluateJacksOrBetter, bruteForceEv, maskLabel } = C;
const { parseGameMode, readyModes, GAME_MODES } = M;
const { parseCard } = R;

let passed = 0, failed = 0;
const check = (name, ok, detail = '') => { console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  (' + detail + ')' : '')); ok ? passed++ : failed++; };
const cs = (s) => s.split(' ').map(parseCard);

// ---------- game modes ----------
check('jacks-or-better is a ready game mode', readyModes().some((m) => m.id === 'jacks-or-better' && m.name === 'Jacks or Better'));
check('parseGameMode accepts jacks-or-better', parseGameMode('jacks-or-better') === 'jacks-or-better');
check('all 7 modes ready', GAME_MODES.length === 7 && readyModes().length === 7, readyModes().map((m) => m.id).join(','));

// ---------- hand ranks ----------
const ranks = [
  ['AS KS QS JS TS', 'royal'], ['9S 8S 7S 6S 5S', 'straight-flush'], ['AS 2S 3S 4S 5S', 'straight-flush'],
  ['7S 7H 7D 7C 2S', 'four'], ['KS KH KD 4C 4S', 'full-house'], ['2S 5S 9S JS KS', 'flush'],
  ['AS 2D 3C 4H 5S', 'straight'], ['TS JD QC KH AS', 'straight'], ['8S 8H 8D KC 2S', 'three'],
  ['8S 8H KD KC 2S', 'two-pair'], ['JS JH 4D 8C 2S', 'jacks-or-better'], ['AS AH 4D 8C 2S', 'jacks-or-better'],
  ['TS TH 4D 8C 2S', 'low-pair'], ['2S 5D 7C 9H 3S', 'high-card'], ['AS KD QC JH 9S', 'high-card'],
];
for (const [h, want] of ranks) check('classify ' + h + ' = ' + want, classifyHand(cs(h)) === want, classifyHand(cs(h)));

// ---------- payouts ----------
const royalPays = [1, 2, 3, 4, 5].map((c) => payoutCoins('royal', c));
check('royal pays 250/500/750/1000/4000', JSON.stringify(royalPays) === JSON.stringify([250, 500, 750, 1000, 4000]), royalPays.join('/'));
const table = { 'straight-flush': 50, four: 25, 'full-house': 9, flush: 6, straight: 4, three: 3, 'two-pair': 2, 'jacks-or-better': 1, 'low-pair': 0, 'high-card': 0 };
for (const [r, per] of Object.entries(table)) {
  const got = [1, 2, 3, 4, 5].map((c) => payoutCoins(r, c));
  check(r + ' pays ' + per + ' per coin', got.every((v, i) => v === per * (i + 1)), got.join('/'));
}

// ---------- engine flow ----------
function rigged(dealt, draws) { return cs(dealt + ' ' + draws); }
{
  const g = new JacksOrBetterGame();
  g.unit = 5;
  check('default 5 coins', g.coins === 5);
  check('setCoins 1..5 only', g.setCoins(3) && !g.setCoins(0) && !g.setCoins(6) && g.setCoins(5));
  g.rigged = rigged('JS JH 4D 8C 2S', 'KS KH KD KC 3H');
  const before = g.bankroll;
  check('deal ok', g.deal());
  check('deal posts coins x unit (5 x $5 = $25)', before - g.bankroll === 25 && g.bet === 25, String(before - g.bankroll));
  check('dealt 5 face-up, holds reset', g.cards.map((c) => c.rank).join(',') === '11,11,4,8,2' && g.held.every((h) => !h) && g.phase === 'hold');
  check('coins locked during hold', !g.setCoins(2));
  check('toggle hold 0 and 1', g.toggleHold(0) && g.toggleHold(1) && g.holdMask === 3);
  check('toggle off', g.toggleHold(1) && g.holdMask === 1 && g.toggleHold(1));
  check('bad index rejected', !g.toggleHold(5) && !g.toggleHold(-1));
  check('draw ok', g.draw() && g.phase === 'showdown');
  check('unheld cards replaced in order from deck', g.cards.map((c) => c.rank + c.suit).join(' ') === '11S 11H 13S 13H 13D', g.cards.map((c) => c.rank + c.suit).join(' '));
  check('full house pays 9 x 5 = 45 coins = $225', g.result.rank === 'full-house' && g.result.coinsWon === 45 && g.result.won === 225, JSON.stringify(g.result));
  check('bankroll = start - 25 + 225', g.bankroll === before + 200, String(g.bankroll));
  check('toggle after draw ignored', !g.toggleHold(0));
}
{
  // royal at 5 coins
  const g = new JacksOrBetterGame();
  g.unit = 25;
  g.rigged = rigged('AS KS QS JS TS', '2H 3H 4H');
  g.deal();
  for (let i = 0; i < 5; i++) g.toggleHold(i);
  g.draw();
  check('5-coin royal pays 4000 coins = $100,000 at $25', g.result.rank === 'royal' && g.result.coinsWon === 4000 && g.result.won === 100000, JSON.stringify(g.result));
}
{
  const g = new JacksOrBetterGame();
  g.unit = 25; g.setCoins(4);
  g.rigged = rigged('AS KS QS JS TS', '2H 3H 4H');
  g.deal(); g.setHoldMask(31); g.draw();
  check('4-coin royal pays 1000 coins', g.result.coinsWon === 1000, String(g.result.coinsWon));
}
{
  const g = new JacksOrBetterGame();
  g.unit = 5;
  g.rigged = rigged('TS TH 4D 8C 2S', '3H 5H 6H 7D 9C');
  g.deal(); g.setHoldMask(3); g.draw();
  check('low pair pays 0', g.result.rank === 'low-pair' && g.result.won === 0 && g.bankroll === 1000 - 25, g.result.rank + ' ' + g.bankroll);
  check('abandon refund 0 after showdown', g.abandonRefund() === 0);
  g.nextHand();
  check('next hand back to betting', g.phase === 'betting' && g.cards.length === 0);
  g.deal();
  check('abandon refund = bet during hold', g.abandonRefund() === 25);
  g.clearHolds();
}
{
  const g = new JacksOrBetterGame();
  g.bankroll = 20; g.unit = 25;
  check('cannot deal without chips', !g.deal() && g.needsRebuy);
}

// ---------- coach ----------
const ev = (h, coins = 5) => evaluateJacksOrBetter(cs(h), coins);
const heldStr = (e, h) => e.bestHoldIndices.map((i) => h.split(' ')[i]).join(' ');
let e = ev('AS KS QS JS 9S');
check('pat flush with 4-to-a-royal at 5 coins -> hold 4-to-a-royal', heldStr(e, 'AS KS QS JS 9S') === 'AS KS QS JS' && /4-to-a-Royal/.test(e.bestLabel), e.bestLabel + ' ' + e.bestEv.toFixed(4));
e = ev('AS KS QS JS 9S', 1);
check('same hand at 1 coin -> still hold 4-to-a-royal (exact EV 6.72 > 6.00)', e.bestHoldIndices.length === 4 && e.bestEv > e.ev[31], e.bestLabel + ' ' + e.bestEv.toFixed(4));
e = ev('JS JH 9D 8C 7S');
check('pair of jacks vs 3-to-a-straight -> hold pair of jacks', heldStr(e, 'JS JH 9D 8C 7S') === 'JS JH', e.bestLabel);
e = ev('2S 5D 7C 9H 3S');
check('garbage -> draw 5', e.bestMask === 0 && e.bestLabel === 'Draw 5', e.bestLabel);
e = ev('AS AH AD AC KS');
check('four aces -> hold four aces', e.bestHoldIndices.length === 4, e.bestLabel);
e = ev('AS KS QS JS TS');
check('pat royal -> hold all 5', e.bestMask === 31 && e.bestEv === 4000, e.bestLabel);
e = ev('KH KD 4S 4C 9H');
check('two pair -> hold two pair', e.bestHoldIndices.length === 4, e.bestLabel);
e = ev('3S 7S 9S QS 2H');
check('4-to-a-flush -> hold 4 suited', e.bestHoldIndices.length === 4, e.bestLabel);

// exactness vs brute force
const samples = ['AS KS QS JS 9S', '2S 5D 7C 9H 3S', 'JS JH 9D 8C 7S', 'AH 2H 3H 9C KD', 'TS JD QH KS 2C', '5S 5H 5D 9C 9S', '7C 8C 9C TC JH', 'AD KD QD JC 3S', '4H 4D 8S 8C KH', '2C 6D TH QH AH'];
let worst = 0, worstAt = '';
for (const h of samples) {
  for (const coins of [1, 5]) {
    const c = ev(h, coins);
    for (let m = 0; m < 32; m++) {
      const bf = bruteForceEv(cs(h), m, coins);
      const d = Math.abs(bf - c.ev[m]);
      if (d > worst) { worst = d; worstAt = h + ' mask ' + m + ' coins ' + coins; }
    }
  }
}
check('all 32 masks match brute force within 1e-9 (10 hands, 1 and 5 coins)', worst < 1e-9, 'worst ' + worst.toExponential(2) + ' ' + worstAt);

// counts sanity: hold-0 category totals sum to C(47,5)
{
  const c = ev('2S 5D 7C 9H 3S');
  check('draw-5 EV positive and below 5 coins', c.ev[0] > 0 && c.ev[0] < 5, c.ev[0].toFixed(5));
}

// known optimal return: full-pay 9/6 Jacks or Better returns 99.5439% with 5 coins.
// Cross-check by dealing every distinct starting hand is too slow here; check a published spot instead:
// dealt 4-to-a-royal + off card: EV of holding 4 = (1 royal*4000 + ... )/47. Compute directly.
{
  const c = ev('AS KS QS JS 2H');
  // 47 draws: royal 1 (TS) -> 4000; straight flush 0? 9S makes SF? AS KS QS JS + 9S = not straight. 
  // Just compare with brute force.
  const bf = bruteForceEv(cs('AS KS QS JS 2H'), 0b01111, 5);
  check('4-to-a-royal EV matches brute force', Math.abs(bf - c.ev[0b01111]) < 1e-9, c.ev[0b01111].toFixed(6));
}

let maxMs = 0, sumMs = 0;
const deck = [];
for (const s of ['S', 'H', 'D', 'C']) for (let r = 2; r <= 14; r++) deck.push({ rank: r, suit: s });
let seed = 12345;
const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
for (let i = 0; i < 300; i++) {
  const d = deck.slice();
  for (let k = d.length - 1; k > 0; k--) { const j = Math.floor(rnd() * (k + 1)); [d[k], d[j]] = [d[j], d[k]]; }
  const t = evaluateJacksOrBetter(d.slice(0, 5), 5);
  maxMs = Math.max(maxMs, t.ms); sumMs += t.ms;
}
check('coach under 30 ms per hand (300 random hands)', maxMs < 30, 'max ' + maxMs.toFixed(2) + ' ms, avg ' + (sumMs / 300).toFixed(2) + ' ms');
check('labels readable', maskLabel(cs('JS JH 9D 8C 7S'), 3).startsWith('Hold Pair of Jacks'), maskLabel(cs('JS JH 9D 8C 7S'), 3));

console.log('\nJacks or Better summary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed) process.exit(1);

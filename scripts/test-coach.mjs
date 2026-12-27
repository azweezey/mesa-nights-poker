// Strategy Coach unit tests: node scripts/test-coach.mjs
// coach.ts imports './rules' (extensionless, for tsc/vite), so bundle it with esbuild first.
import { build } from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mnp-coach-'));
const out = path.join(tmp, 'coach.mjs');
await build({ entryPoints: [path.join(root, 'src/coach.ts')], bundle: true, format: 'esm', outfile: out, logLevel: 'error' });
const C = await import(pathToFileURL(out).href);
const R = await import(pathToFileURL(path.join(root, 'src/rules.ts')).href);
fs.rmSync(tmp, { recursive: true, force: true });
const { evaluateBet1, evaluateBet2, gradeDecision, emptyStats, recordDecision, accuracyPct, historyCsv, CSV_HEADER } = C;
const { parseCard, evaluateHand, newDeck } = R;

let passed = 0, failed = 0;
const check = (name, ok, detail = '') => { console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  (' + detail + ')' : '')); ok ? passed++ : failed++; };
const P = (s) => s.split(' ').map(parseCard);
const b1 = (s, known = [], unit = 1) => evaluateBet1(P(s), known.length ? P(known.join(' ')) : [], unit);
const b2 = (s, known = [], unit = 1) => { const c = P(s); return evaluateBet2(c.slice(0, 3), c[3], known.length ? P(known.join(' ')) : [], unit); };

// independent brute force (same rules, separate loop) to cross-check the enumeration
const key = (c) => c.rank + c.suit;
const profit = (five) => { const o = evaluateHand(five).odds; return o > 0 ? o : -1; };
function brute1(p3, known) {
  const used = new Set([...p3, ...known].map(key));
  const rem = newDeck().filter((c) => !used.has(key(c)));
  let s = 0, n = 0;
  for (const a of rem) for (const b of rem) { if (key(a) >= key(b)) continue; s += profit([...p3, a, b]); n++; }
  return [s / n, n];
}

// ---------- Bet 1 classic spots ----------
const bet1 = [
  ['Pair of 10s', 'TS TD 3C', 'hold'],
  ['Pair of Jacks', 'JH JD 2C', 'hold'],
  ['Pair of Aces', 'AS AH 5D', 'hold'],
  ['Three 7s', '7H 7D 7C', 'hold'],
  ['Pair of 9s', '9S 9D 3C', 'pull'],
  ['3-card Royal AH KH QH', 'AH KH QH', 'hold'],
  ['3-card Royal KS QS JS', 'KS QS JS', 'hold'],
  ['3-card Royal with gap AH KH JH', 'AH KH JH', 'hold'],
  ['3-card SF no gap 6H 7H 8H', '6H 7H 8H', 'hold'],
  ['3-card SF no gap 9H TH JH', '9H TH JH', 'hold'],
  ['3-card SF 1 gap 9H JH QH (2 high)', '9H JH QH', 'hold'],
  ['3-card SF 1 gap JS TS 8S', 'JS TS 8S', 'hold'],
  ['3-card SF 2 gaps QH TH 8H', 'QH TH 8H', 'hold'],
  ['3-card SF 2 gaps 2H 4H 6H (0 high)', '2H 4H 6H', 'pull'],
  ['3-card SF 1 gap 2H 3H 5H (0 high)', '2H 3H 5H', 'pull'],
  ['3-card SF wheel AH 2H 3H', 'AH 2H 3H', 'pull'],
  ['3-card Flush non-straight 2H 7H KH', '2H 7H KH', 'pull'],
  ['3-card straight unsuited TS JD QH', 'TS JD QH', 'pull'],
  ['Junk 2C 5D 9H', '2C 5D 9H', 'pull'],
  ['Junk 4C 8D KH', '4C 8D KH', 'pull'],
];
for (const [label, cards, want] of bet1) {
  const e = b1(cards);
  const [bv, bn] = brute1(P(cards), []);
  check('bet 1: ' + label + ' -> ' + want.toUpperCase(), e.optimal === want && e.boards === 1176 && Math.abs(e.holdEV - bv) < 1e-12 && bn === 1176,
    'EV ' + e.holdEV.toFixed(4) + ' ' + e.optimal + ' · ' + e.reason);
}
check('bet 1: enumerates 49*48/2 = 1,176 boards', b1('TS TD 3C').boards === 1176);
check('bet 1: pull EV is 0', b1('2C 5D 9H').pullEV === 0);
{
  const e = b1('2C 5D 9H', [], 25);
  check('bet 1: edge dollars = |holdEV| x unit', Math.abs(e.edgeDollars - Math.abs(e.holdEV) * 25) < 1e-9 && e.edgeUnits === Math.abs(e.holdEV), e.edgeDollars.toFixed(2));
}
check('bet 1: reason names the made pair', /Made paying hand \(Pair of 10s\)/.test(b1('TS TD 3C').reason), b1('TS TD 3C').reason);
check('bet 1: reason names the 3-card Royal Flush draw', /3-card Royal Flush draw/.test(b1('AH KH QH').reason), b1('AH KH QH').reason);
check('bet 1: reason names the straight-flush draw gaps', /Straight Flush draw \(2 gaps, 0 high cards\)/.test(b1('2H 4H 6H').reason), b1('2H 4H 6H').reason);
check('bet 1: junk reason says pulling saves EV', /pulling saves EV/.test(b1('2C 5D 9H').reason), b1('2C 5D 9H').reason);

// known cards (other hands face up in multi-hand mode) are removed from the deck
{
  const e = b1('TS TD 3C', ['2S', '4D', '6H', '8C', '9S', 'JC']);
  const [bv, bn] = brute1(P('TS TD 3C'), P('2S 4D 6H 8C 9S JC'));
  check('bet 1: 6 known cards from other hands leave C(43,2) = 903 boards, EV matches brute force', e.boards === 903 && bn === 903 && Math.abs(e.holdEV - bv) < 1e-12, 'boards ' + e.boards + ' EV ' + e.holdEV.toFixed(4));
}

// speed: bet 1 evaluation well under 2 ms after warm-up
{
  for (let i = 0; i < 20; i++) b1('AH KH QH');
  const t0 = performance.now();
  const N = 200;
  for (let i = 0; i < N; i++) b1('9H JH QH');
  const ms = (performance.now() - t0) / N;
  check('bet 1: exact evaluation is fast (< 2 ms each)', ms < 2, ms.toFixed(3) + ' ms');
}

// ---------- Bet 2 classic spots ----------
const bet2 = [
  ['Pair of 10s', 'TS TD 3C 7H', 'hold'],
  ['Pair of 9s', '9S 9D 3C 7H', 'pull'],
  ['Two Pair', 'JH JD 4H 4S', 'hold'],
  ['Four of a Kind', 'TC TH TD TS', 'hold'],
  ['4-card Flush 2H 5H 9H KH', '2H 5H 9H KH', 'hold'],
  ['4-card Flush to the royal AS KS QS JS', 'AS KS QS JS', 'hold'],
  ['4-card Outside Straight TC JD QH KS (4 high)', 'TC JD QH KS', 'hold'],
  ['4-card Inside Straight low 3C 4D 6H 7S', '3C 4D 6H 7S', 'pull'],
  ['4-card Inside Straight wheel AH 2D 3H 4S', 'AH 2D 3H 4S', 'pull'],
  ['Junk 2C 7D 9H JS', '2C 7D 9H JS', 'pull'],
  ['3 suited high AH KH QH 2C', 'AH KH QH 2C', 'pull'],
];
for (const [label, cards, want] of bet2) {
  const e = b2(cards);
  check('bet 2: ' + label + ' -> ' + want.toUpperCase(), e.optimal === want && e.boards === 48, 'EV ' + e.holdEV.toFixed(4) + ' ' + e.optimal + ' · ' + e.reason);
}
// Break-even spots: exact EV is 0, so holding and pulling are worth the same. The coach recommends pull (same EV, no risk)
// and quiz grading accepts either choice.
{
  const e = b2('5C 6D 7H 8S');
  check('bet 2: 4-card Outside Straight 5C 6D 7H 8S is exactly break-even (8 straight outs x 5 = 40 = 40 misses)', Math.abs(e.holdEV) < 1e-12 && e.tie && e.optimal === 'pull', 'EV ' + e.holdEV.toFixed(4));
  const f = b2('TC JD QH AS');
  check('bet 2: 4 high cards TC JD QH AS is exactly break-even (12 pair outs + 4 kings for the straight)', Math.abs(f.holdEV) < 1e-12 && f.tie && f.optimal === 'pull', 'EV ' + f.holdEV.toFixed(4) + ' · ' + f.reason);
  check('bet 2: inside straight with 4 high cards is described as an inside straight', /Inside Straight \(4 high cards\)/.test(f.reason), f.reason);
}
check('bet 2: reason names 4-card Flush draw', /4-card Flush draw — positive EV hold/.test(b2('2H 5H 9H KH').reason), b2('2H 5H 9H KH').reason);
check('bet 2: reason names Outside Straight draw', /Outside Straight draw/.test(b2('TC JD QH KS').reason), b2('TC JD QH KS').reason);
check('bet 2: reason names low Inside Straight and pull', /Inside Straight \(0 high cards\) — negative EV, pull bet 2/.test(b2('3C 4D 6H 7S').reason), b2('3C 4D 6H 7S').reason);
check('bet 2: made Two Pair reason', /Made paying hand \(Two Pair\)/.test(b2('JH JD 4H 4S').reason), b2('JH JD 4H 4S').reason);
{
  const c = P('2H 5H 9H KH');
  const e = evaluateBet2(c.slice(0, 3), c[3], P('3S 4D 8C'), 1);
  check('bet 2: 3 known cards from other hands leave 45 candidates', e.boards === 45, 'boards ' + e.boards);
}

// every 3-card and 4-card evaluation returns finite EV and a reason
{
  let ok = true, n = 0;
  const deck = newDeck();
  for (let i = 0; i < deck.length && n < 400; i += 1) {
    const p3 = [deck[i], deck[(i + 7) % 52], deck[(i + 19) % 52]];
    if (new Set(p3.map(key)).size !== 3) continue;
    const e = evaluateBet1(p3);
    if (!Number.isFinite(e.holdEV) || !e.reason) ok = false;
    const c1 = deck[(i + 31) % 52];
    if (p3.some((c) => key(c) === key(c1))) continue;
    const f = evaluateBet2(p3, c1);
    if (!Number.isFinite(f.holdEV) || !f.reason || f.boards !== 48) ok = false;
    n++;
  }
  check('coach: ' + n + ' sampled spots all return finite EV + reason', ok && n > 40);
}

// ---------- Quiz grading ----------
{
  const e = b1('TS TD 3C', [], 25);
  const g = gradeDecision(e, 'hold', { spot: 'center', cards: 'TS TD 3C', unit: 25 });
  check('quiz: holding a Pair of 10s on bet 1 is graded optimal', g.grade === 'optimal' && g.evLostDollars === 0 && g.bet === 1);
  const m = gradeDecision(e, 'pull', { spot: 'center', cards: 'TS TD 3C', unit: 25 });
  check('quiz: pulling a Pair of 10s on bet 1 is a mistake costing |EV| x $25', m.grade === 'mistake' && m.optimal === 'hold' && Math.abs(m.evLostDollars - e.holdEV * 25) < 1e-9, m.evLostDollars.toFixed(2));
  const j = b1('2C 5D 9H', [], 25);
  const jm = gradeDecision(j, 'hold', { spot: 'left', cards: '2C 5D 9H', unit: 25 });
  check('quiz: holding junk on bet 1 is a mistake, optimal was pull', jm.grade === 'mistake' && jm.optimal === 'pull' && jm.evLostDollars > 0, jm.evLostDollars.toFixed(2));
  const tie = b2('5C 6D 7H 8S', [], 25);
  const th = gradeDecision(tie, 'hold', { spot: 'right', cards: '5C 6D 7H 8S', unit: 25 });
  const tp = gradeDecision(tie, 'pull', { spot: 'right', cards: '5C 6D 7H 8S', unit: 25 });
  check('quiz: on a break-even spot both hold and pull grade optimal', th.grade === 'optimal' && tp.grade === 'optimal' && th.tie);
}
{
  const s = emptyStats();
  const unit = 25;
  const seq = [
    [b1('TS TD 3C', [], unit), 'hold', 'TS TD 3C'],   // optimal
    [b1('2C 5D 9H', [], unit), 'hold', '2C 5D 9H'],   // mistake
    [b1('AH KH QH', [], unit), 'hold', 'AH KH QH'],   // optimal
    [b2('3C 4D 6H 7S', [], unit), 'hold', '3C 4D 6H 7S'], // mistake
    [b2('2H 5H 9H KH', [], unit), 'hold', '2H 5H 9H KH'], // optimal
  ];
  for (const [e, ch, cards] of seq) recordDecision(s, gradeDecision(e, ch, { spot: 'center', cards, unit, t: '2026-12-26T20:00:00.000Z' }));
  const lost = seq.filter(([e, ch]) => ch !== e.optimal && !e.tie).reduce((n, [e]) => n + Math.abs(e.holdEV) * unit, 0);
  check('stats: 5 graded, 3 optimal, 2 mistakes', s.graded === 5 && s.optimal === 3 && s.mistakes === 2, JSON.stringify({ g: s.graded, o: s.optimal, m: s.mistakes }));
  check('stats: accuracy 60%', Math.abs(accuracyPct(s) - 60) < 1e-9, String(accuracyPct(s)));
  check('stats: streak resets on a mistake and counts the last optimal', s.streak === 1 && s.bestStreak === 1, 'streak ' + s.streak + ' best ' + s.bestStreak);
  check('stats: EV lost to mistakes adds up in dollars', Math.abs(s.evLostDollars - lost) < 1e-9 && lost > 0, s.evLostDollars.toFixed(2));
  check('stats: accuracy is null before any decision', accuracyPct(emptyStats()) === null);

  const csv = historyCsv(s.log);
  const lines = csv.trim().split('\n');
  check('csv: header row', lines[0] === CSV_HEADER.join(',') && lines[0] === 'timestamp,hand spot,bet,cards,player choice,optimal choice,ev delta ($),grade,reason', lines[0]);
  check('csv: one row per graded decision', lines.length === 6, 'lines ' + lines.length);
  check('csv: bet column says bet 1 / bet 2', /,bet 1,/.test(lines[1]) && /,bet 2,/.test(lines[4]), lines[4]);
  check('csv: reasons containing commas are quoted', lines.slice(1).every((l) => { const q = (l.match(/"/g) || []).length; return q % 2 === 0; }) && (lines.some((l) => l.includes(',"')) || s.log.every((r) => !r.reason.includes(','))), lines[2]);
  check('csv: mistake rows carry grade + EV lost', lines.filter((l) => /,mistake,/.test(l)).length === 2 && lines.filter((l) => /,optimal,/.test(l)).length === 3);
}

// user-facing coach strings stay trademark clean
{
  const src = fs.readFileSync(path.join(root, 'src/coach.ts'), 'utf8');
  check('coach: no trademarked game names in coach strings', !/let it ride|3 card bonus|pair plus|6 card bonus/i.test(src));
}

console.log('\nCoach summary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed) process.exit(1);

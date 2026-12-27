// Hand gesture unit tests: node scripts/test-gestures.mjs
// handGestures.ts is bundled with esbuild first (same approach as test-coach.mjs).
import { build } from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mnp-gestures-'));
const out = path.join(tmp, 'handGestures.mjs');
await build({ entryPoints: [path.join(root, 'src/handGestures.ts')], bundle: true, format: 'esm', outfile: out, logLevel: 'error' });
const G = await import(pathToFileURL(out).href);
fs.rmSync(tmp, { recursive: true, force: true });
const { recognizePose, analyzePose, synthPose, GestureTracker, JOINT_NAMES, DWELL_MS, COOLDOWN_MS, gestureAllowed } = G;

let passed = 0, failed = 0;
const check = (name, ok, detail = '') => { console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  (' + detail + ')' : '')); ok ? passed++ : failed++; };

// hold a pose on one hand from t0 to t1 (inclusive) in 16 ms steps; returns fired gestures
function hold(tr, side, joints, t0, t1, phase, step = 16) {
  const fired = [];
  for (let t = t0; t <= t1 + 1e-6; t += step) { const e = tr.update(side, typeof joints === 'string' ? synthPose(joints, side) : joints, t, phase); if (e) fired.push(e.gesture + '@' + Math.round(t)); }
  return fired;
}

// ---------- joint set ----------
check('25 joint names', JOINT_NAMES.length === 25 && new Set(JOINT_NAMES).size === 25);
for (const side of ['left', 'right']) {
  const j = synthPose('open', side);
  check(side + ': synthetic pose has all 25 joints', JOINT_NAMES.every((n) => j[n] && Number.isFinite(j[n].x)));
}

// ---------- pose recognition ----------
for (const side of ['left', 'right']) {
  check(side + ': thumbs up recognized', recognizePose(synthPose('thumbsUp', side), side) === 'thumbsUp');
  check(side + ': thumbs down recognized', recognizePose(synthPose('thumbsDown', side), side) === 'thumbsDown');
  check(side + ': OK / pinch-circle recognized', recognizePose(synthPose('ok', side), side) === 'ok');
  check(side + ': plain pinch (other fingers half curled) is a pinch, not OK', recognizePose(synthPose('pinch', side), side) === 'pinch');
  check(side + ': neutral open hand -> no gesture', recognizePose(synthPose('open', side), side) === null);
  check(side + ': relaxed hand -> no gesture', recognizePose(synthPose('relaxed', side), side) === null);
  check(side + ': fist with thumb tucked -> no gesture', recognizePose(synthPose('fist', side), side) === null);
  check(side + ': pointing hand -> no gesture', recognizePose(synthPose('point', side), side) === null);
  check(side + ': open palm facing down -> no gesture', recognizePose(synthPose('palmUp', side, { rotZ: Math.PI }), side) === null);
  // rotated thumbs-up stays thumbs-up only while the thumb still points up; tilted 90° sideways it is neither
  check(side + ': sideways fist-thumb (rotated 90°) -> no thumbs gesture', recognizePose(synthPose('thumbsUp', side, { rotZ: Math.PI / 2 }), side) === null);
  check(side + ': upside-down thumbs up reads as thumbs down', recognizePose(synthPose('thumbsUp', side, { rotZ: Math.PI }), side) === 'thumbsDown');
}
check('left: palm up recognized on the left hand', recognizePose(synthPose('palmUp', 'left'), 'left') === 'palmUp');
check('right: palm up on the right hand is ignored (left-hand menu only)', recognizePose(synthPose('palmUp', 'right'), 'right') === null);
check('missing joints -> no gesture', recognizePose(null, 'left') === null && recognizePose({}, 'right') === null);
{
  const j = synthPose('thumbsUp', 'right'); delete j['index-finger-tip'];
  check('incomplete joint set -> no gesture', recognizePose(j, 'right') === null);
  const bad = synthPose('ok', 'right'); bad['thumb-tip'] = { x: NaN, y: 0, z: 0 };
  check('NaN joint -> no gesture', recognizePose(bad, 'right') === null);
}
check('deterministic: same input, same output', JSON.stringify(analyzePose(synthPose('ok', 'left'), 'left')) === JSON.stringify(analyzePose(synthPose('ok', 'left'), 'left')));

// ---------- phase gating ----------
check('thumbs up only in decision phases', gestureAllowed('thumbsUp', 'decision1') && gestureAllowed('thumbsUp', 'decision2') && !gestureAllowed('thumbsUp', 'betting') && !gestureAllowed('thumbsUp', 'showdown'));
check('thumbs down only in decision phases', gestureAllowed('thumbsDown', 'decision1') && !gestureAllowed('thumbsDown', 'betting') && !gestureAllowed('thumbsDown', 'showdown'));
check('OK only in betting phase', gestureAllowed('ok', 'betting') && !gestureAllowed('ok', 'decision1') && !gestureAllowed('ok', 'showdown'));
check('palm up in every phase', ['betting', 'decision1', 'decision2', 'showdown'].every((p) => gestureAllowed('palmUp', p)));

// ---------- dwell debounce ----------
check('dwell is 350-450 ms for every gesture', Object.values(DWELL_MS).every((d) => d >= 350 && d <= 450), JSON.stringify(DWELL_MS));
check('cooldown is ~900 ms', COOLDOWN_MS >= 800 && COOLDOWN_MS <= 1000, String(COOLDOWN_MS));
{
  const tr = new GestureTracker();
  const f = hold(tr, 'right', 'thumbsUp', 0, 380, 'decision1');
  check('thumbs up held 380 ms -> not fired yet', f.length === 0, f.join(','));
  const f2 = hold(tr, 'right', 'thumbsUp', 396, 420, 'decision1');
  check('thumbs up held past dwell -> fires once', f2.length === 1 && f2[0].startsWith('thumbsUp'), f2.join(','));
}
{
  const tr = new GestureTracker();
  // brief flashes of thumbs up (200 ms) separated by open hand never fire
  let fired = 0;
  for (let k = 0; k < 6; k++) { fired += hold(tr, 'right', 'thumbsUp', k * 600, k * 600 + 200, 'decision1').length; fired += hold(tr, 'right', 'open', k * 600 + 216, k * 600 + 584, 'decision1').length; }
  check('short thumbs-up flashes (200 ms) never fire', fired === 0, String(fired));
}
{
  const tr = new GestureTracker();
  hold(tr, 'right', 'thumbsUp', 0, 300, 'decision1');
  hold(tr, 'right', 'open', 316, 330, 'decision1'); // break
  const f = hold(tr, 'right', 'thumbsUp', 346, 346 + 380, 'decision1');
  check('dwell restarts after the pose breaks', f.length === 0, f.join(','));
  const f2 = hold(tr, 'right', 'thumbsUp', 346 + 396, 346 + 430, 'decision1');
  check('...and fires after a full dwell', f2.length === 1, f2.join(','));
}
{
  const tr = new GestureTracker();
  const f = hold(tr, 'left', 'palmUp', 0, 390, 'betting');
  const f2 = hold(tr, 'left', 'palmUp', 406, 420, 'betting');
  check('left palm up: 390 ms no, 420 ms fires', f.length === 0 && f2.length === 1 && f2[0].startsWith('palmUp'), f.concat(f2).join(','));
}
{
  const tr = new GestureTracker();
  const f = hold(tr, 'right', 'ok', 0, 390, 'betting');
  const f2 = hold(tr, 'right', 'ok', 406, 420, 'betting');
  check('OK: 390 ms no, 420 ms fires DEAL gesture', f.length === 0 && f2.length === 1 && f2[0].startsWith('ok'), f.concat(f2).join(','));
}

// ---------- hold / release ----------
{
  const tr = new GestureTracker();
  const f = hold(tr, 'right', 'thumbsDown', 0, 5000, 'decision2');
  check('holding thumbs down for 5 s fires exactly once', f.length === 1, f.join(','));
  hold(tr, 'right', 'open', 5016, 5300, 'decision2');
  const f2 = hold(tr, 'right', 'thumbsDown', 5316, 5800, 'decision2');
  check('release + hold again fires again', f2.length === 1, f2.join(','));
}

// ---------- cooldown ----------
{
  const tr = new GestureTracker();
  const a = hold(tr, 'right', 'thumbsUp', 0, 450, 'decision1');
  hold(tr, 'right', 'open', 466, 500, 'decision1');
  // left hand thumbs down right after: within the 900 ms global cooldown
  const b = hold(tr, 'left', 'thumbsDown', 516, 1100, 'decision1');
  check('first gesture fires', a.length === 1, a.join(','));
  check('other hand within 900 ms cooldown does not fire', b.length === 0, b.join(','));
  const c = hold(tr, 'left', 'thumbsDown', 1116, 1500, 'decision1');
  check('after cooldown, a still-held pose can fire', c.length === 1, c.join(','));
}

// ---------- wrong phase ----------
{
  const tr = new GestureTracker();
  const f = hold(tr, 'right', 'thumbsUp', 0, 1500, 'betting');
  check('thumbs up during betting -> never fires', f.length === 0);
  const f2 = hold(tr, 'right', 'thumbsUp', 1516, 3000, 'showdown');
  check('thumbs up during showdown -> never fires', f2.length === 0);
}
{
  const tr = new GestureTracker();
  const f = hold(tr, 'left', 'thumbsDown', 0, 1500, 'betting');
  check('thumbs down during betting -> never fires', f.length === 0);
}
{
  const tr = new GestureTracker();
  const f = hold(tr, 'right', 'ok', 0, 1500, 'decision1');
  const f2 = hold(tr, 'right', 'ok', 1516, 2500, 'showdown');
  check('OK during decision / showdown -> never fires', f.length === 0 && f2.length === 0);
}
{
  const tr = new GestureTracker();
  // held through a phase change: dwell counts only while the phase allows it
  hold(tr, 'right', 'thumbsUp', 0, 1000, 'betting');
  const f = hold(tr, 'right', 'thumbsUp', 1016, 1300, 'decision1');
  check('phase turns to decision while holding: needs a fresh dwell', f.length === 0, f.join(','));
  const f2 = hold(tr, 'right', 'thumbsUp', 1316, 1450, 'decision1');
  check('...then fires after the dwell', f2.length === 1, f2.join(','));
}
{
  const tr = new GestureTracker();
  const f = ['betting', 'decision1', 'decision2', 'showdown'].flatMap((p, i) => { const t = new GestureTracker(); return hold(t, 'left', 'palmUp', 0, 450, p); });
  check('left palm up fires in every phase', f.length === 4, f.join(','));
  void tr;
}

// ---------- false positives ----------
for (const p of ['open', 'relaxed', 'fist', 'point', 'pinch']) {
  const tr = new GestureTracker();
  const f = ['betting', 'decision1'].flatMap((ph) => hold(tr, 'right', p, 0, 2000, ph).concat(hold(tr, 'left', p, 0, 2000, ph)));
  check(p + ' held 2 s on both hands -> no gesture', f.length === 0, f.join(','));
}
{
  const tr = new GestureTracker();
  const f = hold(tr, 'right', 'palmUp', 0, 2000, 'betting');
  check('right palm up held 2 s -> no menu toggle', f.length === 0);
}

// ---------- pinch-ray select latch ----------
{
  const tr = new GestureTracker();
  tr.update('right', synthPose('ok', 'right'), 0, 'betting');
  tr.notePinchSelect('right'); // the pinch clicked a button / pad
  const f = hold(tr, 'right', 'ok', 16, 1200, 'betting');
  check('OK-shaped pinch that clicked a button never turns into DEAL', f.length === 0, f.join(','));
  hold(tr, 'right', 'open', 1216, 1300, 'betting');
  const f2 = hold(tr, 'right', 'ok', 1316, 1800, 'betting');
  check('after release, a fresh OK fires', f2.length === 1, f2.join(','));
}

// ---------- disabled ----------
{
  const tr = new GestureTracker();
  tr.enabled = false;
  const f = hold(tr, 'right', 'thumbsUp', 0, 1500, 'decision1').concat(hold(tr, 'left', 'palmUp', 0, 1500, 'decision1'));
  check('gestures OFF -> nothing fires', f.length === 0);
  tr.enabled = true;
  hold(tr, 'right', 'open', 1516, 1600, 'decision1');
  const f2 = hold(tr, 'right', 'thumbsUp', 1616, 2100, 'decision1');
  check('gestures back ON -> fires', f2.length === 1, f2.join(','));
}

// ---------- tracking loss ----------
{
  const tr = new GestureTracker();
  hold(tr, 'right', 'thumbsUp', 0, 450, 'decision1');
  for (let t = 466; t < 1200; t += 16) tr.update('right', null, t, 'decision1');
  const f = hold(tr, 'right', 'thumbsUp', 1200, 1650, 'decision1');
  check('hand lost then back in thumbs up counts as a new hold', f.length === 1, f.join(','));
}

// ---------- trademark-clean source ----------
{
  const src = fs.readFileSync(path.join(root, 'src/handGestures.ts'), 'utf8');
  check('no trademarked game names in handGestures.ts', !/let it ride|pair plus|3 card bonus/i.test(src));
}

console.log('\nGestures summary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed) process.exit(1);

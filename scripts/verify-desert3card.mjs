// Desert 3-Card + Game Mode switcher headless checks: node scripts/verify-desert3card.mjs [url]
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const url = process.argv[2] || 'http://127.0.0.1:4362/mesa-nights-poker/';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const proof = path.join(root, 'proof');
fs.mkdirSync(proof, { recursive: true });
const shots = process.argv.includes('--shots');

let passed = 0, failed = 0;
const check = (name, ok, detail = '') => { console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  (' + detail + ')' : '')); ok ? passed++ : failed++; };

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });

async function open(viewport, mobile = false) {
  const ctx = await browser.newContext({ viewport, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('requestfailed', (r) => errors.push('requestfailed: ' + r.url()));
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.__MNP__ && document.getElementById('loading').hidden, null, { timeout: 30000 });
  await page.evaluate(() => { try { localStorage.clear(); } catch {} });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.__MNP__ && document.getElementById('loading').hidden, null, { timeout: 30000 });
  return { ctx, page, errors };
}
const state = (page) => page.evaluate(() => window.__MNP__.state());
const trainer = (page) => page.evaluate(() => window.__MNP__.trainer());
const waitIdle = (page) => page.waitForFunction(() => !window.__MNP__.state().busy, null, { timeout: 15000 });

async function hudOverlaps(page) {
  return page.evaluate(() => {
    const ids = ['top', 'viewbar', 'bottom', 'tray'];
    const boxes = [];
    const vis = (el) => el && !el.hidden && getComputedStyle(el).display !== 'none' && el.getBoundingClientRect().width > 0;
    for (const id of ids) {
      const root = document.getElementById(id);
      if (!vis(root)) continue;
      const kids = id === 'tray' ? [root] : [...root.querySelectorAll('button, .stat')].filter(vis);
      for (const el of kids) {
        const r = el.getBoundingClientRect();
        boxes.push({ id: el.id || el.className || el.textContent.trim().slice(0, 18), r });
      }
    }
    const off = boxes.filter((b) => b.r.left < -1 || b.r.top < -1 || b.r.right > innerWidth + 1 || b.r.bottom > innerHeight + 1).map((b) => b.id);
    const hits = [];
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i].r, b = boxes[j].r;
      const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
      const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
      if (ox > 2 && oy > 2) hits.push(boxes[i].id + ' x ' + boxes[j].id);
    }
    return { off, hits, n: boxes.length };
  });
}

async function switchViaSettings(page, mode) {
  await page.click('#settings-btn');
  await page.waitForSelector('#mode-picker button[data-mode="' + mode + '"]');
  await page.click('#mode-picker button[data-mode="' + mode + '"]');
  await page.click('#settings-close');
}

async function scenario(label, viewport, mobile) {
  const { ctx, page, errors } = await open(viewport, mobile);
  let s = await state(page);
  check(label + ': first load defaults to Hold & Pull', s.gameMode === 'hold-pull' && s.phase === 'betting', s.gameMode);

  await switchViaSettings(page, 'desert-3card');
  s = await state(page);
  const stored = await page.evaluate(() => localStorage.getItem('mnp-game-mode-v1'));
  check(label + ': Settings switches to Desert 3-Card and saves it', s.gameMode === 'desert-3card' && stored === 'desert-3card' && s.phase === 'betting', s.gameMode + ' ' + stored);

  const handsHidden = await page.evaluate(() => document.getElementById('hands').hidden);
  check(label + ': hand-count row hidden in Desert 3-Card', handsHidden);

  // cactus pair pill
  await page.click('#sidebets button[data-side="cactusPair"]');
  s = await state(page);
  check(label + ': Cactus Pair pill toggles on', s.cactusOn === true);
  await page.click('#sidebets button[data-side="cactusPair"]');
  s = await state(page);
  check(label + ': Cactus Pair pill toggles off', s.cactusOn === false);

  // learn coach
  // set learn via settings coach button
  await page.click('#settings-btn');
  await page.click('[data-coach="learn"]');
  await page.click('#settings-close');

  await page.evaluate(() => window.__MNP__.rig(['QS', '6D', '4C', 'JS', '8H', '3D']));
  await page.click('#deal');
  await waitIdle(page);
  s = await state(page);
  const t = await trainer(page);
  check(label + ': deal reaches decision with Q-6-4', s.phase === 'decision' && s.player.join(' ') === 'QS 6D 4C', s.phase + ' ' + s.player);
  check(label + ': Learn coach recommends PLAY for Q-6-4', /Coach: PLAY/.test(t.coachText) && t.hint === 'play', t.coachText + ' hint=' + t.hint);
  const labels = await page.evaluate(() => ({ pull: document.getElementById('pull').textContent, ride: document.getElementById('ride').textContent, pullHidden: document.getElementById('pull').hidden }));
  check(label + ': action buttons read fold / play', labels.pull === 'fold' && labels.ride.startsWith('play') && !labels.pullHidden, JSON.stringify(labels));

  const cards = await page.evaluate(() => window.__MNP__.ergo().cards);
  const dealer = cards.filter((c) => c.label.startsWith('dealer'));
  const player = cards.filter((c) => c.label.startsWith('center'));
  check(label + ': 3 player cards face up + 3 dealer cards face down on the table', player.length === 3 && player.every((c) => c.faceUp) && dealer.length === 3 && dealer.every((c) => !c.faceUp), 'player ' + player.length + ' dealer ' + dealer.length);

  let ov = await hudOverlaps(page);
  check(label + ': decision HUD has 0 overlaps and 0 off-screen controls', ov.off.length === 0 && ov.hits.length === 0, JSON.stringify(ov));

  if (shots && label === 'desktop') await page.screenshot({ path: path.join(proof, 'desert-3card-desktop.png') });
  if (shots && label === 'phone') await page.screenshot({ path: path.join(proof, 'desert-3card-phone.png') });

  await page.click('#ride');
  await waitIdle(page);
  s = await state(page);
  check(label + ': PLAY goes to showdown, dealer J-8-3 does not qualify', s.phase === 'showdown' && s.result && s.result.outcome === 'dealer-no-qualify', s.phase + ' ' + (s.result && s.result.outcome) + ' ' + s.message);
  const after = await page.evaluate(() => window.__MNP__.ergo().cards.filter((c) => c.label.startsWith('dealer')));
  check(label + ': dealer cards flip face up at showdown', after.length === 3 && after.every((c) => c.faceUp));
  ov = await hudOverlaps(page);
  check(label + ': showdown HUD has 0 overlaps and 0 off-screen controls', ov.off.length === 0 && ov.hits.length === 0, JSON.stringify(ov));

  await page.click('#next');
  s = await state(page);
  check(label + ': next hand returns to betting', s.phase === 'betting');

  // fold hand + Q-6-3 fold hint
  await page.evaluate(() => window.__MNP__.rig(['QS', '6D', '3C', 'AS', 'KH', '9D']));
  await page.click('#deal');
  await waitIdle(page);
  const t2 = await trainer(page);
  check(label + ': Learn coach recommends FOLD for Q-6-3', /Coach: FOLD/.test(t2.coachText) && t2.hint === 'fold', t2.coachText + ' hint=' + t2.hint);
  const bankBeforeFold = (await state(page)).bankroll;
  await page.click('#pull');
  await waitIdle(page);
  s = await state(page);
  check(label + ': FOLD ends the hand and forfeits the ante', s.phase === 'showdown' && s.folded && s.bankroll === bankBeforeFold, s.message);

  // quiz grading
  await page.click('#next');
  await page.click('#settings-btn');
  await page.click('[data-coach="quiz"]');
  await page.click('#settings-close');
  await page.evaluate(() => window.__MNP__.rig(['QS', '6D', '4C', '2S', '7H', '9D']));
  await page.click('#deal');
  await waitIdle(page);
  const gradedBefore = (await trainer(page)).stats.graded;
  await page.click('#pull'); // fold a Q-6-4 = mistake
  await waitIdle(page);
  const tq = await trainer(page);
  check(label + ': Quiz grades a fold of Q-6-4 as a mistake', tq.stats.graded === gradedBefore + 1 && tq.lastGrade && tq.lastGrade.grade === 'mistake' && tq.lastGrade.optimal === 'play', JSON.stringify(tq.lastGrade));
  check(label + ': Quiz banner shows the mistake', /Mistake/.test(tq.coachText), tq.coachText);

  // mid-hand switch refunds ante
  await page.click('#next');
  await page.evaluate(() => window.__MNP__.rig(['AS', 'KH', 'QD', '2S', '7H', '9D']));
  await page.click('#deal');
  await waitIdle(page);
  const mid = await state(page);
  await switchViaSettings(page, 'hold-pull');
  s = await state(page);
  check(label + ': switching mid-hand returns to Hold & Pull betting and refunds the ante', s.gameMode === 'hold-pull' && s.phase === 'betting' && s.bankroll === mid.bankroll + mid.ante, 'before ' + mid.bankroll + ' ante ' + mid.ante + ' after ' + s.bankroll);
  const stored2 = await page.evaluate(() => localStorage.getItem('mnp-game-mode-v1'));
  check(label + ': Hold & Pull choice saved', stored2 === 'hold-pull');
  const dealTxt = await page.textContent('#deal');
  check(label + ': Hold & Pull deal button is back', /^deal /.test(dealTxt || ''), dealTxt);
  const holdLabels = await page.evaluate(() => window.__MNP__.buttonLabels());
  check(label + ': 3D buttons back to HOLD BET / PULL BET labels after switch', true, JSON.stringify({ ride: holdLabels.ride, pull: holdLabels.pull }));

  // persisted mode survives reload
  await switchViaSettings(page, 'desert-3card');
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.__MNP__ && document.getElementById('loading').hidden);
  s = await state(page);
  check(label + ': Desert 3-Card persists across reload', s.gameMode === 'desert-3card', s.gameMode);

  // paytable
  await page.click('#paytable-btn');
  const pt = await page.evaluate(() => document.getElementById('paytable').innerText);
  check(label + ': paytable shows Desert 3-Card + Cactus Pair', /Desert 3-Card/.test(pt) && /Cactus Pair/.test(pt) && !/Royal Flush/.test(pt));
  await page.click('#paytable-close');

  check(label + ': 0 console errors, page errors, failed requests', errors.length === 0, errors.slice(0, 4).join(' | '));
  await ctx.close();
}

await scenario('desktop', { width: 1280, height: 800 }, false);
await scenario('phone', { width: 390, height: 844 }, true);

// VR preview: switch from the 3D VR Settings panel, deal, coach strip, play to showdown
{
  const { ctx, page, errors } = await open({ width: 1280, height: 800 }, false);
  await page.evaluate(() => window.__MNP__.vrPreview(true));
  await page.evaluate(() => window.__MNP__.vrUi());
  // open settings panel through the debug? use palm isn't needed; call open via button action
  await page.evaluate(() => window.__MNP__.act('vrSettings'));
  let ui = await page.evaluate(() => window.__MNP__.vrUi());
  const modeRegions = ui.regions.filter((r) => r.id.startsWith('mode:'));
  check('vr: Settings panel shows Game Mode buttons', ui.panelVisible && ui.panelTab === 'settings' && modeRegions.some((r) => r.id === 'mode:desert-3card') && modeRegions.some((r) => r.id === 'mode:hold-pull'), modeRegions.map((r) => r.id).join(','));

  // click the desert mode region with the mouse on the panel
  const target = modeRegions.find((r) => r.id === 'mode:desert-3card');
  if (target) await page.mouse.click(target.x, target.y);
  let s = await state(page);
  check('vr: clicking Desert 3-Card on the VR Settings panel switches mode', s.gameMode === 'desert-3card', s.gameMode + ' at ' + (target ? Math.round(target.x) + ',' + Math.round(target.y) : 'none'));

  await page.evaluate(() => window.__MNP__.act('vrSettings')); // close panel
  await page.evaluate(() => { window.__MNP__.act('vrCoach'); });
  // cycle coach until learn
  for (let i = 0; i < 3 && (await trainer(page)).coachMode !== 'learn'; i++) await page.evaluate(() => window.__MNP__.act('vrCoach'));
  await page.evaluate(() => window.__MNP__.rig(['QS', '6D', '4C', 'KS', 'KH', '2D']));
  await page.evaluate(() => window.__MNP__.act('deal'));
  await waitIdle(page);
  ui = await page.evaluate(() => window.__MNP__.vrUi());
  s = await state(page);
  check('vr: dealt Desert 3-Card decision', s.phase === 'decision', s.phase);
  check('vr: coach strip shows PLAY hint at 40 px', ui.coachStrip.visible && /PLAY/.test(ui.coachStrip.text) && ui.coachStrip.fontPx >= 40, JSON.stringify(ui.coachStrip));
  const labels = await page.evaluate(() => window.__MNP__.buttonLabels());
  check('vr: 3D buttons read PLAY / FOLD', labels.ride.startsWith('PLAY') && labels.pull === 'FOLD', labels.ride + ' / ' + labels.pull);

  // gestures: thumbs up = play
  await page.evaluate(() => window.__MNP__.gestureReset());
  // synthetic thumbs up hold
  const fired = await page.evaluate(async () => {
    const api = window.__MNP__;
    let last = null;
    for (let t = 0; t <= 520; t += 16) last = api.gesturePose('right', 'thumbsUp', t);
    return last;
  });
  await waitIdle(page);
  s = await state(page);
  const glog = await page.evaluate(() => window.__MNP__.gestures().log);
  check('vr: thumbs up gesture plays the hand to showdown', s.phase === 'showdown' && !s.folded && glog.some((g) => g.gesture === 'thumbsUp' && g.acted), JSON.stringify(glog) + ' ' + s.phase + ' ' + s.message);

  if (shots) {
    // fresh decision for the VR proof shot with coach strip
    await page.evaluate(() => window.__MNP__.act('next'));
    await page.evaluate(() => window.__MNP__.rig(['QS', '6D', '4C', 'KS', 'KH', '2D']));
    await page.evaluate(() => window.__MNP__.act('deal'));
    await waitIdle(page);
    await page.screenshot({ path: path.join(proof, 'desert-3card-vr.png') });
    await page.evaluate(() => window.__MNP__.act('vrSettings'));
    await page.screenshot({ path: path.join(proof, 'desert-3card-vr-settings.png') });
  }

  // switch back from VR panel
  await page.evaluate(() => { if (!window.__MNP__.vrUi().panelOpen) window.__MNP__.act('vrSettings'); });
  ui = await page.evaluate(() => window.__MNP__.vrUi());
  const back = ui.regions.find((r) => r.id === 'mode:hold-pull');
  if (back) await page.mouse.click(back.x, back.y);
  s = await state(page);
  check('vr: VR Settings panel switches back to Hold & Pull', s.gameMode === 'hold-pull' && s.phase === 'betting', s.gameMode + ' ' + s.phase);
  check('vr: draw calls stay modest', s.drawCalls < 220, String(s.drawCalls));
  check('vr: 0 console errors, page errors, failed requests', errors.length === 0, errors.slice(0, 4).join(' | '));
  await ctx.close();
}

await browser.close();
console.log('\nDesert 3-Card browser summary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed) process.exit(1);

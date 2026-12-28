// Desert Hold'em headless checks: node scripts/verify-desertholdem.mjs [url] [--shots]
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
const visible = (page, sel) => page.evaluate((s) => { const el = document.querySelector(s); return Boolean(el && !el.hidden && getComputedStyle(el).display !== 'none'); }, sel);
const text = (page, sel) => page.evaluate((s) => (document.querySelector(s)?.textContent ?? '').trim(), sel);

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
    // tray must not cover the action buttons
    const tray = document.getElementById('tray');
    return { off, hits, n: boxes.length, trayVisible: vis(tray) };
  });
}

async function switchViaSettings(page, mode) {
  await page.click('#settings-btn');
  await page.waitForSelector('#mode-picker button[data-mode="' + mode + '"]');
  await page.click('#mode-picker button[data-mode="' + mode + '"]');
  await page.click('#settings-close');
}

async function setCoach(page, mode) {
  await page.evaluate((m) => { try { localStorage.setItem('mnp-coach-mode-v1', m); } catch {} }, mode);
}

async function scenario(label, viewport, mobile) {
  const { ctx, page, errors } = await open(viewport, mobile);
  let s = await state(page);
  check(label + ': first load defaults to Hold & Pull', s.gameMode === 'hold-pull' && s.phase === 'betting', s.gameMode);

  await page.click('#settings-btn');
  const modes = await page.$$eval('#mode-picker button', (bs) => bs.map((b) => b.dataset.mode + ':' + b.textContent.trim()));
  check(label + ': Settings Game Mode lists Hold & Pull, Desert 3-Card, Desert Hold\'em', modes.some((m) => m.startsWith('hold-pull')) && modes.some((m) => m.startsWith('desert-3card')) && modes.some((m) => m === "desert-holdem:Desert Hold'em"), modes.join(', '));
  await page.click('#mode-picker button[data-mode="desert-holdem"]');
  await page.click('#settings-close');
  s = await state(page);
  const stored = await page.evaluate(() => localStorage.getItem('mnp-game-mode-v1'));
  check(label + ': switching from Settings enters Desert Hold\'em', s.gameMode === 'desert-holdem' && s.phase === 'betting' && stored === 'desert-holdem', s.gameMode + ' ' + s.phase);

  // paytable
  const ptBtn = await page.$('#paytable-btn');
  if (ptBtn && await ptBtn.isVisible()) {
    await ptBtn.click();
    const pt = await page.evaluate(() => { const e = document.getElementById('paytable-dh'); return e && !e.hidden ? e.textContent : ''; });
    check(label + ': paytable shows Desert Hold\'em, Blind and Mesa Trips tables', /Desert Hold'em/.test(pt) && /Blind paytable/.test(pt) && /Mesa Trips/.test(pt) && /500 : 1/.test(pt), pt.slice(0, 60));
    await page.click('#paytable-close');
  } else {
    check(label + ': paytable button present', false, 'no #paytable-btn');
  }

  // Mesa Trips pill on
  await page.click('#sidebets button[data-side="mesaTrips"]');
  s = await state(page);
  check(label + ': Mesa Trips side bet toggles on', s.tripsOn === true, String(s.tripsOn));

  // Learn coach
  await page.click('#settings-btn');
  const learnBtn = await page.$('[data-coach="learn"], #coach-learn, button[data-coachmode="learn"]');
  await page.click('#settings-close');
  await page.evaluate(() => window.__MNP__.setCoach ? window.__MNP__.setCoach('learn') : null);
  let tr = await trainer(page);
  if (tr.coachMode !== 'learn') {
    // cycle VR coach button works on desktop too? use settings coach controls
    await page.click('#settings-btn');
    const ids = await page.$$eval('button', (bs) => bs.filter((b) => /learn/i.test(b.textContent)).map((b) => b.id || b.className));
    const lb = page.locator('button', { hasText: /^learn$/i }).first();
    if (await lb.count()) await lb.click();
    await page.click('#settings-close');
    tr = await trainer(page);
    void ids;
  }
  check(label + ': Learn coach enabled', tr.coachMode === 'learn' && tr.coachOn, JSON.stringify({ m: tr.coachMode, on: tr.coachOn }));

  // rig: A♠ K♠ player, dealer 7♦ 2♣, board Q♠ J♠ T♠ 4♥ 3♦  -> royal flush
  await page.evaluate(() => window.__MNP__.rig(['AS', 'KS', '7D', '2C', 'QS', 'JS', 'TS', '4H', '3D']));
  const bank0 = (await state(page)).bankroll;
  await page.click('#deal');
  await waitIdle(page);
  s = await state(page);
  check(label + ': deal posts ante + blind + mesa trips, preflop', s.phase === 'preflop' && s.revealed === 0 && s.ante === s.unit && s.blind === s.unit && s.trips === s.unit && s.bankroll === bank0 - 3 * s.unit, JSON.stringify({ p: s.phase, b: s.bankroll, bank0 }));
  const labels = [await text(page, '#ride'), await text(page, '#bet3'), await text(page, '#pull')];
  check(label + ': preflop buttons bet 4× / bet 3× / check', /^bet 4×/.test(labels[0]) && /^bet 3×/.test(labels[1]) && labels[2] === 'check' && await visible(page, '#bet3'), labels.join(' | '));
  tr = await trainer(page);
  const coach = await text(page, '#coach');
  check(label + ': Learn coach recommends BET 4× with A♠ K♠ and highlights it', /BET 4×/.test(coach) && tr.hint === 'bet', coach + ' hint=' + tr.hint);
  let ov = await hudOverlaps(page);
  check(label + ': preflop HUD has 0 overlaps / 0 off-screen', ov.off.length === 0 && ov.hits.length === 0, JSON.stringify(ov));
  const trayTxt = await text(page, '#tray');
  check(label + ': card tray shows dealer, board and your cards', /DEALER/.test(trayTxt) && /BOARD/.test(trayTxt) && /YOU/.test(trayTxt), trayTxt.replace(/\s+/g, ' ').slice(0, 80));

  await page.click('#pull'); // check
  await waitIdle(page);
  s = await state(page);
  check(label + ': check preflop reveals the flop', s.phase === 'flop' && s.revealed === 3, s.phase + ' ' + s.revealed);
  const labels2 = [await text(page, '#ride'), await text(page, '#pull')];
  check(label + ': flop buttons bet 2× / check, bet 3× hidden', /^bet 2×/.test(labels2[0]) && labels2[1] === 'check' && !(await visible(page, '#bet3')), labels2.join(' | '));
  tr = await trainer(page);
  check(label + ': Learn coach recommends BET 2× with the royal flop', /BET 2×/.test(await text(page, '#coach')), await text(page, '#coach'));
  ov = await hudOverlaps(page);
  check(label + ': flop HUD has 0 overlaps / 0 off-screen', ov.off.length === 0 && ov.hits.length === 0, JSON.stringify(ov));

  await page.click('#pull'); // check
  await waitIdle(page);
  s = await state(page);
  check(label + ': check flop reveals turn + river', s.phase === 'river' && s.revealed === 5, s.phase + ' ' + s.revealed);
  const labels3 = [await text(page, '#ride'), await text(page, '#pull')];
  check(label + ': river buttons bet 1× / fold', /^bet 1×/.test(labels3[0]) && labels3[1] === 'fold', labels3.join(' | '));
  check(label + ': Learn coach recommends BET 1× with the royal flush', /BET 1×/.test(await text(page, '#coach')), await text(page, '#coach'));
  if (shots && label === 'desktop') await page.screenshot({ path: path.join(proof, 'desert-holdem-desktop.png') });
  if (shots && label === 'phone') await page.screenshot({ path: path.join(proof, 'desert-holdem-phone.png') });
  ov = await hudOverlaps(page);
  check(label + ': river HUD has 0 overlaps / 0 off-screen', ov.off.length === 0 && ov.hits.length === 0, JSON.stringify(ov));

  await page.click('#ride'); // bet 1x
  await waitIdle(page);
  s = await state(page);
  check(label + ': bet 1× goes to showdown, royal flush wins, blind 500:1, mesa trips 50:1', s.phase === 'showdown' && s.result && s.result.outcome === 'player-wins' && s.result.blindOdds === 500 && s.result.tripsOdds === 50, s.message);
  // stake: ante 25 + blind 25 + trips 25 + play 25 = 100; returns: ante 50, play 50, blind 25*501, trips 25*51
  const u = s.unit;
  const expectNet = (u + 2 * u + 501 * u + 51 * u) - 4 * u; // dealer queen-high: ante pushes
  check(label + ': bankroll settled correctly', s.bankroll === bank0 + expectNet, s.bankroll + ' expected ' + (bank0 + expectNet));
  ov = await hudOverlaps(page);
  check(label + ': showdown HUD has 0 overlaps / 0 off-screen', ov.off.length === 0 && ov.hits.length === 0, JSON.stringify(ov));

  // fold path with Mesa Trips paying on trips
  await page.click('#next');
  await waitIdle(page);
  await page.evaluate(() => window.__MNP__.rig(['7S', '7H', 'AS', 'KH', '7D', 'KC', '5S', '9H', 'QD']));
  await page.click('#deal');
  await waitIdle(page);
  await page.click('#ride'); // bet 4x preflop -> showdown
  await waitIdle(page);
  s = await state(page);
  check(label + ': bet 4× preflop goes straight to showdown', s.phase === 'showdown' && s.playMult === 4 && s.revealed === 5, s.phase + ' x' + s.playMult);

  await page.click('#next');
  await page.evaluate(() => window.__MNP__.rig(['3S', '8H', 'AS', 'AH', 'KD', 'QC', 'JS', '2H', '4D']));
  await page.click('#deal');
  await waitIdle(page);
  await page.click('#bet3');
  await waitIdle(page);
  s = await state(page);
  check(label + ': bet 3× preflop goes straight to showdown', s.phase === 'showdown' && s.playMult === 3, s.phase + ' x' + s.playMult);

  await page.click('#next');
  await page.evaluate(() => window.__MNP__.rig(['7S', '7H', 'AS', 'KH', '7D', 'KC', '5S', '9H', 'QD']));
  await page.click('#deal');
  await waitIdle(page);
  await page.click('#pull'); await waitIdle(page);
  await page.click('#ride'); await waitIdle(page); // bet 2x on flop
  s = await state(page);
  check(label + ': bet 2× on the flop goes to showdown', s.phase === 'showdown' && s.playMult === 2, s.phase + ' x' + s.playMult);

  await page.click('#next');
  await page.evaluate(() => window.__MNP__.rig(['7S', '7H', 'AS', 'KH', '7D', 'KC', '5S', '9H', 'QD']));
  await page.click('#deal');
  await waitIdle(page);
  await page.click('#pull'); await waitIdle(page);
  await page.click('#pull'); await waitIdle(page);
  const b4 = (await state(page)).bankroll;
  await page.click('#pull'); await waitIdle(page); // fold
  s = await state(page);
  check(label + ': fold on the river forfeits ante + blind, Mesa Trips still pays trips 3:1', s.phase === 'showdown' && s.folded && s.result.tripsOdds === 3 && s.bankroll === b4 + 4 * s.unit, s.message + ' ' + b4 + ' -> ' + s.bankroll);

  // Quiz grading
  await page.click('#next');
  await page.click('#settings-btn');
  const qb = page.locator('button', { hasText: /^quiz$/i }).first();
  if (await qb.count()) await qb.click();
  await page.click('#settings-close');
  tr = await trainer(page);
  check(label + ': Quiz coach enabled', tr.coachMode === 'quiz', tr.coachMode);
  await page.evaluate(() => window.__MNP__.rig(['7S', '2C', 'AS', 'KH', 'QD', 'JC', '5S', '9H', '3D']));
  await page.click('#deal');
  await waitIdle(page);
  const g0 = (await trainer(page)).stats.graded;
  await page.click('#ride'); // bet 4x with 72o = mistake
  await waitIdle(page);
  tr = await trainer(page);
  check(label + ': Quiz grades bet 4× with 7-2 offsuit as a mistake (optimal check)', tr.stats.graded === g0 + 1 && tr.lastGrade && tr.lastGrade.grade === 'mistake' && tr.lastGrade.optimal === 'check', JSON.stringify(tr.lastGrade));
  check(label + ': quiz grade shown in the coach bar', /Mistake/.test(await text(page, '#coach')), await text(page, '#coach'));

  // mode persists across reload, switch back works
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.__MNP__ && document.getElementById('loading').hidden, null, { timeout: 30000 });
  s = await state(page);
  check(label + ': Desert Hold\'em choice persists after reload', s.gameMode === 'desert-holdem', s.gameMode);
  await switchViaSettings(page, 'desert-3card');
  s = await state(page);
  check(label + ': switch to Desert 3-Card still works', s.gameMode === 'desert-3card' && s.phase === 'betting', s.gameMode);
  await switchViaSettings(page, 'hold-pull');
  s = await state(page);
  check(label + ': switch back to Hold & Pull still works', s.gameMode === 'hold-pull' && s.phase === 'betting' && !(await visible(page, '#bet3')), s.gameMode);
  check(label + ': 0 console errors, page errors, failed requests', errors.length === 0, errors.slice(0, 4).join(' | '));
  await ctx.close();
}

await scenario('desktop', { width: 1280, height: 800 }, false);
await scenario('phone', { width: 390, height: 844 }, true);

// VR preview: VR Settings panel mode row, deal, coach strip, gestures
{
  const { ctx, page, errors } = await open({ width: 1280, height: 800 }, false);
  await page.evaluate(() => window.__MNP__.vrPreview(true));
  await page.evaluate(() => window.__MNP__.act('vrSettings'));
  let ui = await page.evaluate(() => window.__MNP__.vrUi());
  const modeRegions = ui.regions.filter((r) => r.id.startsWith('mode:'));
  const inside = modeRegions.every((r) => r.x >= 0 && r.x <= 1280);
  check('vr: Settings panel shows Hold & Pull, Desert 3-Card, Desert Hold\'em', modeRegions.length === 4 && modeRegions.some((r) => r.id === 'mode:desert-5stud') && modeRegions.some((r) => r.id === 'mode:desert-holdem') && inside, modeRegions.map((r) => r.id + '@' + Math.round(r.x)).join(','));
  const target = modeRegions.find((r) => r.id === 'mode:desert-holdem');
  if (target) await page.mouse.click(target.x, target.y);
  let s = await state(page);
  check('vr: clicking Desert Hold\'em on the VR Settings panel switches mode', s.gameMode === 'desert-holdem', s.gameMode);
  if (shots) await page.screenshot({ path: path.join(proof, 'desert-holdem-vr-settings.png') });
  await page.evaluate(() => { if (window.__MNP__.vrUi().panelOpen) window.__MNP__.act('vrSettings'); });
  for (let i = 0; i < 3 && (await trainer(page)).coachMode !== 'learn'; i++) await page.evaluate(() => window.__MNP__.act('vrCoach'));

  // gesture OK = deal
  await page.evaluate(() => window.__MNP__.rig(['AS', 'KS', '7D', '2C', 'QS', 'JS', 'TS', '4H', '3D']));
  await page.evaluate(() => window.__MNP__.gestureReset());
  await page.evaluate(async () => { const api = window.__MNP__; for (let t = 0; t <= 520; t += 16) api.gesturePose('right', 'ok', t); });
  await waitIdle(page);
  s = await state(page);
  check('vr: OK gesture deals', s.phase === 'preflop', s.phase);
  ui = await page.evaluate(() => window.__MNP__.vrUi());
  let labels = await page.evaluate(() => window.__MNP__.buttonLabels());
  check('vr: 3D buttons read BET 4× / BET 3× / CHECK', /^BET 4×/.test(labels.ride) && /^BET 3×/.test(labels.bet3) && labels.pull === 'CHECK', labels.ride + ' / ' + labels.bet3 + ' / ' + labels.pull);
  check('vr: coach strip shows BET 4× hint at 40 px', ui.coachStrip.visible && /BET 4×/.test(ui.coachStrip.text) && ui.coachStrip.fontPx >= 40, JSON.stringify(ui.coachStrip));

  // thumbs down = check -> flop
  const gesture = async (g) => {
    await page.evaluate(() => window.__MNP__.gestureReset());
    await page.evaluate(async (gg) => { const api = window.__MNP__; for (let t = 0; t <= 520; t += 16) api.gesturePose('right', gg, t); }, g);
    await waitIdle(page);
  };
  await gesture('thumbsDown');
  s = await state(page);
  check('vr: thumbs down preflop checks to the flop', s.phase === 'flop' && s.revealed === 3, s.phase);
  labels = await page.evaluate(() => window.__MNP__.buttonLabels());
  check('vr: flop 3D buttons read BET 2× / CHECK', /^BET 2×/.test(labels.ride) && labels.pull === 'CHECK', labels.ride + ' / ' + labels.pull);
  await gesture('thumbsDown');
  s = await state(page);
  check('vr: thumbs down on the flop checks to the river', s.phase === 'river' && s.revealed === 5, s.phase);
  ui = await page.evaluate(() => window.__MNP__.vrUi());
  check('vr: river coach strip shows BET 1×', ui.coachStrip.visible && /BET 1×/.test(ui.coachStrip.text), JSON.stringify(ui.coachStrip));
  if (shots) await page.screenshot({ path: path.join(proof, 'desert-holdem-vr.png') });
  await gesture('thumbsUp');
  s = await state(page);
  const glog = await page.evaluate(() => window.__MNP__.gestures().log);
  check('vr: thumbs up on the river bets 1× to showdown', s.phase === 'showdown' && s.playMult === 1 && glog.some((g) => g.gesture === 'thumbsUp' && g.acted), s.phase + ' x' + s.playMult);

  // left palm up = menu
  await page.evaluate(() => window.__MNP__.gestureReset());
  await page.evaluate(async () => { const api = window.__MNP__; for (let t = 0; t <= 520; t += 16) api.gesturePose('left', 'palmUp', t); });
  ui = await page.evaluate(() => window.__MNP__.vrUi());
  check('vr: left palm up opens the menu panel', ui.panelOpen, String(ui.panelOpen));
  await page.evaluate(() => { if (window.__MNP__.vrUi().panelOpen) window.__MNP__.act('vrSettings'); });

  // thumbs down on river = fold
  await page.evaluate(() => window.__MNP__.act('next'));
  await page.evaluate(() => window.__MNP__.rig(['7S', '2C', 'AS', 'KH', 'QD', 'JC', '5S', '9H', '3D']));
  await page.evaluate(() => window.__MNP__.act('deal'));
  await waitIdle(page);
  await gesture('thumbsUp');
  s = await state(page);
  check('vr: thumbs up preflop bets 4× to showdown', s.phase === 'showdown' && s.playMult === 4, s.phase + ' x' + s.playMult);
  await page.evaluate(() => window.__MNP__.act('next'));
  await page.evaluate(() => window.__MNP__.act('deal'));
  await waitIdle(page);
  await page.evaluate(() => window.__MNP__.act('pull')); await waitIdle(page);
  await page.evaluate(() => window.__MNP__.act('pull')); await waitIdle(page);
  await gesture('thumbsDown');
  s = await state(page);
  check('vr: thumbs down on the river folds', s.phase === 'showdown' && s.folded, s.phase + ' folded=' + s.folded);

  s = await state(page);
  check('vr: draw calls stay modest', s.drawCalls < 220, String(s.drawCalls));
  check('vr: 0 console errors, page errors, failed requests', errors.length === 0, errors.slice(0, 4).join(' | '));
  await ctx.close();
}

await browser.close();
console.log('\nDesert Hold\'em browser summary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed) process.exit(1);

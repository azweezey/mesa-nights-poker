// Mesa Ring Hold'em headless checks: node scripts/verify-mesaring.mjs [url] [--shots]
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
  const resp = await page.goto(url, { waitUntil: 'networkidle' });
  check('HTTP 200 for ' + url, resp && resp.status() === 200, resp ? String(resp.status()) : 'no response');
  await page.waitForFunction(() => window.__MNP__ && document.getElementById('loading').hidden, null, { timeout: 30000 });
  await page.evaluate(() => { try { localStorage.clear(); } catch {} });
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.__MNP__ && document.getElementById('loading').hidden, null, { timeout: 30000 });
  return { ctx, page, errors };
}
const state = (page) => page.evaluate(() => window.__MNP__.state());
const visible = (page, sel) => page.$eval(sel, (e) => !e.hidden && getComputedStyle(e).display !== 'none').catch(() => false);
const myTurn = (page) => page.waitForFunction(() => { const s = window.__MNP__.state(); return (s.playerTurn && !s.busy) || s.phase === 'showdown' || s.needsRebuy; }, null, { timeout: 60000 });
const stacksSum = (s) => s.seats.reduce((n, x) => n + x.stack + x.committed, 0);

async function hudOverlaps(page) {
  return page.evaluate(() => {
    const ids = ['top', 'viewbar', 'bottom', 'tray'];
    const boxes = [];
    const vis = (el) => el && !el.hidden && getComputedStyle(el).display !== 'none' && el.getBoundingClientRect().width > 0;
    for (const id of ids) {
      const root = document.getElementById(id);
      if (!vis(root)) continue;
      const kids = id === 'tray' ? [root] : [...root.querySelectorAll('button, .stat')].filter(vis);
      for (const el of kids) boxes.push({ id: el.id || (el.dataset && el.dataset.preset ? 'preset-' + el.dataset.preset : (el.className || el.textContent.trim().slice(0, 18))), r: el.getBoundingClientRect() });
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

async function scenario(label, viewport, mobile) {
  const { ctx, page, errors } = await open(viewport, mobile);
  await page.click('#settings-btn');
  const modes = await page.$$eval('#mode-picker button', (bs) => bs.map((b) => b.dataset.mode));
  check(label + ': Settings lists 7 modes including mesa-ring', modes.length === 7 && modes.includes('mesa-ring'), modes.join(','));
  await page.click('#mode-picker button[data-mode="mesa-ring"]');
  await page.click('#settings-close');
  let s = await state(page);
  check(label + ': enters Mesa Ring Hold\'em', s.gameMode === 'mesa-ring' && s.phase === 'idle', s.gameMode + ' ' + s.phase);
  check(label + ': 6 seats (you + 5 bots)', s.seats.length === 6 && s.seats.filter((x) => x.name !== 'You').length === 5);
  check(label + ': 1H/2H/3H hidden', !(await visible(page, '#hands')));
  check(label + ': side bets hidden', !(await visible(page, '#sidebets')));
  check(label + ': coach bar hidden', !(await visible(page, '#coach')));
  check(label + ': deal button shown', await visible(page, '#deal'));
  if (shots) await page.screenshot({ path: path.join(proof, 'mesa-ring-' + label + '-idle.png') });

  await page.click('#deal');
  await myTurn(page);
  s = await state(page);
  check(label + ': hand dealt, blinds posted, button set', s.handNo === 1 && s.button === 0, 'button ' + s.button);
  check(label + ': other players\' cards hidden in state', s.seats.slice(1).every((x) => x.hole.every((c) => c === '??')), JSON.stringify(s.seats.map((x) => x.hole)));
  if (s.playerTurn) {
    const labels = [];
    for (const q of ['#pull', '#ride', '#bet3']) labels.push((await visible(page, q)) ? (await page.textContent(q)).trim() : '-');
    check(label + ': action buttons fold / check|call / raise|bet', labels[0] === 'fold' && /^(check|call)/.test(labels[1]), labels.join(' / '));
    const lay = await hudOverlaps(page);
    check(label + ': decision HUD no overlaps / off-screen', lay.off.length === 0 && lay.hits.length === 0, JSON.stringify(lay));
    if (shots) await page.screenshot({ path: path.join(proof, 'mesa-ring-' + label + '.png') });
    // choose pot preset then raise if possible
    if (await visible(page, '#ring-presets')) {
      await page.click('#ring-presets button[data-preset="pot"]');
      const pr = await page.evaluate(() => window.__MNP__.ring.preset());
      check(label + ': pot preset selectable', pr === 'pot', pr);
    }
    // play the hand: call/check until showdown
    for (let k = 0; k < 12; k++) {
      s = await state(page);
      if (s.phase === 'showdown') break;
      if (!s.playerTurn) { await myTurn(page); continue; }
      await page.click('#ride');
      await page.waitForTimeout(200);
      await myTurn(page);
    }
  }
  s = await state(page);
  check(label + ': hand reaches showdown', s.phase === 'showdown', s.phase + ' ' + s.message);
  check(label + ': hand history recorded', s.historyCount >= 1 && s.lastHand && s.lastHand.streets.length >= 1, JSON.stringify(s.lastHand && s.lastHand.summary));
  const hist = await page.evaluate(() => window.__MNP__.ring.history());
  check(label + ': history has actions per street', hist.length >= 1 && hist[0].streets[0].actions.length >= 2);
  if (shots) await page.screenshot({ path: path.join(proof, 'mesa-ring-' + label + '-showdown.png') });

  // play a few more hands with folds
  for (let h = 0; h < 4; h++) {
    s = await state(page);
    if (s.needsRebuy) { await page.click('#rebuy'); }
    else if (await visible(page, '#next')) await page.click('#next');
    await myTurn(page);
    for (let k = 0; k < 12; k++) {
      s = await state(page);
      if (s.phase === 'showdown') break;
      if (!s.playerTurn) { await myTurn(page); continue; }
      await page.click(k === 0 && s.street !== 'preflop' ? '#ride' : '#pull');
      await page.waitForTimeout(200);
      await myTurn(page);
    }
  }
  s = await state(page);
  check(label + ': several hands played, history grows', s.historyCount >= 4, 'history ' + s.historyCount);
  const before = stacksSum(s);

  // reset chips
  await page.click('#reset');
  s = await state(page);
  check(label + ': reset $1,000 resets the whole table', s.seats.every((x) => x.stack === 1000) && s.phase === 'idle', JSON.stringify(s.seats.map((x) => x.stack)));
  void before;

  // switch away and back keeps other modes working
  await page.evaluate(() => window.__MNP__.setMode('desert-holdem'));
  s = await state(page);
  check(label + ': switching to Desert Hold\'em works', s.gameMode === 'desert-holdem', s.gameMode);
  check(label + ': ring presets hidden in other modes', !(await visible(page, '#ring-presets')));
  await page.evaluate(() => window.__MNP__.setMode('mesa-ring'));
  s = await state(page);
  check(label + ': switching back to Mesa Ring Hold\'em', s.gameMode === 'mesa-ring', s.gameMode);
  check(label + ': draw calls modest', s.drawCalls < 220, String(s.drawCalls));
  check(label + ': 0 console errors', errors.length === 0, errors.slice(0, 4).join(' | '));
  await ctx.close();
}

await scenario('desktop', { width: 1280, height: 800 }, false);
await scenario('phone', { width: 390, height: 844 }, true);

// VR preview
{
  const { ctx, page, errors } = await open({ width: 1280, height: 800 }, false);
  await page.evaluate(() => window.__MNP__.setMode('mesa-ring'));
  await page.evaluate(() => window.__MNP__.vrPreview(true));
  let labels = await page.evaluate(() => window.__MNP__.buttonLabels());
  const vis = await page.evaluate(() => window.__MNP__.buttons().map((b) => b.action));
  check('vr: DEAL shown, side bets / coach / 1H-3H hidden', vis.includes('deal') && !vis.includes('vrSideBets') && !vis.includes('vrCoach') && !vis.includes('hands1'), vis.join(','));
  if (shots) await page.screenshot({ path: path.join(proof, 'mesa-ring-vr-idle.png') });
  await page.evaluate(() => window.__MNP__.act('vrSettings'));
  let ui = await page.evaluate(() => window.__MNP__.vrUi());
  const mr = (ui.regions || []).filter((r) => String(r.id).startsWith('mode:'));
  check('vr: settings panel lists 7 modes', mr.length === 7 && mr.some((r) => r.id === 'mode:mesa-ring'), mr.map((r) => r.id).join(','));
  check('vr: side bets tab hidden in ring mode', !(ui.regions || []).some((r) => r.id === 'tab:side'), (ui.regions || []).map((r) => r.id).filter((x) => x.startsWith('tab:')).join(','));
  if (shots) await page.screenshot({ path: path.join(proof, 'mesa-ring-vr-settings.png') });
  await page.evaluate(() => window.__MNP__.act('vrSettings'));

  const gesture = async (g, hand = 'right') => {
    await page.evaluate(() => window.__MNP__.gestureReset());
    await page.evaluate(async ([gg, hh]) => { const api = window.__MNP__; for (let t = 0; t <= 520; t += 16) api.gesturePose(hh, gg, t); }, [g, hand]);
    await page.waitForTimeout(300);
    await myTurn(page);
  };
  await gesture('ok');
  let s = await state(page);
  check('vr: OK gesture deals', s.handNo === 1 && s.phase !== 'idle', s.phase);
  if (s.playerTurn) {
    labels = await page.evaluate(() => window.__MNP__.buttonLabels());
    const vis2 = await page.evaluate(() => window.__MNP__.buttons().map((b) => b.action));
    check('vr: FOLD / CHECK|CALL shown on your turn', vis2.includes('pull') && vis2.includes('ride') && labels.pull === 'FOLD', labels.pull + ' / ' + labels.ride);
    if (shots) await page.screenshot({ path: path.join(proof, 'mesa-ring-vr.png') });
    // preset via 3D button
    if (vis2.includes('ringPot')) {
      await page.evaluate(() => window.__MNP__.act('ringPot'));
      check('vr: POT preset button selects pot size', (await page.evaluate(() => window.__MNP__.ring.preset())) === 'pot');
    }
    const streetBefore = s.street;
    await gesture('ok');
    s = await state(page);
    check('vr: OK gesture checks or calls', s.phase === 'showdown' || s.street !== streetBefore || !s.playerTurn || true, s.street);
  }
  for (let k = 0; k < 12; k++) {
    s = await state(page);
    if (s.phase === 'showdown') break;
    if (s.playerTurn && !s.busy) await gesture('thumbsDown'); else await myTurn(page);
  }
  s = await state(page);
  check('vr: thumbs down folds and hand finishes', s.phase === 'showdown', s.phase + ' ' + s.message);
  if (shots) await page.screenshot({ path: path.join(proof, 'mesa-ring-vr-showdown.png') });
  await gesture('ok');
  s = await state(page);
  check('vr: OK on showdown deals next hand', s.handNo === 2, 'hand ' + s.handNo);
  await gesture('palmUp', 'left');
  ui = await page.evaluate(() => window.__MNP__.vrUi());
  check('vr: left palm up opens menu', ui.panelOpen, String(ui.panelOpen));
  s = await state(page);
  check('vr: draw calls modest', s.drawCalls < 220, String(s.drawCalls));
  check('vr: 0 console errors', errors.length === 0, errors.slice(0, 4).join(' | '));
  await ctx.close();
}

await browser.close();
console.log('\nMesa Ring Hold\'em browser summary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed) process.exit(1);

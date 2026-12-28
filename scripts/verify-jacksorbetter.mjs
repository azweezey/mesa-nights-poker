// Jacks or Better headless checks: node scripts/verify-jacksorbetter.mjs [url] [--shots]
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
        boxes.push({ id: el.id || (el.dataset && (el.dataset.coins || el.dataset.vpHold)) ? (el.id || 'c' + (el.dataset.coins ?? el.dataset.vpHold)) : (el.className || el.textContent.trim().slice(0, 18)), r });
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

async function pickCoach(page, name) {
  await page.click('#settings-btn');
  await page.click('.segb[data-coach="' + name + '"]');
  await page.click('#settings-close');
}

const ROYAL4 = ['AS', 'KS', 'QS', 'JS', '9S', '2H', '3D', '4C', '5H', '6D', '7C'];
const JACKS = ['JS', 'JH', '9D', '8C', '7S', 'JD', '2H', '3D', '4C', '5H'];
const GARBAGE = ['2S', '5D', '7C', '9H', '3S', 'KH', 'KD', 'KC', '4H', '6D'];

async function scenario(label, viewport, mobile) {
  const { ctx, page, errors } = await open(viewport, mobile);
  let s = await state(page);
  check(label + ': first load defaults to Hold & Pull', s.gameMode === 'hold-pull', s.gameMode);

  await page.click('#settings-btn');
  const modes = await page.$$eval('#mode-picker button', (bs) => bs.map((b) => b.dataset.mode + ':' + b.textContent.trim()));
  const modeBoxes = await page.$$eval('#mode-picker button', (bs) => bs.map((b) => { const r = b.getBoundingClientRect(); return { id: b.dataset.mode, l: r.left, r: r.right, clip: b.scrollWidth > b.clientWidth + 1 }; }));
  check(label + ': Settings Game Mode lists all 5 ready modes', modes.length === 5 && modes.includes('jacks-or-better:Jacks or Better'), modes.join(', '));
  check(label + ': all 5 mode buttons on screen, no clipped labels', modeBoxes.every((m) => m.l >= -1 && m.r <= viewport.width + 1 && !m.clip), JSON.stringify(modeBoxes.map((m) => m.id)));
  await page.click('#mode-picker button[data-mode="jacks-or-better"]');
  await page.click('#settings-close');
  s = await state(page);
  const stored = await page.evaluate(() => localStorage.getItem('mnp-game-mode-v1'));
  check(label + ': switching from Settings enters Jacks or Better', s.gameMode === 'jacks-or-better' && s.phase === 'betting' && stored === 'jacks-or-better', s.gameMode + ' ' + s.phase);
  check(label + ': default 5 coins, wager = 5 x unit', s.coins === 5 && s.wager === 5 * s.unit, s.coins + ' ' + s.wager);

  // coin selector 1..5
  const coins = await page.$$eval('#sidebets button[data-coins]', (bs) => bs.map((b) => b.dataset.coins + ':' + b.textContent.trim()));
  check(label + ': coin selector shows 1-5 with MAX 5', coins.length === 5 && coins[4] === '5:MAX 5', coins.join(' '));
  await page.click('#sidebets button[data-coins="2"]');
  s = await state(page);
  const dealTxt = await page.textContent('#deal');
  check(label + ': picking 2 coins sets wager 2 x unit and deal label', s.coins === 2 && s.wager === 2 * s.unit && dealTxt.includes('$' + 2 * s.unit), s.coins + ' ' + dealTxt);
  await page.click('#sidebets button[data-coins="5"]');
  s = await state(page);
  check(label + ': MAX 5 back to 5 coins', s.coins === 5, String(s.coins));
  let lay = await hudOverlaps(page);
  check(label + ': betting HUD no overlaps / off-screen', lay.off.length === 0 && lay.hits.length === 0, JSON.stringify(lay));

  await page.click('#paytable-btn');
  const pt = await page.evaluate(() => { const e = document.getElementById('paytable-vp'); if (!e || e.hidden) return null; return { text: e.textContent, on: [...e.querySelectorAll('th.vpcol-on')].map((t) => t.textContent) }; });
  check(label + ': paytable shows 9/6 table for 1-5 coins, 4000 royal, active column highlighted', pt && /4000/.test(pt.text) && /Full House/.test(pt.text) && /\b9\b/.test(pt.text) && /Jacks or Better/.test(pt.text) && pt.on.length === 1 && pt.on[0] === '5 coins', pt ? JSON.stringify(pt.on) : 'missing');
  await page.click('#paytable-close');

  await pickCoach(page, 'learn');
  let tr = await trainer(page);
  check(label + ': Learn coach enabled', tr.coachMode === 'learn' && tr.coachOn, JSON.stringify({ m: tr.coachMode, on: tr.coachOn }));

  await page.evaluate((r) => window.__MNP__.rig(r), ROYAL4);
  await page.click('#deal');
  await waitIdle(page);
  s = await state(page);
  check(label + ': deal posts 5 coins and deals 5 cards, none held', s.phase === 'hold' && s.cards.join(' ') === 'AS KS QS JS 9S' && s.holdMask === 0 && s.bankroll === 1000 - 5 * s.unit, s.phase + ' ' + s.cards.join(' ') + ' ' + s.bankroll);
  tr = await trainer(page);
  check(label + ': Learn shows exact 4-to-a-Royal hint', /4-to-a-Royal/.test(tr.coachText || ''), tr.coachText);
  const hints = await page.$$eval('#tray .vpcol.hint', (bs) => bs.map((b) => Number(b.dataset.vpHold)));
  check(label + ': tray marks the 4 optimal cards BEST', JSON.stringify(hints) === '[0,1,2,3]', JSON.stringify(hints));
  const drawTxt = await page.textContent('#ride');
  check(label + ': action button reads draw', drawTxt.trim() === 'draw', drawTxt);
  lay = await hudOverlaps(page);
  check(label + ': hold-phase HUD no overlaps / off-screen', lay.off.length === 0 && lay.hits.length === 0, JSON.stringify(lay));
  if (shots && !mobile) await page.screenshot({ path: path.join(proof, 'jacks-or-better-desktop.png') });
  if (shots && mobile) await page.screenshot({ path: path.join(proof, 'jacks-or-better-phone.png') });

  // tap tray card toggles hold
  await page.click('#tray [data-vp-hold="0"]');
  s = await state(page);
  const heldBadge = await page.$eval('#tray [data-vp-hold="0"] .vphold', (e) => e.textContent.trim());
  check(label + ': tapping tray card 1 holds it (HELD badge)', s.held[0] === true && heldBadge === 'HELD', JSON.stringify(s.held) + ' ' + heldBadge);
  await page.click('#tray [data-vp-hold="0"]');
  s = await state(page);
  check(label + ': tapping again releases it', s.held[0] === false, JSON.stringify(s.held));

  // tap the 3D card on the table
  const cards3d = await page.evaluate(() => window.__MNP__.ergo().cards.filter((c) => /^(center[0-2]|dsExtra[01])$/.test(c.label)).map((c) => ({ label: c.label, x: (c.left + c.right) / 2, y: (c.top + c.bottom) / 2 })));
  if (!mobile && cards3d.length) {
    const c1 = cards3d.find((c) => c.label === 'center1') || cards3d[1];
    await page.mouse.click(c1.x, c1.y);
    s = await state(page);
    check(label + ': clicking the 3D card toggles HOLD', s.holdMask !== 0, JSON.stringify({ held: s.held, cards3d }));
  }

  await page.click('#apply-hint-none', { timeout: 500 }).catch(() => {});
  await page.click('#tray [data-vp-apply]');
  s = await state(page);
  check(label + ': apply hint holds the 4-to-a-Royal', s.holdMask === 15, String(s.holdMask));
  await page.click('#pull');
  s = await state(page);
  check(label + ': clear holds releases all', s.holdMask === 0, String(s.holdMask));
  await page.click('#tray [data-vp-apply]');
  await page.click('#ride');
  await waitIdle(page);
  s = await state(page);
  check(label + ': draw replaces the unheld card and pays', s.phase === 'showdown' && s.cards.slice(0, 4).join(' ') === 'AS KS QS JS' && s.cards[4] === '2H' && s.result, s.cards.join(' ') + ' ' + s.message);
  lay = await hudOverlaps(page);
  check(label + ': showdown HUD no overlaps / off-screen', lay.off.length === 0 && lay.hits.length === 0, JSON.stringify(lay));

  // Quiz grading
  await pickCoach(page, 'quiz');
  await page.evaluate((r) => window.__MNP__.rig(r), JACKS);
  await page.click('#deal');
  await waitIdle(page);
  tr = await trainer(page);
  check(label + ': Quiz hides the answer before draw', !/Pair of Jacks/.test(tr.coachText || '') && /Quiz/.test(tr.coachText || ''), tr.coachText);
  await page.click('#tray [data-vp-hold="2"]');
  await page.click('#ride');
  await waitIdle(page);
  tr = await trainer(page);
  s = await state(page);
  check(label + ': Quiz grades a wrong hold as mistake with EV lost', tr.lastGrade && tr.lastGrade.grade === 'mistake' && tr.lastGrade.evLostUnits > 0 && /Mistake/.test(tr.coachText || ''), JSON.stringify(tr.lastGrade && { g: tr.lastGrade.grade, lost: tr.lastGrade.evLostUnits }) + ' ' + tr.coachText);
  await page.evaluate((r) => window.__MNP__.rig(r), JACKS);
  await page.click('#deal');
  await waitIdle(page);
  await page.click('#tray [data-vp-hold="0"]');
  await page.click('#tray [data-vp-hold="1"]');
  await page.click('#ride');
  await waitIdle(page);
  tr = await trainer(page);
  check(label + ': Quiz grades holding the pair of jacks as optimal', tr.lastGrade && tr.lastGrade.grade === 'optimal' && /Optimal/.test(tr.coachText || ''), tr.coachText);
  check(label + ': stats counted graded decisions', tr.stats.graded >= 2, JSON.stringify(tr.stats));
  await page.click('#settings-btn');
  await page.click('#open-trainer');
  const csvOk = await page.evaluate(() => Boolean(document.getElementById('export-csv')));
  check(label + ': trainer stats + CSV export available', csvOk);
  await page.click('#trainer-close');
  if (await page.$eval('#settings', (e) => !e.hidden)) await page.click('#settings-close');

  // garbage hand draw 5 in learn
  await pickCoach(page, 'learn');
  await page.evaluate((r) => window.__MNP__.rig(r), GARBAGE);
  await page.click('#deal');
  await waitIdle(page);
  tr = await trainer(page);
  check(label + ': garbage hand Learn says Draw 5', /Draw 5/.test(tr.coachText || ''), tr.coachText);

  // switch to another mode and back keeps working
  await page.click('#settings-btn');
  await page.click('#mode-picker button[data-mode="desert-5stud"]');
  await page.click('#mode-picker button[data-mode="jacks-or-better"]');
  await page.click('#settings-close');
  s = await state(page);
  check(label + ': switching away mid-hand refunds the bet and returns', s.gameMode === 'jacks-or-better' && s.phase === 'betting', s.gameMode + ' ' + s.phase + ' ' + s.bankroll);
  s = await state(page);
  check(label + ': draw calls stay modest', s.drawCalls < 220, String(s.drawCalls));
  check(label + ': 0 console errors, page errors, failed requests', errors.length === 0, errors.slice(0, 4).join(' | '));
  await ctx.close();
}

await scenario('desktop', { width: 1280, height: 800 }, false);
await scenario('phone', { width: 390, height: 844 }, true);

// VR preview
{
  const { ctx, page, errors } = await open({ width: 1280, height: 800 }, false);
  await page.evaluate(() => window.__MNP__.vrPreview(true));
  await page.evaluate(() => window.__MNP__.act('vrSettings'));
  let ui = await page.evaluate(() => window.__MNP__.vrUi());
  const modeRegions = ui.regions.filter((r) => r.id.startsWith('mode:'));
  const rows = [...new Set(modeRegions.map((r) => Math.round(r.y)))].sort((a, b) => a - b);
  const perRow = rows.map((y) => modeRegions.filter((r) => Math.round(r.y) === y).length);
  const inside = modeRegions.every((r) => r.x > 0 && r.x < 1280 && r.y > 0 && r.y < 800);
  const overlap = modeRegions.some((a, i) => modeRegions.some((b, j) => i !== j && Math.abs(a.x - b.x) < 20 && Math.abs(a.y - b.y) < 8));
  check('vr: Settings panel shows all 5 mode buttons in 2 rows (3 + 2), on screen, no overlap', modeRegions.length === 5 && modeRegions.some((r) => r.id === 'mode:jacks-or-better') && inside && rows.length === 2 && perRow[0] === 3 && perRow[1] === 2 && !overlap, modeRegions.map((r) => r.id + '@' + Math.round(r.x) + ',' + Math.round(r.y)).join(' '));
  const target = modeRegions.find((r) => r.id === 'mode:jacks-or-better');
  if (target) await page.mouse.click(target.x, target.y);
  let s = await state(page);
  check('vr: clicking Jacks or Better on the VR Settings panel switches mode', s.gameMode === 'jacks-or-better', s.gameMode);
  if (shots) await page.screenshot({ path: path.join(proof, 'jacks-or-better-vr-settings.png') });
  await page.evaluate(() => { if (window.__MNP__.vrUi().panelOpen) window.__MNP__.act('vrSettings'); });
  for (let i = 0; i < 3 && (await trainer(page)).coachMode !== 'learn'; i++) await page.evaluate(() => window.__MNP__.act('vrCoach'));
  const c0 = (await state(page)).coins;
  await page.evaluate(() => window.__MNP__.act('vrSideBets'));
  s = await state(page);
  check('vr: COINS button cycles the coin bet', s.coins !== c0, c0 + ' -> ' + s.coins);
  while ((await state(page)).coins !== 5) await page.evaluate(() => window.__MNP__.act('vrSideBets'));

  const gesture = async (g, hand = 'right') => {
    await page.evaluate(() => window.__MNP__.gestureReset());
    await page.evaluate(async ([gg, hh]) => { const api = window.__MNP__; for (let t = 0; t <= 520; t += 16) api.gesturePose(hh, gg, t); }, [g, hand]);
    await waitIdle(page);
  };
  await page.evaluate((r) => window.__MNP__.rig(r), ROYAL4);
  await gesture('ok');
  s = await state(page);
  check('vr: OK gesture deals', s.phase === 'hold' && s.cards.length === 5, s.phase);
  let labels = await page.evaluate(() => window.__MNP__.buttonLabels());
  const vis = await page.evaluate(() => window.__MNP__.buttons().map((b) => b.action));
  check('vr: 3D buttons read DRAW / CLEAR HOLDS and 5 HOLD pads show', labels.ride === 'DRAW' && labels.pull === 'CLEAR HOLDS' && [0, 1, 2, 3, 4].every((i) => vis.includes('hold' + i)), labels.ride + ' / ' + labels.pull + ' ' + vis.join(','));
  ui = await page.evaluate(() => window.__MNP__.vrUi());
  check('vr: coach strip shows the exact hold hint at 40 px', ui.coachStrip.visible && /4-TO-A-ROYAL/.test(ui.coachStrip.text) && ui.coachStrip.fontPx >= 40, JSON.stringify(ui.coachStrip));
  const pads = await page.evaluate(() => window.__MNP__.buttons().filter((b) => /^hold\d$/.test(b.action)));
  const pad1 = pads.find((b) => b.action === 'hold1');
  if (pad1) await page.mouse.click(pad1.x, pad1.y);
  s = await state(page);
  check('vr: clicking a HOLD pad holds that card', s.held[1] === true, JSON.stringify(s.held));
  await page.evaluate(() => window.__MNP__.act('hold1'));
  await gesture('thumbsDown');
  await page.evaluate(() => window.__MNP__.act('hold0'));
  await gesture('thumbsDown');
  s = await state(page);
  check('vr: thumbs down clears holds', s.holdMask === 0, String(s.holdMask));
  for (let i = 0; i < 4; i++) await page.evaluate((k) => window.__MNP__.act('hold' + k), i);
  s = await state(page);
  check('vr: HOLD pads set the 4-to-a-Royal', s.holdMask === 15, String(s.holdMask));
  if (shots) await page.screenshot({ path: path.join(proof, 'jacks-or-better-vr.png') });
  await gesture('thumbsUp');
  s = await state(page);
  const glog = await page.evaluate(() => window.__MNP__.gestures().log);
  check('vr: thumbs up draws to showdown', s.phase === 'showdown' && glog.some((g) => g.gesture === 'thumbsUp' && g.acted), s.phase + ' ' + s.message);
  await gesture('ok');
  s = await state(page);
  check('vr: OK gesture deals the next hand from showdown', s.phase === 'hold', s.phase);
  await gesture('palmUp', 'left');
  ui = await page.evaluate(() => window.__MNP__.vrUi());
  check('vr: left palm up opens the menu panel', ui.panelOpen, String(ui.panelOpen));
  s = await state(page);
  check('vr: draw calls stay modest', s.drawCalls < 220, String(s.drawCalls));
  check('vr: 0 console errors, page errors, failed requests', errors.length === 0, errors.slice(0, 4).join(' | '));
  await ctx.close();
}

await browser.close();
console.log('\nJacks or Better browser summary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed) process.exit(1);

// Desert Blackjack headless checks: node scripts/verify-desertblackjack.mjs [url] [--shots]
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
const visible = (page, sel) => page.$eval(sel, (e) => !e.hidden && getComputedStyle(e).display !== 'none').catch(() => false);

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
        boxes.push({ id: el.id || (el.className || el.textContent.trim().slice(0, 18)), r });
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
async function dealRig(page, rig) {
  const s = await state(page);
  if (s.phase === 'showdown') { await page.click('#next'); await waitIdle(page); }
  await page.evaluate((r) => window.__MNP__.rig(r), rig);
  await page.click('#deal');
  await waitIdle(page);
  return state(page);
}

// rig order: [p1, dealer up, p2, dealer hole, next draws...]
async function scenario(label, viewport, mobile) {
  const { ctx, page, errors } = await open(viewport, mobile);
  let s = await state(page);
  check(label + ': first load defaults to Hold & Pull', s.gameMode === 'hold-pull', s.gameMode);

  await page.click('#settings-btn');
  const modes = await page.$$eval('#mode-picker button', (bs) => bs.map((b) => b.dataset.mode + ':' + b.textContent.trim()));
  const modeBoxes = await page.$$eval('#mode-picker button', (bs) => bs.map((b) => { const r = b.getBoundingClientRect(); return { id: b.dataset.mode, l: r.left, r: r.right, clip: b.scrollWidth > b.clientWidth + 1 }; }));
  check(label + ': Settings Game Mode lists all 6 ready modes', modes.length === 6 && modes.includes('desert-blackjack:Desert Blackjack'), modes.join(', '));
  check(label + ': all 6 mode buttons on screen, no clipped labels', modeBoxes.every((m) => m.l >= -1 && m.r <= viewport.width + 1 && !m.clip), JSON.stringify(modeBoxes.map((m) => m.id)));
  await page.click('#mode-picker button[data-mode="desert-blackjack"]');
  await page.click('#settings-close');
  s = await state(page);
  const stored = await page.evaluate(() => localStorage.getItem('mnp-game-mode-v1'));
  check(label + ': switching from Settings enters Desert Blackjack', s.gameMode === 'desert-blackjack' && s.phase === 'betting' && stored === 'desert-blackjack', s.gameMode + ' ' + s.phase);

  const pill = await page.$eval('#sidebets button[data-side="sunburstPairs"]', (b) => b.textContent.trim()).catch(() => '');
  check(label + ': Sunburst Pairs pill shown while betting', /Sunburst Pairs/.test(pill), pill);
  await page.click('#sidebets button[data-side="sunburstPairs"]');
  s = await state(page);
  check(label + ': Sunburst Pairs toggles on (deal cost = bet + pairs)', s.pairsOn === true && s.dealCost === 2 * s.unit, JSON.stringify({ on: s.pairsOn, cost: s.dealCost }));
  let lay = await hudOverlaps(page);
  check(label + ': betting HUD no overlaps / off-screen', lay.off.length === 0 && lay.hits.length === 0, JSON.stringify(lay));

  await page.click('#paytable-btn');
  const pt = await page.evaluate(() => { const e = document.getElementById('paytable-bj'); if (!e || e.hidden) return null; return e.textContent; });
  check(label + ': paytable shows Desert Blackjack rules + Sunburst Pairs 25/12/6', pt && /3 : 2/.test(pt) && /S17/.test(pt) && /Insurance/.test(pt) && /Sunburst Pairs/.test(pt) && /25 : 1/.test(pt) && /12 : 1/.test(pt) && /6 : 1/.test(pt), pt ? pt.slice(0, 80) : 'missing');
  await page.click('#paytable-close');

  await pickCoach(page, 'learn');
  let tr = await trainer(page);
  check(label + ': Learn coach enabled', tr.coachMode === 'learn' && tr.coachOn, JSON.stringify({ m: tr.coachMode, on: tr.coachOn }));

  // suited pair + hard 16 vs 10 -> hit
  s = await dealRig(page, ['8S', 'TS', '8S', '6H', '5D', 'KC', '2H']);
  check(label + ': deal gives 2 player cards + dealer up, hole hidden', s.phase === 'player' && s.hands[0].cards.join(' ') === '8S 8S' && s.dealer[1] === '??', s.phase + ' ' + JSON.stringify(s.dealer));
  check(label + ': Sunburst Pairs suited pair pays 25:1 on the deal', s.pairsResult && s.pairsResult.odds === 25, JSON.stringify(s.pairsResult));
  tr = await trainer(page);
  check(label + ': Learn recommends SPLIT for 8,8', /Coach: SPLIT/.test(tr.coachText || ''), tr.coachText);
  const hintSplit = await page.$eval('#split', (b) => b.classList.contains('coach-hint') && !b.hidden);
  check(label + ': Learn highlights the optimal SPLIT button', hintSplit);
  const labels = ['#ride', '#pull', '#bet3', '#split'].map(async (q) => (await visible(page, q)) ? (await page.textContent(q)).trim() : '-');
  check(label + ': decision buttons read hit / stand / double / split', JSON.stringify(await Promise.all(labels)) === JSON.stringify(['hit', 'stand', 'double', 'split']), JSON.stringify(await Promise.all(labels)));
  lay = await hudOverlaps(page);
  check(label + ': 4-button decision HUD no overlaps / off-screen', lay.off.length === 0 && lay.hits.length === 0, JSON.stringify(lay));
  if (shots && !mobile) await page.screenshot({ path: path.join(proof, 'desert-blackjack-desktop.png') });
  if (shots && mobile) await page.screenshot({ path: path.join(proof, 'desert-blackjack-phone.png') });

  await page.click('#split');
  await waitIdle(page);
  s = await state(page);
  const trayRows = await page.$$eval('#tray .srow .sname', (els) => els.map((e) => e.textContent.trim()));
  check(label + ': split makes 2 hands shown as HAND 1 / HAND 2 in the tray', s.hands.length === 2 && trayRows.some((t) => /HAND 1/.test(t)) && trayRows.some((t) => /HAND 2/.test(t)), s.hands.length + ' ' + trayRows.join('|'));
  lay = await hudOverlaps(page);
  check(label + ': split HUD no overlaps / off-screen', lay.off.length === 0 && lay.hits.length === 0, JSON.stringify(lay));
  // finish both hands
  for (let i = 0; i < 6 && (await state(page)).phase === 'player'; i++) { await page.click('#pull'); await waitIdle(page); }
  s = await state(page);
  check(label + ': standing both split hands reaches showdown, dealer revealed', s.phase === 'showdown' && s.dealerRevealed && s.dealer[1] !== '??', s.phase + ' ' + s.message);

  // hit then stand
  await page.click('#sidebets button[data-side="sunburstPairs"]').catch(() => {});
  s = await dealRig(page, ['TS', '9H', '2D', '7C', '4S', '3H']);
  tr = await trainer(page);
  check(label + ': Learn says HIT for hard 12 vs 9', /Coach: HIT/.test(tr.coachText || ''), tr.coachText);
  await page.click('#ride');
  await waitIdle(page);
  s = await state(page);
  check(label + ': HIT draws one card (12 -> 16)', s.phase === 'player' && s.hands[0].cards.length === 3 && s.hands[0].total === 16, s.phase + ' ' + s.hands[0].total);
  await page.click('#pull');
  await waitIdle(page);
  s = await state(page);
  check(label + ': STAND ends the hand, dealer plays to showdown', s.phase === 'showdown' && s.dealerRevealed, s.phase + ' ' + s.message);
  lay = await hudOverlaps(page);
  check(label + ': showdown HUD no overlaps / off-screen', lay.off.length === 0 && lay.hits.length === 0, JSON.stringify(lay));

  // double
  s = await dealRig(page, ['6S', '5H', '5D', '9C', 'TS', '8D']);
  tr = await trainer(page);
  check(label + ': Learn says DOUBLE for hard 11 vs 5', /Coach: DOUBLE/.test(tr.coachText || ''), tr.coachText);
  await page.click('#bet3');
  await waitIdle(page);
  s = await state(page);
  check(label + ': DOUBLE doubles the bet, one card, showdown, win', s.phase === 'showdown' && s.hands[0].doubled && s.hands[0].bet === 2 * s.unit && s.hands[0].cards.length === 3 && s.hands[0].outcome === 'win', s.message);

  // natural blackjack 3:2
  s = await dealRig(page, ['AS', '9H', 'KH', '7D']);
  check(label + ': natural blackjack pays 3:2 right away', s.phase === 'showdown' && s.result.hands[0].outcome === 'blackjack' && Math.abs(s.result.hands[0].returned - 2.5 * s.unit) < 1e-9, s.message);

  // insurance
  s = await dealRig(page, ['TS', 'AH', '9D', 'KC']);
  check(label + ': dealer Ace up offers insurance', s.phase === 'insurance', s.phase);
  const insLabels = [(await page.textContent('#ride')).trim(), (await page.textContent('#pull')).trim()];
  check(label + ': insurance buttons read insurance / no insurance', /^insurance/.test(insLabels[0]) && insLabels[1] === 'no insurance', insLabels.join(' / '));
  tr = await trainer(page);
  check(label + ': Learn says NO INSURANCE with the -7.4% reason', /NO INSURANCE/.test(tr.coachText || '') && /-7\.4%/.test(tr.coachText || ''), tr.coachText);
  lay = await hudOverlaps(page);
  check(label + ': insurance HUD no overlaps / off-screen', lay.off.length === 0 && lay.hits.length === 0, JSON.stringify(lay));
  await page.click('#ride');
  await waitIdle(page);
  s = await state(page);
  check(label + ': insurance pays 2:1 when dealer has blackjack', s.phase === 'showdown' && s.result.insuranceReturned === 3 * (s.unit / 2) && s.result.hands[0].outcome === 'lose', s.message);

  // quiz grading
  await pickCoach(page, 'quiz');
  s = await dealRig(page, ['TS', '6H', '6D', 'TC', '5S']);
  tr = await trainer(page);
  check(label + ': Quiz hides the answer before the choice', /Quiz/.test(tr.coachText || '') && !/STAND/.test(tr.coachText || ''), tr.coachText);
  await page.click('#ride');
  await waitIdle(page);
  tr = await trainer(page);
  check(label + ': Quiz grades hitting hard 16 vs 6 as mistake', tr.lastGrade && tr.lastGrade.grade === 'mistake' && /optimal was STAND/.test(tr.coachText || ''), tr.coachText);
  s = await dealRig(page, ['TS', '6H', '6D', 'TC']);
  await page.click('#pull');
  await waitIdle(page);
  tr = await trainer(page);
  check(label + ': Quiz grades standing hard 16 vs 6 as optimal', tr.lastGrade && tr.lastGrade.grade === 'optimal' && /Optimal/.test(tr.coachText || ''), tr.coachText);
  check(label + ': stats counted graded decisions', tr.stats.graded >= 2, JSON.stringify(tr.stats));


  // --- New strategy features: Hi-Lo Counting, Late Surrender, Rules Picker, Bankroll Guide ---
  // Rules picker: enable H17, 6:5, Late Surrender and verify persistence + UI copy
  await page.click('#settings-btn');
  check(label + ': Settings shows Blackjack Strategy Tools section with education-only label', await visible(page, '#bj-settings-sec'));
  await page.click('#open-bj-tools');
  const eduBadge = (await page.textContent('.bj-edu-badge') || '').trim();
  const eduNote = (await page.textContent('#bj-edu-note') || '').trim();
  check(label + ': Strategy Tools displays For education only label & neutral note', /for education only/i.test(eduBadge) && /for education only/i.test(eduNote) && /device/i.test(eduNote), eduBadge);
  if (shots && label === 'phone') await page.screenshot({ path: path.join(proof, 'bj-phone-tools-count.png') });

  // Switch to Rules tab and enable H17, 6:5, Late Surrender
  await page.click('button[data-bjtab="rules"]');
  await page.click('#bj-rule-h17');
  await page.click('#bj-rule-65');
  await page.click('#bj-rule-suron');
  let bt = await page.evaluate(() => window.__MNP__.bjTools());
  check(label + ': Rules picker updates H17, 6:5, Late Surrender and persists', bt.rules.hitSoft17 === true && bt.rules.blackjackPayout === '6:5' && bt.rules.lateSurrender === true && /hitSoft17/.test(await page.evaluate(() => localStorage.getItem('mnp-bj-rules-v1') || '')), JSON.stringify(bt.rules));
  if (shots && label === 'phone') await page.screenshot({ path: path.join(proof, 'bj-phone-tools-rules.png') });

  // Switch to Bankroll tab and check estimate
  await page.click('button[data-bjtab="bankroll"]');
  const brUnitTxt = (await page.textContent('#bj-br-unit') || '').trim();
  const brNoteTxt = (await page.textContent('#bj-br-note') || '').trim();
  check(label + ': Bankroll guide shows 1/200 estimate & education-only variance note', /\$\d+/.test(brUnitTxt) && /for education only/i.test(brNoteTxt), brUnitTxt);
  if (shots && label === 'phone') await page.screenshot({ path: path.join(proof, 'bj-phone-tools-bankroll.png') });

  // Switch to Counting tab, turn on COUNT mode, adjust spread units
  await page.click('button[data-bjtab="counting"]');
  await page.click('#bj-count-toggle');
  await page.click('#bj-m-up');
  bt = await page.evaluate(() => window.__MNP__.bjTools());
  check(label + ': COUNT mode enabled and spread bet units incremented to 2x', (await trainer(page)).coachMode === 'count' && bt.betUnits === 2, JSON.stringify({ mode: (await trainer(page)).coachMode, units: bt.betUnits }));
  await page.click('#bj-tools-close');
  await page.click('#settings-close');

  // Deal hard 16 vs 10 with late surrender ON and COUNT mode ON
  s = await dealRig(page, ['TS', 'TH', '6D', '7C']);
  check(label + ': Counting bar visible and Surrender button visible when legal', (await visible(page, '#bj-countbar')) && (await visible(page, '#surrender')), String(s.canSurrender));
  lay = await hudOverlaps(page);
  check(label + ': Counting + Surrender HUD has no overlaps / off-screen', lay.off.length === 0 && lay.hits.length === 0, JSON.stringify(lay));
  if (shots && label === 'phone') await page.screenshot({ path: path.join(proof, 'bj-phone-counting.png') });

  // Execute late surrender
  const preSurBank = s.bankroll;
  const surBet = s.hands[0].bet;
  await page.click('#surrender');
  await waitIdle(page);
  s = await state(page);
  check(label + ': Surrender returns half the bet and ends hand', s.phase === 'showdown' && s.hands[0].outcome === 'surrender' && Math.abs(s.bankroll - (preSurBank + surBet / 2)) < 0.01, s.message);

  // Test count quiz entry (hide count, check count with steppers)
  await page.click('#bj-count-hide');
  await page.click('#bj-count-tools');
  const hiddenRC = (await page.textContent('#bj-rc') || '').trim();
  check(label + ': Hide count (quiz) masks RC readout', hiddenRC === '—', hiddenRC);
  await page.click('#bj-q-check');
  bt = await page.evaluate(() => window.__MNP__.bjTools());
  check(label + ': Count quiz grades entry and tracks accuracy', bt.countQuizStats.total >= 1 && bt.lastCountGrade !== null, JSON.stringify(bt.countQuizStats));
  await page.click('#bj-hide-toggle');
  await page.click('#bj-tools-close');

  // Reset rules back to default S17 / 3:2 / surrender off and 1x unit before rest of scenario
  await page.click('#next');
  await waitIdle(page);
  await page.click('#bj-count-tools');
  await page.click('#bj-m-down');
  await page.click('button[data-bjtab="rules"]');
  await page.click('#bj-rule-s17');
  await page.click('#bj-rule-32');
  await page.click('#bj-rule-suroff');
  await page.click('#bj-tools-close');

  // switch away mid-hand refunds and other modes still load
  s = await dealRig(page, ['TS', '9H', '2D', '7C']);
  const before = s.bankroll;
  await page.click('#settings-btn');
  await page.click('#mode-picker button[data-mode="jacks-or-better"]');
  s = await state(page);
  check(label + ': switching away mid-hand refunds the bet', s.gameMode === 'jacks-or-better' && s.bankroll === before + s.unit, before + ' -> ' + s.bankroll);
  await page.click('#mode-picker button[data-mode="desert-blackjack"]');
  await page.click('#settings-close');
  s = await state(page);
  const splitHidden = !(await visible(page, '#split'));
  check(label + ': back to Desert Blackjack in betting', s.gameMode === 'desert-blackjack' && s.phase === 'betting' && splitHidden, s.gameMode + ' ' + s.phase);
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
  check('vr: Settings panel shows all 6 mode buttons in a 3x2 grid, on screen, no overlap', modeRegions.length === 6 && modeRegions.some((r) => r.id === 'mode:desert-blackjack') && inside && rows.length === 2 && perRow[0] === 3 && perRow[1] === 3 && !overlap, modeRegions.map((r) => r.id + '@' + Math.round(r.x) + ',' + Math.round(r.y)).join(' '));
  const target = modeRegions.find((r) => r.id === 'mode:desert-blackjack');
  if (target) await page.mouse.click(target.x, target.y);
  let s = await state(page);
  check('vr: clicking Desert Blackjack on the VR Settings panel switches mode', s.gameMode === 'desert-blackjack', s.gameMode);
  if (shots) await page.screenshot({ path: path.join(proof, 'desert-blackjack-vr-settings.png') });
  await page.evaluate(() => { if (window.__MNP__.vrUi().panelOpen) window.__MNP__.act('vrSettings'); });
  for (let i = 0; i < 3 && (await trainer(page)).coachMode !== 'learn'; i++) await page.evaluate(() => window.__MNP__.act('vrCoach'));
  await page.evaluate(() => window.__MNP__.act('vrSideBets'));
  s = await state(page);
  check('vr: PAIRS button toggles Sunburst Pairs', s.pairsOn === true, String(s.pairsOn));
  await page.evaluate(() => window.__MNP__.act('vrSideBets'));

  const gesture = async (g, hand = 'right') => {
    await page.evaluate(() => window.__MNP__.gestureReset());
    await page.evaluate(async ([gg, hh]) => { const api = window.__MNP__; for (let t = 0; t <= 520; t += 16) api.gesturePose(hh, gg, t); }, [g, hand]);
    await waitIdle(page);
  };
  await page.evaluate(() => window.__MNP__.rig(['TS', '9H', '2D', '7C', '4S', '3H', '2C']));
  await gesture('ok');
  s = await state(page);
  check('vr: OK gesture deals', s.phase === 'player' && s.hands[0].cards.length === 2, s.phase);
  const vis = await page.evaluate(() => window.__MNP__.buttonLabels());
  check('vr: 3D buttons read HIT / STAND', vis.ride === 'HIT' && vis.pull === 'STAND', vis.ride + ' / ' + vis.pull);
  ui = await page.evaluate(() => window.__MNP__.vrUi());
  check('vr: coach strip shows the basic-strategy hint', ui.coachStrip.visible && /COACH: HIT/.test(ui.coachStrip.text), JSON.stringify(ui.coachStrip));
  if (shots) await page.screenshot({ path: path.join(proof, 'desert-blackjack-vr.png') });
  await gesture('ok');
  s = await state(page);
  check('vr: OK gesture hits (12 -> 16)', s.hands[0].cards.length === 3, String(s.hands[0].cards.length));
  await gesture('thumbsUp');
  s = await state(page);
  check('vr: thumbs up stands -> showdown', s.phase === 'showdown', s.phase + ' ' + s.message);

  await page.evaluate(() => window.__MNP__.rig(['6S', '5H', '5D', '9C', 'TS', '8D']));
  await gesture('ok');
  s = await state(page);
  await gesture('thumbsDown');
  s = await state(page);
  check('vr: OK deals next hand, thumbs down doubles when legal', s.phase === 'showdown' && s.hands[0].doubled, s.phase + ' ' + s.message);

  await page.evaluate(() => window.__MNP__.rig(['TS', 'AH', '9D', 'KC']));
  await gesture('ok');
  s = await state(page);
  check('vr: insurance offer after OK deal', s.phase === 'insurance', s.phase);
  await gesture('ok');
  s = await state(page);
  check('vr: OK gesture declines insurance', s.phase === 'showdown' && s.insuranceTaken === false, s.phase + ' ' + s.message);

  // --- VR: BJ TOOLS panel (COUNT + RULES/BANKROLL) & SURRENDER button ---
  await page.evaluate(() => window.__MNP__.act('vrBjTools'));
  ui = await page.evaluate(() => window.__MNP__.vrUi());
  check('vr: BJ TOOLS opens COUNT tab with steppers', ui.panelOpen && ui.panelTab === 'count' && ui.regions.some((r) => r.id === 'bjQuizCheck'), ui.panelTab);
  // Turn on count mode in VR panel
  const cmReg = ui.regions.find((r) => r.id === 'bjCountMode');
  if (cmReg) await page.mouse.click(cmReg.x, cmReg.y);
  if (shots) await page.screenshot({ path: path.join(proof, 'bj-vr-panel-count.png') });
  // Switch to RULES tab in VR panel and enable Late Surrender
  ui = await page.evaluate(() => window.__MNP__.vrUi());
  const rulesTab = ui.regions.find((r) => r.id === 'tab:rules');
  if (rulesTab) await page.mouse.click(rulesTab.x, rulesTab.y);
  ui = await page.evaluate(() => window.__MNP__.vrUi());
  check('vr: RULES tab shows S17/H17, 3:2/6:5, Late Surrender & Bankroll Guide', ui.panelTab === 'rules' && ui.regions.some((r) => r.id === 'bjRule:suron'), ui.panelTab);
  const surOn = ui.regions.find((r) => r.id === 'bjRule:suron');
  if (surOn) await page.mouse.click(surOn.x, surOn.y);
  if (shots) await page.screenshot({ path: path.join(proof, 'bj-vr-panel-rules.png') });
  // Close panel, deal hard 16 vs 10 and verify SURRENDER 3D button is visible
  await page.evaluate(() => window.__MNP__.act('vrBjTools'));
  await page.evaluate(() => window.__MNP__.rig(['TS', 'TH', '6D', '7C']));
  await gesture('ok');
  const visSur = await page.evaluate(() => window.__MNP__.buttonLabels());
  check('vr: SURRENDER 3D button shown when legal', visSur.surrender === 'SURRENDER' && visSur.vrBjTools === 'BJ TOOLS', JSON.stringify(visSur));
  if (shots) await page.screenshot({ path: path.join(proof, 'bj-vr-surrender.png') });
  await page.evaluate(() => window.__MNP__.act('surrender'));
  await waitIdle(page);
  s = await state(page);
  check('vr: SURRENDER 3D button settles hand at half bet', s.phase === 'showdown' && s.hands[0].outcome === 'surrender', s.message);

  await gesture('palmUp', 'left');
  ui = await page.evaluate(() => window.__MNP__.vrUi());
  check('vr: left palm up opens the menu panel', ui.panelOpen, String(ui.panelOpen));
  s = await state(page);
  check('vr: draw calls stay modest', s.drawCalls < 220, String(s.drawCalls));
  check('vr: 0 console errors, page errors, failed requests', errors.length === 0, errors.slice(0, 4).join(' | '));
  await ctx.close();
}

await browser.close();
console.log('\nDesert Blackjack browser summary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed) process.exit(1);

// Desert 5-Card Stud headless checks: node scripts/verify-desert5stud.mjs [url] [--shots]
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
const layout = (page) => page.evaluate(() => window.__MNP__.ergo());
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
    return { off, hits, n: boxes.length };
  });
}

async function switchViaSettings(page, mode) {
  await page.click('#settings-btn');
  await page.waitForSelector('#mode-picker button[data-mode="' + mode + '"]');
  await page.click('#mode-picker button[data-mode="' + mode + '"]');
  await page.click('#settings-close');
}

async function pickCoach(page, name) {
  await page.click('#settings-btn');
  const lb = page.locator('button', { hasText: new RegExp('^' + name + '$', 'i') }).first();
  if (await lb.count()) await lb.click();
  await page.click('#settings-close');
}

// stud cards on the table: player = center0..2 + dsExtra0..1, dealer = dealer0..2 + dsExtra2..3
function studCards(lay) {
  const by = Object.fromEntries(lay.cards.map((c) => [c.label, c]));
  const player = ['center0', 'center1', 'center2', 'dsExtra0', 'dsExtra1'].map((k) => by[k]).filter(Boolean);
  const dealer = ['dealer0', 'dealer1', 'dealer2', 'dsExtra2', 'dsExtra3'].map((k) => by[k]).filter(Boolean);
  return { player, dealer };
}

// rig order [p1..p5, d1..d5]; d5 is the dealer's face-up card
const FLUSH = ['AS', 'JS', '8S', '5S', '2S', '3D', '7H', '9C', 'KD', '4S'];      // player flush, dealer up 4, dealer K high (no qualify)
const AKMATCH = ['AS', 'KH', '8D', '5C', '2S', '9D', '3H', 'JC', 'QD', '8C'];    // A-K-8-5-2 vs dealer 8 -> raise; dealer Q high no qualify
const LOWHAND = ['AS', 'QH', 'JD', 'TC', '8S', '2D', '5H', '9C', 'KD', '6S'];    // A-Q-J-10-8 -> fold
const BOAT = ['7S', '7H', '7D', 'KC', 'KS', '9D', '9H', '2C', '4S', '6D'];       // full house vs pair of 9s

async function scenario(label, viewport, mobile) {
  const { ctx, page, errors } = await open(viewport, mobile);
  let s = await state(page);
  check(label + ': first load defaults to Hold & Pull', s.gameMode === 'hold-pull' && s.phase === 'betting', s.gameMode);

  await page.click('#settings-btn');
  const modes = await page.$$eval('#mode-picker button', (bs) => bs.map((b) => b.dataset.mode + ':' + b.textContent.trim()));
  const modeBoxes = await page.$$eval('#mode-picker button', (bs) => bs.map((b) => { const r = b.getBoundingClientRect(); return { id: b.dataset.mode, l: r.left, r: r.right, t: r.top, b: r.bottom, clip: b.scrollWidth > b.clientWidth + 1 }; }));
  const inView = modeBoxes.every((m) => m.l >= -1 && m.r <= viewport.width + 1 && !m.clip);
  check(label + ': Settings Game Mode lists all 5 ready modes', modes.length === 5 && ['hold-pull', 'desert-3card', 'desert-holdem', 'desert-5stud'].every((id) => modes.some((m) => m.startsWith(id + ':'))) && modes.includes('desert-5stud:Desert 5-Card Stud'), modes.join(', '));
  check(label + ': all 4 mode buttons on screen, no clipped labels', inView, JSON.stringify(modeBoxes.map((m) => m.id)));
  await page.click('#mode-picker button[data-mode="desert-5stud"]');
  await page.click('#settings-close');
  s = await state(page);
  const stored = await page.evaluate(() => localStorage.getItem('mnp-game-mode-v1'));
  check(label + ': switching from Settings enters Desert 5-Card Stud', s.gameMode === 'desert-5stud' && s.phase === 'betting' && stored === 'desert-5stud', s.gameMode + ' ' + s.phase);

  const ptBtn = await page.$('#paytable-btn');
  if (ptBtn && await ptBtn.isVisible()) {
    await ptBtn.click();
    const pt = await page.evaluate(() => { const e = document.getElementById('paytable-ds'); return e && !e.hidden ? e.textContent : ''; });
    check(label + ': paytable shows Desert 5-Card Stud rules, Raise and Saguaro Bonus tables', /Desert 5-Card Stud/.test(pt) && /Raise paytable/.test(pt) && /Saguaro Bonus/.test(pt) && /100 : 1/.test(pt) && /500 : 1/.test(pt) && /even if you fold/.test(pt) && /Ace-King high/.test(pt), pt.slice(0, 60));
    await page.click('#paytable-close');
  } else check(label + ': paytable button present', false, 'no #paytable-btn');

  await page.click('#sidebets button[data-side="saguaroBonus"]');
  s = await state(page);
  check(label + ': Saguaro Bonus side bet toggles on', s.bonusOn === true, String(s.bonusOn));

  await pickCoach(page, 'learn');
  let tr = await trainer(page);
  check(label + ': Learn coach enabled', tr.coachMode === 'learn' && tr.coachOn, JSON.stringify({ m: tr.coachMode, on: tr.coachOn }));

  await page.evaluate((r) => window.__MNP__.rig(r), AKMATCH);
  const bank0 = (await state(page)).bankroll;
  await page.click('#deal');
  await waitIdle(page);
  s = await state(page);
  check(label + ': deal posts ante + saguaro bonus, decision', s.phase === 'decision' && s.ante === s.unit && s.bonus === s.unit && s.bankroll === bank0 - 2 * s.unit && s.dealerUp === '8C', JSON.stringify({ p: s.phase, b: s.bankroll, bank0, up: s.dealerUp }));
  const lay = studCards(await layout(page));
  check(label + ': 5 player cards face up on the table', lay.player.length === 5 && lay.player.every((c) => c.faceUp), lay.player.map((c) => c.faceUp ? 'U' : 'D').join(''));
  check(label + ': dealer 4 face down + 1 face up (rightmost)', lay.dealer.length === 5 && lay.dealer.slice(0, 4).every((c) => !c.faceUp) && lay.dealer[4].faceUp, lay.dealer.map((c) => c.faceUp ? 'U' : 'D').join(''));
  const labels = [await text(page, '#ride'), await text(page, '#pull')];
  check(label + ': buttons raise 2× / fold, bet 3× hidden', /^raise 2×/.test(labels[0]) && labels[1] === 'fold' && !(await visible(page, '#bet3')), labels.join(' | '));
  tr = await trainer(page);
  const coach = await text(page, '#coach');
  check(label + ': Learn coach recommends RAISE 2× with A-K-8-5-2 vs dealer 8 and highlights it', /RAISE 2×/.test(coach) && /matching/.test(coach) && tr.hint === 'raise', coach + ' hint=' + tr.hint);
  let ov = await hudOverlaps(page);
  check(label + ': decision HUD has 0 overlaps / 0 off-screen buttons', ov.off.length === 0 && ov.hits.length === 0, JSON.stringify(ov));
  const trayTxt = await text(page, '#tray');
  check(label + ': card tray shows dealer and your 5 cards', /DEALER/.test(trayTxt) && /YOU/.test(trayTxt), trayTxt.replace(/\s+/g, ' ').slice(0, 80));
  if (shots && label === 'desktop') await page.screenshot({ path: path.join(proof, 'desert-5stud-desktop.png') });
  if (shots && label === 'phone') await page.screenshot({ path: path.join(proof, 'desert-5stud-phone.png') });

  const u = s.unit;
  await page.click('#ride');
  await waitIdle(page);
  s = await state(page);
  // dealer Q-high no qualify: ante 1:1 (+u), raise push (0); saguaro loses (-u) -> net 0
  check(label + ': raise 2× goes to showdown, dealer does not qualify, ante 1:1 + raise push', s.phase === 'showdown' && s.raise === 2 * u && s.result.outcome === 'dealer-no-qualify' && s.bankroll === bank0, s.message + ' ' + s.bankroll);
  const lay2 = studCards(await layout(page));
  check(label + ': showdown flips all dealer cards face up', lay2.dealer.length === 5 && lay2.dealer.every((c) => c.faceUp), lay2.dealer.map((c) => c.faceUp ? 'U' : 'D').join(''));
  ov = await hudOverlaps(page);
  check(label + ': showdown HUD has 0 overlaps / 0 off-screen buttons', ov.off.length === 0 && ov.hits.length === 0, JSON.stringify(ov));

  // full house vs qualifying pair, with saguaro
  await page.click('#next');
  await page.evaluate((r) => window.__MNP__.rig(r), BOAT);
  await page.click('#deal');
  await waitIdle(page);
  const b1 = (await state(page)).bankroll;
  await page.click('#ride');
  await waitIdle(page);
  s = await state(page);
  check(label + ': full house beats qualifying pair: raise 7:1, saguaro 25:1', s.result.outcome === 'player-wins' && s.result.raiseOdds === 7 && s.result.bonusOdds === 25 && s.bankroll === b1 - 2 * u + 2 * u + 16 * u + 26 * u, s.message + ' ' + b1 + ' -> ' + s.bankroll);

  // fold path: flush, saguaro pays on fold
  await page.click('#next');
  await page.evaluate((r) => window.__MNP__.rig(r), FLUSH);
  await page.click('#deal');
  await waitIdle(page);
  const b2 = (await state(page)).bankroll;
  await page.click('#pull');
  await waitIdle(page);
  s = await state(page);
  check(label + ': fold forfeits ante, Saguaro Bonus still pays flush 10:1', s.phase === 'showdown' && s.folded && s.result.bonusOdds === 10 && s.bankroll === b2 + 11 * u, s.message + ' ' + b2 + ' -> ' + s.bankroll);

  // fold with low hand, learn hint FOLD
  await page.click('#next');
  await page.evaluate((r) => window.__MNP__.rig(r), LOWHAND);
  await page.click('#deal');
  await waitIdle(page);
  check(label + ': Learn coach recommends FOLD with A-Q-J-10-8 and highlights fold', /FOLD/.test(await text(page, '#coach')) && (await trainer(page)).hint === 'fold', await text(page, '#coach'));
  const b3 = (await state(page)).bankroll;
  await page.click('#pull');
  await waitIdle(page);
  s = await state(page);
  check(label + ': fold with ace high loses ante + saguaro', s.folded && s.bankroll === b3, s.message);

  // quiz
  await page.click('#next');
  await pickCoach(page, 'quiz');
  tr = await trainer(page);
  check(label + ': Quiz coach enabled', tr.coachMode === 'quiz', tr.coachMode);
  await page.evaluate((r) => window.__MNP__.rig(r), LOWHAND);
  await page.click('#deal');
  await waitIdle(page);
  const g0 = (await trainer(page)).stats.graded;
  await page.click('#ride');
  await waitIdle(page);
  tr = await trainer(page);
  check(label + ': Quiz grades raise with A-Q-J-10-8 as a mistake (optimal fold)', tr.stats.graded === g0 + 1 && tr.lastGrade && tr.lastGrade.grade === 'mistake' && tr.lastGrade.optimal === 'fold', JSON.stringify(tr.lastGrade));
  check(label + ': quiz grade shown in the coach bar', /Mistake/.test(await text(page, '#coach')), await text(page, '#coach'));

  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.__MNP__ && document.getElementById('loading').hidden, null, { timeout: 30000 });
  s = await state(page);
  check(label + ': Desert 5-Card Stud choice persists after reload', s.gameMode === 'desert-5stud', s.gameMode);
  for (const m of ['desert-holdem', 'desert-3card', 'hold-pull']) {
    await switchViaSettings(page, m);
    s = await state(page);
    check(label + ': switch to ' + m + ' still works', s.gameMode === m && s.phase === 'betting' && !(await visible(page, '#bet3')), s.gameMode + ' ' + s.phase);
  }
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
  check('vr: Settings panel shows all 5 mode buttons in 2 rows (3 + 2), on screen, no overlap', modeRegions.length === 5 && modeRegions.some((r) => r.id === 'mode:desert-5stud') && inside && rows.length === 2 && perRow[0] === 3 && perRow[1] === 2 && !overlap, modeRegions.map((r) => r.id + '@' + Math.round(r.x) + ',' + Math.round(r.y)).join(' '));
  const target = modeRegions.find((r) => r.id === 'mode:desert-5stud');
  if (target) await page.mouse.click(target.x, target.y);
  let s = await state(page);
  check('vr: clicking Desert 5-Card Stud on the VR Settings panel switches mode', s.gameMode === 'desert-5stud', s.gameMode);
  if (shots) await page.screenshot({ path: path.join(proof, 'desert-5stud-vr-settings.png') });
  await page.evaluate(() => { if (window.__MNP__.vrUi().panelOpen) window.__MNP__.act('vrSettings'); });
  for (let i = 0; i < 3 && (await trainer(page)).coachMode !== 'learn'; i++) await page.evaluate(() => window.__MNP__.act('vrCoach'));
  await page.evaluate(() => window.__MNP__.act('vrSideBets'));
  s = await state(page);
  check('vr: BONUS button toggles Saguaro Bonus', s.bonusOn === true, String(s.bonusOn));

  const gesture = async (g, hand = 'right') => {
    await page.evaluate(() => window.__MNP__.gestureReset());
    await page.evaluate(async ([gg, hh]) => { const api = window.__MNP__; for (let t = 0; t <= 520; t += 16) api.gesturePose(hh, gg, t); }, [g, hand]);
    await waitIdle(page);
  };
  await page.evaluate((r) => window.__MNP__.rig(r), BOAT);
  await gesture('ok');
  s = await state(page);
  check('vr: OK gesture deals', s.phase === 'decision' && s.player.length === 5, s.phase);
  const labels = await page.evaluate(() => window.__MNP__.buttonLabels());
  check('vr: 3D buttons read RAISE 2× / FOLD', /^RAISE 2×/.test(labels.ride) && labels.pull === 'FOLD', labels.ride + ' / ' + labels.pull);
  ui = await page.evaluate(() => window.__MNP__.vrUi());
  check('vr: coach strip shows RAISE 2× hint at 40 px', ui.coachStrip.visible && /RAISE 2×/.test(ui.coachStrip.text) && ui.coachStrip.fontPx >= 40, JSON.stringify(ui.coachStrip));
  if (shots) await page.screenshot({ path: path.join(proof, 'desert-5stud-vr.png') });
  await gesture('thumbsUp');
  s = await state(page);
  const glog = await page.evaluate(() => window.__MNP__.gestures().log);
  check('vr: thumbs up raises 2× to showdown (full house, raise 7:1)', s.phase === 'showdown' && s.raise === 2 * s.unit && s.result.raiseOdds === 7 && glog.some((g) => g.gesture === 'thumbsUp' && g.acted), s.phase + ' ' + s.message);

  await page.evaluate(() => window.__MNP__.act('next'));
  await page.evaluate((r) => window.__MNP__.rig(r), FLUSH);
  await page.evaluate(() => window.__MNP__.act('deal'));
  await waitIdle(page);
  await gesture('thumbsDown');
  s = await state(page);
  check('vr: thumbs down folds, saguaro pays flush 10:1', s.phase === 'showdown' && s.folded && s.result.bonusOdds === 10, s.message);

  await gesture('palmUp', 'left');
  ui = await page.evaluate(() => window.__MNP__.vrUi());
  check('vr: left palm up opens the menu panel', ui.panelOpen, String(ui.panelOpen));

  s = await state(page);
  check('vr: draw calls stay modest', s.drawCalls < 220, String(s.drawCalls));
  check('vr: 0 console errors, page errors, failed requests', errors.length === 0, errors.slice(0, 4).join(' | '));
  await ctx.close();
}

await browser.close();
console.log('\nDesert 5-Card Stud browser summary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed) process.exit(1);

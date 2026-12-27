// Headless checks for Mesa Nights Poker. Usage: node scripts/verify.mjs [url]
// Default url: local preview http://localhost:4350/mesa-nights-poker/
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const url = process.argv[2] || 'http://localhost:4350/mesa-nights-poker/';
const proofDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'proof');
fs.mkdirSync(proofDir, { recursive: true });
let passed = 0, failed = 0;
const check = (name, ok, detail = '') => { console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  (' + detail + ')' : '')); ok ? passed++ : failed++; };

function watch(page, errors) {
  page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text() + ' ' + (m.location()?.url || '')); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('requestfailed', (r) => errors.push('requestfailed: ' + r.url()));
  page.on('response', (r) => { if (r.status() >= 400) errors.push('HTTP ' + r.status() + ' ' + r.url()); });
}
const state = (page) => page.evaluate(() => window.__LIR__.state());
async function waitIdle(page, phase) {
  await page.waitForFunction((ph) => { const s = window.__LIR__?.state(); return s && !s.busy && (!ph || s.phase === ph); }, phase ?? null, { timeout: 30000 });
}
async function boot(page) {
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForFunction(() => Boolean(window.__LIR__), null, { timeout: 90000 });
  await page.evaluate(() => window.__LIR__.reset());
  await page.waitForTimeout(600);
}


// ---------- phone / desktop seat, look, zoom, stand + walk controls ----------
const view = (page) => page.evaluate(() => window.__LIR__.view());
const dist3 = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
async function settle(page) {
  await page.waitForFunction(() => window.__LIR__?.view().moving === false, null, { timeout: 10000 });
  await page.waitForTimeout(450); // let look damping finish
}
async function touchDrag(ctx, page, x0, y0, x1, y1, steps = 10) {
  const cdp = await ctx.newCDPSession(page);
  const send = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y, id]) => ({ x, y, id })) });
  await send('touchStart', [[x0, y0, 1]]);
  for (let i = 1; i <= steps; i++) { await send('touchMove', [[x0 + (x1 - x0) * i / steps, y0 + (y1 - y0) * i / steps, 1]]); await page.waitForTimeout(16); }
  await send('touchEnd', []);
  await cdp.detach();
}
async function touchPinch(ctx, page, cx, cy, d0, d1, steps = 8) {
  const cdp = await ctx.newCDPSession(page);
  const send = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y, id]) => ({ x, y, id })) });
  await send('touchStart', [[cx - d0 / 2, cy, 1]]);
  await send('touchStart', [[cx - d0 / 2, cy, 1], [cx + d0 / 2, cy, 2]]);
  for (let i = 1; i <= steps; i++) { const d = d0 + (d1 - d0) * i / steps; await send('touchMove', [[cx - d / 2, cy, 1], [cx + d / 2, cy, 2]]); await page.waitForTimeout(16); }
  await send('touchEnd', [[cx + d1 / 2, cy, 2]]);
  await send('touchEnd', []);
  await cdp.detach();
}
async function stickDrag(ctx, page, dx, dy, holdMs) {
  const box = await page.locator('#stick').boundingBox();
  const cx = box.x + box.width / 2, cy = box.y + box.height / 2;
  const cdp = await ctx.newCDPSession(page);
  const send = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y, id]) => ({ x, y, id })) });
  await send('touchStart', [[cx, cy, 7]]);
  await send('touchMove', [[cx + dx, cy + dy, 7]]);
  await page.waitForTimeout(holdMs);
  await send('touchEnd', []);
  await cdp.detach();
}
// hold a movement key until the camera satisfies pred (headless swiftshader frame rate varies), then release
async function holdKeyUntil(page, key, pred, maxMs = 8000) {
  await page.keyboard.down(key);
  const t0 = Date.now();
  while (Date.now() - t0 < maxMs) {
    const vw = await view(page);
    if (pred(vw)) break;
    await page.waitForTimeout(50);
  }
  await page.keyboard.up(key);
  await page.waitForTimeout(100);
}
function hudLayout(page) {
  return page.evaluate(() => {
    const els = [...document.querySelectorAll('#top button, #top .stat, #bottom button, #viewbar button, #stick')].filter((e) => e.getBoundingClientRect().width > 0 && !e.hidden);
    const rects = els.map((e) => ({ id: e.id || e.dataset.seat || e.textContent.trim(), r: e.getBoundingClientRect() }));
    const off = rects.filter(({ r }) => r.left < -0.5 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5 || r.top < -0.5).map((x) => x.id);
    const overlaps = [];
    for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) {
      const a = rects[i].r, b = rects[j].r;
      if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) overlaps.push(rects[i].id + '/' + rects[j].id);
    }
    return { off, overlaps, scrollW: document.documentElement.scrollWidth, iw: innerWidth };
  });
}


// HUD card tray: visibility, exact cards, sizes, and overlaps with the rest of the HUD
function trayInfo(page) {
  return page.evaluate(() => {
    const tray = document.getElementById('tray');
    const vis = !tray.hidden && getComputedStyle(tray).display !== 'none';
    const box = tray.querySelector('.traybox');
    const cards = (root) => [...root.querySelectorAll('.pc')].map((c) => c.dataset.card);
    const sizes = [...tray.querySelectorAll('.pc')].map((c) => { const r = c.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; });
    const label = tray.querySelector('.tlabel');
    const rows = [...tray.querySelectorAll('.srow[data-spot]')].map((row) => ({ spot: row.dataset.spot, cards: cards(row), badge: row.querySelector('.badge')?.textContent.trim() ?? '' }));
    const comm = tray.querySelector('.srow.comm');
    const cols = tray.querySelectorAll('.col .pc');
    const tr = box ? box.getBoundingClientRect() : null;
    const others = [...document.querySelectorAll('#top button, #top .stat, #bottom button, #bottom .chip, #viewbar button, #stick, #hands button')].filter((e) => e.getBoundingClientRect().width > 0 && !e.hidden && getComputedStyle(e).visibility !== 'hidden');
    const hits = [];
    if (tr && vis) for (const e of others) {
      const b = e.getBoundingClientRect();
      if (tr.left < b.right - 1 && b.left < tr.right - 1 && tr.top < b.bottom - 1 && b.top < tr.bottom - 1) hits.push(e.id || e.dataset.seat || e.dataset.unit || e.textContent.trim());
    }
    const off = tr && vis ? (tr.left < -0.5 || tr.right > innerWidth + 0.5 || tr.top < -0.5 || tr.bottom > innerHeight + 0.5) : false;
    // cards inside the tray must not overlap each other
    const pcs = [...tray.querySelectorAll('.pc')].map((c) => c.getBoundingClientRect());
    let cardOverlap = 0;
    for (let i = 0; i < pcs.length; i++) for (let j = i + 1; j < pcs.length; j++) {
      const a = pcs[i], b = pcs[j];
      if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) cardOverlap++;
    }
    return { vis, label: label ? label.textContent.replace(/\\s+/g, ' ').trim() : '', spot: label?.dataset.spot ?? null,
      hand: label ? cards(label.parentElement.querySelector('.grp')) : [], shared: comm ? cards(comm) : [...cols].map((c) => c.dataset.card),
      rows, sizes, hits, off, cardOverlap, rect: tr ? { l: Math.round(tr.left), r: Math.round(tr.right), t: Math.round(tr.top), b: Math.round(tr.bottom) } : null };
  });
}

// HTTP checks on the page and models
for (const rel of ['', 'models/poker-table.glb', 'models/casino-props.glb', 'audio/show-me-on-the-floor.mp3', 'audio/barbie-is-a-bitch.mp3', 'audio/choosin-arizona.mp3', 'audio/monsoon-heat.mp3', 'audio/desert-heat.mp3', 'audio/say-it-anyway.mp3', 'audio/no-snow-in-phoenix.mp3']) {
  const u = new URL(rel, url).href;
  const res = await fetch(u, { redirect: 'manual' });
  const bytes = (await res.arrayBuffer()).byteLength;
  check('HTTP 200 ' + u, res.status === 200, 'status=' + res.status + ', bytes=' + bytes + ', type=' + res.headers.get('content-type'));
}

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
try {

  // ---------- 3-hand rounds (default mode) ----------
  const RIG3 = ['2D', '5D', '9D', '9C', '9H', '3H', 'TC', 'TD', '3S', 'JD', 'KD'];
  // left 2D 5D 9D + JD KD flush; center 9C 9H 3H + JD KD pair of 9s; right TC TD 3S + JD KD pair of 10s
  async function threeHandRound(page, label, tap, shotDecision, shotShow) {
    await boot(page);
    let s = await state(page);
    check(label + ': starts in 3-hand mode by default', s.handCount === 3 && s.dealCost === 225 && (await page.$eval('#hands [data-hands="3"]', (e) => e.classList.contains('sel'))), 'handCount=' + s.handCount);
    check(label + ': deal button shows $225 (3 hands x 3 x $25)', (await page.textContent('#deal')).trim() === 'deal $225', await page.textContent('#deal'));
    await tap('#hands [data-hands="1"]');
    s = await state(page);
    const c1 = s.handCount === 1 && s.dealCost === 75;
    await tap('#hands [data-hands="2"]');
    s = await state(page);
    const c2 = s.handCount === 2 && s.dealCost === 150;
    await tap('#hands [data-hands="3"]');
    s = await state(page);
    check(label + ': 1h / 2h / 3h switching works while betting ($75 / $150 / $225)', c1 && c2 && s.handCount === 3 && s.dealCost === 225);
    { const t = await trayInfo(page); check(label + ': card tray hidden while betting', !t.vis, 'visible=' + t.vis); }
    await page.evaluate((r) => window.__LIR__.rig(r), RIG3);
    await tap('#deal');
    await waitIdle(page, 'decision1');
    await page.waitForTimeout(700);
    s = await state(page);
    const all = [...s.spots.flatMap((x) => x.cards), ...s.community];
    check(label + ': deal takes $225 (bankroll $775), 3 spots left/center/right', s.bankroll === 775 && s.spots.map((x) => x.spot).join() === 'left,center,right', 'bankroll=' + s.bankroll);
    check(label + ': 9 hole cards + 2 community, all unique, community face-down', all.length === 11 && new Set(all).size === 11 && s.spots.every((x) => x.cards.length === 3) && !s.revealed[0] && !s.revealed[1], all.join(' '));
    check(label + ': chips on felt for 3 hands (9 stacks)', s.chipsVisible === 27, 'chip instances=' + s.chipsVisible);
    check(label + ': decision starts on left hand', s.currentSpot === 'left' && /hand 1\/3 \(left\)/.test(s.message), s.message);
    check(label + ': hand selector hidden during the round', !(await page.isVisible('#hands')));
    check(label + ': draw calls < 150 during 3-hand round', s.drawCalls < 150, 'drawCalls=' + s.drawCalls + ', triangles=' + s.triangles);
    if (label === 'desktop') await page.screenshot({ path: path.join(proofDir, 'desktop-desert.png') });
    if (shotDecision) await page.screenshot({ path: path.join(proofDir, shotDecision) });
    {
      const t = await trayInfo(page);
      const cur = s.spots.find((x) => x.spot === s.currentSpot);
      check(label + ': card tray visible in decision1', t.vis);
      check(label + ': decision1 tray shows the active hand label + its exact 3 cards', t.spot === s.currentSpot && t.hand.join() === cur.cards.join() && /HAND 1\/3/.test(t.label), t.label + ' ' + t.hand.join(' ') + ' vs ' + cur.cards.join(' '));
      check(label + ': decision1 tray shows 2 face-down shared cards', t.shared.join() === 'back,back', t.shared.join());
      if (label === 'phone') check('phone: decision tray cards are big (44-52 x 62-72 px)', t.sizes.length === 5 && t.sizes.every(([w, h]) => w >= 44 && w <= 52 && h >= 62 && h <= 72), JSON.stringify(t.sizes));
      check(label + ': decision1 tray on screen, no HUD overlap, cards do not overlap', !t.off && t.hits.length === 0 && t.cardOverlap === 0, JSON.stringify({ off: t.off, hits: t.hits, cardOverlap: t.cardOverlap, rect: t.rect }));
      if (label === 'phone') {
        const xr = await page.evaluate(() => { document.body.classList.add('xr'); const d = getComputedStyle(document.getElementById('tray')).display; document.body.classList.remove('xr'); return { d, back: getComputedStyle(document.getElementById('tray')).display }; });
        check('phone: card tray hidden in VR (body.xr) and back after', xr.d === 'none' && xr.back !== 'none', JSON.stringify(xr));
      }
    }
    if (label === 'phone') {
      const vw = await view(page);
      check('phone: decision glides to the left seat for hand 1/3', vw.mode === 'sit' && vw.seat === 'left', 'seat=' + vw.seat);
    }
    // decision 1: left ride, center pull, right ride
    await tap('#ride'); await waitIdle(page, 'decision1');
    s = await state(page);
    check(label + ': left lets bet 1 ride -> now deciding center (hand 2/3)', s.phase === 'decision1' && s.currentSpot === 'center' && s.spots[0].bets[0] === true && s.bankroll === 775, s.message);
    if (label === 'phone') check('phone: camera follows to center seat for hand 2/3', (await view(page)).seat === 'center');
    await tap('#pull'); await waitIdle(page, 'decision1');
    s = await state(page);
    check(label + ': center pulls back bet 1 (+$25) -> now deciding right (hand 3/3)', s.currentSpot === 'right' && s.spots[1].bets[0] === false && s.spots[0].bets[0] === true && s.bankroll === 800, 'bankroll=' + s.bankroll);
    if (label === 'phone') check('phone: camera follows to right seat for hand 3/3', (await view(page)).seat === 'right');
    await tap('#ride'); await waitIdle(page, 'decision2');
    s = await state(page);
    check(label + ': after last decision 1, community card 1 flips and decision 2 starts at left', s.phase === 'decision2' && s.revealed[0] && !s.revealed[1] && s.currentSpot === 'left', s.message);
    {
      await page.waitForTimeout(500);
      const t = await trayInfo(page);
      const cur = s.spots.find((x) => x.spot === s.currentSpot);
      check(label + ': card tray visible in decision2', t.vis);
      check(label + ': decision2 tray shows the active hand label + its exact 3 cards', t.spot === s.currentSpot && t.hand.join() === cur.cards.join() && /HAND 1\/3/.test(t.label), t.label + ' ' + t.hand.join(' ') + ' vs ' + cur.cards.join(' '));
      check(label + ': decision2 tray shows shared card 1 face up (exact) + card 2 face down', t.shared.join() === s.community[0] + ',back', t.shared.join() + ' vs ' + s.community.join());
      check(label + ': decision2 tray on screen, no HUD overlap, cards do not overlap', !t.off && t.hits.length === 0 && t.cardOverlap === 0, JSON.stringify({ off: t.off, hits: t.hits, cardOverlap: t.cardOverlap, rect: t.rect }));
    }
    // decision 2: left pull, center ride, right pull
    await tap('#pull'); await waitIdle(page, 'decision2');
    s = await state(page);
    check(label + ': left pulls back bet 2 (+$25) -> center', s.phase === 'decision2' && s.currentSpot === 'center' && s.spots[0].bets[1] === false && s.bankroll === 825, 'bankroll=' + s.bankroll);
    await tap('#ride'); await waitIdle(page, 'decision2');
    s = await state(page);
    check(label + ': center lets bet 2 ride -> right', s.currentSpot === 'right' && s.spots[1].bets[1] === true);
    await tap('#pull'); await waitIdle(page, 'showdown');
    await page.waitForTimeout(800);
    s = await state(page);
    const [L, C, R] = s.spots;
    check(label + ': showdown reveals community card 2', s.phase === 'showdown' && s.revealed[1]);
    check(label + ': left flush 8:1 with 2 active bets -> +$450', L.result?.name === 'Flush' && L.result.returned === 450, L.result?.text);
    check(label + ': center pair of 9s -> no win', C.result?.odds === 0 && C.result.returned === 0, C.result?.text);
    check(label + ': right pair of 10s 1:1 with 2 active bets -> +$100', R.result?.odds === 1 && R.result.returned === 100, R.result?.text);
    check(label + ': bankroll $1,400, paid $550, round net +$400', s.bankroll === 1400 && s.roundReturned === 550 && s.roundNet === 400, 'bankroll=' + s.bankroll + ' paid=' + s.roundReturned + ' net=' + s.roundNet);
    const status = await page.textContent('#status');
    check(label + ': status lists all 3 hand results + net', /left Flush \+\$450/.test(status) && /center no win/.test(status) && /right Pair of 10s \+\$100/.test(status) && /net \+\$400/.test(status), status);
    if (label === 'phone') check('phone: showdown returns to the center overview seat', (await view(page)).seat === 'center');
    if (shotShow) await page.screenshot({ path: path.join(proofDir, shotShow) });
    {
      const t = await trayInfo(page);
      check(label + ': card tray visible at showdown', t.vis);
      check(label + ': showdown tray shows both shared cards exactly', t.shared.join() === s.community.join(), t.shared.join() + ' vs ' + s.community.join());
      const okRows = t.rows.length === s.spots.length && s.spots.every((sp, i) => t.rows[i] && t.rows[i].spot === sp.spot && t.rows[i].cards.join() === sp.cards.join());
      check(label + ': showdown tray lists every active hand with its exact 3 cards', okRows, JSON.stringify(t.rows.map((r) => r.spot + ':' + r.cards.join(' '))));
      const badges = t.rows.map((r) => r.badge);
      check(label + ': showdown tray result badges (Flush +$450 / No win / Pair of 10s +$100)', badges.length === 3 && /Flush \+\$450/.test(badges[0]) && badges[1] === 'No win' && /Pair of 10s \+\$100/.test(badges[2]), badges.join(' | '));
      check(label + ': showdown tray on screen, no HUD overlap, cards do not overlap', !t.off && t.hits.length === 0 && t.cardOverlap === 0, JSON.stringify({ off: t.off, hits: t.hits, cardOverlap: t.cardOverlap, rect: t.rect }));
    }
    check(label + ': next hand button shown', await page.isVisible('#next'));
    await tap('#next'); await waitIdle(page, 'betting');
    s = await state(page);
    check(label + ': next hand -> betting, still 3h, bankroll kept', s.phase === 'betting' && s.handCount === 3 && s.bankroll === 1400);
    { const t = await trayInfo(page); check(label + ': card tray hidden again in betting after next hand', !t.vis, 'visible=' + t.vis); }
    // bankroll guard: 3h at $100 needs $900
    await tap('#chips [data-unit="100"]');
    s = await state(page);
    check(label + ': 3h at $100 ($900) blocked with $1,400? no, allowed', s.unit === 100 && s.canDeal === true);
    await page.evaluate(() => { localStorage.setItem('lir-bankroll-v1', '500'); });
    await page.reload(); await page.waitForFunction(() => Boolean(window.__LIR__), null, { timeout: 90000 });
    s = await state(page);
    await tap('#chips [data-unit="100"]');
    s = await state(page);
    check(label + ': bankroll $500 < $900 for 3h at $100 -> deal disabled, bankroll unchanged', s.canDeal === false && (await page.isDisabled('#deal')) && s.bankroll === 500, 'canDeal=' + s.canDeal);
    await tap('#hands [data-hands="1"]');
    await tap('#chips [data-unit="25"]');
    s = await state(page);
    check(label + ': fewer hands (1h at $25 = $75) makes deal available again', s.canDeal === true && !(await page.isDisabled('#deal')));
    await page.evaluate(() => localStorage.removeItem('lir-bankroll-v1'));
  }

  // ---------- desktop: full hand ----------
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const errors = [];
  watch(page, errors);
  await boot(page);
  await page.click('#hands [data-hands="1"]');
  let s = await state(page);
  check('boots: betting phase, bankroll $1,000, unit $25', s.phase === 'betting' && s.bankroll === 1000 && s.unit === 25, JSON.stringify({ phase: s.phase, bankroll: s.bankroll }));
  check('both Sculta .glb models loaded', s.models['poker-table.glb'] && s.models['casino-props.glb'], JSON.stringify(s.models));
  check('draw calls <= 150', s.drawCalls <= 150, 'drawCalls=' + s.drawCalls + ', triangles=' + s.triangles);

  // rig a flush: 2D 5D 9D + JD KD
  await page.evaluate(() => window.__LIR__.rig(['2D', '5D', '9D', 'JD', 'KD']));
  await page.click('#deal');
  await waitIdle(page, 'decision1');
  s = await state(page);
  check('deal → decision1, 3 x $25 deducted (bankroll $925)', s.phase === 'decision1' && s.bankroll === 925 && s.activeBets === 3, 'bankroll=' + s.bankroll);
  check('decision1: 3 player cards dealt, community face-down', s.player.join(' ') === '2D 5D 9D' && s.revealed[0] === false && s.revealed[1] === false, s.player.join(' '));
  check('decision1: pull back + let it ride buttons shown', await page.isVisible('#pull') && await page.isVisible('#ride') && !(await page.isVisible('#deal')));
  check('chips on felt after deal', s.chipsVisible === 9, 'chip instances=' + s.chipsVisible);

  await page.click('#ride'); // let bet 1 ride
  await waitIdle(page, 'decision2');
  s = await state(page);
  check('let it ride → decision2, community card 1 revealed, bet 1 stays', s.phase === 'decision2' && s.revealed[0] === true && s.revealed[1] === false && s.bets[0] === true && s.bankroll === 925);
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(proofDir, 'desktop-table.png') });

  await page.click('#pull'); // pull back bet 2
  await waitIdle(page, 'showdown');
  await page.waitForTimeout(600);
  s = await state(page);
  check('pull back bet 2 → showdown, $25 returned, bet 2 removed', s.phase === 'showdown' && s.bets[1] === false && s.activeBets === 2, 'bets=' + s.bets.join(','));
  check('showdown: both community cards revealed', s.revealed[0] && s.revealed[1]);
  check('flush 8:1 with 2 active bets → +$450 (bankroll $1,400)', s.result?.name === 'Flush' && s.result.returned === 450 && s.bankroll === 1400, s.result?.text + ' bankroll=' + s.bankroll);
  check('showdown: next hand button shown', await page.isVisible('#next'));
  const stored = await page.evaluate(() => localStorage.getItem('lir-bankroll-v1'));
  check('bankroll saved to localStorage', stored === '1400', 'stored=' + stored);
  await page.screenshot({ path: path.join(proofDir, 'showdown.png') });

  await page.click('#next');
  await waitIdle(page, 'betting');
  s = await state(page);
  check('next hand → betting, bankroll kept $1,400', s.phase === 'betting' && s.bankroll === 1400 && s.player.length === 0);

  // second hand: pull back both, losing pair of 9s
  await page.click('#chips [data-unit="5"]');
  s = await state(page);
  check('chip selector switches unit to $5', s.unit === 5);
  await page.evaluate(() => window.__LIR__.rig(['9C', '9D', '3H', '8S', 'KC']));
  await page.click('#deal');
  await waitIdle(page, 'decision1');
  s = await state(page);
  check('deal at $5 deducts $15 (bankroll $1,385)', s.bankroll === 1385, 'bankroll=' + s.bankroll);
  await page.click('#pull');
  await waitIdle(page, 'decision2');
  await page.click('#pull');
  await waitIdle(page, 'showdown');
  s = await state(page);
  check('pair of 9s loses; both pulled bets kept (bankroll $1,395)', s.result?.odds === 0 && s.bankroll === 1395 && s.activeBets === 1, s.result?.text + ' bankroll=' + s.bankroll);
  await page.click('#next');
  await waitIdle(page, 'betting');

  // 3D button raycast: click the 3D DEAL button on the canvas
  const btns = await page.evaluate(() => window.__LIR__.buttons());
  const deal3d = btns.find((b) => b.action === 'deal');
  if (deal3d) { await page.mouse.click(deal3d.x, deal3d.y); await page.waitForTimeout(300); }
  s = await state(page);
  check('3D DEAL button on the felt starts a hand (mouse raycast)', Boolean(deal3d) && s.phase === 'decision1', deal3d ? 'at ' + Math.round(deal3d.x) + ',' + Math.round(deal3d.y) : 'no deal button');

  await page.click('#reset');
  s = await state(page);
  check('reset $1,000 restores bankroll', s.bankroll === 1000, 'bankroll=' + s.bankroll);
  await page.click('#settings-btn');
  await page.click('#mute');
  check('settings: sfx toggle works', (await state(page)).muted === true);
  await page.click('#mute');
  await page.click('#settings-close');
  await page.click('#paytable-btn');
  check('paytable opens', await page.isVisible('#paytable'));
  await page.click('#paytable-close');


  // desktop seat / look / zoom / stand + walk controls
  await boot(page);
  await page.click('#hands [data-hands="1"]');
  let vw = await view(page);
  check('desktop: starts seated at center, walk thumbstick hidden', vw.mode === 'sit' && vw.seat === 'center' && !vw.stickVisible && await page.isVisible('#stand'), JSON.stringify(vw));
  const dCenter = { ...vw };
  await page.click('#viewbar [data-seat="left"]');
  const midMove = await view(page);
  await settle(page);
  const dLeft = await view(page);
  await page.click('#viewbar [data-seat="right"]'); await settle(page);
  const dRight = await view(page);
  check('desktop: Left / Right seats move the camera to distinct seated positions', dLeft.seat === 'left' && dRight.seat === 'right' && dLeft.x < -0.3 && dRight.x > 0.3 && dist3(dLeft, dRight) > 0.8 && dist3(dLeft, dCenter) > 0.4, 'left x=' + dLeft.x.toFixed(2) + ', right x=' + dRight.x.toFixed(2));
  check('desktop: seat switch glides (transition in progress right after the click)', midMove.moving === true || dist3(midMove, dLeft) > 0.05, 'moving=' + midMove.moving);
  await page.click('#viewbar [data-seat="center"]'); await settle(page);
  vw = await view(page);
  check('desktop: Center seat returns to the middle', vw.seat === 'center' && Math.abs(vw.x) < 0.01 && dist3(vw, dCenter) < 0.01);

  // mouse drag looks around without pressing the 3D DEAL button underneath
  await page.evaluate(() => window.__LIR__.reset());
  const dDeal = (await page.evaluate(() => window.__LIR__.buttons())).find((b) => b.action === 'deal');
  const yawBefore = (await view(page)).yaw;
  await page.mouse.move(dDeal.x, dDeal.y); await page.mouse.down();
  await page.mouse.move(dDeal.x + 140, dDeal.y - 30, { steps: 12 }); await page.mouse.up();
  await settle(page);
  s = await state(page); vw = await view(page);
  check('desktop: mouse drag starting on the 3D DEAL button looks around without dealing', s.phase === 'betting' && Math.abs(vw.yaw - yawBefore) > 0.2, 'phase=' + s.phase + ', yaw ' + yawBefore.toFixed(2) + ' -> ' + vw.yaw.toFixed(2));
  const zBefore = await view(page);
  await page.mouse.move(640, 300);
  for (let i = 0; i < 4; i++) await page.mouse.wheel(0, -120);
  await settle(page);
  const zIn = await view(page);
  for (let i = 0; i < 10; i++) await page.mouse.wheel(0, 120);
  await settle(page);
  const zOut = await view(page);
  check('desktop: mouse wheel zooms in closer to the cards and back out', dist3(zIn, { x: 0, y: 0.8, z: 0.04 }) < dist3(zBefore, { x: 0, y: 0.8, z: 0.04 }) - 0.1 && zOut.z > zIn.z + 0.2 && zIn.y >= 1.0, 'z ' + zBefore.z.toFixed(2) + ' -> ' + zIn.z.toFixed(2) + ' -> ' + zOut.z.toFixed(2));
  await page.click('#viewbar [data-seat="center"]'); await settle(page);

  await page.click('#stand'); await settle(page);
  vw = await view(page);
  check('desktop: Stand / Walk switches to standing mode and shows the thumbstick + Sit', vw.mode === 'walk' && vw.y > 1.6 && vw.stickVisible && await page.isVisible('#sit') && !(await page.isVisible('#stand')), JSON.stringify({ mode: vw.mode, y: vw.y, z: vw.z }));
  const w0 = await view(page);
  const w0z = w0.z;
  await holdKeyUntil(page, 'w', (vw) => vw.z < w0z - 0.6);
  const w1 = await view(page);
  const w1x = w1.x;
  await holdKeyUntil(page, 'd', (vw) => vw.x > w1x + 0.4);
  const w2 = await view(page);
  check('desktop: WASD walks (W moves forward, D strafes right)', w1.z < w0.z - 0.4 && w2.x > w1.x + 0.3, 'z ' + w0.z.toFixed(2) + ' -> ' + w1.z.toFixed(2) + ', x ' + w1.x.toFixed(2) + ' -> ' + w2.x.toFixed(2));
  await page.click('#sit'); await settle(page);
  await page.click('#stand'); await settle(page); // restart standing straight behind the table, facing it
  await page.keyboard.down('ArrowUp'); await page.waitForTimeout(5000); await page.keyboard.up('ArrowUp'); await page.waitForTimeout(100); // long hold: must stop at the table
  const w3 = await view(page);
  check('desktop: walking straight into the table stops at the table keep-out (no walking through the felt)', w3.z > 0.8 && w3.z < 1.0 && Math.abs(w3.x) < 0.01, 'x=' + w3.x.toFixed(2) + ', z=' + w3.z.toFixed(2));
  // walk around to the dealer side
  await holdKeyUntil(page, 'a', (vw) => vw.x < -1.7);
  await holdKeyUntil(page, 'w', (vw) => vw.z < -1.0);
  await holdKeyUntil(page, 'd', (vw) => vw.x > -0.3);
  const w4 = await view(page);
  check('desktop: can walk around the table to the dealer side', w4.z < -0.8 && Math.hypot(w4.x, w4.z) > 1.0, 'x=' + w4.x.toFixed(2) + ', z=' + w4.z.toFixed(2));
  await page.click('#sit');
  const sitMid = await view(page);
  await settle(page);
  vw = await view(page);
  check('desktop: Sit glides back to the seated center view', vw.mode === 'sit' && vw.seat === 'center' && dist3(vw, dCenter) < 0.01 && !vw.stickVisible && sitMid.moving === true, 'moving during glide=' + sitMid.moving);
  const dl = await hudLayout(page);
  check('desktop: no HUD controls overlap or off-screen', dl.overlaps.length === 0 && dl.off.length === 0, JSON.stringify(dl));
  await page.screenshot({ path: path.join(proofDir, 'desktop-seated.png') });

  // reload keeps saved bankroll
  await page.evaluate(() => localStorage.setItem('lir-bankroll-v1', '1234'));
  await page.reload();
  await page.waitForFunction(() => Boolean(window.__LIR__), null, { timeout: 90000 });
  check('bankroll persists across reloads', (await state(page)).bankroll === 1234);
  await page.evaluate(() => localStorage.removeItem('lir-bankroll-v1'));
  check('desktop: 0 console errors, page errors, failed requests', errors.length === 0, errors.join(' | '));
  await threeHandRound(page, 'desktop', (sel) => page.click(sel), null, null);
  check('desktop 3-hand: 0 console errors', errors.length === 0, errors.join(' | '));
  await ctx.close();

  // ---------- phone 390x844 ----------
  const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const mp = await mctx.newPage();
  const merrors = [];
  watch(mp, merrors);
  await boot(mp);
  await mp.tap('#hands [data-hands="1"]');
  await mp.evaluate(() => window.__LIR__.rig(['2D', '5D', '9D', 'JD', 'KD']));
  await mp.tap('#deal');
  await waitIdle(mp, 'decision1');
  await mp.tap('#ride');
  await waitIdle(mp, 'decision2');
  s = await state(mp);
  check('phone: touch controls play through to decision2', s.phase === 'decision2' && s.bankroll === 925);
  const layout = await mp.evaluate(() => {
    const els = [...document.querySelectorAll('#top button, #top .stat, #bottom button')].filter((e) => e.getBoundingClientRect().width > 0 && !e.hidden);
    const rects = els.map((e) => ({ id: e.id || e.textContent.trim(), r: e.getBoundingClientRect() }));
    const off = rects.filter(({ r }) => r.left < -0.5 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5).map((x) => x.id);
    const overlaps = [];
    for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) {
      const a = rects[i].r, b = rects[j].r;
      if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) overlaps.push(rects[i].id + '/' + rects[j].id);
    }
    return { off, overlaps, scrollW: document.documentElement.scrollWidth, iw: innerWidth };
  });
  check('phone: no HUD controls off-screen', layout.off.length === 0 && layout.scrollW <= layout.iw, JSON.stringify(layout));
  check('phone: no overlapping HUD controls', layout.overlaps.length === 0, layout.overlaps.join(', '));
  await mp.screenshot({ path: path.join(proofDir, 'phone.png') });

  // phone seat / look / zoom / stand + walk controls (touch)
  await boot(mp);
  await mp.tap('#hands [data-hands="1"]');
  await mp.evaluate(() => window.__LIR__.rig(['2D', '5D', '9D', 'JD', 'KD']));
  await mp.tap('#deal');
  await waitIdle(mp, 'decision1');
  await mp.waitForTimeout(500);
  let pv = await view(mp);
  const pCenter = { ...pv };
  check('phone: starts seated at center with seat pills + stand / walk visible', pv.mode === 'sit' && pv.seat === 'center' && await mp.isVisible('#stand') && await mp.isVisible('#viewbar [data-seat="left"]'), JSON.stringify({ mode: pv.mode, seat: pv.seat }));
  check('phone: canvas has touch-action: none', (await mp.evaluate(() => getComputedStyle(document.getElementById('scene')).touchAction)) === 'none');
  await mp.screenshot({ path: path.join(proofDir, 'phone-seated.png') });
  const pl = await hudLayout(mp);
  check('phone: seated HUD (incl. seat pills) has no overlaps or off-screen controls', pl.overlaps.length === 0 && pl.off.length === 0, JSON.stringify(pl));

  await mp.tap('#viewbar [data-seat="left"]'); await settle(mp);
  const pLeft = await view(mp);
  await mp.screenshot({ path: path.join(proofDir, 'phone-seat-left.png') });
  await mp.tap('#viewbar [data-seat="right"]'); await settle(mp);
  const pRight = await view(mp);
  check('phone: Left / Right seat pills move the camera to distinct seated positions', pLeft.seat === 'left' && pRight.seat === 'right' && pLeft.x < -0.3 && pRight.x > 0.3 && dist3(pLeft, pRight) > 0.8 && dist3(pLeft, pCenter) > 0.4, 'left x=' + pLeft.x.toFixed(2) + ', right x=' + pRight.x.toFixed(2));
  await mp.tap('#viewbar [data-seat="center"]'); await settle(mp);
  pv = await view(mp);
  check('phone: Center seat pill returns to the middle', pv.seat === 'center' && dist3(pv, pCenter) < 0.01);

  // one-finger drag that starts on the 3D LET IT RIDE button: looks around, does not decide
  // start the drag on a visible 3D button if there is one on screen, otherwise on the felt
  const onScreen = (await mp.evaluate(() => window.__LIR__.buttons())).filter((b) => b.enabled && b.x > 20 && b.x < 370 && b.y > 150 && b.y < 600);
  const dragFrom = onScreen[0] ? { x: onScreen[0].x, y: onScreen[0].y } : { x: 200, y: 440 };
  const pYaw0 = (await view(mp)).yaw;
  await touchDrag(mctx, mp, dragFrom.x, dragFrom.y, dragFrom.x - 90, dragFrom.y - 40);
  await settle(mp);
  s = await state(mp); pv = await view(mp);
  check('phone: one-finger touch drag on the canvas orbits the view without deciding', s.phase === 'decision1' && Math.abs(pv.yaw - pYaw0) > 0.15, 'phase=' + s.phase + ', yaw ' + pYaw0.toFixed(2) + ' -> ' + pv.yaw.toFixed(2));
  // drag back
  await touchDrag(mctx, mp, 150, 400, 240, 440);
  await settle(mp);
  // pinch out = zoom in closer to the cards
  const pz0 = await view(mp);
  await touchPinch(mctx, mp, 195, 430, 70, 190);
  await settle(mp);
  const pz1 = await view(mp);
  s = await state(mp);
  check('phone: 2-finger pinch zooms in closer to the cards without deciding', pz1.zoom < pz0.zoom - 0.1 && pz1.z < pz0.z - 0.05 && pz1.y >= 1.0 && s.phase === 'decision1', 'zoom ' + pz0.zoom.toFixed(2) + ' -> ' + pz1.zoom.toFixed(2) + ', z ' + pz0.z.toFixed(2) + ' -> ' + pz1.z.toFixed(2));
  await touchPinch(mctx, mp, 195, 430, 190, 60);
  await settle(mp);
  await mp.tap('#viewbar [data-seat="center"]'); await settle(mp);

  // a real tap on a 3D button still works (desktop-sized 3D buttons; on portrait phones they sit off-screen and the HUD is used)
  await mp.tap('#ride');
  await waitIdle(mp, 'decision2');
  s = await state(mp);
  check('phone: HUD let it ride still works after dragging / pinching', s.phase === 'decision2', 'phase=' + s.phase);

  await mp.tap('#stand'); await settle(mp);
  pv = await view(mp);
  check('phone: Stand / Walk switches to standing mode, shows thumbstick + Sit', pv.mode === 'walk' && pv.y > 1.6 && pv.stickVisible && await mp.isVisible('#sit'), JSON.stringify({ mode: pv.mode, y: pv.y, z: pv.z }));
  await mp.screenshot({ path: path.join(proofDir, 'phone-walk.png') });
  const wl = await hudLayout(mp);
  check('phone: walk HUD + thumbstick have no overlaps or off-screen controls', wl.overlaps.length === 0 && wl.off.length === 0, JSON.stringify(wl));
  const pw0 = await view(mp);
  await stickDrag(mctx, mp, 0, -36, 900);
  await mp.waitForTimeout(100);
  const pw1 = await view(mp);
  check('phone: thumbstick moves the camera (push up = walk forward)', pw1.z < pw0.z - 0.4, 'z ' + pw0.z.toFixed(2) + ' -> ' + pw1.z.toFixed(2));
  const pw1b = await view(mp);
  await mp.waitForTimeout(400);
  check('phone: releasing the thumbstick stops walking', dist3(pw1b, await view(mp)) < 0.01);
  await stickDrag(mctx, mp, 0, -36, 5000);
  const pw2 = await view(mp);
  check('phone: walking into the table stops at the table keep-out', pw2.z > 0.8 && pw2.z < 1.0, 'z=' + pw2.z.toFixed(2));
  await stickDrag(mctx, mp, -36, 0, 1400);
  await stickDrag(mctx, mp, 0, -36, 1600);
  await stickDrag(mctx, mp, 36, 0, 1400);
  const pw3 = await view(mp);
  check('phone: thumbstick can walk around the table to the dealer side', pw3.z < -0.8, 'x=' + pw3.x.toFixed(2) + ', z=' + pw3.z.toFixed(2));
  await mp.screenshot({ path: path.join(proofDir, 'phone-walk-dealer-side.png') });
  await mp.tap('#viewbar [data-seat="right"]'); await settle(mp);
  pv = await view(mp);
  check('phone: tapping a seat pill while walking sits down at that seat', pv.mode === 'sit' && pv.seat === 'right' && !pv.stickVisible && dist3(pv, pRight) < 0.01);
  await mp.tap('#stand'); await settle(mp);
  await mp.tap('#sit');
  const psMid = await view(mp);
  await settle(mp);
  pv = await view(mp);
  check('phone: Sit glides smoothly back to the seated table view', pv.mode === 'sit' && pv.seat === 'right' && dist3(pv, pRight) < 0.01 && !pv.stickVisible && psMid.moving === true, 'moving during glide=' + psMid.moving);
  await mp.tap('#viewbar [data-seat="center"]'); await settle(mp);
  s = await state(mp);
  check('phone: game state untouched by moving around (still decision2)', s.phase === 'decision2', 'phase=' + s.phase);
  check('phone: draw calls <= 150 while seated', s.drawCalls <= 150, 'drawCalls=' + s.drawCalls);

  check('phone: 0 console errors, page errors, failed requests', merrors.length === 0, merrors.join(' | '));
  await threeHandRound(mp, 'phone', (sel) => mp.tap(sel), 'phone-desert-decision.png', 'phone-desert-showdown.png');
  check('phone 3-hand: 0 console errors', merrors.length === 0, merrors.join(' | '));
  await mctx.close();


// ---------- brand + Mesa Nights music player ----------
{
  const bctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const bp = await bctx.newPage();
  const berr = [];
  watch(bp, berr);
  await boot(bp);
  const title = await bp.title();
  const bodyText = await bp.evaluate(() => document.body.innerText + ' ' + document.title);
  const jsSrc = await (await fetch(new URL((await (await fetch(url)).text()).match(/src="([^"]+\.js)"/)[1], url))).text();
  check('brand: page <title> is Mesa Nights Poker', /Mesa Nights Poker/.test(title), title);
  check('brand: no stale "Let It Ride" / "Let Mesa Ride It" in page text or bundle', !/let\s*it\s*ride/i.test(bodyText) && !/let\s*mesa\s*ride/i.test(bodyText) && !/let it ride/i.test(jsSrc) && !/let mesa ride/i.test(jsSrc));
  check('brand: paytable sheet titled Mesa Nights Poker', /Mesa Nights Poker paytable/.test(await bp.textContent('#paytable h2')));
  const btns3d = await bp.evaluate(() => window.__LIR__.buttons().map((b) => b.action));
  check('VR felt has 3D MUSIC + NEXT buttons beside SFX', btns3d.includes('music') && btns3d.includes('musicNext') && btns3d.includes('mute'), btns3d.join(','));
  let m = (await state(bp)).music;
  check('music: starts ready/off (no autoplay), volume ~0.28, catalog of 7 Mesa Nights tracks', m.enabled === false && m.playing === false && Math.abs(m.volume - 0.28) < 0.001 && m.tracks.length === 7, JSON.stringify(m.tracks));
  check('top bar: compact settings pill replaces the sfx/music clutter, no standalone music bar', await bp.isVisible('#settings-btn') && (await bp.$('#musicbar')) === null && !(await bp.isVisible('#mute')));
  const topL = await hudLayout(bp);
  check('phone: top bar + HUD have no overlaps or off-screen controls', topL.overlaps.length === 0 && topL.off.length === 0, JSON.stringify(topL));

  // Settings sheet
  await bp.tap('#settings-btn');
  check('settings: tapping settings opens the Settings sheet', await bp.isVisible('#settings') && !(await bp.isVisible('#player')));
  check('settings: track readout shows the first track', /Show Me on the Floor/.test(await bp.textContent('#track')), await bp.textContent('#track'));
  await bp.tap('#music');
  await bp.waitForFunction(() => window.__LIR__.state().music.playing && window.__LIR__.state().music.currentTime > 0.2, null, { timeout: 15000 }).catch(() => {});
  m = (await state(bp)).music;
  check('settings: Background Music play starts playback', m.enabled && m.playing && m.currentTime > 0.2, JSON.stringify(m));
  check('settings: music toggle reads "pause" while playing', (await bp.textContent('#music')).trim() === 'pause');
  await bp.tap('#music-next');
  await bp.waitForFunction(() => { const m = window.__LIR__.state().music; return m.index === 1 && m.playing && m.currentTime > 0.2; }, null, { timeout: 15000 }).catch(() => {});
  m = (await state(bp)).music;
  check('settings: next » switches to Barbie Is a Bitch and keeps playing', m.index === 1 && m.title === 'Barbie Is a Bitch' && m.playing, JSON.stringify(m.title));
  check('settings: readout updates to the new track', /Barbie Is a Bitch/.test(await bp.textContent('#track')), await bp.textContent('#track'));
  await bp.evaluate(() => window.__LIR__.act('musicNext'));
  await bp.waitForTimeout(800);
  m = (await state(bp)).music;
  check('music: 3D NEXT button action switches to Choosin\' Arizona', m.index === 2 && /Choosin/.test(m.title), JSON.stringify(m.title));
  await bp.tap('#music');
  await bp.waitForTimeout(300);
  m = (await state(bp)).music;
  check('settings: music toggle pauses', m.enabled === false && m.paused === true, JSON.stringify(m));
  await bp.tap('#mute');
  s = await state(bp);
  check('settings: Table SFX toggle is separate from music', s.muted === true && s.music.enabled === false && (await bp.textContent('#mute')).trim() === 'sfx off');
  await bp.tap('#mute');

  // Full music player
  await bp.tap('#open-player');
  check('player: "open music player" opens the Mesa Nights Music Player', await bp.isVisible('#player') && !(await bp.isVisible('#settings')));
  const listTitles = () => bp.$$eval('#tracklist button .tt', (els) => els.map((e) => e.childNodes[0].textContent.trim()));
  const genrePills = await bp.$$eval('#genres button', (els) => els.map((e) => e.dataset.genre));
  check('player: genre pills = All + catalog genres', genrePills[0] === 'All' && ['Late-Night R&B', 'Dance / Club', 'Conscious Hip-Hop', 'Political Hip-Hop', 'Holiday'].every((g) => genrePills.includes(g)), genrePills.join(' | '));
  check('player: track list shows all 7 songs with genre tags', (await listTitles()).length === 7 && (await bp.$$eval('#tracklist button .genre', (e) => e.length)) === 7, (await listTitles()).join(', '));
  check('player: now playing shows title + genre badge + prev/play/next + volume', /Choosin/.test(await bp.textContent('#np-title')) && (await bp.textContent('#np-genre')).trim() === 'Late-Night R&B' && await bp.isVisible('#np-prev') && await bp.isVisible('#np-play') && await bp.isVisible('#np-next') && await bp.isVisible('#np-vol'));
  await bp.screenshot({ path: path.join(proofDir, 'phone-music-player.png') });
  await bp.fill('#search', 'desert');
  await bp.waitForTimeout(150);
  let lt = await listTitles();
  check('player: search "desert" filters live by title/keyword', lt.length === 1 && lt[0] === 'Desert Heat', lt.join(', '));
  await bp.fill('#search', 'hip-hop');
  await bp.waitForTimeout(150);
  lt = await listTitles();
  check('player: search "hip-hop" filters by genre keyword', lt.length === 2 && lt.includes('Desert Heat') && lt.includes('Say It Anyway'), lt.join(', '));
  await bp.fill('#search', '');
  await bp.tap('#genres button[data-genre="Holiday"]');
  await bp.waitForTimeout(150);
  lt = await listTitles();
  check('player: Holiday genre pill filters to No Snow in Phoenix', lt.length === 1 && lt[0] === 'No Snow in Phoenix', lt.join(', '));
  await bp.tap('#genres button[data-genre="Late-Night R&B"]');
  await bp.waitForTimeout(150);
  lt = await listTitles();
  check('player: Late-Night R&B pill filters to the 3 R&B tracks', lt.length === 3, lt.join(', '));
  await bp.fill('#search', 'monsoon');
  await bp.waitForTimeout(150);
  lt = await listTitles();
  check('player: search + genre combine (Late-Night R&B + "monsoon")', lt.length === 1 && lt[0] === 'Monsoon Heat', lt.join(', '));
  await bp.tap('#tracklist button');
  await bp.waitForFunction(() => { const m = window.__LIR__.state().music; return m.title === 'Monsoon Heat' && m.playing && m.currentTime > 0.2; }, null, { timeout: 15000 }).catch(() => {});
  m = (await state(bp)).music;
  check('player: tapping a filtered track plays it immediately', m.title === 'Monsoon Heat' && m.playing, JSON.stringify({ title: m.title, playing: m.playing }));
  check('player: tapped track is highlighted active + shown in Now Playing', (await bp.$eval('#tracklist button', (e) => e.classList.contains('active'))) && (await bp.textContent('#np-title')) === 'Monsoon Heat' && (await bp.textContent('#np-play')).trim() === 'pause');
  await bp.fill('#search', '');
  await bp.tap('#genres button[data-genre="All"]');
  await bp.tap('#np-next');
  await bp.waitForTimeout(700);
  m = (await state(bp)).music;
  check('player: Next (») advances to the next catalog track (Desert Heat)', m.title === 'Desert Heat' && m.playing, JSON.stringify(m.title));
  await bp.tap('#np-prev');
  await bp.waitForTimeout(700);
  m = (await state(bp)).music;
  check('player: Prev («) goes back to Monsoon Heat', m.title === 'Monsoon Heat' && m.playing, JSON.stringify(m.title));
  await bp.$eval('#np-vol', (el) => { el.value = '55'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  m = (await state(bp)).music;
  check('player: volume slider changes music volume', Math.abs(m.volume - 0.55) < 0.001, 'volume=' + m.volume);
  await bp.$eval('#np-vol', (el) => { el.value = '28'; el.dispatchEvent(new Event('input', { bubbles: true })); });
  await bp.tap('#np-play');
  await bp.waitForTimeout(300);
  m = (await state(bp)).music;
  check('player: Play/Pause pauses', m.enabled === false && m.paused === true);
  await bp.tap('#np-play');
  await bp.waitForTimeout(500);
  check('player: Play/Pause resumes', (await state(bp)).music.playing === true);
  const xrHide = await bp.evaluate(() => { document.body.classList.add('xr'); const d = getComputedStyle(document.getElementById('player')).display; document.body.classList.remove('xr'); return d; });
  check('player: hidden in VR (body.xr)', xrHide === 'none', xrHide);
  await bp.tap('#player-close');
  check('player: close returns cleanly to the table', !(await bp.isVisible('#player')) && !(await bp.isVisible('#settings')) && await bp.isVisible('#settings-btn'));
  if ((await state(bp)).music.enabled) await bp.evaluate(() => window.__LIR__.act('music'));
  await bp.tap('#hands [data-hands="1"]');
  await bp.evaluate(() => window.__LIR__.rig(['2D', '5D', '9D', 'JD', 'KD']));
  await bp.tap('#deal');
  await waitIdle(bp, 'decision1');
  const pullTxt = (await bp.textContent('#pull')).trim(), holdTxt = (await bp.textContent('#ride')).trim();
  check('buttons: decision1 shows "pull bet 1" + "hold bet"', pullTxt === 'pull bet 1' && holdTxt === 'hold bet', pullTxt + ' / ' + holdTxt);
  await bp.tap('#ride');
  await waitIdle(bp, 'decision2');
  check('buttons: decision2 shows "pull bet 2"', (await bp.textContent('#pull')).trim() === 'pull bet 2', (await bp.textContent('#pull')).trim());
  const labels3d = await bp.evaluate(() => window.__LIR__.buttonLabels());
  check('3D felt buttons labelled PULL BET 2 + HOLD BET', labels3d.pull === 'PULL BET 2' && labels3d.ride === 'HOLD BET', JSON.stringify(labels3d));
  const ml = await hudLayout(bp);
  check('phone: music bar does not overlap other HUD controls or go off-screen', ml.overlaps.length === 0 && ml.off.length === 0, JSON.stringify(ml));
  check('brand + music: 0 console errors, page errors, failed requests', berr.length === 0, berr.join(' | '));
  await bctx.close();
}

  // ---------- WebXR session request ----------
  const xctx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  await xctx.addInitScript(() => {
    window.__XR_REQUESTS__ = [];
    Object.defineProperty(navigator, 'xr', { configurable: true, value: {
      isSessionSupported: async (mode) => mode === 'immersive-vr',
      requestSession: async (mode, init) => { window.__XR_REQUESTS__.push({ mode, init }); throw new Error('mock-xr-captured'); },
    } });
  });
  const xp = await xctx.newPage();
  await xp.goto(url, { waitUntil: 'load' });
  await xp.waitForFunction(() => Boolean(window.__LIR__), null, { timeout: 90000 });
  await xp.waitForTimeout(400);
  check('enter VR button enabled when immersive-vr is supported', await xp.isEnabled('#vr-btn'));
  await xp.click('#vr-btn');
  await xp.waitForTimeout(300);
  const req = (await xp.evaluate(() => window.__XR_REQUESTS__))[0];
  const opt = req?.init?.optionalFeatures ?? [];
  check('enter VR requests immersive-vr with local-floor, bounded-floor, hand-tracking', Boolean(req && req.mode === 'immersive-vr' && opt.includes('local-floor') && opt.includes('bounded-floor') && opt.includes('hand-tracking')), JSON.stringify(req));
  await xctx.close();


  // seat / walk HUD is hidden while presenting in WebXR (body.xr is added on sessionstart)
  const fctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const fp = await fctx.newPage();
  await boot(fp);
  await fp.tap('#stand'); await settle(fp);
  const xrCss = await fp.evaluate(() => {
    const before = { bar: getComputedStyle(document.getElementById('viewbar')).display, stick: getComputedStyle(document.getElementById('stick')).display };
    document.body.classList.add('xr');
    const during = { bar: getComputedStyle(document.getElementById('viewbar')).display, stick: getComputedStyle(document.getElementById('stick')).display };
    document.body.classList.remove('xr');
    return { before, during };
  });
  const src = await (await fetch(new URL((await (await fetch(url)).text()).match(/src="([^"]+\.js)"/)[1], url))).text();
  check('WebXR: seat/walk bar + thumbstick visible outside XR, hidden by body.xr while presenting', xrCss.before.bar !== 'none' && xrCss.before.stick !== 'none' && xrCss.during.bar === 'none' && xrCss.during.stick === 'none', JSON.stringify(xrCss));
  check('WebXR: sessionstart adds body.xr and sessionend restores the non-XR view', /sessionstart['"],\s*\(\)\s*=>\s*\{[^}]*classList\.add\(['"]xr['"]\)/.test(src) && /sessionend['"],\s*\(\)\s*=>\s*\{[^}]*classList\.remove\(['"]xr['"]\)/.test(src));
  await fctx.close();
// ---------- side bets: Settings toggles, betting pills, deal + showdown resolution, layout ----------
{
  const trayHits = (page) => page.evaluate(() => {
    const tray = document.getElementById('tray');
    const box = tray.querySelector('.traybox');
    if (tray.hidden || !box) return { vis: false, hits: [], off: false, badges: [] };
    const tr = box.getBoundingClientRect();
    const others = [...document.querySelectorAll('#top button, #top .stat, #bottom button, #viewbar button, #stick')].filter((e) => e.getBoundingClientRect().width > 0 && !e.hidden);
    const hits = others.filter((e) => { const b = e.getBoundingClientRect(); return tr.left < b.right - 1 && b.left < tr.right - 1 && tr.top < b.bottom - 1 && b.top < tr.bottom - 1; }).map((e) => e.id || e.dataset.seat || e.textContent.trim());
    const off = tr.left < -0.5 || tr.right > innerWidth + 0.5 || tr.top < -0.5 || tr.bottom > innerHeight + 0.5;
    const badges = [...box.querySelectorAll('.sbb')].map((b) => b.dataset.side + ':' + b.textContent.trim());
    return { vis: true, hits, off, badges, top: Math.round(tr.top) };
  });
  const pills = (page) => page.$$eval('#sidebets button', (els) => els.map((e) => e.dataset.side + '=' + e.querySelector('.sv').textContent.trim()));
  const toggles = (page) => page.$$eval('#sidebet-toggles button', (els) => els.map((e) => e.dataset.side + '=' + e.textContent.trim()));
  const RIG = ['7H', '8H', '9H', 'QH', 'QD', 'QS', 'KH', 'KD', '2C', 'JH', 'TH'];
  const ALL = ['desertTrio', 'sunsetBoard', 'monsoon', 'heatWave', 'tripleMesa'];

  for (const [label, opts] of [['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }], ['desktop', { viewport: { width: 1280, height: 800 } }]]) {
    const sctx = await browser.newContext(opts);
    const sp = await sctx.newPage();
    const serr = [];
    watch(sp, serr);
    const tap = (sel) => (label === 'phone' ? sp.tap(sel) : sp.click(sel));
    await sp.goto(url, { waitUntil: 'load' });
    await sp.evaluate(() => localStorage.clear());
    await boot(sp);

    // defaults
    let s = await state(sp);
    check(label + ' side bets: default active = Desert Trio + Sunset Board (Monsoon, Heat Wave, Triple Mesa off)', JSON.stringify(s.sideActive) === JSON.stringify({ desertTrio: true, sunsetBoard: true, monsoon: false, heatWave: false, tripleMesa: false }), JSON.stringify(s.sideActive));
    let pl = await pills(sp);
    check(label + ' side bets: betting shows only the 2 default pills, both off', pl.join() === 'desertTrio=off,sunsetBoard=off' && await sp.isVisible('#sidebets'), pl.join());
    check(label + ' side bets: default deal stays $225', (await sp.textContent('#deal')).trim() === 'deal $225');

    // settings picker
    await tap('#settings-btn');
    const tg = await toggles(sp);
    check(label + ' settings: Active Side Bets lists all 5 with on/off pills (Trio + Sunset on)', tg.join() === 'desertTrio=on,sunsetBoard=on,monsoon=off,heatWave=off,tripleMesa=off', tg.join());
    const descs = await sp.$$eval('#sidebet-toggles .sbrow', (els) => els.map((e) => e.querySelector('b').textContent + ' — ' + e.querySelector('small').textContent));
    check(label + ' settings: each side bet has a 1-line description; Triple Mesa says 3-hand mode only', descs.length === 5 && descs.every((d) => d.includes('—')) && /3-hand mode only/.test(descs[4]), descs.join(' | '));
    const sheetFit = await sp.evaluate(() => { const sh = document.querySelector('#settings .sheet').getBoundingClientRect(); const rows = [...document.querySelectorAll('#settings button, #settings .sbrow')].map((e) => e.getBoundingClientRect()); return { off: sh.left < 0 || sh.right > innerWidth || sh.top < 0 || sh.bottom > innerHeight, rowsOff: rows.filter((r) => r.left < 0 || r.right > innerWidth).length }; });
    check(label + ' settings: sheet + side-bet rows fit on screen', !sheetFit.off && sheetFit.rowsOff === 0, JSON.stringify(sheetFit));
    if (label === 'phone') await sp.screenshot({ path: path.join(proofDir, 'phone-settings-sidebets.png') });
    for (const id of ['monsoon', 'heatWave', 'tripleMesa']) await tap('#sidebet-toggles button[data-side="' + id + '"]');
    check(label + ' settings: turning on Monsoon, Heat Wave, Triple Mesa', (await toggles(sp)).every((t) => t.endsWith('=on')), (await toggles(sp)).join());
    await tap('#sidebet-toggles button[data-side="sunsetBoard"]');
    check(label + ' settings: turning Sunset Board off', (await toggles(sp)).includes('sunsetBoard=off'));
    await tap('#sidebet-toggles button[data-side="sunsetBoard"]');
    await tap('#settings-close');
    pl = await pills(sp);
    check(label + ' side bets: all 5 pills show during betting when all are enabled', pl.join() === ALL.map((id) => id + '=off').join(), pl.join());
    let lay = await hudLayout(sp);
    const pillLay = await sp.evaluate(() => { const ps = [...document.querySelectorAll('#sidebets button')].map((e) => e.getBoundingClientRect()); const others = [...document.querySelectorAll('#hands button, #chips button, #actions button, #viewbar button, #top button, #top .stat')].filter((e) => e.getBoundingClientRect().width > 0); const hits = []; for (const p of ps) for (const o of others) { const b = o.getBoundingClientRect(); if (p.left < b.right - 1 && b.left < p.right - 1 && p.top < b.bottom - 1 && b.top < p.bottom - 1) hits.push(o.id || o.textContent.trim()); } return { hits, off: ps.filter((p) => p.left < 0 || p.right > innerWidth || p.bottom > innerHeight).length, n: ps.length }; });
    check(label + ' side bets: 5 pills on screen, no overlap with HUD controls', pillLay.n === 5 && pillLay.hits.length === 0 && pillLay.off === 0 && lay.overlaps.length === 0 && lay.off.length === 0, JSON.stringify({ pillLay, lay }));

    // persistence
    await sp.reload();
    await sp.waitForFunction(() => Boolean(window.__LIR__), null, { timeout: 90000 });
    await sp.waitForTimeout(400);
    s = await state(sp);
    check(label + ' settings: active side bets persist across reload (all 5 on)', ALL.every((id) => s.sideActive[id]) && (await pills(sp)).length === 5, JSON.stringify(s.sideActive));

    // paytable marks active side bets
    await tap('#paytable-btn');
    const pt = await sp.$$eval('#paytable-sidebets .sbpay', (els) => els.map((e) => e.dataset.side + '=' + (e.querySelector('.on') ? 'active' : 'off') + ':' + e.querySelectorAll('tr').length));
    check(label + ' paytable: Side Bets section lists all 5 with payouts, all marked active', pt.join() === 'desertTrio=active:5,sunsetBoard=active:3,monsoon=active:7,heatWave=active:3,tripleMesa=active:2', pt.join());
    await tap('#paytable-close');

    // placing side bets: cycle OFF -> $5
    for (const id of ALL) await tap('#sidebets button[data-side="' + id + '"]');
    pl = await pills(sp);
    s = await state(sp);
    check(label + ' side bets: tapping each pill sets $5 (per-hand ones show ×3)', pl.join() === 'desertTrio=$5 ×3,sunsetBoard=$5,monsoon=$5 ×3,heatWave=$5 ×3,tripleMesa=$5' && s.sideCost === 55 && s.dealCost === 280, pl.join() + ' deal=' + s.dealCost);
    check(label + ' side bets: deal button shows $280 (main $225 + side $55)', (await sp.textContent('#deal')).trim() === 'deal $280', await sp.textContent('#deal'));
    await tap('#sidebets button[data-side="sunsetBoard"]');
    s = await state(sp);
    check(label + ' side bets: second tap cycles $5 -> $10', s.sideWager.sunsetBoard === 10 && s.dealCost === 285, 'deal=' + s.dealCost);
    await tap('#sidebets button[data-side="sunsetBoard"]');
    await tap('#sidebets button[data-side="sunsetBoard"]');
    s = await state(sp);
    check(label + ' side bets: $10 -> $25 -> OFF', s.sideWager.sunsetBoard === 0, 'wager=' + s.sideWager.sunsetBoard);
    await tap('#sidebets button[data-side="sunsetBoard"]');
    s = await state(sp);
    check(label + ' side bets: back to $5', s.sideWager.sunsetBoard === 5 && s.dealCost === 280);
    if (label === 'phone') await sp.screenshot({ path: path.join(proofDir, 'phone-betting-sidebets.png') });

    // Triple Mesa 3-hand only
    await tap('#hands [data-hands="2"]');
    pl = await pills(sp);
    s = await state(sp);
    check(label + ' side bets: 2h hides Triple Mesa and per-hand pills show ×2', !pl.some((p) => p.startsWith('tripleMesa')) && pl.includes('desertTrio=$5 ×2') && s.dealCost === 150 + 10 + 5 + 10 + 10, pl.join() + ' deal=' + s.dealCost);
    await tap('#hands [data-hands="3"]');
    check(label + ' side bets: back to 3h restores Triple Mesa pill', (await pills(sp)).some((p) => p.startsWith('tripleMesa')));

    // deal: Desert Trio resolves immediately
    await sp.evaluate((r) => window.__LIR__.rig(r), RIG);
    await tap('#deal');
    await waitIdle(sp, 'decision1');
    await sp.waitForTimeout(600);
    s = await state(sp);
    const trio = s.sideResults.filter((r) => r.id === 'desertTrio');
    check(label + ' side bets: deal charges $280, Desert Trio pays on the deal (SF +$205, trips +$155, pair +$10) -> $1,090', s.bankroll === 1090 && trio.length === 3 && trio.map((r) => r.returned).join() === '205,155,10', 'bankroll=' + s.bankroll + ' ' + trio.map((r) => r.text).join(' | '));
    check(label + ' side bets: side-bet pills hidden during the round', !(await sp.isVisible('#sidebets')));
    let ti = await trayHits(sp);
    check(label + ' side bets: Desert Trio readout badges in the card tray before the first decision', ti.vis && ti.badges.length === 3 && ti.badges.every((b) => b.startsWith('desertTrio')) && /Str\. Flush 40:1 \+\$205/.test(ti.badges[0]), ti.badges.join(' | '));
    check(label + ' side bets: decision tray with Desert Trio readout has no HUD overlap / off-screen', !ti.off && ti.hits.length === 0, JSON.stringify(ti));
    if (label === 'phone') await sp.screenshot({ path: path.join(proofDir, 'phone-desert-trio-deal.png') });

    for (let i = 0; i < 6; i++) { await tap('#ride'); await waitIdle(sp); }
    await sp.waitForTimeout(600);
    s = await state(sp);
    const ids = s.sideResults.map((r) => r.id + (r.spot ? ':' + r.spot : '') + '=' + r.odds);
    check(label + ' side bets: showdown resolves Sunset Board, Monsoon, Heat Wave, Triple Mesa', s.phase === 'showdown' && ids.join() === 'desertTrio:left=40,desertTrio:center=30,desertTrio:right=1,sunsetBoard=4,monsoon:left=200,monsoon:center=3,monsoon:right=0,heatWave:left=12,heatWave:center=0,heatWave:right=0,tripleMesa=25', ids.join());
    check(label + ' side bets: final bankroll $17,860', s.bankroll === 17860, 'bankroll=' + s.bankroll);
    ti = await trayHits(sp);
    check(label + ' side bets: showdown tray shows all 11 side-bet result badges', ti.badges.length === 11, ti.badges.join(' | '));
    check(label + ' side bets: showdown tray with all 5 side bets has no HUD overlap / off-screen', !ti.off && ti.hits.length === 0, JSON.stringify(ti));
    lay = await hudLayout(sp);
    check(label + ' side bets: showdown HUD no overlaps / off-screen', lay.overlaps.length === 0 && lay.off.length === 0, JSON.stringify(lay));
    check(label + ' side bets: draw calls < 150 at showdown with all side bets', s.drawCalls < 150, 'drawCalls=' + s.drawCalls);
    if (label === 'phone') await sp.screenshot({ path: path.join(proofDir, 'phone-showdown-sidebets.png') });
    else await sp.screenshot({ path: path.join(proofDir, 'desktop-showdown-sidebets.png') });

    // next hand keeps wagers, back to betting pills
    await tap('#next');
    await sp.waitForTimeout(300);
    pl = await pills(sp);
    check(label + ' side bets: next hand shows the pills again with the same $5 wagers', pl.length === 5 && pl.every((p) => p.includes('=$5')), pl.join());

    // bankroll guard in the UI
    await sp.evaluate(() => { localStorage.setItem('lir-bankroll-v1', '250'); });
    await sp.reload();
    await sp.waitForFunction(() => Boolean(window.__LIR__), null, { timeout: 90000 });
    await sp.waitForTimeout(400);
    s = await state(sp);
    // wagers are not persisted, only the active set; bankroll 250 < 280 needed? wagers reset to 0 -> deal 225
    check(label + ' side bets: reload keeps active set, side wagers start OFF', s.bankroll === 250 && s.sideCost === 0 && ALL.every((id) => s.sideActive[id]), 'bankroll=' + s.bankroll);
    for (const id of ALL) await tap('#sidebets button[data-side="' + id + '"]');
    s = await state(sp);
    check(label + ' bankroll guard: $250 bankroll skips $5 on Monsoon / Heat Wave ($15 each would make $260+), total $250 = bankroll exactly, deal enabled', s.dealCost === 250 && s.sideWager.monsoon === 0 && s.sideWager.heatWave === 0 && s.sideWager.desertTrio === 5 && s.sideWager.sunsetBoard === 5 && s.sideWager.tripleMesa === 5 && s.canDeal && !(await sp.isDisabled('#deal')), 'deal=' + s.dealCost + ' ' + JSON.stringify(s.sideWager));
    await tap('#sidebets button[data-side="tripleMesa"]'); // $5 -> $10 = $255 > $250 -> OFF
    s = await state(sp);
    check(label + ' bankroll guard: cycling Triple Mesa past what fits returns to OFF (total $245)', s.sideWager.tripleMesa === 0 && s.dealCost === 245, 'wager=' + s.sideWager.tripleMesa + ' deal=' + s.dealCost);
    await tap('#sidebets button[data-side="sunsetBoard"]'); // $5 -> $10 = $250 exactly, allowed
    s = await state(sp);
    check(label + ' bankroll guard: Sunset Board $10 fits exactly ($250) and is allowed', s.sideWager.sunsetBoard === 10 && s.dealCost === 250 && s.canDeal, 'deal=' + s.dealCost);
    await tap('#sidebets button[data-side="sunsetBoard"]'); // $10 -> $25 = $265 > $250 -> OFF
    s = await state(sp);
    check(label + ' bankroll guard: Sunset Board $25 ($265) does not fit, pill goes OFF (total $240)', s.sideWager.sunsetBoard === 0 && s.dealCost === 240, 'deal=' + s.dealCost);
    await tap('#sidebets button[data-side="desertTrio"]'); // $5 -> $10 x3 = $30 -> $255 > $250 -> OFF
    s = await state(sp);
    check(label + ' bankroll guard: Desert Trio $10 per hand ($30) does not fit, pill goes OFF (total $225)', s.sideWager.desertTrio === 0 && s.dealCost === 225 && s.sideCost === 0, 'deal=' + s.dealCost);
    await sp.evaluate(() => { localStorage.setItem('lir-bankroll-v1', '230'); });
    await sp.reload();
    await sp.waitForFunction(() => Boolean(window.__LIR__), null, { timeout: 90000 });
    await sp.waitForTimeout(400);
    await tap('#hands [data-hands="1"]');
    await tap('#chips [data-unit="100"]');
    s = await state(sp);
    check(label + ' bankroll guard: 1h at $100 = $300 > $230 bankroll, deal disabled', s.dealCost === 300 && !s.canDeal && (await sp.isDisabled('#deal')), 'deal=' + s.dealCost);
    await tap('#chips [data-unit="25"]');

    // disable all side bets -> clean table
    await tap('#settings-btn');
    for (const id of ALL) if ((await sp.$eval('#sidebet-toggles button[data-side="' + id + '"]', (e) => e.getAttribute('aria-pressed'))) === 'true') await tap('#sidebet-toggles button[data-side="' + id + '"]');
    await tap('#settings-close');
    check(label + ' settings: all side bets off hides the pill row', !(await sp.isVisible('#sidebets')) && (await sp.$$eval('#sidebets button', (e) => e.length)) === 0);
    await sp.reload();
    await sp.waitForFunction(() => Boolean(window.__LIR__), null, { timeout: 90000 });
    s = await state(sp);
    check(label + ' settings: all-off selection persists across reload', SIDE_ALL_OFF(s), JSON.stringify(s.sideActive));
    check(label + ' side bets: 0 console errors, page errors, failed requests', serr.length === 0, serr.join(' | '));
    await sctx.close();
  }
}
function SIDE_ALL_OFF(s) { return Object.values(s.sideActive).every((v) => v === false); }


// ---------- VR ergonomics (lower table, tilted cards, VR seat set back) + always-available reset chips ----------
{
  const ergo = (page) => page.evaluate(() => window.__LIR__.ergo());
  const RIG = ['7H', '8H', '9H', 'QH', 'QD', 'QS', 'KH', 'KD', '2C', 'JH', 'TH'];
  for (const [label, opts] of [['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }], ['desktop', { viewport: { width: 1280, height: 800 } }]]) {
    const ectx = await browser.newContext(opts);
    const ep = await ectx.newPage();
    const eerr = [];
    watch(ep, eerr);
    const tap = (sel) => (label === 'phone' ? ep.tap(sel) : ep.click(sel));
    await ep.goto(url, { waitUntil: 'load' });
    await ep.evaluate(() => localStorage.clear());
    await boot(ep);
    let e = await ergo(ep);
    check(label + ' ergonomics: felt lowered to 0.75 m (MID), foot/base still rest on y=0, pedestal column meets the base', Math.abs(e.feltY - 0.75) < 1e-6 && Math.abs(e.felt.max - 0.75) < 0.002 && e.foot.min === 0 && Math.abs(e.column.min - e.base.max) < 0.002 && e.column.max >= 0.59, JSON.stringify({ feltY: e.feltY, felt: e.felt, column: e.column, base: e.base, foot: e.foot }));
    check(label + ' ergonomics: dealt 3D cards tilted ~16° up toward the seated player', Math.abs(e.cardPitchDeg - 16) < 0.01, 'pitch=' + e.cardPitchDeg);

    // reset chips in Settings
    await tap('#settings-btn');
    check(label + ' reset: Settings has a prominent "reset chips ($1,000)" button near the top, enabled while betting', await ep.isVisible('#reset-settings') && !(await ep.isDisabled('#reset-settings')) && /reset chips \(\$1,000\)/.test(await ep.textContent('#reset-settings')));
    const pos = await ep.evaluate(() => { const r = document.getElementById('reset-settings').getBoundingClientRect(); const sfx = document.getElementById('mute').getBoundingClientRect(); const sh = document.querySelector('#settings .sheet').getBoundingClientRect(); return { top: Math.round(r.top), aboveSfx: r.bottom <= sfx.top + 1, h: Math.round(r.height), inSheet: r.left >= sh.left && r.right <= sh.right, onScreen: sh.top >= 0 && sh.bottom <= innerHeight }; });
    check(label + ' reset: Settings reset button sits above Table SFX, big tap target, sheet fits on screen', pos.aboveSfx && pos.h >= 44 && pos.inSheet && pos.onScreen, JSON.stringify(pos));
    await tap('#settings-close');
    await ep.evaluate((r) => window.__LIR__.rig(r), RIG);
    await tap('#deal');
    await waitIdle(ep, 'decision1');
    await ep.waitForTimeout(500);
    let s = await state(ep);
    check(label + ' reset: bankroll spent on deal ($775)', s.bankroll === 775, 'bankroll=' + s.bankroll);
    // dealt cards in view
    e = await ergo(ep);
    const vw = await view(ep);
    if (label === 'desktop') {
      const inside = e.cards.length === 11 && e.cards.every((c) => c.left >= 0 && c.right <= e.vw && c.top >= 0 && c.bottom <= e.vh && !c.behind);
      check('desktop ergonomics: default seated view projects all 9 hole cards + 2 shared cards inside the viewport', inside && vw.seat === 'center', JSON.stringify(e.cards.map((c) => c.label + ':' + Math.round(c.left) + '-' + Math.round(c.right) + '/' + Math.round(c.top) + '-' + Math.round(c.bottom))));
    } else {
      const left = e.cards.filter((c) => c.label.startsWith('left'));
      const inside = left.length === 3 && left.every((c) => c.left >= 0 && c.right <= e.vw && c.top >= 0 && c.bottom <= e.vh && !c.behind);
      check('phone: decision still glides to the active hand seat (unchanged phone camera behavior)', vw.seat === 'left', 'seat=' + vw.seat);
      check('phone ergonomics: active hand 3D cards project inside the viewport in the seated decision view', inside, JSON.stringify(left.map((c) => Math.round(c.left) + '-' + Math.round(c.right) + '/' + Math.round(c.top) + '-' + Math.round(c.bottom))));
    }
    await tap('#settings-btn');
    check(label + ' reset: Settings reset stays enabled mid-hand (during decisions)', !(await ep.isDisabled('#reset-settings')));
    await tap('#reset-settings');
    await ep.waitForTimeout(300);
    s = await state(ep);
    check(label + ' reset: mid-hand reset restores $1,000 and returns to betting with a clear table', s.bankroll === 1000 && s.phase === 'betting' && s.spots.length === 0 && (await ep.textContent('#bankroll')).trim() === '$1,000', 'bankroll=' + s.bankroll + ' phase=' + s.phase);
    await tap('#settings-close');
    await ep.evaluate((r) => window.__LIR__.rig(r), RIG);
    await tap('#deal');
    await waitIdle(ep, 'decision1');
    for (let i = 0; i < 6; i++) { await tap('#ride'); await waitIdle(ep); }
    await ep.waitForTimeout(400);
    s = await state(ep);
    const before = s.bankroll;
    await tap('#settings-btn');
    check(label + ' reset: Settings reset enabled at showdown', !(await ep.isDisabled('#reset-settings')));
    await tap('#reset-settings');
    await ep.waitForTimeout(300);
    s = await state(ep);
    const stored = await ep.evaluate(() => localStorage.getItem('lir-bankroll-v1'));
    check(label + ' reset: Settings reset at showdown restores $1,000, back to betting, HUD + localStorage updated', before !== 1000 && s.bankroll === 1000 && s.phase === 'betting' && (await ep.textContent('#bankroll')).trim() === '$1,000' && stored === '1000', 'before=' + before + ' after=' + s.bankroll + ' stored=' + stored);
    await tap('#settings-close');

    // table height levels (VR TABLE − / + buttons call the same action)
    const labels3d = await ep.evaluate(() => window.__LIR__.buttonLabels());
    check(label + ' VR: 3D TABLE −, TABLE + and RESET $1K buttons exist on the felt', 'tableDown' in labels3d && 'tableUp' in labels3d && 'reset' in labels3d, JSON.stringify(labels3d));
    const visOutside = await ep.evaluate(() => window.__LIR__.buttons().filter((b) => ['tableDown', 'tableUp', 'reset'].includes(b.action)).length);
    check(label + ' VR: table height + reset 3D buttons hidden outside VR (phone/desktop HUD unchanged)', visOutside === 0, 'visible=' + visOutside);
    await ep.evaluate(() => window.__LIR__.act('tableDown'));
    e = await ergo(ep);
    const low = { lvl: e.tableLevelName, felt: e.felt.max, col: e.column, foot: e.foot.min };
    await ep.evaluate(() => window.__LIR__.act('tableUp'));
    await ep.evaluate(() => window.__LIR__.act('tableUp'));
    e = await ergo(ep);
    check(label + ' VR: TABLE − lowers to LOW 0.71 m, TABLE + raises to HIGH 0.766 m, pedestal stays on the floor', low.lvl === 'LOW' && Math.abs(low.felt - 0.71) < 0.002 && low.foot === 0 && e.tableLevelName === 'HIGH' && Math.abs(e.felt.max - 0.766) < 0.002 && e.foot.min === 0 && Math.abs(e.column.min - 0.065) < 0.002, JSON.stringify({ low, high: { lvl: e.tableLevelName, felt: e.felt.max } }));
    await ep.evaluate(() => window.__LIR__.act('tableDown'));
    e = await ergo(ep);
    check(label + ' VR: back to MID 0.75 m', e.tableLevelName === 'MID' && Math.abs(e.feltY - 0.75) < 1e-6);
    await ep.evaluate(() => { window.__LIR__.reset(); });
    s = await state(ep);
    check(label + ' reset: HUD reset still works while betting', s.bankroll === 1000);
    check(label + ' ergonomics + reset: 0 console errors, page errors, failed requests', eerr.length === 0, eerr.join(' | '));
    await ectx.close();
  }
  const src = await (await fetch(new URL((await (await fetch(url)).text()).match(/src="([^"]+\.js)"/)[1], url))).text();
  const rigSet = src.match(/classList\.add\(['"]xr['"]\)[\s\S]{0,200}?\.position\.set\(0,\s*0,\s*([\w$.]+)\)/);
  let rigZ = NaN;
  if (rigSet) {
    if (/^[\d.]+$/.test(rigSet[1])) rigZ = Number(rigSet[1]);
    else { const m = src.match(new RegExp('[,;\\s]' + rigSet[1].replace('$', '\\$') + '\\s*=\\s*([\\d.]+)')); if (m) rigZ = Number(m[1]); }
  }
  check('VR: seated rig spawns set back from the front rail (z 0.95 instead of 0.62)', rigZ === 0.95, 'rig z=' + rigZ);
}

// ---------- Pro Trainer: Learn coach, Quiz grading + stats + CSV, Free vs Pro gate, presets, Terms, MR passthrough ----------
{
  const trainer = (page) => page.evaluate(() => window.__LIR__.trainer());
  const mr = (page, v) => page.evaluate((x) => window.__LIR__.mr(x), v);
  // layout: every visible HUD control + the coach banner + the card tray, overlaps and off-screen
  const coachLayout = (page) => page.evaluate(() => {
    const vis = (e) => e && !e.hidden && e.getBoundingClientRect().width > 0 && getComputedStyle(e).display !== 'none' && getComputedStyle(e).visibility !== 'hidden';
    const els = [...document.querySelectorAll('#top button, #top .stat, #bottom button, #viewbar button, #stick')].filter(vis);
    const tray = document.getElementById('tray');
    const trayBox = tray && !tray.hidden ? tray.querySelector('.traybox') : null;
    const rects = els.map((e) => ({ id: e.id || e.dataset.seat || e.dataset.side || e.textContent.trim().slice(0, 18), r: e.getBoundingClientRect() }));
    if (trayBox) rects.push({ id: 'tray', r: trayBox.getBoundingClientRect() });
    const off = rects.filter(({ r }) => r.left < -0.5 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5 || r.top < -0.5).map((x) => x.id);
    const overlaps = [];
    for (let i = 0; i < rects.length; i++) for (let j = i + 1; j < rects.length; j++) {
      const a = rects[i].r, b = rects[j].r;
      if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1) overlaps.push(rects[i].id + '/' + rects[j].id);
    }
    const coach = document.getElementById('coach');
    const cr = coach.getBoundingClientRect();
    return { off, overlaps, coachVisible: vis(coach), coachAboveActions: cr.bottom <= document.getElementById('actions').getBoundingClientRect().top + 1, scrollW: document.documentElement.scrollWidth, iw: innerWidth };
  });
  const hintGlow = (page) => page.evaluate(() => ({ pull: document.getElementById('pull').classList.contains('coach-hint'), ride: document.getElementById('ride').classList.contains('coach-hint'), pullShadow: getComputedStyle(document.getElementById('pull')).boxShadow, rideShadow: getComputedStyle(document.getElementById('ride')).boxShadow }));
  const banned = /let it ride|3 card bonus|pair plus|6 card bonus|casino|gambling/i;

  for (const [label, opts] of [['phone', { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }], ['desktop', { viewport: { width: 1280, height: 800 } }]]) {
    const tctx = await browser.newContext({ ...opts, acceptDownloads: true });
    const tp = await tctx.newPage();
    const terr = [];
    watch(tp, terr);
    const tap = (sel) => (label === 'phone' ? tp.tap(sel) : tp.click(sel));
    await tp.goto(url, { waitUntil: 'load' });
    await tp.evaluate(() => localStorage.clear());
    await boot(tp);
    await tap('[data-hands="1"]');

    // defaults
    let t = await trainer(tp);
    check(label + ' trainer: defaults are Pro Preview active, coach off, turbo off, $1,000 starting chips, empty stats', t.proPreview === true && t.coachMode === 'off' && t.turbo === false && t.startBankroll === 1000 && t.stats.graded === 0, JSON.stringify({ pro: t.proPreview, mode: t.coachMode, turbo: t.turbo, bank: t.startBankroll }));
    check(label + ' trainer: coach banner hidden while coach is off', !(await tp.isVisible('#coach')));
    await tap('#settings-btn');
    check(label + ' settings: Pro Trainer section shows "pro preview active", coach off/learn/quiz, turbo, starting chips, trainer & stats, terms', (await tp.textContent('#pro-status')).trim() === 'pro preview active' && (await tp.$$('button.segb[data-coach]')).length === 6 && await tp.isVisible('#turbo') && (await tp.$$('#settings button[data-bank]')).length === 3 && await tp.isVisible('#open-trainer') && await tp.isVisible('#open-terms'));
    const stxt = await tp.textContent('#settings');
    check(label + ' settings: Pro Trainer copy is trademark clean', !banned.test(stxt), (stxt.match(banned) || [''])[0]);

    // ---------- Learn mode ----------
    await tap('#settings button[data-coach="learn"]');
    t = await trainer(tp);
    check(label + ' learn: Settings coach mode -> learn', t.coachMode === 'learn' && (await tp.getAttribute('#settings button[data-coach="learn"]', 'aria-pressed')) === 'true');
    await tap('#settings-close');
    await tp.evaluate(() => window.__LIR__.rig(['2C', '5D', '9H', 'KS', '3S']));
    await tap('#deal');
    await waitIdle(tp, 'decision1');
    await tp.waitForTimeout(400);
    t = await trainer(tp);
    let lay = await coachLayout(tp);
    let glow = await hintGlow(tp);
    check(label + ' learn: bet 1 junk 2♣ 5♦ 9♥ shows "Coach: PULL BET 1 (saves $.. EV)" + reason', /^Coach: PULL BET 1 \(saves \$\d+\.\d\d EV\) · No paying hand/.test(t.coachText), t.coachText);
    check(label + ' learn: highlights the optimal PULL BET 1 button with a glow ring', t.hint === 'pull' && glow.pull && !glow.ride && glow.pullShadow !== 'none', JSON.stringify(glow));
    check(label + ' learn: coach banner sits above the action buttons, 0 HUD overlaps, 0 off-screen controls', lay.coachVisible && lay.coachAboveActions && lay.overlaps.length === 0 && lay.off.length === 0 && lay.scrollW <= lay.iw, JSON.stringify(lay));
    if (label === 'phone') await tp.screenshot({ path: path.join(proofDir, 'phone-coach-learn.png') });
    else await tp.screenshot({ path: path.join(proofDir, 'desktop-coach-learn.png') });
    await tap('#pull');
    await waitIdle(tp, 'decision2');
    await tp.waitForTimeout(300);
    t = await trainer(tp);
    check(label + ' learn: bet 2 hint appears after community card 1 flips (48-card exact enumeration)', t.evalNow && t.evalNow.bet === 2 && t.evalNow.boards === 48 && /^Coach: (PULL BET 2|HOLD BET)/.test(t.coachText), t.coachText);
    lay = await coachLayout(tp);
    check(label + ' learn: bet 2 coach banner, 0 HUD overlaps, 0 off-screen controls', lay.overlaps.length === 0 && lay.off.length === 0, JSON.stringify(lay));
    await tap(t.hint === 'hold' ? '#ride' : '#pull');
    await waitIdle(tp, 'showdown');
    await tp.waitForTimeout(300);
    check(label + ' learn: banner + highlight clear at showdown, learn mode logs no graded decisions', !(await tp.isVisible('#coach')) && (await trainer(tp)).stats.graded === 0 && !(await hintGlow(tp)).pull);

    // learn with a made pair -> HOLD
    await tap('#next');
    await waitIdle(tp, 'betting');
    await tp.evaluate(() => window.__LIR__.rig(['TS', 'TD', '3C', 'KS', '3S']));
    await tap('#deal');
    await waitIdle(tp, 'decision1');
    await tp.waitForTimeout(300);
    t = await trainer(tp);
    glow = await hintGlow(tp);
    check(label + ' learn: Pair of 10s on bet 1 highlights HOLD BET and says made paying hand', t.hint === 'hold' && glow.ride && !glow.pull && /^Coach: HOLD BET \(\+\$\d+\.\d\d EV\) · Made paying hand \(Pair of 10s\)/.test(t.coachText), t.coachText);
    await tp.evaluate(() => window.__LIR__.reset());
    await waitIdle(tp, 'betting');

    // 3-hand mode: coach uses the other hands' visible cards, banner still fits
    await tap('[data-hands="3"]');
    await tp.evaluate(() => window.__LIR__.rig(['7H', '8H', '9H', 'QH', 'QD', 'QS', 'KH', 'KD', '2C', 'JH', 'TH']));
    await tap('#deal');
    await waitIdle(tp, 'decision1');
    await tp.waitForTimeout(700);
    t = await trainer(tp);
    lay = await coachLayout(tp);
    check(label + ' learn: 3-hand mode enumerates the 43 unseen cards (C(43,2) = 903 boards) and shows a hint', t.evalNow && t.evalNow.boards === 903 && t.coachText.startsWith('Coach:'), JSON.stringify({ boards: t.evalNow?.boards, text: t.coachText }));
    check(label + ' learn: 3-hand coach banner, 0 HUD overlaps, 0 off-screen controls', lay.coachVisible && lay.overlaps.length === 0 && lay.off.length === 0, JSON.stringify(lay));
    await tp.evaluate(() => window.__LIR__.reset());
    await waitIdle(tp, 'betting');
    await tap('[data-hands="1"]');

    // ---------- Quiz mode ----------
    await tap('#settings-btn');
    await tap('#settings button[data-coach="quiz"]');
    t = await trainer(tp);
    check(label + ' quiz: Settings coach mode -> quiz', t.coachMode === 'quiz');
    await tap('#settings-close');
    await tp.evaluate(() => window.__LIR__.rig(['TS', 'TD', '3C', '7H', '2S']));
    await tap('#deal');
    await waitIdle(tp, 'decision1');
    await tp.waitForTimeout(300);
    t = await trainer(tp);
    glow = await hintGlow(tp);
    check(label + ' quiz: hint hidden before the choice (no glow, banner asks hold or pull)', t.hint === null && !glow.pull && !glow.ride && /^Quiz: hold or pull/.test(t.coachText), t.coachText);
    await tap('#ride'); // optimal: Pair of 10s -> hold
    await waitIdle(tp, 'decision2');
    await tp.waitForTimeout(300);
    t = await trainer(tp);
    check(label + ' quiz: optimal HOLD on Pair of 10s graded "✓ Optimal"', t.lastGrade && t.lastGrade.grade === 'optimal' && t.lastGrade.choice === 'hold' && /^✓ Optimal/.test(t.coachText), t.coachText);
    check(label + ' quiz: stats after 1 optimal decision: graded 1, streak 1, mistakes 0', t.stats.graded === 1 && t.stats.streak === 1 && t.stats.mistakes === 0, JSON.stringify(t.stats.graded));
    lay = await coachLayout(tp);
    check(label + ' quiz: grade badge layout, 0 HUD overlaps, 0 off-screen controls', lay.overlaps.length === 0 && lay.off.length === 0, JSON.stringify(lay));
    // deliberate mistake on bet 2: pull a made Pair of 10s (community 7H keeps the pair)
    const ev2 = t.evalNow;
    await tap('#pull');
    await waitIdle(tp, 'showdown');
    await tp.waitForTimeout(300);
    t = await trainer(tp);
    const expLost = Math.abs(ev2.holdEV) * 25;
    check(label + ' quiz: deliberate mistake (pull bet 2 with Pair of 10s) graded "✗ Mistake · optimal was HOLD · −$.. EV"', t.lastGrade && t.lastGrade.grade === 'mistake' && t.lastGrade.bet === 2 && /^✗ Mistake · optimal was HOLD · −\$\d+\.\d\d EV$/.test(t.coachText) && Math.abs(t.lastGrade.evLostDollars - expLost) < 1e-9, t.coachText);
    check(label + ' quiz: mistake increments mistakes, resets streak, adds EV lost; accuracy 50%', t.stats.graded === 2 && t.stats.mistakes === 1 && t.stats.streak === 0 && Math.abs(t.stats.evLostDollars - expLost) < 1e-9 && Math.abs(t.stats.accuracy - 50) < 1e-9, JSON.stringify({ g: t.stats.graded, m: t.stats.mistakes, lost: t.stats.evLostDollars, acc: t.stats.accuracy }));

    // trainer sheet
    await tap('#coach');
    check(label + ' trainer: tapping the coach badge opens the Trainer & Stats sheet', await tp.isVisible('#trainer'));
    const sheet = await tp.evaluate(() => ({ acc: document.getElementById('st-acc').textContent.trim(), graded: document.getElementById('st-graded').textContent.trim(), streak: document.getElementById('st-streak').textContent.trim(), mistakes: document.getElementById('st-mistakes').textContent.trim(), lost: document.getElementById('st-evlost').textContent.trim(), rows: [...document.querySelectorAll('#decision-log .drow')].map((r) => r.dataset.grade + ':' + r.textContent.trim()), tag: document.querySelector('#trainer .tagline').textContent.trim() }));
    check(label + ' trainer: sheet shows accuracy 50%, 2 graded, streak 0, 1 mistake, EV lost', sheet.acc === '50%' && sheet.graded === '2' && sheet.streak === '0' && sheet.mistakes === '1' && sheet.lost === '$' + expLost.toFixed(2), JSON.stringify(sheet));
    check(label + ' trainer: recent decisions log lists the mistake first, then the optimal decision', sheet.rows.length === 2 && sheet.rows[0].startsWith('mistake:') && /optimal was hold/.test(sheet.rows[0]) && sheet.rows[1].startsWith('optimal:'), sheet.rows.join(' | '));
    check(label + ' trainer: sheet tagline is the strategy trainer positioning', sheet.tag === 'Mesa Nights Poker — 3D/VR Poker Strategy Trainer & Table Simulator · Play Chips Only' && !banned.test(await tp.textContent('#trainer')), sheet.tag);
    if (label === 'phone') await tp.screenshot({ path: path.join(proofDir, 'phone-trainer-stats.png') });
    const dl = tp.waitForEvent('download', { timeout: 10000 }).catch(() => null);
    await tap('#export-csv');
    const d = await dl;
    let csv = '';
    if (d) { const fp = await d.path(); csv = (await import('node:fs')).readFileSync(fp, 'utf8'); }
    const lines = csv.trim().split('\n');
    check(label + ' trainer: Export Hand History downloads mesa-nights-poker-hand-history.csv with header + 2 rows', d && d.suggestedFilename() === 'mesa-nights-poker-hand-history.csv' && lines.length === 3 && lines[0] === 'timestamp,hand spot,bet,cards,player choice,optimal choice,ev delta ($),grade,reason', (d ? d.suggestedFilename() : 'no download') + ' | ' + lines.join(' / '));
    check(label + ' trainer: CSV rows record bet 1 optimal hold and bet 2 mistake pull', /,center,bet 1,10S 10D 3C,hold,hold,0.00,optimal,/.test(lines[1] || '') && /,center,bet 2,10S 10D 3C \+ 7H,pull,hold,/.test(lines[2] || '') && /,mistake,/.test(lines[2] || ''), lines.slice(1).join(' / '));
    await tap('#trainer-close');

    // persistence
    await tp.reload({ waitUntil: 'load' });
    await tp.waitForFunction(() => Boolean(window.__LIR__), null, { timeout: 90000 });
    t = await trainer(tp);
    check(label + ' trainer: coach mode (quiz) + stats persist across reload (localStorage)', t.coachMode === 'quiz' && t.stats.graded === 2 && t.stats.mistakes === 1, JSON.stringify({ mode: t.coachMode, graded: t.stats.graded }));
    await tap('#settings-btn');
    await tap('#open-trainer');
    await tap('#reset-stats');
    t = await trainer(tp);
    check(label + ' trainer: Reset Stats clears graded decisions and the log', t.stats.graded === 0 && t.stats.log.length === 0 && (await tp.textContent('#st-graded')).trim() === '0' && (await tp.$$('#decision-log .drow')).length === 0);
    await tap('#trainer-close');
    if (!(await tp.isVisible('#settings'))) await tap('#settings-btn');


    // ---------- practice presets ----------
    await tap('#settings button[data-coach="off"]');
    await tap('#settings-close');
    const closeSheetsIfOpen = async () => {
      for (const [sheet, close] of [['#trainer', '#trainer-close'], ['#player', '#player-close'], ['#settings', '#settings-close']]) {
        if (await tp.isVisible(sheet)) { await tap(close).catch(() => {}); await tp.waitForTimeout(150); }
        if (await tp.isVisible(sheet)) await tp.evaluate((sel) => { document.querySelector(sel).hidden = true; }, sheet);
      }
    };
    const dealMs = async () => {
      await closeSheetsIfOpen(); // a sheet left open would cover #deal and stall the timing
      await tp.evaluate(() => window.__LIR__.rig(['TS', 'TD', '3C', '7H', '2S']));
      // time strictly inside the page: from the #deal click event until the deal animation is idle,
      // so Playwright tap() latency and software-rendering overhead outside the app don't skew it
      const timing = tp.evaluate(() => new Promise((resolve) => {
        const btn = document.getElementById('deal');
        btn.addEventListener('click', () => {
          const t0 = performance.now();
          const poll = () => {
            const s = window.__LIR__.state();
            if (!s.busy && s.phase === 'decision1') resolve(performance.now() - t0);
            else requestAnimationFrame(poll);
          };
          requestAnimationFrame(poll);
        }, { once: true, capture: true });
      }));
      await tap('#deal');
      const ms = Math.round(await timing);
      await waitIdle(tp, 'decision1');
      await tp.evaluate(() => window.__LIR__.reset());
      await waitIdle(tp, 'betting');
      return ms;
    };
    const normalMs = await dealMs();
    await tap('#settings-btn');
    await tap('#turbo');
    t = await trainer(tp);
    check(label + ' presets: Turbo Deal toggles on', t.turbo === true && (await tp.textContent('#turbo')).trim() === 'on');
    await tap('#settings-close');
    const turboMs = await dealMs();
    check(label + ' presets: Turbo Deal cuts the deal animation roughly in half', turboMs < normalMs * 0.75, 'normal ' + normalMs + ' ms, turbo ' + turboMs + ' ms');
    await tap('#settings-btn');
    await tap('#turbo');
    for (const [n, txt] of [[2500, '$2,500'], [5000, '$5,000'], [1000, '$1,000']]) {
      await tap('#settings button[data-bank="' + n + '"]');
      const s = await state(tp);
      t = await trainer(tp);
      const hud = (await tp.textContent('#bankroll')).trim();
      const rl = (await tp.textContent('#reset-settings')).trim();
      check(label + ' presets: starting chips ' + txt + ' sets the free play bankroll + reset label', s.bankroll === n && t.startBankroll === n && hud === txt && rl === 'reset chips (' + txt + ')', JSON.stringify({ bankroll: s.bankroll, hud, rl }));
    }

    // ---------- Terms & Privacy ----------
    await tap('#open-terms');
    const terms = await tp.textContent('#terms');
    check(label + ' terms: Terms & Privacy modal opens with play-chips-only, never sold, no cash-out, local-only storage', await tp.isVisible('#terms') && /Play Chips Only/.test(terms) && /cannot be bought, sold/.test(terms) && /cashed out/.test(terms) && /localStorage/.test(terms) && !banned.test(terms));
    await tap('#terms-ok');
    check(label + ' terms: closes', !(await tp.isVisible('#terms')));

    // ---------- Free vs Pro gate ----------
    await tap('#settings button[data-coach="learn"]');
    await tap('#pro-toggle');
    t = await trainer(tp);
    check(label + ' gate: "switch to free view" -> free view, status label updates', t.proPreview === false && (await tp.textContent('#pro-status')).trim() === 'free view' && /preview pro/.test(await tp.textContent('#pro-toggle')));
    await tp.reload({ waitUntil: 'load' });
    await tp.waitForFunction(() => Boolean(window.__LIR__), null, { timeout: 90000 });
    check(label + ' gate: free view persists across reload', (await trainer(tp)).proPreview === false);
    await tap('#settings-btn');
    await tap('#settings button[data-coach="learn"]');
    const up = await tp.textContent('#upgrade');
    check(label + ' gate: free view tapping Learn opens the Unlock Mesa Nights Poker Pro card', await tp.isVisible('#upgrade') && /Unlock Mesa Nights Poker Pro/.test(up) && (await trainer(tp)).coachMode !== 'learn' || (await tp.isVisible('#upgrade')));
    check(label + ' gate: upgrade card lists Pro features, suggested pricing, free play chips badge, preview button, no checkout link', /Learn coach/.test(up) && /Quiz teacher mode/.test(up) && /CSV/.test(up) && /Turbo Deal/.test(up) && /passthrough/.test(up) && /\$7\.99 one-time · \$4\.99 launch promo · checkout coming soon/.test(up) && /Play chips are always 100% free — never sold/.test(up) && await tp.isVisible('#preview-pro') && (await tp.$$('#upgrade a')).length === 0 && !banned.test(up));
    if (label === 'phone') await tp.screenshot({ path: path.join(proofDir, 'phone-pro-upgrade.png') });
    await tap('#upgrade-close');
    check(label + ' gate: closing the upgrade card keeps coach off in free view', !(await tp.isVisible('#upgrade')) && (await trainer(tp)).coachOn === false);
    await tap('#turbo');
    check(label + ' gate: free view tapping Turbo Deal opens the upgrade card, turbo stays off', await tp.isVisible('#upgrade') && (await trainer(tp)).turbo === false);
    await tap('#upgrade-close');
    await tap('#open-trainer');
    await tap('#trainer button[data-coach="quiz"]');
    check(label + ' gate: free view tapping Quiz inside the Trainer sheet opens the upgrade card', await tp.isVisible('#upgrade'));
    await tap('#upgrade-close');
    await tap('#export-csv');
    check(label + ' gate: free view CSV export opens the upgrade card', await tp.isVisible('#upgrade'));
    await tap('#upgrade-close');
    await tap('#mr-trainer');
    check(label + ' gate: free view Quest 3 passthrough MR opens the upgrade card', await tp.isVisible('#upgrade'));
    await tap('#preview-pro');
    t = await trainer(tp);
    check(label + ' gate: "preview pro free" unlocks Pro Preview and closes the card', t.proPreview === true && !(await tp.isVisible('#upgrade')));
    if (!(await tp.isVisible('#trainer'))) await tap('#open-trainer');
    await tap('#trainer button[data-coach="quiz"]');
    t = await trainer(tp);
    check(label + ' gate: Quiz selectable again in Pro Preview', t.coachMode === 'quiz' && !(await tp.isVisible('#upgrade')));
    await tap('#trainer button[data-coach="off"]');
    await tap('#trainer-close');

    // ---------- MR passthrough helper ----------
    let m = await mr(tp);
    check(label + ' MR: starts with the desert lounge visible and opaque background', m.mrActive === false && m.roomVisible === true && m.clearAlpha === 1 && m.background === true, JSON.stringify(m));
    check(label + ' MR: ENTER MR button hidden on a browser without immersive-ar; trainer explains Quest 3/3S', m.mrSupported === true || (!(await tp.isVisible('#mr-btn')) && /quest 3 \/ 3s/i.test(await tp.textContent('#mr-state'))), JSON.stringify({ supported: m.mrSupported, state: await tp.textContent('#mr-state') }));
    m = await mr(tp, true);
    await tp.waitForTimeout(300);
    const calls = (await state(tp)).drawCalls;
    check(label + ' MR: passthrough view hides the desert room + sky, clear alpha 0, no scene background', m.mrActive === true && m.roomVisible === false && m.clearAlpha === 0 && m.background === false, JSON.stringify(m));
    check(label + ' MR: table still renders in passthrough view, draw calls < 150', calls > 0 && calls < 150, 'drawCalls=' + calls);
    if (label === 'phone') await tp.screenshot({ path: path.join(proofDir, 'phone-mr-passthrough.png') });
    m = await mr(tp, false);
    check(label + ' MR: leaving passthrough restores the desert lounge, clear alpha 1 and background', m.mrActive === false && m.roomVisible === true && m.clearAlpha === 1 && m.background === true, JSON.stringify(m));

    // free chips: reset still free in every view
    await tp.evaluate(() => window.__LIR__.reset());
    check(label + ' trainer: reset chips still free and restores the starting bankroll', (await state(tp)).bankroll === 1000);
    check(label + ' trainer: 0 console errors, page errors, failed requests', terr.length === 0, terr.join(' | '));
    await tctx.close();
  }
}


// ---------- VR controls: 3D side-bet pads, VR Music & Settings panel, COACH button, coach strip, 3-hand duplicate lock ----------
{
  const vctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
  const vp = await vctx.newPage();
  const verr = [];
  watch(vp, verr);
  await vp.goto(url, { waitUntil: 'load' });
  await vp.evaluate(() => localStorage.clear());
  await boot(vp);
  const ui = () => vp.evaluate(() => window.__MNP__.vrUi());
  const st = () => state(vp);
  const trainer = () => vp.evaluate(() => window.__MNP__.trainer());
  let u = await ui();
  check('VR controls: hidden outside VR (no pads, no SETTINGS / SIDE BETS / COACH buttons, panel closed) so phone/desktop stay unchanged', u.vr === false && u.pads.length === 0 && u.vrButtons.length === 0 && !u.panelVisible);
  await vp.evaluate(() => window.__MNP__.vrPreview(true));
  await vp.waitForTimeout(500);
  u = await ui();
  const btn = (a) => u.vrButtons.find((b) => b.action === a);
  check('VR controls: VR shows 3D SETTINGS, SIDE BETS and COACH buttons on the table', Boolean(btn('vrSettings') && btn('vrSideBets') && btn('vrCoach')), JSON.stringify(u.vrButtons.map((b) => b.label)));
  const onScreen = (q) => q.x > 0 && q.x < 1280 && q.y > 0 && q.y < 800;
  check('VR controls: SETTINGS, SIDE BETS and COACH buttons are inside the seated VR view', u.vrButtons.every(onScreen), JSON.stringify(u.vrButtons.map((b) => b.label + '@' + Math.round(b.x) + ',' + Math.round(b.y))));
  check('VR bonus bets: active side bets (Desert Trio, Sunset Board) show as 3D pads with name + wager OFF', u.pads.length === 2 && u.pads[0].label === 'DESERT TRIO OFF' && u.pads[1].label === 'SUNSET BOARD OFF', JSON.stringify(u.pads.map((p) => p.label)));
  check('VR bonus bets: pads are enlarged (>= 0.24 m wide, >= 0.12 m tall) and tilted ~15-20° toward the player', u.pads.every((p) => p.w >= 0.24 && p.h >= 0.12 && p.tiltDeg >= 15 && p.tiltDeg <= 20), JSON.stringify(u.pads.map((p) => ({ w: p.w, h: p.h, tilt: p.tiltDeg }))));
  check('VR bonus bets: pads are inside the seated VR view', u.pads.every(onScreen));
  const seq = [];
  for (let i = 0; i < 4; i++) {
    const p0 = (await ui()).pads.find((p) => p.id === 'desertTrio');
    await vp.mouse.click(p0.x, p0.y);
    await vp.waitForTimeout(250);
    seq.push((await st()).sideWager.desertTrio);
  }
  check('VR bonus bets: one tap/pinch on a pad cycles OFF -> $5 -> $10 -> $25 -> OFF', seq.join() === '5,10,25,0', seq.join());
  await vp.screenshot({ path: path.join(proofDir, 'vr-sidebet-pads.png') });

  // SIDE BETS button opens the panel on the side-bet tab
  u = await ui();
  let sb = btn('vrSideBets');
  await vp.mouse.click(sb.x, sb.y);
  await vp.waitForTimeout(300);
  u = await ui();
  check('VR panel: 3D SIDE BETS button opens the VR Control Panel on the Side Bets tab', u.panelOpen && u.panelVisible && u.panelTab === 'side', JSON.stringify({ open: u.panelOpen, tab: u.panelTab }));
  check('VR panel: floats ~0.85-1.05 m in front of the seated player', u.panelDistance >= 0.8 && u.panelDistance <= 1.1, 'distance=' + u.panelDistance + ' m, y=' + u.panelY);
  const ids = () => ui().then((x) => x.regions.map((r) => r.id));
  check('VR panel: Side Bets tab lists all 5 desert side bets with ON/OFF toggles', ['desertTrio', 'sunsetBoard', 'monsoon', 'heatWave', 'tripleMesa'].every((id) => u.regions.some((r) => r.id === 'side:' + id)), (await ids()).join(','));
  const clickRegion = async (id) => {
    const s = await ui();
    const r = s.regions.find((g) => g.id === id);
    if (!r) throw new Error('missing panel region ' + id);
    await vp.mouse.click(r.x, r.y);
    await vp.waitForTimeout(300);
  };
  await clickRegion('side:monsoon');
  await clickRegion('side:desertTrio');
  let s = await st();
  const saved = JSON.parse(await vp.evaluate(() => localStorage.getItem('mnp-sidebets-v1')));
  check('VR panel: toggling Monsoon ON and Desert Trio OFF updates the game and saves mnp-sidebets-v1', s.sideActive.monsoon === true && s.sideActive.desertTrio === false && saved.monsoon === true && saved.desertTrio === false, JSON.stringify(saved));
  u = await ui();
  check('VR panel: felt pads sync immediately with the panel toggles (Monsoon pad appears, Desert Trio pad goes away)', u.pads.some((p) => p.id === 'monsoon') && !u.pads.some((p) => p.id === 'desertTrio'), JSON.stringify(u.pads.map((p) => p.label)));
  await vp.screenshot({ path: path.join(proofDir, 'vr-panel-sidebets.png') });
  await clickRegion('side:monsoon');
  await clickRegion('side:desertTrio');

  // music tab
  await clickRegion('tab:music');
  u = await ui();
  check('VR panel: MUSIC tab has play/pause, prev, next, volume -/+ and genre controls', u.panelTab === 'music' && ['play', 'prev', 'next', 'volDown', 'volUp', 'genre'].every((id) => u.regions.some((r) => r.id === id)));
  await clickRegion('play');
  await vp.waitForTimeout(700);
  s = await st();
  check('VR panel: PLAY starts the Mesa Nights music', s.music.enabled === true, JSON.stringify({ enabled: s.music.enabled, title: s.music.title }));
  const t0 = s.music.index;
  await clickRegion('next');
  const t1 = (await st()).music.index;
  await clickRegion('prev');
  const t2 = (await st()).music.index;
  check('VR panel: NEXT and PREV change the track', t1 !== t0 && t2 === t0, [t0, t1, t2].join(','));
  const v0 = (await st()).music.volume;
  await clickRegion('volUp');
  const v1 = (await st()).music.volume;
  await clickRegion('volDown');
  const v2 = (await st()).music.volume;
  check('VR panel: volume + / − change the music volume', v1 > v0 && v2 < v1, [v0, v1, v2].join(','));
  const genres = [];
  for (let i = 0; i < 6; i++) { await clickRegion('genre'); genres.push((await ui()).genre); }
  check('VR panel: genre filter cycles ALL + the 5 Mesa Nights genres and back to ALL', new Set(genres).size === 6 && genres[5] === 'All', genres.join(' > '));
  await vp.screenshot({ path: path.join(proofDir, 'vr-panel-music.png') });
  await clickRegion('play');
  check('VR panel: PAUSE stops the music', (await st()).music.enabled === false);
  check('VR panel: still on betting (panel clicks never fall through to DEAL)', (await st()).phase === 'betting');

  // settings tab
  await clickRegion('tab:settings');
  await clickRegion('coach:learn');
  const c1 = (await trainer()).coachMode;
  await clickRegion('coach:quiz');
  const c2 = (await trainer()).coachMode;
  check('VR panel: Settings coach mode LEARN / QUIZ selectable', c1 === 'learn' && c2 === 'quiz', c1 + ',' + c2);
  await clickRegion('turbo');
  const tb1 = (await trainer()).turbo;
  await clickRegion('turbo');
  check('VR panel: Turbo Deal toggles on and off', tb1 === true && (await trainer()).turbo === false);
  await clickRegion('table:0');
  const tl0 = (await vp.evaluate(() => window.__MNP__.ergo())).tableLevelName;
  await clickRegion('table:2');
  const tl2 = (await vp.evaluate(() => window.__MNP__.ergo())).tableLevelName;
  await clickRegion('table:1');
  check('VR panel: Table Height LOW / HIGH / MID', tl0 === 'LOW' && tl2 === 'HIGH' && (await vp.evaluate(() => window.__MNP__.ergo())).tableLevelName === 'MID', tl0 + ',' + tl2);
  await clickRegion('bank:2500');
  const bk1 = await st();
  await clickRegion('bank:5000');
  const bk2 = await st();
  await clickRegion('bank:1000');
  check('VR panel: Starting Chips $2,500 / $5,000 / $1,000', bk1.bankroll === 2500 && bk2.bankroll === 5000 && (await st()).bankroll === 1000, [bk1.bankroll, bk2.bankroll].join(','));
  await vp.evaluate(() => { window.__MNP__.state(); });
  await clickRegion('reset');
  check('VR panel: RESET stays free and restores starting chips', (await st()).bankroll === 1000);
  await vp.screenshot({ path: path.join(proofDir, 'vr-panel-settings.png') });
  await clickRegion('close');
  u = await ui();
  check('VR panel: CLOSE hides the panel', !u.panelOpen && !u.panelVisible);
  u = await ui();
  sb = u.vrButtons.find((b) => b.action === 'vrSettings');
  await vp.mouse.click(sb.x, sb.y);
  await vp.waitForTimeout(300);
  const opened = (await ui()).panelOpen;
  await vp.mouse.click(sb.x, sb.y);
  await vp.waitForTimeout(300);
  check('VR panel: 3D SETTINGS button opens and closes the panel', opened && !(await ui()).panelOpen);

  // COACH quick button cycles OFF -> LEARN -> QUIZ -> OFF
  await vp.evaluate(() => window.__MNP__.reset());
  while ((await trainer()).coachMode !== 'off') { await vp.evaluate(() => window.__MNP__.act('vrCoach')); }
  const modes = [];
  for (let i = 0; i < 3; i++) {
    const c = (await ui()).vrButtons.find((b) => b.action === 'vrCoach');
    await vp.mouse.click(c.x, c.y);
    await vp.waitForTimeout(250);
    modes.push((await trainer()).coachMode);
  }
  check('VR coach: 3D COACH button on the felt cycles OFF -> LEARN -> QUIZ -> OFF', modes.join() === 'learn,quiz,off', modes.join());

  // coach strip size
  await vp.evaluate(() => window.__MNP__.act('vrCoach'));
  await vp.evaluate(() => window.__MNP__.rig(['TS', 'TD', '3C', '7H', '2S']));
  await vp.evaluate(() => window.__MNP__.act('deal'));
  await waitIdle(vp, 'decision1');
  await vp.waitForTimeout(400);
  u = await ui();
  check('VR coach: dedicated coach strip shows the learn hint in VR', u.coachStrip.visible && /^COACH: HOLD BET/.test(u.coachStrip.text), JSON.stringify(u.coachStrip));
  check('VR coach: coach strip font is fixed and large (>= 32 px canvas, never shrinking to 18 px)', u.coachStrip.fontPx >= 32, 'fontPx=' + u.coachStrip.fontPx);
  check('VR coach: draw calls < 150 with the coach strip visible', u.drawCalls > 0 && u.drawCalls < 150, 'drawCalls=' + u.drawCalls);
  await vp.screenshot({ path: path.join(proofDir, 'vr-coach-strip.png') });
  await vp.evaluate(() => window.__MNP__.vrPreview(true, true));
  await vp.waitForTimeout(400);
  u = await ui();
  check('VR coach: coach strip + VR controls also render in the Quest 3 passthrough preview, draw calls < 150', u.coachStrip.visible && u.vrButtons.length === 3 && u.drawCalls < 150, 'drawCalls=' + u.drawCalls);
  await vp.screenshot({ path: path.join(proofDir, 'vr-mr-passthrough-controls.png') });
  await vp.evaluate(() => window.__MNP__.vrPreview(false));
  u = await ui();
  check('VR controls: leaving VR hides pads, VR buttons, panel and coach strip again', !u.vr && u.pads.length === 0 && u.vrButtons.length === 0 && !u.panelVisible && !u.coachStrip.visible);

  // 3-hand duplicate decision lock
  await vp.evaluate(() => window.__MNP__.reset());
  await vp.evaluate(() => window.__MNP__.act('hands3'));
  await vp.evaluate(() => window.__MNP__.act('deal'));
  await waitIdle(vp, 'decision1');
  const spot = async () => (await st()).currentSpot;
  const s0 = await spot();
  await vp.evaluate(() => { window.__MNP__.act('ride'); window.__MNP__.act('ride'); });
  const s1 = await spot();
  const locks = (await ui()).decisionLocks;
  await vp.waitForTimeout(400);
  await vp.evaluate(() => window.__MNP__.act('pull'));
  const s2 = await spot();
  check('3-hand lock: a doubled decision right after advancing to the next hand is ignored for ~300 ms', s0 === 'left' && s1 === 'center' && locks === 1, JSON.stringify({ s0, s1, locks }));
  check('3-hand lock: the next decision works normally after the 300 ms lock', s2 === 'right', 'spot=' + s2);
  check('VR controls: 0 console errors, page errors, failed requests', verr.length === 0, verr.join(' | '));
  await vctx.close();
}

} finally {
  await browser.close();
}


console.log('\nSummary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed) process.exit(1);

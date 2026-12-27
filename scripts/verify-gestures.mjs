// Headless checks for the installable PWA + hand gestures. Usage: node scripts/verify-gestures.mjs [url]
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

// HTTP checks (no login, plain GET)
for (const p of ['', 'manifest.webmanifest', 'sw.js', 'icons/icon-192.png', 'icons/icon-512.png']) {
  const res = await fetch(new URL(p, url), { redirect: 'manual' });
  check('HTTP 200 ' + (p || '(index)'), res.status === 200, res.status + ' ' + (res.headers.get('content-type') || ''));
}
{
  const m = await (await fetch(new URL('manifest.webmanifest', url))).json();
  check('manifest fields', m.name === 'Mesa Nights Poker' && m.short_name === 'Mesa Poker' && m.start_url === '/mesa-nights-poker/' && m.scope === '/mesa-nights-poker/' && m.display === 'standalone' && m.orientation === 'any' && !!m.background_color && !!m.theme_color);
  check('manifest icons 192 + 512, any maskable', ['192x192', '512x512'].every((s) => m.icons.some((i) => i.sizes === s && i.type === 'image/png' && /any/.test(i.purpose) && /maskable/.test(i.purpose))));
  for (const i of m.icons) {
    const r = await fetch(new URL(i.src, new URL('manifest.webmanifest', url)));
    check('manifest icon loads ' + i.src, r.status === 200);
  }
}

const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
const page = await ctx.newPage();
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
page.on('response', (r) => { if (r.status() >= 400) errors.push('HTTP ' + r.status() + ' ' + r.url()); });
await page.goto(url, { waitUntil: 'load' });
await page.waitForFunction(() => Boolean(window.__MNP__), null, { timeout: 90000 });
await page.evaluate(() => window.__MNP__.reset());

// PWA wiring
const links = await page.evaluate(() => ({
  manifest: document.querySelector('link[rel=manifest]')?.getAttribute('href') ?? null,
  theme: document.querySelector('meta[name=theme-color]')?.getAttribute('content') ?? null,
  apple: document.querySelector('link[rel=apple-touch-icon]')?.getAttribute('href') ?? null,
}));
check('index links manifest', links.manifest === './manifest.webmanifest', String(links.manifest));
check('index has theme-color', Boolean(links.theme), String(links.theme));
check('index links apple-touch-icon', links.apple === './icons/icon-192.png', String(links.apple));
const sw = await page.evaluate(async () => {
  if (!('serviceWorker' in navigator)) return { supported: false };
  const reg = await Promise.race([navigator.serviceWorker.ready, new Promise((r) => setTimeout(() => r(null), 20000))]);
  if (!reg) return { supported: true, ready: false };
  const keys = await caches.keys();
  const shell = keys.find((k) => k.endsWith('-shell'));
  const cached = shell ? (await (await caches.open(shell)).keys()).map((r) => new URL(r.url).pathname) : [];
  return { supported: true, ready: true, scope: reg.scope, script: reg.active?.scriptURL, keys, cached };
});
check('service worker registered + active', sw.ready === true, JSON.stringify({ scope: sw.scope, script: sw.script }));
check('service worker scope is the app path', Boolean(sw.scope && sw.scope.endsWith('/mesa-nights-poker/')), String(sw.scope));
check('app shell precached (index, manifest, icons, models)', ['index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'models/casino-props.glb'].every((f) => (sw.cached || []).some((c) => c.endsWith('/mesa-nights-poker/' + f))), (sw.cached || []).join(' '));

// hold a synthetic pose on one hand for ms, stepping 16 ms with explicit timestamps
let clock = 100000;
async function hold(side, pose, ms, step = 16) {
  const r = await page.evaluate(([side, pose, ms, step, t0]) => {
    const out = [];
    for (let t = t0; t <= t0 + ms; t += step) { const r = window.__MNP__.gesturePose(side, pose, t); if (r.fired) out.push(r.fired); }
    return out;
  }, [side, pose, ms, step, clock]);
  clock += ms + step;
  return r;
}
const release = (side) => hold(side, 'open', 300);
const state = () => page.evaluate(() => window.__MNP__.state());
const idle = (phase) => page.waitForFunction((ph) => { const s = window.__MNP__.state(); return !s.busy && (!ph || s.phase === ph); }, phase ?? null, { timeout: 30000 });
const gd = () => page.evaluate(() => window.__MNP__.gestures());
const deciding = async () => (await state()).phase.startsWith('decision');

await page.evaluate(() => { window.__MNP__.vrPreview(true); window.__MNP__.gestureReset(); });
let g = await gd();
check('hand gestures default ON', g.enabled === true && g.settingsToggle === 'on', JSON.stringify({ enabled: g.enabled, toggle: g.settingsToggle }));

// OK -> DEAL while betting
await idle('betting');
let f = await hold('right', 'ok', 300);
check('OK held 300 ms -> no deal yet', f.length === 0 && (await state()).phase === 'betting');
f = await hold('right', 'ok', 200);
let s = await state();
check('OK held past 400 ms while betting -> DEAL', f.includes('ok') && s.phase !== 'betting', 'phase ' + s.phase);
await release('right');
await idle('decision1');

// thumbs down -> PULL BET
f = await hold('left', 'thumbsDown', 600);
g = await gd();
check('thumbs down during decision -> PULL BET', f.includes('thumbsDown') && g.log.at(-1)?.acted === true, JSON.stringify(g.log.at(-1)));
check('toast shows PULL BET', /PULL BET/.test(g.toast.text), g.toast.text);
await release('left');
await idle();
await page.waitForTimeout(1000);
if (await deciding()) {
  f = await hold('right', 'thumbsUp', 600);
  g = await gd();
  check('thumbs up during decision -> HOLD BET', f.includes('thumbsUp') && g.log.at(-1)?.acted === true, JSON.stringify(g.log.at(-1)));
  check('toast shows HOLD BET', /HOLD BET/.test(g.toast.text), g.toast.text);
  await page.screenshot({ path: path.join(proofDir, 'vr-gesture-toast.png') });
  await release('right');
} else {
  check('thumbs up during decision -> HOLD BET', false, 'not in a decision phase: ' + (await state()).phase);
}

// wrong phase: OK during decision
await idle();
if (await deciding()) {
  f = await hold('right', 'ok', 900);
  check('OK during decision -> nothing', f.length === 0);
  await release('right');
}

// left palm up toggles the VR panel
await page.waitForTimeout(1000);
const pOpen = (await page.evaluate(() => window.__MNP__.vrUi())).panelOpen;
f = await hold('left', 'palmUp', 600);
let ui = await page.evaluate(() => window.__MNP__.vrUi());
check('left palm up -> VR panel toggles', f.includes('palmUp') && ui.panelOpen === !pOpen, 'open ' + pOpen + ' -> ' + ui.panelOpen);
await release('left');
await page.waitForTimeout(1000);
f = await hold('left', 'palmUp', 600);
ui = await page.evaluate(() => window.__MNP__.vrUi());
check('left palm up again -> VR panel toggles back', f.includes('palmUp') && ui.panelOpen === pOpen, 'open -> ' + ui.panelOpen);
await release('left');
await page.waitForTimeout(1000);
f = await hold('right', 'palmUp', 900);
check('right palm up -> no menu toggle', f.length === 0);

// false positives
for (const p of ['open', 'relaxed', 'fist', 'pinch']) {
  const a = await hold('right', p, 1200);
  const b = await hold('left', p, 1200);
  check(p + ' held -> no gesture', a.length === 0 && b.length === 0);
}

// settings toggle OFF disables gestures (desktop settings sheet)
await page.evaluate(() => window.__MNP__.vrPreview(false));
await page.click('#settings-btn');
const cheat = await page.$$eval('#settings .gcheat li', (els) => els.map((e) => e.textContent.trim()));
check('desktop Settings sheet has 4-line gesture cheat sheet', cheat.length === 4, cheat.join(' | '));
await page.locator('#settings .gcheat').scrollIntoViewIfNeeded();
await page.waitForTimeout(300);
await page.screenshot({ path: path.join(proofDir, 'settings-hand-gestures.png') });
await page.click('#gestures');
g = await gd();
check('Settings toggle turns gestures OFF', g.enabled === false && g.settingsToggle === 'off');
await page.click('#settings-close');
await page.evaluate(() => window.__MNP__.vrPreview(true));
await idle();
if ((await state()).phase === 'betting') {
  f = await hold('right', 'ok', 900);
  check('gestures OFF: OK does not deal', f.length === 0 && (await state()).phase === 'betting');
}
await page.evaluate(() => window.__MNP__.vrPreview(false));
await page.click('#settings-btn');
await page.click('#gestures');
await page.click('#settings-close');
g = await gd();
check('Settings toggle turns gestures back ON', g.enabled === true);

// VR settings tab: gesture toggle + cheat sheet visible
await page.evaluate(() => { window.__MNP__.vrPreview(true); window.__MNP__.act('vrSettings'); });
await page.waitForTimeout(500);
ui = await page.evaluate(() => window.__MNP__.vrUi());
const ids = ui.regions.map((r) => r.id);
check('VR Settings tab has HAND GESTURES toggle', ui.panelOpen && ui.panelTab === 'settings' && ids.includes('gestures'), ids.join(','));
check('VR Settings tab keeps coach / turbo / table / chips / reset controls', ['coach:off', 'coach:learn', 'coach:quiz', 'turbo', 'table:0', 'table:2', 'bank:1000', 'bank:5000', 'reset'].every((id) => ids.includes(id)), ids.join(','));
await page.screenshot({ path: path.join(proofDir, 'vr-panel-settings-gestures.png') });

// offline: reload with the network cut, served from the service worker cache
await page.evaluate(() => window.__MNP__.vrPreview(false));
await page.waitForTimeout(1500);
await ctx.setOffline(true);
let offlineOk = false;
try {
  await page.reload({ waitUntil: 'load', timeout: 30000 });
  await page.waitForFunction(() => Boolean(window.__MNP__), null, { timeout: 60000 });
  offlineOk = true;
} catch (e) { errors.push('offline reload failed: ' + e.message); }
check('offline reload works from the service worker cache', offlineOk);
await ctx.setOffline(false);

check('0 console errors & 0 page errors', errors.length === 0, errors.join(' || '));
await browser.close();
console.log('\nPWA + gestures summary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed) process.exit(1);

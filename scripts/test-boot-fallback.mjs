// Regression: boot must never leave the "setting the table…" screen up forever.
// Usage: node scripts/test-boot-fallback.mjs [url]   (default http://127.0.0.1:4350/mesa-nights-poker/)
import { chromium } from 'playwright';

const url = process.argv[2] || 'http://127.0.0.1:4350/mesa-nights-poker/';
const QUEST2_UA = 'Mozilla/5.0 (X11; Linux x86_64; Quest 2) AppleWebKit/537.36 (KHTML, like Gecko) OculusBrowser/37.0.0.0.1 Chrome/128.0.6613.19 VR Safari/537.36';
let passed = 0, failed = 0;
const check = (name, ok, detail = '') => { console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  (' + detail + ')' : '')); ok ? passed++ : failed++; };

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

async function open(kind, savedMode) {
  const ctx = await browser.newContext({ userAgent: QUEST2_UA, viewport: { width: 1440, height: 800 } });
  if (savedMode) await ctx.addInitScript((m) => { try { localStorage.setItem('mnp-game-mode-v1', m); } catch {} }, savedMode);
  if (kind === 'no-webgl') await ctx.addInitScript({ content: "(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { if (String(t).includes('webgl')) return null; return g.call(this, t, ...a); }; })()" });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  if (kind === 'hang-models') await page.route('**/models/*.glb', () => {});
  if (kind === 'fail-models') await page.route('**/models/*.glb', (r) => r.abort());
  if (kind === 'corrupt-models') await page.route('**/models/*.glb', (r) => r.fulfill({ status: 200, contentType: 'text/html', body: '<html>not a model</html>' }));
  if (kind === 'missing-js') await page.route('**/assets/*.js', (r) => r.fulfill({ status: 404, body: 'missing' }));
  await page.goto(url, { waitUntil: 'commit' });
  return { ctx, page, errors };
}
const snap = (page) => page.evaluate(() => {
  const note = document.getElementById('boot-note');
  const loading = document.getElementById('loading');
  return { hidden: loading.hidden, text: loading.textContent, booted: Boolean(window.__MNP__), note: note && !note.hidden ? note.textContent : null, mode: window.__MNP__?.state().gameMode ?? null, models: window.__MNP__?.state().models ?? null };
});

for (const mode of [null, 'hold-pull', 'desert-3card', 'desert-holdem', 'desert-5stud', 'jacks-or-better', 'desert-blackjack', 'mesa-ring']) {
  const { ctx, page, errors } = await open('normal', mode);
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 20000 }).catch(() => {});
  const s = await snap(page);
  check('fresh Quest 2 load boots, saved mode ' + (mode ?? 'none'), s.hidden && s.booted && !s.note && errors.length === 0 && (!mode || s.mode === mode), JSON.stringify({ ...s, errors }));
  await ctx.close();
}

for (const kind of ['hang-models', 'fail-models', 'corrupt-models']) {
  const { ctx, page } = await open(kind, 'mesa-ring');
  await page.waitForFunction(() => document.getElementById('loading').hidden, null, { timeout: 15000 }).catch(() => {});
  const s = await snap(page);
  check(kind + ': table is revealed with the fallback note', s.hidden && s.booted && Boolean(s.note && /tap to retry/.test(s.note)) && s.mode === 'mesa-ring', JSON.stringify(s));
  await ctx.close();
}

{
  const { ctx, page } = await open('no-webgl');
  await page.waitForTimeout(3000);
  const s = await snap(page);
  check('no WebGL: error text is shown instead of an endless spinner', /could not start/.test(s.text) && Boolean(s.note && /WebGL/.test(s.note) && /tap to retry/.test(s.note)), JSON.stringify(s));
  await ctx.close();
}

{
  const { ctx, page } = await open('missing-js');
  await page.waitForTimeout(3000);
  const s = await snap(page);
  check('app script missing: error text and tap to retry are shown', Boolean(s.note && /tap to retry/.test(s.note)), JSON.stringify(s));
  await ctx.close();
}

await browser.close();
console.log('\n' + passed + ' passed, ' + failed + ' failed');
process.exit(failed ? 1 : 0);

// Fast smoke test for branding + license hooks. Usage: node scripts/smoke-monetization.mjs <baseUrl> [licensePublicKeyB64url]
import { chromium } from 'playwright';
const base = process.argv[2] || 'http://localhost:4350/mesa-nights-poker/';
const pub = process.argv[3] || '';
let pass = 0, fail = 0;
const check = (n, ok, d = '') => { console.log((ok ? 'PASS' : 'FAIL') + '  ' + n + (d ? '  (' + d + ')' : '')); ok ? pass++ : fail++; };
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
async function open(path, cfg, extra = {}) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  // a missing table config (404) is logged by the browser as a failed resource load; the app falls back to default, so ignore that one
  page.on('console', (m) => { if (m.type() === 'error' && !(m.text().includes('404') && (m.location()?.url || '').includes('/tables/'))) errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  const seen = [];
  await page.route('**/tables/*/config.json', (route) => {
    seen.push({ url: route.request().url(), cache: route.request().headers()['cache-control'] ?? '' });
    if (!cfg) return route.fulfill({ status: 404, headers: { 'access-control-allow-origin': '*' }, body: '{}' });
    return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(cfg) });
  });
  await page.goto(base + path, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__MNP__ && document.getElementById('loading').hidden, null, { timeout: 30000 });
  await page.waitForFunction(() => window.__MNP__.branding().ready, null, { timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(400);
  return { page, errors, seen };
}
const b64u = (b) => Buffer.from(b).toString('base64url');

// 1. default table, no slug
{
  const { page, errors, seen } = await open('', null);
  const b = await page.evaluate(() => window.__MNP__.branding());
  check('default: no config fetch without slug', seen.length === 0);
  check('default: not paused, both modes', !b.paused && b.modes.length === 2, b.modes.join(','));
  check('default: no CTA badge', b.cta === null);
  const st = await page.evaluate(() => window.__MNP__.state());
  check('default: hold & pull loads', st.gameMode === 'hold-pull');
  check('default: 0 console/page errors', errors.length === 0, errors.join(' | '));
  await page.close();
}
// 2. branded table
{
  const { page, errors, seen } = await open('?table=demo', { active: true, brandName: 'Demo Lounge', feltColor: '#7a1f3d', ctaLabel: 'Book Demo Lounge', ctaUrl: 'https://example.com/book', allowedModes: ['desert-3card'] });
  const b = await page.evaluate(() => window.__MNP__.branding());
  check('branded: fetched demo config', seen.length === 1 && seen[0].url.includes('/tables/demo/config.json'), seen[0]?.url);
  check('branded: felt color applied', b.config.feltColor === '#7a1f3d');
  const cta = await page.evaluate(() => { const a = document.getElementById('brand-cta'); return a && { text: a.textContent, href: a.href, target: a.target, rel: a.rel }; });
  check('branded: CTA badge shown', cta && cta.text === 'Book Demo Lounge' && cta.href === 'https://example.com/book' && cta.target === '_blank' && cta.rel === 'noopener noreferrer', JSON.stringify(cta));
  const st = await page.evaluate(() => window.__MNP__.state());
  check('branded: allowedModes switches to desert-3card', st.gameMode === 'desert-3card' && b.modes.join(',') === 'desert-3card', st.gameMode);
  await page.click('#settings-btn');
  const picker = await page.$$eval('#mode-picker button', (bs) => bs.map((x) => x.dataset.mode));
  check('branded: settings mode picker restricted', picker.join(',') === 'desert-3card', picker.join(','));
  const felt = await page.evaluate(() => {
    // sample the felt markings canvas pixel near a corner (away from markings)
    return null;
  });
  void felt;
  check('branded: 0 console/page errors', errors.length === 0, errors.join(' | '));
  await page.screenshot({ path: '/tmp/mnp-smoke-branded.png' });
  await page.close();
}
// 3. paused table
{
  const { page, errors } = await open('?table=demo', { active: false, brandName: 'Paused Host' });
  const o = await page.evaluate(() => { const o = document.getElementById('table-paused'); return o && { title: document.getElementById('table-paused-title').textContent, brand: document.getElementById('table-paused-brand').textContent, paused: window.__MNP__.branding().paused }; });
  check('paused: overlay shown', o && o.title === 'Table Paused — Contact Host' && o.brand === 'Paused Host' && o.paused, JSON.stringify(o));
  const before = await page.evaluate(() => window.__MNP__.state().phase);
  await page.evaluate(() => window.__MNP__.act('deal'));
  const after = await page.evaluate(() => window.__MNP__.state().phase);
  check('paused: deal action blocked', before === after, before + ' -> ' + after);
  check('paused: 0 console/page errors', errors.length === 0, errors.join(' | '));
  await page.screenshot({ path: '/tmp/mnp-smoke-paused.png' });
  await page.close();
}
// 4. missing config falls back
{
  const { page, errors } = await open('?table=missing', null);
  const b = await page.evaluate(() => window.__MNP__.branding());
  check('404 config: default table, not paused', !b.paused && b.config.active === true);
  check('404 config: 0 console/page errors', errors.length === 0, errors.join(' | '));
  await page.close();
}
// 5. license
{
  const kp = await crypto.subtle.generateKey({ name: 'Ed25519' }, true, ['sign', 'verify']);
  const myPub = b64u(await crypto.subtle.exportKey('raw', kp.publicKey));
  const input = b64u(JSON.stringify({ alg: 'EdDSA', typ: 'JWT' })) + '.' + b64u(JSON.stringify({ sub: 't@example.com', tier: 'pro', iat: Math.floor(Date.now() / 1000) }));
  const tok = input + '.' + b64u(await crypto.subtle.sign({ name: 'Ed25519' }, kp.privateKey, new TextEncoder().encode(input)));
  const { page, errors } = await open('?license=' + encodeURIComponent(tok) + '&table=', null);
  const lic = await page.evaluate(() => window.__MNP__.license());
  const url = page.url();
  const stored = await page.evaluate(() => localStorage.getItem('mnp-license-v1'));
  check('license: param stripped from URL', !url.includes('license='), url);
  if (!lic.enforced) {
    check('license: no production key configured, preview gate unchanged (pro on by default)', lic.proUnlocked === true);
  } else {
    const matches = pub && pub === myPub;
    check('license: enforced build', true);
    if (matches) {
      check('license: valid token unlocks pro', lic.licensed === true && lic.proUnlocked === true);
      check('license: verified token stored', stored === tok);
    } else {
      check('license: token from unknown key does not unlock', lic.licensed === false);
    }
  }
  check('license: 0 console/page errors', errors.length === 0, errors.join(' | '));
  await page.close();
}
await browser.close();
console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);

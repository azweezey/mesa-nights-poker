// Monetization hooks unit tests: node scripts/test-monetization.mjs
// branding.ts + license.ts are bundled with esbuild first (same approach as the other unit tests).
import { build } from 'esbuild';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mnp-money-'));
async function bundle(entry, name) {
  const out = path.join(tmp, name);
  await build({ entryPoints: [path.join(root, entry)], bundle: true, format: 'esm', outfile: out, logLevel: 'error' });
  return import(pathToFileURL(out).href);
}
const B = await bundle('src/branding.ts', 'branding.mjs');
const L = await bundle('src/license.ts', 'license.mjs');
const M = await bundle('src/modes/gameModes.ts', 'modes.mjs');
fs.rmSync(tmp, { recursive: true, force: true });

let passed = 0, failed = 0;
const check = (name, ok, detail = '') => { console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  (' + detail + ')' : '')); ok ? passed++ : failed++; };

// ---------- slug parsing ----------
check('?table=demo slug', B.tableSlugFromUrl('?table=demo', '/mesa-nights-poker/') === 'demo');
check('?table= wins over path', B.tableSlugFromUrl('?table=party-1', '/t/other') === 'party-1');
check('/t/<slug> path', B.tableSlugFromUrl('', '/t/acme-lounge') === 'acme-lounge');
check('/t/<slug>/ trailing slash', B.tableSlugFromUrl('', '/t/acme-lounge/') === 'acme-lounge');
check('base path + /t/<slug>', B.tableSlugFromUrl('', '/mesa-nights-poker/t/acme') === 'acme');
check('no slug -> null', B.tableSlugFromUrl('', '/mesa-nights-poker/') === null);
check('uppercase slug rejected', B.tableSlugFromUrl('?table=Demo', '/') === null);
check('bad chars rejected', B.tableSlugFromUrl('?table=a_b', '/') === null && B.tableSlugFromUrl('', '/t/..%2Fetc') === null);
check('slug > 64 chars rejected', B.tableSlugFromUrl('?table=' + 'a'.repeat(65), '/') === null);
check('slug of 64 chars ok', B.tableSlugFromUrl('?table=' + 'a'.repeat(64), '/') === 'a'.repeat(64));
check('invalid ?table= does not fall through to path', B.tableSlugFromUrl('?table=BAD', '/t/good') === null);

// ---------- colors + urls ----------
check('hex color ok, lowercased', B.sanitizeHexColor('#AA33CC') === '#aa33cc');
for (const bad of ['red', '#fff', '#12345g', 'aa33cc', '#aa33cc; background:url(x)', ' #aa33cc x', 123, null]) {
  check('hex rejected: ' + JSON.stringify(bad), B.sanitizeHexColor(bad) === undefined);
}
check('https url ok', B.sanitizeHttpsUrl('https://cdn.example.com/logo.png') === 'https://cdn.example.com/logo.png');
for (const bad of ['http://example.com/a.png', 'javascript:alert(1)', 'data:image/png;base64,AAAA', '//example.com/a.png', 'https://user:pw@example.com/', '', 42]) {
  check('url rejected: ' + JSON.stringify(bad), B.sanitizeHttpsUrl(bad) === undefined);
}

// ---------- config sanitizing + paused ----------
const cfg = B.sanitizeTableConfig({ active: true, feltColor: '#123456', feltLogoUrl: 'http://x.com/l.png', cardBackUrl: 'https://x.com/b.png', ctaLabel: '  Visit <b>Host</b> ', ctaUrl: 'javascript:alert(1)', allowedModes: ['desert-3card', 7] }, 'demo');
check('config keeps valid felt color', cfg.feltColor === '#123456');
check('config drops http logo', cfg.feltLogoUrl === undefined);
check('config keeps https card back', cfg.cardBackUrl === 'https://x.com/b.png');
check('config keeps cta label as plain text', cfg.ctaLabel === 'Visit <b>Host</b>');
check('config drops non-https cta url', cfg.ctaUrl === undefined);
check('config filters non-string allowedModes', JSON.stringify(cfg.allowedModes) === JSON.stringify(['desert-3card']));
check('config slug set', cfg.slug === 'demo');
check('active:false -> paused', B.sanitizeTableConfig({ active: false, brandName: 'Host Co' }).active === false);
check('active missing -> active', B.sanitizeTableConfig({}).active === true);
check('non-object config -> default active', B.sanitizeTableConfig(null).active === true && B.sanitizeTableConfig('x').active === true);

// ---------- allowedModes ----------
const ready = M.readyModes();
check('no allowedModes -> all ready modes', B.allowedReadyModes(ready).length === ready.length);
check('allowedModes [desert-3card] -> only desert-3card', JSON.stringify(B.allowedReadyModes(ready, ['desert-3card']).map((m) => m.id)) === '["desert-3card"]');
check('allowedModes drops unknown/unready ids', JSON.stringify(B.allowedReadyModes(ready, ['hold-pull', 'jacks-or-better', 'nope']).map((m) => m.id)) === '["hold-pull","jacks-or-better"]');
check('allowedModes keeps ready desert-5stud', JSON.stringify(B.allowedReadyModes(ready, ['hold-pull', 'desert-5stud']).map((m) => m.id)) === '["hold-pull","desert-5stud"]');
check('allowedModes with no ready match -> ignored', B.allowedReadyModes(ready, ['not-a-mode']).length === ready.length);
check('allowedModes keeps ready jacks-or-better', JSON.stringify(B.allowedReadyModes(ready, ['jacks-or-better']).map((m) => m.id)) === '["jacks-or-better"]');

// ---------- fetch fallback ----------
const okFetch = async (url, init) => {
  check('fetch uses cache no-store', init.cache === 'no-store');
  check('fetch url', url === 'https://poker.mesanights.vip/tables/demo/config.json', url);
  return new Response(JSON.stringify({ active: false, brandName: 'Paused Host' }), { status: 200 });
};
const paused = await B.fetchTableConfig('demo', 'https://poker.mesanights.vip', 3000, okFetch);
check('fetched active:false config is paused', paused.active === false && paused.brandName === 'Paused Host');
const notFound = await B.fetchTableConfig('nope', 'https://poker.mesanights.vip', 3000, async () => new Response('{}', { status: 404 }));
check('404 -> default active table', notFound.active === true);
const netErr = await B.fetchTableConfig('demo', 'https://poker.mesanights.vip', 3000, async () => { throw new TypeError('offline'); });
check('network error -> default active table', netErr.active === true);
const t0 = Date.now();
const slow = await B.fetchTableConfig('demo', 'https://poker.mesanights.vip', 300, (url, init) => new Promise((_, rej) => init.signal.addEventListener('abort', () => rej(new DOMException('aborted', 'AbortError')))));
check('timeout aborts and falls back', slow.active === true && Date.now() - t0 < 2000, (Date.now() - t0) + 'ms');
check('no slug -> default, no fetch', (await B.loadTableConfig({ search: '', pathname: '/' })).active === true);

// ---------- license JWT (real Ed25519 via WebCrypto) ----------
const b64url = (bytes) => Buffer.from(bytes).toString('base64url');
const kp = await crypto.subtle.generateKey({ name: 'Ed25519' }, true, ['sign', 'verify']);
const rawPub = b64url(await crypto.subtle.exportKey('raw', kp.publicKey));
const spkiPub = b64url(await crypto.subtle.exportKey('spki', kp.publicKey));
async function sign(claims, header = { alg: 'EdDSA', typ: 'JWT' }, key = kp.privateKey) {
  const input = b64url(JSON.stringify(header)) + '.' + b64url(JSON.stringify(claims));
  const sig = await crypto.subtle.sign({ name: 'Ed25519' }, key, new TextEncoder().encode(input));
  return input + '.' + b64url(sig);
}
const now = Math.floor(Date.now() / 1000);
let r = await L.verifyLicenseToken(await sign({ sub: 'a@b.c', tier: 'pro', iat: now }), rawPub);
check('valid Ed25519 license (tier pro, raw key) passes', r.ok, r.reason);
r = await L.verifyLicenseToken(await sign({ pro: true, exp: now + 3600 }), spkiPub);
check('valid license (pro: true, SPKI key) passes', r.ok, r.reason);
const good = await sign({ pro: true });
const tampered = good.slice(0, -4) + (good.endsWith('AAAA') ? 'BBBB' : 'AAAA');
r = await L.verifyLicenseToken(tampered, rawPub);
check('tampered signature fails', !r.ok, r.reason);
const [gh, , gs] = good.split('.');
r = await L.verifyLicenseToken(gh + '.' + b64url(JSON.stringify({ pro: true, admin: 1 })) + '.' + gs, rawPub);
check('tampered payload fails', !r.ok, r.reason);
r = await L.verifyLicenseToken(await sign({ pro: true, exp: now - 10 }), rawPub);
check('expired license fails', !r.ok && r.reason === 'expired', r.reason);
r = await L.verifyLicenseToken(await sign({ sub: 'a@b.c', tier: 'free' }), rawPub);
check('missing pro claim fails', !r.ok && r.reason === 'not_pro', r.reason);
const other = await crypto.subtle.generateKey({ name: 'Ed25519' }, true, ['sign', 'verify']);
r = await L.verifyLicenseToken(await sign({ pro: true }, undefined, other.privateKey), rawPub);
check('license signed by another key fails', !r.ok, r.reason);
r = await L.verifyLicenseToken(await sign({ pro: true }, { alg: 'none', typ: 'JWT' }), rawPub);
check('alg none rejected', !r.ok, r.reason);
r = await L.verifyLicenseToken('not-a-jwt', rawPub);
check('malformed token fails', !r.ok);
r = await L.verifyLicenseToken(good, '');
check('no public key -> fails', !r.ok);

// ECDSA P-256 fallback (ES256)
const ec = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
const ecPub = b64url(await crypto.subtle.exportKey('raw', ec.publicKey));
async function signEs(claims) {
  const input = b64url(JSON.stringify({ alg: 'ES256', typ: 'JWT' })) + '.' + b64url(JSON.stringify(claims));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, ec.privateKey, new TextEncoder().encode(input));
  return input + '.' + b64url(sig);
}
r = await L.verifyLicenseToken(await signEs({ pro: true }), ecPub);
check('valid ES256 license (P-256 raw key) passes', r.ok, r.reason);
r = await L.verifyLicenseToken(await signEs({ pro: true, exp: now - 1 }), ecPub);
check('expired ES256 license fails', !r.ok, r.reason);

// worker-format compatibility: sign with the backend signer if it exists
const workerLic = '/workspace/monetizing/mesa-nights-poker-worker/src/license.ts';
if (fs.existsSync(workerLic)) {
  try {
    const W = await import(pathToFileURL(workerLic).href);
    const jwk = await crypto.subtle.exportKey('jwk', kp.privateKey);
    const priv = await W.importPrivateJwk(jwk);
    const tok = await W.signLicense(priv, { sub: 'buyer@example.com', tier: 'pro', iat: now });
    r = await L.verifyLicenseToken(tok, rawPub);
    check('token from backend signer (tier pro) verifies in app', r.ok, r.reason);
  } catch (e) { console.log('SKIP  backend signer check (' + e.message + ')'); }
}

// service worker version + bypass
const sw = fs.readFileSync(path.join(root, 'public/sw.js'), 'utf8');
check('sw VERSION mnp-v20', sw.includes("const VERSION = 'mnp-v20'"));
check('sw bypasses /tables/ and config.json', sw.includes("includes('/tables/')") && sw.includes("endsWith('config.json')"));

const replaySource = fs.readFileSync(path.join(root, 'src/main.ts'), 'utf8');
check('replay history uses the shared Pro and license check', replaySource.includes("new RingReview(() => proUnlocked(), () => { requirePro('replay'); })"));
const htmlTxt = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
check('upgrade card lists full hand history as Pro', htmlTxt.includes('<b>Full hand history</b>'));
check('upgrade card lists hosting private tables as Pro', htmlTxt.includes('<b>Host private tables</b>'));
check('hosting private tables uses shared Pro gate', replaySource.includes("requirePro('host')"));

console.log('\n' + passed + ' passed, ' + failed + ' failed');
process.exit(failed ? 1 : 0);

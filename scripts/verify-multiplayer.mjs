// Multi-client headless integration test for Mesa Nights Poker Live (Hold & Pull).
// Spins up the real WebSocket server + static dist-local server and connects 3+ Chrome clients.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { createLiveServer } from '../server/src/index.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist-local');
const proofDir = path.join(root, 'proof');
fs.mkdirSync(proofDir, { recursive: true });

let passed = 0;
let failed = 0;
const check = (name, ok, detail = '') => {
  console.log((ok ? 'PASS' : 'FAIL') + '  ' + name + (detail ? '  (' + detail + ')' : ''));
  if (ok) passed++; else failed++;
};

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.glb': 'model/gltf-binary',
  '.mp3': 'audio/mpeg',
  '.svg': 'image/svg+xml',
};

function startStaticServer() {
  const srv = http.createServer((req, res) => {
    const urlPath = new URL(req.url || '/', 'http://localhost').pathname;
    const rel = urlPath.startsWith('/mesa-nights-poker/')
      ? urlPath.slice('/mesa-nights-poker/'.length)
      : urlPath.replace(/^\//, '');
    const filePath = path.join(distDir, rel || 'index.html');
    if (!filePath.startsWith(distDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise((resolve) => {
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      resolve({ srv, baseUrl: `http://127.0.0.1:${addr.port}/mesa-nights-poker/` });
    });
  });
}

const liveServer = createLiveServer({ port: 0, turnTimeoutMs: 15000 });
const { port: wsPort } = await liveServer.start();
const wsUrl = `ws://127.0.0.1:${wsPort}/ws`;
const { srv: staticSrv, baseUrl } = await startStaticServer();

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome',
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});

const allErrors = [];

async function openClient(label, { viewport, mobile = false, extraQuery = '', freeView = false }) {
  const ctx = await browser.newContext({ viewport, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: 1 });
  if (freeView) await ctx.addInitScript(() => { try { localStorage.setItem('mnp-pro-preview-v1', '0'); } catch {} });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(label + ': ' + m.text()); });
  page.on('pageerror', (e) => errors.push(label + ' pageerror: ' + e.message));
  const fullUrl = `${baseUrl}?live=${encodeURIComponent(wsUrl)}${extraQuery}`;
  const resp = await page.goto(fullUrl, { waitUntil: 'domcontentloaded', timeout: 60000 });
  check(label + ': HTTP 200', resp && resp.status() === 200);
  await page.waitForFunction(() => window.__MNP__ && document.getElementById('loading').hidden, null, { timeout: 60000 });
  return { ctx, page, errors };
}

try {
  // 1. Open 3 clients: Host (Desktop), Guest 1 (Phone, Free view via ?table= invite), Guest 2 (VR preview)
  const host = await openClient('host-desktop', { viewport: { width: 1280, height: 720 } });
  const guestVr = await openClient('guest-vr', { viewport: { width: 1280, height: 720 } });

  // Host creates private Hold & Pull table via Play with Friends UI
  await host.page.click('#friends-btn');
  await host.page.fill('#friends-name', 'Josh');
  await host.page.click('#friends-create');
  await host.page.waitForFunction(() => window.__MNP__.live.state() && window.__MNP__.live.state().code.length === 6, null, { timeout: 10000 });
  const code = await host.page.evaluate(() => window.__MNP__.live.state().code);
  check('Host created private Hold & Pull room', code.length === 6, 'code=' + code);
  await host.page.click('#friends-close');

  // Guest 1 (Phone) opens ?table=CODE invite link with Pro OFF (free view)
  const guestPhone = await openClient('guest-phone', {
    viewport: { width: 390, height: 844 },
    mobile: true,
    extraQuery: '&table=' + code,
    freeView: true,
  });

  const prefilled = await guestPhone.page.inputValue('#friends-code');
  check('Guest phone: ?table=CODE auto-opened & prefilled code', prefilled === code, prefilled);

  // Confirm free user clicking Create opens Upgrade card
  await guestPhone.page.click('#friends-create');
  const upgradeVisible = await guestPhone.page.evaluate(() => !document.getElementById('upgrade').hidden);
  check('Free view: hosting opens Pro upgrade card', upgradeVisible);
  await guestPhone.page.click('#upgrade-close');

  // Guest 1 joins for free!
  await guestPhone.page.fill('#friends-name', 'Bree');
  await guestPhone.page.click('#friends-join');
  await guestPhone.page.waitForFunction(() => window.__MNP__.live.inRoom(), null, { timeout: 10000 });
  check('Free view: guest joined table for free', true);
  await guestPhone.page.click('#friends-close');

  // Guest 2 joins from VR preview
  await guestVr.page.evaluate((c) => { window.__MNP__.live.join(c, 'Sam'); }, code);
  await guestVr.page.waitForFunction(() => window.__MNP__.live.inRoom(), null, { timeout: 10000 });

  // Wait until all 3 clients see 3 seated players
  for (const [name, cli] of [['host', host], ['phone', guestPhone], ['vr', guestVr]]) {
    await cli.page.waitForFunction(() => {
      const s = window.__MNP__.live.state();
      return s && s.seats.filter(Boolean).length === 3;
    }, null, { timeout: 10000 });
    const coachState = await cli.page.evaluate(() => window.__MNP__.trainer().coachOn);
    check(name + ': coach stays OFF in multiplayer', coachState === false);
  }

  // ---------- ROUND 1 ----------
  // Host sets $25 + Desert Trio $5, Guest Phone sets $5 + Sunset Board $5, Guest VR keeps $25
  await host.page.evaluate(() => window.__MNP__.live.setBet(25, { desertTrio: 5 }));
  await guestPhone.page.evaluate(() => window.__MNP__.live.setBet(5, { sunsetBoard: 5 }));
  await host.page.evaluate(() => window.__MNP__.live.start());

  // Wait for decision1 across all 3 clients
  for (const cli of [host, guestPhone, guestVr]) {
    await cli.page.waitForFunction(() => window.__MNP__.live.state()?.game.phase === 'decision1', null, { timeout: 10000 });
  }

  // Verify hidden-card privacy in every browser!
  for (const [label, cli, mySeat] of [['host', host, 0], ['phone', guestPhone, 1], ['vr', guestVr, 2]]) {
    const priv = await cli.page.evaluate((seatIdx) => {
      const g = window.__MNP__.live.state().game;
      const commHidden = g.community[0] === null && g.community[1] === null;
      const ownOk = g.players.find((p) => p.seatIndex === seatIdx)?.cards?.length === 3;
      const othersHidden = g.players.filter((p) => p.seatIndex !== seatIdx).every((p) => p.cards === null);
      return { commHidden, ownOk, othersHidden };
    }, mySeat);
    check(label + ': decision1 hides community & others hole cards', priv.commHidden && priv.ownOk && priv.othersHidden);
  }

  // Take phone screenshot mid-hand (decision1)
  await guestPhone.page.waitForTimeout(250);
  await guestPhone.page.screenshot({ path: path.join(proofDir, 'multiplayer-phone.png') });

  // Decision 1 actions via real UI buttons on host & phone, API on VR
  await host.page.click('#ride'); // hold
  await guestPhone.page.click('#pull'); // pull bet 1
  await guestVr.page.evaluate(() => window.__MNP__.live.act('hold'));

  for (const cli of [host, guestPhone, guestVr]) {
    await cli.page.waitForFunction(() => window.__MNP__.live.state()?.game.phase === 'decision2', null, { timeout: 10000 });
  }
  const d2Comm = await guestPhone.page.evaluate(() => window.__MNP__.live.state().game.community);
  check('decision2 reveals community[0] and keeps community[1] hidden', d2Comm[0] !== null && d2Comm[1] === null);

  // Decision 2 actions
  await host.page.click('#ride');
  await guestPhone.page.click('#ride');
  await guestVr.page.evaluate(() => window.__MNP__.live.act('pull'));

  for (const cli of [host, guestPhone, guestVr]) {
    await cli.page.waitForFunction(() => window.__MNP__.live.state()?.game.phase === 'showdown', null, { timeout: 10000 });
  }

  // Verify all 3 clients agree on showdown community & results
  const snaps = await Promise.all([host, guestPhone, guestVr].map((c) => c.page.evaluate(() => {
    const g = window.__MNP__.live.state().game;
    return {
      round: g.round,
      community: g.community,
      results: g.players.map((p) => ({ seat: p.seatIndex, hand: p.result?.hand?.name, net: p.net, bankroll: p.bankroll })),
    };
  })));
  check('Round 1: all 3 browsers in sync at showdown', JSON.stringify(snaps[0]) === JSON.stringify(snaps[1]) && JSON.stringify(snaps[1]) === JSON.stringify(snaps[2]));

  // Desktop showdown screenshot
  await host.page.waitForTimeout(250);
  await host.page.screenshot({ path: path.join(proofDir, 'multiplayer-desktop-showdown.png') });

  // VR preview screenshot with VR Friends panel open!
  await guestVr.page.evaluate(() => {
    window.__MNP__.vrPreview(true);
    window.__MNP__.live.openVrPanel();
  });
  await guestVr.page.waitForTimeout(350);
  await guestVr.page.screenshot({ path: path.join(proofDir, 'multiplayer-vr.png') });

  // ---------- ROUND 2 (auto-deal when all 3 press ready!) ----------
  await host.page.click('#next');
  for (const cli of [host, guestPhone, guestVr]) {
    await cli.page.waitForFunction(() => window.__MNP__.live.state()?.game.phase === 'betting', null, { timeout: 10000 });
  }
  await host.page.click('#deal');
  await guestPhone.page.click('#deal');
  await guestVr.page.evaluate(() => window.__MNP__.live.ready(true));

  for (const cli of [host, guestPhone, guestVr]) {
    await cli.page.waitForFunction(() => window.__MNP__.live.state()?.game.phase === 'decision1' && window.__MNP__.live.state()?.game.round === 2, null, { timeout: 10000 });
  }
  check('Round 2: auto-dealt when all 3 players pressed Ready', true);

  // Play Round 2 to showdown
  await host.page.evaluate(() => window.__MNP__.live.act('pull'));
  await guestPhone.page.evaluate(() => window.__MNP__.live.act('hold'));
  await guestVr.page.evaluate(() => window.__MNP__.live.act('pull'));
  for (const cli of [host, guestPhone, guestVr]) {
    await cli.page.waitForFunction(() => window.__MNP__.live.state()?.game.phase === 'decision2', null, { timeout: 10000 });
  }
  await host.page.evaluate(() => window.__MNP__.live.act('pull'));
  await guestPhone.page.evaluate(() => window.__MNP__.live.act('hold'));
  await guestVr.page.evaluate(() => window.__MNP__.live.act('hold'));
  for (const cli of [host, guestPhone, guestVr]) {
    await cli.page.waitForFunction(() => window.__MNP__.live.state()?.game.phase === 'showdown' && window.__MNP__.live.state()?.game.round === 2, null, { timeout: 10000 });
  }
  check('Round 2: completed in sync across all 3 clients', true);

  await host.ctx.close();
  await guestPhone.ctx.close();
  await guestVr.ctx.close();

  // ---------- GRACEFUL OFFLINE TEST ----------
  const offlineCtx = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const offlinePage = await offlineCtx.newPage();
  const offlineErrors = [];
  offlinePage.on('pageerror', (e) => offlineErrors.push('offline pageerror: ' + e.message));
  await offlinePage.goto(`${baseUrl}?live=${encodeURIComponent('ws://127.0.0.1:1/ws')}`, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await offlinePage.waitForFunction(() => window.__MNP__ && document.getElementById('loading').hidden, null, { timeout: 60000 });
  await offlinePage.click('#friends-btn');
  await offlinePage.click('#friends-create');
  await offlinePage.waitForFunction(() => window.__MNP__.live.status() === 'offline', null, { timeout: 8000 });
  const offMsg = await offlinePage.textContent('#friends-msg');
  check('Offline server handled gracefully with friendly message', /server offline/i.test(offMsg || ''), offMsg);
  await offlinePage.click('#friends-close');
  // Single-player Hold & Pull still works!
  await offlinePage.click('#deal');
  await offlinePage.waitForFunction(() => window.__MNP__.state().phase === 'decision1', null, { timeout: 10000 });
  check('Single-player Hold & Pull unaffected when live server is offline', true);
  await offlineCtx.close();

  allErrors.push(...host.errors, ...guestPhone.errors, ...guestVr.errors, ...offlineErrors);
  check('Zero console/page errors across all clients', allErrors.length === 0, allErrors.join(' | '));

} finally {
  await browser.close();
  await liveServer.close();
  staticSrv.close();
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);

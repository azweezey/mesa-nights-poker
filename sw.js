// Mesa Nights Poker service worker: offline app shell + cache-first assets.
// Bump VERSION on every deploy so old caches are dropped on activate.
const VERSION = 'mnp-v17';
const SHELL_CACHE = VERSION + '-shell';
const ASSET_CACHE = VERSION + '-assets';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './models/casino-props.glb',
  './models/poker-table.glb',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    // cache each file on its own so one missing file never fails the install
    await Promise.all(SHELL.map((u) => cache.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    // the built JS/CSS file names are hashed, so read them out of index.html and precache them too
    try {
      const html = await (await fetch(new Request('./index.html', { cache: 'reload' }))).text();
      const built = [...html.matchAll(/(?:src|href)="([^"]*assets\/[^"]+\.(?:js|css))"/g)].map((m) => m[1]);
      await Promise.all(built.map((u) => cache.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    } catch (e) { /* offline install: runtime caching fills in later */ }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('mnp-') && k !== SHELL_CACHE && k !== ASSET_CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

// hashed build output (assets/*.js, assets/*.css), music, models, icons
const isAsset = (url) => /\/(assets\/[^/]+\.(js|css)|audio\/[^/]+\.mp3|models\/[^/]+\.glb|icons\/[^/]+\.png)$/.test(url.pathname);

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // table configs are always fetched fresh from the network so a paused table (active: false) takes effect immediately
  if (url.pathname.includes('/tables/') || url.pathname.endsWith('config.json')) return;
  if (url.origin !== self.location.origin) return;

  // pages: network first (fresh deploys), cached shell when offline
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const res = await fetch(req);
        if (res && res.ok) { const cache = await caches.open(SHELL_CACHE); cache.put('./index.html', res.clone()); }
        return res;
      } catch (e) {
        const cache = await caches.open(SHELL_CACHE);
        return (await cache.match('./index.html', { ignoreVary: true })) || (await cache.match('./', { ignoreVary: true })) || Response.error();
      }
    })());
    return;
  }

  if (isAsset(url) || SHELL.some((s) => new URL(s, self.location.href).pathname === url.pathname)) {
    // cache first, network fallback (then store a copy for next time)
    event.respondWith((async () => {
      const assets = await caches.open(ASSET_CACHE);
      const shell = await caches.open(SHELL_CACHE);
      // match by URL: Vite marks built JS/CSS crossorigin, and the server sends Vary: Origin, so matching the
      // Request object can miss a copy cached by a plain (no-cors) precache request. ignoreVary skips that check.
      const key = url.pathname;
      const opts = { ignoreSearch: true, ignoreVary: true };
      const hit = (await assets.match(key, opts)) || (await shell.match(key, opts));
      if (hit) return hit;
      try {
        const res = await fetch(req);
        if (res && res.ok && res.status === 200) assets.put(req, res.clone());
        return res;
      } catch (e) {
        return Response.error();
      }
    })());
  }
});

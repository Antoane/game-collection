// Offline-Speicher für die Spiele. Die Version ändert sich bei jedem neuen Build automatisch.
const CACHE = 'spiele-24d08015dade';
const FILES = [
  "./",
  "./ballon-party/",
  "./flieger-werkstatt/",
  "./fonts/X7n64b87HvSqjb_WIi2yDCRwoQ_k7367_DWg89XgHPyhRMw.woff2",
  "./fonts/X7n64b87HvSqjb_WIi2yDCRwoQ_k7367_DWu89XgHPyh.woff2",
  "./fonts/fredoka.css",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./koerper-entdecker/",
  "./koerper-entdecker/details.js",
  "./koerper-entdecker/tiefer.js",
  "./kugelwelt/",
  "./kugelwelt/logic.js",
  "./manifest.webmanifest",
  "./musik.js",
  "./name.js",
  "./stimme.js",
  "./stimme/index.js"
];
// Sprachclips: eigener Speicher, der bei Updates erhalten bleibt (Dateinamen ändern sich nie).
const STIMME = 'stimme-th1';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => (k.startsWith('spiele-') && k !== CACHE) || (k.startsWith('stimme-') && k !== STIMME)).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

// Erst aus dem Speicher (schnell und offline), im Hintergrund nach Neuem schauen.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  if (/\/stimme\/[0-9a-f]{8}\.mp3$/.test(new URL(req.url).pathname)) {
    e.respondWith(caches.open(STIMME).then(async c => {
      const hit = await c.match(req, { ignoreSearch: true });
      if (hit) return hit;
      const r = await fetch(req); if (r.ok) c.put(req, r.clone()); return r;
    }));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, { ignoreSearch: true });
    const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});

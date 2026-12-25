// Offline-Speicher für die Spiele. Die Version ändert sich bei jedem neuen Build automatisch.
const CACHE = 'spiele-695933c92d7b';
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
  "./stimme/index.js",
  "./turbo-tour/",
  "./turbo-tour/foto.js",
  "./turbo-tour/spiel.js",
  "./turbo-tour/stadt.js",
  "./wumms-wiese/",
  "./wumms-wiese/bild.js",
  "./wumms-wiese/kampf.js",
  "./wumms-wiese/physik.js",
  "./wumms-wiese/spiel.js",
  "./wumms-wiese/tiere.js"
];
// Sprachclips: eigener Speicher, der bei Updates erhalten bleibt (Dateinamen ändern sich nie).
const STIMME = 'stimme-th1';

// Große Dateien (3D-Bibliothek, Stadtkarte): Prüfsumme im Namen, werden nur einmal geladen.
const GROSS = ["./turbo-tour/three.7b1c5d75b2.js", "./turbo-tour/welt.f709210ada.js"], GROSS_CACHE = 'gross-1';
// Fotos der hohen Grafikstufen: werden erst geladen, wenn jemand sie einschaltet, und bleiben dann gespeichert.
const FOTOS = ["./turbo-tour/foto-3dd48f271c/asphalt-n.jpg", "./turbo-tour/foto-3dd48f271c/asphalt.jpg", "./turbo-tour/foto-3dd48f271c/fels-n.jpg", "./turbo-tour/foto-3dd48f271c/fels.jpg", "./turbo-tour/foto-3dd48f271c/fichte1.webp", "./turbo-tour/foto-3dd48f271c/fichte2.webp", "./turbo-tour/foto-3dd48f271c/gras-n.jpg", "./turbo-tour/foto-3dd48f271c/gras.jpg", "./turbo-tour/foto-3dd48f271c/halme.webp", "./turbo-tour/foto-3dd48f271c/himmel.jpg", "./turbo-tour/foto-3dd48f271c/laub1.webp", "./turbo-tour/foto-3dd48f271c/laub2.webp", "./turbo-tour/foto-3dd48f271c/platten-n.jpg", "./turbo-tour/foto-3dd48f271c/platten.jpg", "./turbo-tour/foto-3dd48f271c/putz.jpg", "./turbo-tour/foto-3dd48f271c/schotter.jpg", "./turbo-tour/foto-3dd48f271c/stein-n.jpg", "./turbo-tour/foto-3dd48f271c/stein.jpg", "./turbo-tour/foto-3dd48f271c/strauch.webp", "./turbo-tour/foto-3dd48f271c/ziegel-n.jpg", "./turbo-tour/foto-3dd48f271c/ziegel.jpg"], BLEIBT = [...GROSS, ...FOTOS];

self.addEventListener('install', e => {
  e.waitUntil(Promise.all([caches.open(CACHE).then(c => c.addAll(FILES)), caches.open(GROSS_CACHE).then(async c => { for (const f of GROSS) if (!await c.match(f)) await c.add(f); })]).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => (k.startsWith('spiele-') && k !== CACHE) || (k.startsWith('stimme-') && k !== STIMME)).map(k => caches.delete(k))))
    .then(() => caches.open(GROSS_CACHE)).then(async c => { const ok = new Set(BLEIBT.map(f => new URL(f, self.registration.scope).href)); for (const r of await c.keys()) if (!ok.has(r.url)) await c.delete(r); })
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
  if (BLEIBT.some(f => new URL(f, self.registration.scope).pathname === new URL(req.url).pathname)) {
    e.respondWith(caches.open(GROSS_CACHE).then(async c => (await c.match(req)) || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; })));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, { ignoreSearch: true });
    const net = fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});

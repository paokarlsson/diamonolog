// Nätet först, så att nya versioner syns direkt. Cachen tar över utan nät eller efter 3 sekunder.
const CACHE = 'taltimer-v1';
const FILES = ['./', 'manifest.webmanifest', 'fonts/rubik-latin-wght-normal.woff2',
  'fonts/rubik-latin-ext-wght-normal.woff2', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('taltimer-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const cached = () => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? caches.match('./') : undefined));
  const net = fetch(r).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(r, res.clone());
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  const slow = new Promise(ok => setTimeout(ok, 3000)).then(cached).then(m => m || net);
  e.respondWith(Promise.race([net, slow]).catch(async () => (await cached()) || Response.error()));
});

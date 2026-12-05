/* Service worker Latihan Olimpiade: aplikasi tetap bisa dibuka walau sinyal hilang.
   Selalu mengambil versi terbaru dari internet; simpanan hanya dipakai saat offline. */
const VERSI = 'olimpiade-v1';
const INTI = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSI).then(c => c.addAll(INTI)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return; // Apps Script & font: langsung ke internet
  // ambil versi terbaru dari internet; kalau gagal (offline), pakai simpanan
  e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(VERSI).then(ca => ca.put(r, c)); return res; }).catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
});

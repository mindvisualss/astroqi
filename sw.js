// Service worker AstroQi: selalu ambil dari jaringan dulu.
// Salinan hanya dipakai saat perangkat sedang offline, jadi setiap file yang baru diunggah
// langsung terlihat begitu ada internet. Tidak ada halaman yang disajikan dari salinan lama selama online.
const CACHE = 'astroqi-v1';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll([
    new Request('/', { cache: 'reload' }),
    new Request('/app.js', { cache: 'reload' })
  ])).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || u.pathname.startsWith('/_vercel/') || r.headers.has('range')) return;
  e.respondWith(
    fetch(r).then(res => {
      if (res.ok && res.type === 'basic') {
        const salin = res.clone();
        caches.open(CACHE).then(c => c.put(r, salin)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(r, { ignoreSearch: r.mode === 'navigate' })
      .then(m => m || (r.mode === 'navigate' ? caches.match('/') : undefined))
      .then(m => m || Response.error()))
  );
});

// Keeps the app working offline. The cache name changes with every build, so a new version replaces the old.
const CACHE = 'calendarium-2026.12.07-d418d41814', FILES = ["./", "apple-touch-icon.png", "fflate.js", "i18n.js", "icon-192.png", "icon-512.png", "icon-mask-192.png", "icon-mask-512.png", "icon96.png", "index.html", "manifest.webmanifest", "seed.js", "fonts/LICENSE.txt", "fonts/notosans-sc-400.woff2", "fonts/notosans-sc-500.woff2", "fonts/notosans-sc-600.woff2", "fonts/notosans-sc-700.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n))))); self.clients.claim(); });
// the page itself: newest from the network when online, the saved copy when not; everything else from the saved copy
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET') return;
  if(e.request.mode === 'navigate'){
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put('./', c)); return r; }).catch(() => caches.match('./')));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});

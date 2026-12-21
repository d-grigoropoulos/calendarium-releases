// Keeps the app working offline. The new shell waits for all old/app windows to close; never update during an edit.
const CACHE = 'calendarium-26.12.3-149a895d65', FILES = ["./", "apple-touch-icon.png", "fflate.js", "i18n.js", "icon-192.png", "icon-512.png", "icon-mask-192.png", "icon-mask-512.png", "icon96.png", "index.html", "manifest.webmanifest", "seed.js", "fonts/LICENSE.txt", "fonts/inter-LICENSE.txt", "fonts/inter-var.woff2", "fonts/notosans-sc-400.woff2", "fonts/notosans-sc-500.woff2", "fonts/notosans-sc-600.woff2", "fonts/notosans-sc-700.woff2"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache:'reload'}))))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('calendarium-') && n !== CACHE).map(n => caches.delete(n))))); self.clients.claim(); });
// Serve a consistent installed shell; the next service worker installs the new complete set.
self.addEventListener('fetch', e => {
  if(e.request.method !== 'GET') return;
  const url = new URL(e.request.url), root = new URL(self.registration.scope);
  if(url.origin !== root.origin || !url.pathname.startsWith(root.pathname)) return;
  const relative = url.pathname.slice(root.pathname.length);
  if(e.request.mode === 'navigate' && (relative === '' || relative === 'index.html')) {
    e.respondWith(caches.open(CACHE).then(c => c.match('./')).then(r => r || fetch(e.request)));
    return;
  }
  if(FILES.includes(relative)) {
    e.respondWith(caches.open(CACHE).then(c => c.match(e.request, {ignoreSearch:true})).then(r => r || fetch(e.request)));
  }
});

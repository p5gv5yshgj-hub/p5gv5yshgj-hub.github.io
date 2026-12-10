// Finish – Service Worker: Offline-Hülle + Push-Mitteilungen
const C = 'finish-v7';
const SHELL = ['./', 'index.html', 'styles.css?v=6', 'js/app.js?v=7', 'js/core.js', 'data/draw.json', 'data/config.json', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then(c => c.addAll(SHELL)).catch(() => {})); self.skipWaiting(); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('finish-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });

// Eigene Dateien: Netz zuerst, Cache als Rückfall. PDC-Daten nie cachen (macht die App selbst).
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.pathname.includes('/finish/')) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: false }).then(r => r || caches.match('./'))));
});

self.addEventListener('push', (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = { title: 'Finish', body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Finish', {
    body: d.body || '',
    tag: d.tag,
    icon: 'icons/icon-192.png',
    badge: 'icons/icon-192.png',
    data: { url: d.url || './' },
  }));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  const route = (url.split('#/')[1]) || '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    const c = list.find(x => x.url.startsWith(self.registration.scope));
    if (c) { c.postMessage({ type: 'open', route }); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});

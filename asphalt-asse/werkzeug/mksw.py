import os,json,sys
os.chdir('app'); L=['./']+sorted(os.path.join(d,f)[2:] for d,_,fs in os.walk('.') for f in fs if 'werkzeug' not in d and f not in('sw.js','README.md','LIZENZ.txt'))
K=[x for x in L if not x.startswith('bilder/s_') or x.endswith('_k.webp')]
open('sw.js','w').write("""// Bei jedem Update die Nummer hochzählen.
const C = 'asphalt-asse-v%s', D = %s;
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(D.map(u => new Request(u, { cache: 'reload' }))))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('asphalt-asse-') && x !== C).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; const b = e.request.url.includes('/bilder/');
  const netz = () => fetch(e.request.url, { cache: 'no-cache' }).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)).catch(() => { }); } return r; }), lager = () => caches.open(C).then(c => c.match(e.request, { ignoreSearch: true }));
  e.respondWith(b ? lager().then(r => r || netz()) : netz().catch(() => lager().then(r => r || caches.open(C).then(c => c.match('index.html'))))); });
"""%(sys.argv[1],json.dumps(K)))

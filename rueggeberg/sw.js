// Bei jedem Update die Nummer hochzählen und danach python3 offline.py ausführen.
const C = 'rueggeberg-v6.00d', D = ['/offline.js', 'offline.json', './', 'index.html', 'game.js', 'world.js', 'data.js', 'leben.js', 'handwerk.js', 'seele.js', 'nachbarn.js', 'oma.js', 'pad.js', 'frei.js', 'dorf.js', 'neu.js', 'jahr.js', 'insel.js', 'feier.js', 'sound.js', 'mode.js', 'freunde.js', 'museum.js', 'build.js', 'places.js', 'details.js', 'three.module.min.js', 'schrift/baloo-600.woff2', 'schrift/baloo-800.woff2', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
const LAGER = '', BILDER = null;
// ---- gemeinsamer Teil, wird von ../offline.py eingesetzt (Vorlage: /offline-sw-teil.js), hier nichts ändern ----
// Eine Fassung ist entweder komplett da oder gar nicht: Gespielt wird immer die letzte vollständige Fassung aus dem Speicher.
// Eine neue wird daneben geladen (abgebrochen? dann geht es dort weiter) und erst übernommen, wenn jede Datei da ist.
const F = C + '.' + 'b9bc8f53'; // Prüfsumme aller Dateien, damit auch ohne neue Nummer jede Änderung ankommt
const VORN = C.replace(/v[\d.a-z]+$/, ''), PFADE = new Set(D.map(u => new URL(u, self.registration.scope).pathname));
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(F); let L = [...D];
  for (let v = 0; v < 4 && L.length; v++) {
    const q = L; L = []; if (v) await new Promise(r => setTimeout(r, 1500 * v));
    await Promise.all([1, 2, 3, 4, 5, 6].map(async () => { while (q.length) { const u = q.shift(); try { if (await c.match(u)) continue; const r = await fetch(new Request(u, { cache: 'reload' })); if (r.status !== 200) throw 0; await c.put(u, r); } catch (x) { L.push(u); } } }));
  }
  if (L.length) throw new Error('unvollständig: ' + L.length); await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith(VORN) && /^v[\d.a-z]+$/.test(n.slice(VORN.length)) && n !== F) await caches.delete(n);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin || u.search === '?offline') return;
  if (PFADE.has(u.pathname)) return e.respondWith((async () => {
    const c = await caches.open(F), m = await c.match(q, { ignoreSearch: true, ignoreVary: true }); if (m) return m;
    try { return await fetch(q); } catch (x) { return (await caches.match(q, { ignoreSearch: true, ignoreVary: true })) || Response.error(); }
  })());
  if (LAGER && BILDER.test(u.pathname)) return e.respondWith((async () => {
    const c = await caches.open(LAGER), m = await c.match(q.url, { ignoreVary: true }); if (m) return m;
    try { const r = await fetch(q); if (r.status === 200) c.put(q.url, r.clone()).catch(() => { }); return r; } catch (x) { return (await c.match(q.url, { ignoreSearch: true, ignoreVary: true })) || Response.error(); }
  })());
});

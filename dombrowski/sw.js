// Bei jedem Update die Nummer hochzählen und danach python3 offline.py ausführen.
const C = 'dombrowski-v1.0', D = ['/offline.js','offline.json','./','index.html','baloo2.woff2','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','bra_nervoes.webp','bra_normal.webp','bra_sauer.webp','c_brandt.webp','c_buero.webp','c_ende.webp','c_hoerer.webp','c_korn.webp','c_kuendigung.webp','c_laden.webp','c_licht.webp','c_morgen.webp','c_nina.webp','c_parzelle.webp','c_polizei.webp','c_runde.webp','c_scheck.webp','c_schluss.webp','c_streit.webp','c_teich.webp','c_titel.webp','c_tuer.webp','c_ueberweisung.webp','c_uhr.webp','c_wasser.webp','c_weg.webp','cem_nervoes.webp','cem_normal.webp','cem_sauer.webp','d_auszug.webp','d_bild.webp','d_bon.webp','d_brief.webp','d_buch.webp','d_flasche.webp','d_foto.webp','d_glas.webp','d_jacke.webp','d_karte.webp','d_knoellchen.webp','d_laden.webp','d_licht.webp','d_luftbild.webp','d_medaille.webp','d_plakat.webp','d_satz.webp','d_scheck.webp','d_schuhe.webp','d_stein.webp','d_uhr.webp','d_zaehler.webp','den_nervoes.webp','den_normal.webp','den_sauer.webp','dombrowski.webp','garten.webp','heim.webp','huette.webp','k_bra.webp','k_bra_nervoes.webp','k_bra_sauer.webp','k_cem.webp','k_cem_nervoes.webp','k_cem_sauer.webp','k_den.webp','k_den_nervoes.webp','k_den_sauer.webp','k_dom.webp','k_eri.webp','k_nina.webp','k_ren.webp','k_ren_nervoes.webp','k_ren_sauer.webp','kasse.webp','kiosk.webp','ren_nervoes.webp','ren_normal.webp','ren_sauer.webp'];
const LAGER = '', BILDER = null;
// ---- gemeinsamer Teil, wird von ../offline.py eingesetzt (Vorlage: /offline-sw-teil.js), hier nichts ändern ----
// Eine Fassung ist entweder komplett da oder gar nicht: Gespielt wird immer die letzte vollständige Fassung aus dem Speicher.
// Eine neue wird daneben geladen (abgebrochen? dann geht es dort weiter) und erst übernommen, wenn jede Datei da ist.
const F = C + '.' + '7941a6c9'; // Prüfsumme aller Dateien, damit auch ohne neue Nummer jede Änderung ankommt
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

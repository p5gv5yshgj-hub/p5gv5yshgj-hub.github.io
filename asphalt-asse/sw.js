// Bei jedem Update die Nummer hochzählen und danach python3 offline.py ausführen.
const C = 'asphalt-asse-v5.0', D = ["/offline.js", "offline.json", "./", "ansicht.js", "apple-touch-icon.png", "arena.js", "bilder/a1.webp", "bilder/a10.webp", "bilder/a11.webp", "bilder/a110.webp", "bilder/a12.webp", "bilder/a13.webp", "bilder/a2.webp", "bilder/a200.webp", "bilder/a3.webp", "bilder/a4.webp", "bilder/a45.webp", "bilder/a5.webp", "bilder/a6.webp", "bilder/a7.webp", "bilder/a8.webp", "bilder/a9.webp", "bilder/amggt.webp", "bilder/astra.webp", "bilder/autobahn.webp", "bilder/b1.webp", "bilder/b3.webp", "bilder/c63.webp", "bilder/c8.webp", "bilder/camaro.webp", "bilder/capri.webp", "bilder/cayman.webp", "bilder/cgt.webp", "bilder/chiron.webp", "bilder/civicr.webp", "bilder/clio.webp", "bilder/conti.webp", "bilder/corolla.webp", "bilder/corsa.webp", "bilder/corsaf.webp", "bilder/d_karten.webp", "bilder/d_kiste0.webp", "bilder/d_kiste1.webp", "bilder/d_kiste2.webp", "bilder/d_kiste3.webp", "bilder/d_kiste4.webp", "bilder/d_muenzen.webp", "bilder/d_pokal.webp", "bilder/dakota.webp", "bilder/duster.webp", "bilder/elk.webp", "bilder/evo.webp", "bilder/f1.webp", "bilder/f40.webp", "bilder/fiesta.webp", "bilder/focus.webp", "bilder/formentor.webp", "bilder/furia.webp", "bilder/giulia.webp", "bilder/golf.webp", "bilder/golf1.webp", "bilder/golfr.webp", "bilder/gt3.webp", "bilder/gt86.webp", "bilder/gti7.webp", "bilder/huracan.webp", "bilder/i3.webp", "bilder/i30.webp", "bilder/i30n.webp", "bilder/id3.webp", "bilder/jcw.webp", "bilder/jimny.webp", "bilder/kaefer.webp", "bilder/kasten.webp", "bilder/kolibri.webp", "bilder/kolibri_rs.webp", "bilder/kombi.webp", "bilder/leon.webp", "bilder/limo.webp", "bilder/lumiere.webp", "bilder/m2.webp", "bilder/m3e30.webp", "bilder/m3e46.webp", "bilder/m4csl.webp", "bilder/manta.webp", "bilder/mc720.webp", "bilder/megane.webp", "bilder/mini.webp", "bilder/mistral.webp", "bilder/nevera.webp", "bilder/nsx.webp", "bilder/octars.webp", "bilder/p208.webp", "bilder/p911.webp", "bilder/panda.webp", "bilder/passat.webp", "bilder/plaid.webp", "bilder/pritsche.webp", "bilder/r8.webp", "bilder/rallye.webp", "bilder/roma.webp", "bilder/rs3.webp", "bilder/rs6.webp", "bilder/s3.webp", "bilder/s918.webp", "bilder/s_altstadt_k.webp", "bilder/s_bergsee_k.webp", "bilder/s_canyon_k.webp", "bilder/s_duene_k.webp", "bilder/s_eis_k.webp", "bilder/s_flugplatz_k.webp", "bilder/s_fuerst_k.webp", "bilder/s_gewerbe_k.webp", "bilder/s_hafen_k.webp", "bilder/s_kueste_k.webp", "bilder/s_moor_k.webp", "bilder/s_neon_k.webp", "bilder/s_pass_k.webp", "bilder/s_steinbruch_k.webp", "bilder/s_talsperre_k.webp", "bilder/s_waldring_k.webp", "bilder/s_weinberg_k.webp", "bilder/s_zubringer_k.webp", "bilder/sandero.webp", "bilder/smart.webp", "bilder/strada.webp", "bilder/supra.webp", "bilder/taycan.webp", "bilder/tiguan.webp", "bilder/titan.webp", "bilder/touge.webp", "bilder/twingo.webp", "bilder/up.webp", "bilder/urus.webp", "bilder/v60p.webp", "bilder/vento.webp", "bilder/volta.webp", "bilder/wolfram71.webp", "bilder/wrx.webp", "bilder/yaris.webp", "bilder/z370.webp", "bilder/z4.webp", "bilder/zoe.webp", "daten.js", "icon-192.png", "icon-512.png", "index.html", "kapitel.js", "karriere.js", "klang.js", "manifest.webmanifest", "regeln.js", "rennen.js", "schrift/b4.woff2", "schrift/b6.woff2", "schrift/bc6.woff2", "schrift/bc8.woff2", "schrift/bc8i.woff2", "spiel.js", "stil.css", "tacho.js", "three-LIZENZ.txt", "three.module.min.js", "ton/e_boxer.m4a", "ton/e_diesel.m4a", "ton/e_m6.m4a", "ton/e_mini.m4a", "ton/e_strom.m4a", "ton/e_turbo.m4a", "ton/e_v6.m4a", "ton/e_v8.m4a", "ton/e_vier.m4a", "ton/e_wrx.m4a", "ton/effekte.m4a"];
const LAGER = 'aa-dateien-1', BILDER = /\/(bilder|modelle|ton)\//;
// ---- gemeinsamer Teil, wird von ../offline.py eingesetzt (Vorlage: /offline-sw-teil.js), hier nichts ändern ----
// Eine Fassung ist entweder komplett da oder gar nicht: Gespielt wird immer die letzte vollständige Fassung aus dem Speicher.
// Eine neue wird daneben geladen (abgebrochen? dann geht es dort weiter) und erst übernommen, wenn jede Datei da ist.
const F = C + '.' + 'd6794e25'; // Prüfsumme aller Dateien, damit auch ohne neue Nummer jede Änderung ankommt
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

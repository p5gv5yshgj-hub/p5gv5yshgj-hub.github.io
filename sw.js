// Bei jedem Update die Nummer hochzählen und danach python3 offline.py ausführen.
const C = 'kick-manager-v235', D = ['/offline.js','offline.json','./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','three.min.js','fonts/bc6.woff2','fonts/bc8.woff2','fonts/bc8i.woff2','fonts/b4.woff2','fonts/b6.woff2','fonts/pf7.woff2','bilder/esil.webp','bilder/ekar.webp','bilder/emt.webp','bilder/cbg.webp','bilder/cth.webp','bilder/cro.webp','bilder/cbj.webp','bilder/csl.webp','bilder/chl.webp','bilder/p0.webp','bilder/p1.webp','bilder/p2.webp','bilder/p3.webp','bilder/p4.webp','bilder/p5.webp','bilder/p6.webp','bilder/p7.webp','bilder/p8.webp','bilder/div.webp','bilder/home.webp','bilder/kd.webp','bilder/mg.webp','bilder/pk.webp','bilder/rs.webp','bilder/tu.webp','bilder/wr.webp','bilder/w-ger.webp','bilder/w-eng.webp','bilder/w-esp.webp','bilder/w-ita.webp','bilder/w-fra.webp','bilder/w-por.webp','bilder/w-ned.webp','bilder/w-tur.webp','bilder/w-bel.webp','bilder/w-aut.webp','bilder/w-sui.webp','bilder/w-den.webp','bilder/w-cro.webp','bilder/w-pol.webp','bilder/w-t1.webp','bilder/w-t2.webp','bilder/w-t3.webp','bilder/daily.webp','bilder/rv-h.webp','bilder/rv-bo.webp','bilder/rv-do.webp','bilder/rv-ge.webp','bilder/rv-du.webp','bilder/rv-e.webp','bilder/rv-k.webp','bilder/rv-p.webp','bilder/serie.webp','bilder/tresor.webp','bilder/ofen.webp','klang/amb_druck1.m4a','klang/amb_mittel1.m4a','klang/amb_regen1.m4a','klang/amb_ruhig1.m4a','klang/applaus1.m4a','klang/bingo1.m4a','klang/cas_raum1.m4a','klang/chips1.m4a','klang/chips2.m4a','klang/chips3.m4a','klang/duell1.m4a','klang/duell2.m4a','klang/duell_sieg1.m4a','klang/enthuellung1.m4a','klang/enthuellung2.m4a','klang/fanfare1.m4a','klang/fehler1.m4a','klang/feuer1.m4a','klang/feuer_rein1.m4a','klang/ges_gast1.m4a','klang/ges_klatsch1.m4a','klang/ges_la1.m4a','klang/ges_la2.m4a','klang/ges_ole1.m4a','klang/ges_ole2.m4a','klang/ges_schal1.m4a','klang/ges_trommel1.m4a','klang/ges_trommel2.m4a','klang/gewinn1.m4a','klang/graetsche1.m4a','klang/jackpot1.m4a','klang/jubel_ende1.m4a','klang/karte1.m4a','klang/karte2.m4a','klang/karte_gut1.m4a','klang/karte_neu1.m4a','klang/karte_neu2.m4a','klang/karte_neu3.m4a','klang/kauf1.m4a','klang/kugel_faellt1.m4a','klang/mischen1.m4a','klang/muenzen1.m4a','klang/netz1.m4a','klang/netz2.m4a','klang/neu1.m4a','klang/parade1.m4a','klang/parade2.m4a','klang/pass1.m4a','klang/pass2.m4a','klang/pass3.m4a','klang/pass4.m4a','klang/pfiff1.m4a','klang/pfiff2.m4a','klang/pfiff3.m4a','klang/pfiff31.m4a','klang/pfiffe1.m4a','klang/pfosten1.m4a','klang/pfosten2.m4a','klang/pk_auf1.m4a','klang/pk_auf2.m4a','klang/pk_auf3.m4a','klang/pk_riss1.m4a','klang/pk_riss2.m4a','klang/pk_riss3.m4a','klang/pk_schlag1.m4a','klang/pk_schlag2.m4a','klang/pk_schlag3.m4a','klang/pk_top1.m4a','klang/pokal1.m4a','klang/raun1.m4a','klang/raun2.m4a','klang/raun3.m4a','klang/reiter1.m4a','klang/roulette1.m4a','klang/schmiede1.m4a','klang/schuss1.m4a','klang/schuss2.m4a','klang/schuss3.m4a','klang/serie_plus1.m4a','klang/serie_weg1.m4a','klang/slot_dreh1.m4a','klang/slot_hebel1.m4a','klang/slot_stop1.m4a','klang/slot_stop2.m4a','klang/spann1.m4a','klang/spannung1.m4a','klang/stufe1.m4a','klang/tipp1.m4a','klang/tipp2.m4a','klang/tor1.m4a','klang/tor2.m4a','klang/tor3.m4a','klang/torgast1.m4a','klang/tresor_auf1.m4a','klang/tresor_klick1.m4a','klang/verbrannt1.m4a','klang/zurueck1.m4a'];
const LAGER = 'kick-manager-bilder-1', BILDER = /\/(gesichter|koepfe3)\//;
// ---- gemeinsamer Teil, wird von ../offline.py eingesetzt (Vorlage: /offline-sw-teil.js), hier nichts ändern ----
// Eine Fassung ist entweder komplett da oder gar nicht: Gespielt wird immer die letzte vollständige Fassung aus dem Speicher.
// Eine neue wird daneben geladen (abgebrochen? dann geht es dort weiter) und erst übernommen, wenn jede Datei da ist.
const F = C + '.' + '2abe7d04'; // Prüfsumme aller Dateien, damit auch ohne neue Nummer jede Änderung ankommt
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

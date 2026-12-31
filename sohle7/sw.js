// Bei jedem Update die Nummer hochzählen und danach python3 offline.py ausführen.
const C = 'sohle7-v6', D = ['/offline.js','offline.json','./','index.html','sim.js','bilder.js','art.js','ui.js','schrift/lilita.woff2','schrift/nunito-700.woff2','schrift/nunito-800.woff2','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','bilder/amboss.webp','bilder/amboss_a.webp','bilder/amboss_g.webp','bilder/amboss_ga.webp','bilder/baron.webp','bilder/baron_1.webp','bilder/baron_2.webp','bilder/bot1.webp','bilder/bot2.webp','bilder/bot3.webp','bilder/boxer.webp','bilder/boxer_a.webp','bilder/boxer_g.webp','bilder/boxer_ga.webp','bilder/doktor.webp','bilder/doktor_a.webp','bilder/doktor_g.webp','bilder/doktor_ga.webp','bilder/gustav.webp','bilder/gustav_a.webp','bilder/gustav_g.webp','bilder/gustav_ga.webp','bilder/hauer.webp','bilder/hauer_a.webp','bilder/hauer_g.webp','bilder/hauer_ga.webp','bilder/heinz.webp','bilder/heinz_a.webp','bilder/heinz_g.webp','bilder/heinz_ga.webp','bilder/kalle.webp','bilder/kalle_a.webp','bilder/kalle_g.webp','bilder/kalle_ga.webp','bilder/karl.webp','bilder/karl_a.webp','bilder/karl_g.webp','bilder/karl_ga.webp','bilder/ki_chef.webp','bilder/ki_duos.webp','bilder/ki_kampf.webp','bilder/ki_karten.webp','bilder/ki_kohle.webp','bilder/ki_kumpel.webp','bilder/ki_pokal.webp','bilder/ki_schacht.webp','bilder/ki_schloss.webp','bilder/ki_taler.webp','bilder/krause.webp','bilder/krause_1.webp','bilder/krause_2.webp','bilder/lotte.webp','bilder/lotte_1.webp','bilder/lotte_2.webp','bilder/oma.webp','bilder/oma_a.webp','bilder/oma_g.webp','bilder/oma_ga.webp','bilder/pferd.webp','bilder/pferd_a.webp','bilder/pferd_g.webp','bilder/pferd_ga.webp','bilder/rberta.webp','bilder/rberta_v.webp','bilder/rede.webp','bilder/rede_v.webp','bilder/rfrieda.webp','bilder/rfrieda_v.webp','bilder/rgeroell.webp','bilder/rgeroell_v.webp','bilder/rhilde.webp','bilder/rhilde_v.webp','bilder/rkuno.webp','bilder/rkuno_v.webp','bilder/rrolf.webp','bilder/rrolf_v.webp','bilder/rrudi.webp','bilder/rrudi_v.webp','bilder/rtoni.webp','bilder/rtoni_v.webp','bilder/rwalli.webp','bilder/rwalli_v.webp','bilder/schmelzer.webp','bilder/schmelzer_a.webp','bilder/schmelzer_g.webp','bilder/schmelzer_ga.webp','bilder/siggi.webp','bilder/siggi_a.webp','bilder/siggi_g.webp','bilder/siggi_ga.webp','bilder/sohle1.webp','bilder/sohle2.webp','bilder/sohle3.webp','bilder/sohle4.webp','bilder/sohle5.webp','bilder/sohle6.webp','bilder/sohle7.webp','bilder/steiger.webp','bilder/steiger_a.webp','bilder/steiger_g.webp','bilder/steiger_ga.webp','bilder/szene_gaul.webp','bilder/szene_glut.webp','bilder/szene_koloss.webp','bilder/szene_korb.webp','bilder/szene_kristall.webp','bilder/szene_lok.webp','bilder/szene_rohr.webp','bilder/tauben.webp','bilder/tauben_a.webp','bilder/tauben_g.webp','bilder/tauben_ga.webp','bilder/titel.webp','bilder/wasch.webp','bilder/wasch_a.webp','bilder/wasch_g.webp','bilder/wasch_ga.webp','bilder/wirt.webp','bilder/wirt_a.webp','bilder/wirt_g.webp','bilder/wirt_ga.webp','bilder/wuttke.webp','bilder/zgaul.webp','bilder/zgaul_a.webp','bilder/zgaul_w.webp','bilder/zglut.webp','bilder/zglut_a.webp','bilder/zglut_w.webp','bilder/zkoloss.webp','bilder/zkoloss_a.webp','bilder/zkoloss_w.webp','bilder/zkorb.webp','bilder/zkorb_a.webp','bilder/zkorb_w.webp','bilder/zkristall.webp','bilder/zkristall_a.webp','bilder/zkristall_w.webp','bilder/zlok.webp','bilder/zlok_a.webp','bilder/zlok_w.webp','bilder/zrohr.webp','bilder/zrohr_a.webp','bilder/zrohr_w.webp'];
const LAGER = 'sohle7-offline', BILDER = /\/sohle7\/film\//;
// ---- gemeinsamer Teil, wird von ../offline.py eingesetzt (Vorlage: /offline-sw-teil.js), hier nichts ändern ----
// Eine Fassung ist entweder komplett da oder gar nicht: Gespielt wird immer die letzte vollständige Fassung aus dem Speicher.
// Eine neue wird daneben geladen (abgebrochen? dann geht es dort weiter) und erst übernommen, wenn jede Datei da ist.
const F = C + '.' + '172740b3'; // Prüfsumme aller Dateien, damit auch ohne neue Nummer jede Änderung ankommt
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

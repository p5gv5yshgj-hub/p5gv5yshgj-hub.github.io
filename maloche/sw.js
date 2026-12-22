// Bei jedem Update die Nummer hochzählen.
const C='pottblut-v4',D=['./','index.html','stil.css','js/szenen-kindheit.js','js/szenen-leben.js','js/szenen-geschichte.js','js/szenen-beruf.js','js/szenen-neu.js','js/szenen-bogen.js','js/szenen-betrieb.js','js/szenen-zeit.js','js/regeln.js','js/bild.js','js/spiel.js','schrift/lilita.woff2','schrift/nunito-700.woff2','schrift/nunito-800.woff2','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(D.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>/^(pottblut|maloche-v)/.test(x)&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;
 e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{})}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});

// Bei jedem Update die Nummer hochzählen.
const C='maloche-idle-v3',D=['/offline.js','offline.json','./','index.html','stil.css','js/logik.js','js/texte.js','js/szene.js','js/spiel.js','schrift/lilita.woff2','schrift/nunito-700.woff2','schrift/nunito-800.woff2','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
// Bei schwachem Netz (z. B. Bord-WLAN) nach 4 Sekunden die gespeicherte Fassung nehmen
const flott=(n,l)=>Promise.race([n,new Promise(r=>setTimeout(()=>l().then(m=>m&&r(m)).catch(()=>{}),4000))]);
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(D.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('maloche-idle')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);
 if(u.origin!==location.origin)return;
 const l=()=>caches.match(e.request,{ignoreSearch:true});e.respondWith(flott(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{})}return r}).catch(l),l))});

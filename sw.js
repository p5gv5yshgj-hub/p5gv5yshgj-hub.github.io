const C='kick-manager-v214';
const B='kick-manager-bilder-1';
// Bei schwachem Netz (z. B. Bord-WLAN) nach 4 Sekunden die gespeicherte Fassung nehmen
const flott=(n,l)=>Promise.race([n,new Promise(r=>setTimeout(()=>l().then(m=>m&&r(m)).catch(()=>{}),4000))]);
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['/offline.js','offline.json','./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','three.min.js','fonts/bc6.woff2','fonts/bc8.woff2','fonts/bc8i.woff2','fonts/b4.woff2','fonts/b6.woff2','bilder/div.webp','bilder/home.webp','bilder/kd.webp','bilder/mg.webp','bilder/pk.webp','bilder/rs.webp','bilder/tu.webp','bilder/wr.webp'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kick-manager-')&&x!==C&&x!==B).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.endsWith('?offline'))return; // Offline-Lader holt immer frisch
  /* Spielerbilder: einmal laden, dann immer aus dem Speicher */
  if(/\/(gesichter|koepfe3)\//.test(e.request.url)){e.respondWith(caches.open(B).then(c=>c.match(e.request).then(h=>h||fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}))));return}
  const rq=e.request.mode==='navigate'?fetch(e.request.url,{cache:'no-cache'}):fetch(e.request);e.respondWith(flott(rq.then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{})}return r}).catch(()=>caches.match(e.request)),()=>caches.match(e.request)))});

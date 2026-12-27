// Bei jedem Update die Nummer hochzählen.
const C='big-fish-v5.1',D=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','rueck3d.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(D.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('big-fish-')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.origin!==location.origin)return;
 if(u.pathname.includes('/bilder/')){e.respondWith(caches.open('bigfish-bilder-1').then(c=>c.match(e.request.url).then(m=>m||fetch(e.request).then(r=>{if(r.status===200)c.put(e.request.url,r.clone()).catch(()=>{});return r}))));return}
 e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{})}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});

/* Gemeinsamer Offline-Lader für alle Spiele. Lädt alle Dateien aus offline.json des Spiels in den Browser-Speicher
   und zeigt oben kurz an, ob das Spiel komplett ohne Netz läuft. Liste neu erzeugen: python3 offline.py */
(() => {
  const s = document.currentScript, app = s.dataset.app, lager = s.dataset.lager, warten = s.dataset.warten !== undefined;
  if (!window.caches || !('serviceWorker' in navigator) || !window.isSecureContext) return;
  let el; const pause = ms => new Promise(r => setTimeout(r, ms));
  const zeige = (t, weg) => {
    if (!el) { el = document.createElement('div'); el.setAttribute('role', 'status'); el.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 6px);z-index:2147483000;padding:6px 13px;border-radius:99px;background:rgba(12,16,22,.88);color:#fff;font:600 12px/1.3 -apple-system,system-ui,sans-serif;white-space:nowrap;pointer-events:none;transition:opacity .5s'; document.body.append(el); }
    el.textContent = t; if (weg) { const e = el; el = null; setTimeout(() => { e.style.opacity = 0; setTimeout(() => e.remove(), 600); }, weg); }
  };
  const lauf = async () => {
    const r = await fetch('offline.json', { cache: 'no-cache' }); if (!r.ok) return; const { nr, grund, extra } = await r.json();
    try { if (localStorage.getItem('offline-' + app) === nr && await caches.has(lager)) { const n = (await (await caches.open(lager)).keys()).length; if (n >= Object.keys(extra).length) return; } } catch (e) { }
    navigator.storage?.persist?.().catch(() => { });
    await Promise.race([navigator.serviceWorker.ready, pause(20000)]);
    const C = await caches.open(lager), abs = u => new URL(u, location.href).href, ohne = u => u.split('?')[0], M = abs('offline-stand.json');
    const N = Object.keys(extra), da = async () => new Set((await C.keys()).map(q => ohne(q.url)));
    let stand = {}; const alt = await C.match(M); if (alt) stand = await alt.json().catch(() => ({}));
    const merken = () => C.put(M, new Response(JSON.stringify(stand), { headers: { 'content-type': 'application/json' } }));
    const proz = f => zeige(`Lädt für offline … ${Math.floor(f * 100)} %`);
    if (warten) { // das Spiel lädt seine Bilder selbst, hier wird nur gezählt
      for (let vor = -1, still = 0; ;) { const h = await da(), n = N.filter(u => h.has(abs(u))).length; if (n === N.length) break; still = n === vor ? still + 1 : 0; vor = n; if (still > 45) throw 0; proz(n / N.length); await pause(1000); }
    } else {
      const h = await da(), L = N.filter(u => !h.has(abs(u)) || stand[u] !== extra[u]); let fertig = N.length - L.length, fehl = 0;
      if (L.length) proz(fertig / N.length);
      const hol = async () => { while (L.length && fehl < 6) { const u = L.shift(); try { const a = await fetch(u, { cache: 'no-cache' }); if (a.status !== 200) throw 0; await C.put(abs(u), a); stand[u] = extra[u]; fertig++; if (fertig % 25 === 0) await merken(); proz(fertig / N.length); } catch (e) { fehl++; L.push(u); await pause(1500); } } };
      await Promise.all([hol(), hol(), hol(), hol()]); if (N.length) await merken(); if (fehl >= 6) throw 0;
    }
    // Grunddateien legt der Service Worker beim Einrichten ab: nachsehen, ob wirklich alle da sind
    let offen = grund; for (let i = 0; offen.length && i < 40; i++) { const o = []; for (const u of offen) if (!await caches.match(abs(u), { ignoreSearch: true })) o.push(u); offen = o; if (offen.length) { zeige('Lädt für offline …'); await pause(1000); } }
    if (offen.length) throw 0;
    try { localStorage.setItem('offline-' + app, nr); } catch (e) { }
    zeige('✓ Komplett offline spielbar', 5000);
  };
  const start = () => setTimeout(() => lauf().catch(() => { if (navigator.onLine) zeige('Noch nicht komplett offline – bitte im WLAN neu öffnen', 6000); else el?.remove(); }), 1500);
  document.readyState === 'complete' ? start() : addEventListener('load', start);
})();

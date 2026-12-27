/* Gemeinsamer Offline-Lader für alle Spiele. Prüft bei jedem Start, ob alle Dateien aus offline.json des Spiels auf dem Gerät liegen,
   lädt fehlende nach und füllt jedes Element [data-offline] im Menü mit dem Status. Liste neu erzeugen: python3 offline.py */
(() => {
  const s = document.currentScript, app = s.dataset.app, lager = s.dataset.lager, warten = s.dataset.warten !== undefined;
  const pause = ms => new Promise(r => setTimeout(r, ms)), FARBE = { ja: '#4ade80', laed: '#fbbf24', nein: '#f87171' };
  // ---- Anzeige im Menü
  let st = 'laed', txt = 'Offline-Status wird geprüft';
  const fuelle = e => { e.innerHTML = `<span style="display:inline-flex;align-items:center;gap:8px;max-width:100%;padding:6px 13px;border-radius:99px;background:rgba(14,18,24,.86);color:#fff;font:600 13px/1.3 -apple-system,system-ui,sans-serif;letter-spacing:0;text-transform:none;text-align:left;text-shadow:none"><i style="flex:none;width:9px;height:9px;border-radius:50%;background:${FARBE[st]}"></i>${txt}</span>`; e.dataset.offline = st; };
  const setze = (a, t) => { if (a === st && t === txt) return; st = a; txt = t; document.querySelectorAll('[data-offline]').forEach(fuelle); };
  const neue = () => document.querySelectorAll('[data-offline]:empty').forEach(fuelle);
  const los = () => { neue(); new MutationObserver(neue).observe(document.body, { childList: true, subtree: true }); }; document.body ? los() : addEventListener('DOMContentLoaded', los);
  if (!window.caches || !('serviceWorker' in navigator) || !window.isSecureContext) return setze('nein', 'In diesem Browser nicht offline verfügbar');
  // ---- kurze Meldung oben beim ersten Laden
  let el; const zeige = (t, weg) => {
    if (!el) { el = document.createElement('div'); el.setAttribute('role', 'status'); el.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 6px);z-index:2147483000;padding:6px 13px;border-radius:99px;background:rgba(12,16,22,.88);color:#fff;font:600 12px/1.3 -apple-system,system-ui,sans-serif;white-space:nowrap;pointer-events:none;transition:opacity .5s'; document.body.append(el); }
    el.textContent = t; if (weg) { const e = el; el = null; setTimeout(() => { e.style.opacity = 0; setTimeout(() => e.remove(), 600); }, weg); }
  };
  const abs = u => new URL(u, location.href).href, ohne = u => u.split('?')[0], M = abs('offline-stand.json'), da = async C => new Set((await C.keys()).map(q => q.url));
  // Was nach dieser Liste noch fehlt: Grunddateien (Spiel selbst) und weitere (Bilder, Modelle, Filme)
  let L0 = null, fest = false; const extras = () => warten && typeof BL !== 'undefined' ? Object.keys(BL).map(bUrl) : Object.keys(L0.extra);
  const spiel = async () => { const v = L0.fassung.replace(/v[\d.a-z]+$/, 'v'), n = await caches.keys(); return n.includes(L0.fassung) ? L0.fassung : n.filter(x => x.startsWith(v)).pop(); };
  const fehlG = async () => { const n = await spiel(); if (!n) return [...L0.grund]; const A = new Set([...await da(await caches.open(n))].map(ohne)); return L0.grund.filter(u => !A.has(abs(u))); };
  const fehlE = async () => { const A = await da(await caches.open(lager)); return extras().filter(u => !A.has(abs(u))); };
  const holen = (u, ms = 60000) => fetch(u, { cache: 'no-cache', signal: AbortSignal.timeout?.(ms) }).then(r => { if (r.status !== 200) throw 0; return r; });
  const gut = () => setze('ja', fest ? 'Offline verfügbar · fest gespeichert' : 'Offline verfügbar');
  let laeuft = false, wach = null, versuch = 0;
  const wachBleiben = async an => { try { if (an && !wach) { wach = 1; wach = await navigator.wakeLock.request('screen'); } else if (!an && wach) { const w = wach; wach = null; await w.release?.(); } } catch (e) { wach = null; } }; // Bildschirm beim Laden anlassen
  const lauf = async () => {
    L0 = await holen('offline.json').then(r => r.json()); const { nr, extra } = L0;
    try { fest = await navigator.storage.persist() || await navigator.storage.persisted(); } catch (e) { }
    let bekannt = ''; try { bekannt = localStorage.getItem('offline-' + app); } catch (e) { }
    if (bekannt === nr && !(await fehlG()).length && !(await fehlE()).length) return gut();
    const N = extras(), C = await caches.open(lager), alle = N.length + L0.grund.length; let stand = {}; const alt = await C.match(M); if (alt) stand = await alt.json().catch(() => ({}));
    const merken = () => warten || !N.length ? 0 : C.put(M, new Response(JSON.stringify(stand), { headers: { 'content-type': 'application/json' } }));
    const h = await da(C), neu = N.filter(u => !h.has(abs(u)) || !warten && stand[u] !== extra[u]); let g = await fehlG(), offen = neu.length;
    const proz = () => { const t = `Lädt für offline … ${Math.floor((1 - (offen + g.length) / alle) * 100)} %`; setze('laed', t); zeige(t); };
    if (offen + g.length) { proz(); wachBleiben(1); }
    // Weitere Dateien: jede wird sofort abgelegt, nach einer Unterbrechung geht es genau dort weiter
    const L = [...neu]; let fehl = 0;
    await Promise.all([1, 2, 3, 4].map(async () => { while (L.length && fehl < 8) { const u = L.shift(); try {
      if (!(warten && await C.match(abs(u)))) { const r = await holen(warten ? u : u + '?offline', 90000); await C.put(abs(u), new Response(await r.blob(), { headers: { 'content-type': r.headers.get('content-type') || '' } })); }
      if (!warten) { stand[u] = extra[u]; if (offen % 20 === 0) await merken(); } offen--; proz();
    } catch (e) { fehl++; if (!navigator.onLine) fehl = 99; L.push(u); await pause(1200); } } }));
    await merken(); if (offen) throw 0;
    // Grunddateien legt der Service Worker komplett ab. Hängt er, wird er angestoßen, zuletzt lädt die Seite selbst nach
    for (let i = 0; (g = await fehlG()).length; i++) {
      if (i > 60 || !navigator.onLine) throw 0; proz(); await pause(1000); const r = await navigator.serviceWorker.getRegistration();
      if (i % 12 === 4) { if (!r) await navigator.serviceWorker.register('sw.js').catch(() => { }); else if (!r.installing && !r.waiting) await r.update().catch(() => { }); }
      if (i > 15 && r?.active && !r.installing && !r.waiting) { const n = await spiel(); if (n) { const G = await caches.open(n); for (const u of g) await G.put(abs(u), await holen(u + '?offline')); } }
    }
    try { localStorage.setItem('offline-' + app, nr); } catch (e) { } gut(); zeige('✓ Komplett offline spielbar', 5000);
  };
  const start = async () => {
    if (laeuft) return; laeuft = true;
    try { await lauf(); versuch = 0; } catch (e) {
      let da = false; try { da = L0 && !(await fehlG()).length && !(await fehlE()).length; } catch (x) { }
      if (da) { gut(); el?.remove(); el = null; } else { setze('nein', 'Noch nicht komplett offline. Im WLAN offen lassen'); if (navigator.onLine && !versuch) zeige('Noch nicht komplett offline – im WLAN offen lassen', 6000); else { el?.remove(); el = null; } if (++versuch < 20) setTimeout(start, Math.min(60, 8 * versuch) * 1000); }
    }
    wachBleiben(0); laeuft = false;
  };
  // Kommt die App aus dem Hintergrund oder das Netz zurück, geht ein abgebrochener Download weiter; ab und zu nach einer neuen Fassung sehen
  let zuletzt = Date.now(); const weiter = () => { if (document.hidden) return; if (st !== 'ja') { versuch = 0; start(); } if (Date.now() - zuletzt > 18e5) { zuletzt = Date.now(); navigator.serviceWorker.getRegistration().then(r => r?.update()).catch(() => { }); } };
  document.addEventListener('visibilitychange', weiter); addEventListener('online', weiter);
  if (navigator.serviceWorker.controller) navigator.serviceWorker.addEventListener('controllerchange', () => { zeige('Update geladen – ab dem nächsten Öffnen aktiv', 5000); });
  const los2 = () => setTimeout(start, 1500); document.readyState === 'complete' ? los2() : addEventListener('load', los2);
})();

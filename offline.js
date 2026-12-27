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
  const abs = u => new URL(u, location.href).href, ohne = u => u.split('?')[0], M = abs('offline-stand.json');
  // Alles, was wirklich im Speicher dieses Geräts liegt
  const inhalt = async () => { const A = new Set(); for (const n of await caches.keys()) for (const q of await (await caches.open(n)).keys()) A.add(ohne(q.url)); return A; };
  let L0 = null; const fehlt = async () => { const A = await inhalt(); return [...L0.grund, ...Object.keys(L0.extra)].filter(u => !A.has(abs(u))); };
  const fertig = nr => { let neu = true; try { neu = localStorage.getItem('offline-' + app) !== nr; localStorage.setItem('offline-' + app, nr); } catch (e) { } setze('ja', 'Offline verfügbar'); if (neu) zeige('✓ Komplett offline spielbar', 5000); else el?.remove(); };
  const lauf = async () => {
    const r = await fetch('offline.json', { cache: 'no-cache' }); if (!r.ok) throw 0; const { nr, grund, extra } = L0 = await r.json(), N = Object.keys(extra);
    navigator.storage?.persist?.().catch(() => { });
    let bekannt = ''; try { bekannt = localStorage.getItem('offline-' + app); } catch (e) { }
    if (bekannt === nr && !(await fehlt()).length) return fertig(nr);
    await Promise.race([navigator.serviceWorker.ready, pause(20000)]);
    const C = await caches.open(lager), da = async () => new Set((await C.keys()).map(q => ohne(q.url)));
    const proz = f => { const t = `Lädt für offline … ${Math.floor(f * 100)} %`; setze('laed', t); zeige(t); };
    if (warten) { // das Spiel lädt seine Bilder selbst, hier wird nur gezählt
      for (let vor = -1, still = 0; ;) { const h = await da(), n = N.filter(u => h.has(abs(u))).length; if (n === N.length) break; still = n === vor ? still + 1 : 0; vor = n; if (still > 45 || !navigator.onLine) throw 0; proz(n / N.length); await pause(1000); }
    } else if (N.length) {
      let stand = {}; const alt = await C.match(M); if (alt) stand = await alt.json().catch(() => ({}));
      const merken = () => C.put(M, new Response(JSON.stringify(stand), { headers: { 'content-type': 'application/json' } }));
      const h = await da(), L = N.filter(u => !h.has(abs(u)) || stand[u] !== extra[u]); let ok = N.length - L.length, fehl = 0; if (L.length) proz(ok / N.length);
      const hol = async () => { while (L.length && fehl < 6) { const u = L.shift(); try { const a = await fetch(u + '?offline', { cache: 'no-cache' }); if (a.status !== 200) throw 0; await C.put(abs(u), a); stand[u] = extra[u]; ok++; if (ok % 25 === 0) await merken(); proz(ok / N.length); } catch (e) { fehl++; L.push(u); await pause(1500); } } };
      await Promise.all([hol(), hol(), hol(), hol()]); await merken(); if (fehl >= 6) throw 0;
    }
    // Grunddateien legt der Service Worker beim Einrichten ab: nachsehen, ob wirklich alle da sind
    for (let i = 0; (await fehlt()).length; i++) { if (i > 40) throw 0; setze('laed', 'Lädt für offline …'); zeige('Lädt für offline …'); await pause(1000); }
    fertig(nr);
  };
  const start = () => setTimeout(() => lauf().catch(async () => {
    if (L0 && !(await fehlt().catch(() => [1])).length) { el?.remove(); return setze('ja', 'Offline verfügbar'); } // Update kam nicht ganz durch, die vorige Fassung läuft
    setze('nein', 'Noch nicht komplett offline. Im WLAN neu öffnen'); if (navigator.onLine) zeige('Noch nicht komplett offline – bitte im WLAN neu öffnen', 6000); else el?.remove();
  }), 1500);
  document.readyState === 'complete' ? start() : addEventListener('load', start);
})();

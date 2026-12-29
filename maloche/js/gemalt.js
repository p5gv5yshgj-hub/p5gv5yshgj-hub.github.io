// Gemalte Bilder: Orte je Epoche, eigene Bilder für Weichen und Kapitel, Gesichter der Familie und der Leute.
// Hängt sich vor BILD.malen und BILD.kopf. Fehlt ein Bild, zeichnet weiter js/bild.js.
// GEMALT_LISTE (js/bilder.js) enthält alle vorhandenen Bilder mit Prüfsumme, erzeugt von tools/bilder.py
(function () {
  const W = 400, H = 250, T = Math.PI * 2, A = window.GEMALT_LISTE || {}, alt = { malen: BILD.malen, kopf: BILD.kopf }, KEY = 'pottblut_gesichter';
  // ---- Laden
  const da = {}, hoerer = new Set();
  function hol(n) {
    if (!A[n]) return null; let x = da[n]; if (x) return x;
    x = da[n] = { ok: 0, t: 0 }; const i = new Image(); i.decoding = 'async'; i.onload = () => { x.ok = 1; x.i = i; hoerer.forEach(f => f()); }; i.onerror = () => { x.ok = -1; hoerer.forEach(f => f()); setTimeout(() => { if (da[n] === x) delete da[n]; }, 8000); }; i.src = `bilder/${n}.webp`; return x;
  }
  // ---- Welcher Ort sieht wann wie aus
  const EP = (j, a = 1945, b = 1985) => j <= a ? 'a' : j <= b ? 'b' : 'c', erstes = (...l) => l.find(n => A[n]);
  const GRENZE = { bude: 1945, arzt: 1955, stadion: 1960, laden: 1955, zeche: 1973 };
  const strasse = j => j <= 1914 ? 'str_1890' : j <= 1945 ? 'str_1930' : j <= 1969 ? 'str_1955' : j <= 2004 ? 'str_1985' : 'str_2026';
  const da2 = n => n && A[n] ? n : '';
  function ort(b) {
    if (b.folgebild && A[b.folgebild]) return b.folgebild;
    if (b.id && A['s_' + b.id]) return 's_' + b.id; if (b.id && A[b.id]) return b.id; const j = b.jahr || 1890, o = b.ort;
    if (o === 'viertel') return erstes(strasse(j)); if (o === 'betrieb') return b.firma && erstes(...(b.firma.stufe > 2 ? [`f_${b.firma.art}_4`] : b.firma.stufe < 1 ? [`f_${b.firma.art}_0`] : []), 'f_' + b.firma.art);
    if (o === 'arbeit' && b.job) { const n = j <= 1945 ? ['a', 'b', 'c'] : j <= 1985 ? ['b', 'c', 'a'] : ['c', 'b', 'a'], x = erstes(...n.map(e => `j_${b.job}_${e}`)); if (x) return x; }
    if (o === 'unterwelt' && b.u) { const x = b.u.rang < 1 ? 'unterwelt_0' : b.u.rang > 3 ? 'unterwelt_2' : ''; if (A[x]) return x; }
    if (o === 'kueche' || o === 'siedlung') { const x = b.haus >= 4 ? `${o}_reich_${EP(j)}` : b.arm && o === 'kueche' && j < 1960 ? 'kueche_arm' : ''; if (A[x]) return x; }
    if (o === 'bahnhof' && j > 1945 && !A.bahnhof_b) return null; if (GRENZE[o]) return erstes(`${o}_${j <= GRENZE[o] ? 'a' : 'c'}`); return erstes(`${o}_${EP(j)}`, o);
  }
  // ---- Wer hat welches Gesicht. Einmal vergeben, bleibt et beim selben Menschen, auch über die Generationen
  let G = {}; try { G = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { }
  const merken = () => { try { const k = Object.keys(G); if (k.length > 600) k.slice(0, 200).forEach(x => delete G[x]); localStorage.setItem(KEY, JSON.stringify(G)); } catch (e) { } };
  const zahl = s => [...String(s)].reduce((p, q) => p * 31 + q.charCodeAt(0) >>> 0, 7);
  const POOL = { m: ['Ma', 'Mb', 'Mc', 'Md'], w: ['Wa', 'Wb', 'Wc'] }; let ichGes = '', dran = {};
  function neuesGesicht(m, h) {
    const x = m.mann ? 'M' : 'W', id = m.id, j = m.jahr || 0;
    if (/^(ich|kind|k\d|g\d|zwilling|enkel)/.test(id) || id === 'vater') { // Blutsverwandte: rote Haare, zwei Gesichter je Geschlecht, abwechselnd
      if (id === 'zwilling' && ichGes[0] === x) return ichGes; const l = dran[x] || (ichGes[0] === x ? ichGes : x + (1 + h % 2)); return dran[x] = x + (l[1] === '1' ? 2 : 1); }
    if (m.mann) { if (id === 'freund') return 'K'; if (id === 'rivale') return 'P'; if (id === 'rosenbaum') return 'Rosenbaum'; if (id === 'arzt') return 'Arzt'; if (id === 'chef') return j < 1955 ? 'Chef_a' : 'Chef_b'; if (/^lehrer/.test(id)) return j < 1955 ? 'Lehr_a' : 'Lehr_b'; }
    else { if (id === 'omma') return 'O'; if (id === 'ruth') return 'Ruth'; }
    const P = POOL[m.mann ? 'm' : 'w']; return P[h % P.length];
  }
  const STUFE = { fam: [[11, 6], [20, 14], [35, 25], [51, 42], [68, 58], [999, 75]], K: [[16, 10], [36, 25], [60, 45], [999, 70]], P: [[15, 10], [26, 20], [50, 30], [999, 60]], O: [[73, 62], [999, 80]], Ruth: [[16, 9], [46, 25], [999, 60]], pool: [[36, 24], [61, 45], [999, 70]] };
  const gesichtId = m => { gesicht(m); const g = m.ges || G[m.name + '|' + m.geb]; return g && g[0] === (m.mann ? 'M' : 'W') && /[12]$/.test(g) ? g : (m.mann ? 'M1' : 'W1'); };
  const naechst = (g, a) => { const st = STUFE[/^[MW][12]$/.test(g) ? 'fam' : STUFE[g] ? g : 'pool'], i = st.findIndex(x => a < x[0]); for (const k of [i, i - 1, i + 1, i - 2, i + 2]) if (st[k] && A[`g_${g}_${st[k][1]}`]) return `g_${g}_${st[k][1]}`; };
  function gesicht(m) { const n = roh(m); if (A[n]) return n; const h = zahl(m.name), g = n.split('_')[1]; if (m.alter < 14) return erstes(m.mann ? 'g_Ja_7' : 'g_Ga_7', m.mann ? 'g_K_10' : 'g_W2_6') || n; const P = POOL[m.mann ? 'm' : 'w'].filter(x => naechst(x, m.alter)); return naechst(g, m.alter) || (P.length ? naechst(P[h % P.length], m.alter) : n); }
  function roh(m) {
    const a = m.alter, geb = m.geb === undefined ? '' : m.geb, k = m.name + '|' + geb, h = zahl(k); let g = m.ges || G[k];
    if (m.id === 'ich' && g) ichGes = g; if (!g) { g = neuesGesicht(m, h); if (m.id === 'ich') ichGes = g; if (geb !== '') { G[k] = g; merken(); } } else if (m.ges && geb !== '' && G[k] !== g) { G[k] = g; merken(); }
    if (a < 2) return 'g_baby'; const st = /^[MW][12]$/.test(g) ? 'fam' : STUFE[g] ? g : /^[MW][a-d]$/.test(g) ? 'pool' : ''; if (!st) return 'g_' + g;
    if (st === 'pool' && a < 14) return 'g_' + (m.mann ? ['Ja', 'Jb'] : ['Ga', 'Gb'])[h % 2] + '_7'; return `g_${g}_${STUFE[st].find(x => a < x[0])[1]}`;
  }
  // ---- Zeichnen
  const rund = (c, x, y, r, m, o) => {
    const n = gesicht(m), b = hol(n); c.save(); c.beginPath(); c.arc(x, y, r, 0, T); c.closePath(); c.fillStyle = '#cda66d'; c.fill(); c.clip();
    if (b && b.ok === 1) { if (m.knast && m.id === 'ich') c.filter = 'saturate(.35)'; c.drawImage(b.i, x - r, y - r, 2 * r, 2 * r); c.filter = 'none'; }
    if (m.schal && !m.knast && m.alter > 2) { c.lineWidth = r * .3; for (const [w, f] of [[0, '#1f5fae'], [1, '#fff'], [2, '#1f5fae']]) { c.strokeStyle = f; c.lineWidth = r * .115; c.beginPath(); c.arc(x, y + r * .1, r * (.68 + w * .105), Math.PI * .22, Math.PI * .78); c.stroke(); } }
    c.restore(); if (o) { c.strokeStyle = m.id === 'ich' ? '#c8321f' : '#f4e6c8'; c.lineWidth = o; c.beginPath(); c.arc(x, y, r, 0, T); c.stroke(); } return !!b && b.ok !== -1;
  };
  const DRAUSSEN = /^(strasse|siedlung|garten|park|friedhof|feld|zeche|bahnhof|bude|viertel)$/, KAHL = /^(strasse|siedlung|zeche|bahnhof|bude|viertel)$/, LICHT = { untertage: [.5, .45], kneipe: [.5, .3], nacht: [.3, .5], unterwelt: [.5, .25], kueche: [.25, .5], werk: [.5, .6] };
  const RAUCH = window.GEMALT_RAUCH || {};
  function wetter(c, b, n, t) {
    const z = k => { const v = Math.sin(k * 127.1) * 43758.5453; return v - Math.floor(v); }, w = b.folgebild || b.id && (A[b.id] || A['s_' + b.id]) ? 0 : zahl(b.jahr + b.ort) % 7;
    for (const [x, y, s] of RAUCH[n] || []) for (let i = 0; i < 7; i++) { const p = (t * .09 + i / 7) % 1, r = s * (.35 + p * 1.5); c.globalAlpha = .2 * Math.sin(p * Math.PI); c.fillStyle = '#5d5854'; c.beginPath(); c.arc(x + p * 46 + Math.sin(t * .6 + i * 2) * 3, y - p * 52, r, 0, T); c.fill(); }
    c.globalAlpha = 1; if (DRAUSSEN.test(b.ort)) {
      if (w === 1 && KAHL.test(b.ort)) { c.fillStyle = '#fff'; for (let i = 0; i < 60; i++) { const v = 13 + z(i) * 16, y = (z(i + 99) * H + t * v) % H, x = (z(i + 33) * W + Math.sin(t * .8 + i) * 9 + W) % W; c.globalAlpha = .55 + z(i + 7) * .4; c.beginPath(); c.arc(x, y, .8 + z(i + 5) * 1.5, 0, T); c.fill(); } }
      else if (w === 2 || b.ernst) { c.strokeStyle = '#dfe8ee'; c.lineWidth = .8; c.globalAlpha = .38; c.beginPath(); for (let i = 0; i < 55; i++) { const y = (z(i) * H + t * 210) % (H + 20) - 10, x = z(i + 50) * (W + 30) - y * .08; c.moveTo(x, y); c.lineTo(x - 1.5, y + 11); } c.stroke(); }
      else if (w === 3 && !KAHL.test(b.ort)) for (let i = 0; i < 12; i++) { const y = (z(i) * H + t * (7 + z(i + 3) * 8)) % (H + 10), x = (z(i + 20) * W + Math.sin(t * .7 + i * 2) * 22 + t * 5) % W; c.save(); c.translate(x, y); c.rotate(t * .8 + i); c.globalAlpha = .85; c.fillStyle = ['#b5651d', '#c98a2b', '#8a4a22'][i % 3]; c.beginPath(); c.ellipse(0, 0, 3.4, 1.7, 0, 0, T); c.fill(); c.restore(); }
    }
    const L = LICHT[b.ort]; if (L && !(b.id && (A[b.id] || A['s_' + b.id])) && (b.ort !== 'kueche' && b.ort !== 'kneipe' || b.jahr <= 1945)) { const s = .5 + .5 * Math.sin(t * 7.3) * Math.sin(t * 3.1 + 1), g = c.createRadialGradient(L[0] * W, L[1] * H, 0, L[0] * W, L[1] * H, 190); g.addColorStop(0, 'rgba(255,190,90,.9)'); g.addColorStop(1, 'rgba(255,150,60,0)'); c.globalAlpha = .07 + .09 * s; c.fillStyle = g; c.fillRect(0, 0, W, H); }
    c.globalAlpha = 1;
  }
  const schild = (c, t, x, y, z) => { c.font = '800 10.5px "Nunito",sans-serif'; const b = c.measureText(t).width + 11; c.fillStyle = z ? '#c8321f' : 'rgba(33,22,22,.86)'; c.beginPath(); c.roundRect(x - b / 2, y - 7.5, b, 15, 7.5); c.fill(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(t, x, y + .6); c.textBaseline = 'alphabetic'; };
  let zuvor = '', seit = 0;
  function malen(cv, b, t) {
    const n = ort(b), x = n && hol(n); const ohne = !x || x.ok === -1; if (ohne) alt.malen(cv, { ...b, leute: [], deko: null }, t);
    const D = Math.min(devicePixelRatio || 1, 2.5), pw = Math.round(cv.clientWidth * D), ph = Math.round(cv.clientWidth * H / W * D); if (!pw) return; if (cv.width !== pw || cv.height !== ph) { cv.width = pw; cv.height = ph; }
    const c = cv.getContext('2d'); c.setTransform(pw / W, 0, 0, pw / W, 0, 0); c.globalAlpha = 1; if (!ohne) { c.fillStyle = '#4a3a30'; c.fillRect(0, 0, W, H); if (x.ok !== 1) return; c.drawImage(x.i, 0, 0, W, H); wetter(c, b, n, t); } if (b.ernst && !ohne) { c.save(); c.globalCompositeOperation = 'saturation'; c.globalAlpha = .5; c.fillStyle = '#777'; c.fillRect(0, 0, W, H); c.restore(); c.fillStyle = 'rgba(14,14,28,.14)'; c.fillRect(0, 0, W, H); }
    const eigen = !ohne && b.id === 'titel' && A.titel, eigenbild = !ohne && (b.folgebild || b.id && (A[b.id] || A['s_' + b.id])), marken = (b.v && b.ort === 'viertel' ? [...(b.firma ? [b.firma.em] : []), ...b.v.orte] : b.deko && !eigenbild ? [b.deko] : []).slice(0, 9);
    if (marken.length) { const w = marken.length * 23 + 9; c.fillStyle = 'rgba(33,22,22,.72)'; c.beginPath(); c.roundRect(W - w - 9, 9, w, 28, 14); c.fill(); c.font = '16px sans-serif'; c.textAlign = 'center'; c.fillStyle = '#000'; marken.forEach((m, i) => c.fillText(m, W - w + 7 + i * 23, 29)); }
    if (eigen) return; const l = b.leute || [], N = l.length, r = N < 3 ? 38 : N < 4 ? 34 : N < 5 ? 30 : 26, ab = Math.min(r * 2 + 12, (W - 24 - 2 * r) / Math.max(1, N - 1)), sch = c.createLinearGradient(0, H - 90, 0, H); sch.addColorStop(0, 'rgba(20,12,10,0)'); sch.addColorStop(1, 'rgba(20,12,10,.42)'); c.fillStyle = sch; c.fillRect(0, H - 90, W, 90);
    l.forEach((m, i) => { const X = 13 + r + i * ab, hop = m.stimmung === 'froh' ? Math.abs(Math.sin(t * 2.2 + i * .9)) * 2.2 : 0, Y = H - r - 15 - hop; rund(c, X, Y, r, { jahr: b.jahr, ...m }, 3.2); schild(c, m.id === 'ich' ? 'Du' : String(m.schild || m.name).split(/ (?:mit|aus|vom|von|der|die|im)\b/)[0].split(' ').slice(0, 2).join(' '), X, H - 12, m.id === 'ich'); });
  }
  function kopf(cv, m) {
    const n = gesicht(m); if (!A[n]) return alt.kopf(cv, m); const D = Math.min(devicePixelRatio || 1, 2.5), s = cv.clientWidth || 44; cv.width = cv.height = s * D; const c = cv.getContext('2d'); c.scale(D, D); const b = hol(n), los = () => { rund(c, s / 2, s / 2, s / 2, m); };
    if (b.ok === 1) los(); else { const f = () => { if (b.ok) { hoerer.delete(f); if (cv.isConnected) b.ok === 1 ? los() : alt.kopf(cv, m); } }; hoerer.add(f); }
  }
  Object.assign(BILD, { da: da2, malen, kopf, gemalt: Object.keys(A).length > 0, gesicht, gesichtId, ort, warten: f => hoerer.add(f), vorladen: () => Object.keys(A).filter(n => /^g_/.test(n)).forEach(hol) });
})();

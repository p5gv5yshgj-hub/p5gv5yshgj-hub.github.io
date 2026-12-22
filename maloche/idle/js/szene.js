// Zeichnet den Schacht im Querschnitt. Der Hintergrund wird einmal gemalt, Bewegtes kommt obendrauf.
(function () {
  const K = [
    { h: ['#6d8fc0', '#ffd6a0'], e: '#6a5140', g: '#e9a45c', helm: '#c98b4a', hemd: '#5f7d95', w: '#26242a' },
    { h: ['#6fb0d8', '#e8f1ea'], e: '#57493f', g: '#f0b35e', helm: '#ffc629', hemd: '#3d5a80', w: '#222127' },
    { h: ['#59407f', '#ff9d63'], e: '#4b3f4a', g: '#ffb35c', helm: '#ffffff', hemd: '#3b6b5a', w: '#1f1e25' },
    { h: ['#5d7685', '#d3dcd6'], e: '#44434c', g: '#ffc873', helm: '#ff8a3c', hemd: '#34516e', w: '#1f1e25' },
    { h: ['#1d1638', '#e2552d'], e: '#3c2d33', g: '#ff8f45', helm: '#e8e8ee', hemd: '#8a3b2c', w: '#ff9a3c' },
    { h: ['#251a5c', '#ea5da2'], e: '#40375a', g: '#ff7cc0', helm: '#ff5fa8', hemd: '#4b3aa0', w: '#ffe066' },
    { h: ['#3aa3e4', '#dcf5ff'], e: '#55603c', g: '#ffe27a', helm: '#ffffff', hemd: '#1f9d6b', w: '#ffe03a' },
    { h: ['#071430', '#1f7d99'], e: '#22304a', g: '#4fe0ff', helm: '#35d0ff', hemd: '#31406b', w: '#4ff0c8' },
    { h: ['#2b86bd', '#ffe6ad'], e: '#6a5238', g: '#ffd07a', helm: '#ffffff', hemd: '#d5352b', w: '#ffcf3a' },
    { h: ['#04050e', '#1a2148'], e: '#7e8093', g: '#b69cff', helm: '#ffffff', hemd: '#e7eaf5', w: '#b06bff' }
  ];
  const TAU = Math.PI * 2;
  const zufall = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const ton = (hex, f) => { const v = parseInt(hex.slice(1), 16), z = x => Math.max(0, Math.min(255, Math.round(f < 0 ? x * (1 + f) : x + (255 - x) * f))); return `rgb(${z(v >> 16)},${z(v >> 8 & 255)},${z(v & 255)})`; };
  const cv = document.getElementById('szene'), x = cv.getContext('2d'), fest = document.createElement('canvas');
  let W = 0, H = 0, D = 1, gy = 0, cx = 0, rh = 0, kap = -1, reihen = 0, raeume = [], hinweis = '', stand = '';
  const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const teile = [], zahlen = [];
  let korb = { y: 0, ziel: 0, auf: false, warte: 0, voll: false }, rad = 0, taube = null, stoss = 0, haufen = 0;

  const R = (c, a, b, w, h, r = 0) => { c.beginPath(); r ? c.roundRect(a, b, w, h, r) : c.rect(a, b, w, h); c.fill(); };
  const P = (c, ...p) => { c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.closePath(); c.fill(); };
  const O = (c, a, b, r) => { c.beginPath(); c.arc(a, b, r, 0, TAU); c.fill(); };
  const L = (c, f, w, ...p) => { c.strokeStyle = f; c.lineWidth = w; c.beginPath(); p.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); };
  function schein(c, a, b, r, f, al = .5) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = al; const g = c.createRadialGradient(a, b, 0, a, b, r); g.addColorStop(0, f); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(a - r, b - r, 2 * r, 2 * r); c.restore(); }

  function haus(c, a, w, h, f, dach, licht) {
    c.fillStyle = f; R(c, a, gy - h, w, h);
    c.fillStyle = 'rgba(0,0,0,.14)'; R(c, a + w * .72, gy - h, w * .28, h);
    c.fillStyle = dach; P(c, [a - 4, gy - h], [a + w / 2, gy - h - w * .32], [a + w + 4, gy - h]);
    c.fillStyle = licht; const n = Math.max(1, Math.floor(w / 17));
    for (let i = 0; i < n; i++) R(c, a + (i + .5) * w / n - 4, gy - h + h * .28, 8, Math.min(11, h * .32), 1);
  }
  function halle(c, a, w, h, f, licht) {
    c.fillStyle = f; R(c, a, gy - h, w, h);
    const n = Math.max(2, Math.round(w / 24)), s = w / n;
    for (let i = 0; i < n; i++) { c.fillStyle = ton(f, -.25); P(c, [a + i * s, gy - h], [a + i * s, gy - h - 10], [a + (i + 1) * s, gy - h]); }
    c.fillStyle = licht; for (let i = 0; i < n; i++) R(c, a + i * s + 4, gy - h * .62, s - 8, h * .3, 1);
  }
  function schlot(c, a, h, w, f) { c.fillStyle = f; P(c, [a - w / 2, gy], [a - w * .34, gy - h], [a + w * .34, gy - h], [a + w / 2, gy]); c.fillStyle = 'rgba(255,255,255,.35)'; R(c, a - w * .36, gy - h + 5, w * .72, 4); R(c, a - w * .37, gy - h + 13, w * .74, 4); }
  function windrad(c, a, h) { L(c, '#fff', 3, [a, gy], [a, gy - h]); }
  function halde(c, a, w, h, f) { c.fillStyle = f; c.beginPath(); c.moveTo(a, gy); c.quadraticCurveTo(a + w * .25, gy - h * .9, a + w * .42, gy - h); c.lineTo(a + w * .6, gy - h); c.quadraticCurveTo(a + w * .78, gy - h * .85, a + w, gy); c.fill(); }

  const OBEN = [
    c => { haus(c, 14, 52, 32, '#a4533d', '#5a3630', '#ffe9a8'); haus(c, 74, 44, 26, '#b7694a', '#5a3630', '#ffe9a8'); halle(c, W - 122, 104, 34, '#8b5a45', '#ffe9a8'); },
    c => { halle(c, 10, 108, 40, '#9a5340', '#dff0f4'); schlot(c, W - 34, 92, 20, '#8a4b3b'); haus(c, W - 126, 66, 40, '#a85f45', '#54382f', '#dff0f4'); },
    c => { halde(c, W - 170, 190, 62, '#3a2e44'); halle(c, 8, 116, 46, '#7c4044', '#ffd98a'); haus(c, W - 104, 80, 36, '#8c4a48', '#3f2a36', '#ffd98a'); },
    c => { schlot(c, 26, 104, 22, '#7d5148'); schlot(c, 56, 88, 20, '#74493f'); halle(c, 6, 122, 44, '#6f5a55', '#fff0b8'); halle(c, W - 128, 120, 58, '#5f6d78', '#fff0b8'); c.fillStyle = '#4d5861'; P(c, [cx + 14, gy - 74], [cx + 14, gy - 84], [W - 60, gy - 62], [W - 60, gy - 52]); },
    c => { schlot(c, 24, 112, 24, '#33222e'); halle(c, 4, 116, 40, '#4a2a30', '#ffb347'); const a = W - 78; c.fillStyle = '#2c1f2a'; P(c, [a - 28, gy], [a - 18, gy - 78], [a + 18, gy - 78], [a + 28, gy]); R(c, a - 40, gy - 30, 80, 30); c.fillStyle = '#ff7a2c'; R(c, a - 14, gy - 24, 28, 24, 4); schein(c, a, gy - 16, 70, '#ff6a20', .8); L(c, '#2c1f2a', 7, [a + 14, gy - 74], [a + 34, gy - 92], [a + 34, gy - 20]); },
    c => { const a = 64; c.fillStyle = '#1b1440'; R(c, 10, gy - 62, 6, 62); R(c, 112, gy - 62, 6, 62); R(c, 8, gy - 68, 112, 9, 2); R(c, 14, gy - 12, 100, 12, 2); ['#4ff0ff', '#ffe066', '#ff5fa8'].forEach((f, i) => { c.save(); c.globalAlpha = .38; c.fillStyle = f; const q = 30 + i * 34; P(c, [q, gy - 60], [a - 34 + i * 20, gy - 12], [a - 4 + i * 20, gy - 12]); c.restore(); }); },
    c => { halde(c, -30, 180, 66, '#5fa04a'); for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - (r > 1); i++) { c.fillStyle = '#17365f'; const a = 24 + i * 22 + r * 8, b = gy - 14 - r * 17; P(c, [a, b], [a + 5, b - 11], [a + 23, b - 11], [a + 18, b]); L(c, '#7fb4ea', 1, [a + 9, b], [a + 14, b - 11]); } windrad(c, W - 92, 96); windrad(c, W - 36, 78); halde(c, W - 130, 160, 20, '#6cb054'); },
    c => { [[12, 40, 74], [58, 30, 54], [94, 26, 88], [W - 118, 34, 92], [W - 78, 28, 62], [W - 44, 36, 80]].forEach(([a, w, h], j) => { c.fillStyle = j % 2 ? '#14264a' : '#1b3260'; R(c, a, gy - h, w, h, 3); for (let r = 0; r < h / 11 - 1; r++) for (let i = 0; i < 3; i++) if ((r * 7 + i * 5 + j) % 4) { c.fillStyle = (r + i + j) % 3 ? '#49e2ff' : '#ff5fd0'; R(c, a + 5 + i * (w - 10) / 3, gy - h + 7 + r * 11, 5, 4); } }); },
    c => { c.fillStyle = '#fff4dc'; R(c, 14, gy - 40, 100, 40, 3); for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#fff' : '#d5352b'; R(c, 8 + i * 14, gy - 52, 14, 15, 3); } c.fillStyle = '#4c2f20'; R(c, 24, gy - 30, 56, 17, 2); c.fillStyle = '#d5352b'; c.font = '800 11px Nunito,sans-serif'; c.fillText('POMMES', 27, gy - 57); c.fillStyle = '#2f7fa8'; R(c, W - 134, gy - 10, 134, 10); c.fillStyle = '#7d2b28'; P(c, [W - 128, gy - 26], [W - 6, gy - 26], [W - 18, gy - 4], [W - 116, gy - 4]); ['#ffc629', '#2f9e78', '#3c78c8', '#e8663c', '#ffc629', '#3c78c8', '#2f9e78'].forEach((f, i) => { c.fillStyle = f; R(c, W - 116 + (i % 4) * 21, gy - 37 - (i > 3) * 11, 20, 10, 1); }); c.fillStyle = '#fff'; R(c, W - 30, gy - 52, 16, 26, 2); },
    c => { c.fillStyle = '#3f86d8'; O(c, 58, gy * .42, 25); c.fillStyle = '#58b368'; O(c, 50, gy * .38, 9); O(c, 67, gy * .48, 8); c.fillStyle = 'rgba(4,5,14,.45)'; c.beginPath(); c.arc(58, gy * .42, 25, -1, 2); c.fill(); c.fillStyle = '#5c5e73'; [[30, 18], [104, 12], [W - 24, 14]].forEach(([a, r]) => { c.beginPath(); c.ellipse(a, gy + 3, r, 5, 0, 0, TAU); c.fill(); }); c.fillStyle = '#dfe4f5'; c.beginPath(); c.arc(W - 104, gy, 24, Math.PI, 0); c.fill(); c.fillStyle = '#8fd8ff'; R(c, W - 112, gy - 14, 16, 8, 3); const a = W - 44; c.fillStyle = '#f2f4fb'; c.beginPath(); c.moveTo(a, gy - 88); c.quadraticCurveTo(a + 18, gy - 58, a + 12, gy - 12); c.lineTo(a - 12, gy - 12); c.quadraticCurveTo(a - 18, gy - 58, a, gy - 88); c.fill(); c.fillStyle = '#e8453c'; P(c, [a - 12, gy - 30], [a - 24, gy - 4], [a - 9, gy - 12]); P(c, [a + 12, gy - 30], [a + 24, gy - 4], [a + 9, gy - 12]); c.fillStyle = '#5bb8ff'; O(c, a, gy - 54, 6); }
  ];

  // Was am Ende jeder Strecke steht (Kohlewand, Bühne, Server …)
  function wand(c, a, y, w, h, li, r) {
    const f = K[kap].w, q = li ? a : a + w; const s = li ? 1 : -1;
    c.save();
    if (kap < 4 || kap === 9) {
      for (let i = 0; i < 11; i++) { const b = 9 + r() * 12; c.fillStyle = ton(f, r() * (kap === 9 ? .5 : .25)); const px = q + s * r() * 15, py = y + r() * h; P(c, [px - b * .6, py + b * .4], [px - b * .2, py - b * .6], [px + b * .6, py - b * .2], [px + b * .5, py + b * .5]); }
      if (kap === 9) schein(c, q + s * 10, y + h / 2, 34, f, .7);
    } else if (kap === 4) { c.fillStyle = '#241a20'; R(c, li ? a : a + w - 24, y + 4, 24, h - 4, 4); c.fillStyle = f; R(c, li ? a + 5 : a + w - 19, y + h - 18, 14, 14, 3); schein(c, q + s * 12, y + h - 10, 40, '#ff6a20', .9); }
    else if (kap === 5) { c.fillStyle = '#2a1e55'; R(c, li ? a : a + w - 26, y + h - 9, 26, 9); c.fillStyle = f; c.font = `${h * .5}px sans-serif`; c.textAlign = 'center'; c.fillText('🎸', q + s * 13, y + h - 11); schein(c, q + s * 13, y + 6, 36, '#ff5fa8', .7); }
    else if (kap === 6) for (let i = 0; i < 2; i++) { const b = li ? a + 3 + i * 13 : a + w - 14 - i * 13; c.fillStyle = '#e9f4ee'; R(c, b, y + h * .3, 11, h * .7, 2); c.fillStyle = '#23c17a'; for (let j = 0; j < 3; j++) R(c, b + 2, y + h * .4 + j * h * .19, 7, h * .13, 1); }
    else if (kap === 7) for (let i = 0; i < 2; i++) { const b = li ? a + 2 + i * 14 : a + w - 14 - i * 14; c.fillStyle = '#0c1428'; R(c, b, y + h * .16, 12, h * .84, 1); for (let j = 0; j < 6; j++) { c.fillStyle = (i + j) % 3 ? '#4ff0c8' : '#ff5fd0'; R(c, b + 2, y + h * .24 + j * h * .12, 8, 2); } }
    else if (kap === 8) { c.fillStyle = '#c9d3da'; R(c, li ? a : a + w - 28, y + h * .55, 28, h * .45, 2); c.font = `${h * .42}px sans-serif`; c.textAlign = 'center'; c.fillText('🍟', q + s * 14, y + h * .55); }
    c.restore();
  }

  // Einrichtung für alles, was kein Abbau ist
  function moebel(c, q, y, h, s, rm) {
    const f = { werkstatt: '#5b6b7c', kantine: '#b5523b', bahnhof: '#4d5a48', buero: '#7a5a3a', nacht: '#2f3566', taube: '#8a7a55' }[rm.t], e = window.TEXTE.aufgaben[rm.t][0], w = 62;
    const a = s > 0 ? q : q - w; c.globalAlpha = rm.b > 0 ? .45 : 1;
    c.fillStyle = ton(f, -.35); R(c, a, y, w, h); c.fillStyle = f; R(c, a, y + h * .62, w, h * .38, 3); c.fillStyle = ton(f, .3); R(c, a, y + h * .58, w, 5, 2);
    c.font = `${Math.min(34, h * .5)}px sans-serif`; c.textAlign = 'center'; c.fillText(e, a + w / 2, y + h * .56); c.textAlign = 'start'; c.globalAlpha = 1;
    if (rm.b > 0) for (let i = 0; i < 5; i++) { c.fillStyle = i % 2 ? '#26222c' : '#ffc629'; P(c, [a + i * 13, y + h * .7], [a + 13 + i * 13, y + h * .7], [a + 8 + i * 13, y + h * .85], [a - 5 + i * 13, y + h * .85]); }
  }

  const kante = i => gy + 12 + i * rh;
  const sohle = i => kante(i) + rh - 12;               // Bodenhöhe der Strecke
  const strecken = () => [[8, cx - 38], [cx + 30, W - 8]];

  function malen() {
    fest.width = cv.width; fest.height = cv.height;
    const c = fest.getContext('2d'); c.setTransform(D, 0, 0, D, 0, 0);
    const k = K[kap], r = zufall(77 + kap * 13);
    let g = c.createLinearGradient(0, 0, 0, gy); g.addColorStop(0, k.h[0]); g.addColorStop(1, k.h[1]); c.fillStyle = g; c.fillRect(0, 0, W, gy + 2);
    if (kap === 9 || kap === 7 || kap === 5) for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,255,255,${.25 + r() * .7})`; O(c, r() * W, r() * gy * .85, .5 + r() * .9); }
    else { c.fillStyle = 'rgba(255,255,255,.3)'; for (let i = 0; i < 4; i++) { const a = r() * W, b = 14 + r() * gy * .4; for (let j = 0; j < 4; j++) { c.beginPath(); c.ellipse(a + j * 15, b + (j % 2) * 4, 18, 7, 0, 0, TAU); c.fill(); } } }
    if (kap === 0 || kap === 2) schein(c, W * .8, gy * .8, 90, '#ffd58a', .7);
    if (kap === 6) { c.fillStyle = '#ffe45c'; O(c, W * .52 + 60, 26, 15); schein(c, W * .52 + 60, 26, 60, '#ffe45c', .6); }
    if (kap < 9) { c.fillStyle = ton(k.h[0], -.25); c.globalAlpha = .35; let a = -10; while (a < W) { const w = 18 + r() * 34, h = 12 + r() * 34; R(c, a, gy - h, w, h); if (r() > .6) R(c, a + w / 2, gy - h - 24, 6, 24); a += w + r() * 8; } c.globalAlpha = 1; }
    OBEN[kap](c); c.textAlign = 'start';
    // Boden mit Schichten
    g = c.createLinearGradient(0, gy, 0, H); g.addColorStop(0, k.e); g.addColorStop(1, ton(k.e, -.6)); c.fillStyle = g; c.fillRect(0, gy, W, H - gy);
    for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,.045)' : 'rgba(0,0,0,.12)'; const y = gy + 14 + i * (H - gy) / 7, d = 8 + r() * 12; c.beginPath(); c.moveTo(0, y); for (let a = 0; a <= W; a += 24) c.lineTo(a, y + Math.sin(a / 40 + i * 2) * 5); for (let a = W; a >= 0; a -= 24) c.lineTo(a, y + d + Math.sin(a / 34 + i) * 5); c.fill(); }
    for (let i = 0; i < 90; i++) { c.fillStyle = r() > .5 ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.2)'; c.beginPath(); c.ellipse(r() * W, gy + 8 + r() * (H - gy), 2 + r() * 5, 1 + r() * 3, r() * 3, 0, TAU); c.fill(); }
    c.fillStyle = kap === 9 ? '#c3c5d6' : kap === 6 ? '#6cb054' : ton(k.e, .18); R(c, 0, gy - 1, W, 5);
    // Schacht
    const tief = sohle(reihen - 1) + 6;
    c.fillStyle = '#121016'; R(c, cx - 20, gy - 2, 40, tief - gy + 2); 
    c.fillStyle = ton(k.e, .22); R(c, cx - 23, gy - 2, 4, tief - gy + 4); R(c, cx + 19, gy - 2, 4, tief - gy + 4); R(c, cx - 23, tief, 46, 4);
    for (let y = gy + 16; y < tief; y += 18) L(c, 'rgba(255,255,255,.09)', 2, [cx - 19, y], [cx + 19, y]);
    // Strecken
    for (let i = 0; i < reihen; i++) {
      const y = kante(i) + 3, h = sohle(i) - y;
      strecken().forEach(([a, b], li) => {
        const rm = raeume[i * 2 + li]; if (!rm) return;
        const w = b - a, hin = !li;
        g = c.createLinearGradient(hin ? a : b, 0, hin ? b : a, 0); g.addColorStop(0, ton(k.g, -.42)); g.addColorStop(1, ton(k.g, -.7));
        c.fillStyle = g; R(c, a, y, w, h, [8, 8, 0, 0]);
        c.fillStyle = '#121016'; R(c, hin ? b - 1 : a - 12, y + h * .22, 13, h * .78);
        c.save(); c.beginPath(); c.roundRect(a, y, w, h, [8, 8, 0, 0]); c.clip(); if (rm.t === 'abbau') wand(c, a, y, w, h, hin, r); else moebel(c, hin ? a : b, y, h, hin ? 1 : -1, rm); c.restore();
        const holz = kap < 4 ? '#8a6238' : kap === 9 ? '#c9cde2' : '#6d7688';
        for (let q = 1; q < 3; q++) { const p = a + w * (hin ? .2 + q * .27 : .8 - q * .27); c.fillStyle = holz; R(c, p - 2, y, 4, h); c.fillStyle = '#fff2c4'; O(c, p, y + 6, 2.6); schein(c, p, y + 7, h * .8, k.g, .5); }
        c.fillStyle = holz; R(c, a, y - 2, w, 4, 2);
        c.fillStyle = ton(k.e, -.45); R(c, a - 1, y + h, w + 2, 5, 2);
        L(c, 'rgba(255,255,255,.28)', 1.4, [a + 4, y + h + .5], [b - 2, y + h + .5]);
      });
      c.fillStyle = 'rgba(255,255,255,.6)'; c.font = '800 10px Nunito,sans-serif'; c.textAlign = 'center'; c.fillText(`${(i + 1) * 200} m`, cx, y + 9); c.textAlign = 'start';
    }
    // Wo die nächste Strecke hinkommt
    if (hinweis) {
      const i = raeume.length, re = i >> 1, [a, b] = strecken()[i & 1], y = kante(re) + 3, h = rh - 15, m = (a + b) / 2;
      c.setLineDash([6, 6]); c.strokeStyle = 'rgba(255,243,220,.4)'; c.lineWidth = 2; c.beginPath(); c.roundRect(a + 2, y + 2, b - a - 4, h - 4, 8); c.stroke(); c.setLineDash([]);
      c.fillStyle = 'rgba(255,243,220,.85)'; c.textAlign = 'center'; c.font = '800 13px Nunito,sans-serif'; c.fillText('Neue Strecke', m, y + h / 2 - 2); c.font = '700 13px Nunito,sans-serif'; c.fillText(hinweis, m, y + h / 2 + 14); c.textAlign = 'start';
    }
    // Förderturm
    const t = gy - turm();
    const st = ['#5c3b2e', '#7a2f2b', '#8c2f2f', '#8f3a2d', '#a3302a', '#ff5fa8', '#1f9d6b', '#2fa8d8', '#d5352b', '#c9cde2'][kap];
    L(c, ton(st, -.25), 5, [cx - 8, t + 10], [cx - 34, gy]); L(c, st, 5, [cx + 8, t + 10], [cx + 34, gy]);
    L(c, st, 4, [cx - 13, t + 10], [cx - 13, gy]); L(c, st, 4, [cx + 13, t + 10], [cx + 13, gy]);
    for (let i = 0; i < 4; i++) { const y = t + 22 + i * (gy - t - 26) / 4, y2 = y + (gy - t - 26) / 4; L(c, ton(st, -.15), 2, [cx - 13, y], [cx + 13, y2]); L(c, ton(st, -.15), 2, [cx + 13, y], [cx - 13, y2]); }
    c.fillStyle = st; R(c, cx - 24, t + 8, 48, 6, 2);
  }
  const turm = () => gy * .74;

  function kumpel(c, a, b, s, blick, ph, kp = kap, held, gold) {
    const k = K[kp]; c.save(); c.translate(a, b); c.scale(s * blick, s);
    const hub = Math.max(0, Math.sin(ph)), y = -hub * 1.5;
    c.fillStyle = 'rgba(0,0,0,.3)'; c.beginPath(); c.ellipse(0, 0, 11, 2.6, 0, 0, TAU); c.fill();
    c.fillStyle = '#23222b'; R(c, -7, -8, 5.5, 8, 2); R(c, 1.5, -8, 5.5, 8, 2);
    c.fillStyle = k.hemd; R(c, -8.5, -22 + y, 17, 16, 6);
    c.fillStyle = ton(k.hemd, -.3); R(c, -8.5, -11 + y, 17, 3.5);
    c.fillStyle = '#f0bb94'; O(c, 1, -27 + y, 7.6);
    if (held) { c.fillStyle = 'rgba(30,25,30,.3)'; O(c, -2, -23 + y, 2); }
    c.fillStyle = '#26202a'; O(c, 4.6, -27.5 + y, 1.2);
    c.strokeStyle = '#8a4a3a'; c.lineWidth = 1.2; c.beginPath(); c.arc(4, -25 + y, 2.4, .3, 1.7); c.stroke();
    if (kp === 9) { c.fillStyle = 'rgba(160,215,255,.32)'; O(c, 1, -28 + y, 11); L(c, '#fff', 1.4, [-8, -34 + y], [-10, -42 + y]); c.fillStyle = '#ff5f6d'; O(c, -10, -43 + y, 2); }
    c.fillStyle = k.helm; c.beginPath(); c.arc(0.5, -30 + y, 8.6, Math.PI, 0); c.fill(); R(c, -8.5, -31 + y, 20, 2.8, 1.4);
    c.fillStyle = '#fff7c8'; O(c, 8.4, -34 + y, 2.3);
    if (gold) { c.fillStyle = gold; c.beginPath(); c.arc(0.5, -30 + y, 8.6, Math.PI, 0); c.fill(); R(c, -8.5, -31 + y, 20, 2.8, 1.4); c.fillStyle = '#fff'; R(c, 3, -20 + y, 6, 8, 1); c.restore(); return; }
    // Arm mit Werkzeug
    c.translate(1, -17 + y); c.rotate(-1.15 + hub * 1.45);
    c.lineCap = 'round'; L(c, ton(k.hemd, .12), 5, [0, 0], [9, 0]); c.fillStyle = '#f0bb94'; O(c, 10.5, 0, 2.7);
    if (kp === 0) { L(c, '#a9753f', 2.4, [6, 0], [21, 0]); c.fillStyle = '#c3cad3'; R(c, 20, -4, 9, 8, 3); }
    else if (kp < 5) { L(c, '#a9753f', 2.4, [6, 0], [22, 0]); c.strokeStyle = '#d3dae2'; c.lineWidth = 3; c.beginPath(); c.arc(12, 0, 11, -.75, .75); c.stroke(); }
    else if (kp === 5) { c.fillStyle = '#23222b'; R(c, 10, -1.5, 8, 3); c.fillStyle = '#d3dae2'; O(c, 20, 0, 3.4); }
    else if (kp === 6) { L(c, '#d3dae2', 3, [9, 0], [20, 0]); c.lineWidth = 2.6; c.beginPath(); c.arc(23, 0, 3.6, .7, 5.6); c.stroke(); }
    else if (kp === 7) { c.fillStyle = '#d3dae2'; R(c, 9, -6, 3, 13, 1); c.fillStyle = '#4ff0c8'; R(c, 12, -6, 1.6, 13); }
    else if (kp === 8) { L(c, '#d3dae2', 2, [8, 0], [19, 0]); c.fillStyle = '#b5482a'; R(c, 18, -3, 11, 6, 3); }
    else { c.fillStyle = '#dfe4f5'; R(c, 8, -2.5, 12, 5, 2); if (hub > .55) { c.globalCompositeOperation = 'lighter'; L(c, 'rgba(190,120,255,.9)', 2.6, [20, 0], [38, 0]); } }
    c.restore();
  }

  function brocken(c, a, b, s) { const f = K[kap].w; c.fillStyle = f; P(c, [a - s, b + s * .6], [a - s * .6, b - s * .7], [a + s * .4, b - s], [a + s, b - s * .1], [a + s * .7, b + s * .7]); c.fillStyle = ton(f, .3); P(c, [a - s * .5, b - s * .5], [a + s * .3, b - s * .8], [a, b - s * .1]); }

  function groesse() {
    const r = cv.getBoundingClientRect(); if (!r.width) return;
    W = r.width; H = r.height; D = Math.min(devicePixelRatio || 1, 2.5); cv.width = Math.round(W * D); cv.height = Math.round(H * D);
    gy = Math.min(150, H * .37); cx = W / 2; rh = (H - gy - 14) / 4; korb.y = gy; if (kap >= 0) malen();
  }
  function stellen(c, rs, text) {
    const st = c + text + rs.map(r => r.t + (r.b > 0)).join();
    raeume = rs; if (st !== stand) { stand = st; kap = c; hinweis = text; reihen = Math.ceil(rs.length / 2); if (W) malen(); }
  }
  function splitter(a, b, n = 6) { if (ruhig) return; for (let i = 0; i < n && teile.length < 90; i++) teile.push({ a, b, vx: (Math.random() - .5) * 130, vy: -50 - Math.random() * 110, t: .55, s: 1.5 + Math.random() * 2.5 }); }
  function zahl(a, b, text, gross) { if (zahlen.length > 14) zahlen.shift(); zahlen.push({ a: Math.max(34, Math.min(W - 34, a)), b, text, t: 1, gross }); }

  function bild(dt, z) {
    if (kap < 0 || !W) return;
    const u = performance.now() / 1000, k = K[kap];
    x.setTransform(D, 0, 0, D, 0, 0);
    if (stoss > 0) { stoss -= dt; x.translate(0, Math.sin(stoss * 70) * stoss * 9); }
    x.drawImage(fest, 0, 0, W, H);
    // Oberwelt in Bewegung
    if (!ruhig) {
      const rauch = { 1: [[W - 34, 92]], 3: [[26, 104], [56, 88]], 4: [[24, 112]] }[kap] || (kap === 0 ? [[40, 50]] : []);
      rauch.forEach(([a, h], j) => { for (let i = 0; i < 5; i++) { const p = (u * .16 + i / 5 + j * .3) % 1; x.fillStyle = `rgba(${kap === 4 ? '255,170,120' : '240,240,240'},${.34 * (1 - p)})`; O(x, a + p * 34, gy - h - p * 42, 4 + p * 12); } });
      if (kap === 4) schein(x, W - 78, gy - 80, 50, '#ff5a1c', .35 + .2 * Math.sin(u * 3));
      if (kap === 9) { x.fillStyle = `rgba(255,150,60,${.5 + .3 * Math.sin(u * 20)})`; P(x, [W - 52, gy - 11], [W - 44, gy + 2], [W - 36, gy - 11]); }
    }
    if (kap === 6) [[W - 92, 96, 34], [W - 36, 78, 27]].forEach(([a, h, l], j) => { for (let i = 0; i < 3; i++) { const w = u * 1.3 + j + i * TAU / 3; L(x, '#fff', 3.4, [a, gy - h], [a + Math.cos(w) * l, gy - h + Math.sin(w) * l]); } });
    if (kap === 5) { const a = W - 64, b = gy - 46; for (let i = 0; i < 8; i++) { const w = u * .4 + i * TAU / 8, p = [a + Math.cos(w) * 36, b + Math.sin(w) * 36]; L(x, '#8f7bff', 1.6, [a, b], p); x.fillStyle = ['#ffe066', '#4ff0ff', '#ff5fa8'][i % 3]; R(x, p[0] - 5, p[1], 10, 7, 2); } x.strokeStyle = '#d7ccff'; x.lineWidth = 3; x.beginPath(); x.arc(a, b, 36, 0, TAU); x.stroke(); L(x, '#d7ccff', 4, [a - 20, gy], [a, b], [a + 20, gy]); }
    // Räder und Seil
    const t = gy - turm(); rad += dt * (z.aktiv ? (korb.auf ? -5 : 5) : 0);
    [-9, 9].forEach(o => { x.strokeStyle = '#efe7da'; x.lineWidth = 2.6; x.beginPath(); x.arc(cx + o, t + 2, 9, 0, TAU); x.stroke(); for (let i = 0; i < 3; i++) { const w = rad + i * Math.PI / 3; L(x, '#efe7da', 1.4, [cx + o - Math.cos(w) * 9, t + 2 - Math.sin(w) * 9], [cx + o + Math.cos(w) * 9, t + 2 + Math.sin(w) * 9]); } });
    // Korb
    if (z.aktiv) {
      const zielY = korb.auf ? gy - 8 : sohle(korb.ziel);
      if (korb.warte > 0) korb.warte -= dt;
      else {
        const v = (z.stau ? 95 : 150 + reihen * 25) * dt, d = zielY - korb.y;
        if (Math.abs(d) <= v) {
          korb.y = zielY; korb.warte = .28;
          if (korb.auf) { if (korb.voll) z.oben && z.oben(cx, gy - 34); korb.voll = false; korb.ziel = Math.floor(Math.random() * reihen); }
          else korb.voll = true;
          korb.auf = !korb.auf;
        } else korb.y += Math.sign(d) * v;
      }
    } else korb.y = Math.min(korb.y + 60 * dt, sohle(0));
    L(x, '#d8d0c4', 1.6, [cx, t + 10], [cx, korb.y - 25]);
    x.fillStyle = '#e8b32c'; R(x, cx - 14, korb.y - 26, 28, 4, 2); R(x, cx - 14, korb.y - 3, 28, 4, 1); R(x, cx - 14, korb.y - 26, 3, 26); R(x, cx + 11, korb.y - 26, 3, 26);
    if (korb.voll) for (let i = 0; i < 5; i++) brocken(x, cx - 7 + (i % 3) * 7, korb.y - 7 - (i > 2) * 6, 4.6);
    // Leute
    haufen += ((z.stau ? 1 : 0) - haufen) * Math.min(1, dt * 2);
    const s = Math.min(1.12, rh / 58), wege = strecken(), plaetze = raeume.flatMap((r, i) => r.t === 'abbau' ? [[i, 0]] : []).concat(raeume.map((r, i) => [i, 1]), raeume.flatMap((r, i) => r.t === 'abbau' ? [[i, 2]] : [])).filter(([i, p]) => !(p === 2 && raeume[i].v)), voll = Math.min(z.leute, plaetze.length);
    for (let i = 0; i < Math.max(voll, z.leute ? 0 : 1); i++) {
      const [ra, pl] = plaetze[i] || [0, 0], r = ra >> 1, li = ra % 2 === 0, [a, b] = wege[ra & 1], w = b - a;
      const px = li ? a + 34 + pl * (w - 48) / 3 : b - 34 - pl * (w - 48) / 3, held = i === 0;
      const ph = held && !z.leute ? (stoss > 0 ? 1.4 : 0) : (ruhig ? .6 : u * (5 + (i * 7 % 5) * .35) + i * 1.9);
      kumpel(x, px, sohle(r), s, li ? -1 : 1, ph, kap, held);
      if (!ruhig && Math.sin(ph) > .985 && Math.random() < .3) splitter(px + (li ? -20 : 20) * s, sohle(r) - 14, 2);
    }
    raeume.forEach((rm, i) => { if (!rm.v) return; const li = i % 2 === 0, [a, b] = wege[i & 1], px = li ? b - 26 : a + 26; schein(x, px, sohle(i >> 1) - 18 * s, 30 * s, '#ffd84a', .45); kumpel(x, px, sohle(i >> 1), s * 1.1, li ? -1 : 1, ruhig ? 0 : u * 1.6 + i, kap, false, '#ffd84a'); });
    if (haufen > .05) for (let r = 0; r < reihen; r++) for (const v of raeume[r * 2 + 1] ? [-1, 1] : [-1]) for (let i = 0; i < 6; i++) brocken(x, cx + v * (33 + (i % 3) * 8), sohle(r) - 4 - (i > 2) * 7 * haufen, 5.4 * haufen);
    // Teilchen, Taube, Zahlen
    for (let i = teile.length; i--;) { const p = teile[i]; p.t -= dt; if (p.t <= 0) { teile.splice(i, 1); continue; } p.vy += (kap === 9 ? 90 : 420) * dt; p.a += p.vx * dt; p.b += p.vy * dt; brocken(x, p.a, p.b, p.s); }
    if (taube) {
      taube.a += taube.v * dt; const b = taube.b + Math.sin(u * 3) * 7, f = Math.sin(u * 13); taube.y = b;
      schein(x, taube.a, b, 38, '#ffe066', .7);
      x.save(); x.translate(taube.a, b); x.scale(Math.sign(taube.v) * 1.25, 1.25);
      x.fillStyle = '#8f9bb3'; x.beginPath(); x.ellipse(0, 0, 12, 6.5, -.12, 0, TAU); x.fill(); P(x, [-9, -2], [-21, -4], [-20, 4], [-8, 3]);
      x.fillStyle = '#5f7a8f'; O(x, 11, -6, 5); x.fillStyle = '#ff9d3c'; P(x, [15, -7], [20, -5], [15, -4]); x.fillStyle = '#fff'; O(x, 12.5, -7, 1.5);
      x.fillStyle = '#cfd6e4'; P(x, [-5, -2], [6, -2], [-3, -f * 15 - 2]);
      x.fillStyle = '#ffc629'; x.beginPath(); x.arc(11, -9, 5, Math.PI, 0); x.fill();
      x.fillStyle = '#fff'; R(x, -4, 6, 9, 6, 1); x.restore();
      if (taube.a < -40 || taube.a > W + 40) taube = null;
    }
    for (let i = zahlen.length; i--;) { const p = zahlen[i]; p.t -= dt * .95; if (p.t <= 0) { zahlen.splice(i, 1); continue; } x.globalAlpha = Math.min(1, p.t * 2.2); x.font = `${p.gross ? 22 : 17}px "Lilita One",sans-serif`; x.textAlign = 'center'; x.lineWidth = 4; x.lineJoin = 'round'; x.strokeStyle = '#17151c'; const y = p.b - (1 - p.t) * 40; x.strokeText(p.text, p.a, y); x.fillStyle = '#ffd84a'; x.fillText(p.text, p.a, y); x.globalAlpha = 1; x.textAlign = 'start'; }
    if (z.doppelt) { x.strokeStyle = `rgba(255,216,74,${.6 + .3 * Math.sin(u * 6)})`; x.lineWidth = 6; x.strokeRect(0, 0, W, H); }
    if (z.kaputt) { x.fillStyle = 'rgba(200,30,30,.16)'; x.fillRect(0, 0, W, H); }
  }
  window.SZENE = { orte: () => raeume.map((_, i) => { const [a, b] = strecken()[i & 1]; return [i & 1 ? a + 4 : b - 4, kante(i >> 1) + 7]; }), breite: () => W, groesse, stellen, bild, splitter, zahl, kumpel, K,
    ruck() { stoss = .16; },
    taubeLos() { const re = Math.random() < .5; taube = { a: re ? W + 30 : -30, b: 26 + Math.random() * gy * .25, v: re ? -52 : 52 }; },
    taubeTreffer(a, b) { if (taube && Math.hypot(a - taube.a, b - (taube.y ?? taube.b)) < 46) { splitter(a, b, 12); taube = null; return true; } return false; },
    taubeDa: () => !!taube, get taubePos() { return taube && [taube.a, taube.y ?? taube.b]; } };
})();

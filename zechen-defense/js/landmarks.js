// ================= Bochumer Wahrzeichen nach Fotos (v3.1) =================
// Koordinaten: Breite ca. -48..48, Boden bei y≈26, Höhe bis ca. -110.
const LMR = (() => {
  const P = (c, pts, f, s, lw = 1) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
  const R = (c, x, y, w, h, f, s, lw = 1) => { c.fillStyle = f; c.fillRect(x, y, w, h); if (s) { c.strokeStyle = s; c.lineWidth = lw; c.strokeRect(x, y, w, h); } };
  const grid = (c, x, y, w, h, cols, rows, fw, fh, col) => { const dx = w / cols, dy = h / rows; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) R(c, x + i * dx + (dx - fw) / 2, y + j * dy + (dy - fh) / 2, fw, fh, col); };
  const txt = (c, s, x, y, size, col, glow, font = '900 ') => { c.save(); c.font = font + size + 'px "Lilita One", Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; if (glow) { c.shadowColor = glow; c.shadowBlur = size * .9; } c.fillStyle = col; c.fillText(s, x, y); c.restore(); };
  // Zylinder (für runde Bauten): Körper + Bänder entlang der Rundung
  const cylPath = (c, cx, rx, ry, y1, y2) => { c.beginPath(); c.moveTo(cx - rx, y1); c.lineTo(cx - rx, y2); c.ellipse(cx, y2, rx, ry, 0, Math.PI, 0, true); c.lineTo(cx + rx, y1); c.ellipse(cx, y1, rx, ry, 0, 0, Math.PI, true); c.closePath(); };
  const band = (c, cx, rx, ry, y1, y2, f) => { c.beginPath(); c.moveTo(cx - rx, y1); c.ellipse(cx, y1, rx, ry, 0, Math.PI, 0, true); c.lineTo(cx + rx, y2); c.ellipse(cx, y2, rx, ry, 0, 0, Math.PI, false); c.closePath(); c.fillStyle = f; c.fill(); };
  const mull = (c, cx, rx, ry, y1, y2, n, col, lw = .6) => { for (let i = 1; i < n; i++) { const a = Math.PI * i / n, x = cx - Math.cos(a) * rx, o = Math.sin(a) * ry; line(c, [[x, y1 + o], [x, y2 + o]], col, lw); } };
  const shadeX = (c, x0, x1, cols) => lg(c, x0, 0, x1, 0, cols);
  const tree = (c, x, y, r, col = '#4f9a3a') => { line(c, [[x, y], [x, y - r]], '#6b4a2a', 1.6); circ(c, x, y - r * 1.4, r, rg(c, x - r * .3, y - r * 1.7, 1, r * 1.2, [shade(col, .25), col, shade(col, -.25)]), OUT, .7); };

  const D = {};

  // ---------- Neues Gymnasium Bochum: zwei abgerundete Ringe, Bänder aus Glas und Lamellen rot→lila→blau, ETFE-Kissendach ----------
  D.school = c => {
    const ring = (cx, rx, ry, top, bot, roof) => {
      ell(c, cx + 3, bot + 3, rx + 4, ry + 2, 'rgba(0,0,0,.25)');
      cylPath(c, cx, rx, ry, top, bot); c.fillStyle = '#2b3442'; c.fill();
      c.save(); cylPath(c, cx, rx, ry, top, bot); c.clip();
      const h = bot - top, fl = 4, fh = h / fl;
      for (let f = 0; f < fl; f++) {
        const y = top + f * fh;
        if (f < fl - 1) {
          band(c, cx, rx, ry, y, y + fh * .42, shadeX(c, cx - rx, cx + rx, ['#c22f43', '#d0405a', '#9a3f86', '#5a54b8', '#3c78d6']));
          for (let k = 0; k < 40; k++) { const a = Math.PI * k / 40, x = cx - Math.cos(a) * rx, o = Math.sin(a) * ry; line(c, [[x, y + o], [x, y + fh * .42 + o]], 'rgba(255,255,255,.18)', .4); }
          band(c, cx, rx, ry, y + fh * .42, y + fh, lg(c, 0, y, 0, y + fh, ['#bcd8ea', '#6f93b0']));
          mull(c, cx, rx, ry, y + fh * .42, y + fh, 18, 'rgba(30,40,55,.55)', .5);
        } else {
          band(c, cx, rx, ry, y, y + fh, lg(c, 0, y, 0, y + fh, ['#2e3a4a', '#4f6276']));
          mull(c, cx, rx, ry, y, y + fh, 22, 'rgba(200,220,235,.6)', .6);
        }
      }
      R(c, cx - rx, top, rx * 2, h, lg(c, cx - rx, 0, cx + rx, 0, ['rgba(0,0,0,.28)', 'rgba(255,255,255,.08)', 'rgba(0,0,0,0)', 'rgba(0,0,0,.35)']));
      c.restore();
      cylPath(c, cx, rx, ry, top, bot); c.strokeStyle = OUT; c.lineWidth = 1; c.stroke();
      ell(c, cx, top, rx + 1.2, ry + .8, '#e9ecef', OUT, 1);
      if (roof === 'dome') {
        c.save(); c.beginPath(); c.ellipse(cx, top, rx - 2, ry - 1.2, 0, 0, TAU); c.clip();
        ell(c, cx, top, rx - 2, ry - 1.2, '#cfd7de');
        c.restore();
        c.beginPath(); c.moveTo(cx - rx + 4, top); c.bezierCurveTo(cx - rx * .7, top - ry * 2.2, cx + rx * .7, top - ry * 2.2, cx + rx - 4, top);
        c.ellipse(cx, top, rx - 4, ry - 2, 0, 0, Math.PI, false); c.closePath();
        c.fillStyle = rg(c, cx - rx * .3, top - ry * 1.4, 2, rx, ['#ffffff', '#e8f1f7', '#b9ccd9']); c.fill(); c.strokeStyle = OUT; c.lineWidth = .9; c.stroke();
        for (let k = 1; k < 7; k++) { const x = cx - rx + 4 + k * (rx * 2 - 8) / 7; c.beginPath(); c.moveTo(x, top + Math.sin(Math.PI * k / 7) * (ry - 2)); c.quadraticCurveTo(x + (cx - x) * .25, top - ry * 1.6, cx + (x - cx) * .1, top - ry * 1.62); c.strokeStyle = 'rgba(120,140,155,.6)'; c.lineWidth = .5; c.stroke(); }
        for (let k = 1; k < 4; k++) { ell(c, cx, top - ry * .4 * k, (rx - 4) * (1 - k * .2), (ry - 2) * (1 - k * .2) * .6, null, 'rgba(120,140,155,.5)', .5); }
      } else {
        ell(c, cx, top, rx - 7, ry - 3.6, '#5f8a4a', OUT, .7);
        ell(c, cx, top + .6, rx - 9, ry - 4.8, lg(c, 0, top - ry, 0, top + ry, ['#7fb85e', '#4c7a3a']));
        circ(c, cx + 3, top - .5, 2.2, '#2f6a2a');
      }
    };
    ring(17, 26, 9, -16, 20, 'court');
    ring(-14, 32, 11, -20, 22, 'dome');
    R(c, -24, 13, 16, 9, '#1f2733'); txt(c, 'NGB', 26, 16, 5, '#fff');
  };

  // ---------- Hauptbahnhof Bochum (1957): langer Rasterbau mit Goldband, geschwungenes Vordach ----------
  D.station = c => {
    ell(c, 2, 27, 52, 7, 'rgba(0,0,0,.22)');
    R(c, -50, 22, 100, 6, '#b9a58c');
    // Hauptbau
    R(c, -49, -40, 98, 52, lg(c, 0, -40, 0, 12, ['#cdb79a', '#a98f70']), OUT, 1);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 16; i++) { const x = -47 + i * 6.05, y = -36 + j * 9.5; R(c, x, y, 4.6, 7, '#7d3a2c'); R(c, x + .7, y + .7, 3.2, 5.6, j % 2 ? '#3b4f63' : '#45596e'); }
    R(c, -50, -44, 100, 5, lg(c, 0, -44, 0, -39, ['#ffd34d', '#c79a12']), OUT, .8);
    R(c, -50, -46, 100, 2, '#e8e2d6');
    // Schriftzug
    R(c, -20, -54, 40, 8, 'rgba(0,0,0,0)');
    txt(c, 'HAUPTBAHNHOF', 2, -50.5, 6.4, '#2d3e66');
    // Glashalle
    R(c, -36, -6, 72, 30, lg(c, 0, -6, 0, 24, ['#ffe9a8', '#d7c38a', '#6a7d8c']));
    for (let i = -34; i <= 34; i += 5) line(c, [[i, -6], [i, 24]], 'rgba(60,55,40,.55)', .6);
    line(c, [[-36, 8], [36, 8]], 'rgba(60,55,40,.5)', .7);
    // Vordach: flacher Bogen, Unterseite leuchtet gelb
    c.beginPath(); c.moveTo(-54, 0); c.quadraticCurveTo(0, -30, 54, 0); c.lineTo(52, 3); c.quadraticCurveTo(0, -22, -52, 3); c.closePath();
    c.fillStyle = lg(c, 0, -20, 0, 3, ['#fff2b8', '#ffc93a', '#e09a12']); c.fill(); c.strokeStyle = OUT; c.lineWidth = 1; c.stroke();
    c.beginPath(); c.moveTo(-54, 0); c.quadraticCurveTo(0, -30, 54, 0); c.strokeStyle = '#6b6f7a'; c.lineWidth = 2.2; c.stroke();
    for (const x of [-30, -10, 10, 30]) line(c, [[x, -13 + Math.abs(x) * .17], [x * .9, 24]], '#5b5f66', 1.4);
    // Vorplatz
    for (const x of [-44, -40, 40, 44]) { line(c, [[x, 26], [x, 12]], '#4a4f58', 1); }
    for (const [x, col] of [[-22, '#e0452c'], [-16, '#3f6fd6'], [14, '#3fc24a'], [20, '#ffc21a']]) { circ(c, x, 21, 1.6, '#ffd9b0'); R(c, x - 1.4, 22.5, 2.8, 3.5, col); }
  };

  // ---------- Bermuda3eck: runder Glasturm mit Stahlgitter, rote Leuchtbuchstaben, Biergarten ----------
  D.bar = c => {
    // Handelshof links
    R(c, -50, -30, 30, 56, lg(c, 0, -30, 0, 26, ['#e6dfd2', '#b8ad9a']), OUT, 1);
    grid(c, -48, -26, 26, 44, 4, 6, 3.4, 4.2, '#4b5a6a');
    txt(c, 'BOCHUM', -35, -34.5, 6, '#7dff8a', '#3cff6a');
    // Turm
    const cx = 14, rx = 23, ry = 7, top = -46, bot = 22;
    ell(c, cx + 3, bot + 3, rx + 5, ry + 2, 'rgba(0,0,0,.25)');
    cylPath(c, cx, rx, ry, top, bot); c.fillStyle = lg(c, cx - rx, 0, cx + rx, 0, ['#1d2a3a', '#4f7088', '#2a3d52', '#121a26']); c.fill();
    c.save(); cylPath(c, cx, rx, ry, top, bot); c.clip();
    for (let y = top + 6; y < bot; y += 7) { c.beginPath(); c.ellipse(cx, y, rx, ry, 0, 0, Math.PI); c.strokeStyle = 'rgba(190,200,210,.75)'; c.lineWidth = 1.1; c.stroke(); }
    mull(c, cx, rx, ry, top, bot, 14, 'rgba(190,200,210,.75)', 1);
    for (let k = 0; k < 10; k++) { const a = Math.PI * (k + .5) / 10, x = cx - Math.cos(a) * rx; R(c, x - 1.4, top + 30 + (k % 3) * 9, 2.8, 4, 'rgba(255,214,120,.8)'); }
    c.restore();
    cylPath(c, cx, rx, ry, top, bot); c.strokeStyle = OUT; c.lineWidth = 1; c.stroke();
    ell(c, cx, top, rx, ry, '#3a4656', OUT, .8);
    // Leuchtbuchstaben auf dem Dach, der Rundung folgend
    const s = 'BERMUDA3ECK';
    c.save(); c.font = '900 6px "Lilita One", Arial, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'bottom'; c.shadowColor = '#ff2a2a'; c.shadowBlur = 6;
    for (let i = 0; i < s.length; i++) { const a = Math.PI * (.1 + .8 * i / (s.length - 1)), x = cx - Math.cos(a) * (rx + 1), y = top + Math.sin(a) * ry - 1; c.save(); c.translate(x, y); c.scale(.5 + .5 * Math.sin(a), 1); c.fillStyle = '#ff3b30'; c.fillText(s[i], 0, 0); c.restore(); line(c, [[x, y], [x, y + 3]], '#555', .5); }
    c.restore();
    // Biergarten
    for (let i = 0; i < 9; i++) circ(c, -46 + i * 11, -38 + Math.sin(i * 1.3) * 2, 1.3, ['#ffe14d', '#ff5a8a', '#6fe0ff'][i % 3]);
    for (const x of [-38, -14, 40]) { P(c, [[x - 11, 10], [x, 2], [x + 11, 10]], '#e0332e', OUT, .8); line(c, [[x, 10], [x, 22]], '#555', 1.2); R(c, x - 7, 20, 14, 2.4, '#8a5a30'); }
  };

  // ---------- Rathaus Bochum mit Glocke des Bochumer Vereins ----------
  D.townhall = c => {
    ell(c, 0, 27, 52, 7, 'rgba(0,0,0,.22)');
    R(c, -48, -30, 74, 56, lg(c, 0, -30, 0, 26, ['#ddd3bf', '#b3a68b']), OUT, 1);
    P(c, [[-50, -30], [-42, -46], [20, -46], [28, -30]], lg(c, 0, -46, 0, -30, ['#5c636e', '#363b44']), OUT, 1);
    for (let i = -38; i <= 14; i += 9) { R(c, i, -43, 4, 5, '#cfc6b2', OUT, .5); R(c, i + .8, -42, 2.4, 3, '#38404b'); }
    grid(c, -46, -28, 70, 30, 12, 4, 3.2, 4.6, '#3e4a58');
    for (let i = 0; i < 4; i++) { const x = -38 + i * 12; c.beginPath(); c.moveTo(x, 26); c.lineTo(x, 12); c.arc(x + 4.5, 12, 4.5, Math.PI, 0); c.lineTo(x + 9, 26); c.closePath(); c.fillStyle = '#2b2f36'; c.fill(); }
    R(c, -48, 2, 74, 1.4, 'rgba(120,105,80,.6)');
    txt(c, 'RATHAUS', -13, 5.8, 4, '#4a3a2a');
    // Glocke im Stahlrahmen
    const gx = 38;
    for (const s of [-1, 1]) { line(c, [[gx + s * 12, 26], [gx + s * 12, -12]], '#4f6a72', 2.6); line(c, [[gx + s * 12, -6], [gx + s * 5, -12]], '#4f6a72', 1.4); }
    R(c, gx - 15, -15, 30, 3.5, '#5a7680', OUT, .6);
    c.beginPath(); c.moveTo(gx - 9, 18); c.quadraticCurveTo(gx - 9, -9, gx, -10); c.quadraticCurveTo(gx + 9, -9, gx + 9, 18); c.quadraticCurveTo(gx + 11, 21, gx + 11, 21); c.lineTo(gx - 11, 21); c.closePath();
    c.fillStyle = lg(c, gx - 11, 0, gx + 11, 0, ['#5d6b5e', '#a3b2a0', '#6c7b6c', '#495648']); c.fill(); c.strokeStyle = OUT; c.lineWidth = .8; c.stroke();
    for (const y of [0, 4, 8]) line(c, [[gx - 6, y], [gx + 6, y]], 'rgba(255,255,255,.35)', .5);
    R(c, gx - 16, 24, 32, 2.5, '#9a9fa8');
  };

  // ---------- Deutsches Bergbau-Museum: türkises Doppelbock-Fördergerüst über Backsteinbau ----------
  D.foerder = c => {
    ell(c, 0, 27, 52, 7, 'rgba(0,0,0,.22)');
    R(c, -50, -2, 100, 28, lg(c, 0, -2, 0, 26, ['#c4553e', '#8e3523']), OUT, 1);
    c.fillStyle = 'rgba(70,20,10,.25)'; for (let y = 1; y < 26; y += 3) c.fillRect(-50, y, 100, .6);
    R(c, -16, 4, 32, 22, '#3b2a24'); for (let i = -14; i <= 12; i += 5.4) R(c, i, 6, 3.4, 18, '#ffcf6a');
    R(c, -18, 1, 36, 3, '#d9cfc0');
    const t = '#3cb5aa', td = '#1d7a72';
    const L = (a, b, w) => { line(c, [a, b], td, w + 1.6); line(c, [a, b], t, w); };
    // Hauptstreben (breites Trapez)
    L([-34, -2], [-10, -96], 3); L([34, -2], [10, -96], 3);
    L([-22, -2], [-6, -96], 2.2); L([22, -2], [6, -96], 2.2);
    // Mittelturm
    L([-5, -2], [-5, -96], 1.8); L([5, -2], [5, -96], 1.8);
    for (let y = -10; y > -92; y -= 10) { const w = 34 - (-y) * .25; L([-w * .72, y], [w * .72, y], 1); L([-5, y], [5, y - 10], .7); }
    // Schild
    R(c, -10, -56, 20, 6, '#1d7a72', OUT, .6); txt(c, 'GLÜCK AUF!', 0, -53, 3.6, '#e8fffb');
    // Seilscheibenbühne mit zwei Scheiben
    R(c, -16, -102, 32, 7, lg(c, 0, -102, 0, -95, ['#5fd6ca', '#1d7a72']), OUT, .9);
    for (const wx of [-8, 8]) { circ(c, wx, -108, 7, null, '#2a8f86', 2.4); circ(c, wx, -108, 7, null, '#7ff0e4', 1); for (let k = 0; k < 4; k++) line(c, [[wx, -108], [wx + Math.cos(k * TAU / 8) * 7, -108 + Math.sin(k * TAU / 8) * 7]], '#7ff0e4', .7); }
    R(c, -3, -122, 6, 8, '#2a8f86', OUT, .6); line(c, [[0, -122], [0, -127]], '#ff3b3b', 1.2);
  };

  // ---------- Schauspielhaus Bochum: Backsteinbau mit hoher Glasfront und Säulen ----------
  D.theater = c => {
    ell(c, 0, 27, 52, 7, 'rgba(0,0,0,.22)');
    R(c, -50, -14, 22, 40, lg(c, 0, -14, 0, 26, ['#b5543c', '#7f3322']), OUT, 1);
    R(c, 28, -14, 22, 40, lg(c, 0, -14, 0, 26, ['#b5543c', '#7f3322']), OUT, 1);
    grid(c, -48, -10, 18, 30, 3, 4, 2.4, 3.6, '#3a2a2a'); grid(c, 30, -10, 18, 30, 3, 4, 2.4, 3.6, '#3a2a2a');
    R(c, -30, -50, 60, 76, lg(c, 0, -50, 0, 26, ['#c0583f', '#8a3826']), OUT, 1.1);
    c.fillStyle = 'rgba(70,20,10,.2)'; for (let y = -47; y < 26; y += 3) c.fillRect(-30, y, 60, .5);
    R(c, -24, -34, 48, 60, lg(c, 0, -34, 0, 26, ['#ffe6a8', '#ffc85a', '#d78a2a']));
    for (let i = 0; i < 8; i++) R(c, -24 + i * 6.6, -34, 2, 60, '#f4f1ea', 'rgba(0,0,0,.2)', .4);
    R(c, -26, -36, 52, 3, '#e9e2d4', OUT, .6);
    txt(c, 'SCHAUSPIELHAUS', 0, -55, 5.4, '#ffffff', 'rgba(255,255,255,.6)');
    txt(c, 'BOCHUM', 0, -48.5, 4.2, '#ffffff');
    for (let i = -18; i <= 18; i += 9) { circ(c, i, 23, 1.4, '#ffd9b0'); }
  };

  // ---------- Musikforum Ruhr: neugotische Marienkirche zwischen hellen Neubauten ----------
  D.concert = c => {
    ell(c, 0, 27, 54, 7, 'rgba(0,0,0,.22)');
    const lb = lg(c, 0, -18, 0, 26, ['#ece6da', '#c9c0ad']);
    R(c, -52, -16, 34, 42, lb, OUT, 1); R(c, 22, -10, 30, 36, lb, OUT, 1);
    c.fillStyle = 'rgba(120,110,95,.25)'; for (let y = -14; y < 26; y += 2) { c.fillRect(-52, y, 34, .35); c.fillRect(22, y + 6 > 26 ? 26 : y + 6, 30, .35); }
    R(c, -52, 14, 34, 6, '#2f3b46'); R(c, 22, 14, 30, 6, '#2f3b46');
    txt(c, 'MUSIKFORUM RUHR', -35, -10, 3.4, '#6f6656');
    // Kirche
    R(c, -16, -18, 34, 44, lg(c, 0, -18, 0, 26, ['#b4513a', '#7c3322']), OUT, 1);
    P(c, [[-18, -18], [1, -42], [20, -18]], lg(c, 0, -42, 0, -18, ['#c25a40', '#8e3a28']), OUT, 1);
    c.beginPath(); c.moveTo(-6, 20); c.lineTo(-6, -4); c.quadraticCurveTo(1, -18, 8, -4); c.lineTo(8, 20); c.closePath(); c.fillStyle = '#3b4656'; c.fill(); c.strokeStyle = '#e6d6c0'; c.lineWidth = .8; c.stroke();
    line(c, [[1, -10], [1, 20]], '#e6d6c0', .6); line(c, [[-6, 4], [8, 4]], '#e6d6c0', .6);
    for (const x of [-13, 13]) { c.beginPath(); c.moveTo(x - 2, 12); c.lineTo(x - 2, 0); c.quadraticCurveTo(x, -5, x + 2, 0); c.lineTo(x + 2, 12); c.closePath(); c.fillStyle = '#3b4656'; c.fill(); }
    // Turm mit schlanker Spitze
    R(c, -24, -44, 12, 70, lg(c, -24, 0, -12, 0, ['#c25a40', '#8a3826']), OUT, 1);
    for (const y of [-38, -26, -14]) { c.beginPath(); c.moveTo(-20, y + 8); c.lineTo(-20, y + 2); c.quadraticCurveTo(-18, y - 1, -16, y + 2); c.lineTo(-16, y + 8); c.closePath(); c.fillStyle = '#3b3030'; c.fill(); }
    P(c, [[-25, -44], [-18, -100], [-11, -44]], lg(c, -25, 0, -11, 0, ['#4a5058', '#262a30']), OUT, 1);
    for (const s of [-1, 1]) P(c, [[-18 + s * 7, -44], [-18 + s * 7, -52], [-18 + s * 5, -44]], '#3a3f46');
    line(c, [[-18, -100], [-18, -106]], '#c9a84a', 1); line(c, [[-20, -104], [-16, -104]], '#c9a84a', 1);
  };

  // ---------- Christuskirche: schwarzer Sandsteinturm mit Spitzhelm, moderner Backsteinbau ----------
  D.christus = c => {
    ell(c, 0, 27, 50, 7, 'rgba(0,0,0,.22)');
    R(c, -48, -6, 40, 32, lg(c, 0, -6, 0, 26, ['#b9553d', '#84351f']), OUT, 1);
    c.fillStyle = 'rgba(255,255,255,.12)'; for (let x = -46; x < -8; x += 3.2) c.fillRect(x, -4, .8, 28);
    R(c, 10, 0, 36, 26, lg(c, 0, 0, 0, 26, ['#d9d4c8', '#aaa395']), OUT, 1);
    const st = lg(c, -10, 0, 10, 0, ['#4a4540', '#6e655c', '#3a3530']);
    R(c, -10, -60, 20, 86, st, OUT, 1.1);
    for (const s of [-1, 1]) { P(c, [[s * 10, 26], [s * 13, 26], [s * 13, -30], [s * 10, -40]], '#3a3530', OUT, .7); }
    c.beginPath(); c.moveTo(-5, 26); c.lineTo(-5, 10); c.quadraticCurveTo(0, 0, 5, 10); c.lineTo(5, 26); c.closePath(); c.fillStyle = '#1f1c1a'; c.fill();
    circ(c, 0, -6, 5, '#2a2622', '#8a8075', .8); for (let k = 0; k < 6; k++) line(c, [[0, -6], [Math.cos(k * TAU / 6) * 5, -6 + Math.sin(k * TAU / 6) * 5]], '#8a8075', .5);
    for (const y of [-32, -50]) { for (const x of [-5, 1]) { c.beginPath(); c.moveTo(x, y + 12); c.lineTo(x, y + 3); c.quadraticCurveTo(x + 2, y, x + 4, y + 3); c.lineTo(x + 4, y + 12); c.closePath(); c.fillStyle = '#1f1c1a'; c.fill(); } }
    for (const x of [-10, -5, 0, 5, 10]) P(c, [[x - 2.5, -60], [x, -68], [x + 2.5, -60]], '#4a4540', OUT, .5);
    P(c, [[-9, -62], [0, -122], [9, -62]], lg(c, -9, 0, 9, 0, ['#3a3530', '#5a524a', '#2a2622']), OUT, 1);
    for (let y = -70; y > -116; y -= 7) { const w = 9 * (-122 - y) / -60; circ(c, -w, y, .9, '#5a524a'); circ(c, w, y, .9, '#5a524a'); }
    line(c, [[0, -122], [0, -128]], '#8a8075', 1); line(c, [[-2, -126], [2, -126]], '#8a8075', 1);
  };

  // ---------- Zeiss Planetarium: flache silberne Rippenkuppel auf Rasenhügel ----------
  D.dome = c => {
    c.beginPath(); c.moveTo(-54, 26); c.quadraticCurveTo(0, -10, 54, 26); c.closePath(); c.fillStyle = lg(c, 0, 0, 0, 26, ['#7cc95a', '#4f9a3a']); c.fill();
    R(c, -36, -4, 72, 10, lg(c, 0, -4, 0, 6, ['#ffe3a0', '#c9a868']), OUT, .8);
    for (let i = -34; i <= 34; i += 4) line(c, [[i, -4], [i, 6]], 'rgba(60,50,30,.4)', .5);
    R(c, -20, -2, 40, 6, '#f6f7f9', OUT, .5); txt(c, 'PLANETARIUM', 0, 1.1, 4.2, '#2c4ea8');
    c.beginPath(); c.moveTo(-40, -4); c.bezierCurveTo(-38, -34, 38, -34, 40, -4); c.closePath();
    c.fillStyle = rg(c, -12, -30, 2, 46, ['#ffffff', '#d5d9de', '#9aa1aa', '#6f7680']); c.fill(); c.strokeStyle = OUT; c.lineWidth = 1; c.stroke();
    c.save(); c.beginPath(); c.moveTo(-40, -4); c.bezierCurveTo(-38, -34, 38, -34, 40, -4); c.closePath(); c.clip();
    for (let k = -9; k <= 9; k++) { const x = k * 4.4; c.beginPath(); c.moveTo(x * .9, -4); c.quadraticCurveTo(x * .75, -24, x * .1, -27); c.strokeStyle = 'rgba(90,95,105,.55)'; c.lineWidth = .6; c.stroke(); }
    for (const y of [-10, -17, -23]) { c.beginPath(); c.ellipse(0, y + 6, 40 * (1 - (-y - 4) / 30), 6, 0, Math.PI, 0); c.strokeStyle = 'rgba(90,95,105,.35)'; c.lineWidth = .5; c.stroke(); }
    c.restore();
    ell(c, 0, -4.5, 40, 2, '#5d6470');
  };

  // ---------- Ruhr-Universität: brutalistische Scheibenhochhäuser mit weißen Bändern ----------
  D.uni = c => {
    ell(c, 0, 27, 54, 7, 'rgba(0,0,0,.22)');
    const slab = (x, y, w, h, d, fl) => {
      P(c, [[x + w, y], [x + w + d, y - d * .55], [x + w + d, y + h - d * .55], [x + w, y + h]], lg(c, x + w, 0, x + w + d, 0, ['#9aa0a8', '#6c727a']), OUT, .9);
      P(c, [[x, y], [x + d, y - d * .55], [x + w + d, y - d * .55], [x + w, y]], '#c9cdd2', OUT, .9);
      R(c, x, y, w, h, '#2e3946', OUT, 1);
      const fh = (h - 6) / fl;
      for (let f = 0; f < fl; f++) { const yy = y + f * fh; R(c, x, yy, w, fh * .42, lg(c, 0, yy, 0, yy + fh * .42, ['#f2f3f4', '#c7cbd0'])); for (let i = x + 2; i < x + w; i += 3.2) R(c, i, yy + fh * .42, .5, fh * .58, 'rgba(160,175,190,.5)'); }
      for (let i = x + 3; i < x + w; i += 7) R(c, i, y + h - 6, 1.6, 6, '#b7bbc0');
      R(c, x + w * .35, y - 6, 7, 8, '#8f959d', OUT, .7);
    };
    slab(-48, -60, 40, 74, 10, 11);
    slab(-6, -46, 44, 62, 9, 9);
    R(c, -52, 16, 106, 4, '#b7b2a6', OUT, .7);
    R(c, -52, 20, 106, 6, '#8e897e');
    tree(c, -50, 24, 5); tree(c, 44, 24, 6, '#e07a2a');
  };

  // ---------- Audimax: Rundbau mit gefaltetem Muscheldach und V-Stützen ----------
  D.audimax = c => {
    ell(c, 0, 27, 54, 7, 'rgba(0,0,0,.22)');
    R(c, -50, 16, 100, 10, '#bdb8ac', OUT, .8);
    for (let i = -48; i < 50; i += 6) line(c, [[i, 16], [i, 22]], '#8e897e', .8);
    R(c, -40, -12, 80, 28, lg(c, 0, -12, 0, 16, ['#5a6a78', '#2e3a46']), OUT, .9);
    for (let i = -38; i <= 38; i += 4) line(c, [[i, -12], [i, 16]], 'rgba(170,190,205,.5)', .5);
    txt(c, 'AUDIMAX', 0, 6, 4, '#e9ecef');
    const n = 6, w = 92 / n;
    for (let i = 0; i < n; i++) {
      const x0 = -46 + i * w, x1 = x0 + w, xm = (x0 + x1) / 2;
      // gefaltete Schale: Spitzen oben, Bogen dazwischen
      c.beginPath(); c.moveTo(x0, -40); c.quadraticCurveTo(xm, -22, x1, -40); c.lineTo(x1 - 1, -26); c.lineTo(xm, -12); c.lineTo(x0 + 1, -26); c.closePath();
      c.fillStyle = lg(c, x0, 0, x1, 0, ['#f2f0ea', '#cfcbc1', '#e4e1d9']); c.fill(); c.strokeStyle = OUT; c.lineWidth = .9; c.stroke();
      line(c, [[x0 + 1, -26], [xm, -12]], 'rgba(0,0,0,.2)', .6);
      // V-Stütze
      line(c, [[xm, -12], [xm - 3, 16]], '#cfcbc1', 2.2); line(c, [[xm, -12], [xm + 3, 16]], '#cfcbc1', 2.2);
    }
    for (let i = 0; i <= n; i++) circ(c, -46 + i * w, -40, .9, '#bbb6aa');
  };

  // ---------- Ruhrstadion: Tribüne mit weißen Kragträgern, Flutlichtmasten ----------
  D.stadium = c => {
    ell(c, 0, 27, 56, 7, 'rgba(0,0,0,.22)');
    const mast = x => { line(c, [[x, 26], [x, -86]], '#c9ced6', 2.2); line(c, [[x, 26], [x, -86]], '#8a9099', .8); R(c, x - 6, -96, 12, 10, '#e9edf2', OUT, .8); grid(c, x - 5.5, -95, 11, 8, 4, 3, 1.8, 1.6, '#fff9c8'); };
    mast(-46); mast(46);
    R(c, -50, -10, 100, 36, lg(c, 0, -10, 0, 26, ['#e3e6ea', '#aeb4bc']), OUT, 1);
    for (let y = -6; y < 24; y += 5) line(c, [[-50, y], [50, y]], 'rgba(90,100,115,.35)', .7);
    // Kragträger (V-förmige Streben)
    for (let i = 0; i < 6; i++) {
      const x = -42 + i * 16.8;
      P(c, [[x - 6, -10], [x, -40], [x + 6, -10], [x + 3, -10], [x, -28], [x - 3, -10]], '#f4f5f7', OUT, .8);
      line(c, [[x, -40], [x + 12, -32]], '#f4f5f7', 2.4);
    }
    P(c, [[-52, -36], [52, -36], [56, -30], [-48, -30]], lg(c, 0, -36, 0, -30, ['#ffffff', '#c3c8cf']), OUT, .9);
    R(c, -24, -4, 48, 8, '#1f4fa8', OUT, .8); txt(c, 'RUHRSTADION', 0, 0.2, 5, '#ffffff');
    R(c, -12, 10, 24, 16, '#2b3440');
    for (const x of [-30, -20, 20, 30]) { circ(c, x, 22, 1.5, '#ffd9b0'); R(c, x - 1.5, 23.5, 3, 3, '#1f4fa8'); }
  };

  // ---------- Jahrhunderthalle: Stahl-Glas-Halle mit schrägem Dach und Wasserturm ----------
  D.hall = c => {
    ell(c, 0, 27, 56, 7, 'rgba(0,0,0,.22)');
    // Wasserturm links
    const wx = -38;
    for (const s of [-1, 1]) line(c, [[wx + s * 8, 26], [wx + s * 5, -50]], '#2e3238', 1.8);
    for (let y = 18; y > -46; y -= 12) line(c, [[wx - 7.5 + (26 - y) * .04, y], [wx + 7.5 - (26 - y) * .04, y - 10]], '#2e3238', .7);
    cylPath(c, wx, 11, 3.5, -72, -50); c.fillStyle = lg(c, wx - 11, 0, wx + 11, 0, ['#c43b2c', '#ff6a4d', '#8a2618']); c.fill(); c.strokeStyle = OUT; c.lineWidth = .8; c.stroke();
    for (let y = -69; y < -50; y += 4) { c.beginPath(); c.ellipse(wx, y, 11, 3.5, 0, 0, Math.PI); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = .5; c.stroke(); }
    c.beginPath(); c.ellipse(wx, -72, 11, 3.5, 0, Math.PI, 0); c.lineTo(wx, -80); c.closePath(); c.fillStyle = '#3a3e45'; c.fill();
    // Halle
    R(c, -24, -8, 76, 34, lg(c, 0, -8, 0, 26, ['#8a5a44', '#5a3626']), OUT, 1);
    R(c, -24, -8, 76, 22, lg(c, 0, -8, 0, 14, ['#ffcf7a', '#e08a3a', '#5a4a6a']));
    for (let i = -22; i < 52; i += 5) line(c, [[i, -8], [i, 14]], '#2a2a30', .9);
    line(c, [[-24, 3], [52, 3]], '#2a2a30', .8);
    P(c, [[-28, -8], [-10, -46], [56, -20], [56, -8]], lg(c, 0, -46, 0, -8, ['#4a4f58', '#2a2d33']), OUT, 1);
    for (let i = 1; i < 8; i++) { const t = i / 8; line(c, [[-28 + t * 18, -8 - t * 38], [56, -8 - t * 12]], 'rgba(150,160,175,.3)', .5); }
    line(c, [[-10, -46], [56, -20]], '#9aa0aa', 1);
  };

  // ---------- Exzenterhaus: Bunker-Sockel, darauf versetzt gedrehte Glas-Segmente ----------
  D.exzenter = c => {
    ell(c, 0, 27, 30, 6, 'rgba(0,0,0,.22)');
    cylPath(c, 0, 15, 4, -14, 24); c.fillStyle = lg(c, -15, 0, 15, 0, ['#9a968e', '#d6d2c8', '#8a867e']); c.fill(); c.strokeStyle = OUT; c.lineWidth = 1; c.stroke();
    for (const y of [-4, 8]) { c.beginPath(); c.ellipse(0, y, 15, 4, 0, 0, Math.PI); c.strokeStyle = 'rgba(0,0,0,.15)'; c.lineWidth = .6; c.stroke(); }
    const seg = (dx, y1, y2) => {
      cylPath(c, dx, 15, 4, y1, y2); c.fillStyle = lg(c, dx - 15, 0, dx + 15, 0, ['#4f6f8a', '#b9d4e6', '#7a9ab4', '#3a5068']); c.fill(); c.strokeStyle = OUT; c.lineWidth = .9; c.stroke();
      for (let y = y1 + 3; y < y2; y += 3.2) { c.beginPath(); c.ellipse(dx, y, 15.6, 4.2, 0, 0, Math.PI); c.strokeStyle = 'rgba(235,240,245,.85)'; c.lineWidth = .8; c.stroke(); }
      ell(c, dx, y1, 15, 4, '#c9ced4', OUT, .7);
    };
    seg(-4, -46, -14); seg(5, -78, -46); seg(-2, -108, -78);
    line(c, [[-2, -108], [-2, -116]], '#8a9099', .8);
  };

  // ---------- Starlight-Express-Halle: Backsteinhallen, Glaspyramide mit Stern ----------
  D.rollerhall = c => {
    ell(c, 0, 27, 56, 7, 'rgba(0,0,0,.22)');
    for (const s of [-1, 1]) { R(c, s > 0 ? 14 : -54, -6, 40, 32, lg(c, 0, -6, 0, 26, ['#c4553e', '#8e3523']), OUT, 1); P(c, [[s > 0 ? 12 : -56, -6], [s > 0 ? 20 : -48, -16], [s > 0 ? 48 : -20, -16], [s > 0 ? 56 : -12, -6]], lg(c, 0, -16, 0, -6, ['#b9c3cc', '#7d8893']), OUT, .9); grid(c, s > 0 ? 16 : -52, 4, 36, 14, 6, 2, 3.4, 4, '#2f3b46'); }
    P(c, [[-16, 26], [-16, -20], [0, -44], [16, -20], [16, 26]], lg(c, -16, 0, 16, 0, ['#3d6a64', '#8ac0b8', '#2f5650']), OUT, 1);
    for (let i = -12; i <= 12; i += 6) line(c, [[i, 26], [i, -20 - (16 - Math.abs(i)) * 1.5 + 0]], 'rgba(220,235,235,.6)', .6);
    for (const y of [-8, 6]) line(c, [[-16, y], [16, y]], 'rgba(220,235,235,.6)', .6);
    R(c, -7, 12, 14, 14, '#2a3238');
    // Stern-Leuchtschild
    c.save(); c.translate(0, -52); c.shadowColor = '#7ab8ff'; c.shadowBlur = 8; c.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 4.5 : 11, a = -Math.PI / 2 + k * Math.PI / 5; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); c.fillStyle = '#ffffff'; c.fill(); c.strokeStyle = '#2f6fd6'; c.lineWidth = 1.4; c.stroke(); c.restore();
  };

  // ---------- Bismarckturm im Stadtpark: runder Sandsteinturm mit Lisenen und Krone ----------
  D.stonetower = c => {
    ell(c, 0, 27, 40, 7, 'rgba(0,0,0,.22)');
    R(c, -30, 18, 60, 8, '#a8a090', OUT, .8); R(c, -22, 12, 44, 7, '#bdb5a3', OUT, .8);
    for (let i = -20; i < 20; i += 4) line(c, [[i, 12], [i, 19]], 'rgba(0,0,0,.15)', .5);
    const st = lg(c, -14, 0, 14, 0, ['#8f8676', '#d4cab4', '#9a907e', '#6f675a']);
    P(c, [[-15, 12], [-11, -70], [11, -70], [15, 12]], st, OUT, 1.1);
    c.fillStyle = 'rgba(60,50,40,.2)'; for (let y = 10; y > -70; y -= 3) { const w = 15 - (12 - y) * .049; c.fillRect(-w, y, w * 2, .5); }
    for (const x of [-7, 0, 7]) { line(c, [[x * 1.05, 12], [x * .75, -70]], 'rgba(255,255,255,.25)', 1.6); }
    for (const x of [-4, 4]) R(c, x * .9 - 1.4, -50, 2.8, 26, '#3a332c');
    c.beginPath(); c.moveTo(-4, 12); c.lineTo(-4, 2); c.arc(0, 2, 4, Math.PI, 0); c.lineTo(4, 12); c.closePath(); c.fillStyle = '#2a241f'; c.fill();
    R(c, -14, -76, 28, 6, '#b9af9a', OUT, .8);
    for (let i = -13; i <= 11; i += 3) R(c, i, -80, 1.6, 4, '#a39a86');
    cylPath(c, 0, 7, 2, -90, -80); c.fillStyle = lg(c, -7, 0, 7, 0, ['#9a907e', '#d4cab4', '#8f8676']); c.fill(); c.strokeStyle = OUT; c.lineWidth = .8; c.stroke();
    ell(c, 0, -90, 7.5, 2.2, '#8a8070', OUT, .6);
    tree(c, -34, 22, 8); tree(c, 36, 22, 9, '#3f8a34');
  };

  // ---------- Haus Kemnade: Wasserburg aus Bruchstein, Rundturm mit Kegeldach ----------
  D.castle = c => {
    ell(c, 0, 18, 56, 14, lg(c, 0, 4, 0, 32, ['#7fc7d8', '#2f7f96']), OUT, .8);
    const stone = lg(c, 0, -30, 0, 16, ['#8a7a66', '#5c4e40']);
    R(c, -34, -22, 50, 36, stone, OUT, 1);
    c.fillStyle = 'rgba(30,20,10,.25)'; for (let y = -20; y < 14; y += 4) for (let x = -34 + (y / 4 % 2) * 3; x < 16; x += 6) c.fillRect(x, y, 4.5, .5);
    P(c, [[-37, -22], [-28, -40], [10, -40], [19, -22]], lg(c, 0, -40, 0, -22, ['#4a5058', '#2a2e34']), OUT, 1);
    grid(c, -32, -18, 44, 26, 6, 3, 3, 4.5, '#2a2a30');
    // Rundturm rechts
    cylPath(c, 26, 10, 3, -26, 14); c.fillStyle = lg(c, 16, 0, 36, 0, ['#6e5f4e', '#9a8a74', '#5a4c3e']); c.fill(); c.strokeStyle = OUT; c.lineWidth = 1; c.stroke();
    P(c, [[15, -26], [26, -56], [37, -26]], lg(c, 15, 0, 37, 0, ['#3a3f46', '#5a616b', '#2a2e34']), OUT, 1);
    for (const y of [-16, -2]) R(c, 24.5, y, 3, 5, '#2a2a30');
    // eckiger Turm links mit Pyramidendach
    R(c, -46, -34, 16, 48, stone, OUT, 1);
    P(c, [[-48, -34], [-38, -56], [-28, -34]], lg(c, 0, -56, 0, -34, ['#4a5058', '#2a2e34']), OUT, 1);
    R(c, -40, -26, 3, 5, '#2a2a30');
    ell(c, 0, 20, 50, 4, 'rgba(255,255,255,.18)');
  };

  // ---------- Kunstmuseum (Villa Marckhoff): Neorenaissance-Villa aus gelbem Sandstein ----------
  D.museum = c => {
    ell(c, 0, 27, 52, 7, 'rgba(0,0,0,.22)');
    R(c, 26, -8, 26, 34, lg(c, 0, -8, 0, 26, ['#4a4e56', '#2a2d33']), OUT, 1); grid(c, 27, -6, 24, 30, 1, 6, 22, 2.2, 'rgba(160,175,190,.35)');
    const sand = lg(c, 0, -30, 0, 26, ['#e8cf96', '#c4a466']);
    R(c, -44, -22, 70, 48, sand, OUT, 1);
    P(c, [[-46, -22], [-38, -32], [18, -32], [28, -22]], lg(c, 0, -32, 0, -22, ['#5c636e', '#3a3f47']), OUT, 1);
    R(c, -46, -24, 74, 3, '#d9bf86', OUT, .6); R(c, -46, 0, 74, 2, '#d9bf86');
    P(c, [[-15, -24], [-9, -32], [-3, -24]], '#e8cf96', OUT, .7);
    for (let i = 0; i < 7; i++) { const x = -40 + i * 9.4; R(c, x, -18, 4, 13, '#3a4a5a', '#b8975a', .6); R(c, x, 5, 4, 14, '#3a4a5a', '#b8975a', .6); line(c, [[x - 1, -19], [x + 5, -19]], '#b8975a', 1); line(c, [[x + 6.5, -22], [x + 6.5, 26]], 'rgba(150,120,70,.4)', 1); }
    R(c, -12, 12, 6, 14, '#3a2a1a');
    for (const [x, y] of [[-30, 25], [-24, 24]]) circ(c, x, y, 2.5, '#5a5a5a', OUT, .5);
  };

  // ---------- Rotunde: ehemaliger Bahnhof Bochum-Süd mit runder Kuppelhalle ----------
  D.rotunda = c => {
    ell(c, 0, 27, 52, 7, 'rgba(0,0,0,.22)');
    R(c, -48, -6, 96, 32, lg(c, 0, -6, 0, 26, ['#b8553d', '#7e3322']), OUT, 1);
    c.fillStyle = 'rgba(60,20,10,.22)'; for (let y = -3; y < 26; y += 3) c.fillRect(-48, y, 96, .5);
    for (let i = 0; i < 5; i++) R(c, -40 + i * 7, 8, 4, 18, '#2a2a30');
    cylPath(c, 0, 24, 6, -26, -6); c.fillStyle = lg(c, -24, 0, 24, 0, ['#8a3a28', '#c4553e', '#7a3020']); c.fill(); c.strokeStyle = OUT; c.lineWidth = 1; c.stroke();
    band(c, 0, 24, 6, -22, -14, lg(c, 0, -22, 0, -14, ['#cfe4f2', '#6f93b0']));
    mull(c, 0, 24, 6, -22, -14, 16, '#3a3f46', .6);
    ell(c, 0, -26, 25, 6.4, '#d9d6cf', OUT, .9); ell(c, 0, -27.5, 18, 4, '#bdb9b0');
    R(c, 6, -2, 26, 7, '#f2efe8', OUT, .5); txt(c, 'ROTUNDE', 19, 1.6, 4.4, '#3a2a1a');
    circ(c, 34, 1.5, 3.4, '#f2efe8', OUT, .5);
  };

  // ---------- Malakowturm (Zeche Hannover u. a.): massiver Backsteinturm mit Zinnenkranz ----------
  D.malakow = c => {
    ell(c, 0, 27, 52, 7, 'rgba(0,0,0,.22)');
    const br = lg(c, 0, -60, 0, 26, ['#b9553d', '#7e3322']);
    R(c, 6, -8, 44, 34, br, OUT, 1); P(c, [[4, -8], [28, -24], [52, -8]], lg(c, 0, -24, 0, -8, ['#7a3a2a', '#5a2618']), OUT, 1);
    for (let i = 0; i < 4; i++) { const x = 12 + i * 9.5; c.beginPath(); c.moveTo(x, 18); c.lineTo(x, 4); c.arc(x + 2.5, 4, 2.5, Math.PI, 0); c.lineTo(x + 5, 18); c.closePath(); c.fillStyle = '#2a2a30'; c.fill(); }
    R(c, -40, -58, 48, 84, br, OUT, 1.1);
    c.fillStyle = 'rgba(60,20,10,.2)'; for (let y = -56; y < 26; y += 3) c.fillRect(-40, y, 48, .5);
    for (const x of [-40, 4]) R(c, x, -58, 4, 84, 'rgba(0,0,0,.12)');
    for (const y of [-44, -26, -8]) for (const x of [-30, -19, -8]) { c.beginPath(); c.moveTo(x, y + 9); c.lineTo(x, y + 2); c.arc(x + 2.5, y + 2, 2.5, Math.PI, 0); c.lineTo(x + 5, y + 9); c.closePath(); c.fillStyle = '#2a3440'; c.fill(); }
    R(c, -42, -64, 52, 6, '#a84a34', OUT, .8);
    for (let i = -42; i < 10; i += 3.5) { c.beginPath(); c.arc(i + 1.75, -58, 1.6, 0, Math.PI); c.fillStyle = '#7e3322'; c.fill(); }
    for (let i = -42; i < 10; i += 6.4) R(c, i, -70, 3.8, 6, '#b9553d', OUT, .5);
    c.beginPath(); c.beginPath(); c.moveTo(-20, 26); c.lineTo(-20, 14); c.arc(-16, 14, 4, Math.PI, 0); c.lineTo(-12, 26); c.closePath(); c.fillStyle = '#2a241f'; c.fill();
  };

  // ---------- Bochumer Glocke (Bochumer Verein, Weltausstellung 1867) im Stahlgerüst ----------
  D.bell = c => {
    ell(c, 0, 27, 40, 7, 'rgba(0,0,0,.22)');
    R(c, -34, 22, 68, 5, '#a9aeb6', OUT, .7);
    for (const s of [-1, 1]) { line(c, [[s * 26, 24], [s * 26, -40]], '#3f5560', 4.4); line(c, [[s * 26, 24], [s * 26, -40]], '#5e7c88', 2.6); line(c, [[s * 26, -26], [s * 14, -40]], '#5e7c88', 2.2); }
    R(c, -32, -46, 64, 7, lg(c, 0, -46, 0, -39, ['#6f8e9a', '#3f5560']), OUT, .9);
    line(c, [[0, -39], [0, -33]], '#3f5560', 3);
    c.beginPath(); c.moveTo(-18, 14); c.bezierCurveTo(-16, -8, -15, -33, 0, -33); c.bezierCurveTo(15, -33, 16, -8, 18, 14); c.quadraticCurveTo(24, 19, 24, 22); c.lineTo(-24, 22); c.quadraticCurveTo(-24, 19, -18, 14); c.closePath();
    c.fillStyle = lg(c, -22, 0, 22, 0, ['#4f5d50', '#9aab98', '#76866f', '#3f4c40']); c.fill(); c.strokeStyle = OUT; c.lineWidth = 1; c.stroke();
    for (const y of [-14, -9, -4, 1]) line(c, [[-10, y], [10, y]], 'rgba(255,255,255,.35)', .6);
    line(c, [[-19, 17], [19, 17]], 'rgba(0,0,0,.25)', 1);
  };

  return (c, t) => { const f = D[t]; if (!f) return false; f(c); return true; };
})();

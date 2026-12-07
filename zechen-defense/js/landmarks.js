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


  // ======================= v3.2: weitere Orte & Stadtteile =======================
  const brick = (c, y0, y1) => lg(c, 0, y0, 0, y1, ['#b9553d', '#7e3322']);
  const sandst = (c, y0, y1) => lg(c, 0, y0, 0, y1, ['#cdbf9e', '#9a8c6c']);
  const greyst = (c, y0, y1) => lg(c, 0, y0, 0, y1, ['#a7a49c', '#6f6c66']);
  const copper = (c, x0, x1) => lg(c, x0, 0, x1, 0, ['#4aa58a', '#8fd6bd', '#2f7a64']);
  const arch = (c, x, y, w, h, f = '#2a2a30') => { c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + w / 2); c.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0); c.lineTo(x + w, y + h); c.closePath(); c.fillStyle = f; c.fill(); };
  const gwin = (c, x, y, w, h, f = '#3b4656') => { c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + w * .6); c.quadraticCurveTo(x + w / 2, y - w * .4, x + w, y + w * .6); c.lineTo(x + w, y + h); c.closePath(); c.fillStyle = f; c.fill(); };
  const gnd = (c, w = 52) => ell(c, 0, 27, w, 7, 'rgba(0,0,0,.22)');
  // Kirche: Langhaus + Turm mit Helm (Variante über Optionen)
  const church = (c, o) => {
    gnd(c);
    const W = o.wall, tx = o.tx ?? -22, tw = o.tw ?? 16, th = o.th ?? 70, sh = o.sh ?? 50;
    // Langhaus
    R(c, -36, -18, 76, 44, W(c, -18, 26), OUT, 1);
    P(c, [[-38, -18], [-30, -34], [40, -34], [42, -18]], o.roof || lg(c, 0, -34, 0, -18, ['#5c636e', '#363b44']), OUT, 1);
    for (let i = 0; i < 5; i++) (o.round ? arch : gwin)(c, -24 + i * 12, -10, 6, 20);
    if (o.rose) { circ(c, 34, -6, 5, '#3b4656', '#e6d6c0', .8); for (let k = 0; k < 8; k++) line(c, [[34, -6], [34 + Math.cos(k * TAU / 8) * 5, -6 + Math.sin(k * TAU / 8) * 5]], '#e6d6c0', .4); }
    // Turm
    R(c, tx - tw / 2, 26 - th, tw, th, W(c, 26 - th, 26), OUT, 1.1);
    (o.round ? arch : gwin)(c, tx - 3, 26 - th + 10, 6, 12, '#2a2a30');
    arch(c, tx - 4, 12, 8, 14, '#2a241f');
    if (o.clock) { circ(c, tx, 26 - th + 30, 3.6, '#f2efe8', OUT, .6); line(c, [[tx, 26 - th + 30], [tx, 26 - th + 27.6]], OUT, .6); line(c, [[tx, 26 - th + 30], [tx + 2, 26 - th + 30]], OUT, .6); }
    const top = 26 - th;
    if (o.helm === 'onion') {
      R(c, tx - tw / 2 - 1, top - 3, tw + 2, 3, '#5a5f66');
      c.beginPath(); c.moveTo(tx - tw / 2 + 1, top - 3); c.bezierCurveTo(tx - tw / 2 - 3, top - 14, tx - 2, top - 16, tx - 1.5, top - 22); c.lineTo(tx + 1.5, top - 22); c.bezierCurveTo(tx + 2, top - 16, tx + tw / 2 + 3, top - 14, tx + tw / 2 - 1, top - 3); c.closePath(); c.fillStyle = lg(c, tx - tw / 2, 0, tx + tw / 2, 0, ['#3a3f46', '#6a717b', '#2a2e34']); c.fill(); c.strokeStyle = OUT; c.lineWidth = .9; c.stroke();
      R(c, tx - 2, top - 28, 4, 6, '#4a5058', OUT, .6); c.beginPath(); c.arc(tx, top - 30, 2.5, Math.PI, 0); c.fillStyle = '#4a5058'; c.fill(); line(c, [[tx, top - 32], [tx, top - 37]], '#c9a84a', .9);
    } else if (o.helm === 'flat') {
      R(c, tx - tw / 2 - 1.5, top - 3, tw + 3, 3, '#5a3a2e', OUT, .6);
      for (let i = 0; i < 3; i++) R(c, tx - tw / 2 + 2 + i * (tw - 4) / 3, top + 4, (tw - 4) / 3 - 1.4, 9, 'rgba(30,20,15,.7)');
      line(c, [[tx, top - 3], [tx, top - 13]], '#3a3a3a', 1); line(c, [[tx - 3, top - 10], [tx + 3, top - 10]], '#3a3a3a', 1);
    } else {
      if (o.turrets) for (const s of [-1, 1]) P(c, [[tx + s * tw / 2 - 2, top], [tx + s * tw / 2, top - 10], [tx + s * tw / 2 + 2, top]], o.spireCol ? o.spireCol(c, tx - 10, tx + 10) : copper(c, tx - 10, tx + 10), OUT, .6);
      P(c, [[tx - tw / 2, top], [tx, top - sh], [tx + tw / 2, top]], o.spireCol ? o.spireCol(c, tx - tw / 2, tx + tw / 2) : copper(c, tx - tw / 2, tx + tw / 2), OUT, 1);
      line(c, [[tx, top - sh], [tx, top - sh - 6]], '#c9a84a', 1); line(c, [[tx - 2, top - sh - 4], [tx + 2, top - sh - 4]], '#c9a84a', 1);
    }
  };

  // Liebfrauenkirche Altenbochum: Backstein-Neugotik, schlanker grüner Kupferhelm mit Ecktürmchen
  D.lf_alten = c => church(c, { wall: brick, tx: -24, tw: 16, th: 66, sh: 54, turrets: true, clock: true });
  // Liebfrauenkirche Linden: Backstein, gedrungener Turm mit grünem Helm, großes Maßwerkfenster
  D.lf_linden = c => { church(c, { wall: brick, tx: 26, tw: 18, th: 58, sh: 36, rose: false, turrets: true }); gwin(c, -6, -14, 14, 30, '#3b4656'); };
  // St. Franziskus Riemke: Backstein-Basilika mit sehr hoher, spitzer Turmnadel
  D.franziskus = c => church(c, { wall: brick, tx: -20, tw: 14, th: 60, sh: 70, spireCol: (c, a, b) => lg(c, a, 0, b, 0, ['#5a8f80', '#a5d3c3', '#3c6f60']) });
  // Propsteikirche St. Peter und Paul: grauer Sandsteinturm, schlanker grüner Helm
  D.propstei = c => church(c, { wall: greyst, tx: -20, tw: 18, th: 70, sh: 46, clock: true });
  // Propsteikirche St. Gertrud Wattenscheid: Sandstein, Turm mit grünem Helm, Rosette
  D.gertrud = c => church(c, { wall: sandst, tx: -22, tw: 18, th: 62, sh: 44, rose: true, turrets: true, roof: lg(c, 0, -34, 0, -18, ['#4a7a6c', '#2f5a4c']) });
  // St. Vinzentius Harpen: romanische Bruchsteinkirche, rote Dächer, Turm mit Spitzhelm
  D.vinzentius = c => church(c, { wall: (c, a, b) => lg(c, 0, a, 0, b, ['#b9a888', '#857655']), tx: -22, tw: 18, th: 56, sh: 30, round: true, roof: lg(c, 0, -34, 0, -18, ['#c4553e', '#8e3523']), spireCol: (c, a, b) => lg(c, a, 0, b, 0, ['#3a3f46', '#6a717b', '#2a2e34']) });
  // Kirche Westenfeld: verputzter Turm mit barocker Zwiebelhaube
  D.westenfeld = c => church(c, { wall: (c, a, b) => lg(c, 0, a, 0, b, ['#efe8da', '#c9bfa8']), tx: 0, tw: 18, th: 60, helm: 'onion', round: true, roof: lg(c, 0, -34, 0, -18, ['#5c636e', '#363b44']) });
  // Günnigfeld: große graue Steinkirche mit hohem Spitzturm
  D.guennigfeld = c => church(c, { wall: greyst, tx: -22, tw: 16, th: 72, sh: 56, spireCol: (c, a, b) => lg(c, a, 0, b, 0, ['#4a5058', '#7a828c', '#2a2e34']) });
  // Bergen: Backsteinkirche, romanischer Turm mit Rundbögen
  D.bergen = c => church(c, { wall: brick, tx: 24, tw: 18, th: 58, sh: 26, round: true, roof: lg(c, 0, -34, 0, -18, ['#c4553e', '#8e3523']), spireCol: (c, a, b) => lg(c, a, 0, b, 0, ['#c4553e', '#8e3523']) });
  // Hiltrop: Dorfkern mit Bruchsteinkirche und Fachwerkhaus
  D.hiltrop = c => { church(c, { wall: (c, a, b) => lg(c, 0, a, 0, b, ['#a99a80', '#766a55']), tx: 22, tw: 16, th: 56, sh: 34, round: true, spireCol: (c, a, b) => lg(c, a, 0, b, 0, ['#3a3f46', '#6a717b']) }); fwHouse(c, -34, 26, 30, 26); };

  // Autobahnkirche RUHR (Epiphaniaskirche, Hamme): hoher kantiger Backsteinturm, Kreuz
  D.autobahnkirche = c => {
    gnd(c);
    R(c, -46, 0, 96, 6, '#8a8f96'); for (let i = -44; i < 50; i += 8) R(c, i, 2.5, 4, 1, '#f2f2f2'); // A40
    R(c, -36, -8, 50, 34, brick(c, -8, 26), OUT, 1);
    P(c, [[-38, -8], [-34, -14], [12, -14], [16, -8]], '#5a3a2e', OUT, .8);
    for (let i = 0; i < 4; i++) R(c, -30 + i * 11, -2, 3, 18, '#2a2a30');
    R(c, 14, -86, 22, 112, brick(c, -86, 26), OUT, 1.1);
    c.fillStyle = 'rgba(60,20,10,.2)'; for (let y = -84; y < 26; y += 3) c.fillRect(14, y, 22, .5);
    for (const x of [17, 23, 29]) R(c, x, -80, 3.5, 16, 'rgba(25,15,10,.8)');
    R(c, 12, -90, 26, 4, '#6e3020', OUT, .7);
    line(c, [[25, -90], [25, -104]], '#2a2a2a', 1.6); line(c, [[20, -99], [30, -99]], '#2a2a2a', 1.6);
    R(c, 18, -40, 14, 7, '#f6f7f9', OUT, .5); txt(c, 'RUHR', 25, -36.5, 4.2, '#1f4fa8');
  };

  // Fernmeldeturm Grumme: schlanker weißer Betonschaft, zwei Körbe, rot-weiße Antenne
  D.tvtower = c => {
    ell(c, 0, 27, 30, 6, 'rgba(0,0,0,.22)');
    R(c, -20, 14, 40, 12, lg(c, 0, 14, 0, 26, ['#c9c3b4', '#9a9482']), OUT, .8); grid(c, -18, 16, 36, 8, 6, 1, 3.6, 4, '#3a4656');
    P(c, [[-5, 14], [-3.5, -70], [3.5, -70], [5, 14]], lg(c, -5, 0, 5, 0, ['#c9cdd2', '#ffffff', '#aab0b7']), OUT, 1);
    const korb = (y, r, h) => { cylPath(c, 0, r, 2.4, y, y + h); c.fillStyle = lg(c, -r, 0, r, 0, ['#c4c9cf', '#ffffff', '#9aa1aa']); c.fill(); c.strokeStyle = OUT; c.lineWidth = .8; c.stroke(); ell(c, 0, y, r, 2.4, '#e9ecef', OUT, .6); band(c, 0, r, 2.4, y + h * .35, y + h * .7, 'rgba(60,80,100,.55)'); };
    korb(-52, 9, 6); korb(-64, 12, 7);
    R(c, -2.5, -96, 5, 26, '#e9ecef', OUT, .7);
    for (let i = 0; i < 4; i++) R(c, -1.5, -118 + i * 6, 3, 6, i % 2 ? '#ffffff' : '#e0332e', OUT, .4);
    line(c, [[0, -118], [0, -124]], '#e0332e', 1);
  };

  // Ehrenfeld: Gründerzeit-Altbauzeile mit bunten Fassaden
  D.altbau = c => {
    gnd(c, 54);
    const cols = ['#e9c46a', '#f4a261', '#9fc5e8', '#e76f51', '#b8d8a8'];
    for (let i = 0; i < 5; i++) {
      const x = -50 + i * 20, h = 58 + (i % 2) * 8;
      R(c, x, 26 - h, 20, h, lg(c, 0, 26 - h, 0, 26, [shade(cols[i], .15), shade(cols[i], -.15)]), OUT, .9);
      P(c, [[x - 1, 26 - h], [x + 10, 26 - h - 10], [x + 21, 26 - h]], '#5c3a30', OUT, .7);
      for (let j = 0; j < 4; j++) for (let k = 0; k < 2; k++) { R(c, x + 4 + k * 8, 26 - h + 8 + j * 12, 4, 7, '#3a4656', '#fff', .5); }
      R(c, x, 26 - h + 4, 20, 1.6, 'rgba(255,255,255,.6)');
      if (i % 2) R(c, x + 3, 26 - h + 30, 14, 2, '#5a5a5a');
      arch(c, x + 7, 14, 6, 12, '#3a2a1a');
    }
  };

  // Halde Lothringen (Gerthe): grüner Haldenrücken, drei Gitterzylinder, gelbe Rohrskulptur
  D.halde_lothringen = c => {
    c.beginPath(); c.moveTo(-56, 26); c.quadraticCurveTo(-20, -24, 10, -22); c.quadraticCurveTo(36, -20, 56, 26); c.closePath(); c.fillStyle = lg(c, 0, -24, 0, 26, ['#8cc46a', '#5a8f3e']); c.fill(); c.strokeStyle = OUT; c.lineWidth = .8; c.stroke();
    const cage = (x, y, h, r) => { for (let k = 0; k < 7; k++) { const a = Math.PI * k / 6, xx = x - Math.cos(a) * r; line(c, [[xx, y], [xx, y - h]], '#2e3238', .7); } for (let yy = y; yy >= y - h; yy -= 4) { c.beginPath(); c.ellipse(x, yy, r, r * .3, 0, 0, TAU); c.strokeStyle = '#2e3238'; c.lineWidth = .6; c.stroke(); } };
    cage(-22, -6, 52, 5); cage(4, -14, 40, 4); cage(26, -6, 30, 3.5);
    c.beginPath(); c.moveTo(-50, 24); c.lineTo(-40, 6); c.lineTo(-30, 6); c.lineTo(-18, -12); c.strokeStyle = '#f2c214'; c.lineWidth = 3.4; c.stroke(); c.strokeStyle = '#b08a00'; c.lineWidth = .8; c.stroke();
    for (const x of [-46, -38, -26]) line(c, [[x, 24], [x, x < -40 ? 14 : 6]], '#f2c214', 1.6);
  };

  // Hofstede: Trinitatiskirche (1961) – freistehender schlanker Glockenturm
  D.hofstede = c => {
    gnd(c);
    R(c, -40, -6, 52, 32, lg(c, 0, -6, 0, 26, ['#d9d4c8', '#aaa395']), OUT, 1);
    P(c, [[-42, -6], [-14, -24], [14, -6]], lg(c, 0, -24, 0, -6, ['#4a5058', '#2a2e34']), OUT, 1);
    for (let i = 0; i < 6; i++) R(c, -36 + i * 8, 2, 3, 18, lg(c, 0, 2, 0, 20, ['#e05a7a', '#4a6ad6', '#f2c214']));
    R(c, 22, -78, 12, 104, lg(c, 22, 0, 34, 0, ['#b9b4a6', '#e6e1d4', '#9a9584']), OUT, 1);
    R(c, 23.5, -74, 9, 14, '#2a2a30'); for (let y = -72; y < -60; y += 3) line(c, [[23.5, y], [32.5, y]], '#9a9584', .6);
    line(c, [[28, -78], [28, -92]], '#3a3a3a', 1.4); line(c, [[24, -87], [32, -87]], '#3a3a3a', 1.4);
  };

  // Fachwerkhaus (Kotten Bodde, Eppendorf; Helfs Hof)
  function fwHouse(c, x0, yb, w, h, red) {
    const x1 = x0 + w, yt = yb - h;
    R(c, x0, yt, w, h, '#f6f1e4', OUT, 1);
    const beam = red ? '#9a2a1f' : '#2a201a';
    for (let i = 0; i <= 4; i++) line(c, [[x0 + i * w / 4, yt], [x0 + i * w / 4, yb]], beam, 1.4);
    line(c, [[x0, yt + h / 2], [x1, yt + h / 2]], beam, 1.4);
    for (let i = 0; i < 4; i++) line(c, [[x0 + i * w / 4, yt + h / 2], [x0 + (i + 1) * w / 4, yt]], beam, .9);
    P(c, [[x0 - 3, yt], [x0 + w / 2, yt - h * .9], [x1 + 3, yt]], lg(c, 0, yt - h, 0, yt, ['#c4553e', '#8e3523']), OUT, 1);
    for (let i = 0; i < 3; i++) R(c, x0 + 2 + i * w / 4 + w / 8, yt + h / 2 + 3, 3.4, 5, '#3a4656');
    arch(c, x0 + w / 2 - 3, yb - 11, 6, 11, '#5a3a1a');
  }
  D.kotten = c => { gnd(c); fwHouse(c, -44, 26, 62, 34); tree(c, 34, 24, 9); R(c, 22, 18, 10, 6, '#2a3a2a', OUT, .5); txt(c, 'KOTTEN', -13, -24, 4.6, '#fff', 'rgba(0,0,0,.5)'); };
  D.helfshof = c => { gnd(c); fwHouse(c, -50, 26, 70, 38, true); tree(c, 36, 24, 10, '#3f8a34'); };

  // Haus Leithe: weißes Rittergut mit Treppengiebel
  D.leithe = c => {
    gnd(c);
    R(c, -10, -6, 52, 32, lg(c, 0, -6, 0, 26, ['#f6f3ec', '#d8d2c4']), OUT, 1);
    P(c, [[-12, -6], [-4, -18], [42, -18], [44, -6]], lg(c, 0, -18, 0, -6, ['#c4553e', '#8e3523']), OUT, 1);
    R(c, -44, -14, 34, 40, lg(c, 0, -14, 0, 26, ['#ffffff', '#ddd7c8']), OUT, 1);
    const st = [[-44, -14], [-44, -20], [-40, -20], [-40, -28], [-36, -28], [-36, -36], [-31, -36], [-31, -42], [-23, -42], [-23, -36], [-18, -36], [-18, -28], [-14, -28], [-14, -20], [-10, -20], [-10, -14]];
    P(c, st, '#ffffff', OUT, 1);
    for (const [x, y] of [[-36, -6], [-24, -6], [-36, 8], [-24, 8], [-29, -30]]) R(c, x, y, 5, 7, '#3a4656', '#c9c2b0', .5);
    for (let i = 0; i < 4; i++) R(c, -4 + i * 11, 2, 5, 7, '#3a4656');
    arch(c, 26, 10, 12, 16, '#3a2a1a');
  };

  // Situation Kunst / Schlosspark Weitmar: Schlossruine aus Bruchstein mit modernem Kubus
  D.ruinkunst = c => {
    gnd(c, 56);
    const s = lg(c, 0, -40, 0, 26, ['#c9c0ac', '#8f8670']);
    P(c, [[-50, 26], [-50, -24], [-44, -24], [-44, -34], [-36, -30], [-30, -40], [-22, -32], [-14, -36], [-8, -20], [-4, 26]], s, OUT, 1);
    c.fillStyle = 'rgba(40,30,20,.25)'; for (let y = -30; y < 26; y += 4) for (let x = -50 + (y / 4 % 2) * 3; x < -6; x += 6) c.fillRect(x, y, 4.5, .5);
    for (const [x, y] of [[-44, -14], [-32, -16], [-20, -14], [-44, 4], [-32, 4], [-20, 4]]) R(c, x, y, 6, 9, '#2a2a30');
    R(c, 0, -24, 46, 50, lg(c, 0, -24, 0, 26, ['#c9e2ec', '#8fb6c7']), OUT, 1);
    grid(c, 2, -20, 42, 30, 4, 3, 7, 6, 'rgba(255,255,255,.55)');
    R(c, 14, 10, 12, 16, '#2a3238');
    R(c, -2, 18, 6, 8, '#6a4a2a'); // Skulptur
    P(c, [[44, 26], [50, 6], [54, 26]], '#7a3a20', OUT, .7);
  };

  // Gleisdreieck: Gleise, Signal, Stellwerk
  D.gleise = c => {
    gnd(c, 56);
    const rail = (pts) => { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.strokeStyle = '#6b5a4a'; c.lineWidth = 6; c.stroke(); c.strokeStyle = '#c9ced6'; c.lineWidth = 1; c.stroke(); };
    rail([[-56, 22], [56, 22]]); rail([[-50, 22], [0, -18], [50, 22]]);
    R(c, -16, -30, 32, 22, lg(c, 0, -30, 0, -8, ['#c4553e', '#8e3523']), OUT, 1); R(c, -14, -26, 28, 8, '#8fd3ff', OUT, .6); P(c, [[-18, -30], [0, -40], [18, -30]], '#3a3f46', OUT, .8);
    txt(c, 'Stw', 0, -13, 4, '#fff');
    line(c, [[40, 22], [40, -30]], '#3a3f46', 2); R(c, 36, -40, 8, 14, '#1f2733', OUT, .7); circ(c, 40, -36, 2.2, '#ff3b30'); circ(c, 40, -30, 2.2, '#3a4a3a');
  };

  // Werk Höntrop (Bochumer Verein): Backsteinhallen mit Sheddach und Schornsteinen
  D.werkhoentrop = c => {
    gnd(c, 56);
    R(c, -50, -10, 100, 36, brick(c, -10, 26), OUT, 1);
    for (let i = 0; i < 6; i++) { const x = -50 + i * 16.6; P(c, [[x, -10], [x + 12, -22], [x + 12, -10]], '#5a3a2e', OUT, .7); R(c, x + 10.5, -21, 1.4, 11, '#8fd3ff'); }
    for (let i = 0; i < 8; i++) arch(c, -46 + i * 12, 2, 7, 18, '#2a2a30');
    for (const [x, h] of [[-36, 60], [30, 72]]) { P(c, [[x - 4, -10], [x - 2.5, -10 - h], [x + 2.5, -10 - h], [x + 4, -10]], brick(c, -10 - h, -10), OUT, .9); R(c, x - 3, -10 - h, 6, 2, '#5a2618'); }
    txt(c, 'WERK HÖNTROP', 0, 22.5, 3.6, '#f2e6d0');
  };

  // Zechensiedlung: Doppelhäuser in Reihe mit Gärten
  D.siedlung = c => {
    gnd(c, 56);
    for (let i = 0; i < 4; i++) {
      const x = -50 + i * 26;
      R(c, x, -4, 22, 26, lg(c, 0, -4, 0, 22, ['#c4553e', '#8e3523']), OUT, .9);
      P(c, [[x - 2, -4], [x + 11, -18], [x + 24, -4]], '#3a3f46', OUT, .8);
      R(c, x + 3, 2, 5, 6, '#f2efe8', OUT, .4); R(c, x + 14, 2, 5, 6, '#f2efe8', OUT, .4); R(c, x + 8.5, 12, 5, 10, '#2a5a3a');
      R(c, x, 22, 22, 4, '#6fae4f'); for (let k = 0; k < 4; k++) circ(c, x + 3 + k * 5, 23, 1.3, ['#ff5a8a', '#ffe14d', '#ffffff', '#ff8a3a'][k]);
    }
    line(c, [[-52, 26], [52, 26]], '#8a6a4a', 1);
  };

  // Rosenberg: Rosengarten mit Pergola und Bänken
  D.rosen = c => {
    gnd(c, 54);
    R(c, -50, 16, 100, 10, '#6fae4f');
    for (let i = 0; i < 5; i++) { const x = -40 + i * 20; line(c, [[x, 22], [x, -14]], '#f2efe8', 2.2); }
    c.beginPath(); for (let i = 0; i < 4; i++) { c.moveTo(-40 + i * 20, -14); c.quadraticCurveTo(-30 + i * 20, -28, -20 + i * 20, -14); } c.strokeStyle = '#f2efe8'; c.lineWidth = 2.2; c.stroke();
    for (let i = 0; i < 40; i++) { const t = i / 39, x = -42 + t * 84, y = -14 - Math.abs(Math.sin(t * Math.PI * 4)) * 11 + (i % 3) * 2; circ(c, x, y, 2.2, i % 4 ? '#e0335a' : '#ff9ab2'); circ(c, x + 1, y + 2, 1.6, '#3f8a34'); }
    for (const x of [-30, 10]) { R(c, x, 14, 14, 2.4, '#8a5a30'); R(c, x, 10, 14, 1.6, '#8a5a30'); }
  };

  // Schrebergärten (Brenschede)
  D.schreber = c => {
    gnd(c, 56);
    for (let i = 0; i < 3; i++) {
      const x = -50 + i * 34;
      R(c, x, 4, 32, 22, '#7cb85a', '#5a8f3e', .7);
      for (let k = 0; k < 4; k++) line(c, [[x + 16 + k * 4, 8], [x + 16 + k * 4, 24]], '#5a3a1a', .6);
      for (let k = 0; k < 6; k++) circ(c, x + 17 + (k % 3) * 5, 10 + Math.floor(k / 3) * 8, 1.6, k % 2 ? '#e0332e' : '#ffd34d');
      R(c, x + 2, -10, 14, 14, ['#3fa3d6', '#e0a83a', '#d6453f'][i], OUT, .8); P(c, [[x, -10], [x + 9, -18], [x + 18, -10]], '#5a3a2e', OUT, .7); R(c, x + 6, -4, 5, 8, '#f2efe8');
      line(c, [[x + 12, -18], [x + 12, -32]], '#9a9a9a', .8); P(c, [[x + 12, -32], [x + 20, -29], [x + 12, -26]], ['#e0332e', '#1f4fa8', '#ffd34d'][i]);
    }
    for (let x = -50; x <= 52; x += 4) line(c, [[x, 26], [x, 20]], '#f2efe8', .8);
  };

  // Kornharpen: Halde mit Gipfelkreuz und Windrad
  D.halde = c => {
    c.beginPath(); c.moveTo(-56, 26); c.lineTo(-30, -16); c.lineTo(20, -22); c.lineTo(56, 26); c.closePath(); c.fillStyle = lg(c, 0, -22, 0, 26, ['#6f8a5a', '#3a4a30']); c.fill(); c.strokeStyle = OUT; c.lineWidth = .8; c.stroke();
    for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-46 + i * 10, 26 - i * 9); c.lineTo(46 - i * 6, 26 - i * 9); c.strokeStyle = 'rgba(30,30,20,.25)'; c.lineWidth = .8; c.stroke(); }
    line(c, [[-6, -20], [-6, -40]], '#5a3a1a', 1.6); line(c, [[-11, -34], [-1, -34]], '#5a3a1a', 1.6);
    line(c, [[30, -10], [30, -80]], '#e9ecef', 2); circ(c, 30, -80, 2, '#ccc');
    for (let k = 0; k < 3; k++) { const a = k * TAU / 3 + .3; line(c, [[30, -80], [30 + Math.cos(a) * 22, -80 + Math.sin(a) * 22]], '#f6f7f9', 1.8); }
  };

  // Mensa der RUB: lange zweigeschossige Glas-/Betonhalle, gefaltete Dachkante
  D.mensa = c => {
    gnd(c, 56);
    R(c, -54, 16, 108, 10, '#bdb8ac', OUT, .8);
    R(c, -50, -16, 100, 32, lg(c, 0, -16, 0, 16, ['#bcd8ea', '#5f7f98']), OUT, 1);
    for (let i = -48; i < 50; i += 5) line(c, [[i, -16], [i, 16]], 'rgba(40,50,60,.55)', .6);
    line(c, [[-50, 0], [50, 0]], '#e9e6de', 2);
    for (let i = 0; i < 8; i++) { const x0 = -52 + i * 13, x1 = x0 + 13; P(c, [[x0, -16], [x0 + 6.5, -26], [x1, -16]], lg(c, x0, 0, x1, 0, ['#f2f0ea', '#cfcbc1']), OUT, .8); }
    for (let i = -46; i < 50; i += 13) line(c, [[i, 0], [i - 3, 16]], '#e9e6de', 1.6);
    txt(c, 'MENSA', 0, 8, 4.6, '#ffffff');
  };

  // Sternwarte (Institut für Umwelt- und Zukunftsforschung): weiße Radarkuppel, Parabolantenne
  D.observatory = c => {
    gnd(c, 50);
    R(c, -40, 8, 60, 18, lg(c, 0, 8, 0, 26, ['#f2f2ee', '#c9c6bc']), OUT, 1); grid(c, -38, 12, 56, 10, 7, 1, 4, 5, '#3a4656');
    circ(c, -10, -22, 30, rg(c, -20, -36, 3, 34, ['#ffffff', '#ebe7dc', '#bdb7a6']), OUT, 1.1);
    for (let k = -2; k <= 2; k++) { c.beginPath(); c.ellipse(-10, -22, Math.abs(k) * 7 + .1, 30, 0, -Math.PI / 2, Math.PI / 2); c.strokeStyle = 'rgba(150,140,120,.35)'; c.lineWidth = .5; c.stroke(); }
    for (const y of [-38, -22, -6]) { c.beginPath(); c.ellipse(-10, y, Math.sqrt(Math.max(1, 900 - (y + 22) ** 2)), 4, 0, 0, Math.PI); c.strokeStyle = 'rgba(150,140,120,.35)'; c.lineWidth = .5; c.stroke(); }
    line(c, [[36, 26], [36, -6]], '#4a5058', 2.4); line(c, [[30, 26], [36, -2]], '#4a5058', 1.4); line(c, [[42, 26], [36, -2]], '#4a5058', 1.4);
    c.save(); c.translate(36, -12); c.rotate(-.6); ell(c, 0, 0, 14, 5, lg(c, 0, -5, 0, 5, ['#e9ecef', '#9aa1aa']), OUT, .9); line(c, [[0, 0], [0, -9]], '#4a5058', 1); c.restore();
  };

  // Ruhrpark: Mall mit weißen Membran-Segeln und Masten
  D.mall = c => {
    gnd(c, 56);
    R(c, -52, -6, 104, 32, lg(c, 0, -6, 0, 26, ['#e6e2da', '#b8b2a6']), OUT, 1);
    R(c, -40, 4, 80, 22, lg(c, 0, 4, 0, 26, ['#bcd8ea', '#5f7f98']));
    for (let i = -38; i < 40; i += 6) line(c, [[i, 4], [i, 26]], 'rgba(40,50,60,.5)', .6);
    R(c, -52, -10, 104, 4, '#d6453f', OUT, .7);
    for (const [x, h] of [[-30, 40], [10, 52], [40, 36]]) { line(c, [[x, -10], [x, -10 - h]], '#9aa1aa', 1.6); c.beginPath(); c.moveTo(x, -10 - h); c.quadraticCurveTo(x - 18, -18, x - 30, -10); c.lineTo(x + 26, -10); c.quadraticCurveTo(x + 12, -20, x, -10 - h); c.closePath(); c.fillStyle = lg(c, x - 30, 0, x + 26, 0, ['#e9ecef', '#ffffff', '#cfd4da']); c.fill(); c.strokeStyle = OUT; c.lineWidth = .8; c.stroke(); }
    txt(c, 'RUHR PARK', 0, -3.5, 5, '#ffffff', 'rgba(0,0,0,.4)');
  };

  // Lohrheidestadion: Leichtathletik-Stadion, blaue Sitze, überdachte Haupttribüne, Flutlicht
  D.lohrheide = c => {
    ell(c, 0, 14, 56, 18, lg(c, 0, -4, 0, 32, ['#8aa0b8', '#4a6080']), OUT, 1);
    ell(c, 0, 14, 48, 13, '#c4553e'); ell(c, 0, 14, 40, 9.5, lg(c, 0, 4, 0, 24, ['#5fbf4a', '#3f9a34']));
    for (let r = 42; r < 48; r += 2.2) { c.beginPath(); c.ellipse(0, 14, r, r * .27, 0, 0, TAU); c.strokeStyle = 'rgba(255,255,255,.55)'; c.lineWidth = .4; c.stroke(); }
    R(c, -12, 9, 24, 10, null, '#ffffff', .6); line(c, [[0, 5], [0, 23]], '#ffffff', .5);
    P(c, [[-40, -6], [40, -6], [44, 4], [-44, 4]], lg(c, 0, -6, 0, 4, ['#2f6fd6', '#1f4fa8']), OUT, .9);
    P(c, [[-46, -16], [46, -16], [42, -6], [-42, -6]], lg(c, 0, -16, 0, -6, ['#e9ecef', '#aab0b7']), OUT, .9);
    for (let i = -40; i <= 40; i += 10) line(c, [[i, -16], [i, -6]], '#7a8089', .8);
    for (const x of [-52, 52]) { line(c, [[x, 20], [x, -50]], '#c9ced6', 2); R(c, x - 6, -58, 12, 8, '#e9edf2', OUT, .7); grid(c, x - 5.5, -57, 11, 6, 4, 2, 1.8, 1.6, '#fff9c8'); }
  };

  // Kloster Stiepel: Wallfahrtskirche aus Bruchstein mit grünem Turmhelm, Klosterflügel
  D.monastery = c => {
    gnd(c, 56);
    const st = (c, a, b) => lg(c, 0, a, 0, b, ['#b3a68a', '#7c6f55']);
    R(c, 16, -10, 38, 36, lg(c, 0, -10, 0, 26, ['#f2eee4', '#cfc8b6']), OUT, 1); P(c, [[14, -10], [20, -20], [50, -20], [56, -10]], '#5c636e', OUT, .8); grid(c, 18, -6, 34, 28, 5, 3, 3, 5, '#3a4656');
    church(c, { wall: st, tx: -26, tw: 16, th: 62, sh: 30, round: false, roof: lg(c, 0, -34, 0, -18, ['#5c636e', '#363b44']) });
  };

  // Freilichtbühne Wattenscheid: Amphitheater mit Stufen, weiße Bühnenmuschel, Bäume
  D.stage = c => {
    tree(c, -50, 4, 9); tree(c, 50, 4, 10, '#3f8a34');
    for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(0, 30, 54 - i * 7, 26 - i * 3.6, 0, Math.PI, TAU); c.strokeStyle = i % 2 ? '#b9b4a6' : '#d6d1c2'; c.lineWidth = 5; c.stroke(); }
    ell(c, 0, 24, 20, 5, '#c9a86a', OUT, .7);
    c.beginPath(); c.moveTo(-18, 22); c.quadraticCurveTo(-16, -6, 0, -10); c.quadraticCurveTo(16, -6, 18, 22); c.closePath(); c.fillStyle = rg(c, 0, 10, 2, 22, ['#3a3a5a', '#ffffff']); c.fill(); c.strokeStyle = OUT; c.lineWidth = 1; c.stroke();
    for (const [x, col] of [[-8, '#ff3b8a'], [0, '#3bd6ff'], [8, '#ffe14d']]) circ(c, x, 4, 1.8, col);
  };

  // Zeche Neu-Iserlohn: überwucherte Backstein-Bogenruinen im Wald
  D.coke = c => {
    gnd(c, 56);
    tree(c, -48, 0, 10, '#3f7a2e'); tree(c, 48, 2, 11, '#3f7a2e');
    R(c, -44, -18, 88, 44, lg(c, 0, -18, 0, 26, ['#8a4a34', '#5a2c1e']), OUT, 1);
    for (let i = 0; i < 5; i++) arch(c, -38 + i * 16, -6, 12, 32, '#1f1a16');
    c.fillStyle = 'rgba(60,140,50,.75)'; for (let i = 0; i < 26; i++) { const x = -44 + (i * 37 % 88), y = -18 + (i * 13 % 18); circ(c, x, y, 2.4 + (i % 3), '#4f9a3a'); }
    for (let i = 0; i < 8; i++) line(c, [[-40 + i * 11, -18], [-40 + i * 11 + 2, 4 + (i % 3) * 6]], '#3f8a34', 1);
  };

  // Hustadt / Querenburg: Terrassen-Hochhäuser der 70er mit Balkonbändern
  D.highrise = c => {
    gnd(c, 56);
    const tb = (x, w, h, col) => { R(c, x, 26 - h, w, h, lg(c, x, 0, x + w, 0, [shade(col, .1), shade(col, -.15)]), OUT, 1); for (let y = 26 - h + 4; y < 24; y += 5) { R(c, x - 1, y, w + 2, 1.8, '#f2efe8'); R(c, x + 2, y + 1.8, w - 4, 2.4, 'rgba(60,70,80,.5)'); } };
    tb(-50, 24, 70, '#e0c48a'); tb(-22, 28, 96, '#d9b77a');
    for (let i = 0; i < 5; i++) { const x = 10 + i * 8, h = 60 - i * 10; R(c, x, 26 - h, 10, h, lg(c, 0, 26 - h, 0, 26, ['#e6d0a0', '#b89a66']), OUT, .9); for (let y = 26 - h + 4; y < 24; y += 5) R(c, x, y, 10, 1.6, '#f2efe8'); circ(c, x + 5, 26 - h - 1, 2.4, '#4f9a3a'); }
  };

  // Zeche Holland (Wattenscheid): schwarzes Stahl-Fördergerüst mit HOLLAND-Schild, Backsteinbau
  D.holland = c => {
    gnd(c, 50);
    R(c, -50, -10, 30, 36, brick(c, -10, 26), OUT, 1); P(c, [[-52, -10], [-35, -20], [-18, -10]], '#5a2618', OUT, .8); for (let i = 0; i < 3; i++) arch(c, -46 + i * 9, 0, 5, 14, '#2a2a30');
    const k = '#26292e', kk = '#45494f';
    const L = (a, b, w) => { line(c, [a, b], k, w + 1); line(c, [a, b], kk, w * .5); };
    L([-12, 26], [-10, -72], 2.4); L([12, 26], [10, -72], 2.4);
    for (let y = 16; y > -70; y -= 11) { L([-11.5 + (26 - y) * .02, y], [11.5 - (26 - y) * .02, y], 1); L([-11, y], [11, y - 11], .7); }
    L([12, 26], [40, 26], 2); L([40, 26], [14, -60], 2.2); L([30, 26], [13, -40], 1.4);
    R(c, -14, -80, 28, 8, k, OUT, .7); circ(c, -4, -84, 6, null, kk, 1.8); circ(c, 6, -84, 6, null, kk, 1.8);
    R(c, -20, -104, 40, 12, '#f6f7f9', OUT, 1); txt(c, 'HOLLAND', 0, -97.6, 7.4, '#1a1a1a');
    line(c, [[0, -104], [0, -110]], '#555', .8);
  };

  return (c, t) => { const f = D[t]; if (!f) return false; f(c); return true; };
})();

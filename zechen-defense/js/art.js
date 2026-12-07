"use strict";
// ================= Zeichen-Helfer =================
const SPR = 4;
const TAU = Math.PI * 2;
const OUT = 'rgba(35,22,12,.6)';
function mkSpr(size, fn) {
  const c = document.createElement('canvas'); c.width = c.height = Math.ceil(size * SPR);
  const x = c.getContext('2d'); x.scale(SPR, SPR); x.translate(size / 2, size / 2); fn(x); return { c, size };
}
function dSpr(ctx, s, x, y, sc = 1) { ctx.drawImage(s.c, x - s.size * sc / 2, y - s.size * sc / 2, s.size * sc, s.size * sc); }
function lg(c, x0, y0, x1, y1, st) { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach((s, i) => g.addColorStop(i / (st.length - 1), s)); return g; }
function rg(c, x, y, r0, r1, st, x1, y1) { const g = c.createRadialGradient(x, y, r0, x1 ?? x, y1 ?? y, r1); st.forEach((s, i) => g.addColorStop(i / (st.length - 1), s)); return g; }
function circ(c, x, y, r, f, s, lw) { c.beginPath(); c.arc(x, y, Math.max(.1, r), 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 1; c.stroke(); } }
function ell(c, x, y, rx, ry, f, s, lw, rot = 0) { c.beginPath(); c.ellipse(x, y, Math.max(.1, rx), Math.max(.1, ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 1; c.stroke(); } }
function rrect(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function box(c, x, y, w, h, r, f, s, lw) { rrect(c, x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw || 1; c.stroke(); } }
function line(c, pts, col, lw, cap = 'round') { c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = cap; c.lineJoin = 'round'; c.stroke(); }
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = n >> 8 & 255, b = n & 255;
  if (f > 0) { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; } else { r *= 1 + f; g *= 1 + f; b *= 1 + f; }
  return 'rgb(' + (r | 0) + ',' + (g | 0) + ',' + (b | 0) + ')';
}

// ================= Figuren =================
function chibi(c, r, body, opts = {}) {
  ell(c, 0, r * .4, r * .84, r * .64, lg(c, 0, -r * .2, 0, r * 1.05, [shade(body, .25), body, shade(body, -.3)]), OUT, 1.1);
  if (opts.beforeHead) opts.beforeHead(c, r);
  circ(c, 0, -r * .3, r * .56, rg(c, -r * .2, -r * .5, 1, r * .65, ['#ffe7c9', '#f3bc8e', '#d9935f']), OUT, 1.1);
  if (!opts.noEyes) { circ(c, -r * .19, -r * .27, r * .085, '#2a1b10'); circ(c, r * .19, -r * .27, r * .085, '#2a1b10'); circ(c, -r * .16, -r * .3, r * .03, '#fff'); circ(c, r * .22, -r * .3, r * .03, '#fff'); }
  if (!opts.noMouth) { c.beginPath(); c.arc(0, -r * .14, r * .13, .2, Math.PI - .2); c.strokeStyle = '#7a3b22'; c.lineWidth = .8; c.stroke(); }
}
function cap(c, r, col, brim = true) {
  c.beginPath(); c.arc(0, -r * .38, r * .6, Math.PI, 0); c.closePath(); c.fillStyle = lg(c, 0, -r, 0, -r * .3, [shade(col, .3), col]); c.fill(); c.strokeStyle = OUT; c.lineWidth = 1; c.stroke();
  if (brim) ell(c, 0, -r * .4, r * .66, r * .14, shade(col, -.2), OUT, .8);
}
const ESPR = {};
function buildEnemySprites() {
  const mk = (t, size, fn) => { ESPR[t] = mkSpr(size, fn); };
  mk('fan', 28, c => {
    const r = 10; chibi(c, r, '#2f6fe8');
    // Schal
    c.save(); rrect(c, -r * .72, -r * .02, r * 1.44, r * .3, 3); c.clip();
    for (let i = -8; i < 8; i++) { c.fillStyle = i % 2 ? '#fff' : '#1d4fc9'; c.fillRect(i * 3, -r, 3, r * 2); } c.restore();
    box(c, -r * .72, -r * .02, r * 1.44, r * .3, 3, null, OUT, .8);
    cap(c, r, '#2f6fe8'); circ(c, 0, -r * .95, r * .14, '#fff');
  });
  mk('radler', 28, c => {
    const r = 9;
    box(c, -r * .8, -r * 1.2, r * 1.6, r * 1.15, 3, lg(c, 0, -r * 1.2, 0, 0, ['#ff7aa8', '#e8357a']), OUT, 1);
    c.fillStyle = '#fff'; c.fillRect(-r * .8, -r * .78, r * 1.6, r * .18);
    chibi(c, r, '#18c2a5');
    cap(c, r, '#ff8a1f', false); c.fillStyle = '#fff'; c.fillRect(-r * .1, -r * .95, r * .2, r * .55);
  });
  mk('buero', 32, c => {
    const r = 12;
    chibi(c, r, '#7d879c', { beforeHead: (c, r) => {
      c.beginPath(); c.moveTo(-r * .28, -r * .02); c.lineTo(r * .28, -r * .02); c.lineTo(0, r * .55); c.closePath(); c.fillStyle = '#fff'; c.fill();
      c.beginPath(); c.moveTo(-r * .08, 0); c.lineTo(r * .08, 0); c.lineTo(r * .06, r * .45); c.lineTo(0, r * .55); c.lineTo(-r * .06, r * .45); c.closePath(); c.fillStyle = '#e23b3b'; c.fill();
    } });
    c.beginPath(); c.arc(0, -r * .38, r * .58, Math.PI * 1.05, Math.PI * 1.95); c.lineTo(r * .1, -r * .55); c.closePath(); c.fillStyle = '#4a3423'; c.fill();
    circ(c, -r * .19, -r * .27, r * .14, null, '#222', .9); circ(c, r * .19, -r * .27, r * .14, null, '#222', .9);
    box(c, r * .5, r * .35, r * .62, r * .48, 2, lg(c, 0, r * .3, 0, r * .9, ['#a0693d', '#6e4322']), OUT, .8);
  });
  mk('rentner', 32, c => {
    const r = 12;
    chibi(c, r, '#c9a77c');
    for (const [x, y] of [[-.5, -.62], [-.25, -.8], [.05, -.85], [.33, -.78], [.55, -.6]]) circ(c, x * r, y * r, r * .2, '#f4f4f4', 'rgba(0,0,0,.25)', .6);
    circ(c, -r * .19, -r * .27, r * .14, null, '#333', .9); circ(c, r * .19, -r * .27, r * .14, null, '#333', .9);
    line(c, [[-r * .85, r * 1.05], [-r * .8, r * .2], [r * .8, r * .2], [r * .85, r * 1.05]], '#9aa3ad', 1.6);
    circ(c, -r * .85, r * 1.08, r * .14, '#333'); circ(c, r * .85, r * 1.08, r * .14, '#333');
  });
  mk('hipster', 30, c => {
    const r = 11;
    chibi(c, r, '#e0a83a', { noMouth: true });
    c.save(); ell(c, 0, r * .4, r * .84, r * .64); c.clip(); c.strokeStyle = 'rgba(120,40,20,.5)'; c.lineWidth = 1;
    for (let i = -2; i <= 2; i++) { line(c, [[i * r * .35, -r], [i * r * .35, r * 1.2]], 'rgba(150,40,20,.45)', 1); line(c, [[-r, r * .2 + i * r * .3], [r, r * .2 + i * r * .3]], 'rgba(150,40,20,.35)', 1); } c.restore();
    ell(c, 0, -r * .08, r * .42, r * .26, '#7a4a25', OUT, .8);
    cap(c, r, '#e04848', false); circ(c, 0, -r * 1.0, r * .18, '#ffd2d2', OUT, .7);
    box(c, r * .55, r * .1, r * .4, r * .5, 1.5, '#fff', OUT, .7); c.fillStyle = '#6b3d1f'; c.fillRect(r * .55, r * .1, r * .4, r * .14);
  });
  mk('gutachter', 30, c => {
    const r = 11;
    chibi(c, r, '#ffd400');
    c.save(); ell(c, 0, r * .4, r * .84, r * .64); c.clip(); c.fillStyle = '#ff7a00'; c.fillRect(-r, r * .25, r * 2, r * .14); c.fillRect(-r, r * .6, r * 2, r * .14);
    c.fillStyle = 'rgba(255,255,255,.7)'; c.fillRect(-r, r * .31, r * 2, r * .03); c.restore();
    cap(c, r, '#f7f7f7', true);
    box(c, -r * 1.15, r * .05, r * .5, r * .65, 1.5, '#9a6a3a', OUT, .7); c.fillStyle = '#fff'; c.fillRect(-r * 1.08, r * .14, r * .36, r * .48);
  });
  mk('investor', 52, c => {
    const r = 20;
    chibi(c, r, '#2c2c36', { beforeHead: (c, r) => {
      c.beginPath(); c.moveTo(-r * .25, -r * .02); c.lineTo(r * .25, -r * .02); c.lineTo(0, r * .5); c.closePath(); c.fillStyle = '#fff'; c.fill();
      line(c, [[0, 0], [0, r * .45]], '#d7263d', r * .12);
      c.beginPath(); c.arc(0, r * .2, r * .55, .3, Math.PI - .3); c.strokeStyle = '#ffd34d'; c.lineWidth = 1.4; c.stroke();
    } });
    box(c, -r * .42, -r * 1.35, r * .84, r * .75, 2, lg(c, 0, -r * 1.35, 0, -r * .6, ['#3c3c48', '#101014']), OUT, 1);
    c.fillStyle = '#d7263d'; c.fillRect(-r * .42, -r * .78, r * .84, r * .12);
    ell(c, 0, -r * .62, r * .7, r * .12, '#16161b', OUT, .8);
    line(c, [[r * .18, -r * .1], [r * .55, -r * .02]], '#7a4a25', 2.2); circ(c, r * .58, -r * .02, 1.4, '#ff7b1f');
    ell(c, -r * 1.0, r * .55, r * .35, r * .4, lg(c, 0, r * .2, 0, r, ['#e9c46a', '#b8892f']), OUT, 1);
    c.fillStyle = '#5b3d0f'; c.font = 'bold 9px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('€', -r, r * .6);
  });
}

// Live gezeichnete Spezialgegner
function drawDrone(c, x, y, t) {
  const r = 10;
  ell(c, x, y + 16, 8, 3, 'rgba(0,0,0,.22)');
  line(c, [[x - r, y - r], [x + r, y + r]], '#4a5260', 2.6); line(c, [[x + r, y - r], [x - r, y + r]], '#4a5260', 2.6);
  for (const [dx, dy] of [[-r, -r], [r, -r], [-r, r], [r, r]]) {
    circ(c, x + dx, y + dy, 5.5, 'rgba(220,240,255,.35)', 'rgba(255,255,255,.6)', .8);
    const a = t * 40 + dx; line(c, [[x + dx - Math.cos(a) * 5, y + dy - Math.sin(a) * 5], [x + dx + Math.cos(a) * 5, y + dy + Math.sin(a) * 5]], '#2c3340', 1.4);
  }
  box(c, x - 6, y - 5, 12, 10, 3, lg(c, x, y - 5, x, y + 5, ['#4fd1c5', '#21857c']), OUT, 1);
  circ(c, x, y, 2, (t * 4 | 0) % 2 ? '#ff3b3b' : '#ffd0d0');
}
function drawBall(c, x, y, r, t) {
  ell(c, x, y + r * .9, r * .9, r * .3, 'rgba(0,0,0,.3)');
  const sw = Math.sin(t * 1.5) * 6;
  for (let i = 0; i < 6; i++) circ(c, x + sw * (i / 6), y - r - i * 5, 2.2, null, '#8a8f99', 1.4);
  circ(c, x, y, r, rg(c, x - r * .35, y - r * .35, 1, r * 1.1, ['#c9ced8', '#6b707b', '#25272d']), 'rgba(0,0,0,.6)', 1.5);
  circ(c, x - r * .38, y - r * .4, r * .18, 'rgba(255,255,255,.7)');
}
function drawDozer(c, x, y, ang, t) {
  c.save(); c.translate(x, y); c.rotate(ang - Math.PI / 2);
  ell(c, 3, 4, 26, 30, 'rgba(0,0,0,.25)');
  box(c, -22, -20, 9, 40, 3, '#2d2d33', OUT, 1); box(c, 13, -20, 9, 40, 3, '#2d2d33', OUT, 1);
  c.fillStyle = '#55555d'; for (let i = 0; i < 8; i++) { const yy = -20 + ((i * 5 + t * 30) % 40); c.fillRect(-22, yy, 9, 1.5); c.fillRect(13, yy, 9, 1.5); }
  box(c, -14, -18, 28, 34, 4, lg(c, -14, 0, 14, 0, ['#ffd447', '#f2a900', '#c98500']), OUT, 1.2);
  box(c, -9, -6, 18, 15, 3, lg(c, 0, -6, 0, 9, ['#3a3a44', '#1c1c22']), OUT, 1);
  box(c, -6, -3, 12, 5, 1.5, '#8fd3ff');
  box(c, -26, 19, 52, 7, 2, lg(c, 0, 19, 0, 26, ['#c8ccd3', '#7a7f88']), OUT, 1.2);
  line(c, [[-10, 16], [-10, 20]], '#555', 2); line(c, [[10, 16], [10, 20]], '#555', 2);
  circ(c, 8, -16, 2.5, '#444');
  c.restore();
}

// ================= Türme =================
const TSPR = {};
function pedestal(c) {
  ell(c, 0, 5, 20, 9, 'rgba(0,0,0,.28)');
  circ(c, 0, 2, 19, '#6e6152');
  circ(c, 0, 0, 19, lg(c, 0, -19, 0, 19, ['#e2d6c4', '#b7a891', '#8d7f6b']), 'rgba(60,40,20,.55)', 1.2);
  c.strokeStyle = 'rgba(90,70,50,.35)'; c.lineWidth = .8;
  for (let i = 0; i < 8; i++) { const a = i * TAU / 8; c.beginPath(); c.moveTo(Math.cos(a) * 13, Math.sin(a) * 13); c.lineTo(Math.cos(a) * 19, Math.sin(a) * 19); c.stroke(); }
  circ(c, 0, 0, 13, null, 'rgba(90,70,50,.4)', .8);
}
function buildTowerSprites() {
  for (const k of TORDER) {
    const col = TOWERS[k].col;
    TSPR[k + '_base'] = mkSpr(46, c => { pedestal(c); circ(c, 0, 0, 12.5, rg(c, -4, -5, 1, 14, [shade(col, .45), col, shade(col, -.35)]), 'rgba(0,0,0,.35)', 1); });
  }
  TSPR.miner = mkSpr(26, c => {
    const r = 8.5; chibi(c, r, '#ff8a1f', { noMouth: true });
    c.beginPath(); c.arc(0, -r * .36, r * .62, Math.PI, 0); c.closePath(); c.fillStyle = lg(c, 0, -r, 0, -r * .3, ['#fff27a', '#ffcc00']); c.fill(); c.strokeStyle = OUT; c.lineWidth = .9; c.stroke();
    ell(c, 0, -r * .38, r * .7, r * .14, '#e0a800', OUT, .7);
    circ(c, 0, -r * .72, r * .2, '#fffbe0', '#9a7b00', .7);
    c.fillStyle = '#2a1b10'; c.globalAlpha = .55; ell(c, 0, -r * .1, r * .3, r * .08, '#2a1b10'); c.globalAlpha = 1;
  });
  TSPR.lantern = mkSpr(30, c => {
    box(c, -6, -11, 12, 4, 1.5, lg(c, 0, -11, 0, -7, ['#f0c862', '#a8781c']), OUT, .8);
    box(c, -7, -7, 14, 15, 3, rg(c, 0, 0, 1, 11, ['#fffde0', '#ffe066', '#ffb703']), OUT, 1);
    line(c, [[-7, 0], [7, 0]], 'rgba(140,90,10,.7)', 1); line(c, [[0, -7], [0, 8]], 'rgba(140,90,10,.7)', 1);
    box(c, -8, 7, 16, 4, 1.5, lg(c, 0, 7, 0, 11, ['#f0c862', '#8e6414']), OUT, .8);
    c.beginPath(); c.arc(0, -13, 3.5, Math.PI, 0); c.strokeStyle = '#a8781c'; c.lineWidth = 1.4; c.stroke();
  });
  TSPR.coop = mkSpr(34, c => {
    box(c, -10, -6, 20, 15, 2, lg(c, 0, -6, 0, 9, ['#ffffff', '#dfe6ee']), OUT, 1);
    c.beginPath(); c.moveTo(-13, -5); c.lineTo(0, -15); c.lineTo(13, -5); c.closePath(); c.fillStyle = lg(c, 0, -15, 0, -5, ['#ff6a4d', '#c7341f']); c.fill(); c.strokeStyle = OUT; c.lineWidth = 1; c.stroke();
    for (const x of [-5, 5]) { c.beginPath(); c.arc(x, 2, 2.6, Math.PI, 0); c.lineTo(x + 2.6, 5); c.lineTo(x - 2.6, 5); c.closePath(); c.fillStyle = '#3b2a1f'; c.fill(); }
    pigeon(c, 0, -15, 0, 0, .9);
  });
}
function pigeon(c, x, y, ang, flap, sc = 1) {
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(sc, sc);
  const w = Math.sin(flap) * 4;
  ell(c, -1, -3 - w * .3, 4.5, 2.2 + Math.abs(w) * .3, '#b9c2cc', OUT, .5, -.4);
  ell(c, -1, 3 + w * .3, 4.5, 2.2 + Math.abs(w) * .3, '#b9c2cc', OUT, .5, .4);
  ell(c, 0, 0, 5.5, 3, lg(c, 0, -3, 0, 3, ['#d6dde5', '#8e99a6']), OUT, .6);
  circ(c, 4.6, 0, 2.2, '#7b8794', OUT, .5); circ(c, 5.2, -.6, .5, '#222');
  c.beginPath(); c.moveTo(6.6, -.4); c.lineTo(8, 0); c.lineTo(6.6, .5); c.closePath(); c.fillStyle = '#f2a531'; c.fill();
  c.fillStyle = 'rgba(90,200,140,.8)'; ell(c, 3.6, 1.2, 1.2, .8, 'rgba(80,200,150,.8)');
  c.restore();
}
function drawTowerTop(c, t, x, y, now, curry) {
  const k = t.type;
  if (k === 'kumpel') {
    const sw = t.fire > 0 ? Math.sin((t.fire / .12) * Math.PI) * 1.1 : 0;
    c.save(); c.translate(x, y); c.rotate((t.ang || 0) + sw);
    line(c, [[2, 2], [15, 2]], '#8a5a2b', 2.4);
    c.beginPath(); c.moveTo(15, -5); c.quadraticCurveTo(19, 2, 15, 9); c.strokeStyle = '#c7cdd6'; c.lineWidth = 2.6; c.lineCap = 'round'; c.stroke();
    c.restore();
    dSpr(c, TSPR.miner, x, y - 2);
  } else if (k === 'lampe') {
    const gl = .35 + (t.fire > 0 ? .4 : 0) + Math.sin(now * 3) * .08;
    circ(c, x, y - 2, 20, rg(c, x, y - 2, 2, 20, ['rgba(255,236,140,' + gl + ')', 'rgba(255,200,60,0)']));
    dSpr(c, TSPR.lantern, x, y - 3);
  } else if (k === 'lore') {
    c.save(); c.translate(x, y); c.rotate(t.ang || 0);
    const kick = t.fire > 0 ? -3 : 0;
    box(c, 4 + kick, -3.5, 14, 7, 2, lg(c, 0, -3.5, 0, 3.5, ['#6b707b', '#2c2f36']), OUT, 1);
    box(c, -10, -8, 17, 16, 3, lg(c, -10, 0, 7, 0, ['#8a5530', '#c27b46', '#7a4626']), OUT, 1.1);
    line(c, [[-10, -3], [7, -3]], 'rgba(60,30,10,.6)', 1); line(c, [[-10, 3], [7, 3]], 'rgba(60,30,10,.6)', 1);
    for (const [cx, cy] of [[-5, -3], [0, 2], [-4, 4], [2, -4]]) circ(c, cx, cy, 2.6, '#1d1d22', 'rgba(255,255,255,.25)', .5);
    c.restore();
  } else if (k === 'tauben') {
    dSpr(c, TSPR.coop, x, y - 4);
  } else if (k === 'bagger') {
    c.save(); c.translate(x, y); c.rotate(t.ang || 0);
    box(c, -9, -9, 15, 18, 3, lg(c, 0, -9, 0, 9, ['#ffd447', '#e09a00']), OUT, 1.1);
    box(c, -6, -6, 7, 12, 2, '#8fd3ff', OUT, .7);
    line(c, [[4, 0], [17, 0]], '#e09a00', 4);
    const wr = 6.5; circ(c, 19, 0, wr, lg(c, 19, -wr, 19, wr, ['#c8ccd3', '#7a7f88']), OUT, 1);
    for (let i = 0; i < 6; i++) { const a = now * (t.fire > 0 ? 14 : 3) + i * TAU / 6; box(c, 19 + Math.cos(a) * wr - 1.5, Math.sin(a) * wr - 1.5, 3, 3, .8, '#5b5f66'); }
    c.restore();
  } else if (k === 'budchen') {
    // Trinkhalle: kleines Büdchen mit Markise und Theke
    c.save(); c.translate(x, y - 1);
    box(c, -11, -6, 22, 15, 2, lg(c, 0, -6, 0, 9, ['#fff6e0', '#e8d6b0']), OUT, 1);
    box(c, -8, -2, 16, 6, 1, '#8fd3ff', OUT, .7);
    for (let i = 0; i < 5; i++) box(c, -13 + i * 5.2, -12, 5.2, 6, 0, i % 2 ? '#ffffff' : '#e0452c');
    line(c, [[-13, -6], [13, -6]], OUT, 1); line(c, [[-13, -12], [13, -12]], OUT, .8);
    box(c, -11, 5, 22, 4, 1, '#a86a3a', OUT, .8);
    for (const [bx, cl] of [[-6, '#3fa34a'], [-2, '#c7341f'], [3, '#ffc21a']]) box(c, bx, 0, 2.5, 4.5, .8, cl);
    if (t.fire > 0) { c.globalAlpha = Math.min(1, t.fire * 3); circ(c, 9, -16, 4.5, '#ffd447', OUT, .8); c.globalAlpha = 1; }
    c.restore();
  } else if (k === 'kapelle') {
    // Bergmannskapelle: Musiker mit Tuba
    const bob = Math.sin(now * 6) * (t.fire > 0 ? 1.4 : .5);
    circ(c, x, y + bob - 4, 7, lg(c, x, y - 11, x, y + 3, ['#2c2f3a', '#14161c']), OUT, 1);
    box(c, x - 4.5, y + bob - 15, 9, 6, 1.5, '#1c1e26', OUT, .8); box(c, x - 6, y + bob - 10, 12, 2, 1, '#1c1e26');
    circ(c, x, y + bob - 12.5, 1.4, '#ffe066');
    c.save(); c.translate(x + 5, y + bob); c.rotate(-.3);
    circ(c, 4, -6, 6.5, lg(c, 0, -12, 0, 0, ['#fff3a8', '#e0a800']), '#8a5a00', 1.1); circ(c, 4, -6, 3.5, '#b8860b');
    line(c, [[0, 0], [-2, 6]], '#e0a800', 3);
    c.restore();
    if (t.fire > 0 || Math.sin(now * 2) > .7) { c.fillStyle = '#fff'; c.font = '900 9px sans-serif'; c.fillText('♪', x + 10, y - 16 - (now * 8 % 6)); }
  } else if (k === 'kokerei') {
    // Kokerei: Ofenbatterie mit Schornstein und Flamme
    c.save(); c.translate(x, y); c.rotate(t.ang || 0);
    box(c, -10, -9, 18, 18, 3, lg(c, 0, -9, 0, 9, ['#8a4a3a', '#4a2018']), OUT, 1.1);
    for (const yy of [-5, 0, 5]) line(c, [[-9, yy], [7, yy]], 'rgba(0,0,0,.35)', .8);
    box(c, 6, -3.5, 10, 7, 2, lg(c, 0, -3, 0, 3, ['#6b707b', '#2c2f36']), OUT, .9);
    if (t.fire > 0) { circ(c, 20, 0, 5, rg(c, 20, 0, 1, 5, ['#fff3a8', '#ff8a1f', 'rgba(255,60,0,0)'])); }
    c.restore();
    box(c, x - 9, y - 18, 5, 11, 1, '#5a3a2e', OUT, .8);
    const sm = (now * .7) % 1; c.globalAlpha = .55 * (1 - sm); circ(c, x - 6.5, y - 20 - sm * 10, 3 + sm * 3, '#9aa0aa'); c.globalAlpha = 1;
  } else if (k === 'hammer') {
    // Dampfhammer: Gestell mit fallendem Hammerkopf
    const h = t.fire > 0 ? 0 : -6 - Math.sin(now * 2) * 1.5;
    box(c, x - 11, y + 2, 22, 6, 1.5, lg(c, 0, y + 2, 0, y + 8, ['#7a7f88', '#3b3e45']), OUT, 1);
    line(c, [[x - 9, y + 3], [x - 9, y - 18]], '#3b3e45', 3.2); line(c, [[x + 9, y + 3], [x + 9, y - 18]], '#3b3e45', 3.2);
    box(c, x - 11, y - 21, 22, 4, 1.2, '#c7341f', OUT, .9);
    line(c, [[x, y - 17], [x, y + h - 4]], '#c8ccd3', 2);
    box(c, x - 7, y + h - 5, 14, 8, 2, lg(c, 0, y + h - 5, 0, y + h + 3, ['#c8ccd3', '#5b5f66']), OUT, 1);
    if (t.fire > 0) { c.globalAlpha = .6; circ(c, x - 12, y + 4, 3, '#fff'); circ(c, x + 12, y + 4, 3, '#fff'); c.globalAlpha = 1; }
  } else if (k === 'steiger') {
    // Steiger mit Fernglas
    const r = 8;
    c.save(); c.translate(x, y - 2);
    circ(c, 0, 0, r, lg(c, 0, -r, 0, r, ['#ffe0c4', '#f0b88a']), OUT, 1);
    c.beginPath(); c.arc(0, -r * .35, r * .65, Math.PI, 0); c.closePath(); c.fillStyle = lg(c, 0, -r, 0, -r * .3, ['#ffffff', '#cfd6df']); c.fill(); c.strokeStyle = OUT; c.lineWidth = .9; c.stroke();
    c.rotate((t.ang || 0)); 
    box(c, 3, -4.5, 9, 4, 1.5, '#2c2f36', OUT, .7); box(c, 3, .5, 9, 4, 1.5, '#2c2f36', OUT, .7);
    circ(c, 12.5, -2.5, 1.6, '#8fd3ff'); circ(c, 12.5, 2.5, 1.6, '#8fd3ff');
    c.restore();
    if (t.fire > 0) { c.globalAlpha = Math.min(1, t.fire * 5); circ(c, x + Math.cos(t.ang || 0) * 22, y - 2 + Math.sin(t.ang || 0) * 22, 3, '#fff3a8'); c.globalAlpha = 1; }
  }
}

// ================= Basis pro Kapitel =================
function drawBase(c, ch, b, now, flash, hpFrac) {
  const x = b.x, y = b.y;
  if (ch === 0) {
    ell(c, x, y + 26, 42, 10, 'rgba(0,0,0,.25)');
    box(c, x - 34, y + 4, 68, 24, 3, lg(c, 0, y + 4, 0, y + 28, ['#d3634a', '#9c3b28']), OUT, 1.2);
    c.fillStyle = 'rgba(80,25,15,.35)'; for (let yy = y + 8; yy < y + 28; yy += 5) c.fillRect(x - 34, yy, 68, .8);
    for (const dx of [-24, -12, 12, 24]) box(c, x + dx - 3.5, y + 12, 7, 9, 1.5, lg(c, 0, y + 12, 0, y + 21, ['#fff3b0', '#ffc94a']));
    box(c, x - 37, y, 74, 6, 2, lg(c, 0, y, 0, y + 6, ['#6b6f7a', '#3b3e45']), OUT, 1);
    const st = flash > 0 ? '#ff6a5a' : '#e0452c', sd = '#9c2a18';
    line(c, [[x - 18, y + 2], [x - 9, y - 58]], sd, 5); line(c, [[x + 18, y + 2], [x + 9, y - 58]], sd, 5);
    line(c, [[x - 18, y + 2], [x - 9, y - 58]], st, 3.2); line(c, [[x + 18, y + 2], [x + 9, y - 58]], st, 3.2);
    for (const yy of [-12, -30, -46]) { const w = 16 - (-yy) * .13; line(c, [[x - w, y + yy], [x + w, y + yy]], st, 2.2); }
    line(c, [[x - 15, y - 12], [x + 12, y - 30]], st, 1.6); line(c, [[x + 15, y - 12], [x - 12, y - 30]], st, 1.6);
    line(c, [[x + 40, y + 2], [x + 10, y - 52]], sd, 4.5); line(c, [[x + 40, y + 2], [x + 10, y - 52]], st, 3);
    box(c, x - 13, y - 62, 26, 6, 2, '#c7341f', OUT, 1);
    for (const [wx, dir] of [[x - 7, 1], [x + 7, -1]]) {
      circ(c, wx, y - 68, 8.5, lg(c, wx, y - 77, wx, y - 59, ['#5a5e66', '#2a2c31']), '#e6e8ec', 1.8);
      c.save(); c.translate(wx, y - 68); c.rotate(now * 2 * dir);
      for (let k = 0; k < 4; k++) line(c, [[0, 0], [Math.cos(k * TAU / 4) * 7, Math.sin(k * TAU / 4) * 7]], '#e6e8ec', 1.4);
      c.restore(); circ(c, wx, y - 68, 2, '#e6e8ec');
    }
    hpBar(c, x, y - 86, hpFrac);
  } else if (ch === 1) {
    ell(c, x, y + 22, 44, 11, 'rgba(0,0,0,.25)');
    box(c, x - 30, y + 8, 60, 12, 4, '#2d2d33', OUT, 1);
    c.fillStyle = '#55555d'; for (let i = 0; i < 10; i++) c.fillRect(x - 28 + ((i * 6 + now * 8) % 56), y + 10, 2, 8);
    box(c, x - 24, y - 14, 46, 24, 4, lg(c, 0, y - 14, 0, y + 10, [flash > 0 ? '#ff8a7a' : '#ffd447', '#e8a000']), OUT, 1.2);
    box(c, x - 18, y - 26, 22, 14, 3, lg(c, 0, y - 26, 0, y - 12, ['#f2f2f2', '#c9cdd4']), OUT, 1);
    box(c, x - 15, y - 23, 16, 6, 1.5, '#8fd3ff');
    line(c, [[x + 14, y - 6], [x + 40, y - 52]], '#9c6a00', 6); line(c, [[x + 14, y - 6], [x + 40, y - 52]], '#ffc21a', 4);
    line(c, [[x - 20, y - 14], [x + 40, y - 52]], '#6b6f7a', 1.4);
    const wx = x + 42, wy = y - 56, wr = 19;
    circ(c, wx, wy, wr, null, '#c98500', 4);
    c.save(); c.translate(wx, wy); c.rotate(-now * 1.2);
    for (let k = 0; k < 8; k++) { c.save(); c.rotate(k * TAU / 8); line(c, [[0, 0], [wr, 0]], '#e8a000', 1.6); box(c, wr - 3, -4.5, 8, 9, 2, lg(c, 0, -4, 0, 4, ['#9aa0aa', '#4d525a']), OUT, .8); c.restore(); }
    c.restore(); circ(c, wx, wy, 4, '#c98500', OUT, 1);
    hpBar(c, x, y - 42, hpFrac);
  } else {
    ell(c, x, y + 14, 46, 14, 'rgba(0,0,0,.3)');
    c.beginPath(); c.moveTo(x - 46, y + 14); c.quadraticCurveTo(x, y - 18, x + 46, y + 14); c.closePath();
    c.fillStyle = lg(c, 0, y - 10, 0, y + 14, ['#5d6b4a', '#3b3f3a']); c.fill(); c.strokeStyle = OUT; c.lineWidth = 1; c.stroke();
    const top = [x, y - 64], l = [x - 30, y - 2], r = [x + 30, y - 2], back = [x + 6, y - 8];
    const col = flash > 0 ? '#ff8a7a' : '#d9e1ea';
    for (const [a, b2] of [[l, top], [r, top], [l, r], [back, top], [l, back], [r, back]]) { line(c, [a, b2], '#59606b', 3.4); line(c, [a, b2], col, 2); }
    for (let k = 1; k < 4; k++) { const f = k / 4; line(c, [[l[0] + (top[0] - l[0]) * f, l[1] + (top[1] - l[1]) * f], [r[0] + (top[0] - r[0]) * f, r[1] + (top[1] - r[1]) * f]], col, 1.3); }
    const p = .6 + Math.sin(now * 3) * .4;
    circ(c, x, y - 64, 22, rg(c, x, y - 64, 1, 22, ['rgba(255,90,200,' + (.6 * p) + ')', 'rgba(120,80,255,0)']));
    circ(c, x, y - 64, 3.5, '#ffd0f5');
    hpBar(c, x, y - 82, hpFrac);
  }
}
function hpBar(c, x, y, f) {
  box(c, x - 27, y - 4, 54, 8, 4, 'rgba(0,0,0,.55)');
  box(c, x - 25, y - 2, 50 * Math.max(0, f), 4, 2, f > .5 ? '#5fe06a' : f > .25 ? '#ffc21a' : '#ff4d4d');
}

// ================= Hintergründe =================
const THEME = [
  { edge: '#7c6a54', bed: '#bba98d', fleck: '#9c8a70' },
  { edge: '#b8793c', bed: '#f1d39a', fleck: '#d8b077' },
  { edge: '#3f4152', bed: '#8d90a1', fleck: '#6d7083' }
];
function paintBg(c, L, slots) {
  const ch = L.ch, R = rng(31 + L.id * 7), paths = L.paths;
  const free = (x, y, m) => pathDist(paths, x, y) > m && slots.every(s => Math.hypot(s[0] - x, s[1] - y) > 26) && Math.hypot(L.base.x - x, L.base.y - y) > 60;
  if (ch === 0) {
    c.fillStyle = lg(c, 0, 0, W, H, ['#8fd06a', '#6dbb55', '#58a347']); c.fillRect(0, 0, W, H);
    for (let i = 0; i < 900; i++) { c.fillStyle = ['#7fc65f', '#64b04c', '#9bd975', '#5aa244'][i % 4]; ell(c, R() * W, R() * H, 1 + R() * 3, .8 + R() * 1.5, c.fillStyle); }
    for (let i = 0; i < 6; i++) { const x = R() * W, y = R() * H; ell(c, x, y, 30 + R() * 40, 20 + R() * 25, 'rgba(70,140,50,.25)'); }
  } else if (ch === 1) {
    const cols = ['#f3c97f', '#e9b066', '#dc9a52', '#cf8644', '#e3a65c', '#f0c178', '#d79250', '#c97d3d'];
    for (let i = 0; i < 9; i++) {
      const y0 = i * 82 - 20;
      c.beginPath(); c.moveTo(0, y0);
      for (let x = 0; x <= W; x += 20) c.lineTo(x, y0 + Math.sin(x * .02 + i) * 10);
      c.lineTo(W, y0 + 120); c.lineTo(0, y0 + 120); c.closePath();
      c.fillStyle = lg(c, 0, y0, 0, y0 + 90, [shade(cols[i % 8], .12), cols[i % 8]]); c.fill();
      c.beginPath(); for (let x = 0; x <= W; x += 20) { const yy = y0 + Math.sin(x * .02 + i) * 10; x ? c.lineTo(x, yy) : c.moveTo(x, yy); }
      c.strokeStyle = 'rgba(120,60,20,.35)'; c.lineWidth = 3; c.stroke();
      c.strokeStyle = 'rgba(255,240,200,.35)'; c.lineWidth = 1; c.stroke();
    }
    for (let i = 0; i < 500; i++) { c.fillStyle = R() < .5 ? 'rgba(140,80,30,.25)' : 'rgba(255,240,200,.25)'; circ(c, R() * W, R() * H, .6 + R() * 1.6, c.fillStyle); }
  } else {
    c.fillStyle = lg(c, 0, 0, W, H, ['#4a3f6b', '#39506a', '#2f4a52']); c.fillRect(0, 0, W, H);
    for (let i = 0; i < 700; i++) { c.fillStyle = ['rgba(120,100,180,.25)', 'rgba(60,120,110,.3)', 'rgba(20,20,40,.3)'][i % 3]; circ(c, R() * W, R() * H, .6 + R() * 2.2, c.fillStyle); }
    for (let i = 0; i < 5; i++) ell(c, R() * W, R() * H, 40 + R() * 40, 25 + R() * 20, 'rgba(255,120,200,.06)');
  }
  // Deko
  const decoN = ch === 0 ? 70 : ch === 1 ? 50 : 55;
  const deco = [];
  for (let i = 0; i < decoN * 4 && deco.length < decoN; i++) {
    const x = 10 + R() * (W - 20), y = 10 + R() * (H - 20);
    if (free(x, y, 30) && deco.every(d => Math.hypot(d.x - x, d.y - y) > 22)) deco.push({ x, y, k: R() });
  }
  deco.sort((a, b) => a.y - b.y);
  for (const d of deco) {
    if (ch === 0) {
      if (d.k < .55) tree(c, d.x, d.y, 9 + d.k * 10, R);
      else if (d.k < .7 && free(d.x, d.y, 46)) house(c, d.x, d.y, R);
      else if (d.k < .78) heap(c, d.x, d.y, 18, '#4d4a4f', '#6dbb55');
      else flowers(c, d.x, d.y, R);
    } else if (ch === 1) {
      if (d.k < .3) rock(c, d.x, d.y, 4 + d.k * 14);
      else if (d.k < .55) bush(c, d.x, d.y, R);
      else if (d.k < .64 && free(d.x, d.y, 50)) pond(c, d.x, d.y, R);
      else if (d.k < .74 && free(d.x, d.y, 40)) dumper(c, d.x, d.y, R);
      else rock(c, d.x, d.y, 3 + d.k * 6);
    } else {
      if (d.k < .25 && free(d.x, d.y, 56) && d.x > 34 && d.x < W - 34) ovens(c, d.x, d.y);
      else if (d.k < .5) heap(c, d.x, d.y, 16 + d.k * 20, '#2b2d35', '#4b6b4a');
      else if (d.k < .7) streetLamp(c, d.x, d.y);
      else tuft(c, d.x, d.y, R);
    }
  }
  // Weg
  drawPath(c, L);
  // Einfahrten
  for (const p of paths) {
    const a = p.pts[0], b = p.pts[1];
    const ex = Math.max(14, Math.min(W - 14, a[0])), ey = Math.max(14, Math.min(H - 14, a[1]));
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    c.save(); c.translate(ex, ey); c.rotate(ang + Math.PI / 2);
    c.beginPath(); c.arc(0, 4, 24, Math.PI, 0); c.closePath();
    c.fillStyle = ch === 0 ? '#6b4b33' : ch === 1 ? '#9c6a3a' : '#3a3c4a'; c.fill();
    c.beginPath(); c.arc(0, 6, 17, Math.PI, 0); c.closePath(); c.fillStyle = '#120d0a'; c.fill();
    c.restore();
  }
  // Vignette
  c.fillStyle = rg(c, W / 2, H / 2, H * .35, H * .75, ['rgba(0,0,0,0)', 'rgba(0,0,0,.28)']); c.fillRect(0, 0, W, H);
}
function drawPath(c, L) {
  const th = THEME[L.ch];
  c.lineJoin = 'round'; c.lineCap = 'round';
  for (const p of L.paths) { c.beginPath(); p.pts.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 46; c.stroke(); c.strokeStyle = th.edge; c.lineWidth = 42; c.stroke(); }
  for (const p of L.paths) { c.beginPath(); p.pts.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.strokeStyle = th.bed; c.lineWidth = 35; c.stroke(); }
  const R = rng(5 + L.id);
  for (const p of L.paths) for (let d = 0; d < p.total; d += 4) {
    const q = posAt(p, d), n = dirAt(p, d);
    const o = (R() - .5) * 30; circ(c, q.x - n.y * o, q.y + n.x * o, .6 + R() * 1.3, R() < .5 ? th.fleck : shade(th.bed, .25));
  }
  if (L.ch === 0) {
    for (const p of L.paths) for (let d = 0; d < p.total; d += 12) { const q = posAt(p, d), n = dirAt(p, d); line(c, [[q.x - n.y * 12, q.y + n.x * 12], [q.x + n.y * 12, q.y - n.x * 12]], '#7a5230', 3.6, 'butt'); }
    for (const p of L.paths) for (const off of [-6.5, 6.5]) {
      const pts = []; for (let d = 0; d <= p.total; d += 3) { const q = posAt(p, d), n = dirAt(p, d); pts.push([q.x - n.y * off, q.y + n.x * off]); }
      line(c, pts.map(q => [q[0] + .8, q[1] + 1]), 'rgba(40,30,20,.5)', 2.6); line(c, pts, '#e8ecf1', 2.2);
    }
  } else if (L.ch === 1) {
    for (const p of L.paths) for (const off of [-8, 8]) {
      for (let d = 0; d < p.total; d += 7) { const q = posAt(p, d), n = dirAt(p, d); circ(c, q.x - n.y * off, q.y + n.x * off, 2.3, 'rgba(150,90,40,.35)'); }
    }
  } else {
    for (const p of L.paths) for (let d = 0; d < p.total; d += 6.5) {
      const q = posAt(p, d), n = dirAt(p, d);
      for (let o = -13; o <= 13; o += 6.5) { const sh = (Math.floor(d / 6.5) % 2) * 3.2; box(c, q.x - n.y * (o + sh) - 2.6, q.y + n.x * (o + sh) - 2.6, 5.2, 5.2, 1.8, R() < .5 ? '#a3a6b6' : '#7e8193', 'rgba(30,30,40,.4)', .5); }
    }
  }
}
function tree(c, x, y, r, R) {
  ell(c, x + 3, y + r * .7, r * .95, r * .45, 'rgba(0,0,0,.22)');
  const g = ['#4f9a3c', '#3f8a33'][R() < .5 ? 0 : 1];
  for (const [dx, dy, s] of [[-r * .45, r * .1, .7], [r * .45, r * .15, .7], [0, -r * .25, .8], [0, r * .2, .85]]) circ(c, x + dx, y + dy, r * s, rg(c, x + dx - r * .3, y + dy - r * .4, 1, r * s * 1.2, ['#a5e07a', g, '#2f6b28']), 'rgba(20,60,20,.35)', .8);
  circ(c, x - r * .25, y - r * .45, r * .18, 'rgba(255,255,255,.18)');
}
function house(c, x, y, R) {
  const w = 26 + R() * 10, h = 18 + R() * 6;
  ell(c, x + 4, y + h * .6, w * .6, h * .35, 'rgba(0,0,0,.22)');
  box(c, x - w / 2, y - h / 2, w, h, 2, lg(c, x, y - h / 2, x, y + h / 2, ['#e0705a', '#b4432f']), OUT, 1);
  line(c, [[x - w / 2, y], [x + w / 2, y]], 'rgba(90,20,10,.6)', 1.4);
  c.fillStyle = 'rgba(255,255,255,.15)'; c.fillRect(x - w / 2, y - h / 2, w, h / 2);
  box(c, x + w * .2, y - h / 2 - 4, 5, 8, 1, '#7a2f22', OUT, .7);
}
function heap(c, x, y, r, col, top) {
  ell(c, x + 3, y + r * .45, r * 1.1, r * .4, 'rgba(0,0,0,.25)');
  c.beginPath(); c.moveTo(x - r, y + r * .4); c.quadraticCurveTo(x, y - r * .9, x + r, y + r * .4); c.closePath();
  c.fillStyle = lg(c, x, y - r, x, y + r * .4, [shade(col, .25), col]); c.fill(); c.strokeStyle = OUT; c.lineWidth = .8; c.stroke();
  ell(c, x, y - r * .2, r * .45, r * .2, top);
}
function flowers(c, x, y, R) { for (let i = 0; i < 5; i++) { const col = ['#ffe14d', '#fff', '#ff7ab0', '#b38cff'][Math.floor(R() * 4)]; circ(c, x + (R() - .5) * 14, y + (R() - .5) * 10, 1.6, col); } }
function rock(c, x, y, r) { ell(c, x + 2, y + r * .5, r, r * .4, 'rgba(0,0,0,.2)'); ell(c, x, y, r, r * .75, lg(c, x, y - r, x, y + r, ['#d9cbb5', '#9c8a73']), OUT, .7); circ(c, x - r * .35, y - r * .3, r * .2, 'rgba(255,255,255,.4)'); }
function bush(c, x, y, R) { const r = 5 + R() * 5; ell(c, x + 2, y + r * .6, r, r * .4, 'rgba(0,0,0,.2)'); for (const [dx, s] of [[-r * .4, .7], [r * .4, .7], [0, .85]]) circ(c, x + dx, y, r * s, rg(c, x + dx - 2, y - 3, 1, r, ['#b5e07a', '#6fa43b', '#4a7a26']), 'rgba(40,70,20,.4)', .6); }
function pond(c, x, y, R) { const rx = 22 + R() * 12, ry = 13 + R() * 6; ell(c, x, y, rx + 3, ry + 3, '#c49a62'); ell(c, x, y, rx, ry, rg(c, x - rx * .3, y - ry * .3, 2, rx, ['#8ff0ff', '#3fb5d9', '#1f7fa8']), 'rgba(20,80,110,.5)', 1); ell(c, x - rx * .3, y - ry * .35, rx * .3, ry * .15, 'rgba(255,255,255,.45)'); }
function dumper(c, x, y, R) {
  c.save(); c.translate(x, y); c.rotate((R() - .5) * 1.2);
  ell(c, 2, 8, 16, 5, 'rgba(0,0,0,.25)');
  box(c, -14, -7, 20, 14, 2, lg(c, 0, -7, 0, 7, ['#ffd447', '#d98f00']), OUT, 1);
  for (const [cx, cy] of [[-7, -2], [-1, 2], [-6, 3]]) circ(c, cx, cy, 2.6, '#6b4a2b');
  box(c, 6, -6, 9, 12, 2, lg(c, 0, -6, 0, 6, ['#f5f5f5', '#c5c9d0']), OUT, 1); box(c, 9, -4, 5, 8, 1, '#8fd3ff');
  c.restore();
}
function ovens(c, x, y) {
  ell(c, x + 3, y + 10, 30, 6, 'rgba(0,0,0,.3)');
  box(c, x - 28, y - 9, 56, 18, 2, lg(c, 0, y - 9, 0, y + 9, ['#6b4a4a', '#3c2a2e']), OUT, 1);
  for (let i = 0; i < 6; i++) { const xx = x - 24 + i * 9.5; box(c, xx, y - 5, 4, 10, 1, lg(c, 0, y - 5, 0, y + 5, ['#ffe08a', '#ff6a1f'])); circ(c, xx + 2, y, 7, 'rgba(255,120,40,.12)'); }
  box(c, x + 18, y - 26, 7, 18, 1, '#4a3a3e', OUT, .8);
}
function streetLamp(c, x, y) { circ(c, x, y, 20, rg(c, x, y, 1, 20, ['rgba(255,214,120,.45)', 'rgba(255,170,60,0)'])); circ(c, x, y, 3, '#fff3c4', '#5a5a66', 1); }
function tuft(c, x, y, R) { for (let i = 0; i < 4; i++) line(c, [[x + i * 2 - 3, y + 3], [x + i * 2 - 3 + (R() - .5) * 4, y - 4]], ['#5a8f5a', '#7ab06a'][i % 2], 1.3); }

// Kleine Vorschaubilder für Menüs
function towerThumb(k) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 120;
  const c = cv.getContext('2d'); c.scale(120 / 50, 120 / 50); c.translate(25, 27);
  dSpr(c, TSPR[k + '_base'], 0, 0);
  drawTowerTop(c, { type: k, ang: -0.6, fire: 0 }, 0, 0, 1, false);
  return cv.toDataURL();
}
function enemyThumb(k) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 120;
  const c = cv.getContext('2d'); c.scale(120 / 56, 120 / 56); c.translate(28, 28);
  if (ESPR[k]) dSpr(c, ESPR[k], 0, 0, 1.6);
  else if (k === 'drohne') { c.scale(1.6, 1.6); drawDrone(c, 0, 0, 1); }
  else if (k === 'birne') drawBall(c, 0, 4, 18, 0);
  else if (k === 'raupe') { c.scale(.85, .85); drawDozer(c, 0, 0, Math.PI / 2, 0); }
  return cv.toDataURL();
}
const COAL_SVG = '<svg class="coal" viewBox="0 0 32 32"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a5e6b"/><stop offset="1" stop-color="#14151a"/></linearGradient></defs><path d="M4 20 9 9l9-3 9 7 1 9-8 6-11-1z" fill="url(#cg)" stroke="#0a0a0d" stroke-width="1.5" stroke-linejoin="round"/><path d="M9 9l5 7 4-10M14 16l-10 4M14 16l6 12M14 16l13-3" stroke="#3b3e48" stroke-width="1.2" fill="none"/><path d="M10 11l3 4 3-7z" fill="#9aa3b5" opacity=".8"/><circle cx="23" cy="14" r="1.6" fill="#fff" opacity=".7"/></svg>';
const MARKE_SVG = '<svg class="coal" viewBox="0 0 32 32"><defs><radialGradient id="mg" cx=".35" cy=".3"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#e9b83a"/><stop offset="1" stop-color="#9a6a12"/></radialGradient></defs><circle cx="16" cy="16" r="13" fill="url(#mg)" stroke="#6b4a0a" stroke-width="1.5"/><circle cx="16" cy="16" r="9.5" fill="none" stroke="#7a5512" stroke-width="1"/><circle cx="16" cy="6.5" r="1.6" fill="#6b4a0a"/><text x="16" y="21" text-anchor="middle" font-size="11" font-weight="900" fill="#6b4a0a" font-family="sans-serif">GA</text></svg>';

function drawDozerCol(c, x, y, ang, t, col, sc) {
  c.save(); c.translate(x, y); c.scale(sc, sc); c.rotate(ang - Math.PI / 2);
  ell(c, 3, 4, 26, 30, 'rgba(0,0,0,.25)');
  box(c, -22, -20, 9, 40, 3, '#2d2d33', OUT, 1); box(c, 13, -20, 9, 40, 3, '#2d2d33', OUT, 1);
  c.fillStyle = '#55555d'; for (let i = 0; i < 8; i++) { const yy = -20 + ((i * 5 + t * 30) % 40); c.fillRect(-22, yy, 9, 1.5); c.fillRect(13, yy, 9, 1.5); }
  box(c, -14, -18, 28, 34, 4, lg(c, -14, 0, 14, 0, [shade(col, .3), col, shade(col, -.3)]), OUT, 1.2);
  box(c, -9, -6, 18, 15, 3, lg(c, 0, -6, 0, 9, ['#3a3a44', '#1c1c22']), OUT, 1); box(c, -6, -3, 12, 5, 1.5, '#8fd3ff');
  box(c, -26, 19, 52, 7, 2, lg(c, 0, 19, 0, 26, ['#c8ccd3', '#7a7f88']), OUT, 1.2);
  c.restore();
}

"use strict";
// ================= Figuren-Baukasten =================
function hatDraw(c, r, h, col) {
  const top = -r * .38;
  switch (h) {
    case 'cap': cap(c, r, shade(col, -.15)); break;
    case 'helmet': c.beginPath(); c.arc(0, top, r * .62, Math.PI, 0); c.closePath(); c.fillStyle = lg(c, 0, -r, 0, top, ['#fff27a', '#ffcc00']); c.fill(); c.strokeStyle = OUT; c.lineWidth = .9; c.stroke(); ell(c, 0, top, r * .7, r * .14, '#e0a800', OUT, .7); circ(c, 0, -r * .72, r * .2, '#fffbe0', '#9a7b00', .7); break;
    case 'hard': c.beginPath(); c.arc(0, top, r * .62, Math.PI, 0); c.closePath(); c.fillStyle = lg(c, 0, -r, 0, top, ['#ffffff', '#d9dde3']); c.fill(); c.strokeStyle = OUT; c.lineWidth = .9; c.stroke(); ell(c, 0, top, r * .74, r * .14, '#c9cdd4', OUT, .7); line(c, [[0, -r * .98], [0, top]], 'rgba(0,0,0,.2)', 1.2); break;
    case 'helmet2': c.beginPath(); c.ellipse(0, top - r * .05, r * .64, r * .5, 0, Math.PI, 0); c.closePath(); c.fillStyle = lg(c, 0, -r, 0, top, [shade(col, .4), col]); c.fill(); c.strokeStyle = OUT; c.lineWidth = .9; c.stroke(); for (const x of [-.25, 0, .25]) line(c, [[x * r, -r * .78], [x * r * 1.2, -r * .5]], 'rgba(255,255,255,.6)', 1); break;
    case 'helmet3': circ(c, 0, -r * .3, r * .68, 'rgba(200,230,255,.35)', 'rgba(255,255,255,.8)', 1.2); circ(c, -r * .25, -r * .55, r * .12, 'rgba(255,255,255,.7)'); break;
    case 'beanie': c.beginPath(); c.arc(0, top, r * .6, Math.PI, 0); c.closePath(); c.fillStyle = lg(c, 0, -r, 0, top, [shade(col, .3), col]); c.fill(); c.strokeStyle = OUT; c.lineWidth = .9; c.stroke(); box(c, -r * .62, top - r * .12, r * 1.24, r * .2, 2, shade(col, -.2)); break;
    case 'tophat': box(c, -r * .4, -r * 1.35, r * .8, r * .72, 2, lg(c, 0, -r * 1.35, 0, -r * .6, ['#3c3c48', '#101014']), OUT, .9); c.fillStyle = col; c.fillRect(-r * .4, -r * .8, r * .8, r * .12); ell(c, 0, -r * .63, r * .66, r * .12, '#16161b', OUT, .7); break;
    case 'hair': c.beginPath(); c.arc(0, -r * .38, r * .6, Math.PI * 1.02, Math.PI * 1.98); c.quadraticCurveTo(r * .2, -r * .6, -r * .55, -r * .4); c.closePath(); c.fillStyle = col === '#1c1c24' ? '#2a1b10' : '#5a3a20'; c.fill(); break;
    case 'bald': circ(c, -r * .15, -r * .62, r * .12, 'rgba(255,255,255,.55)'); break;
    case 'grad': box(c, -r * .72, -r * .92, r * 1.44, r * .22, 1, '#1c1c24', OUT, .7); box(c, -r * .35, -r * .74, r * .7, r * .28, 1, '#2a2a33'); line(c, [[r * .5, -r * .82], [r * .65, -r * .45]], '#ffc21a', 1.4); break;
    case 'chef': for (const [x, y, s] of [[-.3, -.85, .3], [.3, -.85, .3], [0, -1.0, .34]]) circ(c, x * r, y * r, s * r, '#fff', 'rgba(0,0,0,.2)', .6); box(c, -r * .45, -r * .78, r * .9, r * .3, 2, '#fff', 'rgba(0,0,0,.2)', .6); break;
    case 'party': c.beginPath(); c.moveTo(-r * .38, -r * .7); c.lineTo(r * .05, -r * 1.55); c.lineTo(r * .42, -r * .7); c.closePath(); c.fillStyle = lg(c, 0, -r * 1.5, 0, -r * .7, ['#ffe14d', '#ff3ea5']); c.fill(); c.strokeStyle = OUT; c.lineWidth = .8; c.stroke(); circ(c, r * .05, -r * 1.58, r * .14, '#4fd1c5'); break;
    case 'santa': c.beginPath(); c.moveTo(-r * .55, -r * .62); c.quadraticCurveTo(r * .1, -r * 1.6, r * .7, -r * 1.05); c.lineTo(r * .5, -r * .62); c.closePath(); c.fillStyle = '#d7263d'; c.fill(); c.strokeStyle = OUT; c.lineWidth = .8; c.stroke(); box(c, -r * .62, -r * .72, r * 1.24, r * .2, 3, '#fff'); circ(c, r * .72, -r * 1.05, r * .15, '#fff'); break;
    case 'crown': c.beginPath(); c.moveTo(-r * .45, -r * .62); c.lineTo(-r * .45, -r * 1.05); c.lineTo(-r * .2, -r * .82); c.lineTo(0, -r * 1.15); c.lineTo(r * .2, -r * .82); c.lineTo(r * .45, -r * 1.05); c.lineTo(r * .45, -r * .62); c.closePath(); c.fillStyle = lg(c, 0, -r * 1.1, 0, -r * .6, ['#fff3a8', '#ffb703']); c.fill(); c.strokeStyle = '#8a5a00'; c.lineWidth = .8; c.stroke(); circ(c, 0, -r * .78, r * .08, '#e8457f'); break;
    case 'ears': for (const s of [-1, 1]) ell(c, s * r * .42, -r * .78, r * .16, r * .28, shade(col, -.1), OUT, .7, s * .3); break;
    case 'comb': for (const x of [-.15, 0, .15]) circ(c, x * r, -r * .88, r * .14, '#e23b3b'); circ(c, 0, -r * .1, r * .1, '#ffb703'); break;
    case 'feather': cap(c, r, '#2a6a3a'); line(c, [[r * .3, -r * .7], [r * .65, -r * 1.25]], '#fff', 2.2); break;
    case 'horns': for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * r * .3, -r * .7); c.quadraticCurveTo(s * r * .7, -r * .95, s * r * .55, -r * 1.25); c.lineTo(s * r * .42, -r * .72); c.closePath(); c.fillStyle = '#f2e6c8'; c.fill(); c.strokeStyle = OUT; c.lineWidth = .6; c.stroke(); } break;
    case 'leaf': for (let i = 0; i < 5; i++) ell(c, (i - 2) * r * .22, -r * .82 - Math.abs(i - 2) * -r * .05, r * .14, r * .24, '#3fc24a', OUT, .5, (i - 2) * .4); break;
    case 'hood': c.beginPath(); c.arc(0, -r * .3, r * .66, Math.PI * .9, Math.PI * 2.1); c.fillStyle = shade(col, -.1); c.fill(); c.strokeStyle = OUT; c.lineWidth = .9; c.stroke(); break;
    case 'hat2': ell(c, 0, -r * .62, r * .78, r * .16, '#4a3a2a', OUT, .7); box(c, -r * .38, -r * 1.05, r * .76, r * .46, 4, '#5a4632', OUT, .7); c.fillStyle = '#2a1b10'; c.fillRect(-r * .38, -r * .7, r * .76, r * .08); break;
    case 'bucket': c.beginPath(); c.moveTo(-r * .45, -r * .62); c.lineTo(-r * .35, -r * 1.02); c.lineTo(r * .35, -r * 1.02); c.lineTo(r * .45, -r * .62); c.closePath(); c.fillStyle = '#c9b88a'; c.fill(); c.strokeStyle = OUT; c.lineWidth = .7; c.stroke(); ell(c, 0, -r * .62, r * .7, r * .13, '#b8a678', OUT, .6); break;
    case 'headphones': c.beginPath(); c.arc(0, -r * .35, r * .62, Math.PI * 1.05, Math.PI * 1.95); c.strokeStyle = '#2c2c36'; c.lineWidth = 2; c.stroke(); for (const s of [-1, 1]) box(c, s * r * .62 - r * .14, -r * .5, r * .28, r * .38, 2, '#e23b3b', OUT, .6); break;
    case 'beekeeper': ell(c, 0, -r * .62, r * .8, r * .16, '#f2efe0', OUT, .7); box(c, -r * .4, -r * 1.0, r * .8, r * .4, 4, '#f2efe0', OUT, .7); c.fillStyle = 'rgba(40,40,40,.25)'; c.fillRect(-r * .6, -r * .6, r * 1.2, r * .5); break;
    case 'antenna': line(c, [[0, -r * .85], [0, -r * 1.3]], '#6b6f7a', 1.4); circ(c, 0, -r * 1.35, r * .12, '#ff3b3b'); break;
    case 'tusks': for (const s of [-1, 1]) { c.beginPath(); c.moveTo(s * r * .14, -r * .05); c.quadraticCurveTo(s * r * .38, -r * .1, s * r * .32, -r * .42); c.strokeStyle = '#fff'; c.lineWidth = 1.6; c.stroke(); } circ(c, 0, -r * .12, r * .16, '#d98a8a', OUT, .5); break;
  }
}
const ACC = {
  stick: ['club', 'club2', 'staff', 'baton', 'broom', 'rod', 'kite', 'shovel', 'sword', 'leash', 'brush', 'ladle', 'tongs', 'hammer', 'wrench', 'key', 'paddle'],
  rect: ['bag', 'box', 'basket', 'cart', 'bread', 'fries', 'tray', 'record', 'paper', 'sign', 'clipboard', 'book', 'laptop', 'briefcase', 'scanner', 'map', 'bucket2'],
  cyl: ['cup', 'candle', 'syringe', 'mic', 'flare', 'whistle', 'mask', 'antenna'],
  glow: ['lantern', 'bell', 'fire'], ball: ['ball', 'snowball'], feet: ['skates', 'board'], machine: ['mower', 'leafblower']
};
const ACC_COL = { club: '#7a5230', club2: '#c8ccd3', staff: '#8a6a4a', baton: '#f2f2f2', broom: '#c9a062', rod: '#6b4a2a', kite: '#ff3ea5', shovel: '#9aa3ad', sword: '#d9e1ea', leash: '#e23b3b', brush: '#ff6a4d', ladle: '#c8ccd3', tongs: '#9aa3ad', hammer: '#6b6f7a', wrench: '#9aa3ad', key: '#ffc21a', paddle: '#ffb703',
  bag: '#ff6ab0', box: '#c9a062', basket: '#b5874a', cart: '#3d5a9e', bread: '#e0a85a', fries: '#e23b3b', tray: '#9aa3ad', record: '#1c1c24', paper: '#fff', sign: '#fff3c4', clipboard: '#9a6a3a', book: '#3d5a9e', laptop: '#c8ccd3', briefcase: '#7a4a25', scanner: '#2c2c36', map: '#f2e6c8', bucket2: '#4fc3f7',
  cup: '#fff', candle: '#fff3c4', syringe: '#d9f2ff', mic: '#2c2c36', flare: '#ff3a1f', whistle: '#c8ccd3', mask: '#5a6b4a', antenna: '#9aa3ad', lantern: '#ffd84a', bell: '#c99a2e', fire: '#ff6a1f', ball: '#fff', snowball: '#f2f8ff', skates: '#ff3ea5', board: '#7a5230', mower: '#e23b3b', leafblower: '#ff8a1f', flag: '#ffc21a', flowers: '#e8457f', guitar: '#c97a3a', camera: '#2c2c36', telescope: '#3d5a9e' };
function accDraw(c, r, a, col) {
  if (!a || a === 'none') return;
  const k = Object.keys(ACC).find(k => ACC[k].includes(a)) || a, cc = ACC_COL[a] || '#9aa3ad';
  const x = r * .78, y = r * .35;
  switch (k) {
    case 'stick': line(c, [[x, y + r * .4], [x + r * .2, y - r * .7]], cc, 2); if (a === 'paddle' || a === 'shovel') ell(c, x + r * .22, y - r * .78, r * .14, r * .26, cc, OUT, .6); if (a === 'kite') { c.beginPath(); c.moveTo(x + r * .2, y - r * 1.3); c.lineTo(x + r * .5, y - r * .9); c.lineTo(x + r * .2, y - r * .6); c.lineTo(x - r * .1, y - r * .9); c.closePath(); c.fillStyle = cc; c.fill(); } if (a === 'broom') box(c, x, y - r * .9, r * .4, r * .3, 1, '#c9a062'); break;
    case 'rect': box(c, x - r * .2, y - r * .1, r * .5, r * .55, 2, cc, OUT, .7); if (a === 'sign') { line(c, [[x + r * .05, y + r * .45], [x + r * .05, y + r * .8]], '#7a5230', 1.4); } break;
    case 'cyl': box(c, x - r * .1, y - r * .15, r * .26, r * .4, 1.5, cc, OUT, .6); if (a === 'flare') circ(c, x + r * .03, y - r * .3, r * .2, 'rgba(255,90,40,.8)'); break;
    case 'glow': circ(c, x, y, r * .45, rg(c, x, y, 1, r * .45, ['rgba(255,230,140,.7)', 'rgba(255,180,60,0)'])); circ(c, x, y, r * .2, cc, OUT, .6); break;
    case 'ball': circ(c, x, y + r * .1, r * .25, cc, OUT, .7); break;
    case 'feet': box(c, -r * .6, r * .95, r * 1.2, r * .18, 2, cc, OUT, .6); circ(c, -r * .4, r * 1.15, r * .09, '#333'); circ(c, r * .4, r * 1.15, r * .09, '#333'); break;
    case 'machine': box(c, x - r * .1, y + r * .1, r * .6, r * .4, 2, cc, OUT, .7); break;
    case 'flag': line(c, [[x, y + r * .4], [x, y - r * .9]], '#7a5230', 1.4); c.beginPath(); c.moveTo(x, y - r * .9); c.lineTo(x + r * .55, y - r * .72); c.lineTo(x, y - r * .5); c.closePath(); c.fillStyle = col; c.fill(); break;
    case 'flowers': for (let i = 0; i < 3; i++) circ(c, x + (i - 1) * r * .15, y - r * .1 - (i % 2) * r * .12, r * .12, ['#e8457f', '#ffe14d', '#b38cff'][i]); break;
    case 'guitar': ell(c, x, y + r * .15, r * .22, r * .28, cc, OUT, .6); line(c, [[x, y], [x + r * .1, y - r * .7]], '#5a3a20', 1.6); break;
    case 'camera': box(c, x - r * .2, y - r * .1, r * .45, r * .32, 2, cc, OUT, .6); circ(c, x + r * .02, y + r * .06, r * .1, '#8fd3ff'); break;
    case 'telescope': line(c, [[x - r * .1, y + r * .3], [x + r * .35, y - r * .5]], cc, 3); break;
  }
}
function drawCharacter(c, r, look) {
  const col = look.col;
  if (look.hat === 'hood') chibi(c, r, col, { beforeHead: () => { } });
  chibi(c, r, col);
  hatDraw(c, r, look.hat, col);
  accDraw(c, r, look.acc, col);
}
function charSprite(type) {
  if (ESPR[type]) return ESPR[type];
  const d = ENEMIES[type]; if (!d || !d.look) return null;
  const r = d.boss ? 20 : d.r, size = Math.ceil(r * 3.2);
  ESPR[type] = mkSpr(size, c => drawCharacter(c, r, d.look));
  return ESPR[type];
}

// ================= Boss-Fahrzeuge =================
function drawBus(c, x, y, ang, col, t) {
  c.save(); c.translate(x, y); c.rotate(ang - Math.PI / 2);
  ell(c, 3, 4, 20, 32, 'rgba(0,0,0,.25)');
  box(c, -16, -28, 32, 56, 6, lg(c, -16, 0, 16, 0, [shade(col, .3), col, shade(col, -.3)]), OUT, 1.2);
  box(c, -12, 14, 24, 9, 3, '#8fd3ff', OUT, .8);
  for (let i = -18; i < 10; i += 8) { box(c, -15, i, 4, 6, 1, '#cfefff'); box(c, 11, i, 4, 6, 1, '#cfefff'); }
  box(c, -10, -20, 20, 26, 3, shade(col, .15));
  circ(c, -10, 25, 2.2, '#fff8c4'); circ(c, 10, 25, 2.2, '#fff8c4');
  c.restore();
}
function drawTrain(c, x, y, ang, col, t) {
  c.save(); c.translate(x, y); c.rotate(ang - Math.PI / 2);
  ell(c, 3, 4, 18, 32, 'rgba(0,0,0,.25)');
  box(c, -14, -26, 28, 50, 5, lg(c, -14, 0, 14, 0, [shade(col, .3), col, shade(col, -.4)]), OUT, 1.2);
  circ(c, 0, 14, 9, lg(c, 0, 5, 0, 23, ['#4a4a55', '#1c1c22']), OUT, 1);
  box(c, -4, 18, 8, 9, 2, '#2c2c36');
  box(c, -12, -24, 24, 14, 3, '#2c2c36'); box(c, -8, -21, 16, 7, 2, '#8fd3ff');
  circ(c, 0, 27, 3, '#fff8c4');
  c.restore();
  if (Math.random() < .3) G.parts.push({ x: x + rnd(-4, 4), y: y + rnd(-4, 4), vx: rnd(-10, 10), vy: -20, life: .8, max: .8, col: 'rgba(230,230,240,.7)', s: 6 });
}
function drawCrane(c, x, y, col, t) {
  ell(c, x, y + 14, 22, 8, 'rgba(0,0,0,.25)');
  box(c, x - 16, y - 4, 32, 18, 4, lg(c, x, y - 4, x, y + 14, [shade(col, .25), col]), OUT, 1.2);
  box(c, x - 18, y + 8, 36, 8, 3, '#2d2d33');
  const a = Math.sin(t * .8) * .4;
  const ex = x + Math.cos(-1.2 + a) * 44, ey = y + Math.sin(-1.2 + a) * 44;
  line(c, [[x, y], [ex, ey]], shade(col, -.3), 6); line(c, [[x, y], [ex, ey]], col, 4);
  line(c, [[ex, ey], [ex, ey + 18]], '#555', 1.2); box(c, ex - 6, ey + 18, 12, 8, 2, '#8a8f99', OUT, .8);
}
function drawUfo(c, x, y, col, t) {
  ell(c, x, y + 20, 18, 5, 'rgba(0,0,0,.25)');
  circ(c, x, y + 4, 26, rg(c, x, y + 4, 2, 26, ['rgba(150,240,255,.25)', 'rgba(150,240,255,0)']));
  ell(c, x, y + 2, 26, 9, lg(c, x, y - 7, x, y + 11, [shade(col, .4), col, shade(col, -.4)]), OUT, 1.2);
  ell(c, x, y - 5, 12, 10, 'rgba(180,240,255,.75)', 'rgba(255,255,255,.8)', 1);
  for (let i = 0; i < 6; i++) { const a = t * 3 + i * TAU / 6; circ(c, x + Math.cos(a) * 19, y + 3 + Math.sin(a) * 4, 2.2, i % 2 ? '#ffe14d' : '#ff3ea5'); }
}
function drawBoat(c, x, y, ang, col, t) {
  c.save(); c.translate(x, y); c.rotate(ang - Math.PI / 2);
  ell(c, 0, 0, 22, 30, 'rgba(120,200,255,.25)');
  c.beginPath(); c.moveTo(0, 30); c.quadraticCurveTo(17, 10, 15, -22); c.lineTo(-15, -22); c.quadraticCurveTo(-17, 10, 0, 30); c.closePath();
  c.fillStyle = lg(c, -15, 0, 15, 0, [shade(col, .3), col, shade(col, -.3)]); c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.2; c.stroke();
  box(c, -9, -12, 18, 18, 4, '#fff', OUT, .8); box(c, -6, -9, 12, 5, 1.5, '#8fd3ff');
  c.restore();
  if (Math.random() < .25) G.parts.push({ x: x + rnd(-8, 8), y: y + rnd(-8, 8), vx: rnd(-15, 15), vy: rnd(-15, 15), life: .6, max: .6, col: 'rgba(200,240,255,.8)', s: 3 });
}

// ================= Themen =================
const THEMES = {
  zeche:   { base: 0, path: 'rails', edge: '#7c6a54', bed: '#bba98d', fleck: '#9c8a70' },
  rails:   { base: 0, path: 'rails', edge: '#6b5a4a', bed: '#a89a88', fleck: '#8a7a6a' },
  tagebau: { base: 1, path: 'dirt', edge: '#b8793c', bed: '#f1d39a', fleck: '#d8b077' },
  dusk:    { base: 2, path: 'cobble', edge: '#3f4152', bed: '#8d90a1', fleck: '#6d7083', st: ['#a3a6b6', '#7e8193'] },
  city:    { base: 0, path: 'cobble', edge: '#6a6f7d', bed: '#b9bcc6', fleck: '#9a9eab', st: ['#c9ccd6', '#a2a6b3'] },
  night:   { base: 0, path: 'cobble', edge: '#2a2a44', bed: '#5a5a7a', fleck: '#46466a', st: ['#6d6d92', '#545478'] },
  winter:  { base: 0, path: 'cobble', edge: '#8a9aaa', bed: '#dfe8f0', fleck: '#c5d2de', st: ['#eef4fa', '#cfdbe6'] },
  park:    { base: 0, path: 'dirt', edge: '#b59a6a', bed: '#e8d7a8', fleck: '#cdb98a' },
  lake:    { base: 0, path: 'wood', edge: '#7a5230', bed: '#c9935a', fleck: '#a8753f' },
  campus:  { base: 0, path: 'asphalt', edge: '#5a5e66', bed: '#7d828c', fleck: '#6b7079' }
};
function paintBg(c, L, slots) {
  const T = THEMES[L.th] || THEMES.city, R = rng(31 + L.id * 7), paths = L.paths;
  const free = (x, y, m) => pathDist(paths, x, y) > m && slots.every(s => Math.hypot(s[0] - x, s[1] - y) > 26) && Math.hypot(L.base.x - x, L.base.y - y) > 60;
  const th = L.th;
  // Boden
  const G0 = { zeche: ['#8fd06a', '#6dbb55', '#58a347'], park: ['#9be07a', '#74c95c', '#5aae48'], lake: ['#8fd06a', '#6dbb55', '#4f9a3c'], city: ['#cfd3da', '#b9bec8', '#a9aeb9'], campus: ['#e3e1dc', '#d2cfc8', '#bfbbb3'], night: ['#2d2752', '#26305a', '#1c2440'], winter: ['#f4f8fc', '#e3edf6', '#d3e1ee'], rails: ['#b3a690', '#9f927c', '#8a7e6a'], tagebau: null, dusk: ['#4a3f6b', '#39506a', '#2f4a52'] }[th];
  if (th === 'tagebau') {
    const cols = ['#f3c97f', '#e9b066', '#dc9a52', '#cf8644', '#e3a65c', '#f0c178', '#d79250', '#c97d3d'];
    for (let i = 0; i < 9; i++) { const y0 = i * 82 - 20; c.beginPath(); c.moveTo(0, y0); for (let x = 0; x <= W; x += 20) c.lineTo(x, y0 + Math.sin(x * .02 + i) * 10); c.lineTo(W, y0 + 120); c.lineTo(0, y0 + 120); c.closePath(); c.fillStyle = lg(c, 0, y0, 0, y0 + 90, [shade(cols[i % 8], .12), cols[i % 8]]); c.fill(); }
  } else { c.fillStyle = lg(c, 0, 0, W, H, G0); c.fillRect(0, 0, W, H); }
  const speck = { zeche: ['#7fc65f', '#64b04c', '#9bd975'], park: ['#8ad66a', '#6cc254', '#b0e88a'], lake: ['#7fc65f', '#64b04c', '#9bd975'], city: ['#c2c6ce', '#adb2bc', '#d9dce2'], campus: ['#d8d5cf', '#c6c2ba', '#ebe9e4'], night: ['rgba(120,100,200,.3)', 'rgba(60,40,120,.3)', 'rgba(255,80,200,.12)'], winter: ['#ffffff', '#dbe6f0', '#c8d8e8'], rails: ['#a89a84', '#8a7e6a', '#c2b6a0'], tagebau: ['rgba(140,80,30,.25)', 'rgba(255,240,200,.25)', 'rgba(120,70,30,.2)'], dusk: ['rgba(120,100,180,.25)', 'rgba(60,120,110,.3)', 'rgba(20,20,40,.3)'] }[th];
  for (let i = 0; i < 800; i++) { const col = speck[i % 3]; ell(c, R() * W, R() * H, .8 + R() * 2.4, .6 + R() * 1.4, col); }
  if (th === 'city' || th === 'campus') { c.strokeStyle = th === 'city' ? 'rgba(120,125,140,.25)' : 'rgba(160,150,135,.3)'; c.lineWidth = 1; for (let x = 0; x < W; x += 40) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } }
  if (th === 'lake') { // großes Wasser
    for (let i = 0; i < 3; i++) { const x = R() * W, y = R() * H; if (free(x, y, 70)) pond(c, x, y, () => .9); }
  }
  if (th === 'rails') for (let i = 0; i < 6; i++) { const y = 40 + R() * 620; if (pathDist(paths, W / 2, y) > 30) { line(c, [[0, y], [W, y]], 'rgba(90,80,70,.35)', 9); line(c, [[0, y - 3], [W, y - 3]], 'rgba(220,225,230,.5)', 1.2); line(c, [[0, y + 3], [W, y + 3]], 'rgba(220,225,230,.5)', 1.2); } }
  // Wahrzeichen
  let best = null, bd = 0;
  for (let y = 150; y <= 600; y += 10) for (let x = 60; x <= 340; x += 10) { const d = Math.min(pathDist(paths, x, y) - 22, pathDist(paths, x, y - 30) - 22, pathDist(paths, x, y - 60) - 16, ...slots.map(s => Math.min(Math.hypot(s[0] - x, s[1] - y), Math.hypot(s[0] - x, s[1] - y + 30)) - 18), Math.hypot(L.base.x - x, L.base.y - y) - 55, Math.hypot(L.base.x - x, L.base.y - 50 - y) - 40); if (d > bd) { bd = d; best = [x, y]; } }
  const lmBox = best && bd > 14 ? { x: best[0], y: best[1], s: Math.max(.6, Math.min(1.45, bd / 28, (best[0] - 4) / 54, (W - best[0] - 4) / 54, (best[1] - 6) / 128)) } : null;
  // Deko
  const deco = [];
  for (let i = 0; i < 300 && deco.length < 60; i++) {
    const x = 10 + R() * (W - 20), y = 10 + R() * (H - 20);
    if (lmBox && Math.hypot(x - lmBox.x, y - lmBox.y) < 48 * lmBox.s) continue;
    if (free(x, y, 28) && deco.every(d => Math.hypot(d.x - x, d.y - y) > 22)) deco.push({ x, y, k: R() });
  }
  deco.sort((a, b) => a.y - b.y);
  for (const d of deco) decoFor(c, th, d, R, free);
  if (lmBox) drawLandmark(c, L.lm, lmBox.x, lmBox.y, lmBox.s, th);
  drawPath(c, L);
  for (const p of paths) {
    const a = p.pts[0], b = p.pts[1];
    const ex = Math.max(14, Math.min(W - 14, a[0])), ey = Math.max(14, Math.min(H - 14, a[1]));
    c.save(); c.translate(ex, ey); c.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2);
    c.beginPath(); c.arc(0, 4, 24, Math.PI, 0); c.closePath(); c.fillStyle = th === 'night' ? '#3a3a5a' : '#6b4b33'; c.fill();
    c.beginPath(); c.arc(0, 6, 17, Math.PI, 0); c.closePath(); c.fillStyle = '#120d0a'; c.fill(); c.restore();
  }
  c.fillStyle = rg(c, W / 2, H / 2, H * .35, H * .75, ['rgba(0,0,0,0)', th === 'winter' ? 'rgba(60,90,130,.18)' : 'rgba(0,0,0,.28)']); c.fillRect(0, 0, W, H);
}
function decoFor(c, th, d, R, free) {
  const k = d.k, x = d.x, y = d.y;
  if (th === 'zeche' || th === 'park' || th === 'lake') {
    if (k < .5) tree(c, x, y, 9 + k * 10, R); else if (k < .62 && free(x, y, 46) && th === 'zeche') house(c, x, y, R);
    else if (k < .7 && th === 'park') bench(c, x, y); else if (k < .76 && th === 'zeche') heap(c, x, y, 16, '#4d4a4f', '#6dbb55'); else flowers(c, x, y, R);
  } else if (th === 'city') {
    if (k < .3) tree(c, x, y, 8 + k * 8, R); else if (k < .55 && free(x, y, 44)) house2(c, x, y, R); else if (k < .7) streetLamp(c, x, y); else if (k < .8) bench(c, x, y); else flowers(c, x, y, R);
  } else if (th === 'campus') {
    if (k < .35) tree(c, x, y, 8 + k * 8, R); else if (k < .55 && free(x, y, 46)) block(c, x, y, R); else if (k < .7) bench(c, x, y); else bike(c, x, y);
  } else if (th === 'night') {
    if (k < .35) neon(c, x, y, R); else if (k < .55) streetLamp(c, x, y); else if (k < .7 && free(x, y, 44)) house2(c, x, y, R, true); else tuft(c, x, y, R);
  } else if (th === 'winter') {
    if (k < .5) snowTree(c, x, y, 9 + k * 10); else if (k < .65) snowman(c, x, y); else if (k < .8) streetLamp(c, x, y); else circ(c, x, y, 4, '#fff');
  } else if (th === 'rails') {
    if (k < .3) tree(c, x, y, 8 + k * 8, R); else if (k < .5) signal(c, x, y); else rock(c, x, y, 3 + k * 6);
  } else if (th === 'tagebau') {
    if (k < .3) rock(c, x, y, 4 + k * 14); else if (k < .55) bush(c, x, y, R); else if (k < .64 && free(x, y, 50)) pond(c, x, y, R); else if (k < .74 && free(x, y, 40)) dumper(c, x, y, R); else rock(c, x, y, 3 + k * 6);
  } else {
    if (k < .25 && free(x, y, 56) && x > 34 && x < W - 34) ovens(c, x, y); else if (k < .5) heap(c, x, y, 16 + k * 20, '#2b2d35', '#4b6b4a'); else if (k < .7) streetLamp(c, x, y); else tuft(c, x, y, R);
  }
}
function bench(c, x, y) { ell(c, x + 2, y + 6, 11, 3, 'rgba(0,0,0,.2)'); box(c, x - 10, y - 3, 20, 6, 1.5, '#a8753f', OUT, .7); box(c, x - 10, y - 7, 20, 3, 1, '#8a5a2b'); }
function house2(c, x, y, R, night) {
  const w = 24 + R() * 10, h = 18 + R() * 6, cols = ['#e07a5f', '#f2cc8f', '#81b29a', '#8fb6d9', '#e8a0bf', '#c9a77c'];
  const col = cols[Math.floor(R() * cols.length)];
  ell(c, x + 4, y + h * .6, w * .6, h * .35, 'rgba(0,0,0,.22)');
  box(c, x - w / 2, y - h / 2, w, h, 2, lg(c, x, y - h / 2, x, y + h / 2, [shade(col, .2), col]), OUT, 1);
  line(c, [[x - w / 2, y], [x + w / 2, y]], 'rgba(0,0,0,.25)', 1.2);
  if (night) for (let i = 0; i < 3; i++) box(c, x - w / 2 + 4 + i * (w / 3), y - h / 2 + 3, 4, 4, 1, '#ffe08a');
}
function block(c, x, y, R) { const w = 30 + R() * 14, h = 20 + R() * 8; ell(c, x + 4, y + h * .6, w * .6, h * .35, 'rgba(0,0,0,.25)'); box(c, x - w / 2, y - h / 2, w, h, 1, lg(c, x, y - h / 2, x, y + h / 2, ['#c8c5be', '#9e9a92']), OUT, 1); for (let i = 0; i < 4; i++) c.fillStyle = '#6b8aa8', c.fillRect(x - w / 2 + 3 + i * (w - 6) / 4, y - h / 2 + 3, (w - 6) / 4 - 2, h - 6); }
function bike(c, x, y) { circ(c, x - 5, y, 3.5, null, '#2c2c36', 1.2); circ(c, x + 5, y, 3.5, null, '#2c2c36', 1.2); line(c, [[x - 5, y], [x, y - 4], [x + 5, y]], '#e23b3b', 1.2); }
function neon(c, x, y, R) { const col = ['#ff3ea5', '#4fd1c5', '#ffe14d', '#b38cff'][Math.floor(R() * 4)]; circ(c, x, y, 14, rg(c, x, y, 1, 14, [col + '66', 'rgba(0,0,0,0)'])); circ(c, x, y, 3, col); }
function snowTree(c, x, y, r) { ell(c, x + 3, y + r * .7, r * .9, r * .4, 'rgba(60,80,110,.2)'); for (const [dy, s] of [[r * .3, 1], [-r * .2, .75], [-r * .65, .5]]) { c.beginPath(); c.moveTo(x - r * s, y + dy); c.lineTo(x, y + dy - r * .8); c.lineTo(x + r * s, y + dy); c.closePath(); c.fillStyle = '#2f6b48'; c.fill(); c.beginPath(); c.moveTo(x - r * s * .7, y + dy - r * .25); c.lineTo(x, y + dy - r * .8); c.lineTo(x + r * s * .7, y + dy - r * .25); c.closePath(); c.fillStyle = '#fff'; c.fill(); } }
function snowman(c, x, y) { ell(c, x + 2, y + 9, 8, 3, 'rgba(60,80,110,.25)'); circ(c, x, y + 3, 7, '#fff', 'rgba(80,100,130,.4)', .8); circ(c, x, y - 6, 5, '#fff', 'rgba(80,100,130,.4)', .8); line(c, [[x, y - 6], [x + 4, y - 5]], '#ff8a1f', 1.4); }
function signal(c, x, y) { line(c, [[x, y + 8], [x, y - 10]], '#5a5e66', 2); box(c, x - 4, y - 18, 8, 10, 2, '#2c2c36'); circ(c, x, y - 15, 1.8, '#ff3b3b'); circ(c, x, y - 11, 1.8, '#3fc24a'); }
function drawPath(c, L) {
  const T = THEMES[L.th] || THEMES.city;
  c.lineJoin = 'round'; c.lineCap = 'round';
  for (const p of L.paths) { c.beginPath(); p.pts.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.strokeStyle = 'rgba(0,0,0,.18)'; c.lineWidth = 46; c.stroke(); c.strokeStyle = T.edge; c.lineWidth = 42; c.stroke(); }
  for (const p of L.paths) { c.beginPath(); p.pts.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.strokeStyle = T.bed; c.lineWidth = 35; c.stroke(); }
  const R = rng(5 + L.id);
  if (T.path !== 'asphalt' && T.path !== 'wood') for (const p of L.paths) for (let d = 0; d < p.total; d += 4) { const q = posAt(p, d), n = dirAt(p, d), o = (R() - .5) * 30; circ(c, q.x - n.y * o, q.y + n.x * o, .6 + R() * 1.3, R() < .5 ? T.fleck : shade(T.bed, .25)); }
  if (T.path === 'rails') {
    for (const p of L.paths) for (let d = 0; d < p.total; d += 12) { const q = posAt(p, d), n = dirAt(p, d); line(c, [[q.x - n.y * 12, q.y + n.x * 12], [q.x + n.y * 12, q.y - n.x * 12]], '#7a5230', 3.6, 'butt'); }
    for (const p of L.paths) for (const off of [-6.5, 6.5]) { const pts = []; for (let d = 0; d <= p.total; d += 3) { const q = posAt(p, d), n = dirAt(p, d); pts.push([q.x - n.y * off, q.y + n.x * off]); } line(c, pts.map(q => [q[0] + .8, q[1] + 1]), 'rgba(40,30,20,.5)', 2.6); line(c, pts, '#e8ecf1', 2.2); }
  } else if (T.path === 'dirt') {
    for (const p of L.paths) for (const off of [-8, 8]) for (let d = 0; d < p.total; d += 7) { const q = posAt(p, d), n = dirAt(p, d); circ(c, q.x - n.y * off, q.y + n.x * off, 2.3, 'rgba(150,100,50,.25)'); }
  } else if (T.path === 'cobble') {
    const st = T.st || ['#a3a6b6', '#7e8193'];
    for (const p of L.paths) for (let d = 0; d < p.total; d += 6.5) { const q = posAt(p, d), n = dirAt(p, d); for (let o = -13; o <= 13; o += 6.5) { const sh = (Math.floor(d / 6.5) % 2) * 3.2; box(c, q.x - n.y * (o + sh) - 2.6, q.y + n.x * (o + sh) - 2.6, 5.2, 5.2, 1.8, R() < .5 ? st[0] : st[1], 'rgba(30,30,40,.3)', .5); } }
  } else if (T.path === 'wood') {
    for (const p of L.paths) for (let d = 0; d < p.total; d += 7) { const q = posAt(p, d), n = dirAt(p, d); line(c, [[q.x - n.y * 16, q.y + n.x * 16], [q.x + n.y * 16, q.y - n.x * 16]], R() < .5 ? '#d9a46a' : '#c48a4f', 5.5, 'butt'); line(c, [[q.x - n.y * 16 + n.x * 3.2, q.y + n.x * 16 + n.y * 3.2], [q.x + n.y * 16 + n.x * 3.2, q.y - n.x * 16 + n.y * 3.2]], 'rgba(90,50,20,.45)', .8, 'butt'); }
  } else if (T.path === 'asphalt') {
    for (const p of L.paths) { const pts = []; for (let d = 0; d <= p.total; d += 4) { const q = posAt(p, d); pts.push([q.x, q.y]); } c.setLineDash([8, 8]); line(c, pts, 'rgba(255,255,255,.75)', 1.6, 'butt'); c.setLineDash([]); }
  }
}

// ================= Wahrzeichen =================
function drawLandmark(c, t, x, y, s, th) {
  c.save(); c.translate(x, y); c.scale(s, s);
  ell(c, 4, 26, 40, 10, 'rgba(0,0,0,.25)');
  const brick = ['#d3634a', '#9c3b28'], stone = ['#e2d6c4', '#a8987f'], conc = ['#d9d6cf', '#a9a59c'], glass = ['#9fd8ff', '#4f8fc0'];
  const bx = (x0, y0, w, h, cols, r = 2) => box(c, x0, y0, w, h, r, lg(c, 0, y0, 0, y0 + h, cols), OUT, 1.1);
  const win = (x0, y0, w, h, col = '#fff3b0') => box(c, x0, y0, w, h, 1, col);
  if (typeof LMR === 'function' && LMR(c, t)) { c.restore(); return; }
  if (lmPro(c, t)) { c.restore(); return; }
  const roofT = (x0, y0, w, h, col) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0 + w / 2, y0 - h); c.lineTo(x0 + w, y0); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = OUT; c.lineWidth = 1; c.stroke(); };
  switch (t) {
    case 'foerder': { const st = '#2f8a5a', sd = '#1d5a3a'; for (const [a, b] of [[[-18, 26], [-8, -40]], [[18, 26], [8, -40]], [[40, 26], [8, -32]]]) { line(c, [a, b], sd, 5); line(c, [a, b], st, 3.2); } for (const yy of [8, -10, -26]) line(c, [[-14 + (-yy) * .05, yy], [14 - (-yy) * .05, yy]], st, 2); for (const wx of [-6, 6]) { circ(c, wx, -46, 7.5, '#3a3e45', '#e6e8ec', 1.6); } bx(-28, 14, 56, 14, brick); break; }
    case 'malakow': bx(-20, -34, 40, 60, brick, 1); for (let i = -20; i < 20; i += 8) bx(i, -40, 5, 7, brick, 1); for (const yy of [-24, -8, 8]) { win(-12, yy, 6, 9, '#4a2a1a'); win(6, yy, 6, 9, '#4a2a1a'); } box(c, -6, 14, 12, 12, 6, '#3a2010'); break;
    case 'station': bx(-40, -6, 80, 32, ['#f0e6d2', '#c9b896']); c.beginPath(); c.moveTo(-44, -6); c.quadraticCurveTo(0, -40, 44, -6); c.closePath(); c.fillStyle = lg(c, 0, -30, 0, -6, glass); c.fill(); c.strokeStyle = OUT; c.stroke(); for (let i = -36; i <= 30; i += 11) win(i, 4, 7, 14, '#8fd3ff'); box(c, -10, 8, 20, 18, 2, '#5a6b8a'); circ(c, 0, -14, 5, '#fff', OUT, .8); break;
    case 'school': bx(-38, -18, 76, 44, brick); roofT(-42, -18, 84, 20, '#6b2f24'); for (let i = -32; i <= 26; i += 12) { win(i, -10, 7, 9); win(i, 6, 7, 9); } box(c, -7, 10, 14, 16, 2, '#5a3a20'); circ(c, 0, -26, 5, '#fff', OUT, .8); line(c, [[0, -26], [0, -29]], '#222', 1); line(c, [[0, -26], [2.5, -26]], '#222', 1); break;
    case 'bar': for (let i = 0; i < 3; i++) { const xx = -28 + i * 28; ell(c, xx, 10, 10, 4, 'rgba(0,0,0,.2)'); c.beginPath(); c.moveTo(xx - 14, -4); c.lineTo(xx, -16); c.lineTo(xx + 14, -4); c.closePath(); c.fillStyle = ['#ff3ea5', '#4fd1c5', '#ffe14d'][i]; c.fill(); line(c, [[xx, -4], [xx, 10]], '#555', 1.5); circ(c, xx, 10, 6, '#7a5230', OUT, .7); } for (let i = 0; i < 8; i++) circ(c, -36 + i * 10, -24 + Math.sin(i) * 3, 2, ['#ffe14d', '#ff3ea5', '#4fd1c5'][i % 3]); break;
    case 'parkpond': ell(c, 0, 6, 40, 20, lg(c, 0, -14, 0, 26, ['#8ff0ff', '#2f9fd0']), '#7a6a4a', 2); ell(c, -12, 2, 9, 3, 'rgba(255,255,255,.5)'); pigeon(c, 8, 6, 0, 0, 1.3); c.fillStyle = '#f2f2f2'; ell(c, 20, 12, 5, 3, '#fff', OUT, .5); circ(c, 24, 10, 2, '#fff'); break;
    case 'houses': for (let i = 0; i < 3; i++) { const xx = -36 + i * 26, col = ['#e07a5f', '#f2cc8f', '#81b29a'][i]; bx(xx, -12, 22, 36, [shade(col, .2), col]); roofT(xx - 2, -12, 26, 14, '#6b3a2a'); win(xx + 4, -4, 5, 6); win(xx + 13, -4, 5, 6); win(xx + 4, 8, 5, 6); } break;
    case 'townhall': bx(-40, -10, 80, 36, stone); bx(-9, -48, 18, 40, stone); roofT(-12, -48, 24, 14, '#4a6b5a'); circ(c, 0, -34, 5, '#fff', OUT, .8); for (let i = -34; i <= 28; i += 10) win(i, -2, 6, 10, '#6b8aa8'); drawBellShape(c, 30, 14, 8); break;
    case 'bell': drawBellShape(c, 0, 0, 24); break;
    case 'shops': for (let i = 0; i < 3; i++) { const xx = -40 + i * 27; bx(xx, -14, 25, 38, [['#ffd0d0', '#ffe8b0', '#d0f0ff'][i], ['#e8a0a0', '#e8c080', '#90c8e8'][i]]); for (let j = 0; j < 5; j++) box(c, xx + j * 5, -14, 5, 6, 0, j % 2 ? '#fff' : ['#e23b3b', '#3fc24a', '#2f8cf0'][i]); win(xx + 4, 0, 17, 12, '#cfefff'); } break;
    case 'theater': bx(-40, -18, 80, 44, ['#f6efe2', '#d8c9ae']); c.beginPath(); c.moveTo(-44, -18); c.lineTo(0, -34); c.lineTo(44, -18); c.closePath(); c.fillStyle = '#e8dcc6'; c.fill(); c.strokeStyle = OUT; c.stroke(); for (let i = -32; i <= 32; i += 16) box(c, i - 3, -14, 6, 36, 2, '#fff', OUT, .6); box(c, -8, 10, 16, 16, 2, '#8a1f2a'); break;
    case 'concert': bx(-40, -14, 80, 40, ['#f0ece4', '#cfc6b6']); bx(-20, -30, 40, 20, glass, 4); for (let i = 0; i < 5; i++) { c.font = '12px sans-serif'; c.fillStyle = '#3d5a9e'; c.fillText('♪', -30 + i * 14, -34 - (i % 2) * 6); } break;
    case 'cemetery': for (let i = 0; i < 6; i++) { const xx = -32 + (i % 3) * 30, yy = -12 + Math.floor(i / 3) * 24; box(c, xx - 5, yy - 10, 10, 14, 5, lg(c, 0, yy - 10, 0, yy + 4, ['#b9bcc6', '#7e8193']), OUT, .7); } tree(c, 30, -24, 10, () => .3); break;
    case 'church': bx(-28, -10, 56, 36, stone); bx(-9, -50, 18, 42, stone); c.beginPath(); c.moveTo(-11, -50); c.lineTo(0, -76); c.lineTo(11, -50); c.closePath(); c.fillStyle = '#4a6b5a'; c.fill(); c.strokeStyle = OUT; c.stroke(); line(c, [[0, -76], [0, -84]], '#ffc21a', 1.6); line(c, [[-3, -81], [3, -81]], '#ffc21a', 1.6); box(c, -5, 10, 10, 16, 5, '#5a3a20'); win(-4, -38, 8, 12, '#8fb6d9'); break;
    case 'museum': bx(-40, -8, 80, 34, conc); bx(-30, -22, 34, 16, ['#ff6a4d', '#c7341f']); bx(8, -30, 22, 24, ['#4fd1c5', '#21857c']); circ(c, 34, 0, 8, '#ffe14d', OUT, .8); break;
    case 'zoo': bx(-40, -6, 80, 32, ['#cfe8a8', '#9ac46a'], 6); for (let i = -36; i <= 36; i += 8) line(c, [[i, -6], [i, 26]], '#7a5230', 1.4); ell(c, -10, 10, 10, 7, '#c99a62', OUT, .8); circ(c, -1, 2, 4, '#c99a62', OUT, .8); line(c, [[14, 14], [18, -18]], '#e8b04a', 5); circ(c, 19, -20, 4, '#e8b04a', OUT, .7); break;
    case 'stonetower': bx(-12, -56, 24, 82, stone, 2); for (let i = -12; i < 12; i += 6) bx(i, -62, 4, 6, stone, 1); win(-3, -40, 6, 10, '#4a3a2a'); win(-3, -18, 6, 10, '#4a3a2a'); box(c, -5, 12, 10, 14, 5, '#4a3a2a'); break;
    case 'dome': bx(-36, -2, 72, 28, conc); c.beginPath(); c.arc(0, -2, 30, Math.PI, 0); c.closePath(); c.fillStyle = lg(c, 0, -32, 0, -2, ['#f2f6fa', '#aab6c4']); c.fill(); c.strokeStyle = OUT; c.stroke(); for (let i = 0; i < 6; i++) { const a = Math.PI + i * Math.PI / 5; line(c, [[0, -2], [Math.cos(a) * 30, -2 + Math.sin(a) * 30]], 'rgba(80,90,110,.25)', 1); } for (let i = 0; i < 5; i++) star(c, -30 + i * 15, -42 - (i % 2) * 6, 2.5, '#ffe14d'); break;
    case 'hill': c.beginPath(); c.moveTo(-46, 26); c.quadraticCurveTo(0, -46, 46, 26); c.closePath(); c.fillStyle = lg(c, 0, -30, 0, 26, ['#8fd06a', '#4f9a3c']); c.fill(); c.strokeStyle = OUT; c.stroke(); for (let i = -2; i <= 2; i++) line(c, [[i * 6, -10], [i * 6, -24]], '#6b6f7a', 2); break;
    case 'uni': for (let i = 0; i < 3; i++) { const xx = -40 + i * 28; bx(xx, -30 + i * 6, 24, 56 - i * 6, conc, 1); for (let j = 0; j < 5; j++) c.fillStyle = '#5a6b7a', c.fillRect(xx + 2, -26 + i * 6 + j * 10, 20, 4); } break;
    case 'audimax': c.beginPath(); c.moveTo(-40, 26); c.lineTo(-30, -16); c.quadraticCurveTo(0, -36, 30, -16); c.lineTo(40, 26); c.closePath(); c.fillStyle = lg(c, 0, -30, 0, 26, ['#d9d6cf', '#8a8780']); c.fill(); c.strokeStyle = OUT; c.stroke(); c.beginPath(); c.arc(0, -22, 18, Math.PI, 0); c.fillStyle = '#b8b5ae'; c.fill(); c.stroke(); break;
    case 'mensa': bx(-40, -12, 80, 38, conc, 2); win(-34, -4, 68, 12, '#8fd3ff'); for (let i = 0; i < 3; i++) { circ(c, -20 + i * 20, -22, 6, '#fff', OUT, .6); c.fillStyle = 'rgba(200,200,200,.6)'; circ(c, -20 + i * 20, -32, 3, 'rgba(230,230,230,.7)'); } break;
    case 'pagoda': ell(c, 0, 14, 40, 14, lg(c, 0, 0, 0, 28, ['#8ff0ff', '#2f9fd0']), OUT, 1); for (let i = 0; i < 3; i++) { const w = 34 - i * 8, yy = -4 - i * 16; c.beginPath(); c.moveTo(-w / 2 - 6, yy); c.quadraticCurveTo(0, yy - 12, w / 2 + 6, yy); c.closePath(); c.fillStyle = '#c7341f'; c.fill(); c.strokeStyle = OUT; c.stroke(); bx(-w / 2 + 4, yy, w - 8, 10, ['#f2cc8f', '#c9a062'], 1); } break;
    case 'highrise': c.beginPath(); c.ellipse(0, -40, 16, 6, 0, 0, TAU); c.fillStyle = '#cfe8ff'; c.fill(); bx(-16, -40, 32, 66, glass, 8); for (let j = 0; j < 7; j++) line(c, [[-16, -34 + j * 9], [16, -34 + j * 9]], 'rgba(255,255,255,.5)', 1); bx(-22, 16, 44, 10, ['#8a8f99', '#5a5e66'], 1); break;
    case 'subway': bx(-38, -4, 76, 30, ['#e8ecf1', '#b9bec8'], 4); box(c, -24, 2, 48, 18, 4, '#2c2c36'); box(c, -26, -18, 20, 16, 3, '#1d6ad0', OUT, .8); c.font = '900 13px Nunito,sans-serif'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText('U', -16, -6); break;
    case 'forest': for (const [dx, dy, r] of [[-26, 0, 14], [0, -14, 17], [24, 2, 14], [-6, 14, 12], [16, 18, 10]]) tree(c, dx, dy, r, () => .3); break;
    case 'lake': ell(c, 0, 6, 46, 22, lg(c, 0, -16, 0, 28, ['#8ff0ff', '#2f9fd0']), 'rgba(255,255,255,.6)', 2); for (const [dx, col] of [[-14, '#fff'], [14, '#ffd447']]) { c.beginPath(); c.moveTo(dx, 0); c.lineTo(dx, -22); c.lineTo(dx + 12, -2); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = OUT; c.lineWidth = .8; c.stroke(); box(c, dx - 8, 0, 18, 5, 2, '#c7341f', OUT, .6); } break;
    case 'boathouse': ell(c, 0, 22, 44, 10, lg(c, 0, 12, 0, 32, ['#8ff0ff', '#2f9fd0'])); bx(-36, -16, 72, 34, brick); c.beginPath(); c.moveTo(-40, -16); c.lineTo(0, -34); c.lineTo(40, -16); c.closePath(); c.fillStyle = '#5a3a2a'; c.fill(); c.strokeStyle = OUT; c.stroke(); for (const dx of [-22, 2]) box(c, dx, -4, 18, 22, 8, '#2a1b10'); break;
    case 'castle': ell(c, 0, 8, 48, 24, lg(c, 0, -14, 0, 30, ['#6fd0e8', '#2f8fb0'])); bx(-28, -20, 56, 36, stone); bx(-34, -32, 14, 48, stone, 1); bx(20, -32, 14, 48, stone, 1); for (const xx of [-34, 20]) roofT(xx - 2, -32, 18, 14, '#5a3a5a'); box(c, -7, 2, 14, 14, 7, '#3a2a1a'); line(c, [[-7, 16], [-7, 26]], '#7a5230', 3); line(c, [[7, 16], [7, 26]], '#7a5230', 3); break;
    case 'monastery': bx(-38, -10, 76, 36, ['#f2ead8', '#cdbf9e']); roofT(-42, -10, 84, 16, '#8a3a2a'); bx(-8, -40, 16, 32, ['#f2ead8', '#cdbf9e'], 1); roofT(-10, -40, 20, 14, '#8a3a2a'); line(c, [[0, -54], [0, -62]], '#333', 1.4); line(c, [[-3, -59], [3, -59]], '#333', 1.4); break;
    case 'tents': for (let i = 0; i < 3; i++) { const xx = -30 + i * 30, h = 34 - (i % 2) * 8; c.beginPath(); c.moveTo(xx - 18, 20); c.lineTo(xx, 20 - h); c.lineTo(xx + 18, 20); c.closePath(); c.fillStyle = lg(c, xx - 18, 0, xx + 18, 0, ['#fff', ['#e23b3b', '#2f8cf0', '#ffc21a'][i], '#fff']); c.fill(); c.strokeStyle = OUT; c.stroke(); circ(c, xx, 20 - h - 3, 2.5, ['#e23b3b', '#2f8cf0', '#ffc21a'][i]); } break;
    case 'observatory': bx(-26, -4, 52, 30, conc); c.beginPath(); c.ellipse(0, -16, 24, 12, -.4, 0, TAU); c.fillStyle = lg(c, 0, -28, 0, -4, ['#ffffff', '#b9bec8']); c.fill(); c.strokeStyle = OUT; c.stroke(); line(c, [[0, -16], [12, -30]], '#6b6f7a', 2); circ(c, 12, -30, 2.5, '#e23b3b'); break;
    case 'stadium': ell(c, 0, 4, 46, 28, lg(c, 0, -24, 0, 32, ['#5a7aa6', '#2a4a7a']), OUT, 1.2); ell(c, 0, 4, 34, 18, '#3fc24a', 'rgba(255,255,255,.7)', 1); line(c, [[0, -14], [0, 22]], 'rgba(255,255,255,.7)', 1); circ(c, 0, 4, 5, null, 'rgba(255,255,255,.7)', 1); for (const [dx, dy] of [[-44, -22], [44, -22], [-44, 26], [44, 26]]) { line(c, [[dx, dy], [dx, dy - 14]], '#9aa3ad', 1.6); box(c, dx - 4, dy - 18, 8, 4, 1, '#fffbe0'); } break;
    case 'coke': ovens(c, 0, 0); ovens(c, 0, 20); break;
    case 'factory': bx(-40, -10, 80, 36, ['#b9bcc6', '#7e8193']); for (let i = 0; i < 4; i++) { c.beginPath(); c.moveTo(-40 + i * 20, -10); c.lineTo(-30 + i * 20, -22); c.lineTo(-20 + i * 20, -10); c.closePath(); c.fillStyle = '#6b6f7a'; c.fill(); c.strokeStyle = OUT; c.stroke(); } bx(26, -48, 9, 40, brick, 1); circ(c, 30, -54, 6, 'rgba(220,220,230,.6)'); break;
    case 'hall': bx(-42, -14, 84, 40, ['#c7d2da', '#7e8a96']); c.beginPath(); c.moveTo(-46, -14); c.lineTo(0, -38); c.lineTo(46, -14); c.closePath(); c.fillStyle = '#5a6b7a'; c.fill(); c.strokeStyle = OUT; c.stroke(); for (let i = -36; i <= 30; i += 12) win(i, -6, 8, 24, '#8fd3ff'); break;
    case 'rollerhall': bx(-42, -14, 84, 40, ['#3a2a6a', '#1c1440']); for (let i = 0; i < 9; i++) circ(c, -36 + i * 9, -8, 2, ['#ff3ea5', '#4fd1c5', '#ffe14d'][i % 3]); c.font = '900 10px Nunito,sans-serif'; c.fillStyle = '#ffe14d'; c.textAlign = 'center'; c.fillText('★ ★ ★', 0, 10); break;
    case 'fountain': circ(c, 0, 6, 28, lg(c, 0, -22, 0, 34, ['#e2d6c4', '#a8987f']), OUT, 1.2); circ(c, 0, 6, 22, lg(c, 0, -16, 0, 28, ['#8ff0ff', '#2f9fd0'])); line(c, [[0, 6], [0, -16]], '#cfefff', 3); circ(c, 0, -18, 4, 'rgba(200,240,255,.8)'); break;
    case 'hospital': bx(-36, -24, 72, 50, ['#ffffff', '#cfd6de']); for (let i = -28; i <= 22; i += 12) for (let j = -16; j <= 10; j += 12) win(i, j, 7, 7, '#8fd3ff'); box(c, -8, -38, 16, 16, 2, '#e23b3b'); c.fillStyle = '#fff'; c.fillRect(-2, -35, 4, 10); c.fillRect(-5, -32, 10, 4); break;
    case 'stage': c.beginPath(); c.arc(0, 30, 46, Math.PI * 1.1, Math.PI * 1.9); c.strokeStyle = '#8a7a6a'; c.lineWidth = 6; c.stroke(); bx(-26, -18, 52, 24, ['#7a5230', '#4a3020']); box(c, -30, -34, 60, 18, 3, '#8a1f2a', OUT, 1); break;
    case 'mall': bx(-44, -14, 88, 36, ['#f2f2f2', '#c9cdd4']); box(c, -44, -18, 88, 6, 2, '#2f8cf0'); for (let i = -38; i <= 30; i += 14) win(i, -6, 10, 14, '#8fd3ff'); for (let i = 0; i < 4; i++) box(c, -36 + i * 20, 26, 12, 6, 2, ['#e23b3b', '#ffc21a', '#3fc24a', '#2f8cf0'][i]); break;
    case 'farm': bx(-34, -12, 40, 36, ['#d9534f', '#a33a37']); roofT(-38, -12, 48, 18, '#6b3a2a'); box(c, -24, 6, 20, 18, 2, '#fff', OUT, .7); circ(c, 22, 4, 12, lg(c, 22, -8, 22, 16, ['#ffe08a', '#e0a85a']), OUT, .8); break;
    case 'market': for (let i = 0; i < 3; i++) { const xx = -36 + i * 26; bx(xx, -6, 22, 26, ['#c9935a', '#8a5a2b']); roofT(xx - 3, -6, 28, 14, i % 2 ? '#d7263d' : '#2f6b48'); for (let j = 0; j < 4; j++) circ(c, xx + 3 + j * 5, -6, 1.5, ['#ffe14d', '#ff3ea5', '#4fd1c5'][j % 3]); } snowTree(c, 34, -12, 14); break;
    case 'rotunda': c.beginPath(); c.arc(0, 4, 30, 0, TAU); c.fillStyle = lg(c, 0, -26, 0, 34, ['#e8e0d0', '#a89a7f']); c.fill(); c.strokeStyle = OUT; c.stroke(); circ(c, 0, 4, 18, lg(c, 0, -14, 0, 22, ['#6a5ab0', '#2a1e5a'])); for (let i = 0; i < 6; i++) circ(c, Math.cos(i) * 10, 4 + Math.sin(i) * 10, 2, ['#ff3ea5', '#4fd1c5', '#ffe14d'][i % 3]); break;
    case 'bridge': ell(c, 0, 14, 48, 12, lg(c, 0, 2, 0, 26, ['#8ff0ff', '#2f9fd0'])); c.beginPath(); c.moveTo(-46, 6); c.quadraticCurveTo(0, -22, 46, 6); c.strokeStyle = '#c4482f'; c.lineWidth = 4; c.stroke(); box(c, -46, 2, 92, 6, 2, '#8a8f99', OUT, .8); for (let i = -36; i <= 36; i += 12) line(c, [[i, 2], [i, -8 + Math.abs(i) * .3]], '#c4482f', 1.4); break;
    case 'train': for (let i = -1; i <= 1; i++) line(c, [[-46, 18 + i * 3], [46, 18 + i * 3]], i ? '#e8ecf1' : '#7a5230', i ? 1.5 : 3); box(c, -36, -12, 50, 26, 6, lg(c, 0, -12, 0, 14, ['#3a3a44', '#16161b']), OUT, 1); bx(14, -24, 18, 38, ['#3a3a44', '#16161b'], 3); box(c, -30, -22, 8, 12, 2, '#2c2c36'); circ(c, -26, -30, 6, 'rgba(230,230,240,.7)'); for (const dx of [-26, -8, 22]) circ(c, dx, 14, 6, '#c4482f', OUT, 1); break;
    case 'mine': c.beginPath(); c.arc(0, 26, 36, Math.PI, 0); c.closePath(); c.fillStyle = '#3a2a1a'; c.fill(); c.beginPath(); c.arc(0, 26, 26, Math.PI, 0); c.closePath(); c.fillStyle = '#0c0806'; c.fill(); for (const dx of [-30, 30]) line(c, [[dx, 26], [dx * .8, -6]], '#8a5a2b', 4); line(c, [[-26, -6], [26, -6]], '#8a5a2b', 4); circ(c, 0, 6, 4, '#ffe08a'); circ(c, 0, 6, 12, 'rgba(255,220,120,.25)'); break;
    default: tree(c, 0, 0, 16, () => .3);
  }
  c.restore();
}
function drawBellShape(c, x, y, s) {
  c.beginPath(); c.moveTo(x - s * .5, y + s * .5); c.quadraticCurveTo(x - s * .55, y - s * .6, x, y - s * .65); c.quadraticCurveTo(x + s * .55, y - s * .6, x + s * .5, y + s * .5); c.closePath();
  c.fillStyle = lg(c, x - s * .5, 0, x + s * .5, 0, ['#8a6a2a', '#e0c070', '#7a5a1a']); c.fill(); c.strokeStyle = OUT; c.lineWidth = 1; c.stroke();
  ell(c, x, y + s * .5, s * .55, s * .12, '#5a4010', OUT, .8);
}
function landmarkThumb(a) {
  const cv = document.createElement('canvas'); cv.width = 180; cv.height = 140;
  const c = cv.getContext('2d'); c.scale(180 / 120, 140 / 94);
  const th = AREAS[a].th, bgc = { zeche: '#7cc45a', park: '#8ad66a', lake: '#6fbbd9', city: '#b9bec8', campus: '#d2cfc8', night: '#2d2752', winter: '#e3edf6', rails: '#9f927c', tagebau: '#e9b066', dusk: '#4a3f6b' }[th] || '#9ac46a';
  c.fillStyle = bgc; c.fillRect(0, 0, 120, 94);
  c.fillStyle = 'rgba(0,0,0,.12)'; c.fillRect(0, 80, 120, 14); drawLandmark(c, AREAS[a].lm, 60, 74, .52, th);
  return cv.toDataURL();
}

// ================= Wahrzeichen nach Recherche (Detail-Versionen) =================
function lmPro(c, t) {
  const brick = ['#d3634a', '#9c3b28'];
  const bx = (x0, y0, w, h, cols, r = 2) => box(c, x0, y0, w, h, r, lg(c, 0, y0, 0, y0 + h, cols), OUT, 1.1);
  const win = (x0, y0, w, h, col = '#fff3b0') => box(c, x0, y0, w, h, .8, col);
  switch (t) {
    case 'foerder': { // Deutsches Bergbau-Museum: grünes Doppelbock-Fördergerüst über dem Backstein-Museumsbau
      bx(-44, 6, 88, 22, brick, 2);
      for (let i = -40; i <= 34; i += 9) win(i, 11, 5, 12, '#f4e3b0');
      bx(-14, -4, 28, 12, ['#b8513b', '#8a3626'], 1);
      const g = '#3f9a5a', gd = '#22603a';
      for (const s of [-1, 1]) { line(c, [[s * 12, 0], [s * 5, -66]], gd, 5); line(c, [[s * 12, 0], [s * 5, -66]], g, 3.2); line(c, [[s * 30, 4], [s * 6, -58]], gd, 4); line(c, [[s * 30, 4], [s * 6, -58]], g, 2.6); }
      for (const yy of [-12, -26, -40, -54]) { const w = 11 - (-yy) * .1; line(c, [[-w, yy], [w, yy]], g, 1.8); line(c, [[-w, yy], [w * .9, yy - 14]], g, 1); }
      box(c, -14, -72, 28, 7, 2, lg(c, 0, -72, 0, -65, ['#58b874', '#2f7a4a']), OUT, 1);
      for (const wx of [-8, 8]) { circ(c, wx, -78, 7.5, null, '#e8ecf1', 2); line(c, [[wx - 7, -78], [wx + 7, -78]], '#e8ecf1', 1); line(c, [[wx, -85], [wx, -71]], '#e8ecf1', 1); }
      box(c, -6, -94, 12, 8, 2, '#3f9a5a', OUT, .8); line(c, [[0, -94], [0, -100]], '#ff3b3b', 1.4);
      return true;
    }
    case 'oldstation': { // alter Backstein-Bahnhof mit Uhr
      bx(-44, -10, 88, 34, ['#c96a4e', '#8e4430'], 1);
      c.beginPath(); c.moveTo(-48, -10); c.lineTo(-30, -24); c.lineTo(30, -24); c.lineTo(48, -10); c.closePath(); c.fillStyle = '#4a4e58'; c.fill(); c.strokeStyle = OUT; c.stroke();
      for (let i = -38; i <= 32; i += 10) box(c, i, -2, 6, 12, 3, '#f4e3b0');
      box(c, -8, 6, 16, 18, 8, '#3a2a1a'); circ(c, 0, -16, 5, '#fff', OUT, .8); line(c, [[0, -16], [0, -19]], '#222', 1); line(c, [[0, -16], [2.5, -16]], '#222', 1);
      for (let i = -1; i <= 1; i++) line(c, [[-50, 30 + i * 2.5], [50, 30 + i * 2.5]], i ? '#e8ecf1' : '#7a5230', i ? 1.2 : 2.5);
      return true;
    }
    case 'holland': { // Zeche Holland: Strebengerüst + kubischer Backsteinbau (Schupp/Kremmer)
      bx(-44, -6, 54, 32, brick, 1); for (let i = -40; i <= 4; i += 11) for (let j = -2; j <= 14; j += 10) { box(c, i, j, 8, 7, 0, '#2c2c36'); line(c, [[i + 4, j], [i + 4, j + 7]], '#9aa3ad', .8); }
      line(c, [[20, 26], [28, -56]], '#5a5e66', 5); line(c, [[20, 26], [28, -56]], '#c4482f', 3.2); line(c, [[44, 26], [30, -50]], '#c4482f', 3);
      for (const yy of [6, -14, -34]) line(c, [[21 + (26 - yy) * .1, yy], [42 - (26 - yy) * .17, yy]], '#c4482f', 1.6);
      circ(c, 29, -60, 8, null, '#e8ecf1', 2); line(c, [[21, -60], [37, -60]], '#e8ecf1', 1);
      return true;
    }
    case 'school': { // Neues Gymnasium: zwei verschränkte, abgerundete Ringe, Bänder aus Glas und rötlich-blauen Paneelen mit Buchstaben, ETFE-Kissendach
      const ring = (cx, cy, rx, ry, roof) => {
        ell(c, cx + 2, cy + 22, rx, ry * .5, 'rgba(0,0,0,.2)');
        for (let f = 0; f < 3; f++) {
          const y = cy + 14 - f * 9;
          ell(c, cx, y, rx, ry, f % 2 ? '#8fb3cf' : lg(c, cx - rx, 0, cx + rx, 0, ['#6a5a8e', '#9a5a7a', '#6a5a8e']), 'rgba(30,30,50,.6)', .9);
          ell(c, cx, y - 1.2, rx + 1.5, ry + 1, null, '#d9dde3', 1.4);
          if (f % 2 === 0) for (let k = -rx + 4; k < rx - 4; k += 4) circ(c, cx + k, y + ry * .62, .9, k % 8 ? '#ff9a3c' : '#c07ae0');
        }
        const top = cy - 13;
        ell(c, cx, top, rx, ry, roof === 'etfe' ? rg(c, cx - 5, top - 3, 1, rx, ['#ffffff', '#cfd6de', '#9aa3ad']) : '#3d4a5c', OUT, 1);
        if (roof === 'etfe') for (let i = 0; i < 18; i++) circ(c, cx + Math.cos(i * 2.4) * rx * .6 * ((i % 5) / 5 + .3), top + Math.sin(i * 2.4) * ry * .55 * ((i % 4) / 4 + .3), .9, 'rgba(120,130,140,.7)');
        else for (let i = -rx + 6; i < rx - 6; i += 6) line(c, [[cx + i, top - ry * .5], [cx + i, top + ry * .5]], '#8fd3ff', .7);
      };
      ring(16, 2, 24, 11, 'pv'); ring(-16, 4, 28, 13, 'etfe');
      box(c, -48, 10, 12, 14, 2, '#bfe6ff', OUT, .8);
      return true;
    }
    case 'station': { // Hauptbahnhof: weit auskragendes, gekrümmtes Vordach über dem Vorplatz, Glasfront
      bx(-46, -6, 92, 30, ['#e8e2d6', '#bdb4a2']);
      for (let i = -42; i <= 36; i += 8) win(i, 0, 6, 20, '#9fd0ef');
      c.beginPath(); c.moveTo(-50, -4); c.quadraticCurveTo(-30, -26, 0, -22); c.quadraticCurveTo(30, -26, 50, -4); c.lineTo(46, 2); c.quadraticCurveTo(28, -16, 0, -13); c.quadraticCurveTo(-28, -16, -46, 2); c.closePath();
      c.fillStyle = lg(c, 0, -26, 0, 2, ['#f6f6f6', '#a8b0ba']); c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.2; c.stroke();
      for (const x of [-30, -10, 10, 30]) line(c, [[x, -14], [x, 22]], '#6b6f7a', 1.6);
      return true;
    }
    case 'townhall': { // Rathaus: streng symmetrisch, heller Muschelkalk, Granitsockel, dunkles Schieferdach, Glocke davor
      bx(-46, -10, 92, 32, ['#efe3c8', '#cbb894']);
      box(c, -46, 18, 92, 6, 1, '#7a7f88', OUT, .8);
      c.beginPath(); c.moveTo(-50, -10); c.lineTo(-38, -28); c.lineTo(38, -28); c.lineTo(50, -10); c.closePath(); c.fillStyle = lg(c, 0, -28, 0, -10, ['#5a6270', '#343a44']); c.fill(); c.strokeStyle = OUT; c.stroke();
      for (let i = -42; i <= 36; i += 7) { win(i, -6, 4, 6, '#4a5a6e'); win(i, 4, 4, 6, '#4a5a6e'); }
      box(c, -7, 6, 14, 16, 6, '#5a3a20', OUT, .8); box(c, 18, -8, 14, 20, 1, '#e3d6b8', OUT, .8);
      drawBellShape(c, -30, 32, 12);
      return true;
    }
    case 'theater': { // Schauspielhaus: Backsteinbau mit Lisenen, verglastes Foyer
      bx(-46, -24, 92, 30, ['#b8583e', '#8a3a26']);
      for (let i = -42; i <= 42; i += 6) line(c, [[i, -24], [i, 6]], 'rgba(60,20,10,.45)', 1.6);
      box(c, -46, 6, 92, 18, 1, lg(c, 0, 6, 0, 24, ['#fff3c4', '#ffd88a']), OUT, 1);
      for (let i = -40; i <= 40; i += 10) line(c, [[i, 6], [i, 24]], '#7a5a3a', 1);
      c.font = '900 6px Nunito,sans-serif'; c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText('SCHAUSPIELHAUS', 0, -14);
      return true;
    }
    case 'concert': { // Musikforum: neugotische Marienkirche mit achteckigem Backsteinturm, links und rechts helle Saalbauten
      bx(-48, -6, 30, 30, ['#f2ece2', '#cfc4b0'], 1); bx(18, -2, 30, 26, ['#f2ece2', '#cfc4b0'], 1);
      bx(-18, -10, 36, 34, brick, 1); c.beginPath(); c.moveTo(-20, -10); c.lineTo(0, -24); c.lineTo(20, -10); c.closePath(); c.fillStyle = '#5a4a4a'; c.fill(); c.strokeStyle = OUT; c.stroke();
      for (const x of [-12, -2, 8]) { c.beginPath(); c.moveTo(x, 16); c.lineTo(x, 2); c.lineTo(x + 2.5, -2); c.lineTo(x + 5, 2); c.lineTo(x + 5, 16); c.closePath(); c.fillStyle = '#4f7aa8'; c.fill(); }
      bx(-6, -52, 12, 44, brick, 1); c.beginPath(); c.moveTo(-7, -52); c.lineTo(0, -74); c.lineTo(7, -52); c.closePath(); c.fillStyle = '#4a5a5a'; c.fill(); c.strokeStyle = OUT; c.stroke();
      win(-2, -44, 4, 8, '#2c2c36');
      return true;
    }
    case 'christus': { // Christuskirche: alter neugotischer Turm mit gemauertem Spitzhelm + moderner Backsteinsaal mit Faltdach
      bx(-44, -4, 60, 28, ['#c26a4e', '#8e4430'], 1);
      c.beginPath(); c.moveTo(-44, -4); for (let i = 0; i <= 10; i++) c.lineTo(-44 + i * 6, -4 - (i % 2 ? 10 : 2)); c.lineTo(16, -4); c.closePath(); c.fillStyle = '#7a3a2a'; c.fill(); c.strokeStyle = OUT; c.stroke();
      for (let i = -40; i < 14; i += 4) line(c, [[i, 2], [i, 22]], 'rgba(255,240,200,.35)', 1);
      bx(22, -40, 16, 64, ['#a89a88', '#7a6a58'], 1);
      c.beginPath(); c.moveTo(20, -40); c.lineTo(30, -84); c.lineTo(40, -40); c.closePath(); c.fillStyle = lg(c, 20, 0, 40, 0, ['#a87060', '#6a4030']); c.fill(); c.strokeStyle = OUT; c.stroke();
      win(27, -30, 6, 10, '#3a3a44'); win(27, -12, 6, 10, '#3a3a44'); line(c, [[30, -84], [30, -90]], '#ffc21a', 1.4);
      return true;
    }
    case 'exzenter': { // Exzenterhaus: runder Bunker, darauf drei ovale Glas-Pakete, jedes zu einer anderen Seite versetzt
      c.beginPath(); c.ellipse(0, 24, 18, 6, 0, 0, TAU); c.fillStyle = '#6b6f7a'; c.fill();
      box(c, -18, -2, 36, 26, 2, lg(c, -18, 0, 18, 0, ['#9aa0aa', '#c8ccd3', '#7a7f88']), OUT, 1.1);
      for (const [dx, y0] of [[-7, -30], [7, -58], [-3, -86]]) {
        box(c, dx - 20, y0, 40, 28, 12, lg(c, dx - 20, 0, dx + 20, 0, ['#7fc0e8', '#cfeeff', '#4f8fc0']), OUT, 1);
        for (let k = 1; k < 5; k++) line(c, [[dx - 19, y0 + k * 5.6], [dx + 19, y0 + k * 5.6]], 'rgba(255,255,255,.6)', .8);
      }
      return true;
    }
    case 'highrise': { // Hochhausscheibe (Hustadt / Uni-Viertel)
      bx(-18, -60, 36, 84, ['#e6e2da', '#b7b1a5'], 1);
      for (let j = -54; j < 20; j += 7) for (let i = -14; i < 14; i += 7) win(i, j, 5, 4, j % 14 ? '#8fb6d9' : '#ffe08a');
      bx(22, -20, 22, 44, ['#ffd0a0', '#e0a070'], 1); for (let j = -16; j < 20; j += 7) win(26, j, 14, 3, '#8fb6d9');
      return true;
    }
    case 'dome': { // Planetarium: Kuppel (einst weiß, heute moosgrün) auf kleinem Hügel, runder Umgang
      c.beginPath(); c.moveTo(-48, 26); c.quadraticCurveTo(0, 6, 48, 26); c.closePath(); c.fillStyle = '#6dbb55'; c.fill();
      ell(c, 0, 8, 34, 10, lg(c, 0, -2, 0, 18, ['#ece8dc', '#b9b2a0']), OUT, 1);
      for (let i = -30; i <= 30; i += 8) win(i - 2, 6, 4, 6, '#4a5a6e');
      c.beginPath(); c.arc(0, 2, 28, Math.PI, 0); c.closePath(); c.fillStyle = rg(c, -8, -18, 2, 30, ['#e9efe0', '#b7c9a0', '#8aa878']); c.fill(); c.strokeStyle = OUT; c.stroke();
      for (let i = 1; i < 4; i++) { c.beginPath(); c.ellipse(0, 2, 28 * i / 4, 28, 0, Math.PI, 0); c.strokeStyle = 'rgba(80,100,70,.3)'; c.lineWidth = .8; c.stroke(); }
      for (let i = 0; i < 4; i++) star(c, -36 + i * 24, -38 - (i % 2) * 8, 2.6, '#ffe14d');
      return true;
    }
    case 'observatory': { // Sternwarte: 40 m hohe weiße Traglufthalle (Radom) wie eine Kugel, daneben Antennen
      box(c, -30, 16, 60, 10, 2, '#c8ccd3', OUT, .8);
      circ(c, 0, -10, 30, rg(c, -10, -22, 2, 34, ['#ffffff', '#e3e8ee', '#b9c2cc']), OUT, 1.2);
      for (let i = -2; i <= 2; i++) { c.beginPath(); c.ellipse(0, -10, Math.abs(i) * 7 + .5, 30, 0, 0, TAU); c.strokeStyle = 'rgba(120,130,150,.25)'; c.lineWidth = .7; c.stroke(); }
      c.save(); c.translate(38, 6); c.rotate(-.5); ell(c, 0, 0, 10, 4, '#e8ecf1', OUT, .8); c.restore(); line(c, [[38, 8], [38, 24]], '#6b6f7a', 1.6);
      return true;
    }
    case 'hall': { // Jahrhunderthalle: mehrschiffige Industriehalle, verglaste Giebel, rötliche Pfeiler, Wasserturm
      for (let k = 0; k < 3; k++) { const x0 = -46 + k * 26; bx(x0, -8, 26, 32, ['#9aa6b0', '#6b7680'], 1); c.beginPath(); c.moveTo(x0, -8); c.lineTo(x0 + 13, -26); c.lineTo(x0 + 26, -8); c.closePath(); c.fillStyle = lg(c, 0, -26, 0, -8, ['#cfeeff', '#7fb8d9']); c.fill(); c.strokeStyle = OUT; c.stroke(); for (let i = 3; i < 26; i += 5) line(c, [[x0 + i, -8], [x0 + i, -8 - Math.min(i, 26 - i) * 1.3]], 'rgba(60,80,100,.5)', .7); box(c, x0, -8, 3, 32, 0, '#b25a3c'); }
      box(c, 32, -8, 3, 32, 0, '#b25a3c');
      bx(38, -44, 10, 68, ['#b25a3c', '#7a3a26'], 1); box(c, 35, -54, 16, 12, 3, '#6b7680', OUT, .8);
      return true;
    }
    case 'erzbahn': { // Westpark: Erzbahnschwinge, geschwungene Schrägseilbrücke
      c.beginPath(); c.moveTo(-50, 18); c.bezierCurveTo(-20, 30, 10, -6, 50, 8); c.strokeStyle = '#5a5e66'; c.lineWidth = 7; c.stroke(); c.strokeStyle = '#e8ecf1'; c.lineWidth = 4; c.stroke();
      line(c, [[0, 14], [-4, -48]], '#c4482f', 4);
      for (let i = 0; i < 9; i++) { const t2 = i / 8, x = -50 + t2 * 100, y = 18 + (Math.pow(1 - t2, 3) * 0 + 3 * Math.pow(1 - t2, 2) * t2 * 12 + 3 * (1 - t2) * t2 * t2 * -24 + t2 * t2 * t2 * -10); line(c, [[-4, -44], [x, y]], 'rgba(220,225,230,.9)', .8); }
      tree(c, -36, -10, 9, () => .3); tree(c, 34, -18, 8, () => .6);
      return true;
    }
    case 'castle': { // Haus Kemnade: dunkle, schwere Mauern auf einer Insel in der Gräfte, Bogenbrücke zum Rundbogenportal zwischen zwei quadratischen Ecktürmen
      ell(c, 0, 8, 50, 26, lg(c, 0, -18, 0, 34, ['#7fd0e0', '#2f8fb0']));
      ell(c, 0, 6, 40, 18, '#7aa860');
      bx(-26, -18, 52, 30, ['#7a6a5a', '#4a3e34'], 1);
      for (const x of [-34, 18]) { bx(x, -30, 16, 42, ['#6a5a4a', '#3e342a'], 1); c.beginPath(); c.moveTo(x - 1, -30); c.lineTo(x + 8, -42); c.lineTo(x + 17, -30); c.closePath(); c.fillStyle = '#3a3e48'; c.fill(); c.strokeStyle = OUT; c.stroke(); }
      for (let i = -20; i <= 14; i += 9) win(i, -12, 4, 6, '#e8d8a8');
      box(c, -6, -2, 12, 14, 6, '#2a1b10'); c.beginPath(); c.arc(0, 26, 10, Math.PI, 0); c.strokeStyle = '#9a8a78'; c.lineWidth = 4; c.stroke();
      return true;
    }
    case 'audimax': { // RUB-Audimax: nahezu kreisrundes Betonfaltwerk-Dach
      ell(c, 2, 22, 42, 9, 'rgba(0,0,0,.2)');
      c.beginPath(); for (let i = 0; i <= 32; i++) { const a = i / 32 * TAU, r = i % 2 ? 36 : 40; c.lineTo(Math.cos(a) * r, Math.sin(a) * r * .55); } c.closePath(); c.fillStyle = lg(c, 0, -22, 0, 22, ['#e6e3dc', '#a8a49a']); c.fill(); c.strokeStyle = OUT; c.lineWidth = 1.1; c.stroke();
      for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; line(c, [[0, -4], [Math.cos(a) * 38, Math.sin(a) * 38 * .55]], 'rgba(90,90,80,.35)', .8); }
      ell(c, 0, -4, 8, 4, '#cfcabd', OUT, .8);
      return true;
    }
    case 'uni': { // Ruhr-Uni: parallele, gleichförmige Betonriegel („Schiffe im Hafen“)
      for (let k = 0; k < 4; k++) { const y0 = -36 + k * 15, x0 = -44 + (k % 2) * 6; bx(x0, y0, 82, 12, ['#dcd8cf', '#a6a196'], 1); for (let i = 3; i < 80; i += 5) c.fillStyle = '#5a6b7a', c.fillRect(x0 + i, y0 + 3, 3, 5); }
      return true;
    }
    case 'market': { // Weihnachtsmarkt: Buden, große Weihnachtsmann-Figur, fliegender Weihnachtsmann am Seil
      line(c, [[-50, -46], [50, -30]], '#555', .8);
      c.save(); c.translate(-6, -42); box(c, -9, -3, 16, 7, 3, '#d7263d', OUT, .8); circ(c, 4, -5, 3, '#f3bc8e'); c.restore();
      for (let i = 0; i < 3; i++) { const xx = -44 + i * 22; bx(xx, 0, 20, 22, ['#c9935a', '#8a5a2b']); c.beginPath(); c.moveTo(xx - 2, 0); c.lineTo(xx + 10, -10); c.lineTo(xx + 22, 0); c.closePath(); c.fillStyle = i % 2 ? '#d7263d' : '#2f6b48'; c.fill(); c.strokeStyle = OUT; c.stroke(); for (let j = 0; j < 4; j++) circ(c, xx + 3 + j * 5, 0, 1.4, ['#ffe14d', '#ff3ea5', '#4fd1c5'][j % 3]); }
      c.save(); c.translate(34, 2); ell(c, 0, 4, 10, 14, '#d7263d', OUT, 1); circ(c, 0, -14, 7, '#f3bc8e', OUT, .8); ell(c, 0, -9, 7, 5, '#fff'); c.beginPath(); c.moveTo(-7, -17); c.lineTo(0, -32); c.lineTo(7, -17); c.closePath(); c.fillStyle = '#d7263d'; c.fill(); circ(c, 0, -32, 2, '#fff'); c.restore();
      return true;
    }
    case 'stadium': { // Ruhrstadion: kompaktes, rechteckiges Stadion mit vier überdachten Tribünen direkt am Rasen, blaue Sitze
      box(c, -48, -30, 96, 58, 6, lg(c, 0, -30, 0, 28, ['#e8ecf1', '#aeb6c0']), OUT, 1.2);
      box(c, -40, -22, 80, 42, 3, '#2f5fb8');
      box(c, -32, -14, 64, 26, 1, '#3fc24a', 'rgba(255,255,255,.8)', 1); line(c, [[0, -14], [0, 12]], 'rgba(255,255,255,.8)', 1); circ(c, 0, -1, 5, null, 'rgba(255,255,255,.8)', 1);
      for (let i = -38; i <= 36; i += 4) { c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(i, -21, 2, 5); c.fillRect(i, 14, 2, 5); }
      return true;
    }
    case 'lohrheide': { // Lohrheidestadion: Stadion mit Laufbahn
      ell(c, 0, 0, 48, 28, '#c4482f', OUT, 1.2); ell(c, 0, 0, 40, 21, '#3fc24a', 'rgba(255,255,255,.8)', 1); box(c, -30, -12, 60, 24, 1, null, 'rgba(255,255,255,.7)', 1);
      box(c, -30, -40, 60, 10, 3, lg(c, 0, -40, 0, -30, ['#e8ecf1', '#9aa3ad']), OUT, 1);
      return true;
    }
    case 'hill': { // Tippelsberg: begrünter Hügel, oben ein Ring aus acht Stahlstelen
      c.beginPath(); c.moveTo(-50, 26); c.quadraticCurveTo(0, -44, 50, 26); c.closePath(); c.fillStyle = lg(c, 0, -30, 0, 26, ['#a5e07a', '#4f9a3c']); c.fill(); c.strokeStyle = OUT; c.stroke();
      ell(c, 0, -10, 14, 5, '#d8c9a8');
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, x = Math.cos(a) * 12, y = -10 + Math.sin(a) * 4.5; line(c, [[x, y], [x, y - 12]], '#7a5a3a', 2.2); circ(c, x, y - 9, .8, '#fff'); }
      return true;
    }
    case 'train': { // Eisenbahnmuseum: Drehscheibe, Ringlokschuppen, Dampflok
      bx(-48, -30, 60, 18, ['#b8583e', '#8a3a26'], 2); for (let i = -44; i < 10; i += 9) box(c, i, -26, 7, 12, 3, '#2c2c36');
      circ(c, 22, 6, 18, '#8a7a6a', OUT, 1); circ(c, 22, 6, 14, '#a89a88'); line(c, [[6, 6], [38, 6]], '#e8ecf1', 2);
      box(c, -40, 2, 34, 14, 4, lg(c, 0, 2, 0, 16, ['#3a3a44', '#16161b']), OUT, 1); box(c, -16, -6, 10, 22, 2, '#2c2c36'); box(c, -38, -4, 6, 8, 1, '#2c2c36'); circ(c, -35, -10, 4, 'rgba(230,230,240,.7)');
      for (const dx of [-34, -24, -14]) circ(c, dx, 17, 4, '#c4482f', OUT, .8);
      return true;
    }
  }
  return false;
}

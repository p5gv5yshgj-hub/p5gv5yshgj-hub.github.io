"use strict";
// ================= Grundlagen =================
const W = 400, H = 700;

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function mkPath(pts) {
  const segs = []; let tot = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
    segs.push({ a, b, l, s: tot }); tot += l;
  }
  return { pts, segs, total: tot };
}
function posAt(p, d) {
  if (d <= 0) return { x: p.pts[0][0], y: p.pts[0][1] };
  for (const s of p.segs) {
    if (d <= s.s + s.l) { const t = (d - s.s) / s.l; return { x: s.a[0] + (s.b[0] - s.a[0]) * t, y: s.a[1] + (s.b[1] - s.a[1]) * t }; }
  }
  const q = p.pts[p.pts.length - 1]; return { x: q[0], y: q[1] };
}
function dirAt(p, d, k = 9) {
  const a = posAt(p, Math.max(0, d - k)), b = posAt(p, Math.min(p.total, d + k));
  const l = Math.hypot(b.x - a.x, b.y - a.y) || 1; return { x: (b.x - a.x) / l, y: (b.y - a.y) / l };
}
function segDist(px, py, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1], l2 = dx * dx + dy * dy || 1;
  let t = ((px - a[0]) * dx + (py - a[1]) * dy) / l2; t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (a[0] + dx * t), py - (a[1] + dy * t));
}
function pathDist(paths, x, y) {
  let m = 1e9; for (const p of paths) for (const s of p.segs) m = Math.min(m, segDist(x, y, s.a, s.b)); return m;
}

// ================= Türme =================
const TOWERS = {
  kumpel: { n: 'Kumpel', cost: 45, range: 80, dmg: 5, rate: .45, unlock: 1, col: '#f2a531', d: 'Schnelle Hiebe auf ein Ziel', meister: 'Jeder 4. Hieb betäubt kurz' },
  lampe:  { n: 'Grubenlampe', cost: 50, range: 82, dmg: 3, rate: .5, slow: .38, unlock: 1, col: '#ffd84a', d: 'Bremst alle im Lichtkegel', meister: 'Gegner im Licht nehmen +25 % Schaden' },
  lore:   { n: 'Lore-Kanone', cost: 70, range: 100, dmg: 11, rate: 1.4, splash: 36, unlock: 2, col: '#b4744a', d: 'Kohlebrocken mit Flächenschaden', meister: 'Hinterlässt brennende Glut' },
  tauben: { n: 'Taubenschlag', cost: 85, range: 150, dmg: 9, rate: 1.1, unlock: 4, col: '#8fb6d9', d: 'Brieftauben, große Reichweite, doppelt gegen Drohnen', meister: 'Schickt 3 Tauben gleichzeitig' },
  bagger: { n: 'Schaufelradbagger', cost: 110, range: 95, dmg: 22, rate: 1.6, unlock: 7, col: '#ffc21a', d: 'Trifft alles in einer Linie', meister: 'Schiebt Gegner zurück' }
};
const TORDER = ['kumpel', 'lampe', 'lore', 'tauben', 'bagger'];

// ================= Gegner =================
const ENEMIES = {
  fan:      { n: 'Schalke-Fan', hp: 20, sp: 66, rw: 3, dmg: 1, r: 10, cost: 1, iv: .7, d: 'Schnell und kommt in Gruppen.', q: ['Blau-Weiß!', 'Derby-Zeit!', 'Wo is dat Stadion?', 'Wir sind wieder da!'] },
  radler:   { n: 'Lieferdienst-Radler', hp: 12, sp: 108, rw: 2, dmg: 1, r: 9, cost: .7, iv: .35, d: 'Sehr schnell, wenig Leben, kommt im Schwarm.', q: ['Ihre Bestellung!', 'Bitte 5 Sterne!', 'Zur Seite!'] },
  buero:    { n: 'Bürokrat', hp: 85, sp: 32, rw: 7, dmg: 2, r: 12, cost: 4, iv: 1.6, d: 'Langsam, aber zäh.', q: ['Formular fehlt!', 'Abrissbescheid!', 'Stempel bitte!', 'Nicht zuständig.'] },
  rentner:  { n: 'Rollator-Rentner', hp: 140, sp: 24, rw: 9, dmg: 2, r: 12, cost: 5, iv: 2, noSlow: true, d: 'Sehr zäh und lässt sich nicht bremsen.', q: ['Ich hab Zeit!', 'Junge, mach Platz!', 'Früher war mehr Kohle!'] },
  hipster:  { n: 'Hipster-Investor', hp: 46, sp: 46, rw: 6, dmg: 1, r: 11, cost: 3, iv: 1.8, d: 'Macht Selfies und legt dabei Türme kurz lahm.', q: ['Loft-Potenzial!', 'So industrial!', 'Hafermilch?', 'Content!'] },
  drohne:   { n: 'Drohne vom Amt', hp: 26, sp: 58, rw: 5, dmg: 1, r: 10, cost: 2, iv: 1.1, fly: true, d: 'Fliegt direkt zum Ziel. Tauben machen doppelten Schaden.', q: ['Bzzz…', 'Luftaufnahme!'] },
  gutachter:{ n: 'Gutachter', hp: 60, sp: 38, rw: 7, dmg: 1, r: 11, cost: 4, iv: 2, aura: true, d: 'Schützt Gegner in seiner Nähe (−35 % Schaden).', q: ['Das prüfen wir!', 'Mängel festgestellt!', 'Gutachten folgt.'] },
  birne:    { n: 'Die Abrissbirne', hp: 900, sp: 20, rw: 60, dmg: 10, r: 22, boss: true, d: 'Boss: will die Zeche plattmachen.', q: ['RÜCKBAU!', 'Hier kommt ein Parkplatz hin!'] },
  investor: { n: 'Der Großinvestor', hp: 1400, sp: 24, rw: 80, dmg: 10, r: 20, boss: true, d: 'Boss: ruft ständig Hipster zur Verstärkung.', q: ['Alles wird Loft!', 'Ich kauf den ganzen Pott!'] },
  raupe:    { n: 'Die Planierraupe', hp: 2600, sp: 17, rw: 120, dmg: 15, r: 24, boss: true, d: 'Endboss: walzt Türme in der Nähe kurz platt.', q: ['ALLES PLATT!', 'Hier kommt ein Outlet-Center hin!'] }
};

// ================= Fähigkeiten =================
const ABIL = [
  { id: 'bomb', ico: '💥', n: 'Sprengladung', cd: 7, target: true, unlock: 1, d: 'Antippen, dann Ziel wählen: großer Rums' },
  { id: 'gas', ico: '☁️', n: 'Grubengas', cd: 11, target: true, unlock: 3, d: 'Giftwolke: bremst und schadet' },
  { id: 'shift', ico: '👷', n: 'Schichtwechsel', cd: 14, unlock: 5, d: 'Kumpel stürmen den Gegnern entgegen' },
  { id: 'curry', ico: '🌭', n: 'Currywurst', cd: 18, unlock: 8, d: 'Türme feuern doppelt so schnell, heilt' }
];

// ================= Spieler-Level =================
const RANKS = [[1, 'Lehrhauer'], [3, 'Knappe'], [6, 'Hauer'], [9, 'Vorarbeiter'], [12, 'Steiger'], [15, 'Obersteiger'], [19, 'Betriebsführer'], [25, 'Bergwerksdirektor']];
function rankOf(l) { let r = RANKS[0][1]; for (const [x, n] of RANKS) if (l >= x) r = n; return r; }
function xpNeed(l) { return 60 + l * 40; }
const UNLOCKS = {
  2: { t: 'tower', id: 'lore', txt: 'Neuer Turm: Lore-Kanone' },
  3: { t: 'abil', id: 'gas', txt: 'Neue Fähigkeit: Grubengas' },
  4: { t: 'tower', id: 'tauben', txt: 'Neuer Turm: Taubenschlag' },
  5: { t: 'abil', id: 'shift', txt: 'Neue Fähigkeit: Schichtwechsel' },
  6: { t: 'max', id: 4, txt: 'Türme bis Stufe 4 ausbaubar' },
  7: { t: 'tower', id: 'bagger', txt: 'Neuer Turm: Schaufelradbagger' },
  8: { t: 'abil', id: 'curry', txt: 'Neue Fähigkeit: Currywurst-Pause' },
  10: { t: 'max', id: 5, txt: 'Meister-Stufe 5 freigeschaltet' }
};
function maxTowerLvl(pl) { return pl >= 10 ? 5 : pl >= 6 ? 4 : 3; }

// ================= Werkstatt (dauerhaft) =================
const PERM = [
  { id: 'coal', ico: '⚫', n: 'Startkohle', d: r => '+' + 15 * r + ' Kohle zu Beginn', base: 8 },
  { id: 'hp', ico: '🏗️', n: 'Stahlträger', d: r => '+' + 2 * r + ' Leben für die Basis', base: 8 },
  { id: 'dmg', ico: '⛏️', n: 'Gehärteter Stahl', d: r => '+' + 6 * r + ' % Turmschaden', base: 12 },
  { id: 'range', ico: '🔭', n: 'Fernrohr', d: r => '+' + 4 * r + ' % Reichweite', base: 10 },
  { id: 'cd', ico: '⏱️', n: 'Eingespieltes Team', d: r => '−' + 5 * r + ' % Abklingzeit', base: 12 },
  { id: 'loot', ico: '🧺', n: 'Volle Loren', d: r => '+' + 6 * r + ' % Kohle pro Gegner', base: 10 },
  { id: 'bomb', ico: '🧨', n: 'Dynamit-Lager', d: r => '+' + 12 * r + ' % Sprengladung', base: 10 },
  { id: 'cost', ico: '🏷️', n: 'Werkstattrabatt', d: r => '−' + 4 * r + ' % Turmkosten', base: 10 }
];
const PERM_MAX = 5;
function permCost(p, r) { return p.base * (r + 1); }

// ================= Kampagne =================
const CHAPTERS = [
  { n: 'Die Zeche', sub: 'Zwischen Fördertürmen und Backstein' },
  { n: 'Der Tagebau', sub: 'Bagger, Terrassen und viel Staub' },
  { n: 'Halde & Kokerei', sub: 'Wenn die Sonne überm Revier untergeht' }
];
const LEVELDEF = [
  { n: 'Erste Schicht', ch: 0, waves: 6, pool: ['fan'], p: [[[200, -30], [200, 150], [90, 150], [90, 330], [310, 330], [310, 500], [200, 500], [200, 628]]] },
  { n: 'Kohle im Blut', ch: 0, waves: 7, pool: ['fan', 'buero'], p: [[[-30, 100], [300, 100], [300, 240], [100, 240], [100, 400], [300, 400], [300, 560], [200, 560], [200, 628]]] },
  { n: 'Am Schacht 3', ch: 0, waves: 8, pool: ['fan', 'buero', 'radler'], p: [[[60, -30], [60, 200], [200, 200], [200, 90], [340, 90], [340, 420], [100, 420], [100, 560], [200, 560], [200, 628]]] },
  { n: 'Zwei Stollen', ch: 0, waves: 8, pool: ['fan', 'buero', 'radler', 'hipster'], p: [[[-30, 160], [140, 160], [140, 330], [200, 330], [200, 628]], [[430, 160], [260, 160], [260, 330], [200, 330], [200, 628]]] },
  { n: 'Die Abrissbirne', ch: 0, waves: 9, pool: ['fan', 'buero', 'radler', 'hipster'], boss: 'birne', p: [[[50, -30], [50, 100], [350, 100], [350, 220], [50, 220], [50, 340], [350, 340], [350, 460], [50, 460], [50, 580], [200, 580], [200, 628]]] },
  { n: 'Ab in die Grube', ch: 1, waves: 9, pool: ['fan', 'radler', 'drohne', 'buero'], p: [[[-30, 80], [120, 80], [120, 260], [280, 260], [280, 80], [360, 80], [360, 520], [300, 600], [300, 630]]] },
  { n: 'Staubiger Weg', ch: 1, waves: 9, pool: ['fan', 'radler', 'drohne', 'buero', 'rentner'], p: [[[200, -30], [200, 80], [60, 180], [60, 320], [340, 320], [340, 460], [140, 580], [140, 630]]] },
  { n: 'Zwei Rampen', ch: 1, waves: 10, pool: ['fan', 'radler', 'drohne', 'buero', 'rentner', 'gutachter'], p: [[[-30, 250], [120, 250], [120, 450], [200, 450], [200, 630]], [[430, 120], [260, 120], [260, 450], [200, 450], [200, 630]]] },
  { n: 'Die Spirale', ch: 1, waves: 10, pool: ['fan', 'radler', 'buero', 'rentner', 'hipster', 'gutachter', 'drohne'], p: [[[430, 60], [40, 60], [40, 610], [360, 610], [360, 180], [120, 180], [120, 480], [260, 480], [260, 320], [190, 320]]] },
  { n: 'Der Großinvestor', ch: 1, waves: 10, pool: ['fan', 'radler', 'buero', 'rentner', 'hipster', 'gutachter', 'drohne'], boss: 'investor', p: [[[200, -30], [200, 120], [40, 120], [40, 300], [360, 300], [360, 480], [40, 480], [40, 620], [330, 620]]] },
  { n: 'Bergauf zur Halde', ch: 2, waves: 10, pool: ['fan', 'radler', 'buero', 'rentner', 'hipster', 'gutachter', 'drohne'], p: [[[-30, 620], [120, 620], [120, 440], [280, 440], [280, 260], [120, 260], [120, 90], [300, 90], [300, 50]]] },
  { n: 'Kokerei-Kreuzung', ch: 2, waves: 11, pool: ['fan', 'radler', 'buero', 'rentner', 'hipster', 'gutachter', 'drohne'], p: [[[60, -30], [60, 380], [200, 380], [200, 630]], [[340, -30], [340, 180], [200, 180], [200, 380], [200, 630]]] },
  { n: 'Nachtschicht', ch: 2, waves: 11, pool: ['fan', 'radler', 'buero', 'rentner', 'hipster', 'gutachter', 'drohne'], boss: 'birne', mini: true, p: [[[430, 640], [260, 640], [260, 500], [60, 500], [60, 360], [340, 360], [340, 200], [60, 200], [60, 70], [200, 70]]] },
  { n: 'Drei Fronten', ch: 2, waves: 11, pool: ['fan', 'radler', 'buero', 'rentner', 'hipster', 'gutachter', 'drohne'], p: [[[-30, 300], [140, 300], [140, 460], [200, 460], [200, 630]], [[430, 300], [260, 300], [260, 460], [200, 460], [200, 630]], [[200, -30], [200, 120], [200, 460], [200, 630]]] },
  { n: 'Die letzte Schicht', ch: 2, waves: 12, pool: ['fan', 'radler', 'buero', 'rentner', 'hipster', 'gutachter', 'drohne'], boss: 'raupe', p: [[[50, -30], [50, 140], [350, 140], [350, 280], [200, 280], [200, 420], [50, 420], [50, 560], [200, 560], [200, 628]], [[430, 420], [350, 420], [350, 560], [200, 560], [200, 628]]] }
];

// Bauplätze automatisch: gute Abdeckung, Abstand zu Weg & Basis
function genSlots(paths, base) {
  const cand = [];
  for (let y = 34; y <= 676; y += 10) for (let x = 26; x <= 374; x += 10) {
    const pd = pathDist(paths, x, y);
    if (pd < 36 || pd > 68) continue;
    if (Math.hypot(x - base.x, y - base.y) < 54 || Math.hypot(x - base.x - 10, y - base.y + 40) < 58) continue;
    let cov = 0;
    for (const p of paths) for (let d = 0; d < p.total; d += 10) { const q = posAt(p, d); if (q.y > -5 && Math.hypot(q.x - x, q.y - y) < 88) cov++; }
    cand.push({ x, y, cov });
  }
  cand.sort((a, b) => b.cov - a.cov);
  const out = [];
  for (const c of cand) {
    if (out.length >= 12) break;
    if (out.every(o => Math.hypot(o.x - c.x, o.y - c.y) >= 52)) out.push(c);
  }
  return out.map(c => [c.x, c.y]);
}

// Wellen automatisch (deterministisch pro Level)
function genWaves(L, n, pool, boss, mini, seed, diff = 1) {
  const r = rng(seed), waves = [];
  for (let w = 0; w < n; w++) {
    let budget = (12 + w * 9 + w * w * 0.7) * (1 + 0.035 * (L - 1)) * diff;
    const last = w === n - 1;
    if (last && boss) budget *= 0.6;
    // Gegnertypen nach und nach einführen
    const avail = pool.filter((t, i) => i === 0 || w >= Math.min(i, Math.floor(n * 0.5)) - (L > 6 ? 2 : 0));
    const list = []; let t = 0;
    while (budget > 0.5) {
      const type = avail[Math.floor(r() * avail.length)], e = ENEMIES[type];
      let cnt = Math.max(1, Math.round((2 + r() * 4) / Math.sqrt(e.cost)));
      cnt = Math.min(cnt, Math.ceil(budget / e.cost));
      const path = Math.floor(r() * 99);
      for (let i = 0; i < cnt; i++) list.push({ t: t + i * e.iv, type, path });
      budget -= cnt * e.cost;
      t += cnt * e.iv * (0.45 + r() * 0.35) + 0.6;
    }
    if (last && boss) list.push({ t: t * 0.5 + 3, type: boss, path: 0, hpm: mini ? 0.5 : 1 });
    if (L >= 3 && !boss && w === Math.floor(n * 0.7) && L % 2 === 1) list.push({ t: t * 0.6, type: 'birne', path: 0, hpm: 0.3 + L * 0.02 });
    list.sort((a, b) => a.t - b.t);
    waves.push(list);
  }
  return waves;
}

let LEVELS = null;
function buildLevels() {
  LEVELS = LEVELDEF.map((d, i) => {
    const paths = d.p.map(mkPath);
    const lp = d.p[0][d.p[0].length - 1];
    const base = { x: lp[0], y: lp[1] };
    return { id: i, ...d, paths, base, slots: genSlots(paths, base), coal: 95 + i * 8, hp: 20 };
  });
}
buildLevels();
function levelWaves(L) {
  const d = LEVELS[L];
  return genWaves(L + 1, d.waves, d.pool, d.boss, d.mini, 1000 + L * 77);
}

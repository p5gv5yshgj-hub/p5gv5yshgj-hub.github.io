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
  rentner:  { ab: ['noslow'], n: 'Rollator-Rentner', hp: 140, sp: 24, rw: 9, dmg: 2, r: 12, cost: 5, iv: 2, noSlow: true, d: 'Sehr zäh und lässt sich nicht bremsen.', q: ['Ich hab Zeit!', 'Junge, mach Platz!', 'Früher war mehr Kohle!'] },
  hipster:  { ab: ['stun'], n: 'Hipster-Investor', hp: 46, sp: 46, rw: 6, dmg: 1, r: 11, cost: 3, iv: 1.8, d: 'Macht Selfies und legt dabei Türme kurz lahm.', q: ['Loft-Potenzial!', 'So industrial!', 'Hafermilch?', 'Content!'] },
  drohne:   { ab: ['fly'], n: 'Drohne vom Amt', hp: 26, sp: 58, rw: 5, dmg: 1, r: 10, cost: 2, iv: 1.1, fly: true, d: 'Fliegt direkt zum Ziel. Tauben machen doppelten Schaden.', q: ['Bzzz…', 'Luftaufnahme!'] },
  gutachter:{ ab: ['shield'], n: 'Gutachter', hp: 60, sp: 38, rw: 7, dmg: 1, r: 11, cost: 4, iv: 2, aura: true, d: 'Schützt Gegner in seiner Nähe (−35 % Schaden).', q: ['Das prüfen wir!', 'Mängel festgestellt!', 'Gutachten folgt.'] },
  birne:    { ab: [], shape: 'ball', n: 'Die Abrissbirne', hp: 900, sp: 20, rw: 60, dmg: 10, r: 22, boss: true, d: 'Boss: will die Zeche plattmachen.', q: ['RÜCKBAU!', 'Hier kommt ein Parkplatz hin!'] },
  investor: { ab: ['summon'], sumType: 'hipster', shape: 'chibi', n: 'Der Großinvestor', hp: 1400, sp: 24, rw: 80, dmg: 10, r: 20, boss: true, d: 'Boss: ruft ständig Hipster zur Verstärkung.', q: ['Alles wird Loft!', 'Ich kauf den ganzen Pott!'] },
  raupe:    { ab: ['pulse'], shape: 'dozer', n: 'Die Planierraupe', hp: 2600, sp: 17, rw: 120, dmg: 15, r: 24, boss: true, d: 'Endboss: walzt Türme in der Nähe kurz platt.', q: ['ALLES PLATT!', 'Hier kommt ein Outlet-Center hin!'] }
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
function xpBonus(l) { return Math.min(3, Math.max(0, l - 10) * .01); }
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
const PERM_MAX = 15;
function permCost(p, r) { return p.base * (r + 1); }



// Bauplätze automatisch: gute Abdeckung, Abstand zu Weg & Basis
function genSlots(paths, base) {
  const cand = [];
  for (let y = 34; y <= 676; y += 10) for (let x = 26; x <= 374; x += 10) {
    const pd = pathDist(paths, x, y);
    if (pd < 36 || pd > 68) continue;
    if (Math.hypot(x - base.x, y - base.y) < 54 || Math.hypot(x - base.x - 10, y - base.y + 40) < 58) continue;
    let cov = 0;
    for (const p of paths) for (let d = 0; d < p.total; d += 12) { const q = posAt(p, d); if (q.y > -5 && q.y < H + 5 && q.x > -5 && q.x < W + 5 && Math.hypot(q.x - x, q.y - y) < 88) cov++; }
    cand.push({ x, y, cov });
  }
  cand.sort((a, b) => b.cov - a.cov);
  const out = [];
  for (const c of cand) { if (out.length >= 12) break; if (out.every(o => Math.hypot(o.x - c.x, o.y - c.y) >= 52)) out.push(c); }
  return out.map(c => [c.x, c.y]);
}
// Wellen für Runs/Endlos
function genWaves(L, n, pool, boss, mini, seed, diff = 1) {
  const r = rng(seed), waves = [];
  for (let w = 0; w < n; w++) {
    let budget = (12 + w * 9 + w * w * 0.7) * (1 + 0.035 * (L - 1)) * diff;
    const last = w === n - 1;
    if (last && boss) budget *= 0.6;
    const list = []; let t = 0;
    while (budget > 0.5) {
      const type = pool[Math.floor(r() * pool.length)], e = ENEMIES[type];
      let cnt = Math.max(1, Math.round((2 + r() * 4) / Math.sqrt(e.cost)));
      cnt = Math.min(cnt, Math.ceil(budget / e.cost));
      const path = Math.floor(r() * 99);
      for (let i = 0; i < cnt; i++) list.push({ t: t + i * e.iv, type, path });
      budget -= cnt * e.cost; t += cnt * e.iv * (0.45 + r() * 0.35) + 0.6;
    }
    if (last && boss) list.push({ t: t * 0.5 + 3, type: boss, path: 0, hpm: mini ? 0.5 : 1 });
    list.sort((a, b) => a.t - b.t); waves.push(list);
  }
  return waves;
}

// ================= Bochum-Kampagne: 100 Orte × 25 Levels =================
const PER_AREA = 25, TOTAL_LEVELS = 2500;
const AB_TXT = { none: '', fast: 'Sehr schnell', tank: 'Sehr zäh', heal: 'Heilt Gegner in der Nähe', shield: 'Schützt Gegner in der Nähe', stun: 'Legt Türme kurz lahm', split: 'Teilt sich beim Besiegen', fly: 'Fliegt direkt zum Ziel', dash: 'Sprintet immer wieder los', armor: 'Gepanzert gegen Türme (−40 %)', noslow: 'Lässt sich nicht bremsen', regen: 'Heilt sich selbst', summon: 'Ruft Verstärkung', hide: 'Taucht immer wieder ab (unangreifbar)', pulse: 'Walzt Türme in der Nähe platt' };
const AB_STATS = {
  none: { hp: 40, sp: 52 }, fast: { hp: 24, sp: 88, cost: 1.6, iv: .55 }, tank: { hp: 115, sp: 30, cost: 4.5, iv: 1.6, dmg: 2, r: 12 },
  heal: { hp: 48, sp: 42, cost: 3.5 }, shield: { hp: 60, sp: 38, cost: 4 }, stun: { hp: 46, sp: 46, cost: 3 }, split: { hp: 40, sp: 48, cost: 3 },
  fly: { hp: 30, sp: 56, cost: 2.2 }, dash: { hp: 40, sp: 44, cost: 2.6 }, armor: { hp: 62, sp: 38, cost: 4 }, noslow: { hp: 90, sp: 30, cost: 4, dmg: 2 },
  regen: { hp: 55, sp: 42, cost: 3.5 }, summon: { hp: 70, sp: 34, cost: 4.5, iv: 2 }, hide: { hp: 42, sp: 48, cost: 3 }
};
function defineAreaEnemies() {
  AREAS.forEach((A, a) => {
    const e = A.e, st = AB_STATS[e.ab] || AB_STATS.none;
    ENEMIES['A' + a] = { n: e.n, area: a, hp: st.hp, sp: st.sp, rw: Math.round(st.hp / 9) + 1, dmg: st.dmg || 1, r: st.r || 11, cost: st.cost || 2.5, iv: st.iv || 1.2, ab: e.ab === 'none' ? [] : [e.ab], fly: e.ab === 'fly', noSlow: e.ab === 'noslow', look: { col: e.col, hat: e.hat, acc: e.acc }, d: AB_TXT[e.ab] || 'Kommt in Gruppen.', q: e.q };
    const b = A.b;
    ENEMIES['B' + a] = { n: b.n, area: a, hp: 950 + a * 12, sp: b.ab.includes('fast') || b.ab.includes('dash') ? 26 : 20, rw: 60 + a, dmg: 10, r: b.shape === 'chibi' ? 22 : 24, boss: true, shape: b.shape, ab: b.ab.filter(x => x !== 'tank' && x !== 'fast'), fly: b.ab.includes('fly'), noSlow: b.ab.includes('noslow'), armorBoss: b.ab.includes('armor'), look: { col: b.col, hat: b.hat, acc: b.acc }, d: 'Boss von ' + A.n + (b.ab.length ? ': ' + b.ab.map(x => AB_TXT[x]).filter(Boolean).join(', ') : ''), q: b.q, sumType: 'A' + a };
    if (b.ab.includes('tank')) ENEMIES['B' + a].hp *= 1.4;
  });
}


// ---------- Strecken-Generator (Raster 5 × 8) ----------
const GX = [40, 120, 200, 280, 360], GY = [70, 150, 230, 310, 390, 470, 550, 630];
const cellXY = c => [GX[c % 5], GY[Math.floor(c / 5)]];
function nbrs(c) { const x = c % 5, y = Math.floor(c / 5), o = []; if (x > 0) o.push(c - 1); if (x < 4) o.push(c + 1); if (y > 0) o.push(c - 5); if (y < 7) o.push(c + 5); return o; }
function walk(R, start, len, blocked, endOk) {
  const path = [start], used = new Set([start, ...blocked]); let it = 0;
  function rec() {
    if (++it > 6000) return false;
    if (path.length === len) return endOk(path[path.length - 1]);
    const cur = path[path.length - 1], prev = path[path.length - 2];
    let ns = nbrs(cur).filter(n => !used.has(n));
    ns.sort(() => R() - .5);
    if (prev !== undefined) { const dir = cur - prev; ns.sort((a, b) => ((a - cur === dir) ? 1 : 0) * (R() < .55 ? 1 : -1) - ((b - cur === dir) ? 1 : 0) * (R() < .55 ? 1 : -1)); }
    for (const n of ns) { used.add(n); path.push(n); if (rec()) return true; path.pop(); used.delete(n); }
    return false;
  }
  return rec() ? path : null;
}
function entryFor(c) {
  const x = c % 5, y = Math.floor(c / 5), [px, py] = cellXY(c);
  if (y === 0) return [px, -30]; if (x === 0) return [-30, py]; if (x === 4) return [430, py]; if (y === 7) return [px, 730];
  return null;
}
function compress(pts) { const o = [pts[0]]; for (let i = 1; i < pts.length - 1; i++) { const a = o[o.length - 1], b = pts[i], c = pts[i + 1]; if ((b[0] - a[0]) * (c[1] - b[1]) === (b[1] - a[1]) * (c[0] - b[0])) continue; o.push(b); } o.push(pts[pts.length - 1]); return o; }
const edgeCells = [...Array(40).keys()].filter(c => entryFor(c));
function genPaths(R, len, nPaths) {
  for (let tries = 0; tries < 60; tries++) {
    const start = edgeCells[Math.floor(R() * edgeCells.length)];
    const p1 = walk(R, start, len, [], e => Math.floor(e / 5) >= 2 && !entryFor(e) || (Math.floor(e / 5) >= 3 && Math.floor(e / 5) <= 6));
    if (!p1) continue;
    const paths = [p1];
    let ok = true;
    for (let k = 1; k < nPaths && ok; k++) {
      ok = false;
      for (let t2 = 0; t2 < 40 && !ok; t2++) {
        const cands = edgeCells.filter(c => !paths.some(p => p.includes(c)) && paths.every(p => nbrs(c).every(n => !p.includes(n))));
        if (!cands.length) break;
        const s2 = cands[Math.floor(R() * cands.length)];
        const wl = 2 + Math.floor(R() * 6);
        const blocked = paths.flat();
        const w2 = walk(R, s2, wl, blocked, e => nbrs(e).some(n => { const j = p1.indexOf(n); return j >= 2 && j <= p1.length - 4; }));
        if (!w2) continue;
        const last = w2[w2.length - 1];
        const j = Math.min(...nbrs(last).map(n => p1.indexOf(n)).filter(j => j >= 2 && j <= p1.length - 4));
        paths.push([...w2, ...p1.slice(j)]); ok = true;
      }
    }
    if (!ok && nPaths > 1 && paths.length < 2) { if (tries < 50) continue; }
    return paths.map(p => compress([entryFor(p[0]), ...p.map(cellXY)]));
  }
  return [compress([[200, -30], ...[2, 7, 6, 11, 16, 17, 18, 23, 28, 27, 26, 31, 36].map(cellXY)])];
}

const LV_CACHE = new Map();
function getLevel(n) {
  if (LV_CACHE.has(n)) return LV_CACHE.get(n);
  const a = Math.floor(n / PER_AREA), k = n % PER_AREA, A = AREAS[a], R = rng(7919 * n + 13);
  let len = 24 - Math.floor(k / 4) + Math.floor(R() * 7) - 3; len = Math.max(12, Math.min(30, len));
  let nP = 1;
  if (k >= 6 && R() < .22 + a * .003) nP = 2;
  if (k >= 16 && a >= 8 && R() < .12) nP = 3;
  let pts = null, slots = null, paths = null, base = null;
  for (let t = 0; t < 6; t++) {
    pts = genPaths(R, len, nP);
    paths = pts.map(mkPath);
    const lp = pts[0][pts[0].length - 1]; base = { x: lp[0], y: lp[1] };
    slots = genSlots(paths, base);
    if (slots.length >= 7) break;
  }
  const boss = k === PER_AREA - 1;
  const L = { id: n, a, k, n: A.n, th: A.th, lm: A.lm, paths, base, slots, coal: 100 + Math.min(120, a * 2), hp: 20, waves: 6 + Math.floor(k / 6) + Math.min(4, Math.floor(a / 12)) + (boss ? 1 : 0), boss };
  LV_CACHE.set(n, L);
  if (LV_CACHE.size > 40) LV_CACHE.delete(LV_CACHE.keys().next().value);
  return L;
}
function levelPool(a) {
  const base = ['fan'];
  if (a >= 1) base.push('buero'); if (a >= 2) base.push('radler'); if (a >= 3) base.push('hipster');
  if (a >= 5) base.push('drohne'); if (a >= 7) base.push('rentner'); if (a >= 9) base.push('gutachter');
  const loc = ['A' + a, 'A' + a];
  if (a >= 1) loc.push('A' + (a - 1)); if (a >= 3) loc.push('A' + Math.floor(a * .6));
  return [...loc, ...base];
}
function levelWaves(n) {
  const L = getLevel(n), a = L.a, k = L.k, R = rng(1000 + n * 77), pool = levelPool(a), waves = [];
  for (let w = 0; w < L.waves; w++) {
    let budget = (12 + w * 9 + w * w * .7) * (1 + .02 * k + .015 * a);
    const last = w === L.waves - 1;
    if (last && L.boss) budget *= .55;
    const avail = w < 2 && a > 0 ? pool.slice(0, 3) : pool;
    const list = []; let t = 0;
    while (budget > .5) {
      const type = avail[Math.floor(R() * avail.length)], e = ENEMIES[type];
      let cnt = Math.max(1, Math.round((2 + R() * 4) / Math.sqrt(e.cost)));
      cnt = Math.min(cnt, Math.ceil(budget / e.cost));
      const path = Math.floor(R() * 99);
      for (let i = 0; i < cnt; i++) list.push({ t: t + i * e.iv, type, path });
      budget -= cnt * e.cost; t += cnt * e.iv * (.45 + R() * .35) + .6;
    }
    if (last && L.boss) list.push({ t: t * .5 + 3, type: 'B' + a, path: 0, hpm: 1 });
    if (!L.boss && k === 12 && w === L.waves - 1) list.push({ t: t * .5, type: a < 3 ? 'birne' : 'B' + (a - 1), path: 0, hpm: .45 });
    if (!L.boss && k > 0 && k % 8 === 0 && w === Math.floor(L.waves * .7)) list.push({ t: t * .6, type: ['birne', 'investor', 'raupe'][(a + k) % 3], path: 0, hpm: .3 });
    list.sort((x, y) => x.t - y.t); waves.push(list);
  }
  return waves;
}
function levelHpMul(n, w) {
  const a = Math.floor(n / PER_AREA), k = n % PER_AREA;
  const f = a <= 20 ? 1 + .45 * a : 10 + .075 * (a - 20);
  let m = (1 + w * .34) * (1 + .035 * k) * (1 + (f - 1) * Math.min(1, (w + 1) / 5)) * (window.HP_TUNE || 1);
  if (a === 0 && k < 6) m *= .7 + k * .05;
  return m;
}

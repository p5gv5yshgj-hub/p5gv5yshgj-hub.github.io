"use strict";
// ================= Match-Engine =================
let G = null;
const cv = document.getElementById('cv'), ctx = cv.getContext('2d');
let scale = 1, dpr = 1;
const bg = document.createElement('canvas'), bctx = bg.getContext('2d');

const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

function permR(id) { return SAVE.perm[id] || 0; }
function baseMods() {
  return {
    bombDmg: 40 * (1 + .12 * permR('bomb')) * (1 + xpBonus(SAVE.lvl)), bombR: 55, cdMul: 1 - .05 * permR('cd'), towerDmg: 1 + .06 * permR('dmg'),
    towerRange: 1 + .04 * permR('range'), towerRate: 1, coalMul: 1 + .06 * permR('loot'), gasDur: 5, gasDps: 9 * (1 + xpBonus(SAVE.lvl)), shiftN: 3,
    curryDur: 5, curryHeal: 1, chain: false, costMul: 1 - .04 * permR('cost'), crit: 0, enemySlow: 1
  };
}

// ---------- Start ----------
function newMatch(mode, idx, carry) {
  const L = getLevel(idx);
  const M = carry ? carry.M : baseMods();
  const hpMax = carry && carry.base ? carry.base.max : L.hp + 2 * permR('hp');
  G = {
    mode, idx, L, M, slots: L.slots,
    coal: L.coal + 15 * permR('coal') + (mode === 'runs' ? 40 : 0),
    base: carry && carry.base ? carry.base : { hp: hpMax, max: hpMax, flash: 0 },
    towers: new Array(L.slots.length).fill(null),
    enemies: [], projs: [], units: [], zones: [], patches: [], parts: [], rings: [], texts: [], lines: [],
    spawnQ: [], waveT: 0, curryT: 0, shake: 0, armed: null, sel: -1, state: 'build', betweenT: 0,
    taken: carry ? carry.taken : new Set(), banner: null, abT: ABIL.map(() => 0),
    kills: carry ? carry.kills : 0, maxCombo: carry ? carry.maxCombo : 0, wave: 0, wheel: 0, paused: false, speed: G ? G.speed : 1,
    waves: mode === 'campaign' ? levelWaves(idx) : null,
    maxWaves: mode === 'campaign' ? L.waves : mode === 'runs' ? 8 : Infinity,
    runStage: carry ? carry.runStage : 0, runMaps: carry ? carry.runMaps : null, score: carry ? carry.score : 0, t: 0
  };
  buildBg();
}
function waveList(w) { // w: 0-basiert
  if (G.mode === 'campaign') return G.waves[w];
  if (G.mode === 'runs') {
    const lv = 6 + G.runStage * 4 + G.idx * .2;
    const all = genWaves(lv, 8, levelPool(G.L.a), w === 7 ? 'B' + G.L.a : null, G.runStage < 2, 500 + G.idx * 13 + G.runStage * 101, 1.05);
    return all[w];
  }
  const lv = 3 + w * .7;
  const boss = (w + 1) % 10 === 0 ? ['birne', 'investor', 'raupe'][((w + 1) / 10 - 1) % 3] : null;
  const ea = Math.floor(Math.random() * Math.min(100, Math.max(3, Math.floor((SAVE.maxLevel || 0) / 25) + 1)));
  const all = genWaves(lv, w + 1, [...levelPool(G.L.a), 'A' + ea], null, false, 900 + w * 7, 1);
  const l = all[w].slice();
  if (boss) l.push({ t: 4, type: boss, path: 0, hpm: .6 + w * .03 });
  return l;
}
function hpMulFor(w) {
  if (G.mode === 'campaign') return levelHpMul(G.idx, w);
  const prog = 1 + Math.min(3, (SAVE.maxLevel || 0) / 500);
  let m = (1 + w * .3) * (G.mode === 'runs' ? (1.2 + G.runStage * .25) * prog : 1.1 * prog);
  if (G.mode === 'endless' && w > 15) m *= 1 + (w - 15) * .05;
  return m;
}

// ---------- Hilfen ----------
const tcost = k => Math.round(TOWERS[k].cost * G.M.costMul);
const upcost = t => Math.round(TOWERS[t.type].cost * .75 * t.lvl * G.M.costMul);
function tStats(t) {
  const d = TOWERS[t.type], l = t.lvl - 1;
  return {
    dmg: d.dmg * Math.pow(1.4, l) * G.M.towerDmg * (1 + xpBonus(SAVE.lvl)),
    range: d.range * (1 + .08 * l) * G.M.towerRange,
    rate: d.rate * (1 - .05 * l) / G.M.towerRate / (G.curryT > 0 ? 2 : 1),
    slow: (d.slow || 0) + .05 * l, splash: (d.splash || 0) + 3 * l
  };
}
function txt(x, y, s, col = '#fff', size = 13, life = 1) { if (G.texts.length < 60) G.texts.push({ x, y, s, col, size, life, max: life }); }
function burst(x, y, col, n = 10, sp = 90) { if (G.parts.length > 420) n = Math.min(n, 3); for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = rnd(sp * .3, sp); G.parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: rnd(.3, .7), max: .7, col, s: rnd(2, 4) }); } }
function ring(x, y, r, col, life = .35) { G.rings.push({ x, y, r, col, life, max: life }); }
function applySlow(e, f, dur) { if (ENEMIES[e.type].noSlow || ENEMIES[e.type].boss && f > .3) f = ENEMIES[e.type].noSlow ? 0 : .3; if (f <= 0) return; if (e.slowT <= 0 || f >= e.slowF) e.slowF = f; e.slowT = Math.max(e.slowT, dur); }
function showBanner(s, sub) { G.banner = { s, sub, t: 2.2 }; }

// ---------- Wellen ----------
function startWave() {
  G.wave++; G.waveT = 0;
  const list = waveList(G.wave - 1);
  G.spawnQ = list.map(s => ({ ...s }));
  G.state = 'play';
  UI.onWaveStart();
  const hasBoss = list.some(s => ENEMIES[s.type].boss && (s.hpm || 1) >= .6);
  showBanner('Welle ' + G.wave + (G.maxWaves < 1e9 ? ' / ' + G.maxWaves : ''), hasBoss ? 'Achtung, Boss im Anmarsch!' : G.wave === G.maxWaves ? 'Letzte Welle!' : '');
}
function spawn(s) {
  const d = ENEMIES[s.type], L = G.L;
  if (!SAVE.seen[s.type] && G.mode === 'campaign') { SAVE.seen[s.type] = 1; saveGame(); UI.newEnemy(s.type); }
  const hpm = s.hpm || 1, hp = d.hp * hpMulFor(G.wave - 1) * hpm;
  const p = L.paths[(s.path || 0) % L.paths.length];
  const mini = d.boss && hpm < .6;
  const e = { ab: d.ab || [], dashT: rnd(1, 3), hideT: rnd(2, 4), healT: 1, nosplit: !!s.nosplit, type: s.type, hp, max: hp, p, d: s.d0 || 0, x: 0, y: 0, r: mini ? d.r * .8 : d.r, dmg: mini ? Math.ceil(d.dmg / 2) : d.dmg, slowT: 0, slowF: 0, dead: false, hit: 0, prog: 0, pause: 0, stun: 0, mark: 0, shield: false, selfie: rnd(2, 4), spawnT: 5, pulse: 3, fly: !!d.fly, say: null, wob: Math.random() * 6, ang: Math.PI / 2 };
  if (e.fly) { const a = p.pts[0]; e.x = Math.max(-10, Math.min(W + 10, a[0])); e.y = Math.max(-20, Math.min(H + 10, a[1])); e.d0 = Math.hypot(L.base.x - e.x, L.base.y - e.y); }
  else { const q = posAt(p, e.d); e.x = q.x; e.y = q.y; }
  if (d.boss || Math.random() < .3) e.say = { s: pick(d.q), t: 1.8 };
  if (d.boss && !mini) { G.shake = 6; haptic(30); }
  G.enemies.push(e);
}
function waveClear() {
  const bonus = 6 + G.wave * 2; G.coal += bonus;
  if (G.wave >= G.maxWaves) { endMatch(true); return; }
  G.state = 'upgrade'; G.armed = null; UI.closePop();
  UI.showCards(bonus);
}
function pickCard(u) { u.f(G); G.taken.add(u.id); G.state = 'between'; G.betweenT = 9; UI.onBetween(); }

// ---------- Kampf ----------
let comboKills = 0, chainQ = [];
function hurt(e, dmg, src) {
  if (e.dead) return;
  if (src === 'tower' && G.M.crit > 0 && Math.random() < G.M.crit) { dmg *= 2.5; txt(e.x, e.y - 14, 'KRIT!', '#ff7b4a', 12, .6); }
  if (e.mark > 0) dmg *= 1.25;
  if (e.shield) dmg *= .65;
  if ((src === 'tower' || src === 'unit') && (e.ab.includes('armor') || ENEMIES[e.type].armorBoss)) dmg *= .6;
  e.hp -= dmg; e.hit = .07;
  if (e.hp <= 0) kill(e, src);
}
function kill(e, src) {
  e.dead = true;
  const d = ENEMIES[e.type];
  const rw = Math.max(1, Math.round(d.rw * .8 * G.M.coalMul * (d.boss && e.max < d.hp ? .5 : 1)));
  G.coal += rw; G.kills++;
  txt(e.x, e.y - 8, '+' + rw, '#ffd34d', 12, .9);
  burst(e.x, e.y, ENEMY_COL0[e.type] || (d.look && d.look.col) || '#fff', d.boss ? 40 : 9, d.boss ? 180 : 90);
  if (e.ab.includes('split') && !e.nosplit) for (let k = 0; k < 2; k++) G.spawnQ.unshift({ t: G.waveT, type: e.type, path: G.L.paths.indexOf(e.p), d0: Math.max(0, e.d - k * 12), hpm: .35, nosplit: true });
  if (src === 'bomb') { comboKills++; if (G.M.chain) chainQ.push({ x: e.x, y: e.y }); }
  if (d.boss && e.max >= d.hp * .9) { G.shake = 14; haptic([40, 40, 80]); showBanner(d.n + ' erledigt!', 'Glück Auf!'); ring(e.x, e.y, 90, '#ffd34d', .6); }
  else if (Math.random() < .04) txt(e.x, e.y - 22, 'Glück Auf!', '#9fe07a', 12, 1.1);
}
const ENEMY_COL0 = { fan: '#2f6fe8', radler: '#18c2a5', buero: '#7d879c', rentner: '#c9a77c', hipster: '#e0a83a', drohne: '#4fd1c5', gutachter: '#ffd400', birne: '#6b707b', investor: '#2c2c36', raupe: '#ffc21a' };
function explode(x, y, r, dmg, src) {
  for (const e of G.enemies) { if (!e.dead && Math.hypot(e.x - x, e.y - y) <= r + e.r) hurt(e, dmg, src); }
  ring(x, y, r, '#ff9a3c', .4); burst(x, y, '#ff9a3c', 18, 170); burst(x, y, '#ffe27a', 8, 110);
}
function reach(e) {
  e.dead = true; G.base.hp -= e.dmg; G.base.flash = .4; G.shake = Math.max(G.shake, ENEMIES[e.type].boss ? 16 : 6);
  txt(G.L.base.x, G.L.base.y - 70, '−' + e.dmg + ' ❤', '#ff5a5a', 16, 1.2); haptic(25);
  if (G.base.hp <= 0) { G.base.hp = 0; endMatch(false); }
}

// ---------- Fähigkeiten ----------
function abilUnlocked(i) { return SAVE.lvl >= ABIL[i].unlock; }
function cast(i, x, y) {
  const a = ABIL[i];
  if (G.abT[i] > 0 || !abilUnlocked(i)) return;
  G.abT[i] = a.cd * G.M.cdMul;
  if (a.id === 'bomb') {
    comboKills = 0; chainQ = [];
    explode(x, y, G.M.bombR, G.M.bombDmg, 'bomb');
    for (let k = 0; k < chainQ.length && k < 30; k++) explode(chainQ[k].x, chainQ[k].y, 40, 25, 'chain');
    G.shake = Math.max(G.shake, 8);
    if (comboKills >= 3) {
      const bonus = (comboKills - 2) * 6; G.coal += bonus;
      const name = comboKills >= 6 ? 'MEGA-RUMS' : comboKills >= 5 ? 'FÜNFFACH' : comboKills >= 4 ? 'VIERFACH' : 'DREIFACH';
      txt(x, y - 30, name + '! +' + bonus, '#ffd34d', 18, 1.4); G.maxCombo = Math.max(G.maxCombo, comboKills);
    }
  } else if (a.id === 'gas') {
    G.zones.push({ x, y, r: 60, t: G.M.gasDur, max: G.M.gasDur, seed: Math.random() * 10 });
  } else if (a.id === 'shift') {
    G.L.paths.forEach((p, pi) => { for (let k = 0; k < Math.ceil(G.M.shiftN / G.L.paths.length) + (pi === 0 ? 0 : 0); k++) G.units.push({ p, d: p.total - 10 - k * 20, hp: 40, hc: 0, x: G.L.base.x, y: G.L.base.y, dead: false }); });
    txt(G.L.base.x, G.L.base.y - 90, 'Schichtwechsel!', '#ffd34d', 16, 1.2);
  } else if (a.id === 'curry') {
    G.curryT = G.M.curryDur; G.base.hp = Math.min(G.base.max, G.base.hp + G.M.curryHeal);
    showBanner('Currywurst-Pause! 🌭', 'Türme feuern doppelt so schnell');
  }
}

// ---------- Update ----------
function update(dt) {
  G.t += dt; G.waveT += dt; G.wheel += dt;
  while (G.spawnQ.length && G.spawnQ[0].t <= G.waveT && !G.paused) spawn(G.spawnQ.shift());
  for (let i = 0; i < G.abT.length; i++) G.abT[i] = Math.max(0, G.abT[i] - dt);
  if (G.curryT > 0) G.curryT -= dt;
  const L = G.L, base = L.base;

  // Gutachter-Aura
  const guts = G.enemies.filter(e => e.ab.includes('shield') && !e.dead);
  for (const e of G.enemies) e.shield = guts.some(g => g !== e && Math.hypot(g.x - e.x, g.y - e.y) < 60);

  for (const e of G.enemies) {
    if (e.dead) continue;
    const d = ENEMIES[e.type];
    e.slowT -= dt; e.hit -= dt; e.wob += dt * 8; e.mark -= dt;
    if (e.say) { e.say.t -= dt; if (e.say.t <= 0) e.say = null; }
    if (e.ab.includes('regen')) e.hp = Math.min(e.max, e.hp + e.max * .03 * dt);
    if (e.ab.includes('heal')) { e.healT -= dt; if (e.healT <= 0) { e.healT = 1; for (const o of G.enemies) if (o !== e && !o.dead && Math.hypot(o.x - e.x, o.y - e.y) < 60) o.hp = Math.min(o.max, o.hp + o.max * .05); ring(e.x, e.y, 60, '#7df08a', .3); } }
    if (e.ab.includes('hide')) { e.hideT -= dt; if (e.hideT <= 0) { e.hidden = !e.hidden; e.hideT = e.hidden ? 1.2 : 4.5; } }
    if (e.ab.includes('dash')) { e.dashT -= dt; if (e.dashT <= 0) { e.dashing = !e.dashing; e.dashT = e.dashing ? .8 : 3; } }
    if (e.ab.includes('stun')) {
      e.selfie -= dt;
      if (e.selfie <= 0) {
        e.selfie = 4.5; e.pause = .9;
        let best = null, bd = 95;
        G.towers.forEach((t, i) => { if (!t) return; const dd = Math.hypot(G.slots[i][0] - e.x, G.slots[i][1] - e.y); if (dd < bd) { bd = dd; best = t; } });
        if (best) { best.stun = 2.2; txt(e.x, e.y - 16, '📸 Selfie!', '#fff', 12, 1); ring(e.x, e.y, 30, '#ffffff', .25); }
      }
    }
    if (e.ab.includes('summon')) {
      e.spawnT -= dt;
      if (e.spawnT <= 0) { e.spawnT = 6; if (!e.fly) for (let k = 0; k < 2; k++) spawn({ type: d.sumType || 'fan', path: G.L.paths.indexOf(e.p), d0: Math.max(0, e.d - 10 - k * 14), hpm: d.boss ? .8 : .5 }); txt(e.x, e.y - 30, 'Verstärkung!', '#ffd34d', 13, 1); }
    }
    if (e.ab.includes('pulse')) {
      e.pulse -= dt;
      if (e.pulse <= 0) { e.pulse = 3; ring(e.x, e.y, 70, '#ffc21a', .5); G.shake = Math.max(G.shake, 5); G.towers.forEach((t, i) => { if (t && Math.hypot(G.slots[i][0] - e.x, G.slots[i][1] - e.y) < 70) t.stun = 1.5; }); }
    }
    if (e.stun > 0) { e.stun -= dt; continue; }
    if (e.pause > 0) { e.pause -= dt; continue; }
    const sp = d.sp * G.M.enemySlow * (e.slowT > 0 ? 1 - e.slowF : 1) * (e.dashing ? 2.4 : 1);
    if (e.fly) {
      const dx = base.x - e.x, dy = base.y - 30 - e.y, dl = Math.hypot(dx, dy);
      if (dl < 12) { reach(e); continue; }
      e.x += dx / dl * sp * dt; e.y += dy / dl * sp * dt; e.prog = 1 - dl / e.d0;
    } else {
      e.d += sp * dt;
      if (e.d >= e.p.total) { reach(e); continue; }
      const q = posAt(e.p, e.d);
      if (q.x !== e.x || q.y !== e.y) e.ang = Math.atan2(q.y - e.y, q.x - e.x);
      e.x = q.x; e.y = q.y; e.prog = e.d / e.p.total;
    }
  }
  if (G.state !== 'play') return;

  // Türme
  G.towers.forEach((t, i) => {
    if (!t) return;
    const pos = { x: G.slots[i][0], y: G.slots[i][1] };
    t.cd -= dt; t.fire -= dt;
    if (t.stun > 0) { t.stun -= dt; return; }
    const st = tStats(t), def = TOWERS[t.type];
    const inR = e => !e.dead && !e.hidden && dist(pos, e) <= st.range + e.r * .5;
    if (t.type === 'lampe') {
      let any = false;
      for (const e of G.enemies) if (inR(e)) { any = true; applySlow(e, st.slow, .2); if (t.lvl >= 5) e.mark = .2; }
      if (any && t.cd <= 0) { t.cd = st.rate; t.fire = .15; for (const e of G.enemies) if (inR(e)) hurt(e, st.dmg, 'tower'); }
      return;
    }
    let tg = null, bp = -1;
    for (const e of G.enemies) if (inR(e) && e.prog > bp) { bp = e.prog; tg = e; }
    if (!tg) return;
    t.ang = Math.atan2(tg.y - pos.y, tg.x - pos.x);
    if (t.cd > 0) return;
    t.cd = st.rate; t.fire = .12;
    if (t.type === 'kumpel') {
      hurt(tg, st.dmg, 'tower'); burst(tg.x, tg.y, '#ffd56b', 3, 60);
      t.hits = (t.hits || 0) + 1; if (t.lvl >= 5 && t.hits % 4 === 0 && !ENEMIES[tg.type].boss) { tg.stun = .5; txt(tg.x, tg.y - 14, '💫', '#fff', 12, .6); }
    } else if (t.type === 'lore') {
      G.projs.push({ k: 'coal', x: pos.x, y: pos.y, tg, tx: tg.x, ty: tg.y, dmg: st.dmg, splash: st.splash, glut: t.lvl >= 5, sp: 300 });
    } else if (t.type === 'tauben') {
      const targets = [tg];
      if (t.lvl >= 5) for (const e of G.enemies) { if (targets.length >= 3) break; if (!targets.includes(e) && inR(e)) targets.push(e); }
      for (const e of targets) G.projs.push({ k: 'pigeon', x: pos.x, y: pos.y - 10, tg: e, tx: e.x, ty: e.y, dmg: st.dmg, sp: 220, ang: 0, fl: Math.random() * 6 });
    } else if (t.type === 'bagger') {
      const ux = Math.cos(t.ang), uy = Math.sin(t.ang);
      for (const e of G.enemies) {
        if (e.dead) continue; const rx = e.x - pos.x, ry = e.y - pos.y, along = rx * ux + ry * uy, side = Math.abs(rx * uy - ry * ux);
        if (along > 0 && along < st.range + 10 && side < 14 + e.r) { hurt(e, st.dmg, 'tower'); if (t.lvl >= 5 && !e.fly && !e.dead && !ENEMIES[e.type].boss) e.d = Math.max(0, e.d - 25); }
      }
      for (let k = 0; k < 8; k++) { const f = 20 + k * (st.range - 20) / 8; G.parts.push({ x: pos.x + ux * f, y: pos.y + uy * f, vx: rnd(-30, 30), vy: rnd(-30, 30), life: .4, max: .4, col: '#e8c38a', s: 4 }); }
    }
  });

  // Geschosse
  for (const p of G.projs) {
    if (p.tg && !p.tg.dead) { p.tx = p.tg.x; p.ty = p.tg.y; }
    const dx = p.tx - p.x, dy = p.ty - p.y, dl = Math.hypot(dx, dy), v = p.sp * dt;
    p.ang = Math.atan2(dy, dx); p.fl = (p.fl || 0) + dt * 25;
    if (dl <= v + 4) {
      p.dead = true;
      if (p.k === 'coal') {
        for (const e of G.enemies) if (!e.dead && Math.hypot(e.x - p.tx, e.y - p.ty) <= p.splash + e.r) hurt(e, p.dmg, 'tower');
        ring(p.tx, p.ty, p.splash, '#c9a27a', .25); burst(p.tx, p.ty, '#3a3a40', 8, 90);
        if (p.glut) G.patches.push({ x: p.tx, y: p.ty, r: 22, t: 2, dps: p.dmg * .6 });
      } else {
        if (p.tg && !p.tg.dead) hurt(p.tg, p.dmg * (p.tg.fly ? 2 : 1), 'tower');
        burst(p.tx, p.ty, '#dfe6ee', 6, 70);
      }
    } else { p.x += dx / dl * v; p.y += dy / dl * v; }
  }

  // Kumpel-Trupp
  for (const u of G.units) {
    u.hc -= dt; let fight = false;
    for (const e of G.enemies) {
      if (e.dead || e.fly) continue;
      if (Math.hypot(e.x - u.x, e.y - u.y) < e.r + 9) {
        fight = true;
        if (u.hc <= 0) { u.hc = .35; hurt(e, 25 * (1 + xpBonus(SAVE.lvl)), 'unit'); u.hp -= ENEMIES[e.type].dmg * 6; burst(u.x, u.y, '#ffd56b', 4, 70); }
        break;
      }
    }
    u.d -= (fight ? 20 : 80) * dt;
    if (u.d <= 0 || u.hp <= 0) { u.dead = true; burst(u.x, u.y, '#ff8a1f', 6, 60); continue; }
    const q = posAt(u.p, u.d); u.x = q.x; u.y = q.y;
  }

  for (const z of G.zones) { z.t -= dt; for (const e of G.enemies) if (!e.dead && Math.hypot(e.x - z.x, e.y - z.y) <= z.r + e.r) { hurt(e, G.M.gasDps * dt, 'gas'); applySlow(e, .5, .25); } }
  for (const z of G.patches) { z.t -= dt; for (const e of G.enemies) if (!e.dead && !e.fly && Math.hypot(e.x - z.x, e.y - z.y) <= z.r + e.r) hurt(e, z.dps * dt, 'glut'); }

  fx(dt);
  G.enemies = G.enemies.filter(e => !e.dead); G.projs = G.projs.filter(p => !p.dead); G.units = G.units.filter(u => !u.dead);
  G.zones = G.zones.filter(z => z.t > 0); G.patches = G.patches.filter(z => z.t > 0);
  if (G.state === 'play' && G.spawnQ.length === 0 && G.enemies.length === 0) waveClear();
}
function fx(dt) {
  for (const p of G.parts) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= .92; p.vy *= .92; }
  for (const r of G.rings) r.life -= dt;
  for (const t of G.texts) { t.life -= dt; t.y -= 22 * dt; }
  G.parts = G.parts.filter(p => p.life > 0); G.rings = G.rings.filter(r => r.life > 0); G.texts = G.texts.filter(t => t.life > 0);
  G.shake = Math.max(0, G.shake - dt * 30); G.base.flash = Math.max(0, G.base.flash - dt);
  if (G.banner) { G.banner.t -= dt; if (G.banner.t <= 0) G.banner = null; }
}

// ---------- Ende ----------
function endMatch(win) {
  if (G.state === 'over') return;
  G.state = 'over'; G.armed = null; UI.closePop();
  setTimeout(() => UI.matchEnd(win), win ? 700 : 1000);
}

// ---------- Bauen ----------
function build(i, k) {
  const c = tcost(k); if (G.towers[i] || G.coal < c) return false;
  G.coal -= c; G.towers[i] = { type: k, lvl: 1, cd: 0, fire: 0, stun: 0, ang: -1.57, spent: c, hits: 0 };
  ring(G.slots[i][0], G.slots[i][1], 26, '#ffd34d'); burst(G.slots[i][0], G.slots[i][1], '#c98a2e', 10, 80); return true;
}
function upgrade(i) {
  const t = G.towers[i]; if (!t || t.lvl >= maxTowerLvl(SAVE.lvl)) return false;
  const c = upcost(t); if (G.coal < c) return false;
  G.coal -= c; t.spent += c; t.lvl++;
  ring(G.slots[i][0], G.slots[i][1], 30, '#ffd34d'); txt(G.slots[i][0], G.slots[i][1] - 26, t.lvl === 5 ? 'MEISTER!' : 'Stufe ' + t.lvl, '#ffd34d', 13, 1); return true;
}
function sell(i) { const t = G.towers[i]; if (!t) return; G.coal += Math.round(t.spent * .6); G.towers[i] = null; burst(G.slots[i][0], G.slots[i][1], '#aaa', 10, 80); }

// ================= Rendern =================
function resizeCanvas() {
  const st = document.getElementById('stage'); const sw = st.clientWidth, sh = st.clientHeight;
  if (!sw || !sh) return;
  scale = Math.min(sw / W, sh / H); dpr = Math.min(3, window.devicePixelRatio || 1);
  cv.style.width = (W * scale) + 'px'; cv.style.height = (H * scale) + 'px';
  cv.width = Math.round(W * scale * dpr); cv.height = Math.round(H * scale * dpr);
  if (G) buildBg();
}
function buildBg() {
  bg.width = cv.width; bg.height = cv.height;
  bctx.setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0);
  paintBg(bctx, G.L, G.slots);
}
function render(now) {
  if (!G) return;
  const sh = G.shake, sx = sh ? rnd(-sh, sh) * .5 : 0, sy = sh ? rnd(-sh, sh) * .5 : 0;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#0d0d0f'; ctx.fillRect(0, 0, cv.width, cv.height);
  ctx.drawImage(bg, sx * scale * dpr, sy * scale * dpr);
  ctx.setTransform(scale * dpr, 0, 0, scale * dpr, sx * scale * dpr, sy * scale * dpr);
  const c = ctx;

  for (const z of G.zones) {
    const a = Math.min(1, z.t / .6) * .55;
    circ(c, z.x, z.y, z.r, rg(c, z.x, z.y, 4, z.r, ['rgba(190,240,90,' + a + ')', 'rgba(120,190,40,0)']));
    for (let k = 0; k < 5; k++) { const an = now * .8 + k * 1.26 + z.seed; circ(c, z.x + Math.cos(an) * z.r * .5, z.y + Math.sin(an) * z.r * .5, z.r * .3, 'rgba(210,250,130,' + a * .35 + ')'); }
  }
  for (const z of G.patches) { circ(c, z.x, z.y, z.r, rg(c, z.x, z.y, 2, z.r, ['rgba(255,170,60,' + .5 * Math.min(1, z.t) + ')', 'rgba(255,80,20,0)'])); }

  // Bauplätze
  const showSlots = G.state !== 'over';
  G.slots.forEach((s, i) => {
    const t = G.towers[i];
    if (G.sel === i && t) { const st = tStats(t); circ(c, s[0], s[1], st.range, 'rgba(255,211,77,.1)', 'rgba(255,211,77,.7)', 1.5); }
    if (!t && showSlots) {
      const on = G.sel === i, pulse = G.state === 'build' || G.state === 'between' ? .5 + Math.sin(now * 4 + i) * .2 : .35;
      ell(c, s[0], s[1] + 3, 17, 7, 'rgba(0,0,0,.2)');
      circ(c, s[0], s[1], 16, on ? 'rgba(255,211,77,.45)' : 'rgba(255,255,255,' + (pulse * .35) + ')', on ? '#ffd34d' : 'rgba(255,255,255,' + (pulse + .2) + ')', 2);
      c.fillStyle = on ? '#4a3200' : 'rgba(255,255,255,' + (pulse + .3) + ')'; c.font = '900 18px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('+', s[0], s[1] + 1);
    }
  });

  drawBase(c, (THEMES[G.L.th] || THEMES.city).base, G.L.base, now, G.base.flash, G.base.hp / G.base.max);

  // Türme
  G.towers.forEach((t, i) => {
    if (!t) return; const [x, y] = G.slots[i];
    if (G.curryT > 0) circ(c, x, y, 25 + Math.sin(now * 10) * 2, 'rgba(255,140,40,.28)');
    if (t.type === 'lampe' && t.fire > 0) circ(c, x, y, tStats(t).range, 'rgba(255,230,120,.12)');
    dSpr(c, TSPR[t.type + '_base'], x, y);
    drawTowerTop(c, t, x, y, now, G.curryT > 0);
    for (let l = 0; l < t.lvl; l++) { const px = x - (t.lvl - 1) * 4 + l * 8; if (t.lvl === 5) star(c, px, y + 20, 3.6, '#ffd34d'); else circ(c, px, y + 20, 2.8, '#ffd34d', '#7a5200', .8); }
    if (t.stun > 0) { circ(c, x, y, 19, 'rgba(200,210,230,.6)'); c.font = '13px sans-serif'; c.textAlign = 'center'; c.fillText('💫', x + 12, y - 14); }
  });

  for (const u of G.units) { ell(c, u.x, u.y + 8, 6, 2.5, 'rgba(0,0,0,.25)'); dSpr(c, TSPR.miner, u.x, u.y - 2 + Math.sin(now * 14 + u.d) * 1.5, .9); }

  // Gegner
  const sorted = G.enemies.slice().sort((a, b) => (a.fly - b.fly) || (a.y - b.y));
  for (const e of sorted) {
    const d = ENEMIES[e.type], bob = Math.abs(Math.sin(e.wob)) * -2.2;
    if (e.hidden) c.globalAlpha = .3;
    const shp = d.shape && d.shape !== 'chibi' ? d.shape : null, col = d.look ? d.look.col : '#888';
    if (e.type === 'drohne') drawDrone(c, e.x, e.y + bob, now);
    else if (shp === 'ball') drawBall(c, e.x, e.y, e.r, now);
    else if (shp === 'dozer') { if (d.look) drawDozerCol(c, e.x, e.y, e.ang, now, col, e.r / 24); else drawDozer(c, e.x, e.y, e.ang, now); }
    else if (shp === 'bus') drawBus(c, e.x, e.y, e.ang, col, now);
    else if (shp === 'train') drawTrain(c, e.x, e.y, e.ang, col, now);
    else if (shp === 'crane') drawCrane(c, e.x, e.y, col, now);
    else if (shp === 'ufo') drawUfo(c, e.x, e.y + bob, col, now);
    else if (shp === 'boat') drawBoat(c, e.x, e.y, e.ang, col, now);
    else {
      ell(c, e.x, e.y + e.r * .95, e.r * .8, e.r * .3, 'rgba(0,0,0,.25)');
      const spr = ESPR[e.type] || charSprite(e.type), base = d.boss && d.look ? 20 : d.r;
      if (spr) dSpr(c, spr, e.x, e.y + bob, e.r / base);
      if (e.hit > 0) { c.globalAlpha = .55; circ(c, e.x, e.y + bob, e.r * .9, '#fff'); c.globalAlpha = 1; }
    }
    c.globalAlpha = 1;
    if (e.shield) circ(c, e.x, e.y, e.r + 4, null, 'rgba(255,212,0,.8)', 1.5);
    if (e.dashing) circ(c, e.x, e.y, e.r + 3, null, 'rgba(255,120,60,.8)', 1.5);
    if (e.slowT > 0) circ(c, e.x, e.y + 2, e.r + 2, null, 'rgba(140,230,255,.85)', 2);
    if (e.stun > 0) { c.font = '12px sans-serif'; c.textAlign = 'center'; c.fillText('💫', e.x, e.y - e.r - 6); }
    if (e.pause > 0 && e.ab.includes('stun')) { c.font = '12px sans-serif'; c.textAlign = 'center'; c.fillText('📸', e.x + 11, e.y - 12); }
    if (e.hp < e.max && !(d.boss && e.max >= d.hp * .6)) { const w = d.boss ? 40 : 22; box(c, e.x - w / 2 - 1, e.y - e.r - 10, w + 2, 6, 3, 'rgba(0,0,0,.6)'); box(c, e.x - w / 2, e.y - e.r - 9, w * Math.max(0, e.hp / e.max), 4, 2, e.hp / e.max > .5 ? '#5fe06a' : e.hp / e.max > .25 ? '#ffc21a' : '#ff4d4d'); }
    if (e.say) {
      c.font = '800 10px Nunito, sans-serif'; const tw = c.measureText(e.say.s).width + 12;
      const bx = Math.min(W - tw - 2, Math.max(2, e.x - tw / 2)), by = e.y - e.r - 30;
      c.globalAlpha = Math.min(1, e.say.t * 3); box(c, bx, by, tw, 16, 8, '#fff', 'rgba(0,0,0,.25)', 1);
      c.fillStyle = '#2a1b10'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(e.say.s, bx + 6, by + 8.5); c.globalAlpha = 1;
    }
  }

  for (const p of G.projs) {
    if (p.k === 'coal') { circ(c, p.x, p.y, 5, rg(c, p.x - 2, p.y - 2, .5, 6, ['#6b6f7a', '#16171b']), '#000', .6); }
    else pigeon(c, p.x, p.y, p.ang, p.fl, 1);
  }

  for (const r of G.rings) { const k = 1 - r.life / r.max; c.globalAlpha = Math.max(0, r.life / r.max); circ(c, r.x, r.y, r.r * (.4 + .6 * k), null, r.col, 3); c.globalAlpha = 1; }
  for (const p of G.parts) { c.globalAlpha = Math.max(0, p.life / p.max); c.fillStyle = p.col; c.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); }
  c.globalAlpha = 1;
  for (const t of G.texts) {
    c.globalAlpha = Math.min(1, t.life / t.max * 2); c.font = '900 ' + t.size + 'px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.lineWidth = 3.5; c.strokeStyle = 'rgba(40,20,0,.85)'; c.strokeText(t.s, t.x, t.y); c.fillStyle = t.col; c.fillText(t.s, t.x, t.y);
  }
  c.globalAlpha = 1;

  // Boss-Leiste
  const boss = G.enemies.find(e => ENEMIES[e.type].boss && e.max >= ENEMIES[e.type].hp * .6);
  if (boss) {
    const f = Math.max(0, boss.hp / boss.max);
    box(c, 40, 10, 320, 22, 11, 'rgba(20,10,30,.75)', 'rgba(255,255,255,.3)', 1);
    box(c, 44, 14, 312 * f, 14, 7, lg(c, 0, 14, 0, 28, ['#ff7a7a', '#d7263d']));
    c.font = '900 11px Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText(ENEMIES[boss.type].n, 200, 21.5);
  }

  if (G.base.flash > 0) { c.fillStyle = 'rgba(255,40,40,' + G.base.flash * .3 + ')'; c.fillRect(0, 0, W, H); }
  if (G.curryT > 0) { c.strokeStyle = 'rgba(255,140,40,' + (.35 + .2 * Math.sin(now * 8)) + ')'; c.lineWidth = 6; c.strokeRect(3, 3, W - 6, H - 6); }

  if (G.banner) {
    const b = G.banner, a = Math.max(0, Math.min(1, b.t * 2, (2.2 - b.t) * 4)); c.globalAlpha = a;
    const y = H * .4, hh = b.sub ? 74 : 54;
    c.fillStyle = lg(c, 0, y, 0, y + hh, ['rgba(40,20,60,.0)', 'rgba(40,20,60,.75)', 'rgba(40,20,60,.0)']); c.fillRect(0, y, W, hh);
    c.font = '32px "Lilita One", Nunito, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.lineWidth = 6; c.strokeStyle = '#5a2a00'; c.strokeText(b.s, W / 2, y + 26); c.fillStyle = lg(c, 0, y + 12, 0, y + 40, ['#fff3a8', '#ffb703']); c.fillText(b.s, W / 2, y + 26);
    if (b.sub) { c.font = '800 13px Nunito, sans-serif'; c.fillStyle = '#fff'; c.fillText(b.sub, W / 2, y + 54); }
    c.globalAlpha = 1;
  }
}
function star(c, x, y, r, col) {
  c.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = '#7a5200'; c.lineWidth = .8; c.stroke();
}

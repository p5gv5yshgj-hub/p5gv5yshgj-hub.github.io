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
    bombDmg: 40 * (1 + .12 * permR('bomb')) * (1 + xpBonus(SAVE.lvl)) * (sk('ab1') ? 1.25 : 1), bombR: 55, cdMul: (1 - .05 * permR('cd')) * (sk('ab5') ? .9 : 1), towerDmg: (1 + .06 * permR('dmg')) * (sk('su5') ? 1.08 : 1),
    towerRange: (1 + .04 * permR('range')) * (sk('su3') ? 1.05 : 1), towerRate: 1, coalMul: (1 + .06 * permR('loot')) * (sk('hx5') ? 1.15 : 1), gasDur: 5 + (sk('ab2') ? 2 : 0), gasDps: 9 * (1 + xpBonus(SAVE.lvl)), shiftN: 3 + (sk('ab3') ? 2 : 0),
    curryDur: 5 + (sk('ab4') ? 2 : 0), curryHeal: 1, chain: false, costMul: 1 - .04 * permR('cost'), crit: sk('hx2') ? .05 : 0, enemySlow: 1
  };
}

// ---------- Start ----------
function newMatch(mode, idx, carry, modeKey) {
  const L = getLevel(idx);
  const M = carry ? carry.M : baseMods();
  modeKey = modeKey || 'std';
  let hpMax = carry && carry.base ? carry.base.max : L.hp + 2 * permR('hp') + (sk('su4') ? 5 : 0);
  if (modeKey === 'chimps') hpMax = 1;
  G = {
    mode, idx, L, M, slots: L.slots,
    modeKey, coal: L.coal + 15 * permR('coal') + (mode === 'runs' ? 40 : 0) + (sk('ec1') ? 50 : 0) + (sk('hx3') ? 30 : 0),
    placing: null, maxTowers: 0, types: new Set(), usedAbil: false, sold: false, highTier: false, tid: 0,
    base: carry && carry.base ? carry.base : { hp: hpMax, max: hpMax, flash: 0 },
    towers: [],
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
  if (G.mode === 'campaign') return levelHpMul(G.idx, w) * (G.modeKey === 'hard' || G.modeKey === 'chimps' ? 1.5 : 1);
  const prog = 1 + Math.min(3, (SAVE.maxLevel || 0) / 500);
  let m = (1 + w * .3) * (G.mode === 'runs' ? (1.2 + G.runStage * .25) * prog : 1.1 * prog);
  if (G.mode === 'endless' && w > 15) m *= 1 + (w - 15) * .05;
  return m;
}

// ---------- Hilfen ----------
const tcost = k => Math.round(TOWERS[k].cost * G.M.costMul * (k === 'lore' && sk('sw2') ? .9 : 1));
function upcost(t, p) {
  const tier = t.tiers[p] + 1, u = TOWERS[t.type].paths[p][tier - 1];
  let c = u.c * G.M.costMul * (sk('ec4') ? .95 : 1);
  if (tier === 1 && sk('sw4')) c *= .5; if (tier === 5 && sk('hx4')) c *= .9;
  if (G.modeKey === 'hard' || G.modeKey === 'chimps') c *= 1.08;
  return Math.round(c);
}
function computeE(t) {
  const d = TOWERS[t.type], E = { dmg: 1, rate: 1, range: 1, pierce: 0, multi: 0, splash: 0, slow: 0, stun: d.stun || 0, burn: 0, boss: 1, knock: 0, income: d.income || 0, heal: 0, buffRate: d.buffRate || 1, buffRange: 1, buffDmg: 1, interest: 0, lotto: 0, cdBuff: 1, globalDmg: 1, globalSlow: 0, hitSlow: 0, cluster: 0 };
  t.tiers.forEach((n, p) => { for (let i = 0; i < n; i++) { const e = d.paths[p][i].e; for (const k in e) { const v = e[k]; if (['dmg', 'rate', 'range', 'boss', 'buffRate', 'buffRange', 'buffDmg', 'cdBuff', 'globalDmg'].includes(k)) E[k] *= v; else if (typeof E[k] === 'number' && !['detect', 'ap'].includes(k)) E[k] += v; else E[k] = v; } } });
  if (t.type === 'kumpel' && sk('sw1')) E.pierce += 1;
  if (t.type === 'kumpel' && sk('su2')) E.detect = 1;
  if (t.type === 'lampe' && sk('sw3')) E.slow += .08;
  if (t.type === 'lore' && sk('sw5')) E.ap = 1;
  if (t.type === 'kapelle' && sk('su1')) E.range *= 1.1;
  if (t.type === 'budchen' && sk('ec2')) E.income += 10;
  t.E = E;
}
function tStats(t) {
  const d = TOWERS[t.type], E = t.E, B = t.buf || { rate: 1, dmg: 1, range: 1 };
  return {
    dmg: d.dmg * E.dmg * G.M.towerDmg * (1 + xpBonus(SAVE.lvl)) * B.dmg * (G.globalDmg || 1),
    range: d.global || E.global ? 9999 : d.range * E.range * G.M.towerRange * B.range,
    rate: d.rate * E.rate / G.M.towerRate / (G.curryT > 0 ? 2 : 1) * B.rate,
    slow: Math.min(.8, (d.slow || 0) + E.slow), splash: (d.splash || 0) + E.splash, pierce: 1 + E.pierce, multi: 1 + E.multi,
    detect: !!(E.detect || B.detect), ap: !!(E.ap || B.ap), stun: E.stun, burn: E.burn, boss: E.boss, knock: E.knock
  };
}
function towerLabel(t) { return t.tiers.join('-'); }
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
  e.camo = !!s.camo;
  if (e.fly) { const a = p.pts[0]; e.x = Math.max(-10, Math.min(W + 10, a[0])); e.y = Math.max(-20, Math.min(H + 10, a[1])); e.d0 = Math.hypot(L.base.x - e.x, L.base.y - e.y); }
  else { const q = posAt(p, e.d); e.x = q.x; e.y = q.y; }
  if (d.boss || Math.random() < .3) e.say = { s: pick(d.q), t: 1.8 };
  if (d.boss && !mini) { G.shake = 6; haptic(30); }
  G.enemies.push(e);
}
function waveClear() {
  let bonus = 6 + G.wave * 2;
  let inc = 0, heal = 0, interest = sk('ec3') ? .02 : 0, lotto = 0;
  for (const t of G.towers) { const E = t.E; if (TOWERS[t.type].kind === 'income' || E.income) { inc += E.income; heal += E.heal || 0; interest += E.interest || 0; lotto += E.lotto || 0; } }
  if (G.modeKey === 'chimps') { inc = 0; heal = 0; interest = 0; lotto = 0; }
  if (lotto && Math.random() < .15 * lotto) { inc += 100 * lotto; showBanner('Lotto-Gewinn! 🎟️', '+' + 100 * lotto + ' Kohle'); }
  inc += Math.round(G.coal * Math.min(.25, interest));
  bonus += inc; G.coal += bonus;
  if (heal) G.base.hp = Math.min(G.base.max, G.base.hp + heal);
  for (const t of G.towers) if (TOWERS[t.type].kind === 'income') txt(t.x, t.y - 26, '+' + Math.round(t.E.income), '#ffd34d', 13, 1.4);
  if (G.wave >= G.maxWaves) { endMatch(true); return; }
  G.armed = null; UI.closePop();
  if (G.modeKey === 'chimps') { G.state = 'between'; G.betweenT = 9; UI.onBetween(); return; }
  G.state = 'upgrade'; UI.showCards(bonus);
}
function pickCard(u) { u.f(G); G.taken.add(u.id); G.state = 'between'; G.betweenT = 9; UI.onBetween(); }

// ---------- Kampf ----------
let comboKills = 0, chainQ = [];
function hurt(e, dmg, src, ap) {
  if (e.dead) return;
  if (src === 'tower' && G.M.crit > 0 && Math.random() < G.M.crit) { dmg *= 2.5; txt(e.x, e.y - 14, 'KRIT!', '#ff7b4a', 12, .6); }
  if (e.mark > 0) dmg *= 1.25;
  if (e.shield) dmg *= .65;
  if ((src === 'tower' || src === 'unit') && !ap && (e.ab.includes('armor') || ENEMIES[e.type].armorBoss)) dmg *= .6;
  e.hp -= dmg; e.hit = .07;
  if (e.hp <= 0) kill(e, src);
}
function kill(e, src) {
  e.dead = true;
  const d = ENEMIES[e.type];
  const rw = Math.max(1, Math.round(d.rw * .8 * G.M.coalMul * (d.boss && e.max < d.hp ? .5 : 1) * (G.modeKey === 'half' ? .5 : 1)));
  if (d.child && !e.fly) for (let k = 0; k < d.childN; k++) G.spawnQ.unshift({ t: G.waveT, type: d.child, path: G.L.paths.indexOf(e.p), d0: Math.max(0, e.d - k * 10), hpm: 1, camo: e.camo });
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
  if (G.abT[i] > 0 || !abilUnlocked(i) || G.modeKey === 'chimps') return;
  G.abT[i] = a.cd * G.M.cdMul; G.usedAbil = true;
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
    if (e.burnT > 0) { e.burnT -= dt; e.hp -= e.burnD * dt; if (e.hp <= 0) { kill(e, 'burn'); continue; } }
    if (e.ab.includes('regen')) e.hp = Math.min(e.max, e.hp + e.max * .03 * dt);
    if (e.ab.includes('heal')) { e.healT -= dt; if (e.healT <= 0) { e.healT = 1; for (const o of G.enemies) if (o !== e && !o.dead && Math.hypot(o.x - e.x, o.y - e.y) < 60) o.hp = Math.min(o.max, o.hp + o.max * .05); ring(e.x, e.y, 60, '#7df08a', .3); } }
    if (e.ab.includes('hide')) { e.hideT -= dt; if (e.hideT <= 0) { e.hidden = !e.hidden; e.hideT = e.hidden ? 1.2 : 4.5; } }
    if (e.ab.includes('dash')) { e.dashT -= dt; if (e.dashT <= 0) { e.dashing = !e.dashing; e.dashT = e.dashing ? .8 : 3; } }
    if (e.ab.includes('stun')) {
      e.selfie -= dt;
      if (e.selfie <= 0) {
        e.selfie = 4.5; e.pause = .9;
        let best = null, bd = 95;
        for (const t of G.towers) { const dd = Math.hypot(t.x - e.x, t.y - e.y); if (dd < bd) { bd = dd; best = t; } }
        if (best) { best.stun = 2.2; txt(e.x, e.y - 16, '📸 Selfie!', '#fff', 12, 1); ring(e.x, e.y, 30, '#ffffff', .25); }
      }
    }
    if (e.ab.includes('summon')) {
      e.spawnT -= dt;
      if (e.spawnT <= 0) { e.spawnT = 6; if (!e.fly) for (let k = 0; k < 2; k++) spawn({ type: d.sumType || 'fan', path: G.L.paths.indexOf(e.p), d0: Math.max(0, e.d - 10 - k * 14), hpm: d.boss ? .55 : .5 }); txt(e.x, e.y - 30, 'Verstärkung!', '#ffd34d', 13, 1); }
    }
    if (e.ab.includes('pulse')) {
      e.pulse -= dt;
      if (e.pulse <= 0) { e.pulse = 3; ring(e.x, e.y, 70, '#ffc21a', .5); G.shake = Math.max(G.shake, 5); for (const t of G.towers) if (Math.hypot(t.x - e.x, t.y - e.y) < 70) t.stun = 1.5; }
    }
    if (e.stun > 0) { e.stun -= dt; continue; }
    if (e.pause > 0) { e.pause -= dt; continue; }
    const sp = d.sp * G.M.enemySlow * (G.modeKey === 'hard' || G.modeKey === 'chimps' ? 1.1 : 1) * (1 - (G.globalSlow || 0)) * (e.slowT > 0 ? 1 - e.slowF : 1) * (e.dashing ? 2.4 : 1);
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

  // Buffs (Kapelle, Büdchen, Leitstand, Polarlicht)
  G.globalDmg = 1; G.globalSlow = 0; let cdB = 1;
  for (const t of G.towers) t.buf = { rate: 1, dmg: 1, range: 1, detect: false, ap: false };
  for (const s2 of G.towers) {
    const E = s2.E;
    if (E.globalDmg > 1) G.globalDmg *= E.globalDmg;
    if (E.globalSlow) G.globalSlow = Math.max(G.globalSlow, E.globalSlow);
    if (E.cdBuff < 1) cdB *= E.cdBuff;
    const isSup = s2.type === 'kapelle' || (s2.type === 'budchen' && (E.buffRate < 1 || E.buffDmg > 1)) || E.buffDetect;
    if (!isSup) continue;
    const r = TOWERS[s2.type].range * E.range * G.M.towerRange;
    for (const t of G.towers) { if (t === s2 || Math.hypot(t.x - s2.x, t.y - s2.y) > r) continue; t.buf.rate *= E.buffRate; t.buf.dmg *= E.buffDmg; t.buf.range *= E.buffRange; if (E.buffDetect) t.buf.detect = true; if (E.buffAp) t.buf.ap = true; }
  }
  G.cdBuff = cdB;
  for (let i = 0; i < G.abT.length; i++) if (cdB < 1) G.abT[i] = Math.max(0, G.abT[i] - dt * (1 / cdB - 1));
  // Türme
  for (const t of G.towers) {
    const pos = t; t.cd -= dt; t.fire -= dt; t.pt = (t.pt || 0) - dt;
    if (t.stun > 0) { t.stun -= dt; continue; }
    const def = TOWERS[t.type], st = tStats(t), E = t.E;
    const vis = e => !e.dead && !e.hidden && (!e.camo || st.detect);
    const inR = e => vis(e) && Math.hypot(pos.x - e.x, pos.y - e.y) <= st.range + e.r * .5;
    const hitE = (e, dm) => { let d2 = dm; if (ENEMIES[e.type].boss) d2 *= st.boss; hurt(e, d2, 'tower', st.ap); if (st.burn && !e.dead) { e.burnT = 2.5; e.burnD = Math.max(e.burnD || 0, d2 * st.burn); } if (E.hitSlow) applySlow(e, E.hitSlow, 1); };
    const stunE = (e, s3) => { if (s3 > 0 && !e.dead && (!ENEMIES[e.type].boss || E.stunBoss)) e.stun = Math.max(e.stun, ENEMIES[e.type].boss ? s3 * .3 : s3); };
    if (def.kind === 'income') continue;
    if (def.kind === 'support') {
      if (E.slow) for (const e of G.enemies) if (inR(e)) applySlow(e, E.slow, .2);
      if (E.mark) for (const e of G.enemies) if (inR(e)) e.mark = .2;
      if (E.pulseStun && t.pt <= 0) { t.pt = 6; ring(t.x, t.y, st.range, '#b38cff', .4); for (const e of G.enemies) if (inR(e)) stunE(e, .4); }
      continue;
    }
    if (def.kind === 'aura') {
      let any = false;
      for (const e of G.enemies) if (inR(e)) { any = true; applySlow(e, st.slow, .2); if (E.mark) e.mark = .2; }
      if (E.pulseStun && any && t.pt <= 0) { t.pt = 5; ring(t.x, t.y, st.range, '#fff3a8', .4); for (const e of G.enemies) if (inR(e)) stunE(e, .5); }
      if (any && t.cd <= 0) { t.cd = st.rate; t.fire = .15; for (const e of G.enemies) if (inR(e)) hitE(e, st.dmg); }
      continue;
    }
    if (def.kind === 'slam') {
      const grounds = G.enemies.filter(e => inR(e) && (!e.fly || E.hitAir));
      if (!grounds.length || t.cd > 0) continue;
      t.cd = st.rate; t.fire = .2;
      for (let m = 0; m < st.multi; m++) for (const e of grounds) { hitE(e, st.dmg); stunE(e, st.stun); }
      ring(t.x, t.y, st.range, '#c8ccd3', .3); G.shake = Math.max(G.shake, 2);
      continue;
    }
    const cands = G.enemies.filter(inR);
    if (!cands.length) continue;
    const pr = t.target || 'first';
    cands.sort((a2, b2) => pr === 'last' ? a2.prog - b2.prog : pr === 'strong' ? b2.hp - a2.hp : pr === 'close' ? Math.hypot(a2.x - t.x, a2.y - t.y) - Math.hypot(b2.x - t.x, b2.y - t.y) : b2.prog - a2.prog);
    const tg = cands[0];
    t.ang = Math.atan2(tg.y - pos.y, tg.x - pos.x);
    if (t.cd > 0) continue;
    t.cd = st.rate; t.fire = .12; t.hits = (t.hits || 0) + 1;
    if (def.kind === 'single' || def.kind === 'sniper') {
      for (let m = 0; m < st.multi; m++) cands.slice(0, st.pierce).forEach(e => { hitE(e, st.dmg); burst(e.x, e.y, def.kind === 'sniper' ? '#ffffff' : '#ffd56b', 3, 60); if (st.stun && t.hits % 4 === 0) stunE(e, st.stun); });
      if (def.kind === 'sniper') G.lines.push({ x1: t.x, y1: t.y - 10, x2: tg.x, y2: tg.y, life: .08 });
    } else if (def.kind === 'splash') {
      G.projs.push({ k: 'coal', x: pos.x, y: pos.y, tg, tx: tg.x, ty: tg.y, dmg: st.dmg, splash: st.splash, glut: !!E.glut, cluster: E.cluster, stun: st.stun, burn: st.burn, boss: st.boss, ap: st.ap, sp: 300 });
    } else if (def.kind === 'homing') {
      const n = st.multi; for (let m = 0; m < n; m++) { const e = cands[m % cands.length]; G.projs.push({ k: 'pigeon', x: pos.x + rnd(-6, 6), y: pos.y - 10, tg: e, tx: e.x, ty: e.y, dmg: st.dmg, splash: E.splash, stun: st.stun, hitSlow: E.hitSlow, boss: st.boss, ap: st.ap, sp: 220, ang: 0, fl: Math.random() * 6 }); }
    } else if (def.kind === 'line') {
      for (let m = 0; m < st.multi; m++) {
        const a3 = t.ang + (m ? .35 * (m % 2 ? 1 : -1) : 0), ux = Math.cos(a3), uy = Math.sin(a3), wd = E.wide ? 24 : 14;
        for (const e of G.enemies) { if (e.dead || (e.camo && !st.detect)) continue; const rx = e.x - pos.x, ry = e.y - pos.y, al = rx * ux + ry * uy, sd = Math.abs(rx * uy - ry * ux); if (al > 0 && al < st.range + 10 && sd < wd + e.r) { hitE(e, st.dmg); stunE(e, st.stun); if (st.knock && !e.fly && !e.dead && !ENEMIES[e.type].boss) e.d = Math.max(0, e.d - st.knock); } }
        for (let k = 0; k < 8; k++) { const f = 20 + k * (st.range - 20) / 8; G.parts.push({ x: pos.x + ux * f, y: pos.y + uy * f, vx: rnd(-30, 30), vy: rnd(-30, 30), life: .4, max: .4, col: '#e8c38a', s: 4 }); }
      }
    } else if (def.kind === 'flame') {
      for (let m = 0; m < st.multi; m++) { const e0 = cands[m % cands.length]; for (const e of G.enemies) if (vis(e) && Math.hypot(e.x - e0.x, e.y - e0.y) <= 14 + st.splash) { hitE(e, st.dmg); e.burnT = 2.5; e.burnD = Math.max(e.burnD || 0, st.dmg * (.6 + st.burn)); } if (E.glut && t.hits % 6 === 0) G.patches.push({ x: e0.x, y: e0.y, r: 24, t: 2.5, dps: st.dmg * 2 }); for (let k = 0; k < 5; k++) G.parts.push({ x: t.x + (e0.x - t.x) * k / 5, y: t.y + (e0.y - t.y) * k / 5, vx: rnd(-20, 20), vy: rnd(-20, 20), life: .3, max: .3, col: k % 2 ? '#ffb347' : '#ff5a1f', s: 5 }); }
    }
  }

  // Geschosse
  for (const p of G.projs) {
    if (p.tg && !p.tg.dead) { p.tx = p.tg.x; p.ty = p.tg.y; }
    const dx = p.tx - p.x, dy = p.ty - p.y, dl = Math.hypot(dx, dy), v = p.sp * dt;
    p.ang = Math.atan2(dy, dx); p.fl = (p.fl || 0) + dt * 25;
    if (dl <= v + 4) {
      p.dead = true;
      if (p.k === 'coal') {
        const boom = (bx, by, dm, rr) => { for (const e of G.enemies) if (!e.dead && Math.hypot(e.x - bx, e.y - by) <= rr + e.r) { hurt(e, dm * (ENEMIES[e.type].boss ? p.boss : 1), 'tower', p.ap); if (p.stun && !ENEMIES[e.type].boss) e.stun = Math.max(e.stun, p.stun); if (p.burn) { e.burnT = 2.5; e.burnD = Math.max(e.burnD || 0, dm * p.burn); } } };
        boom(p.tx, p.ty, p.dmg, p.splash);
        for (let k = 0; k < (p.cluster || 0) * 3; k++) { const a4 = k * 2.1, bx = p.tx + Math.cos(a4) * 26, by = p.ty + Math.sin(a4) * 26; boom(bx, by, p.dmg * .5, 18); ring(bx, by, 18, '#c9a27a', .2); }
        ring(p.tx, p.ty, p.splash, '#c9a27a', .25); burst(p.tx, p.ty, '#3a3a40', 8, 90);
        if (p.glut) G.patches.push({ x: p.tx, y: p.ty, r: 26, t: 2.5, dps: p.dmg * .8 });
      } else {
        if (p.tg && !p.tg.dead) { hurt(p.tg, p.dmg * (p.tg.fly ? 2 : 1) * (ENEMIES[p.tg.type].boss ? p.boss : 1), 'tower', p.ap); if (p.hitSlow && !p.tg.dead) applySlow(p.tg, p.hitSlow, 1); if (p.stun && !p.tg.dead && !ENEMIES[p.tg.type].boss) p.tg.stun = Math.max(p.tg.stun, p.stun); }
        if (p.splash) for (const e of G.enemies) if (!e.dead && e !== p.tg && Math.hypot(e.x - p.tx, e.y - p.ty) <= p.splash) hurt(e, p.dmg * .6, 'tower', p.ap);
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
const PRIMARY = ['kumpel', 'lampe', 'lore', 'hammer'];
function towerAllowed(k) { return SAVE.lvl >= TOWERS[k].unlock && (G.modeKey !== 'primary' || PRIMARY.includes(k)); }
function canPlace(x, y) {
  if (x < 14 || x > W - 14 || y < 14 || y > H - 14) return false;
  if (pathDist(G.L.paths, x, y) < 27) return false;
  if (Math.hypot(x - G.L.base.x, y - G.L.base.y) < 40 || Math.hypot(x - G.L.base.x, y - G.L.base.y + 50) < 34) return false;
  return G.towers.every(t => Math.hypot(t.x - x, t.y - y) >= 31);
}
function build(x, y, k) {
  if (Array.isArray(x)) { k = y; [x, y] = x; }
  if (typeof x === 'number' && typeof y === 'string') { const sl = G.slots[x]; k = y; [x, y] = sl; }
  const c = tcost(k); if (G.coal < c || !towerAllowed(k) || !canPlace(x, y)) return null;
  G.coal -= c;
  const t = { id: ++G.tid, x, y, type: k, tiers: [0, 0, 0], cd: 0, fire: 0, stun: 0, ang: -1.57, spent: c, hits: 0, target: 'first' };
  computeE(t); G.towers.push(t); G.types.add(k); G.maxTowers = Math.max(G.maxTowers, G.towers.length);
  ring(x, y, 26, '#ffd34d'); burst(x, y, '#c98a2e', 10, 80); return t;
}
function tierLocked(t, p) { const n = t.tiers[p] + 1; return n > maxTier(SAVE.lvl) ? (n === 4 ? 6 : 10) : 0; }
function upgrade(t, p) {
  if (typeof t === 'number') { t = G.towers[t]; p = p || 0; }
  if (!t || !canUpgrade(t.tiers, p) || tierLocked(t, p)) return false;
  const c = upcost(t, p); if (G.coal < c) return false;
  G.coal -= c; t.spent += c; t.tiers[p]++; computeE(t);
  if (t.tiers[p] >= 4) G.highTier = true;
  const u = TOWERS[t.type].paths[p][t.tiers[p] - 1];
  ring(t.x, t.y, 30, '#ffd34d'); txt(t.x, t.y - 26, u.n + '!', '#ffd34d', 12, 1.2); return true;
}
function sellValue(t) { return Math.round(t.spent * (sk('ec5') ? .8 : .7)); }
function sell(t) { if (typeof t === 'number') t = G.towers[t]; if (!t || G.modeKey === 'chimps') return; G.coal += sellValue(t); G.towers = G.towers.filter(x => x !== t); G.sold = true; burst(t.x, t.y, '#aaa', 10, 80); }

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

  // Platzieren: Vorschau (ausgegraut wie bei BTD6)
  if (G.placing && G.ghost) {
    const gx = G.ghost.x, gy = G.ghost.y, ok = canPlace(gx, gy) && G.coal >= tcost(G.placing);
    const rr = TOWERS[G.placing].range, r = rr > 2000 ? 60 : rr * G.M.towerRange;
    circ(c, gx, gy, r, ok ? 'rgba(255,255,255,.16)' : 'rgba(255,60,60,.2)', ok ? 'rgba(255,255,255,.75)' : 'rgba(255,70,70,.85)', 1.6);
    c.save(); c.globalAlpha = .6;
    dSpr(c, TSPR[G.placing + '_base'], gx, gy);
    drawTowerTop(c, { type: G.placing, tiers: [0, 0, 0], fire: 0, ang: -1.57, stun: 0, E: {} }, gx, gy, now, false);
    c.restore();
    if (!ok) { line(c, [[gx - 9, gy - 9], [gx + 9, gy + 9]], '#ff3b3b', 3); line(c, [[gx + 9, gy - 9], [gx - 9, gy + 9]], '#ff3b3b', 3); }
  }
  const selT = G.sel && G.sel.x !== undefined ? G.sel : null;
  if (selT) { const st = tStats(selT); circ(c, selT.x, selT.y, Math.min(st.range, 900), 'rgba(255,255,255,.14)', 'rgba(255,255,255,.8)', 1.6); circ(c, selT.x, selT.y, 19, null, '#ffd34d', 2.4); }
  drawBase(c, (THEMES[G.L.th] || THEMES.city).base, G.L.base, now, G.base.flash, G.base.hp / G.base.max);

  // Türme
  for (const t of G.towers) {
    const x = t.x, y = t.y;
    if (G.curryT > 0) circ(c, x, y, 25 + Math.sin(now * 10) * 2, 'rgba(255,140,40,.28)');
    if (t.type === 'lampe' && t.fire > 0) circ(c, x, y, tStats(t).range, 'rgba(255,230,120,.12)');
    const top = Math.max(...t.tiers);
    if (top >= 3) circ(c, x, y, 21, null, top >= 5 ? '#ff3ea5' : '#ffd34d', 2.2);
    dSpr(c, TSPR[t.type + '_base'], x, y);
    drawTowerTop(c, t, x, y, now, G.curryT > 0);
    if (top >= 5) star(c, x, y - 22, 5, '#ffd34d');
    if (t.tiers.some(v => v)) { c.font = '900 8px Nunito,sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 2.5; c.strokeStyle = 'rgba(40,20,0,.8)'; c.strokeText(towerLabel(t), x, y + 21); c.fillStyle = '#ffd34d'; c.fillText(towerLabel(t), x, y + 21); }
    if (t.stun > 0) { circ(c, x, y, 19, 'rgba(200,210,230,.6)'); c.font = '13px sans-serif'; c.textAlign = 'center'; c.fillText('💫', x + 12, y - 14); }
  }

  for (const u of G.units) { ell(c, u.x, u.y + 8, 6, 2.5, 'rgba(0,0,0,.25)'); dSpr(c, TSPR.miner, u.x, u.y - 2 + Math.sin(now * 14 + u.d) * 1.5, .9); }

  // Gegner
  const sorted = G.enemies.slice().sort((a, b) => (a.fly - b.fly) || (a.y - b.y));
  for (const e of sorted) {
    const d = ENEMIES[e.type], bob = Math.abs(Math.sin(e.wob)) * -2.2;
    if (e.hidden) c.globalAlpha = .3; else if (e.camo) c.globalAlpha = .55;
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
    if (e.camo) { c.setLineDash([2, 3]); circ(c, e.x, e.y, e.r + 3, null, 'rgba(80,140,60,.9)', 1.5); c.setLineDash([]); }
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

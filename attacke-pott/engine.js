/* Attacke, Pott! – Spiellogik ohne Oberfläche (Browser und Balance-Simulation) */
(function (root) {
  const EP = [
    { n: 'Steinzeit', u: ['Keulenkalle', 'Steinewerfer', 'Mammut'], r: 'Felskugel' },
    { n: 'Ritterzeit', u: ['Schwertknecht', 'Bogenschütze', 'Rammbock'], r: 'Brennendes Fass' },
    { n: 'Zechenzeit', u: ['Kumpel', 'Sprengmeister', 'Dampfwalze'], r: 'Volle Lore' },
    { n: 'Stahlzeit', u: ['Stahlkocher', 'Schweißer', 'Stahllaster'], r: 'Stahlrolle' },
    { n: 'Moderne', u: ['Bauarbeiter', 'Pommes-Kanone', 'Bagger'], r: 'Linie 308' }];
  const FOES = ['Witten', 'Hattingen', 'Herne', 'Castrop', 'Essen', 'Dortmund'];
  const T = [ /* nah, fern, brocken */
    { c: 3, hp: 34, atk: 8, cd: 1, rg: 5, sp: 11, hits: 1 }, { c: 5, hp: 18, atk: 11, cd: 1.3, rg: 27, sp: 10, hits: 1 }, { c: 13, hp: 190, atk: 26, cd: 1.7, rg: 8, sp: 8, hits: 3 }];
  const UP = {
    stulle: { n: 'Stullenküche', d: 'Stullen pro Sekunde', c: 8, g: 1.24 },
    basis: { n: 'Dicke Mauern', d: 'Leben deiner Basis', c: 8, g: 1.19 },
    atk: { n: 'Muckibude', d: 'Angriff aller Truppen', c: 14, g: 1.2 },
    hp: { n: 'Schutzkleidung', d: 'Leben aller Truppen', c: 14, g: 1.2 },
    beute: { n: 'Lohntüte', d: 'Taler für alles', c: 25, g: 1.27 },
    rolle: { n: 'Rollkommando', d: 'Schaden deines Rollers', c: 30, g: 1.24, at: 2 } };
  const CARDS = [
    { id: 'frueh', n: 'Frühschicht', r: 0, d: 'Stullen', v: .08 }, { id: 'leder', n: 'Arschleder', r: 0, d: 'Truppenleben', v: .08 }, { id: 'scharf', n: 'Frisch geschärft', r: 0, d: 'Truppenangriff', v: .08 },
    { id: 'mauer', n: 'Ziegel von Oppa', r: 0, d: 'Basisleben', v: .15 }, { id: 'schnorr', n: 'Schnorrer', r: 0, d: 'Taler', v: .1 },
    { id: 'henkel', n: 'Henkelmann', r: 1, d: 'Stullen zum Start', v: 2, abs: 1 }, { id: 'flott', n: 'Flotte Sohle', r: 1, d: 'Angriff Nahkampf', v: .15 }, { id: 'weit', n: 'Adlerauge', r: 1, d: 'Angriff Fernkampf', v: .15 }, { id: 'brocken', n: 'Schwergewicht', r: 1, d: 'Leben Brocken', v: .18 },
    { id: 'taube', n: 'Brieftaube', r: 2, d: 'Offline-Taler', v: .3 }, { id: 'oel', n: 'Kettenfett', r: 2, d: 'Roller lädt schneller', v: .12 }, { id: 'glueck', n: 'Glückspfennig', r: 2, d: 'Chance auf doppelten Schaden', v: .05 }];
  const RAR = [{ n: 'Normal', c: '#5fb74a' }, { n: 'Selten', c: '#2f8fe0' }, { n: 'Episch', c: '#a54be0' }];
  const PACK = 10;
  const GOALS = [['spawn', 5, 'Schick 5 Truppen los', { gold: 15 }], ['u:stulle', 3, 'Stullenküche auf Stufe 3', { gold: 25 }], ['max', 1, 'Besiege Witten', { gem: 10 }], ['packs', 1, 'Zieh dein erstes Kartenpaket', { gold: 60 }],
    ['u:atk', 5, 'Muckibude auf Stufe 5', { gem: 5 }], ['max', 3, 'Besiege Herne', { gem: 10 }], ['kills', 100, 'Hau 100 Gegner um', { gem: 5 }], ['rolls', 5, 'Nutze 5-mal den Roller', { gem: 5 }], ['max', 6, 'Besiege Dortmund', { gem: 15 }], ['ep', 1, 'Steig in die Ritterzeit auf', { gem: 20 }],
    ['u:hp', 15, 'Schutzkleidung auf Stufe 15', { gem: 10 }], ['max', 9, 'Schaffe Schlacht 9', { gem: 10 }], ['cards', 8, 'Sammle 8 verschiedene Karten', { gem: 10 }], ['max', 12, 'Schaffe Schlacht 12', { gem: 20 }], ['ep', 2, 'Steig in die Zechenzeit auf', { gem: 25 }], ['kills', 2000, 'Hau 2.000 Gegner um', { gem: 15 }],
    ['u:stulle', 25, 'Stullenküche auf Stufe 25', { gem: 15 }], ['max', 18, 'Schaffe Schlacht 18', { gem: 25 }], ['ep', 3, 'Steig in die Stahlzeit auf', { gem: 30 }], ['max', 24, 'Schaffe Schlacht 24', { gem: 30 }], ['ep', 4, 'Steig in die Moderne auf', { gem: 40 }], ['max', 30, 'Besiege Dortmund in der Moderne', { gem: 60 }]];

  const fresh = () => ({ v: 1, gold: 0, gem: 0, ep: 0, un: 1, wut: 0, max: 0, up: {}, cards: {}, goal: 0, spawn: 0, kills: 0, rolls: 0, packs: 0, t: Date.now(), opt: { auto: false, rep: false, x2: false } });
  const lv = (s, k) => s.up[k] || 0, jump = l => Math.pow(1.12, Math.floor(l / 10));
  const cardLv = (s, id) => { let n = s.cards[id] || 0, l = 0, need = 1; while (n >= need) { n -= need; l++; need = l < 2 ? 2 : need * 2; } return { l, have: n, need }; };
  const card = (s, id) => cardLv(s, id).l * CARDS.find(c => c.id === id).v;
  /* Kurve je Schlacht, berechnet von werkzeug/kurve.js: Stärke, Taler, Aufstiegskosten */
  const K = root.KURVE || /*KURVE*/{"m":[1.02,1.15,1.63,1.95,2.63,3.88,4.69,7.46,11.7,15.5,22,32.2,36.8,58.4,91,122,162,203,231,360,438,539,677,827,1060,1560,2000,2260,2500,2725.0,2861.0,3004.0,3155.0,3312.0,3478.0,3652.0],"coin":[1.2,1.7,2.42,3.44,4.88,6.93,9.84,14,19.8,28.2,40,56.8,80.7,115,163,231,328,466,661,939,1330,1890,2690,3820,5000,6550,8580,11200,14700,19300,25300,33100,43400,56800,74400,97500],"evo":[700,12000,170000,2700000]}/*ENDE*/;
  const POW = 2.2;
  const rate = s => (.42 + .035 * lv(s, 'stulle')) * (1 + card(s, 'frueh'));
  const baseHp = s => Math.round(130 * (1 + .15 * lv(s, 'basis')) * Math.pow(1.2, Math.floor(lv(s, 'basis') / 10)) * Math.pow(POW, s.ep) * (1 + card(s, 'mauer')));
  const mAtk = s => (1 + .07 * lv(s, 'atk')) * jump(lv(s, 'atk')) * (1 + card(s, 'scharf')), mHp = s => (1 + .07 * lv(s, 'hp')) * jump(lv(s, 'hp')) * (1 + card(s, 'leder'));
  const mGold = s => (1 + .07 * lv(s, 'beute')) * jump(lv(s, 'beute')) * (1 + card(s, 'schnorr'));
  const roll = s => 38 * Math.pow(POW, s.ep) * (1 + .13 * lv(s, 'rolle')) * jump(lv(s, 'rolle')), rollCd = s => 18 / (1 + card(s, 'oel'));
  /* Jede Niederlage in Folge macht die Truppe etwas stärker, damit nie eine Wand entsteht */
  const wut = s => 1 + .05 * Math.min(6, s.wut || 0);
  const unit = (s, i) => ({ hp: wut(s) * T[i].hp * Math.pow(POW, s.ep) * mHp(s) * (i === 2 ? 1 + card(s, 'brocken') : 1), atk: wut(s) * T[i].atk * Math.pow(POW, s.ep) * mAtk(s) * (i === 0 ? 1 + card(s, 'flott') : i === 1 ? 1 + card(s, 'weit') : 1) });
  const cost = (k, l) => Math.ceil(UP[k].c * Math.pow(UP[k].g, l));
  const evoCost = e => e < 4 ? K.evo[e] : K.evo[3] * 8, unlockCost = (e, i) => i === 1 ? Math.max(20, Math.round(evoCost(e) * .035 / 10) * 10) : Math.round(evoCost(e) * .2 / 10) * 10;
  const open = (s, k) => !UP[k].at || s.max >= UP[k].at || s.ep > 0;
  function costN(s, k, n) { let l = lv(s, k), sum = 0, c = 0; while (c < n) { const p = cost(k, l); if (n > 1e8 && c && sum + p > s.gold) break; sum += p; l++; c++; } return { n: c, sum }; }
  function buy(s, k, n) { const c = costN(s, k, n); if (!open(s, k) || c.sum > s.gold) return 0; s.gold -= c.sum; s.up[k] = lv(s, k) + c.n; return c.n; }
  function unlock(s) { const c = unlockCost(s.ep, s.un); if (s.un > 2 || s.gold < c) return false; s.gold -= c; s.un++; return true; }
  function evolve(s) { if (s.ep >= EP.length - 1 || s.gold < evoCost(s.ep)) return false; s.gold -= evoCost(s.ep); s.ep++; s.un = 2; s.wut = 0; return true; }
  function pack(s) { if (s.gem < PACK) return null; s.gem -= PACK; s.packs++; const out = []; for (let i = 0; i < 3; i++) { const q = Math.random(), r = q < .7 ? 0 : q < .94 ? 1 : 2, p = CARDS.filter(c => c.r === r), c = p[Math.random() * p.length | 0], a = cardLv(s, c.id).l; s.cards[c.id] = (s.cards[c.id] || 0) + 1; out.push({ c, neu: s.cards[c.id] === 1, up: cardLv(s, c.id).l > a }); } return out; }

  const epOf = k => Math.min(EP.length - 1, Math.floor((k - 1) / 6));
  const foeName = k => FOES[(k - 1) % 6];
  const nach = (a, k) => k <= a.length ? a[k - 1] : a[a.length - 1] * Math.pow(Math.pow(a[a.length - 1] / a[a.length - 7], 1 / 6), k - a.length);
  const foe = k => { const e = epOf(k), i = (k - 1) % 6, m = nach(K.m, k); return { e, m, rate: .38 + .008 * Math.min(k, 40), hp: 150 * m, types: i < 1 ? 1 : i < 3 ? 2 : 3, coin: nach(K.coin, k) }; };

  function Battle(s, k) { const f = foe(k), hp = baseHp(s);
    return { k, f, me: { hp, max: hp, food: 4 + card(s, 'henkel'), next: 0, n: 0 }, en: { hp: f.hp, max: f.hp, food: 1.5, next: 0, n: 0 }, us: [], id: 0, t: 0, over: 0, gold: 0, cd: 6, ev: [], ball: null }; }
  function add(b, side, i, e, st) { const q = { id: ++b.id, side, i, e, hp: st.hp, max: st.hp, atk: st.atk, x: side ? 92 : 8, cd: .3, row: b.id % 3 }; b.us.push(q); return q; }
  const count = (b, side) => b.us.reduce((a, u) => a + (u.side === side), 0);
  function send(s, b, i) { if (b.over || i >= s.un || b.me.food < T[i].c || count(b, 0) >= 14) return false; b.me.food -= T[i].c; s.spawn++; add(b, 0, i, s.ep, unit(s, i)); return true; }
  const ORDER = [[0], [0, 1, 0, 1], [0, 1, 2, 0, 1]];
  function gain(s, b, g) { g = Math.ceil(g * mGold(s)); s.gold += g; b.gold += g; return g; }
  function hit(s, b, v, d, crit) { v.hp -= d; b.ev.push({ t: 'hit', v, d, crit }); if (v.hp <= 0 && !v.dead) { v.dead = 1; let g = 0; if (v.side) { g = gain(s, b, T[v.i].c * b.f.coin); s.kills++; } b.ev.push({ t: 'die', v, g }); } }
  function fire(s, b) { if (b.over || b.cd > 0 || !open(s, 'rolle')) return false; b.cd = rollCd(s); b.ball = { x: 4, hit: {} }; s.rolls++; return true; }
  /* Auch eine Niederlage bringt immer etwas */
  function consol(s, b) { if (b.k > s.max) s.wut = Math.min(6, (s.wut || 0) + 1); b.bonus = gain(s, b, b.f.coin * (3 + 12 * (1 - b.en.hp / b.en.max) + Math.min(6, b.t / 10))); }
  function tick(s, b, dt) { if (b.over) return; b.t += dt; b.me.food += rate(s) * dt; b.en.food += b.f.rate * (1 + b.t / 240) * dt; b.cd -= dt;
    if (s.opt.auto) { const o = ORDER[s.un - 1], i = o[b.me.n % o.length]; if (send(s, b, i)) b.me.n++; if (b.cd <= 0 && b.us.filter(u => u.side).length > 2) fire(s, b); }
    { const o = ORDER[b.f.types - 1], i = o[b.en.n % o.length]; if (b.en.food >= T[i].c && count(b, 1) < 14) { b.en.food -= T[i].c; b.en.n++; add(b, 1, i, b.f.e, { hp: T[i].hp * b.f.m, atk: T[i].atk * b.f.m }); } }
    if (b.ball) { b.ball.x += 55 * dt; for (const u of b.us) if (u.side && !b.ball.hit[u.id] && Math.abs(u.x - b.ball.x) < 4) { b.ball.hit[u.id] = 1; hit(s, b, u, roll(s), 1); if (!u.dead) u.x = Math.min(92, u.x + 6); } if (b.ball.x > 90) { b.ball = null; } }
    const luck = card(s, 'glueck');
    for (const u of b.us) { if (u.dead) continue; const d = u.side ? -1 : 1, r = T[u.i], tg = []; u.cd -= dt;
      for (const v of b.us) if (!v.dead && v.side !== u.side) { const z = Math.abs(v.x - u.x); if (z <= r.rg) tg.push([z, v]); }
      const bz = Math.abs((u.side ? 6 : 94) - u.x), onB = bz <= r.rg + 2;
      if (tg.length || onB) { u.mv = 0; if (u.cd <= 0) { u.cd = r.cd; u.at = b.t; const c = !u.side && Math.random() < luck, dm = u.atk * (c ? 2 : 1) * (.9 + Math.random() * .2);
          if (tg.length) { tg.sort((a, z) => a[0] - z[0]); b.ev.push({ t: 'atk', u, x: tg[0][1].x }); for (const q of tg.slice(0, r.hits)) hit(s, b, q[1], dm, c); }
          else { const B = u.side ? b.me : b.en; B.hp -= dm; b.ev.push({ t: 'atk', u, x: u.side ? 4 : 96 }, { t: 'base', side: 1 - u.side, d: dm }); } } }
      else { u.mv = 1; u.x += d * r.sp * dt; } }
    b.us = b.us.filter(u => !u.dead);
    if (b.en.hp <= 0) { b.en.hp = 0; b.over = 1; const first = b.k > s.max; b.bonus = gain(s, b, (first ? 26 : 10) * b.f.coin); b.gem = first ? (b.k % 6 ? 5 : 15) : 1; s.gem += b.gem; if (first) { s.max = b.k; s.wut = 0; } b.first = first; b.ev.push({ t: 'win' }); }
    else if (b.me.hp <= 0) { b.me.hp = 0; b.over = -1; consol(s, b); b.ev.push({ t: 'lose' }); }
    else if (b.t > 240) { b.over = -1; b.late = 1; consol(s, b); b.ev.push({ t: 'lose' }); } }

  /* Siegchance: spielt die Schlacht mehrmals blitzschnell im Kopf durch */
  function chance(s, k, n = 7) { let w = 0; for (let i = 0; i < n; i++) { const c = JSON.parse(JSON.stringify(s)); c.opt.auto = true; const b = Battle(c, k); while (!b.over) { tick(c, b, .1); b.ev.length = 0; } w += b.over > 0; } return w / n; }
  function goalAt(s) { const g = GOALS[s.goal]; if (g) return { k: g[0], n: g[1], t: g[2], r: g[3] }; const n = 30 + 2 * (s.goal - GOALS.length + 1); return { k: 'max', n, t: 'Schaffe Schlacht ' + n, r: { gem: 25 } }; }
  function goalVal(s, g) { return g.k[1] === ':' ? lv(s, g.k.slice(2)) : g.k === 'cards' ? Object.keys(s.cards).length : s[g.k] || 0; }
  function claim(s) { const g = goalAt(s); if (goalVal(s, g) < g.n) return null; s.gold += g.r.gold || 0; s.gem += g.r.gem || 0; s.goal++; return g.r; }
  const offMin = s => foe(Math.max(1, s.max)).coin * mGold(s) * 1.2 * (1 + card(s, 'taube'));
  function offline(s, sec) { const t = Math.min(sec, 10 * 3600), g = s.max ? Math.floor(offMin(s) * t / 60) : 0; s.gold += g; return { t, g, capped: sec > t }; }
  root.E = { chance, wut, EP, T, UP, CARDS, RAR, PACK, fresh, lv, cardLv, card, rate, baseHp, mAtk, mHp, mGold, roll, rollCd, unit, cost, costN, buy, open, evoCost, unlockCost, unlock, evolve, pack, epOf, foeName, foe, Battle, send, fire, tick, goalAt, goalVal, claim, offMin, offline };
})(typeof window !== 'undefined' ? window : globalThis);

"use strict";
// ================= Spielstand =================
let SAVE = null;
function loadSave() {
  let s = null, old = null;
  try { s = JSON.parse(localStorage.getItem('zd_save_v2')); } catch (e) { }
  if (!s) { try { old = JSON.parse(localStorage.getItem('zd_save_v1')); } catch (e) { } }
  SAVE = Object.assign({ xp: 0, lvl: 1, marken: 0, stars: {}, perm: {}, seen: {}, endless: 0, runs: 0, hapt: true, maxLevel: 0 }, s || {});
  if (old) { SAVE.xp = old.xp || 0; SAVE.lvl = old.lvl || 1; SAVE.marken = old.marken || 0; SAVE.perm = old.perm || {}; SAVE.hapt = old.hapt !== false; SAVE.seen = old.seen || {}; saveGame(); }
}
function saveGame() { try { localStorage.setItem('zd_save_v2', JSON.stringify(SAVE)); } catch (e) { } }
loadSave();
const MODES_AT = 50;
const campaignDone = () => (SAVE.maxLevel || 0) >= MODES_AT;
const totalStars = () => Object.values(SAVE.stars).reduce((a, b) => a + b, 0);

// ================= Vibration =================
const hapEl = (() => { const l = document.createElement('label'); l.style.cssText = 'position:fixed;left:-200px;top:0;opacity:0;pointer-events:none'; const i = document.createElement('input'); i.type = 'checkbox'; i.setAttribute('switch', ''); l.appendChild(i); document.body.appendChild(l); return l; })();
function haptic(p) { if (!SAVE || !SAVE.hapt) return; try { if (navigator.vibrate) { navigator.vibrate(p); return; } hapEl.click(); } catch (e) { } }

// ================= Upgrade-Karten (pro Run) =================
const UPG = [
  { id: 'dyn', ico: '🧨', n: 'Mehr Dynamit', d: 'Sprengladung +60 % Schaden', f: g => g.M.bombDmg *= 1.6 },
  { id: 'rums', ico: '💥', n: 'Großer Rums', d: 'Sprengladung +30 % Radius', f: g => g.M.bombR *= 1.3 },
  { id: 'schicht', ico: '⏱️', n: 'Kurze Schicht', d: 'Alle Abklingzeiten −20 %', f: g => g.M.cdMul *= .8 },
  { id: 'gestein', ico: '⛏️', n: 'Hartes Gestein', d: 'Türme +25 % Schaden', f: g => g.M.towerDmg *= 1.25 },
  { id: 'weit', ico: '🔭', n: 'Weitblick', d: 'Türme +20 % Reichweite', f: g => g.M.towerRange *= 1.2 },
  { id: 'akkord', ico: '⚙️', n: 'Akkordarbeit', d: 'Türme feuern 20 % schneller', f: g => g.M.towerRate *= 1.2 },
  { id: 'floez', ico: '💎', n: 'Flöz gefunden', d: '+40 % Kohle pro Gegner', f: g => g.M.coalMul *= 1.4 },
  { id: 'lohn', ico: '💰', n: 'Lohntüte', d: 'Sofort +120 Kohle', f: g => { g.coal += 120; } },
  { id: 'stahl', ico: '🏗️', n: 'Stahlträger', d: '+6 Leben für die Basis', f: g => { g.base.max += 6; g.base.hp += 6; } },
  { id: 'luft', ico: '☁️', n: 'Dicke Luft', d: 'Grubengas hält doppelt so lang, +50 % Schaden', need: 1, f: g => { g.M.gasDur *= 2; g.M.gasDps *= 1.5; } },
  { id: 'verst', ico: '👷', n: 'Verstärkung', d: 'Schichtwechsel schickt +2 Kumpel', need: 2, f: g => g.M.shiftN += 2 },
  { id: 'pommes', ico: '🍟', n: 'Pommes Schranke', d: 'Currywurst wirkt 3 s länger und heilt +2', need: 3, f: g => { g.M.curryDur += 3; g.M.curryHeal += 2; } },
  { id: 'kette', ico: '🔗', n: 'Kettenreaktion', d: 'Wer durch Sprengladung stirbt, explodiert mit', once: true, f: g => g.M.chain = true },
  { id: 'rabatt', ico: '🏷️', n: 'Kumpel-Rabatt', d: 'Türme und Ausbauten 20 % billiger', once: true, f: g => g.M.costMul *= .8 },
  { id: 'krit', ico: '🎯', n: 'Volltreffer', d: 'Türme: 15 % Chance auf 2,5× Schaden', f: g => g.M.crit += .15 },
  { id: 'pferd', ico: '🐴', n: 'Grubenpferd', d: 'Alle Gegner 10 % langsamer', f: g => g.M.enemySlow *= .9 },
  { id: 'heil', ico: '🩹', n: 'Werksarzt', d: 'Basis sofort +8 Leben (bis Maximum)', f: g => { g.base.hp = Math.min(g.base.max, g.base.hp + 8); } }
];

// ================= Navigation =================
const $ = id => document.getElementById(id);
let screen = 'sMenu';
function show(id) { document.querySelectorAll('.scr').forEach(s => s.classList.toggle('show', s.id === id)); screen = id; if (id === 'sMenu') renderMenu(); if (id === 'sMap') renderMap(); if (id === 'sArea') renderArea(); if (id === 'sShop') renderShop(); if (id === 'sGame') requestAnimationFrame(resizeCanvas); }
document.querySelectorAll('[data-back]').forEach(b => b.onclick = () => show(b.dataset.back || 'sMenu'));
function toast(html, ms = 2200) { const t = $('toast'); t.innerHTML = html; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), ms); }
const marke = n => MARKE_SVG + '<b>' + n + '</b>';

// ================= Hauptmenü =================
function profHTML() {
  const need = xpNeed(SAVE.lvl), f = Math.min(1, SAVE.xp / need);
  return '<div class="lvlbadge lil">' + SAVE.lvl + '</div><div style="flex:1"><div class="rk lil">' + rankOf(SAVE.lvl) + '</div>' +
    '<div class="xpbar"><i style="width:' + (f * 100) + '%"></i></div><div class="meta"><span>' + SAVE.xp + ' / ' + need + ' XP</span><span>' + MARKE_SVG + ' ' + SAVE.marken + ' · ★ ' + totalStars() + '/' + (TOTAL_LEVELS * 3) + '</span></div></div>';
}
function renderMenu() {
  $('profMenu').innerHTML = profHTML();
  const done = campaignDone();
  $('mRuns').innerHTML = done ? '🎲 Runs' : '🔒 Runs<br><span class="lock">ab Level ' + MODES_AT + '</span>';
  $('mEndl').innerHTML = done ? '♾️ Endlos' : '🔒 Endlos<br><span class="lock">ab Level ' + MODES_AT + '</span>';
  paintMenuArt();
}
function paintMenuArt() {
  const c = $('menuArt'), r = c.getBoundingClientRect(); if (!r.width) return;
  const d = Math.min(3, devicePixelRatio || 1); c.width = r.width * d; c.height = r.height * d;
  const x = c.getContext('2d'); x.scale(d, d); const w = r.width, h = r.height;
  circ(x, w * .5, h * .3, Math.min(w, h) * .32, rg(x, w * .5, h * .3, 4, Math.min(w, h) * .32, ['#fff7c2', '#ffd36b', 'rgba(255,150,80,0)']));
  const hill = (y0, amp, col, seed) => { x.beginPath(); x.moveTo(0, h); for (let i = 0; i <= 20; i++) { const xx = i / 20 * w; x.lineTo(xx, y0 + Math.sin(i * 1.3 + seed) * amp + Math.sin(i * .5 + seed * 2) * amp * .6); } x.lineTo(w, h); x.closePath(); x.fillStyle = col; x.fill(); };
  hill(h * .5, 10, '#8a3a7a', 1);
  // Silhouetten
  const sil = '#5b2368';
  const gerust = (gx, gy, s, col) => { x.save(); x.translate(gx, gy); x.scale(s, s); line(x, [[-18, 0], [-8, -70]], col, 5); line(x, [[18, 0], [8, -70]], col, 5); line(x, [[44, 0], [10, -62]], col, 4); for (const yy of [-20, -40, -58]) line(x, [[-15 + (-yy) * .1, yy], [15 - (-yy) * .1, yy]], col, 3); circ(x, -6, -78, 9, null, col, 4); circ(x, 6, -78, 9, null, col, 4); x.fillStyle = col; x.fillRect(-30, -4, 60, 12); x.restore(); };
  gerust(w * .2, h * .54, 1.1, sil);
  x.fillStyle = sil; x.fillRect(w * .36, h * .33, 10, h * .2); x.fillRect(w * .41, h * .38, 8, h * .15);
  x.beginPath(); x.moveTo(w * .62, h * .54); x.quadraticCurveTo(w * .76, h * .38, w * .9, h * .54); x.fill();
  line(x, [[w * .7, h * .44], [w * .76, h * .26], [w * .82, h * .44]], sil, 3); line(x, [[w * .7, h * .44], [w * .82, h * .44]], sil, 3);
  hill(h * .74, 8, '#4a1d5e', 3);
  gerust(w * .82, h * .84, 1.5, '#2f1240');
  hill(h * .88, 6, '#2a1846', 5);
  for (let i = 0; i < 30; i++) circ(x, Math.random() * w, h * .75 + Math.random() * h * .2, 1.2, 'rgba(255,214,120,' + (.3 + Math.random() * .5) + ')');
}
$('mCamp').onclick = () => show('sMap');
$('mShop').onclick = () => show('sShop');
$('mRuns').onclick = () => { if (!campaignDone()) return toast('🔒 Runs schaltest du mit Level ' + MODES_AT + ' frei.'); startRuns(); };
$('mEndl').onclick = () => { if (!campaignDone()) return toast('🔒 Endlos schaltest du mit Level ' + MODES_AT + ' frei.'); startMatch('endless', endlessIdx()); };
$('mSet').onclick = () => { $('tHapt').classList.toggle('on', SAVE.hapt); $('ovSet').classList.add('show'); };
$('tHapt').onclick = () => { SAVE.hapt = !SAVE.hapt; saveGame(); $('tHapt').classList.toggle('on', SAVE.hapt); haptic(20); };
$('sClose').onclick = () => $('ovSet').classList.remove('show');
$('sReset').onclick = () => {
  const b = $('sReset');
  if (b.dataset.sure) { localStorage.removeItem('zd_save_v2'); localStorage.removeItem('zd_save_v1'); loadSave(); b.dataset.sure = ''; b.textContent = 'Spielstand löschen'; $('ovSet').classList.remove('show'); renderMenu(); toast('Spielstand gelöscht. Glück Auf, neuer Kumpel!'); }
  else { b.dataset.sure = 1; b.textContent = 'Wirklich löschen? Nochmal tippen'; }
};

// ================= Karte =================
function unlockedLevel(i) { return i === 0 || (SAVE.stars[i - 1] || 0) > 0; }
const areaStars = a => { let t = 0; for (let k = 0; k < PER_AREA; k++) t += SAVE.stars[a * PER_AREA + k] || 0; return t; };
const areaDone = a => { let t = 0; for (let k = 0; k < PER_AREA; k++) if (SAVE.stars[a * PER_AREA + k]) t++; return t; };
const LMTHUMB = {};
function lmThumb(a) { return LMTHUMB[a] || (LMTHUMB[a] = landmarkThumb(a)); }
let curArea = 0;
function renderMap() {
  $('mapMarken').innerHTML = marke(SAVE.marken);
  const curLv = Math.min(TOTAL_LEVELS - 1, SAVE.maxLevel || 0), ca = Math.floor(curLv / PER_AREA);
  let h = '<div class="mapHead"><b class="lil">Bochum-Kampagne</b><span>100 Orte · 2500 Levels · Level ' + (curLv + 1) + ' wartet</span></div>';
  for (let a = 0; a < AREAS.length; a++) {
    const A = AREAS[a], un = unlockedLevel(a * PER_AREA), done = areaDone(a), st = areaStars(a);
    h += '<button class="acard th-' + A.th + (un ? '' : ' locked') + (a === ca ? ' cur' : '') + '" data-a="' + a + '">' +
      '<div class="lm" data-th="' + a + '"></div><div class="tx"><small>Ort ' + (a + 1) + ' · Level ' + (a * PER_AREA + 1) + '–' + ((a + 1) * PER_AREA) + '</small><b class="lil">' + (un ? A.n : '🔒 ' + A.n) + '</b><span>' + A.s + '</span>' +
      '<div class="ab2"><div class="pb"><i style="width:' + (done / PER_AREA * 100) + '%"></i></div><em>★ ' + st + '/75</em></div></div></button>';
  }
  $('mapScroll').innerHTML = h;
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { const d = en.target; d.style.backgroundImage = 'url(' + lmThumb(+d.dataset.th) + ')'; io.unobserve(d); } }), { root: $('mapScroll'), rootMargin: '300px' });
  $('mapScroll').querySelectorAll('.lm').forEach(d => io.observe(d));
  $('mapScroll').querySelectorAll('.acard').forEach(b => b.onclick = () => {
    const a = +b.dataset.a; if (!unlockedLevel(a * PER_AREA)) return toast('🔒 Schaff erst alle Levels von ' + AREAS[a - 1].n + '.');
    curArea = a; show('sArea');
  });
  const n = $('mapScroll').querySelector('[data-a="' + ca + '"]'); if (n) setTimeout(() => n.scrollIntoView({ block: 'center' }), 30);
}
function renderArea() {
  const a = curArea, A = AREAS[a];
  $('areaTitle').textContent = A.n;
  $('areaMarken').innerHTML = marke(SAVE.marken);
  let cur = -1; for (let k = 0; k < PER_AREA; k++) { const i = a * PER_AREA + k; if (unlockedLevel(i) && !SAVE.stars[i]) { cur = i; break; } }
  let h = '<div class="ahero th-' + A.th + '"><div class="lmBig" style="background-image:url(' + lmThumb(a) + ')"></div><div><small>Ort ' + (a + 1) + ' von 100</small><b class="lil">' + A.n + '</b><span>' + A.s + '</span><div class="foes"><img src="' + enemyThumbX('A' + a) + '" alt=""><div><em>Gebietsgegner</em>' + A.e.n + '</div><img src="' + enemyThumbX('B' + a) + '" alt=""><div><em>Boss</em>' + A.b.n + '</div></div></div></div><div class="grid">';
  for (let k = 0; k < PER_AREA; k++) {
    const i = a * PER_AREA + k, st = SAVE.stars[i] || 0, un = unlockedLevel(i), row = Math.floor(k / 5), col = row % 2 ? 4 - k % 5 : k % 5;
    h += '<button class="lnode lil' + (un ? '' : ' locked') + (st ? ' done' : '') + (k === PER_AREA - 1 ? ' boss' : '') + (i === cur ? ' cur' : '') + '" style="grid-row:' + (row + 1) + ';grid-column:' + (col + 1) + '" data-l="' + i + '">' + (k === PER_AREA - 1 ? '<span class="bossTag">BOSS</span>' : '') + (un ? i + 1 : '🔒') + (un ? '<span class="st">' + '★'.repeat(st) + '<span style="opacity:.3">' + '★'.repeat(3 - st) + '</span></span>' : '') + '</button>';
  }
  h += '</div>';
  $('areaBody').innerHTML = h;
  $('areaBody').querySelectorAll('.lnode').forEach(b => b.onclick = () => { const i = +b.dataset.l; if (!unlockedLevel(i)) return toast('🔒 Schaff erst Level ' + i + '.'); startMatch('campaign', i); });
}
function endlessIdx() { const a = Math.min(99, Math.floor((SAVE.maxLevel || 0) / PER_AREA)); return a * PER_AREA + 12; }
// ================= Werkstatt =================
function renderShop() {
  $('shopMarken').innerHTML = marke(SAVE.marken);
  $('shopList').innerHTML = PERM.map(p => {
    const r = SAVE.perm[p.id] || 0, max = r >= PERM_MAX, c = permCost(p, r);
    return '<div class="card perm"><div class="ic">' + (p.id === 'coal' ? COAL_SVG.replace('class="coal"', 'style="width:34px;height:34px"') : p.ico) + '</div><div class="tx"><b>' + p.n + '</b><span>' + (r ? p.d(r) : 'Noch nicht verbessert') + '</span>' +
      '<div class="pips">' + Array.from({ length: PERM_MAX }, (_, k) => '<i class="' + (k < r ? 'on' : '') + '"></i>').join('') + '</div></div>' +
      (max ? '<span class="lil" style="color:#2a8a36">MAX</span>' : '<button class="btn" data-p="' + p.id + '"' + (SAVE.marken < c ? ' disabled' : '') + '>' + MARKE_SVG + c + '</button>') + '</div>';
  }).join('');
  $('shopList').querySelectorAll('[data-p]').forEach(b => b.onclick = () => {
    const p = PERM.find(q => q.id === b.dataset.p), r = SAVE.perm[p.id] || 0, c = permCost(p, r);
    if (SAVE.marken < c || r >= PERM_MAX) return;
    SAVE.marken -= c; SAVE.perm[p.id] = r + 1; saveGame(); haptic(15); renderShop(); toast(p.ico + ' ' + p.n + ': ' + p.d(r + 1));
  });
}

// ================= Match starten =================
let runInfo = null;
function startMatch(mode, idx, carry) {
  newMatch(mode, idx, carry);
  show('sGame'); closePop(); buildBar(); hideOv();
  $('next').classList.remove('show');
  showIntro();
}
function startRuns() {
  const top = Math.max(1, Math.floor((SAVE.maxLevel || 0) / PER_AREA) + 1), maps = [];
  while (maps.length < 3) maps.push(Math.floor(Math.random() * Math.min(100, top)) * PER_AREA + Math.floor(Math.random() * PER_AREA));
  startMatch('runs', maps[0], { M: baseMods(), base: null, taken: new Set(), kills: 0, maxCombo: 0, runStage: 0, runMaps: maps, score: 0 });
}
function hideOv() { document.querySelectorAll('#sGame .ov').forEach(o => o.classList.remove('show')); }
function showIntro() {
  const L = G.L;
  let title, sub, extra = '';
  if (G.mode === 'campaign') {
    const A = AREAS[L.a];
    title = 'Level ' + (G.idx + 1); sub = A.n + ' · ' + (L.k + 1) + '/25 · ' + L.waves + ' Wellen' + (L.boss ? ' · BOSS' : '');
    const st = SAVE.stars[G.idx] || 0; if (st) extra = '<p class="sub">Bisher: ' + '★'.repeat(st) + '☆'.repeat(3 - st) + '</p>';
    const types = [...new Set(levelPool(L.a))].slice(0, 6); if (L.boss) types.unshift('B' + L.a);
    extra += '<div class="enemyRow">' + types.map(t => '<img src="' + enemyThumbX(t) + '" alt="">').join('') + '</div>';
  } else if (G.mode === 'runs') {
    title = 'Run · Revier ' + (G.runStage + 1) + ' von 3'; sub = AREAS[L.a].n + ' · 8 Wellen · Upgrades bleiben erhalten';
  } else { title = 'Endlos-Schicht'; sub = 'Halte so viele Wellen wie möglich. Rekord: Welle ' + SAVE.endless; }
  $('introBox').innerHTML = '<h2 class="lil">' + title + '</h2><p class="sub">' + sub + '</p>' + extra +
    '<p class="sub" style="margin-top:12px">Tipp: Bau zuerst Türme auf die <b>+</b>-Plätze, dann starte die erste Welle.</p>' +
    '<div class="acts"><button class="btn green lil" id="iGo" style="font-size:22px">Schicht beginnen</button><button class="btn gray" id="iBack">Zurück</button></div>';
  $('ovIntro').classList.add('show');
  $('iGo').onclick = () => { $('ovIntro').classList.remove('show'); G.state = 'build'; showNext('▶ Erste Welle starten'); haptic(15); };
  $('iBack').onclick = () => { const m = G.mode; if (m === 'campaign') curArea = G.L.a; G = null; show(m === 'campaign' ? 'sArea' : 'sMenu'); };
}
function screenAfter() { return 'sMap'; }
function showNext(label) { const n = $('next'); n.innerHTML = label; n.classList.add('show'); }

// ================= Fähigkeiten-Leiste =================
let abEls = [];
function buildBar() {
  const bar = $('bar'); bar.innerHTML = '';
  abEls = ABIL.map((a, i) => {
    const b = document.createElement('button'); b.className = 'ab';
    const un = abilUnlocked(i);
    b.innerHTML = un ? a.ico + '<small>' + a.n + '</small><div class="cd"></div><div class="cdt"></div>' : '🔒<small>ab Lv ' + a.unlock + '</small>';
    if (!un) b.classList.add('locked');
    b.addEventListener('pointerdown', ev => {
      ev.preventDefault();
      if (!abilUnlocked(i)) return toast('🔒 ' + a.n + ' schaltest du mit Spieler-Level ' + a.unlock + ' frei.');
      if (!G || G.state !== 'play' || G.paused) return;
      if (G.abT[i] > 0) return;
      closePop(); haptic(10);
      if (a.target) G.armed = G.armed === i ? null : i; else cast(i);
    });
    bar.appendChild(b); return b;
  });
}

// ================= HUD =================
let lastHud = '';
function hud() {
  if (!G) return;
  const s = G.base.hp + '|' + G.base.max + '|' + G.coal + '|' + G.wave;
  if (s !== lastHud) {
    lastHud = s;
    $('hHp').innerHTML = '❤️ ' + G.base.hp + '<small>/' + G.base.max + '</small>';
    $('hCoal').innerHTML = COAL_SVG + '<b>' + G.coal + '</b><small>Kohle</small>';
    $('hWave').innerHTML = '🌊 ' + G.wave + (G.maxWaves < 1e9 ? '<small>/' + G.maxWaves + '</small>' : '');
    if (G.sel >= 0) openPop(G.sel, true);
  }
  ABIL.forEach((a, i) => {
    const el = abEls[i]; if (!el || !abilUnlocked(i)) return;
    const t = G.abT[i], full = a.cd * G.M.cdMul;
    el.querySelector('.cd').style.setProperty('--p', t > 0 ? t / full : 0);
    el.querySelector('.cdt').textContent = t > 0 ? Math.ceil(t) : '';
    el.classList.toggle('ready', t <= 0 && G.state === 'play');
    el.classList.toggle('armed', G.armed === i);
  });
  $('hint').classList.toggle('show', G.armed !== null);
}

// ================= Turm-Menü =================
const pop = $('pop');
function openPop(i, refresh) {
  G.sel = i; const t = G.towers[i]; let h = '';
  if (!t) {
    for (const k of TORDER) {
      const d = TOWERS[k], c = tcost(k), lock = SAVE.lvl < d.unlock;
      h += '<button class="row" data-a="b" data-t="' + k + '"' + (lock || G.coal < c ? ' disabled' : '') + '><img src="' + TTHUMB[k] + '" alt=""><div><b>' + d.n + '</b><span>' + (lock ? '🔒 ab Spieler-Level ' + d.unlock : d.d) + '</span></div><div class="c">' + (lock ? '' : COAL_SVG + c) + '</div></button>';
    }
  } else {
    const d = TOWERS[t.type], st = tStats(t), mx = maxTowerLvl(SAVE.lvl);
    h += '<div class="th"><img src="' + TTHUMB[t.type] + '" alt=""><div><b>' + d.n + '</b><div class="stars">' + '★'.repeat(t.lvl) + '<span style="opacity:.25">' + '★'.repeat(5 - t.lvl) + '</span></div></div></div>';
    h += '<div class="stats"><div>Schaden<br><b>' + st.dmg.toFixed(1).replace('.', ',') + '</b></div><div>Reichweite<br><b>' + Math.round(st.range) + '</b></div><div>Tempo<br><b>' + (1 / st.rate).toFixed(1).replace('.', ',') + '/s</b></div></div>';
    if (t.lvl < 5) {
      if (t.lvl < mx) { const c = upcost(t); h += '<button class="row" data-a="u"' + (G.coal < c ? ' disabled' : '') + '><span style="font-size:26px">⬆️</span><div><b>Ausbauen auf Stufe ' + (t.lvl + 1) + '</b><span>' + (t.lvl + 1 === 5 ? 'Meister: ' + d.meister : 'Mehr Schaden, Reichweite und Tempo') + '</span></div><div class="c">' + COAL_SVG + c + '</div></button>'; }
      else h += '<div class="ms">🔒 Stufe ' + (t.lvl + 1) + ' ab Spieler-Level ' + (t.lvl + 1 === 4 ? 6 : 10) + '</div>';
    } else h += '<div class="ms">⭐ Meister: ' + d.meister + '</div>';
    h += '<button class="row" data-a="s"><span style="font-size:26px">💸</span><div><b>Verkaufen</b><span>60 % zurück</span></div><div class="c">+' + COAL_SVG + Math.round(t.spent * .6) + '</div></button>';
  }
  pop.innerHTML = h; pop.classList.add('show');
  if (!refresh) placePop(i);
}
function placePop(i) {
  const sr = $('stage').getBoundingClientRect(), cr = cv.getBoundingClientRect();
  const px = cr.left - sr.left + G.slots[i][0] * scale, py = cr.top - sr.top + G.slots[i][1] * scale;
  const pw = pop.offsetWidth, ph = pop.offsetHeight;
  const left = Math.max(6, Math.min(sr.width - pw - 6, px - pw / 2));
  let top = py + 26 * scale; if (top + ph > sr.height - 6) top = py - ph - 26 * scale;
  pop.style.left = left + 'px'; pop.style.top = Math.max(6, top) + 'px';
}
function closePop() { if (G) G.sel = -1; pop.classList.remove('show'); }
pop.addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b || b.disabled || !G || G.sel < 0) return;
  const i = G.sel, a = b.dataset.a;
  if (a === 'b') { if (build(i, b.dataset.t)) { haptic(15); closePop(); } }
  else if (a === 'u') { if (upgrade(i)) { haptic(15); openPop(i, true); } }
  else if (a === 's') { sell(i); haptic(10); closePop(); }
});
cv.addEventListener('pointerdown', ev => {
  ev.preventDefault();
  if (!G || G.paused || !['play', 'between', 'build'].includes(G.state)) return;
  const r = cv.getBoundingClientRect(), x = (ev.clientX - r.left) / scale, y = (ev.clientY - r.top) / scale;
  if (G.armed !== null) { cast(G.armed, x, y); G.armed = null; haptic(30); return; }
  for (let i = 0; i < G.slots.length; i++) if (Math.hypot(G.slots[i][0] - x, G.slots[i][1] - y) < 24) { if (G.sel === i) closePop(); else { openPop(i); haptic(8); } return; }
  closePop();
});

// ================= Spielfluss-Hooks =================
const UI = {
  closePop,
  onWaveStart() { $('next').classList.remove('show'); },
  onBetween() { $('ovCards').classList.remove('show'); updNext(); },
  showCards(bonus) {
    $('cardTitle').textContent = 'Welle ' + G.wave + ' geschafft!';
    $('cardSub').innerHTML = 'Schichtende-Bonus +' + bonus + ' Kohle · Wähle ein Upgrade';
    const pool = UPG.filter(u => !(u.once && G.taken.has(u.id)) && !(u.need && !abilUnlocked(u.need)));
    const ch = []; while (ch.length < 3 && pool.length) ch.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
    const box = $('cards'); box.innerHTML = '';
    for (const u of ch) {
      const b = document.createElement('button'); b.className = 'ucard';
      b.innerHTML = '<div class="e">' + u.ico + '</div><div><b>' + u.n + '</b><span>' + u.d + '</span></div>';
      b.onclick = () => { haptic(20); pickCard(u); };
      box.appendChild(b);
    }
    $('ovCards').classList.add('show');
  },
  newEnemy(type) {
    G.paused = true; const e = ENEMIES[type];
    $('newBox').innerHTML = '<p class="sub" style="color:#d7263d;opacity:1">' + (e.boss ? 'BOSS!' : 'Neuer Gegner!') + '</p><h2 class="lil">' + e.n + '</h2><img src="' + enemyThumbX(type) + '" alt=""><p class="sub" style="font-size:15px;opacity:.9">' + e.d + '</p><p class="sub">„' + e.q[0] + '“</p><div class="acts"><button class="btn green" id="nOk">Verstanden!</button></div>';
    $('ovNew').classList.add('show');
    $('nOk').onclick = () => { $('ovNew').classList.remove('show'); G.paused = false; };
  },
  matchEnd(win) { showEnd(win); }
};
function updNext() { showNext('▶ Welle ' + (G.wave + 1) + ' starten <span style="opacity:.6">(' + Math.ceil(G.betweenT) + ')</span>'); }
$('next').onclick = () => { if (G && (G.state === 'between' || G.state === 'build')) { haptic(15); startWave(); } };
$('bPause').onclick = () => { if (!G || G.state === 'over') return; G.paused = true; $('ovPause').classList.add('show'); };
$('pResume').onclick = () => { G.paused = false; $('ovPause').classList.remove('show'); };
$('pRestart').onclick = () => { $('ovPause').classList.remove('show'); if (G.mode === 'runs') startRuns(); else startMatch(G.mode, G.idx); };
$('pQuit').onclick = () => { $('ovPause').classList.remove('show'); const m = G.mode; G.paused = false; endMatch(false); if (m) { } };
$('bSpeed').onclick = () => { if (!G) return; G.speed = G.speed === 1 ? 2 : 1; $('bSpeed').classList.toggle('on', G.speed === 2); $('bSpeed').textContent = G.speed === 2 ? '2×' : '⏩'; };
document.addEventListener('visibilitychange', () => { if (document.hidden && G && G.state !== 'over' && screen === 'sGame' && !G.paused) { G.paused = true; $('ovPause').classList.add('show'); } });

// ================= Ergebnis =================
const STAR = on => '<svg viewBox="0 0 24 24" class="' + (on ? 'on' : '') + '"><path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5 1.4-7.1-5.3-5 7.2-.9z" fill="' + (on ? 'url(#sg)' : '#d9cfbd') + '" stroke="' + (on ? '#a86a00' : '#b9ad98') + '" stroke-width="1.2" stroke-linejoin="round"/><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset="1" stop-color="#ffb703"/></linearGradient></defs></svg>';
function grantXP(xp, marken) {
  const before = SAVE.lvl, unlocks = [];
  SAVE.xp += xp; SAVE.marken += marken;
  while (SAVE.xp >= xpNeed(SAVE.lvl)) { SAVE.xp -= xpNeed(SAVE.lvl); SAVE.lvl++; SAVE.marken += 5; if (UNLOCKS[SAVE.lvl]) unlocks.push(UNLOCKS[SAVE.lvl].txt); }
  saveGame();
  return { up: SAVE.lvl > before, unlocks, lvls: SAVE.lvl - before };
}
function showEnd(win) {
  const g = G; let h = '', xp = 0, mk = 0, acts = '';
  const frac = g.base.hp / g.base.max;
  if (g.mode === 'campaign') {
    const stars = win ? (frac >= .9 ? 3 : frac >= .5 ? 2 : 1) : 0, prev = SAVE.stars[g.idx] || 0, newS = Math.max(0, stars - prev), L = g.L;
    if (win) {
      xp = Math.round((40 + 2 * L.a + (L.boss ? 60 : 0)) * (prev ? .5 : 1) + 15 * stars); mk = (prev ? 2 : 4 + (L.boss ? 10 : 0)) + newS * 3;
      SAVE.stars[g.idx] = Math.max(prev, stars); SAVE.maxLevel = Math.max(SAVE.maxLevel || 0, g.idx + 1);
    } else { xp = 10 + g.wave * 3; mk = 0; }
    h += '<h2 class="lil">' + (win ? 'Glück Auf!' : 'Zeche dicht!') + '</h2><p class="sub">' + (win ? 'Level ' + (g.idx + 1) + ' geschafft · ' + AREAS[L.a].n : 'Gefallen in Welle ' + g.wave + ' von ' + g.maxWaves) + '</p>';
    if (win) h += '<div class="bigstars">' + STAR(stars >= 1) + STAR(stars >= 2) + STAR(stars >= 3) + '</div><p class="sub">' + (stars < 3 ? '3 Sterne: mind. 90 % Leben behalten' : 'Perfekte Schicht!') + '</p>';
    if (win && L.boss && !prev && L.a < 99) h += '<div class="lvup"><b>🗺️ Neuer Ort freigeschaltet!</b>' + AREAS[L.a + 1].n + ' wartet auf dich.</div>';
    if (win && L.boss && !prev && L.a === 99) h += '<div class="lvup"><b>🏆 Kampagne geschafft!</b>Alle 2500 Levels. Glück Auf, Bergwerksdirektor!</div>';
    acts = win && g.idx < TOTAL_LEVELS - 1 ? '<button class="btn green lil" id="eNext" style="font-size:20px">Weiter zu Level ' + (g.idx + 2) + '</button>' : '';
    acts += '<div class="row2"><button class="btn" id="eAgain">Nochmal</button><button class="btn gray" id="eMap">Übersicht</button></div>';
  } else if (g.mode === 'runs') {
    const stageWin = win && g.runStage < 2;
    if (stageWin) {
      g.score += 1000;
      const carry = { M: g.M, base: g.base, taken: g.taken, kills: g.kills, maxCombo: g.maxCombo, runStage: g.runStage + 1, runMaps: g.runMaps, score: g.score };
      g.base.hp = Math.min(g.base.max, g.base.hp + 5);
      $('endBox').innerHTML = '<h2 class="lil">Revier ' + (g.runStage + 1) + ' geschafft!</h2><p class="sub">Basis +5 Leben. Deine Upgrades nimmst du mit.</p><div class="acts"><button class="btn green lil" id="eRun" style="font-size:20px">Weiter zu Revier ' + (g.runStage + 2) + '</button></div>';
      $('ovEnd').classList.add('show');
      $('eRun').onclick = () => startMatch('runs', g.runMaps[g.runStage + 1], carry);
      return;
    }
    const score = g.score + g.kills * 10 + (g.runStage * 8 + g.wave) * 100 + (win ? g.base.hp * 60 + 2000 : 0);
    const rec = score > SAVE.runs; if (rec) SAVE.runs = score;
    xp = 40 * g.runStage + g.wave * 5 + (win ? 120 : 0); mk = g.runStage * 6 + (win ? 15 : 0);
    h += '<h2 class="lil">' + (win ? 'Run geschafft!' : 'Run vorbei') + '</h2><p class="sub">Revier ' + (g.runStage + 1) + '/3 · Welle ' + g.wave + '</p><div class="rew"><div class="r">🏆 Punkte<b>' + score + (rec ? ' · Rekord!' : '') + '</b></div></div>';
    acts = '<div class="row2"><button class="btn pink" id="eRuns">Neuer Run</button><button class="btn gray" id="eMenu">Menü</button></div>';
  } else {
    const w = win ? g.wave : g.wave - 1, rec = w > SAVE.endless; if (rec) SAVE.endless = w;
    xp = w * 8; mk = Math.floor(w / 2);
    h += '<h2 class="lil">Schicht vorbei</h2><p class="sub">Du hast ' + w + ' Wellen gehalten</p><div class="rew"><div class="r">♾️ Rekord<b>Welle ' + SAVE.endless + (rec ? ' · Neu!' : '') + '</b></div></div>';
    acts = '<div class="row2"><button class="btn blue" id="eEndl">Nochmal</button><button class="btn gray" id="eMenu">Menü</button></div>';
  }
  const lv = grantXP(xp, mk);
  h += '<div class="rew"><div class="r">⭐ Erfahrung<b>+' + xp + ' XP</b></div>' + (mk ? '<div class="r">' + MARKE_SVG + ' Grubenmarken<b>+' + mk + '</b></div>' : '') +
    '<div class="r" style="display:block"><div style="display:flex;justify-content:space-between"><span>Lv ' + SAVE.lvl + ' · ' + rankOf(SAVE.lvl) + '</span><span style="opacity:.6">' + SAVE.xp + '/' + xpNeed(SAVE.lvl) + '</span></div><div class="xpbar" style="background:#eee"><i id="endXp"></i></div></div></div>';
  if (lv.up) h += '<div class="lvup"><b>🎉 Level-Up! Du bist jetzt Level ' + SAVE.lvl + '</b>' + (lv.unlocks.length ? lv.unlocks.map(u => '✔ ' + u).join('<br>') + '<br>' : '') + '+' + (5 * lv.lvls) + ' Grubenmarken</div>';
  $('endBox').innerHTML = h + '<div class="acts">' + acts + '</div>';
  $('ovEnd').classList.add('show');
  setTimeout(() => { const b = $('endXp'); if (b) b.style.width = Math.min(100, SAVE.xp / xpNeed(SAVE.lvl) * 100) + '%'; }, 120);
  if (win) haptic([30, 50, 30]);
  const on = (id, f) => { const b = $(id); if (b) b.onclick = f; };
  on('eNext', () => { if ((g.idx + 1) % PER_AREA === 0) { curArea = Math.floor((g.idx + 1) / PER_AREA); } startMatch('campaign', g.idx + 1); });
  on('eAgain', () => startMatch('campaign', g.idx));
  on('eMap', () => { curArea = Math.floor(g.idx / PER_AREA); G = null; show('sArea'); });
  on('eRuns', () => startRuns());
  on('eEndl', () => startMatch('endless', endlessIdx()));
  on('eMenu', () => { G = null; show('sMenu'); });
}

// ================= Schleife =================
let TTHUMB = {}, ETHUMB = {};
function enemyThumbX(k) {
  if (ETHUMB[k]) return ETHUMB[k];
  const d = ENEMIES[k];
  if (d && d.look && (!d.boss || d.shape === 'chibi')) { charSprite(k); return ETHUMB[k] = enemyThumb(k); }
  if (d && d.boss && d.shape && d.look) { const cv = document.createElement('canvas'); cv.width = cv.height = 120; const c = cv.getContext('2d'); c.scale(120 / 70, 120 / 70); const col = d.look.col, sh = d.shape;
    if (sh === 'bus') drawBus(c, 35, 35, Math.PI / 2, col, 0); else if (sh === 'train') { const g0 = G; G = { parts: [] }; drawTrain(c, 35, 35, Math.PI / 2, col, 0); G = g0; } else if (sh === 'crane') drawCrane(c, 30, 45, col, 0); else if (sh === 'ufo') drawUfo(c, 35, 35, col, 0); else if (sh === 'boat') { const g0 = G; G = { parts: [] }; drawBoat(c, 35, 35, Math.PI / 2, col, 0); G = g0; } else if (sh === 'dozer') drawDozerCol(c, 35, 35, Math.PI / 2, 0, col, 1); else drawBall(c, 35, 38, 20, 0);
    return ETHUMB[k] = cv.toDataURL(); }
  return ETHUMB[k] = enemyThumb(k);
}
let last = performance.now();
function loop(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (G && screen === 'sGame') {
    if (!G.paused) {
      const sdt = dt * G.speed;
      if (G.state === 'play') update(sdt);
      else if (G.state === 'between') { fx(dt); G.betweenT -= dt; if (G.betweenT <= 0) startWave(); else updNext(); }
      else fx(dt);
    }
    render(now / 1000); hud();
  }
  requestAnimationFrame(loop);
}
window.addEventListener('resize', () => { if (screen === 'sGame') { resizeCanvas(); if (G && G.sel >= 0) placePop(G.sel); } if (screen === 'sMenu') paintMenuArt(); });
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('dblclick', e => e.preventDefault());

function boot() {
  buildEnemySprites(); buildTowerSprites();
  for (const k of TORDER) TTHUMB[k] = towerThumb(k);

  show('sMenu');
  requestAnimationFrame(loop);
}
if (document.fonts && document.fonts.ready) { let done = false; document.fonts.ready.then(() => { if (!done) { done = true; boot(); } }); setTimeout(() => { if (!done) { done = true; boot(); } }, 1500); } else boot();

// Test-Schnittstelle
window.__zd = { get G() { return G; }, get SAVE() { return SAVE; }, startWave, build, upgrade, cast, pickCard, startMatch, saveGame, grantXP };

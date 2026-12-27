// Ablauf eines Cups: Reifen, Abstimmung, Wetter, Gegnerdecks, Wertung. Ohne Oberfläche, damit die Simulation dieselben Regeln nutzt
import { AUTOS, AUTO, STRECKE, WETTER } from './daten.js';
import { gesamt, zeit, fahre } from './rennen.js';
import { REGELN } from './kapitel.js';
export const punkte = a => Math.round(2 + 28 * Math.pow(Math.max(0, gesamt(a) - 60) / 38, 1.5)), deckPunkte = d => d.reduce((s, i) => s + punkte(AUTO[i]), 0);
export const SATZ = ['Semi-Slick', 'Regen', 'Gelände'];
export const ABST = { normal: { n: 'Ausgewogen', t: 'Werte wie auf der Karte', w: {} }, kurz: { n: 'Kurz', t: '+3 Beschleunigung, −3 Tempo', w: { beschl: 3, tempo: -3 } }, lang: { n: 'Lang', t: '+3 Tempo, −3 Beschleunigung', w: { tempo: 3, beschl: -3 } }, kurve: { n: 'Kurven', t: '+2 Handling, −2 Tempo', w: { handling: 2, tempo: -2 } } };
export const reifenFrei = c => (c.k || 1) >= 2, abstFrei = c => (c.k || 1) >= 3;
const gebaut = new Map();
export function aufbau(id, reifen, ab = 'normal') { // Auto mit anderen Reifen und Abstimmung
  const a = AUTO[id]; if ((!reifen || reifen === a.reifen) && ab === 'normal') return a; const key = id + '|' + (reifen || a.reifen) + '|' + ab; if (gebaut.has(key)) return gebaut.get(key);
  const w = { ...a.w }; for (const k in ABST[ab].w) w[k] += ABST[ab].w[k]; const b = { ...a, key, reifen: reifen || a.reifen, w }; gebaut.set(key, b); return b;
}
export const erlaubt = (c, a) => !c.regel || REGELN[c.regel].f(a);
export const wuerfleWetter = (c, zuf = Math.random) => c.rennen.map(([, w]) => WETTER[w].p === undefined ? w : zuf() < WETTER[w].p ? zuf() < .5 ? 'regen' : 'niesel' : 'trocken');
export const erwartet = (a, lv, s, w) => { const W = WETTER[w]; return W.p === undefined ? zeit(a, lv, s, W.nass) : (1 - W.p) * zeit(a, lv, s, 0) + W.p * (zeit(a, lv, s, .5) + zeit(a, lv, s, 1)) / 2; };
// beste Zuteilung von Autos, Reifen und Abstimmung
export function plane(deck, lv, c, o = {}) {
  const zuf = o.zuf || Math.random, skill = o.skill ?? 1, R = c.rennen, T = R.map(([s, w]) => deck.map(i => erwartet(AUTO[i], lv(i), STRECKE[s], w))), B = T.map(t => Math.min(...t)), n = R.length; let bs = 1e9, bp;
  (function p(r, u, s) { if (s >= bs) return; if (r === n) { bs = s; bp = [...u]; return; } for (let i = 0; i < deck.length; i++) if (!u.includes(i)) p(r + 1, [...u, i], s + T[r][i] / B[r]); })(0, [], 0);
  if (n > 1) for (let k = zuf() < skill ? 0 : zuf() < skill ? 1 : 2; k > 0; k--) { const i = Math.floor(zuf() * n), j = Math.floor(zuf() * n);[bp[i], bp[j]] = [bp[j], bp[i]]; }
  const P = bp.map(i => ({ id: deck[i], r: null, ab: 'normal' }));
  if (reifenFrei(c)) { const l = []; P.forEach((x, i) => { const [s, w] = R[i], t0 = T[i][bp[i]]; for (const r of SATZ) { const d = 1 - erwartet(aufbau(x.id, r), lv(x.id), STRECKE[s], w) / t0; if (d > .004) l.push([d, i, r]); } }); l.sort((a, b) => b[0] - a[0]); const weg = {}; for (const [, i, r] of l) if (!weg[r] && !P[i].r && zuf() < .35 + skill * .6) { P[i].r = r; weg[r] = 1; } }
  if (abstFrei(c)) P.forEach((x, i) => { if (zuf() > skill) return; const [s, w] = R[i]; let b = 1e9; for (const k in ABST) { const t = erwartet(aufbau(x.id, x.r, k), lv(x.id), STRECKE[s], w); if (t < b - .001) { b = t; x.ab = k; } } });
  return P;
}
// Gegnerdeck mit vorgegebener Gesamtstärke: viele Decks ziehen, je nach Güte q ein gutes nehmen
export function deckBauen(c, limit, q, zuf) {
  const l = AUTOS.filter(a => a.id !== 'wolfram71' && erlaubt(c, a)), T = new Map(l.map(a => [a.id, c.rennen.map(([s, w]) => erwartet(a, 1, STRECKE[s], w))])), B = c.rennen.map((_, r) => Math.min(...l.map(a => T.get(a.id)[r]))), f = c.fest || [], frei = 5 - f.length, lim = limit - (f.length ? 26 : 0), z = [];
  for (let v = 0; v < 2600 && z.length < 260; v++) { const d = []; let p = 0; while (d.length < frei) { const a = l[Math.floor(zuf() * l.length)]; if (!d.includes(a.id)) { d.push(a.id); p += punkte(a); } } if (p > lim || p < lim - 12) continue; const u = []; let s = 0; for (let r = 0; r < Math.min(frei, B.length); r++) { let b = null, m = 1e9; for (const i of d) if (!u.includes(i) && T.get(i)[r] / B[r] < m) { m = T.get(i)[r] / B[r]; b = i; } u.push(b); s += m; } z.push([s, d]); }
  if (!z.length) return [...l].sort((a, b) => punkte(a) - punkte(b)).slice(0, 5).map(a => a.id); z.sort((a, b) => a[0] - b[0]); return [...f, ...z[Math.floor((1 - q) * (z.length - 1) * (.6 + .4 * zuf()))][1]];
}
// ---- Rennen und Wertung
export const PUNKTE_GP = [10, 6, 4, 2];
export const dabei = L => (L.riv || []).map((r, i) => i).filter(i => !L.erg.some(e => e.raus === i + 1));
export function rechne(c, L, r, mein, lvMein) { // ein Rennen: mein = {id, r, ab}
  const [sid] = c.rennen[r], s = STRECKE[sid], wid = L.w?.[r] || c.rennen[r][1], nass = WETTER[wid].nass, A = fahre(aufbau(mein.id, mein.r, mein.ab), lvMein, s, nass);
  const andere = L.riv ? dabei(L).map(i => ({ i: i + 1, n: L.riv[i].n, x: L.riv[i].plan[r] })) : [{ i: 1, n: c.geg, x: typeof L.plan[r] === 'string' ? { id: L.plan[r] } : L.plan[r] }];
  for (const g of andere) g.Q = fahre(aufbau(g.x.id, g.x.r, g.x.ab), c.lv, s, nass); const F = [{ i: 0, n: 'Du', x: mein, Q: A }, ...andere], O = [...F].sort((a, b) => a.Q.ges - b.Q.ges || a.i - b.i), platz = O.findIndex(f => f.i === 0) + 1;
  const e = { ich: mein.id, a: A.ges, wid, platz, sieg: platz === 1, o: O.map(f => [f.i, f.x.id, f.Q.ges]) }, v = andere.reduce((a, b) => b.Q.ges < a.Q.ges ? b : a); e.er = v.x.id; e.b = v.Q.ges; if (c.art === 'aus') e.raus = O[O.length - 1].i; return { e, F, s, nass };
}
export function stand(c, L) { // { fertig, sieg, si, ve, diff, tab }
  const E = L.erg, si = E.filter(e => e.sieg).length, ve = E.length - si, n = c.rennen.length, voll = E.length >= n;
  if (c.art === 'zeit') { const diff = E.reduce((a, e) => a + e.a - e.b, 0); return { fertig: voll, sieg: voll && diff <= 0, si, ve, diff }; }
  if (c.art === 'gp') { const p = [0, ...L.riv.map(() => 0)]; E.forEach(e => e.o.forEach(([i], k) => p[i] += PUNKTE_GP[k])); const tab = p.map((x, i) => ({ i, n: i ? L.riv[i - 1].n : 'Du', p: x })).sort((a, b) => b.p - a.p || a.i - b.i); return { fertig: voll, sieg: voll && tab[0].i === 0, si, ve, tab }; }
  if (c.art === 'aus') { const raus = E.some(e => e.raus === 0); return { fertig: raus || voll, sieg: voll && !raus, si, ve, raus }; }
  const z = Math.ceil(n / 2); return { fertig: si === z || ve === z || voll, sieg: si >= z, si, ve };
}
// dritter Stern: ein Rennen mit so viel Vorsprung in Sekunden gewinnen (aus werkzeug/simulation.mjs), egal mit welchem Auto
const VOR = { hof: 40, regen: 10, mia: 30, berg: 30, schotter: 25, quali: 15, boss: 20, e_faehre: 40, e_tee: 10, e_wette: 30, e_moor: 35, e_boss: 25, a_maut: 25, a_zeit: 40, a_front: 20, a_gp: 15, a_boss: 35, f_eis: 35, f_sauna: 20, f_aus: 40, m_duene: 40, m_boss: 30, j_neon: 40, j_heck: 20, u_canyon: 30, u_aus: 20, u_boss: 15, c_kueste: 8, c_klub: 10, c_aus: 5, c_sterling: 10, c_theo: 10 }, vorsprung = c => VOR[c.id] || 5;
export function sterne(c, L) { // drei Ziele je Cup
  const t = stand(c, L); if (!t.sieg) return 0; const klar = c.art === 'zeit' ? t.diff < -25 : c.art === 'gp' ? t.tab[0].p - t.tab[1].p >= 10 : c.art === 'aus' ? L.erg.every(e => e.platz <= 2) : t.ve === 0; return 1 | (klar ? 2 : 0) | (L.erg.some(e => e.sieg && e.b - e.a > vorsprung(c)) ? 4 : 0);
}
export const sternZiele = c => ['Cup gewinnen', c.art === 'zeit' ? 'Mit über 25 Sekunden Vorsprung' : c.art === 'gp' ? 'Mit 10 Punkten Vorsprung' : c.art === 'aus' ? 'Immer unter den ersten 2' : 'Ohne Niederlage', `Ein Rennen mit über ${vorsprung(c)} Sekunden Vorsprung gewinnen`];

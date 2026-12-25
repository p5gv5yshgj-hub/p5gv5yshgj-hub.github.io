// Arena: Trophäen, Gegnersuche, Trophäenpfad, Erfahrungspunkte. Ohne Oberfläche, damit die Simulation dieselben Regeln nutzt
import { AUTOS, AUTO, STRECKE } from './daten.js';
import { gesamt } from './rennen.js';
export const ARENEN = [
  { n: 'Weinberge', ab: 0, s: 'weinberg' }, { n: 'Gewerbepark', ab: 200, s: 'gewerbe', auto: 'fiesta' }, { n: 'Altstadt', ab: 450, s: 'altstadt', auto: 'mini' }, { n: 'Steinbruch', ab: 750, s: 'steinbruch', auto: 'jimny' },
  { n: 'Hafendocks', ab: 1100, s: 'hafen', auto: 'octars' }, { n: 'Moorland', ab: 1500, s: 'moor', auto: 'jcw' }, { n: 'Gletscherpass', ab: 2000, s: 'pass', auto: 'a110' }, { n: 'Eissee', ab: 2500, s: 'eis', auto: 'rs3' },
  { n: 'Dünenpiste', ab: 3000, s: 'duene', auto: 'wrx' }, { n: 'Neonbucht', ab: 3600, s: 'neon', auto: 'touge' }, { n: 'Canyon', ab: 4200, s: 'canyon', auto: 'c63' }, { n: 'Fürstenkurs', ab: 5000, s: 'fuerst', auto: 'corsa' }, { n: 'Liga der Asse', ab: 6000, s: 'flugplatz', auto: 'f40' }];
export const arenaVon = t => { let a = 0; ARENEN.forEach((x, i) => { if (t >= x.ab) a = i; }); return a; };
export const arenaPack = t => [0, 0, 1, 1, 1, 2, 2, 2, 3, 3, 3, 4, 4][arenaVon(t)];
// Trophäenpfad: Belohnungen auf jeder Stufe
export const PFAD = (() => {
  const T = []; for (let t = 50; t <= 1500; t += 50) T.push(t); for (let t = 1600; t <= 3000; t += 100) T.push(t); for (let t = 3200; t <= 6000; t += 200) T.push(t); for (let t = 6250; t <= 10000; t += 250) T.push(t);
  const F = ['geld', 'karten', 'pack', 'geld', 'karten', 'geld', 'pack']; let i = 0;
  return T.map(t => { const a = arenaVon(t), A = ARENEN[a]; if (A.ab === t) return { t, a, typ: 'auto', id: A.auto }; const typ = F[i++ % 7]; return typ === 'geld' ? { t, a, typ, g: Math.round((90 + t * .2) / 10) * 10 } : typ === 'pack' ? { t, a, typ, p: Math.min(4, arenaPack(t)) } : { t, a, typ, f: 1 + a * .4 }; });
})();
export const kartenZahl = (a, f) => Math.max(1, Math.round([10, 5, 2, 1][a.stufe] * f));
// Erfahrung und Fahrerlevel
const EPG = [5, 8, 12, 20, 35, 60, 100, 160], EPS = [1, 1.5, 2.5, 4];
export const epAuf = (a, l) => Math.round(EPG[l - 1] * EPS[a.stufe]), epNeu = a => [5, 10, 25, 60][a.stufe]; // l = Level vor dem Aufwerten
export const epBedarf = l => Math.round(25 * 1.22 ** (l - 1) / 5) * 5;
export function fahrerlevel(ep) { let l = 1; while (ep >= epBedarf(l)) { ep -= epBedarf(l); l++; } return { l, ep, von: epBedarf(l) }; }
export const levelLohn = l => l % 5 === 0 ? { p: Math.min(4, Math.floor(l / 6)) } : { g: 100 + 40 * l };
// Gegner: so stark, wie es zu den Trophäen passt
export const staerke = t => 66.8 + 32.4 * (1 - Math.exp(-t / 2050));
export const gegLevel = t => 1 + Math.min(7, Math.floor(t / 700));
export function einstufen(autos) { const l = Object.entries(autos).map(([i, b]) => gesamt(AUTO[i], b.s)).sort((a, b) => b - a).slice(0, 5), m = l.reduce((a, b) => a + b, 0) / l.length; let t = 0; while (t < 5000 && staerke(t) < m) t += 50; return Math.min(2400, Math.round(t * .75 / 50) * 50); }
const V = ['Turbo', 'Kurven', 'Kupplungs', 'Asphalt', 'Vollgas', 'Drift', 'Ölfleck', 'Zündkerzen', 'Boxen', 'Reifen', 'Schrauber', 'Nitro', 'Auspuff', 'Handbrems', 'Getriebe', 'Nachtschicht', 'Kolben', 'Blinker', 'Hupen', 'Tacho'], N = ['Kalle', 'Uschi', 'Mehmet', 'Lotta', 'Jupp', 'Aylin', 'Hannes', 'Ricarda', 'Pawel', 'Greta', 'Dieter', 'Selma', 'Ivo', 'Trude', 'Nico', 'Paula', 'Björn', 'Yara', 'Oskar', 'Zoe'];
const E = ['Heckspoiler', 'Bleifuß', 'Kiesbett', 'Ideallinie', 'Pole Position', 'Leerlauf', 'Standgas', 'Doppelkupplung', 'Katzenauge', 'Schlagloch', 'Wagenheber', 'Radkappe'];
export function gegnerSuchen(tr, serie, zuf = Math.random) {
  const a = arenaVon(tr), gt = Math.max(0, tr + Math.round((zuf() - .5) * 80)), lv = gegLevel(gt), ziel = staerke(gt) - (lv - 1) + (zuf() - .5) * 2.4 - (serie <= -2 ? 1.8 : 0), l = AUTOS.filter(x => x.id !== 'wolfram71'), deck = [];
  for (let w = 2.5; deck.length < 5; w += 1) { const k = l.filter(x => !deck.includes(x.id) && Math.abs(gesamt(x) - ziel) <= w); while (k.length && deck.length < 5) deck.push(k.splice(Math.floor(zuf() * k.length), 1)[0].id); }
  const S = ['zubringer', 'waldring', 'talsperre', 'flugplatz', ...ARENEN.slice(0, a + 1).map(x => x.s), ...(a >= 4 ? ['dragrace', 'bergsee'] : []), ...(a >= 6 ? ['bergauf', 'kueste'] : []), ...(a >= 10 ? ['meile'] : [])], strecken = [ARENEN[a].s]; while (strecken.length < 3) { const s = S[Math.floor(zuf() * S.length)]; if (!strecken.includes(s)) strecken.push(s); }
  strecken.sort(() => zuf() - .5); const W = a >= 3 ? ['trocken', 'trocken', 'niesel', 'regen', 'w30', 'w50', 'w70'] : ['trocken', 'trocken', 'niesel', 'regen'], fl = Math.max(1, Math.round(1 + gt / 210 + (zuf() - .5) * 3));
  return { id: 'arena', art: 'arena', arena: a, k: a >= 5 ? 3 : a >= 2 ? 2 : 1, n: 'Arena-Duell', geg: zuf() < .25 ? E[Math.floor(zuf() * E.length)] : `${V[Math.floor(zuf() * V.length)]}-${N[Math.floor(zuf() * N.length)]}`, gt, fl, deck, lv, skill: Math.min(.95, .45 + gt / 5000), rennen: strecken.map(s => [s, STRECKE[s].schnee || STRECKE[s].sand ? 'trocken' : W[Math.floor(zuf() * W.length)]]), geld: 80 + 35 * a };
}
export const rennLohn = (a, sieg) => sieg ? 35 + 12 * a : 15 + 5 * a;
export function trophaeen(tr, gt, sieg, serie) { // Veränderung nach einem Duell. Unter die erreichte Arena fällt man nicht
  if (sieg) return 30 + Math.max(-4, Math.min(4, Math.round((gt - tr) / 10))) + (serie >= 2 ? Math.min(20, (serie - 1) * 5) : 0);
  return Math.max(ARENEN[arenaVon(tr)].ab - tr, -Math.min(28, 8 + Math.floor(tr / 170)));
}

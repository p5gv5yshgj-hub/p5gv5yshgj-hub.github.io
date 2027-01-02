// Amtszeit – Spielregeln ohne Grafik. Läuft auch in Node (siehe werkzeug/probe.mjs).
import { FAELLE } from './faelle.js'; import { PLAENE, welt } from './plaene.js';
export const N = 48, NN = N * N, I = (x, z) => z * N + x, drin = (x, z) => x >= 0 && z >= 0 && x < N && z < N;
const VX = 9, VZ = 8, D4 = [[1, 0], [0, 1], [-1, 0], [0, -1]], klemm = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;

// Geld in Tausend Euro. st = Stufe, ab der es das gibt; zone = Haus, Laden oder Fabrik auf einem Feld; cov = Bedürfnis, das es erfüllt
export const BAU = {
  rathaus: { n: 'Rathaus', g: 2, k: 0, u: 0, fest: 1 },
  haus: { n: 'Wohnhaus', g: 1, k: 20, st: 1, zone: 1, bild: 'w10', t: 'Hier ziehen Leute ein. Sie zahlen Steuern.' },
  laden: { n: 'Laden', g: 1, k: 30, st: 1, zone: 2, bild: 'g11', t: 'Gibt Arbeit und bringt Geld.' },
  fabrik: { n: 'Fabrik', g: 1, k: 45, st: 2, zone: 3, bild: 'i11', t: 'Viel Arbeit und Geld, aber Abgase. Nicht neben Häuser bauen.' },
  wind: { n: 'Windrad', g: 1, k: 180, u: 2, st: 2, strom: 3, t: 'Liefert Strom für rund 700 Leute.' },
  wasser: { n: 'Wasserwerk', g: 2, k: 350, u: 5, st: 3, wasser: 2600, t: 'Liefert Wasser für rund 2.000 Leute.' },
  park: { n: 'Park', g: 1, k: 60, u: 1, st: 3, cov: 'gruen', r: 6, sta: .6, t: 'Macht die Nachbarn glücklich.' },
  grund: { n: 'Grundschule', g: 2, k: 450, u: 9, st: 4, cov: 'schule', r: 12, cap: 3000, t: 'Familien wollen eine Schule in der Nähe.' },
  arzt: { n: 'Ärztehaus', g: 1, k: 420, u: 8, st: 5, cov: 'arzt', r: 11, cap: 3500, t: 'Hausärzte für das Viertel.' },
  feuer: { n: 'Feuerwache', g: 2, k: 650, u: 11, st: 6, cov: 'feuer', r: 14, cap: 9000, t: 'Löscht Brände in der Nähe kostenlos.' },
  sport: { n: 'Sportplatz', g: 2, k: 380, u: 4, st: 6, cov: 'gruen', r: 10, sta: .7, t: 'Wirkt weiter als ein Park.' },
  solar: { n: 'Solarpark', g: 3, k: 900, u: 4, st: 7, strom: 12, t: 'Liefert so viel Strom wie vier Windräder.' },
  polizei: { n: 'Polizeiwache', g: 2, k: 900, u: 14, st: 8, cov: 'polizei', r: 14, cap: 9000, t: 'Die Leute fühlen sich sicherer.' },
  stadtpark: { n: 'Stadtpark', g: 3, k: 1100, u: 7, st: 9, cov: 'gruen', r: 13, sta: 1, t: 'Großer Park mit Teich für mehrere Viertel.' },
  gesamt: { n: 'Gesamtschule', g: 3, k: 2200, u: 26, st: 10, cov: 'schule2', r: 19, cap: 9000, t: 'Für die älteren Schüler.' },
  bus: { n: 'Busdepot', g: 2, k: 1800, u: 18, st: 11, cov: 'bus', r: 17, cap: 9000, t: 'Weniger Autos, weniger Stau.' },
  gas: { n: 'Gaskraftwerk', g: 3, k: 2600, u: 26, st: 12, strom: 40, poll: .75, pr: 7, t: 'Sehr viel Strom, aber Abgase im Umkreis.' },
  theater: { n: 'Theater', g: 2, k: 3800, u: 28, st: 13, cov: 'kultur', r: 24, cap: 25000, t: 'Die Stadt wünscht sich Kultur.' },
  klinik: { n: 'Krankenhaus', g: 3, k: 8000, u: 70, st: 15, cov: 'arzt', r: 24, cap: 18000, t: 'Versorgt die halbe Stadt.' },
  stadion: { n: 'Stadion', g: 4, k: 18000, u: 60, st: 18, cov: 'kultur', r: 32, cap: 60000, t: 'Das Wahrzeichen deiner Stadt. Braucht ein ganzes Viertel.' },
};
for (const t in PLAENE) BAU[t] = PLAENE[t];
export const CAP = [null, [0, 9, 38, 130, 480], [0, 7, 26, 90, 330], [0, 14, 46, 155, 540]], STRASSE = { 1: { n: 'Straße', cap: 420 }, 2: { n: 'Hauptstraße', cap: 1500 } };
export const MAXL = 4;
export const HAUSNAME = [null, ['', 'Wohnhaus', 'Mehrfamilienhaus', 'Hochhaus', 'Goldener Wolkenkratzer'], ['', 'Laden', 'Geschäftshaus', 'Büroturm', 'Goldenes Kaufhaus'], ['', 'Werkstatt', 'Lagerhalle', 'Großfabrik', 'Goldenes Werk']];
const COV = ['schule', 'schule2', 'arzt', 'polizei', 'feuer', 'gruen', 'bus', 'kultur'];
// Wunsch: welches Gebäude ihn erfüllt, wie viel er bei der Zufriedenheit zählt. Er entsteht erst, wenn das Gebäude freigeschaltet ist.
export const WUNSCH = { gruen: ['park', 14, 'Es fehlt Grün'], schule: ['grund', 14, 'Eine Schule fehlt'], arzt: ['arzt', 12, 'Ärzte fehlen'], feuer: ['feuer', 7, 'Keine Feuerwache in der Nähe'], polizei: ['polizei', 9, 'Die Leute fühlen sich unsicher'], schule2: ['gesamt', 9, 'Ältere Schüler brauchen Platz'], bus: ['bus', 7, 'Ein Bus wäre gut'], kultur: ['theater', 9, 'Hier ist abends nichts los'] };
const FELDER = ['terr', 'road', 'zone', 'lvl', 'vari', 'bld'], KOMMA = ['pop'];
export const TITEL = [[1, 'Dorf'], [4, 'Gemeinde'], [7, 'Kleinstadt'], [11, 'Stadt'], [18, 'Großstadt'], [26, 'Metropole']], titel = S => TITEL.filter(t => S.stufe >= t[0]).at(-1)[1];

function zufall(S) { S.seed = (S.seed + 0x6D2B79F5) | 0; let t = Math.imul(S.seed ^ S.seed >>> 15, 1 | S.seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
export const runde = v => { const a = Math.abs(v), q = a >= 5000 ? 500 : a >= 1000 ? 100 : a >= 200 ? 50 : 10; return Math.round(v / q) * q; };
const zu = (S, k) => S.terr[k] === 1 || S.terr[k] === 3; // Wasser oder Fels
export const groesse = S => klemm(Math.pow(Math.max(S.einw, 1) / 1500, .75), .2, 9);
const modS = (S, a) => S.mods.reduce((s, m) => m.a === a ? s + m.w : s, 0), modF = (S, a) => 1 + modS(S, a), zaehl = (S, w, n = 1) => S.z[w] = (S.z[w] || 0) + n;

const START = () => ({ v: 4, vs: {}, monat: 0, geld: 400, stufe: 1, xp: 0, einw: 0, steuer: 1, laune: 0, bauten: [], news: [], akte: null, erledigt: {}, spaeter: [], mods: [], z: {}, seit: {}, auf: [], aufI: 0, next: { 1: 1, 2: 1, 3: 1 }, rausch: 0, rauschT: 0, topf: 0, runde: 0, wette: null, angebot: null, muenzen: [], brand: null, gegenwind: 0, naechsteAkte: 16, undo: [] });
export function neu(name = 'Lindenfurt', seed = Math.random() * 1e9 | 0, typ = 'fluss', G = welt()) {
  const S = { ...START(), name, seed, karte: seed, typ }; S._G = G; if (typ !== 'fluss') S.geld = 1500; for (const f of FELDER) S[f] = new Int16Array(NN); for (const f of KOMMA) S[f] = new Float32Array(NN);
  const r = () => zufall(S), p1 = r() * 6, p2 = r() * 6, mitte = 13 + r() * 5;
  if (typ === 'kueste') for (let x = 0; x < N; x++) { const m = 35 + Math.sin(x * .14 + p1) * 3.2 + Math.sin(x * .33 + p2) * 1.2; for (let z = 0; z < N; z++) if (z > m) S.terr[I(x, z)] = 1; }
  else if (typ === 'berge') for (let k = 0; k < 26; k++) { const cx = r() * N, cz = r() * N, rad = 1.6 + r() * 2.6; if (Math.hypot(cx - 29, (cz - 23) * 1.3) < 9 || Math.abs(cz - 24) < rad + 1.5) continue; for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) if (Math.hypot(x - cx, z - cz) < rad * (.8 + r() * .3)) S.terr[I(x, z)] = 3; }
  else { for (let z = 0; z < N; z++) { const m = mitte + Math.sin(z * .13 + p1) * 4 + Math.sin(z * .29 + p2) * 1.4, b = 1.5 + Math.sin(z * .2 + p2) * .5; for (let x = 0; x < N; x++) if (Math.abs(x - m) < b) S.terr[I(x, z)] = 1; } }
  for (let k = 0; k < 20; k++) { const cx = r() * N, cz = r() * N, rad = 2 + r() * 4.5; if (Math.hypot(cx - 28, cz - 24) < 9) continue; for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) if (!S.terr[I(x, z)] && Math.hypot(x - cx, (z - cz) * 1.2) < rad * (.75 + r() * .4)) S.terr[I(x, z)] = 2; }
  for (let x = 0; x < N; x++) { S.road[I(x, 24)] = 2; if (S.terr[I(x, 24)] === 2) S.terr[I(x, 24)] = 0; }
  const rx = 29; for (let z = 22; z < 24; z++) for (let x = rx; x < rx + 2; x++) S.terr[I(x, z)] = 0;
  for (let i = 0; i < NN; i++) S.vari[i] = r() * 1000 | 0;
  setzeBau(S, 'rathaus', rx, 22); rechne(S); ring(S, 5, 3); rechne(S); auftraege(S); return S;
}
export function packen(S) { const o = {}; for (const k in S) { if (k[0] === '_' || k === 'undo') continue; o[k] = FELDER.includes(k) ? [...S[k]].join() : k === 'pop' ? [...S[k]].map(v => Math.round(v * 10) / 10).join() : S[k]; } return JSON.stringify(o); }
export function auspacken(t, G = welt()) { const S = JSON.parse(t); for (const f of FELDER) S[f] = Int16Array.from(S[f].split(',')); for (const f of KOMMA) S[f] = Float32Array.from(S[f].split(',')); S.undo = []; S._G = G; S.typ ||= 'fluss'; if (S.v === 1) uebernehmen(S); const umzug = alt => { const neuI = i => { let n = -1; for (let q = 0; q < LISTE.length; q++) { if ((LISTE[q].neu || 0) <= alt) n++; if (n === i) return q; } return LISTE.length + (i - n - 1); }; S.aufI = neuI(S.aufI); for (const a of S.auf) if (a.i !== undefined) a.i = neuI(a.i); }, von = S.v; if (von === 2) umzug(0); if (von === 3) umzug(1); if (von < 4) { S.next = { 1: 1, 2: 1, 3: 1 }; S.rausch = 0; S.topf = S.runde = 0; S.wette = S.angebot = null; for (const t of ['haus', 'laden', 'fabrik']) S.z[t] = Math.max(S.z[t] || 0, S.zone.reduce((a, z, k) => a + (z === BAU[t].zone && S.lvl[k] > 0), 0)); S._fusionNeu = 1; } S.rauschT = 0; if (von === 2) { S.v = 3; S.vs = {}; rechne(S); let n = 0; for (const [b, t] of S._.sterne.entries()) if (t) { S.vs[b] = t; n += t; } S.z.stern = n; S.z.drei = Object.values(S.vs).filter(v => v === 3).length; for (let i = 0; i < Math.min(4, Math.ceil(n / 3) + 1); i++) G.kisten.push('silber'); S._plusKisten = 1; } S.v = 4; rechne(S); auftraege(S); return S; }
// Städte aus Version 0.x: Gebäude, Straßen und Kasse bleiben, Stufe richtet sich nach der Größe
function uebernehmen(S) {
  const alt = { ...S }, e = alt.pop.reduce((a, v, k) => a + (alt.zone[k] === 1 ? v : 0), 0); for (const k of ['schulden', 'grund', 'gewerbe', 'akten', 'laune', 'sitze', 'versprechen', 'amtszeit', 'notlage', 'verlauf', 'foerder', 'angebot', 'hinweis']) delete S[k];
  const n = S.name, seed = S.seed, karte = S.karte, geld = Math.max(alt.geld - (alt.schulden || 0), 800), bauten = S.bauten; Object.assign(S, START(), { v: 2, typ: 'fluss', name: n, seed, karte, geld, bauten, einw: e }); for (let k = 0; k < NN; k++) if (S.zone[k] && !S.lvl[k]) S.zone[k] = S.pop[k] = 0;
  S.stufe = klemm(Math.round(1 + Math.pow(e / 12, .42)), 1, 18); S.xp = xpFuer(S.stufe); S.naechsteAkte = 8; S.z = { haus: S.zone.reduce((a, z, k) => a + (z === 1), 0), laden: S.zone.reduce((a, z) => a + (z === 2), 0), fabrik: S.zone.reduce((a, z) => a + (z === 3), 0) }; for (const b of bauten) zaehl(S, b.t); for (const c in WUNSCH) if (S.stufe >= BAU[WUNSCH[c][0]].st) S.seit[c] = -99; S._uebernommen = 1;
}
export function melde(S, t, art = 0) { S.news.unshift({ t, m: S.monat, a: art }); S.news.length = Math.min(S.news.length, 20); }

// ---------- Stufen ----------
export const xpFuer = n => n <= 1 ? 0 : Math.round(24 * Math.pow(n - 1, 1.95)), steht = (S, t) => S.bauten.some(b => b.t === t), frei = (S, t) => BAU[t].plan !== undefined ? !!S._G.plan[t] && !steht(S, t) : S.stufe >= (BAU[t].st || 0), neuAb = n => Object.keys(BAU).filter(t => BAU[t].st === n);
function plusXp(S, n) { S.xp += Math.round(n * (1 + (S._.eff?.xp || 0) / 100) * (S.typ === 'fluss' ? 1 : 1.4) * (S.rauschT > 0 ? 2 : 1)); while (S.xp >= xpFuer(S.stufe + 1)) { S.stufe++; const b = runde(40 * Math.pow(S.stufe, 1.25)); S.geld += b; (S._stufen ||= []).push({ n: S.stufe, b }); if (S.stufe === 2) S.seit.strom = S.monat; if (S.stufe === 3) S.seit.wasser = S.monat; for (const c in WUNSCH) if (S.seit[c] === undefined && frei(S, WUNSCH[c][0])) S.seit[c] = S.monat; if (S.stufe % 5 === 0) S.wahl = 1; melde(S, `${S.name} erreicht Stufe ${S.stufe}`, 1); } }

// ---------- Bauen ----------
const rabatt = S => (S.gegenwind ? 1.15 : 1) * (1 - Math.min(.4, (S._.eff?.bau || 0) / 100));
// Häuser, Läden und Fabriken werden mit der Stadt teurer
export const kosten = (S, t) => { const k = BAU[t].k * rabatt(S) * (S.rauschT > 0 ? .5 : 1); return BAU[t].zone ? Math.max(5, Math.round(k * Math.pow(1 + S.einw / 250, .9) / 5) * 5) : Math.round(k); };
const innen = (S, x, z) => { const i = x - 1, j = z - 4, a = Math.floor(i / 5), b = Math.floor(j / 5); return i % 5 && j % 5 && a >= 0 && b >= 0 && a < VX && b < VZ && S._.viertel[b * VX + a] ? b * VX + a : -1; };
export const freiesFeld = (S, k) => S._.an[k] >= 0 && innen(S, k % N, k / N | 0) >= 0 && !S.road[k] && !S.bld[k] && !S.lvl[k] && !zu(S, k);
// hart: Wohnhäuser, Läden und Fabriken dürfen dafür weichen
export function passt(S, t, x, z, hart) { const g = BAU[t].g, v = innen(S, x, z); if (v < 0 || innen(S, x + g - 1, z + g - 1) !== v) return false; let an = g === 1 || g === 4 ? S._.an[I(x, z)] >= 0 : 0; for (let j = 0; j < g; j++) for (let i = 0; i < g; i++) { if (!drin(x + i, z + j)) return false; const k = I(x + i, z + j); if (zu(S, k) || S.road[k] || S.bld[k] || S.lvl[k] && !hart) return false; if (i === 0 && x && S._.netz[k - 1] || i === g - 1 && x + i < N - 1 && S._.netz[k + 1] || j === 0 && z && S._.netz[k - N] || j === g - 1 && z + j < N - 1 && S._.netz[k + N]) an = 1; } return !!an; }
function setzeBau(S, t, x, z) { const g = BAU[t].g; let id = 1; while (S.bauten.some(b => b.id === id)) id++; S.bauten.push({ id, t, x, z }); for (let j = 0; j < g; j++) for (let i = 0; i < g; i++) { const k = I(x + i, z + j); S.bld[k] = id; S.zone[k] = S.lvl[k] = S.pop[k] = 0; if (S.terr[k] === 2) S.terr[k] = 0; } }
export const opfer = (S, t, x, z) => { const L = [], g = BAU[t].g; for (let j = 0; j < g; j++) for (let i = 0; i < g; i++) if (drin(x + i, z + j) && S.lvl[I(x + i, z + j)]) L.push(I(x + i, z + j)); return L; };
// Sucht den Platz, an dem ein Gebäude am meisten bringt. nah = Wunschfeld, das versorgt werden soll
export function besterPlatz(S, t, nah = -1, hart = false) {
  const B = BAU[t], g = B.g, A = S._, W = []; if (B.cov || B.poll) for (let k = 0; k < NN; k++) if (S.zone[k] === 1 && S.lvl[k]) W.push([k % N, k / N | 0, S.pop[k] * (B.cov ? 1.05 - A.cov[B.cov][k] : 1)]);
  let b = null; for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) { if (!passt(S, t, x, z, hart)) continue; const cx = x + (g - 1) / 2, cz = z + (g - 1) / 2; let s = -Math.hypot(cx - 29, cz - 23) * .05; for (const [a, c, n] of W) { const d = Math.hypot(a - cx, c - cz); if (B.cov && d < B.r) s += n * Math.min(1, 2 * (1 - d / B.r)); if (B.poll && d < B.pr + 2) s -= n * .5; } s += gewinn(S, t, x, z) * (B.plan !== undefined ? 9 : 2); if (nah >= 0) s -= Math.hypot(nah % N - cx, (nah / N | 0) - cz) * 3; if (g === 1 && !B.zone) { let e = 0; for (const [a, c] of D4) if (drin(x + a, z + c) && S.road[I(x + a, z + c)]) e++; s -= e * .4; } if (hart) for (const k of opfer(S, t, x, z)) s -= 4 + S.pop[k] * 3; if (!b || s > b[0]) b = [s, x, z]; } return b ? [b[1], b[2]] : hart || B.zone ? null : besterPlatz(S, t, nah, true);
}
const merke = (S, was, ks, kosten) => { S.undo.push({ was, kosten, next: { ...S.next }, ra: S.rausch, z: { ...S.z }, xp: S.xp, st: S.stufe, bauten: S.bauten.map(b => ({ ...b })), f: ks.map(k => [k, ...FELDER.map(f => S[f][k]), S.pop[k]]) }); if (S.undo.length > 20) S.undo.shift(); };
export const undoGeht = S => S.undo.length && !(S.rauschT > 0) && S.undo.at(-1).st === S.stufe;
export function zurueck(S) { if (!undoGeht(S)) return 0; const u = S.undo.pop(); S.geld += u.kosten; S.bauten = u.bauten; S.z = u.z; S.next = u.next; S.rausch = u.ra; S.xp = Math.min(S.xp, u.xp); for (const [k, ...w] of u.f) { FELDER.forEach((f, i) => S[f][k] = w[i]); S.pop[k] = w.at(-1); } rechne(S); return u.kosten; }
export function baue(S, t, x, z) {
  const B = BAU[t], k = kosten(S, t); if (S.geld < k) return { w: 'geld', k }; if (!passt(S, t, x, z, !B.zone) && !(B.zone && drin(x, z) && freiesFeld(S, I(x, z)))) return { w: 'platz' };
  const ks = []; for (let j = 0; j < B.g; j++) for (let i = 0; i < B.g; i++) ks.push(I(x + i, z + j)); merke(S, t, B.zone ? blockFelder(ks[0]) : ks, k); S.geld -= k; zaehl(S, t); let froh = 0, fusion = [];
  if (B.zone) { const q = ks[0]; if (S.terr[q] === 2) S.terr[q] = 0; fusion = kette(S, q, B.zone, S.next[B.zone]); S.zone[q] = B.zone; S.lvl[q] = S.next[B.zone]; S.pop[q] = CAP[B.zone][S.lvl[q]] * .35; fuehreAus(S, fusion); wuerfle(S, B.zone); } else { const w = wuensche(S).some(w => w.t === t); S.muenzen = S.muenzen.filter(m => !ks.includes(m)); if (S.brand && ks.includes(S.brand.k)) S.brand = null; setzeBau(S, t, x, z); if (w) { S.laune = Math.min(20, S.laune + 2); zaehl(S, 'wunsch'); froh = 1; } }
  const um = umfeld([...ks, ...fusion.flatMap(f => f.weg)]), vorher = new Map([...um].map(q => [q, S._.pkt[q]])); rechne(S); const plus = [...um].filter(q => S._.pkt[q] > vorher.get(q)).map(q => ({ k: q, p: S._.pkt[q] })); plusXp(S, Math.max(2, Math.round(Math.sqrt(B.k) * (B.zone ? .5 : 1.1))) + plus.length); for (const q of plus) if (q.p === 3) zaehl(S, 'perfekt'); if (plus.length) zaehl(S, 'punkt', plus.length); const lohn = rauschLohn(S, plus.length, fusion.length); fuelle(S, plus.length + plus.filter(q => q.p === 3).length * 2 + fusion.length * (fusion.length + 1) * 2.5 + froh * 4); belohne(S); rechne(S); if (fusion.some(f => f.l === MAXL)) S.undo = []; return { ok: 1, k, froh, plus, fusion, lohn };
}
export function verschiebe(S, id, x, z) { const b = S.bauten.find(b => b.id === id), g = BAU[b.t].g; for (let k = 0; k < NN; k++) if (S.bld[k] === id) S.bld[k] = 0; if (!passt(S, b.t, x, z)) { for (let j = 0; j < g; j++) for (let i = 0; i < g; i++) S.bld[I(b.x + i, b.z + j)] = id; return false; } for (let j = 0; j < g; j++) for (let i = 0; i < g; i++) { const k = I(x + i, z + j); S.bld[k] = id; if (S.terr[k] === 2) S.terr[k] = 0; } b.x = x; b.z = z; S.undo = []; rechne(S); belohne(S); return true; }
export function wert(S, k) { const b = S.bld[k] && S.bauten.find(b => b.id === S.bld[k]); if (b) return Math.round(BAU[b.t].k / 2); return Math.round(([0, 20, 30, 45][S.zone[k]] || 0) * Math.pow(3, S.lvl[k] - 1) / 2); }
export function reisseAb(S, k) { const w = wert(S, k), id = S.bld[k]; if (id) { const b = S.bauten.find(b => b.id === id); if (BAU[b.t].fest) return 0; S.bauten = S.bauten.filter(b => b.id !== id); for (let q = 0; q < NN; q++) if (S.bld[q] === id) S.bld[q] = 0; } else S.zone[k] = S.lvl[k] = S.pop[k] = 0; if (S.brand?.k === k) S.brand = null; S.muenzen = S.muenzen.filter(m => m !== k); S.geld += w; S.undo = []; rechne(S); return w; }

// ---------- Verschmelzen: drei gleiche Nachbarn werden ein größeres Gebäude ----------
const block = k => { const x = k % N, z = k / N | 0; return [Math.floor((x - 1) / 5), Math.floor((z - 4) / 5)]; };
const blockFelder = k => { const [a, b] = block(k), [x, z] = ecke(a, b); return flaeche(x + 1, z + 1, 4); };
// Rechnet durch, was passiert, wenn auf Feld k ein Gebäude der Art z und Größe l steht. Ergebnis: Schritte der Kettenreaktion
export function kette(S, k, z, l) { const ov = new Map([[k, [z, l]]]), hol = q => ov.get(q) || [S.zone[q], S.lvl[q]], L = []; while (l < MAXL) { const g = [k], da = new Set(g); for (const q of g) for (const [c, d] of D4) { const x = q % N + c, y = (q / N | 0) + d; if (!drin(x, y)) continue; const n = I(x, y), [nz, nl] = hol(n); if (!da.has(n) && nz === z && nl === l) { da.add(n); g.push(n); } } if (g.length < 3) break; const weg = g.slice(1, 3); for (const q of weg) ov.set(q, [0, 0]); ov.set(k, [z, ++l]); L.push({ k, z, l, weg }); } return L; }
function fuehreAus(S, L) { L.forEach((f, i) => { let p = S.pop[f.k]; for (const q of f.weg) { p += S.pop[q]; S.zone[q] = S.lvl[q] = S.pop[q] = 0; S.muenzen = S.muenzen.filter(m => m !== q); if (S.brand?.k === q) S.brand = null; } S.lvl[f.k] = f.l; S.pop[f.k] = Math.min(p, CAP[f.z][f.l]); zaehl(S, 'ausbau'); plusXp(S, Math.round(5 * Math.pow(f.l - 1, 1.6) * (1 + i * .5))); if (f.l === MAXL) { zaehl(S, 'gold'); S._G.kisten.push('gold'); } }); }
export const fusionMoeglich = (S, k) => S.lvl[k] ? kette(S, k, S.zone[k], S.lvl[k]) : [];
export function verschmelze(S, k) { const L = fusionMoeglich(S, k); if (!L.length) return null; fuehreAus(S, L); const lohn = rauschLohn(S, 0, L.length); fuelle(S, L.length * (L.length + 1) * 2.5); S.undo = []; rechne(S); belohne(S); rechne(S); return { fusion: L, lohn }; }
// Welche Größe als Nächstes gebaut wird. Ab Stufe 3 gibt es mit Glück gleich ein größeres Haus
function wuerfle(S, z) { const g = zufall(S), p = klemm((S.stufe - 2) * .025, 0, .25); S.next[z] = S.stufe >= 12 && g < .04 ? 3 : g < p ? 2 : 1; }

// ---------- Baurausch ----------
export const RAUSCH_S = 20; const fuelle = (S, n) => { if (!(S.rauschT > 0)) S.rausch = Math.min(100, S.rausch + n); };
export function starteRausch(S) { if (S.rausch < 100 || S.rauschT > 0) return false; S.rausch = 0; S.rauschT = RAUSCH_S; S.undo = []; zaehl(S, 'rausch'); rechne(S); return true; }
function rauschLohn(S, punkte, fusionen) { if (!(S.rauschT > 0) || !punkte && !fusionen) return 0; const g = runde(Math.max(10, S._.saldo * (.06 * punkte + .4 * fusionen))); S.geld += g; return g; }
export function regen(S) { if (S.muenzen.length >= 7) return false; const L = []; for (let k = 0; k < NN; k++) if (S.lvl[k] && !S.muenzen.includes(k)) L.push(k); if (!L.length) return false; S.muenzen.push(L[Math.random() * L.length | 0]); return true; }

// ---------- Weiter oder kassieren ----------
const WETTE = { haus: [[6, 9, 13, 18], n => `Baue ${n} Wohnhäuser`], punkt: [[8, 13, 19, 26], n => `Hol ${n} Mal +1 beim Bauen`], ausbau: [[2, 3, 5, 7], n => `Verschmelze ${n} Mal`], perfekt: [[1, 2, 3, 5], n => `Mach ${n === 1 ? 'ein Gebäude' : n + ' Gebäude'} perfekt`] }, WETTE_S = [75, 85, 95, 110]; export const RUNDEN = 4;
export const wetteText = w => WETTE[w.w][1](w.soll);
function macheAngebot(S) { const r = S.runde, k = kosten(S, 'haus'), L = Object.keys(WETTE).filter(w => { const n = WETTE[w][0][r]; return w === 'haus' ? S.geld > n * k : w === 'ausbau' ? S.geld > n * 3 * k : w === 'perfekt' ? S.stufe >= 5 : S.geld > 6 * k; }); if (!L.length) { S.angebot = null; return; } S.angebot = { w: L[Math.random() * L.length | 0], sek: WETTE_S[r] }; S.angebot.soll = WETTE[S.angebot.w][0][r]; }
export function setzeTopf(S, n) { const u = nimm(S, n); if (!u) return 0; S.topf = u.l; S.runde = 0; macheAngebot(S); return u.l; }
export function kassiere(S) { const g = S.topf; S.geld += g; S.topf = 0; S.runde = 0; S.angebot = null; return g; }
export function weiter(S) { if (!S.angebot) return false; S.wette = { ...S.angebot, t: S.angebot.sek, von: S.z[S.angebot.w] || 0, lohn: S.topf * 2, r: S.runde + 1 }; S.topf = 0; S.angebot = null; S.undo = []; return true; }
export const wetteStand = S => klemm((S.z[S.wette.w] || 0) - S.wette.von, 0, S.wette.soll);
export function wetteTick(S, dt) { const w = S.wette; if (!w) return 0; if (wetteStand(S) >= w.soll) { S.wette = null; S.topf = w.lohn; S.runde = w.r; zaehl(S, 'wette'); if (w.r >= RUNDEN) S._G.kisten.push('gold'); else macheAngebot(S); return 1; } w.t -= dt; if (w.t <= 0) { S.wette = null; S.runde = 0; return -1; } return 0; }

// Viel befahrene Straße verbreitern
export function strassenZug(S, k) { const A = S._, lauf = (dx, dz) => { const L = []; for (const s of [1, -1]) for (let i = s > 0 ? 0 : 1; i < 9; i++) { const x = k % N + dx * i * s, z = (k / N | 0) + dz * i * s; if (!drin(x, z) || S.road[I(x, z)] !== 1 || i && A.last[I(x, z)] < 150) break; L.push(I(x, z)); } return L; }, sum = L => L.reduce((s, q) => s + A.last[q], 0), a = lauf(1, 0), b = lauf(0, 1); return sum(a) > sum(b) ? a : b; }
export const strassenPreis = (S, L) => L.length * 32;
export function verbreitere(S, L) { const p = strassenPreis(S, L); if (!L.length || S.geld < p) return false; merke(S, 'strasse', L, p); S.geld -= p; for (const k of L) S.road[k] = 2; zaehl(S, 'strasse'); S.laune = Math.min(20, S.laune + 1); plusXp(S, 8 + L.length); rechne(S); return true; }

// ---------- Nachbarschaft: jedes Haus, jeder Laden, jede Fabrik hat drei Wünsche ----------
const ART = { park: 'p', sport: 'p', stadtpark: 'p', wind: 's', solar: 's', gas: 's', wasser: 's' };
export const WILL = { 1: [['p', 'Park nebenan'], ['l', 'Laden nebenan'], ['d', 'Etwas Besonderes nebenan']], 2: [['h', 'Haus nebenan'], ['l', 'Zweiter Laden nebenan'], ['p', 'Park nebenan']], 3: [['f', 'Zweite Fabrik nebenan'], ['l', 'Laden nebenan'], ['s', 'Strom oder Wasser nebenan']] };
const artVon = (S, k, neu) => neu?.has(k) ? neu.get(k) : S.bld[k] ? S._.artB[S.bld[k]] : S.lvl[k] ? ' hlf'[S.zone[k]] : '';
// Punkte 0 bis 3. Aussicht auf Wasser oder Berge zählt als etwas Besonderes, eine Fabrik neben dem Haus kostet einen Punkt.
export function wohl(S, k, neu) { const a = artVon(S, k, neu), z = { h: 1, l: 2, f: 3 }[a]; if (!z) return null; const x = k % N, y = k / N | 0, da = new Set(); for (const [c, d] of D4) if (drin(x + c, y + d)) da.add(artVon(S, I(x + c, y + d), neu)); const [u, v] = block(k); if (z === 1 && S._.blick[v * VX + u]) da.add('d'); const w = WILL[z].map(q => da.has(q[0])), stoert = z === 1 && da.has('f'); return { w, stoert, p: klemm(w.filter(Boolean).length - (stoert ? 1 : 0), 0, 3) }; }
const umfeld = ks => { const L = new Set(ks); for (const k of ks) for (const [c, d] of D4) { const x = k % N + c, z = (k / N | 0) + d; if (drin(x, z)) L.add(I(x, z)); } return L; };
export const flaeche = (x, z, g) => { const L = []; for (let j = 0; j < g; j++) for (let i = 0; i < g; i++) if (drin(x + i, z + j)) L.push(I(x + i, z + j)); return L; };
// Wie viele Punkte bringt dieses Gebäude hier für sich und die Nachbarn?
export function gewinn(S, t, x, z) { const B = BAU[t], a = B.zone ? ' hlf'[B.zone] : ART[t] || 'd', ks = flaeche(x, z, B.g), neu = new Map(ks.map(k => [k, a])); let n = 0; for (const k of umfeld(ks)) n += (wohl(S, k, neu)?.p || 0) - (wohl(S, k)?.p || 0); return n; }
function bewerte(S) { // Sterne je Viertel, nur wenn alles bebaut ist
  const A = S._; A.sterne = new Uint8Array(VX * VZ); A.anteil = new Float32Array(VX * VZ); A.voll = new Uint8Array(VX * VZ); A.pkt = new Uint8Array(NN);
  for (let b = 0; b < VZ; b++) for (let a = 0; a < VX; a++) { const v = b * VX + a; if (!A.viertel[v]) continue; const [x, z] = ecke(a, b); let land = 0, leer = 0, n = 0, p = 0, gross = 0; for (const k of flaeche(x + 1, z + 1, 4)) { if (zu(S, k)) continue; land++; if (S.lvl[k]) { const w = wohl(S, k); n++; A.pkt[k] = w.p; p += w.p + (S.lvl[k] - 1) * .7; } else if (S.bld[k]) { if (A.gB[S.bld[k]] >= 3) gross = Math.max(gross, A.gB[S.bld[k]]); } else leer++; } if (land < 4) continue; A.voll[v] = leer ? 0 : 1; A.anteil[v] = n ? Math.min(1, p / (3 * n)) : 0; if (leer) continue; if (gross === 4) A.sterne[v] = 3; else if (n >= Math.min(gross ? 3 : 6, Math.ceil(land * .4))) A.sterne[v] = A.anteil[v] >= STERN[2] ? 3 : A.anteil[v] >= STERN[1] ? 2 : A.anteil[v] >= STERN[0] ? 1 : 0; }
}
export const STERN = [.35, .55, .75], viertelVon = k => { const [a, b] = block(k); return b * VX + a; }, viertelMitte = v => I(ecke(v % VX, 0)[0] + 1, ecke(0, v / VX | 0)[1] + 1);
function belohne(S) { for (let v = 0; v < VX * VZ; v++) { const n = S._.sterne[v], alt = S.vs[v] || 0; if (n <= alt) continue; S.vs[v] = n; zaehl(S, 'stern', n - alt); if (n === 3) zaehl(S, 'drei'); const art = ['', 'holz', 'silber', 'gold'][n]; S._G.kisten.push(art); (S._sterne ||= []).push({ v, n, art }); plusXp(S, n * 12); } }

// ---------- Viertel: 4 × 4 Felder mit Straße ringsum ----------
const ecke = (a, b) => [1 + a * 5, 4 + b * 5];
const ringFelder = (a, b) => { const [x, z] = ecke(a, b), L = []; for (let i = 0; i < 6; i++) { L.push(I(x + i, z), I(x + i, z + 5)); if (i && i < 5) L.push(I(x, z + i), I(x + 5, z + i)); } return L; };
const landIn = (S, a, b) => { const [x, z] = ecke(a, b); let n = 0; for (let j = 1; j < 5; j++) for (let i = 1; i < 5; i++) if (!zu(S, I(x + i, z + j))) n++; return n; };
const fertig = (S, a, b) => ringFelder(a, b).every(k => S.road[k] || zu(S, k) || S.bld[k] || S.lvl[k]);
const blickVon = (S, a, b) => { const [x, z] = ecke(a, b); for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) if (zu(S, I(x + i, z + j))) return 1; return 0; };
function ring(S, a, b) { for (const k of ringFelder(a, b)) if (!S.road[k] && !zu(S, k) && !S.bld[k] && !S.lvl[k]) { S.road[k] = 1; S.terr[k] = 0; S.zone[k] = 0; } }
export function viertel(S) { // Liste der Viertel, die man jetzt dazunehmen kann
  const da = (a, b) => a >= 0 && b >= 0 && a < VX && b < VZ, offen = new Set(), L = [], erster = fertig(S, 5, 3); if (!erster) offen.add('5,3');
  const weiter = (a, b, tief) => { for (const [c, d] of D4) { const x = a + c, z = b + d; if (!da(x, z) || offen.has(x + ',' + z)) continue; if (landIn(S, x, z) < 6) { if (tief < 2 && c) weiter(x, z, tief + 1); } else if (!fertig(S, x, z)) offen.add(x + ',' + z); } };
  for (let b = 0; b < VZ; b++) for (let a = 0; a < VX; a++) if (fertig(S, a, b) && landIn(S, a, b) >= 6) weiter(a, b, 0);
  for (const s of offen) { const [a, b] = s.split(',').map(Number); if (ringFelder(a, b).some(k => S._.netz[k])) { const [x, z] = ecke(a, b); L.push({ a, b, x, z, land: landIn(S, a, b), blick: blickVon(S, a, b) }); } } return L;
}
export const viertelPreis = S => { const n = S.z.viertel || 0; return Math.round(runde(80 + 60 * Math.pow(n, 1.6)) * rabatt(S)); };
export function neuesViertel(S, a, b) { const p = viertelPreis(S); if (S.geld < p) return false; merke(S, 'viertel', ringFelder(a, b), p); S.geld -= p; zaehl(S, 'viertel'); ring(S, a, b); plusXp(S, 10 + 2 * S.z.viertel); rechne(S); return true; }

// ---------- Auswertung ----------
export function rechne(S) {
  const A = S._ ||= { cov: Object.fromEntries(COV.map(c => [c, new Float32Array(NN)])), poll: new Float32Array(NN), zuf: new Float32Array(NN), last: new Float32Array(NN), netz: new Uint8Array(NN), an: new Int16Array(NN), stau: 0 };
  A.netz.fill(0); const q = []; for (const x of [0, N - 1]) if (S.road[I(x, 24)]) { q.push(I(x, 24)); A.netz[I(x, 24)] = 1; }
  for (let h = 0; h < q.length; h++) { const k = q[h], x = k % N, z = k / N | 0; for (const [a, b] of D4) if (drin(x + a, z + b)) { const n = I(x + a, z + b); if (S.road[n] && !A.netz[n]) { A.netz[n] = 1; q.push(n); } } }
  // Nächste Straße je Feld, dazu die erschlossenen Viertel. Gebaut wird nur innerhalb eines Viertels, damit Straßen frei bleiben.
  A.an.fill(-1); for (let d = 2; d > 0; d--) for (const k of q) { const x = k % N, z = k / N | 0; for (const [a, b] of D4) if (drin(x + a * d, z + b * d)) { const n = I(x + a * d, z + b * d); if (!S.road[n]) A.an[n] = k; } }
  A.viertel = new Uint8Array(VX * VZ); for (let b = 0; b < VZ; b++) for (let a = 0; a < VX; a++) A.viertel[b * VX + a] = fertig(S, a, b) ? 1 : 0;
  if (!A.blick) { A.blick = new Uint8Array(VX * VZ); for (let b = 0; b < VZ; b++) for (let a = 0; a < VX; a++) A.blick[b * VX + a] = blickVon(S, a, b); }
  A.artB = {}; A.gB = {}; A.eff = { geld: 0, laune: 0, xp: 0, bau: 0 }; for (const b of S.bauten) { A.artB[b.id] = ART[b.t] || 'd'; A.gB[b.id] = BAU[b.t].g; if (BAU[b.t].plan !== undefined) A.eff[BAU[b.t].w] += BAU[b.t].v * (S._G.plan[b.t]?.s || 1); } bewerte(S);
  let strom = 0, wasser = 0, u = 0; const capS = {}; for (const c of COV) { A.cov[c].fill(0); capS[c] = 0; } A.poll.fill(0);
  const streu = (cx, cz, r, st, F, steil = 1.45) => { for (let z = Math.max(0, Math.floor(cz - r)); z <= Math.min(N - 1, cz + r); z++) for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(N - 1, cx + r); x++) { const d = Math.hypot(x - cx, z - cz); if (d < r) F[I(x, z)] += st * Math.min(1, steil * (1 - d / r)); } };
  for (const b of S.bauten) { const B = BAU[b.t], g = B.g; b.an = 0; for (let i = 0; i < g; i++) for (const [x, z] of [[b.x + i, b.z - 1], [b.x + i, b.z + g], [b.x - 1, b.z + i], [b.x + g, b.z + i]]) if (drin(x, z) && A.netz[I(x, z)]) b.an = 1; const cx = b.x + (g - 1) / 2, cz = b.z + (g - 1) / 2; if (B.poll) streu(cx, cz, B.pr, B.poll, A.poll); if (!b.an) continue; u += B.u || 0; strom += B.strom || 0; wasser += B.wasser || 0; if (B.cov) { streu(cx, cz, B.r, B.sta || 1, A.cov[B.cov], 2); capS[B.cov] += B.cap || 0; } }
  let einw = 0, gJ = 0, iJ = 0, gK = 0, iK = 0, steu = 0; const bon = k => 1 + .1 * A.pkt[k] + .08 * A.sterne[viertelVon(k)]; for (let k = 0; k < NN; k++) { const z = S.zone[k]; if (!z || !S.lvl[k]) continue; if (z === 1) { einw += S.pop[k]; steu += S.pop[k] * .13 * S.steuer * bon(k); } else if (z === 2) { gJ += S.pop[k]; steu += S.pop[k] * .15 * bon(k); gK += CAP[2][S.lvl[k]]; } else { iJ += S.pop[k]; steu += S.pop[k] * .18 * bon(k); iK += CAP[3][S.lvl[k]]; streu(k % N, k / N | 0, 2.6 + S.lvl[k] * .7, .2 + .07 * S.lvl[k], A.poll); } }
  S.einw = einw; A.gJ = gJ; A.iJ = iJ; A.arb = einw * .48; A.plaetze = gK + iK + S.bauten.length * 4 + 14; A.jobs = Math.min(A.plaetze, gJ + iJ + S.bauten.length * 4 + 14); A.alq = einw > 50 ? klemm(1 - A.plaetze / A.arb, 0, .6) : 0; A.leer = einw > 20 ? klemm(1 - (A.arb + 12) / A.plaetze, 0, .8) : 0;
  A.strom = strom; A.stromB = S.stufe >= 2 ? (einw * .0021 + gJ * .004 + iJ * .008) * modF(S, 'strom') : 0; A.wasser = wasser; A.wasserB = S.stufe >= 3 ? einw + (gJ + iJ) * .35 : 0; const ram = w => S.seit[w] === undefined ? 1 : klemm((S.monat - S.seit[w]) / 24); A.sF = A.stromB > .25 ? klemm(strom / A.stromB) : 1; A.wF = A.wasserB > 60 ? klemm(wasser / A.wasserB) : 1; const fS = (1 - A.sF) * ram('strom'), fW = (1 - A.wF) * ram('wasser');
  for (const c of COV) { const f = c === 'gruen' ? 1 : capS[c] ? Math.min(1, capS[c] / Math.max(1, einw)) : 0, F = A.cov[c]; for (let k = 0; k < NN; k++) F[k] = Math.min(1, F[k]) * f; }
  const reif = {}; for (const c in WUNSCH) reif[c] = S.seit[c] === undefined ? 0 : klemm((S.monat - S.seit[c]) / 20); A.reif = reif;
  const st = (S.steuer - 1) * 40, lau = S.laune + modS(S, 'laune') * 2 + A.eff.laune; let zs = 0, ps = 0; const mw = {}; for (const c of COV) mw[c] = 0;
  for (let k = 0; k < NN; k++) { const p = A.poll[k] = klemm(A.poll[k] - A.cov.gruen[k] * .1); if (!S.lvl[k]) continue; if (S.zone[k] === 1) { let s = 72; for (const c in WUNSCH) s += reif[c] * WUNSCH[c][1] * (A.cov[c][k] - .55); s += A.pkt[k] * 3 - 2; s += lau - st - p * 40 - A.stau * 30 - A.alq * 60 - fS * 45 - fW * 45; A.zuf[k] = klemm(s, 3, 100); const n = S.pop[k]; zs += A.zuf[k] * n; ps += p * n; for (const c of COV) mw[c] += A.cov[c][k] * n; } else A.zuf[k] = klemm(80 - A.leer * 60 - A.stau * 30 - fS * 50, 3, 100); }
  for (const c of COV) mw[c] = einw ? mw[c] / einw : 0; A.mit = mw; A.luft = einw ? ps / einw : 0; A.zust = einw > 5 ? zs / einw : 72 + lau - st; A.nR = klemm(.35 + A.leer, 0, 1);
  // Gründe für die Anzeige, größter zuerst
  A.warum = [...Object.keys(WUNSCH).map(c => ({ n: WUNSCH[c][2], p: reif[c] * WUNSCH[c][1] * (mw[c] - .55), t: WUNSCH[c][0], c })), { n: 'Strom fehlt', p: -fS * 45, t: 'wind' }, { n: 'Wasser fehlt', p: -fW * 45, t: 'wasser' }, { n: 'Arbeitsplätze fehlen', p: -A.alq * 60, t: frei(S, 'fabrik') ? 'fabrik' : 'laden' }, { n: 'Stau', p: -A.stau * 30 }, { n: 'Abgase an den Häusern', p: -A.luft * 40, t: frei(S, 'park') ? 'park' : undefined }, { n: S.steuer > 1 ? 'Hohe Steuern' : 'Niedrige Steuern', p: -st }, { n: 'Wünsche und Entscheidungen', p: lau }];
  A.partner = Object.entries(S._G.orte).reduce((a, [t, o]) => t === S.typ ? a : a + Math.max(0, o.saldo || 0) * .1, 0); A.saldo = (30 + steu) * (1 + A.eff.geld / 100) + A.partner - u * modF(S, 'unterhalt') + modS(S, 'geld') * .5; S._r = (S._r | 0) + 1;
}
// Die dringendsten Wünsche mit dem Haus, über dem die Blase schwebt
export function wuensche(S) {
  const A = S._, L = [], ort = f => { let b = -1, w = -1; for (let k = 0; k < NN; k++) if (S.lvl[k] && S.zone[k] === 1) { const v = f(k); if (v > w) { w = v; b = k; } } return b; }, mitte = () => ort(k => S.pop[k] + (k * 7 % 13));
  if (A.sF < 1) L.push({ t: S.einw > 1800 && frei(S, 'gas') ? 'gas' : S.einw > 900 && frei(S, 'solar') ? 'solar' : 'wind', s: 9, n: 'Strom fehlt', k: mitte() }); if (A.wF < 1) L.push({ t: 'wasser', s: 9, n: 'Wasser fehlt', k: mitte() });
  if (A.alq > .06) L.push({ t: frei(S, 'fabrik') && A.gJ > A.iJ * .8 ? 'fabrik' : 'laden', s: 3 + A.alq * 20, n: 'Arbeitsplätze fehlen', k: mitte() });
  if (A.stau > .14) { let b = -1, w = 1; for (let k = 0; k < NN; k++) if (S.road[k] === 1) { const v = A.last[k] / 420; if (v > w) { w = v; b = k; } } if (b >= 0) L.push({ t: 'stau', s: 3 + A.stau * 15, n: 'Stau', k: b }); }
  for (const c in WUNSCH) if (A.reif[c] > .25 && A.mit[c] < .5) { const k = ort(k => (1 - A.cov[c][k]) * (S.pop[k] + 3)); let t = WUNSCH[c][0]; if (c === 'arzt' && frei(S, 'klinik') && S.einw > 9000) t = 'klinik'; if (k >= 0) L.push({ t, c, s: WUNSCH[c][1] * (.55 - A.mit[c]) * A.reif[c], n: WUNSCH[c][2], k }); }
  return L.sort((a, b) => b.s - a.s).slice(0, 3);
}

function verkehr(S) {
  const A = S._, orte = {}, neuL = new Float32Array(NN); let quell = 0; const Q = new Float32Array(NN);
  for (let k = 0; k < NN; k++) { if (!S.lvl[k] || A.an[k] < 0) continue; const x = k % N, z = k / N | 0; if (S.zone[k] === 1) { const v = S.pop[k] * .46 * (1 - .35 * A.cov.bus[k]) * modF(S, 'auto'); Q[A.an[k]] += v; quell += v; } else { const o = orte[(z >> 3) * 8 + (x >> 3)] ||= { j: 0, b: 0, k: 0 }; o.j += S.pop[k]; if (S.pop[k] > o.b) { o.b = S.pop[k]; o.k = A.an[k]; } } }
  const Z = Object.values(orte).filter(o => o.j > 0); for (const x of [0, N - 1]) if (A.netz[I(x, 24)]) Z.push({ j: 12 + (A.gJ + A.iJ) * .06, k: I(x, 24), raus: 1 });
  if (!quell || !Z.length) { A.last.fill(0); A.stau = 0; return; }
  const kost = new Float32Array(NN); for (let k = 0; k < NN; k++) if (S.road[k]) { const r = A.last[k] / STRASSE[S.road[k]].cap; kost[k] = (S.road[k] === 2 ? .62 : 1) * (1 + 1.3 * r * r); }
  const baeume = Z.map(o => { const d = new Float32Array(NN).fill(1e9), v = new Int16Array(NN).fill(-1), eimer = [[o.k]], ord = []; d[o.k] = 0; for (let e = 0; e < eimer.length; e++) for (const k of eimer[e] || []) { if ((d[k] * 2 | 0) !== e || v[k] === -2) continue; const vor = v[k]; ord.push(k); const x = k % N, z = k / N | 0; for (const [a, b] of D4) if (drin(x + a, z + b)) { const n = I(x + a, z + b); if (!A.netz[n]) continue; const nd = d[k] + Math.min(40, Math.max(.5, kost[n])); if (nd < d[n] - 1e-4) { d[n] = nd; v[n] = k; (eimer[nd * 2 | 0] ||= []).push(n); } } }
    ord.sort((a, b) => d[b] - d[a]); return { o, d, v, ord, f: new Float32Array(NN) }; });
  for (let k = 0; k < NN; k++) if (Q[k]) { let s = 0; for (const b of baeume) if (b.d[k] < 1e8) s += b.o.j * Math.exp(-b.d[k] / 22); if (s) for (const b of baeume) if (b.d[k] < 1e8) b.f[k] += Q[k] * b.o.j * Math.exp(-b.d[k] / 22) / s; }
  for (const b of baeume) { let vor = -1; for (const k of b.ord) { if (k === vor) continue; vor = k; const f = b.f[k]; if (!f) continue; neuL[k] += f; if (b.v[k] >= 0) b.f[b.v[k]] += f; } }
  let s = 0, g = 0; for (let k = 0; k < NN; k++) { A.last[k] = S.road[k] ? A.last[k] * .72 + neuL[k] * .28 : 0; if (S.road[k]) { const r = A.last[k] / STRASSE[S.road[k]].cap; g += A.last[k]; s += A.last[k] * klemm((r - .75) / 1.1); } }
  A.stau = g ? s / g : 0;
}

// ---------- Ein Monat vergeht ----------
export function monat(S) {
  const A = S._, r = () => zufall(S); S.monat++; for (const m of S.mods) m.d--; S.mods = S.mods.filter(m => m.d > 0); S.laune *= .975;
  for (let k = 0; k < NN; k++) { const z = S.zone[k]; if (!z || !S.lvl[k]) continue; const voll = A.an[k] < 0 ? .1 : z === 1 ? klemm(A.zuf[k] / 48, .15) : (1 - A.leer) * klemm(A.zuf[k] / 45, .2), ab = CAP[z][S.lvl[k]] * voll; S.pop[k] += (ab - S.pop[k]) * (ab > S.pop[k] ? .34 : .1); }
  verkehr(S); rechne(S); S.geld = Math.max(0, S.geld + A.saldo * (S.rauschT > 0 ? 2 : 1)); if (S.gegenwind && A.zust >= 60) { S.gegenwind = 0; S._ruhe = 1; }
  // Münzblasen über Läden und Fabriken
  if (S.monat % 5 === 0 && S.muenzen.length < 4) { const L = []; for (let k = 0; k < NN; k++) if (S.lvl[k] && S.zone[k] > 1 && S.pop[k] > 1 && !S.muenzen.includes(k)) L.push(k); if (L.length) S.muenzen.push(L[r() * L.length | 0]); }
  // Brand
  if (S.brand && S.monat >= S.brand.bis) { const k = S.brand.k; S.brand = null; if (A.cov.feuer[k] < .3) { S.lvl[k] = S.zone[k] = S.pop[k] = 0; S.laune -= 3; S._abgebrannt = k; melde(S, 'Ein Haus ist abgebrannt', -1); rechne(S); } } else if (!S.brand && S.stufe >= 6 && r() < .03) { const L = []; for (let k = 0; k < NN; k++) if (S.zone[k] === 1 && S.lvl[k]) L.push(k); if (L.length > 10) { S.brand = { k: L[r() * L.length | 0], bis: S.monat + 9 }; S._brennt = 1; } }
  // Akten: immer nur eine, ohne Frist
  const p = S.spaeter.find(p => S.monat >= p.m); if (!S.akte && p) { S.spaeter.splice(S.spaeter.indexOf(p), 1); S.akte = p.id; S._akteNeu = 1; } else if (!S.akte && S.stufe >= 3 && S.monat >= S.naechsteAkte) { const W = Object.keys(FAELLE).filter(id => { const f = FAELLE[id]; return !f.folge && (S.erledigt[id] === undefined || S.monat - S.erledigt[id] > (f.pause || 120)) && (!f.wenn || f.wenn(S, A)); }); if (W.length) { const n = W.filter(i => S.erledigt[i] === undefined), P = n.length ? n : W; S.akte = P[r() * P.length | 0]; S._akteNeu = 1; } else S.naechsteAkte = S.monat + 6; }
}
export const muenzWert = S => Math.max(15, runde(S._.saldo * (S.rauschT > 0 ? .8 : 1.2)));
export function sammle(S, k) { if (!S.muenzen.includes(k)) return 0; S.muenzen = S.muenzen.filter(m => m !== k); const w = muenzWert(S); S.geld += w; zaehl(S, 'muenze'); fuelle(S, 1); return w; }
export const loeschPreis = S => S._.cov.feuer[S.brand.k] >= .3 ? 0 : runde(80 * groesse(S));
export function loesche(S) { const p = loeschPreis(S); if (S.geld < p) return false; S.geld -= p; S.brand = null; S.laune = Math.min(20, S.laune + 2); zaehl(S, 'brand'); plusXp(S, 6); rechne(S); return true; }
// Jede Akte hat zwei Möglichkeiten: die teure und die billigste
export function optionen(S) { const o = FAELLE[S.akte].o; let b = 1; for (let i = 2; i < o.length; i++) if ((o[i].e.geld || 0) > (o[b].e.geld || 0)) b = i; return [0, b].map(i => { const e = o[i].e, g = runde((e.geld || 0) * groesse(S) * .8), l = Math.round(((e.fam || 0) * .36 + (e.jun || 0) * .24 + (e.sen || 0) * .28 + (e.unt || 0) * .12) * 1.5); return { i, l: o[i].l, geld: g, laune: l || (Object.keys(e).some(k => 'fam jun sen unt'.includes(k)) ? 1 : 0), risiko: !!e.dann }; }); }
export function entscheide(S, w) { const id = S.akte, f = FAELLE[id], e = f.o[w.i].e; S.akte = null; S.erledigt[id] = S.monat; S.naechsteAkte = S.monat + 14 + (zufall(S) * 8 | 0); S.geld = Math.max(0, S.geld + w.geld); S.laune = klemm(S.laune + w.laune, -20, 20); for (const m of e.mod || []) if (['geld', 'laune', 'unterhalt', 'strom', 'auto'].includes(m[0])) S.mods.push({ a: m[0], w: m[0] === 'geld' ? m[1] * groesse(S) : m[1], d: m[2] }); if (e.dann && zufall(S) < (e.dann[2] ?? 1)) S.spaeter.push({ id: e.dann[0], m: S.monat + e.dann[1] }); zaehl(S, 'akte'); plusXp(S, 6); melde(S, f.o[w.i].n, 0); rechne(S); return f.o[w.i].n; }
export function waehle(S) { const p = Math.round(klemm(S._.zust + (zufall(S) - .5) * 6, 5, 95)), ok = p >= 50, b = ok ? runde(70 * Math.pow(S.stufe, 1.4)) : 0; S.wahl = 0; S.geld += b; if (ok) S._G.kisten.push('gold'); S.gegenwind = ok ? 0 : 1; melde(S, ok ? `Wahl gewonnen: ${p} %` : `Nur ${p} %: Der Rat macht es dir schwer`, ok ? 1 : -1); return { p, ok, b }; }
export function abwesend(S, minuten) { const m = Math.min(240, minuten); return m < 3 ? 0 : runde(Math.max(0, S._.saldo) * 1.5 * m); }

// ---------- Aufträge ----------
const anz = (S, t) => BAU[t].zone ? S.z[t] || 0 : S.bauten.filter(b => b.t === t).length;
const bau = (t, n, l, x) => ({ t: x || (n > 1 ? `Baue ${n} ${{ haus: 'Wohnhäuser', laden: 'Läden', fabrik: 'Fabriken', park: 'Parks', wind: 'Windräder' }[t]}` : `Baue ein${/wache|schule/.test(BAU[t].n.toLowerCase()) ? 'e' : 'en'} ${BAU[t].n}`), wie: S => [anz(S, t), n], l, tun: t, bild: t, ab: BAU[t].st }), leute = (n, l) => ({ t: `${n.toLocaleString('de-DE')} Einwohner`, wie: S => [Math.round(S.einw), n], l, tun: 'haus', bild: 'haus' }), zahl = (w, n, l, t, tun, ab) => ({ t, wie: S => [S.z[w] || 0, n], l, tun, bild: tun, ab });
const LISTE = [bau('haus', 3, 40), bau('laden', 1, 50), bau('haus', 7, 70), { ...zahl('ausbau', 1, 120, 'Verschmelze 3 gleiche Häuser', 'ausbau'), neu: 4 }, zahl('viertel', 1, 100, 'Erschließe ein neues Viertel', 'viertel'), bau('fabrik', 2, 110), bau('wind', 1, 120, 'Baue ein Windrad'), leute(120, 120), bau('wasser', 1, 180, 'Baue ein Wasserwerk'), bau('park', 2, 120), { ...zahl('perfekt', 1, 150, 'Erfülle einem Gebäude alle drei Wünsche', 'perfekt'), neu: 1 }, { ...zahl('stern', 1, 200, 'Mach ein Viertel voll und hol den ersten Stern', 'stern'), neu: 1 }, zahl('muenze', 3, 80, 'Sammle 3 Münzen ein', 'muenze'), bau('haus', 18, 160), bau('grund', 1, 220), zahl('ausbau', 5, 200, 'Verschmelze 5 Mal', 'ausbau'), leute(350, 240), bau('arzt', 1, 260, 'Baue ein Ärztehaus'), { ...zahl('stern', 4, 350, 'Sammle 4 Sterne in deinen Vierteln', 'stern'), neu: 1 }, zahl('viertel', 4, 300, 'Erschließe 4 Viertel', 'viertel'), zahl('akte', 2, 200, 'Entscheide 2 Akten', 'akte', 3), bau('feuer', 1, 340), bau('laden', 8, 260), leute(700, 400), { t: 'Zufriedenheit über 70 %', wie: S => [Math.round(S._.zust), 70], l: 400, tun: 'laune', bild: 'park' }, bau('sport', 1, 320), bau('polizei', 1, 480), { ...zahl('drei', 1, 600, 'Ein Viertel mit 3 Sternen', 'stern'), neu: 1 }, zahl('ausbau', 15, 500, 'Verschmelze 15 Mal', 'ausbau'), leute(1400, 650), bau('stadtpark', 1, 600), bau('gesamt', 1, 900), { ...zahl('gold', 1, 1500, 'Baue das erste goldene Gebäude', 'ausbau') }, leute(2500, 1100), { ...zahl('stern', 15, 1200, 'Sammle 15 Sterne', 'stern'), neu: 1 }, bau('bus', 1, 1000, 'Baue ein Busdepot'), zahl('viertel', 10, 1200, 'Erschließe 10 Viertel', 'viertel'), leute(4000, 1800), bau('theater', 1, 1800, 'Baue ein Theater'), leute(6000, 2600), { ...zahl('drei', 6, 3000, '6 Viertel mit 3 Sternen', 'stern'), neu: 1 }, bau('klinik', 1, 3500, 'Baue ein Krankenhaus'), leute(9000, 4500), bau('stadion', 1, 8000, 'Baue das Stadion'), leute(13000, 7000), leute(18000, 10000)];
const ENDLOS = (S, n) => { const w = ['wunsch', 'ausbau', 'muenze', 'akte'][n % 4], soll = (S.z[w] || 0) + { wunsch: 2, ausbau: 10, muenze: 8, akte: 2 }[w]; return { w, soll, l: runde(Math.max(600, S._.saldo * 4)) }; };
export function auftrag(a) { if (a.i !== undefined) return LISTE[a.i]; const n = a.soll - a.von; return { ...zahl(a.w, a.soll, a.l, { wunsch: `Erfülle ${n} Wünsche`, ausbau: `Verschmelze ${n} Mal`, muenze: `Sammle ${n} Münzen ein`, akte: `Entscheide ${n} Akten` }[a.w], { wunsch: 'laune', ausbau: 'ausbau', muenze: 'muenze', akte: 'akte' }[a.w]), von: a.von }; }
export function stand(S, a) { const u = auftrag(a), [i, s] = u.wie(S), v = u.von || 0; return { u, ist: klemm(i - v, 0, s - v), soll: s - v, ok: i >= s }; }
function auftraege(S) { while (S.auf.length < 3) { if (S.aufI < LISTE.length) { const u = LISTE[S.aufI]; if (S._uebernommen && (() => { const [i, s] = u.wie(S); return i >= s; })()) { S.aufI++; continue; } if (u.ab && u.ab > S.stufe && S.auf.length) break; S.auf.push({ i: S.aufI++ }); } else { const e = ENDLOS(S, S.aufI++); S.auf.push({ ...e, von: S.z[e.w] || 0 }); } } }
function nimm(S, n) { const a = S.auf[n]; if (!a || !stand(S, a).ok) return null; const u = auftrag(a); S.auf.splice(n, 1); plusXp(S, 5 + Math.round(Math.sqrt(u.l) * .8)); zaehl(S, 'auftrag'); if (a.i === undefined) S._G.kisten.push('holz'); auftraege(S); return u; }
export function abholen(S, n) { const u = nimm(S, n); if (!u) return 0; S.geld += u.l; return u.l; }
export const nachlegen = auftraege;

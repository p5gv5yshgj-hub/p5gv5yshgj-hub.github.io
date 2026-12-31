// Amtszeit – Simulation ohne Grafik. Läuft auch in Node (siehe werkzeug/probe.mjs).
import { FAELLE } from './faelle.js';
export const N = 48, NN = N * N, I = (x, z) => z * N + x, drin = (x, z) => x >= 0 && z >= 0 && x < N && z < N;
const D4 = [[1, 0], [0, 1], [-1, 0], [0, -1]], klemm = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const MONATE = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];

// Alle Geldbeträge in Tausend Euro. k = Baukosten, u = Unterhalt im Monat, ab = nötige Einwohner
export const BAU = {
  rathaus: { n: 'Rathaus', g: 2, k: 0, u: 20, fest: 1 },
  wasser: { n: 'Wasserwerk', g: 2, k: 1400, u: 16, ab: 0, kat: 'versorgung', wasser: 2600, ufer: 1, t: 'Versorgt 2.600 Einwohner. Muss am Fluss stehen.' },
  wind: { n: 'Windrad', g: 1, k: 900, u: 5, ab: 0, kat: 'versorgung', strom: 3, t: 'Im Schnitt 3 MW, keine Abgase. Macht etwas Lärm.', poll: .16, pr: 3 },
  gas: { n: 'Gaskraftwerk', g: 3, k: 3800, u: 48, ab: 0, kat: 'versorgung', strom: 32, t: '32 MW, zuverlässig. Belastet die Luft im Umkreis.', poll: .75, pr: 8 },
  solar: { n: 'Solarpark', g: 3, k: 3000, u: 9, ab: 300, kat: 'versorgung', strom: 11, t: 'Im Schnitt 11 MW. Sauber, braucht aber viel Platz.' },
  arzt: { n: 'Ärztehaus', g: 1, k: 600, u: 13, ab: 300, kat: 'dienste', cov: 'arzt', r: 10, cap: 3500, t: 'Hausärzte für rund 3.500 Einwohner.' },
  grund: { n: 'Grundschule', g: 2, k: 1100, u: 20, ab: 0, kat: 'dienste', cov: 'schule', r: 11, cap: 3000, t: 'Reicht für einen Ort mit 3.000 Einwohnern.' },
  feuer: { n: 'Feuerwache', g: 2, k: 1200, u: 20, ab: 300, kat: 'dienste', cov: 'feuer', r: 13, cap: 9000, t: 'Ohne Wache in der Nähe brennen Häuser ganz ab.' },
  polizei: { n: 'Polizeiwache', g: 2, k: 1400, u: 24, ab: 1000, kat: 'dienste', cov: 'polizei', r: 13, cap: 9000, t: 'Senkt Einbrüche und beruhigt vor allem Ältere.' },
  gesamt: { n: 'Gesamtschule', g: 3, k: 3400, u: 48, ab: 1000, kat: 'dienste', cov: 'schule2', r: 17, cap: 9000, t: 'Ab etwa 1.500 Einwohnern erwarten Familien eine.' },
  klinik: { n: 'Krankenhaus', g: 3, k: 9500, u: 130, ab: 3000, kat: 'dienste', cov: 'arzt', r: 22, cap: 16000, t: 'Deckt einen großen Teil der Stadt ab.' },
  bus: { n: 'Busbetriebshof', g: 2, k: 1600, u: 30, ab: 1000, kat: 'dienste', cov: 'bus', r: 15, cap: 9000, t: 'Bis zu 35 % weniger Autoverkehr im Einzugsgebiet.' },
  park: { n: 'Grünanlage', g: 1, k: 90, u: 1.5, ab: 0, kat: 'freizeit', cov: 'gruen', r: 5, st: .55, t: 'Kleiner Park. Hebt den Bodenwert ringsum.' },
  sport: { n: 'Sportplatz', g: 2, k: 650, u: 7, ab: 300, kat: 'freizeit', cov: 'gruen', r: 9, st: .6, t: 'Vereinssport, beliebt bei Familien und Jüngeren.' },
  stadtpark: { n: 'Stadtpark', g: 3, k: 1500, u: 14, ab: 1000, kat: 'freizeit', cov: 'gruen', r: 11, st: 1, t: 'Mit Teich. Macht teure Lagen möglich.' },
  theater: { n: 'Theater', g: 2, k: 4200, u: 42, ab: 3000, kat: 'freizeit', cov: 'kultur', r: 24, cap: 25000, t: 'Ab etwa 3.500 Einwohnern wird Kultur erwartet.' },
  stadion: { n: 'Stadion', g: 4, k: 18000, u: 90, ab: 8000, kat: 'freizeit', cov: 'kultur', r: 30, cap: 60000, t: 'Prestigebau. Bringt Gäste und Umsatz in die Stadt.' },
};
export const STUFEN = [[0, 'Dorf'], [300, 'Gemeinde'], [1000, 'Kleinstadt'], [3000, 'Mittelstadt'], [8000, 'Kreisstadt'], [20000, 'Großstadt']];
export const ZONEN = { 1: 'Wohngebiet', 2: 'Gewerbegebiet', 3: 'Industriegebiet' };
export const CAP = [null, [0, 9, 38, 110], [0, 7, 26, 80], [0, 14, 34, 70]];
export const STRASSE = { 1: { n: 'Straße', k: 14, u: .22, cap: 420 }, 2: { n: 'Hauptstraße', k: 42, u: .5, cap: 1500 } };
export const GRUPPEN = { fam: 'Familien', jun: 'Jüngere', sen: 'Ältere', unt: 'Unternehmen' };
const ANTEIL = { fam: .36, jun: .24, sen: .28, unt: .12 };
const COV = ['schule', 'schule2', 'arzt', 'polizei', 'feuer', 'gruen', 'bus', 'kultur'];
export const COVN = { schule: 'Grundschule', schule2: 'Gesamtschule', arzt: 'Ärzte', polizei: 'Polizei', feuer: 'Feuerwehr', gruen: 'Grünflächen', bus: 'Busse', kultur: 'Kultur' };
// Ab welcher Größe die Leute etwas erwarten
const BEDARF = { schule: 200, gruen: 300, arzt: 600, feuer: 700, polizei: 1500, schule2: 2200, bus: 3000, kultur: 5000 };
const FELDER = ['terr', 'road', 'zone', 'lvl', 'vari', 'bld'], KOMMA = ['pop'];

function zufall(S) { S.seed = (S.seed + 0x6D2B79F5) | 0; let t = Math.imul(S.seed ^ S.seed >>> 15, 1 | S.seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
export const runde = v => { const a = Math.abs(v), q = a >= 5000 ? 500 : a >= 1000 ? 100 : a >= 200 ? 50 : 10; return Math.round(v / q) * q; };
export const groesse = S => klemm(Math.pow(Math.max(S.einw, 1) / 1500, .75), .35, 9);

export function neu(name = 'Lindenfurt', seed = Math.random() * 1e9 | 0) {
  const S = { v: 1, name, seed, karte: seed, monat: 0, geld: 9000, schulden: 0, grund: 500, gewerbe: 450, einw: 0, bauten: [], news: [], akten: [], erledigt: {}, spaeter: [], mods: [], laune: { fam: 0, jun: 0, sen: 0, unt: 0 }, sitze: 22, versprechen: null, amtszeit: 1, stufe: 0, hinweis: 0, naechsteAkte: 7, notlage: 0, verlauf: [], undo: [] };
  for (const f of FELDER) S[f] = new Int16Array(NN); for (const f of KOMMA) S[f] = new Float32Array(NN);
  const r = () => zufall(S), p1 = r() * 6, p2 = r() * 6, mitte = 13 + r() * 5;
  for (let z = 0; z < N; z++) { const m = mitte + Math.sin(z * .13 + p1) * 4 + Math.sin(z * .29 + p2) * 1.4, b = 1.5 + Math.sin(z * .2 + p2) * .5; for (let x = 0; x < N; x++) if (Math.abs(x - m) < b) S.terr[I(x, z)] = 1; }
  for (let k = 0; k < 20; k++) { const cx = r() * N, cz = r() * N, rad = 2 + r() * 4.5; if (Math.hypot(cx - 28, cz - 24) < 9) continue; for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) if (!S.terr[I(x, z)] && Math.hypot(x - cx, (z - cz) * 1.2) < rad * (.75 + r() * .4)) S.terr[I(x, z)] = 2; }
  for (let x = 0; x < N; x++) { S.road[I(x, 24)] = 2; if (S.terr[I(x, 24)] === 2) S.terr[I(x, 24)] = 0; }
  const rx = 29; for (let z = 22; z < 24; z++) for (let x = rx; x < rx + 2; x++) S.terr[I(x, z)] = 0;
  for (let i = 0; i < NN; i++) S.vari[i] = r() * 1000 | 0;
  setzeBau(S, 'rathaus', rx, 22); rechne(S); melde(S, `${S.name} hat ein neues Stadtoberhaupt`, 1); return S;
}
export function packen(S) { const o = {}; for (const k in S) { if (k[0] === '_' || k === 'undo') continue; o[k] = FELDER.includes(k) ? [...S[k]].join() : k === 'pop' ? [...S[k]].map(v => Math.round(v * 10) / 10).join() : S[k]; } return JSON.stringify(o); }
export function auspacken(t) { const S = JSON.parse(t); for (const f of FELDER) S[f] = Int16Array.from(S[f].split(',')); for (const f of KOMMA) S[f] = Float32Array.from(S[f].split(',')); S.undo = []; rechne(S); return S; }

export function melde(S, t, art = 0) { S.news.unshift({ t, m: S.monat, a: art }); S.news.length = Math.min(S.news.length, 30); S._neu = { t, a: art }; }
export const datum = m => `${MONATE[m % 12]} ${2027 + (m / 12 | 0)}`;
export const stufe = S => STUFEN[S.stufe][1];
export const mehrheit = S => S.sitze > 20;
export const aufschlag = S => S.sitze > 20 ? 1 : S.sitze >= 15 ? 1.12 : 1.25;

// ---------- Bauen ----------
// Die erste Einrichtung jeder Art fördert das Land mit der Hälfte. Einmal je Art, auch wenn sie später abgerissen wird.
export const gefoerdert = (S, t) => (BAU[t].kat === 'dienste' || t === 'theater') && !S.foerder?.[t] && !S.bauten.some(b => b.t === t);
export const kosten = (S, t) => Math.round(BAU[t].k * (gefoerdert(S, t) ? .5 : 1) * aufschlag(S));
export function pruefeBau(S, typ, x, z) {
  const b = BAU[typ]; let wald = 0, ufer = !b.ufer, str = 0;
  for (let j = -1; j <= b.g; j++) for (let i = -1; i <= b.g; i++) {
    const innen = i >= 0 && j >= 0 && i < b.g && j < b.g, X = x + i, Z = z + j; if (!drin(X, Z)) { if (innen) return { ok: 0, w: 'Außerhalb der Stadt' }; continue; } const k = I(X, Z);
    if (innen) { if (S.terr[k] === 1) return { ok: 0, w: 'Hier ist Wasser' }; if (S.road[k]) return { ok: 0, w: 'Hier liegt eine Straße' }; if (S.bld[k]) return { ok: 0, w: 'Hier steht schon etwas' }; if (S.lvl[k]) return { ok: 0, w: 'Hier wohnt oder arbeitet jemand' }; if (S.terr[k] === 2) wald++; }
    else { if (S.terr[k] === 1) ufer = true; if (S.road[k] && (i >= 0 && i < b.g || j >= 0 && j < b.g)) str = 1; }
  }
  const k = kosten(S, typ) + Math.round(wald * 8 * aufschlag(S));
  if (!ufer) return { ok: 0, w: 'Muss direkt am Fluss stehen', k };
  if (S.notlage) return { ok: 0, w: 'Haushaltssperre: erst wieder ins Plus kommen', k };
  if (k > S.geld) return { ok: 0, w: 'Zu wenig Geld in der Kasse', k };
  return { ok: 1, w: str ? '' : 'Achtung: noch kein Straßenanschluss', k };
}
function setzeBau(S, t, x, z) { const g = BAU[t].g; let id = 1; while (S.bauten.some(b => b.id === id)) id++; S.bauten.push({ id, t, x, z }); for (let j = 0; j < g; j++) for (let i = 0; i < g; i++) { const k = I(x + i, z + j); S.bld[k] = id; S.zone[k] = 0; S.lvl[k] = 0; S.pop[k] = 0; if (S.terr[k] === 2) S.terr[k] = 0; } }
function merke(S, ks, kosten) { S.undo.push({ m: S.monat, kosten, foerder: { ...S.foerder }, bauten: S.bauten.map(b => ({ ...b })), f: ks.map(k => [k, ...FELDER.map(f => S[f][k]), S.pop[k]]) }); if (S.undo.length > 12) S.undo.shift(); }
export function undoGeht(S) { const u = S.undo.at(-1); return u && S.monat - u.m <= 2; }
export function zurueck(S) { if (!undoGeht(S)) return; const u = S.undo.pop(); S.geld += u.kosten; S.bauten = u.bauten; S.foerder = u.foerder; for (const [k, ...w] of u.f) { FELDER.forEach((f, i) => S[f][k] = w[i]); S.pop[k] = w.at(-1); } rechne(S); }
export function baue(S, t, x, z) { const p = pruefeBau(S, t, x, z); if (!p.ok) return p; const g = BAU[t].g, ks = []; for (let j = 0; j < g; j++) for (let i = 0; i < g; i++) ks.push(I(x + i, z + j)); merke(S, ks, p.k); S.geld -= p.k; if (BAU[t].kat) (S.foerder ||= {})[t] = 1; setzeBau(S, t, x, z); rechne(S); return p; }
export function weg(ax, az, bx, bz) { const w = [], sx = Math.sign(bx - ax), sz = Math.sign(bz - az); let x = ax, z = az; w.push([x, z]); if (Math.abs(bx - ax) >= Math.abs(bz - az)) { while (x !== bx) w.push([x += sx, z]); while (z !== bz) w.push([x, z += sz]); } else { while (z !== bz) w.push([x, z += sz]); while (x !== bx) w.push([x += sx, z]); } return w; }
export function flaeche(ax, az, bx, bz) { const w = []; for (let z = Math.min(az, bz); z <= Math.max(az, bz); z++) for (let x = Math.min(ax, bx); x <= Math.max(ax, bx); x++) w.push([x, z]); return w; }
// art: s1/s2 Straße, z1/z2/z3 Gebiet, z0 Gebiet aufheben, x Abriss
export function planLinie(S, art, felder) {
  let k = 0, w = '', neu = 0, haus = 0, leute = 0, fern = 0; const gut = [], schlecht = [], typ = +art[1], ids = new Set(), haeuser = i => { if (S.lvl[i]) { haus++; leute += S.pop[i]; k += 25 * S.lvl[i]; } };
  for (const [x, z] of felder) {
    if (!drin(x, z)) continue; const i = I(x, z);
    if (art[0] === 's') { if (S.bld[i] || S.lvl[i]) { schlecht.push(i); w = 'Hier steht etwas im Weg'; continue; } if (S.road[i] === typ) { gut.push(i); continue; } if (S.road[i] === 2 && typ === 1) { gut.push(i); continue; } gut.push(i); neu++; k += STRASSE[typ].k * (S.terr[i] === 1 ? 7 : 1) - (S.road[i] ? 8 : 0) + (S.terr[i] === 2 ? 6 : 0); }
    else if (art[0] === 'z') { if (S.terr[i] === 1 || S.road[i] || S.bld[i] || S.zone[i] === typ) continue; if (typ && S._.an[i] < 0) { fern++; continue; } gut.push(i); neu++; k += (S.terr[i] === 2 ? 8 : 2); haeuser(i); }
    else { if (S.bld[i]) { const b = S.bauten.find(b => b.id === S.bld[i]); if (BAU[b.t].fest) { w = 'Das Rathaus bleibt stehen'; continue; } if (!ids.has(b.id)) { ids.add(b.id); neu++; const g = BAU[b.t].g; for (let c = 0; c < g; c++) for (let a = 0; a < g; a++) gut.push(I(b.x + a, b.z + c)); } } else if (S.road[i] && !(z === 24 && (x === 0 || x === N - 1)) || S.zone[i]) { gut.push(i); neu++; k += S.lvl[i] ? 0 : 2; haeuser(i); } }
  }
  k = Math.round(k * (art[0] === 's' ? aufschlag(S) : 1)); let ok = gut.length > 0 && !schlecht.length;
  if (S.notlage && art[0] === 's') { ok = false; w = 'Haushaltssperre: erst wieder ins Plus kommen'; } else if (k > S.geld && k > 0) { ok = false; w = 'Zu wenig Geld in der Kasse'; }
  if (!neu && !w) w = art === 'x' ? 'Hier gibt es nichts abzureißen' : art[0] === 's' ? 'Hier liegt schon eine Straße' : fern ? 'Zu weit von der Straße' : 'Hier geht kein ' + ZONEN[typ];
  return { ok: ok && neu > 0, k, gut, schlecht, w, neu, haus, leute, bauten: [...ids].map(id => BAU[S.bauten.find(b => b.id === id).t].n) };
}
export function macheLinie(S, art, felder) {
  const p = planLinie(S, art, felder); if (!p.ok) return p; const typ = +art[1]; let ks = p.gut;
  if (art === 'x') { const ids = new Set(ks.map(k => S.bld[k]).filter(Boolean)); if (ids.size) { ks = [...new Set([...ks, ...Array.from({ length: NN }, (_, k) => k).filter(k => ids.has(S.bld[k]))])]; } merke(S, ks, p.k); S.bauten = S.bauten.filter(b => !ids.has(b.id)); for (const k of ks) { S.road[k] = S.zone[k] = S.lvl[k] = S.bld[k] = 0; S.pop[k] = 0; } }
  else { merke(S, ks, p.k); for (const k of ks) { if (S.terr[k] === 2) S.terr[k] = 0; if (typ && art[0] === 's') { S.road[k] = Math.max(S.road[k], typ); S.zone[k] = 0; } else { S.zone[k] = typ; S.lvl[k] = S.pop[k] = 0; } } }
  S.geld -= p.k; rechne(S); return p;
}

// ---------- Auswertung ----------
export function rechne(S) {
  const A = S._ ||= { cov: Object.fromEntries(COV.map(c => [c, new Float32Array(NN)])), poll: new Float32Array(NN), wert: new Float32Array(NN), zuf: new Float32Array(NN), last: new Float32Array(NN), netz: new Uint8Array(NN), an: new Int16Array(NN), stau: 0 };
  // Straßennetz, das mit der Bundesstraße verbunden ist
  A.netz.fill(0); const q = []; for (const x of [0, N - 1]) if (S.road[I(x, 24)]) { q.push(I(x, 24)); A.netz[I(x, 24)] = 1; }
  for (let h = 0; h < q.length; h++) { const k = q[h], x = k % N, z = k / N | 0; for (const [a, b] of D4) if (drin(x + a, z + b)) { const n = I(x + a, z + b); if (S.road[n] && !A.netz[n]) { A.netz[n] = 1; q.push(n); } } }
  A.an.fill(-1); for (let d = 2; d > 0; d--) for (const k of q) { const x = k % N, z = k / N | 0; for (const [a, b] of D4) if (drin(x + a * d, z + b * d)) { const n = I(x + a * d, z + b * d); if (!S.road[n]) A.an[n] = k; } }
  let strom = 0, wasser = 0; const capS = {}, w = {}; for (const c of COV) { A.cov[c].fill(0); capS[c] = 0; }
  A.poll.fill(0); const streu = (cx, cz, r, st, F, steil = 1.45) => { for (let z = Math.max(0, Math.floor(cz - r)); z <= Math.min(N - 1, cz + r); z++) for (let x = Math.max(0, Math.floor(cx - r)); x <= Math.min(N - 1, cx + r); x++) { const d = Math.hypot(x - cx, z - cz); if (d < r) F[I(x, z)] += st * Math.min(1, steil * (1 - d / r)); } };
  for (const b of S.bauten) {
    const B = BAU[b.t], g = B.g; b.an = 0; for (let i = 0; i < g; i++) for (const [x, z] of [[b.x + i, b.z - 1], [b.x + i, b.z + g], [b.x - 1, b.z + i], [b.x + g, b.z + i]]) if (drin(x, z) && A.netz[I(x, z)]) b.an = I(x, z) + 1;
    const cx = b.x + (g - 1) / 2, cz = b.z + (g - 1) / 2; if (B.poll) streu(cx, cz, B.pr, B.poll, A.poll); if (!b.an) continue;
    strom += B.strom || 0; wasser += B.wasser || 0; if (B.cov) { streu(cx, cz, B.r, B.st || 1, A.cov[B.cov], 2); capS[B.cov] += B.cap || 0; }
  }
  let einw = 0, gJ = 0, iJ = 0, leer = [0, 0, 0, 0], haeuser = 0;
  for (let k = 0; k < NN; k++) { const z = S.zone[k]; if (!z) continue; if (!S.lvl[k]) leer[z]++; else haeuser++; if (z === 1) einw += S.pop[k]; else if (z === 2) gJ += S.pop[k]; else { iJ += S.pop[k]; if (S.lvl[k]) streu(k % N, k / N | 0, 3.5 + S.lvl[k], .1 + .045 * S.lvl[k], A.poll); } }
  S.einw = einw; A.gJ = gJ; A.iJ = iJ; A.leer = leer; A.haeuser = haeuser; A.jobs = gJ + iJ + S.bauten.length * 4; A.arb = einw * .48; A.alq = einw > 60 ? klemm(1 - (A.jobs + 25) / A.arb, 0, .6) : 0;
  A.strom = strom; A.stromB = (einw * .0021 + gJ * .004 + iJ * .008) * modF(S, 'strom'); A.wasser = wasser; A.wasserB = einw + (gJ + iJ) * .35;
  A.sF = A.stromB > .02 ? klemm(strom / A.stromB) : 1; A.wF = A.wasserB > 5 ? klemm(wasser / A.wasserB) : 1; A.aus = {};
  for (const c of COV) { const f = c === 'gruen' ? 1 : capS[c] ? Math.min(1, capS[c] / Math.max(1, einw)) : 0, F = A.cov[c]; A.aus[c] = capS[c] ? einw / capS[c] : 0; for (let k = 0; k < NN; k++) F[k] = Math.min(1, F[k]) * f; }
  const mw = {}; for (const c of COV) mw[c] = 0; let mp = 0, ml = 0, mz = 0, ges = 0;
  for (let k = 0; k < NN; k++) {
    const x = k % N, z = k / N | 0, C = A.cov; let ufer = 0, laerm = 0;
    for (const [a, b] of D4) for (let d = 1; d <= 2; d++) if (drin(x + a * d, z + b * d)) { const n = I(x + a * d, z + b * d); if (S.terr[n] === 1) ufer = 1; if (d === 1 && S.road[n]) laerm = Math.max(laerm, klemm(A.last[n] / 1100)); }
    A.poll[k] = klemm(A.poll[k] + laerm * .14 - C.gruen[k] * .1); const p = A.poll[k];
    A.wert[k] = klemm(.3 + C.gruen[k] * .24 + ufer * .1 + C.schule[k] * .08 + C.arzt[k] * .06 + C.polizei[k] * .06 + C.schule2[k] * .07 + C.kultur[k] * .1 + C.bus[k] * .05 + klemm(einw / 25000) * .12 - p * .55 - laerm * .08);
    if (S.zone[k] === 1 || !S.zone[k]) {
      let s = 64; for (const c in BEDARF) { const nah = klemm((einw - BEDARF[c] * .7) / (BEDARF[c] * .9)); s += nah * (C[c][k] * (c === 'gruen' ? 12 : 9.5) - 5); }
      s -= p * 34 + laerm * 7 + A.stau * 20 + A.alq * 55 + (1 - A.sF) * 40 + (1 - A.wF) * 40 + (S.grund - 500) * .045; A.zuf[k] = klemm(s + modS(S, 'laune'), 0, 100);
    } else A.zuf[k] = klemm(68 - A.stau * 28 - (1 - A.sF) * 50 - (S.gewerbe - 450) * .06 + (C.polizei[k] + C.feuer[k]) * 6 + (S.zone[k] === 2 ? A.wert[k] * 14 - 6 : 0), 0, 100);
    if (S.zone[k] === 1 && S.pop[k] > 0) { const n = S.pop[k]; ges += n; for (const c of COV) mw[c] += C[c][k] * n; mp += p * n; ml += laerm * n; mz += A.zuf[k] * n; }
  }
  for (const c of COV) mw[c] = ges ? mw[c] / ges : 0; A.mit = mw; A.luft = ges ? mp / ges : 0; A.laerm = ges ? ml / ges : 0; A.zufM = ges ? mz / ges : 60;
  // Was jede Gruppe freut oder stört, in Punkten. Der Rathaus-Reiter „Stimmung“ zeigt genau diese Liste.
  const nah = c => klemm((einw - BEDARF[c] * .7) / (BEDARF[c] * .9)), st = (S.grund - 500) * .05, D = (o, ...x) => [...Object.entries(o).map(([c, g]) => [COVN[c], nah(c) * (mw[c] - .42) * g, c]), ...x];
  A.warum = {
    fam: D({ schule: 26, schule2: 20, gruen: 16, arzt: 8, polizei: 8 }, ['Abgase', -A.luft * 28], ['Grundsteuer', -st], ['Arbeitslosigkeit', -A.alq * 40], ['Stau', -A.stau * 8]),
    jun: D({ kultur: 24, bus: 20, gruen: 12, schule2: 8 }, ['Arbeitslosigkeit', -A.alq * 75], ['Stau', -A.stau * 12], ['Grundsteuer', -st * 1.1], ['Abgase', -A.luft * 14]),
    sen: D({ arzt: 28, polizei: 18, feuer: 10, gruen: 10, bus: 8 }, ['Abgase', -A.luft * 26], ['Lärm', -A.laerm * 22], ['Grundsteuer', -st * .8]),
    unt: D({ feuer: 8, polizei: 8, bus: 6 }, ['Stau', -A.stau * 42], ['Gewerbesteuer', -(S.gewerbe - 450) * .09], ['Zu wenig Arbeitskräfte', A.jobs > A.arb * 1.25 && einw > 300 ? -8 : 0]),
  };
  const kl = klemm(einw / 250); A.gr = {}; A.zust = 0;
  for (const g in A.warum) { A.warum[g].push(['Stromausfälle', -(1 - A.sF) * 45 * kl], ['Wassermangel', -(1 - A.wF) * 45 * kl], ['Deine Entscheidungen', S.laune[g] + modS(S, 'laune')], ['Haushaltssperre', S.notlage ? -6 : 0]); A.gr[g] = klemm((g === 'unt' ? 64 : 58) + A.warum[g].reduce((a, w) => a + w[1], 0), 2, 98); A.zust += A.gr[g] * ANTEIL[g]; }
  // Nachfrage -1..1
  const wG = einw * .17 + 18, wI = einw * .31 + 34 + einw * .04;
  A.nR = klemm(.38 + 1.1 * (A.jobs + 30 - A.arb) / (A.arb + 90) * .5 + (A.zufM - 55) / 70 - (S.grund - 500) / 900 - A.alq * 1.6 + modS(S, 'nR'), -1, 1);
  A.nG = klemm((wG * (1 + modS(S, 'nG')) - gJ) / wG * 1.6 - (S.gewerbe - 450) / 700 - A.stau * .4, -1, 1); A.nI = klemm((wI * (1 + modS(S, 'nI')) - iJ) / wI * 1.6 - (S.gewerbe - 450) / 550 - A.stau * .3, -1, 1);
  // Haushalt im Monat
  let ub = 0, us = 0; for (const b of S.bauten) ub += BAU[b.t].u; for (let k = 0; k < NN; k++) if (S.road[k]) us += STRASSE[S.road[k]].u;
  const H = A.haus = { grund: einw * .15 * S.grund / 500, gewerbe: (gJ * .155 + iJ * .18) * S.gewerbe / 450, land: 48 + Math.min(einw * .025, 160), bauten: -ub * modF(S, 'unterhalt'), strassen: -us, verwaltung: -(18 + einw * .034 + Math.pow(einw, 1.25) * .0016), zinsen: -S.schulden * .0036, tilgung: -S.schulden * .008, sonst: modS(S, 'geld') };
  A.saldo = Object.values(H).reduce((a, b) => a + b, 0); S._r = (S._r | 0) + 1;
}
const modS = (S, a) => S.mods.reduce((s, m) => m.a === a ? s + m.w : s, 0), modF = (S, a) => 1 + modS(S, a);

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

// ---------- Monatswechsel ----------
export function monat(S) {
  const A = S._, r = () => zufall(S); S.monat++; S._ereignis = null;
  for (const m of S.mods) m.d--; S.mods = S.mods.filter(m => m.d > 0); for (const g in S.laune) S.laune[g] *= .972;
  // Wachstum
  const nach = [0, A.nR, A.nG, A.nI], frei = [0, 0, 0, 0]; for (let z = 1; z < 4; z++) frei[z] = nach[z] > 0 ? Math.ceil((2.5 + A.haeuser * .035) * nach[z] * 1.4) : 0;
  const start = r() * NN | 0; for (let q = 0; q < NN; q++) {
    const k = (start + q * 1009) % NN, z = S.zone[k]; if (!z) continue; const n = nach[z];
    if (A.an[k] < 0) { S.pop[k] *= .8; continue; }
    if (!S.lvl[k]) { if (frei[z] > 0 && n > .04 && r() < .55 && A.zuf[k] > 20) { S.lvl[k] = 1; S.pop[k] = CAP[z][1] * .4; frei[z]--; } continue; }
    const w = A.wert[k], l = S.lvl[k], ziel = z === 3 ? S.einw > 5000 && A.cov.feuer[k] > .2 && w > .1 ? 3 : S.einw > 900 ? 2 : 1 : w > .6 && S.einw > 3500 ? 3 : w > .42 && S.einw > 350 ? 2 : 1;
    if (ziel > l && frei[z] > 0 && n > .1 && S.pop[k] > CAP[z][l] * .85 && r() < .16) { S.lvl[k]++; frei[z] -= 1; }
    const zf = A.zuf[k], voll = klemm((z === 1 ? zf / 48 : zf / 45) * (n < 0 ? 1 + n * .55 : 1), .05), ab = CAP[z][S.lvl[k]] * voll; S.pop[k] += (ab - S.pop[k]) * (ab > S.pop[k] ? .28 : .1);
    // Brand
    if (r() < .00022 * modF(S, 'brand') * (S.einw > 400 ? 1 : 0)) { if (r() < A.cov.feuer[k] * 1.3) { if (r() < .4) melde(S, 'Wohnungsbrand schnell gelöscht, niemand verletzt'); } else { S.lvl[k] = 0; S.pop[k] = 0; S.laune.sen -= 2; S.laune.fam -= 1.5; melde(S, 'Haus brennt nieder, Feuerwehr kam zu spät', -1); S._brand = k; } }
  }
  verkehr(S); rechne(S); S.geld += A.saldo;
  if (S.schulden > 0) S.schulden = Math.max(0, S.schulden - S.schulden * .008);
  // Haushaltssperre statt Game Over
  if (S.geld < 0) { if (!S.notlage) { S.notlage = 1; S._ereignis = { a: 'sperre' }; melde(S, 'Kasse leer: Land verhängt Haushaltssperre', -1); } else S.notlage++; if (A.saldo < 0) S.geld -= A.saldo * .6; if (S.notlage > 14) { S.geld = 1500; S.notlage = 0; S.grund = Math.max(S.grund, 620); S.gewerbe = Math.max(S.gewerbe, 540); S.mods.push({ a: 'laune', w: -5, d: 24 }); S._ereignis = { a: 'pakt' }; melde(S, 'Land rettet Haushalt und diktiert höhere Steuern', -1); } }
  else if (S.notlage) { S.notlage = 0; S._ereignis = { a: 'frei' }; melde(S, 'Haushaltssperre aufgehoben', 1); }
  // Größe der Stadt
  const n = STUFEN[S.stufe + 1]; if (n && S.einw >= n[0]) { S.stufe++; const b = [0, 700, 1800, 4500, 9000, 20000][S.stufe]; S.geld += b; S._ereignis = { a: 'stufe', b }; melde(S, `${S.name} ist jetzt ${n[1]}`, 1); }
  // Akten
  for (const a of [...S.akten]) if (S.monat >= a.bis) { entscheide(S, a.id, FAELLE[a.id].aus ?? FAELLE[a.id].o.length - 1, true); }
  for (const p of [...S.spaeter]) if (S.monat >= p.m) { S.spaeter.splice(S.spaeter.indexOf(p), 1); leg(S, p.id); }
  if (S.monat >= S.naechsteAkte && S.akten.length < 3 && S.einw > 60) { const W = Object.keys(FAELLE).filter(id => { const f = FAELLE[id]; return !f.folge && !S.akten.some(a => a.id === id) && (S.erledigt[id] === undefined || S.monat - S.erledigt[id] > (f.pause || 70)) && (!f.wenn || f.wenn(S, A)); }); if (W.length) { const neue = W.filter(i => S.erledigt[i] === undefined), P = neue.length ? neue : W; leg(S, P[r() * P.length | 0]); } S.naechsteAkte = S.monat + 4 + (r() * 3 | 0); }
  // Presse
  if (S.monat % 5 === 3 && S.einw > 100) { const t = presse(S, A, r); if (t) melde(S, t[0], t[1]); }
  if (S.monat % 3 === 0) { S.verlauf.push([S.monat, Math.round(S.einw), Math.round(S.geld), Math.round(A.zust)]); if (S.verlauf.length > 160) S.verlauf.shift(); }
  if (S.monat % 60 === 0) wahl(S); else if (S.monat % 60 === 54) melde(S, `Noch ein halbes Jahr bis zur Kommunalwahl, Umfrage: ${Math.round(A.zust)} %`, 0);
}
function leg(S, id) { S.akten.push({ id, m: S.monat, bis: S.monat + 6 }); S._akte = id; }
export function faktor(S, e) { return e.geld ? runde(e.geld * (e.fix ? 1 : groesse(S))) : 0; }
export function kannWahl(S, o) { const g = faktor(S, o.e); return g >= 0 || S.geld + g >= 0; }
export function entscheide(S, id, i, auto) {
  const f = FAELLE[id], o = f.o[i], e = o.e; S.akten = S.akten.filter(a => a.id !== id); S.erledigt[id] = S.monat; S.geld += faktor(S, e);
  for (const g in S.laune) if (e[g]) S.laune[g] = klemm(S.laune[g] + e[g], -25, 25); if (auto) for (const g in S.laune) S.laune[g] -= 2;
  for (const m of e.mod || []) S.mods.push({ a: m[0], w: m[0] === 'geld' ? runde(m[1] * groesse(S)) : m[1], d: m[2], t: f.t }); if (e.dann) { const [id2, m, p = 1] = e.dann; if (zufall(S) < p) S.spaeter.push({ id: id2, m: S.monat + m }); }
  melde(S, auto ? `Rathaus lässt Frist verstreichen: ${f.t}` : o.n, auto ? -1 : 0); rechne(S);
}
function presse(S, A, r) {
  const M = []; if (A.sF < 1) M.push(['Stromausfälle: Versorger am Limit', -1]); if (A.wF < 1) M.push(['Wasserdruck sinkt, Haushalte klagen', -1]); if (A.stau > .25) M.push(['Pendler verlieren täglich eine halbe Stunde im Stau', -1], ['Berufsverkehr: Handwerker kommen zu spät zum Kunden', -1]); if (A.alq > .1) M.push([`Arbeitslosigkeit bei ${Math.round(A.alq * 100)} %`, -1]); if (A.luft > .3) M.push(['Anwohner klagen über Abgase im Wohngebiet', -1]);
  if (S.einw > 400 && A.mit.schule < .4) M.push(['Eltern fahren Kinder in den Nachbarort zur Schule', -1]); if (S.einw > 900 && A.mit.arzt < .4) M.push(['Kein Termin frei: Hausärzte fehlen', -1]); if (S.einw > 2500 && A.mit.polizei < .4) M.push(['Einbruchserie beunruhigt Wohnviertel', -1]); if (S.einw > 600 && A.mit.gruen < .3) M.push(['Kaum Grün, viel Beton: Kritik an der Stadtplanung', -1]);
  if (!M.length || r() < .25) { if (A.zust > 62) M.push(['Umfrage: Bürger zufrieden mit dem Rathaus', 1], ['Nachbarstädte schauen neidisch herüber', 1]); if (A.nR > .6) M.push(['Wohnungen knapp, Mieten ziehen an', 0]); if (S.geld > 15000 && A.saldo > 100) M.push(['Stadtkasse gut gefüllt: Opposition fordert Investitionen', 0]); M.push(['Wochenmarkt meldet Besucherrekord', 1], ['Schützenverein feiert Jubiläum', 0], ['Freibadsaison beginnt später als geplant', 0]); }
  return M[r() * M.length | 0];
}
// ---------- Wahl und Versprechen ----------
export const VERSPRECHEN = {
  schule: { t: 'Schulplatz für alle', d: 'Schulversorgung im Schnitt über 70 %', wenn: (S, A) => A.mit.schule < .7, ok: (S, A) => A.mit.schule >= .7, w: (S, A) => Math.round(A.mit.schule * 100) + ' %' },
  gruen: { t: 'Grünere Stadt', d: 'Grünflächenversorgung über 60 %', wenn: (S, A) => A.mit.gruen < .6, ok: (S, A) => A.mit.gruen >= .6, w: (S, A) => Math.round(A.mit.gruen * 100) + ' %' },
  schulden: { t: 'Schuldenfrei', d: 'Kein Kredit mehr am Ende der Amtszeit', wenn: S => S.schulden > 500, ok: S => S.schulden < 50, w: S => Math.round(S.schulden / 100) / 10 + ' Mio. €' },
  steuer: { t: 'Keine höhere Grundsteuer', d: 'Hebesatz höchstens 500 %', wenn: S => S.grund <= 540, ok: S => S.grund <= 500, w: S => S.grund + ' %' },
  arbeit: { t: 'Arbeit in der Stadt', d: 'Arbeitslosigkeit unter 4 %', wenn: () => true, ok: (S, A) => A.alq < .04, w: (S, A) => Math.round(A.alq * 100) + ' %' },
  stau: { t: 'Freie Fahrt', d: 'Staubelastung unter 10 %', wenn: S => S.einw > 1200, ok: (S, A) => A.stau < .1, w: (S, A) => Math.round(A.stau * 100) + ' %' },
  wachstum: { t: 'Die Stadt wächst', d: '', wenn: () => true, ok: (S, A, z) => S.einw >= z, w: S => Math.round(S.einw).toLocaleString('de-DE'), ziel: S => Math.ceil(Math.max(500, S.einw * 1.6) / 100) * 100 },
  arzt: { t: 'Arzt um die Ecke', d: 'Ärzteversorgung über 65 %', wenn: (S, A) => S.einw > 500 && A.mit.arzt < .65, ok: (S, A) => A.mit.arzt >= .65, w: (S, A) => Math.round(A.mit.arzt * 100) + ' %' },
};
export function angebote(S) { const L = Object.keys(VERSPRECHEN).filter(k => VERSPRECHEN[k].wenn(S, S._)), q = []; while (q.length < 3 && L.length) q.push(L.splice(zufall(S) * L.length | 0, 1)[0]); return q.map(id => ({ id, z: VERSPRECHEN[id].ziel?.(S) || 0 })); }
export const vText = v => v.id === 'wachstum' ? `Mindestens ${v.z.toLocaleString('de-DE')} Einwohner` : VERSPRECHEN[v.id].d;
export const vStand = (S, v) => ({ ok: VERSPRECHEN[v.id].ok(S, S._, v.z), w: VERSPRECHEN[v.id].w(S, S._) });
export function versprich(S, v) { S.versprechen = v; const g = { schule: 'fam', gruen: 'fam', schulden: 'unt', steuer: 'sen', arbeit: 'jun', stau: 'unt', wachstum: 'jun', arzt: 'sen' }[v.id]; S.laune[g] += 5; rechne(S); }
function wahl(S) {
  const A = S._; let p = A.zust, vh = null; if (S.versprechen) { const st = vStand(S, S.versprechen); vh = { ...S.versprechen, ok: st.ok }; p += st.ok ? 6 : -8; }
  p = klemm(p + (zufall(S) - .5) * 5, 8, 88); const alt = S.sitze; S.sitze = Math.round(p / 100 * 40); S.amtszeit++; S.versprechen = null; S._ereignis = { a: 'wahl', p, alt, vh }; melde(S, p >= 50 ? `Wahl gewonnen: ${Math.round(p)} % für das Rathaus` : `Nur ${Math.round(p)} %: Mehrheit im Rat verloren`, p >= 50 ? 1 : -1); rechne(S);
}
export function kredit(S, v) { const max = 6000 + S.einw * 2.2; if (v > 0 && S.schulden + v > max) return false; if (v < 0) { v = -Math.min(-v, S.schulden, Math.max(0, S.geld)); } S.schulden += v; S.geld += v; rechne(S); return true; }

// ---------- Nächster sinnvoller Schritt ----------
export function rat(S) {
  const A = S._, hat = t => S.bauten.some(b => b.t === t), z = n => A.leer[n], anz = n => { let c = 0; for (let k = 0; k < NN; k++) if (S.zone[k] === n) c++; return c; }, str = S.road.reduce((a, b) => a + (b === 1), 0);
  if (S.notlage) return ['Kasse im Minus: Steuern anheben oder Kredit nehmen', 'rathaus']; const e = S.einw;
  if (str < 6) return ['Zieh ein paar Straßen von der Hauptstraße weg', 's1']; if (anz(1) < 8) return ['Weise an den Straßen ein Wohngebiet aus', 'z1'];
  if (!A.strom) return ['Die Häuser brauchen Strom: Windrad oder Gaskraftwerk', 'versorgung']; if (!A.wasser) return ['Bau ein Wasserwerk an den Fluss', 'wasser']; if (anz(3) < 4) return ['Die Leute brauchen Arbeit: Industrie, am besten abseits', 'z3']; if (anz(2) < 3) return ['Läden fehlen: Weise Gewerbe aus', 'z2'];
  if (A.sF < 1) return ['Strom reicht nicht, bau Kraftwerke dazu', 'versorgung']; if (A.wF < 1) return ['Wasser reicht nicht, bau ein weiteres Wasserwerk', 'wasser'];
  for (const b of S.bauten) if (!b.an) return [`${BAU[b.t].n}: Straßenanschluss fehlt`, 's1'];
  if (e > 180 && !hat('grund')) return ['Familien wollen eine Grundschule', 'grund']; if (A.stau > .22) return ['Stau: Hauptstraße ausbauen oder zweite Strecke schaffen', 's2'];
  const O = [['schule', 200, 'grund', 'Schulplätze fehlen'], ['gruen', 300, 'park', 'Es fehlt Grün in den Wohngebieten'], ['arzt', 600, 'arzt', 'Ärzte fehlen'], ['feuer', 700, 'feuer', 'Teile der Stadt ohne Feuerwache'], ['polizei', 1500, 'polizei', 'Polizeiwache fehlt in der Nähe'], ['schule2', 2200, 'gesamt', 'Ältere Schüler brauchen eine Gesamtschule'], ['bus', 3000, 'bus', 'Ein Busnetz würde die Straßen entlasten'], ['kultur', 5000, 'theater', 'Die Stadt wünscht sich ein Theater']];
  for (const [c, ab, t, x] of O) if (e > ab && A.mit[c] < .35) return [x, t];
  if (A.nR > .15 && z(1) < 4) return ['Wohnraum ist knapp, weise neue Wohngebiete aus', 'z1']; if (A.nI > .2 && z(3) < 3) return ['Industrie sucht Flächen', 'z3']; if (A.nG > .2 && z(2) < 3) return ['Handel sucht Flächen', 'z2'];
  if (A.nR > .15 && z(1) > 8) { let c = 0; for (let k = 0; k < NN; k++) if (S.zone[k] === 1 && !S.lvl[k] && (A.an[k] < 0 || A.zuf[k] < 22)) c++; if (c > 5) return ['Bauland bleibt leer: Tipp es an und sieh nach, was fehlt', '']; }
  if (A.saldo < 0) return ['Du gibst mehr aus, als reinkommt', 'rathaus']; return null;
}

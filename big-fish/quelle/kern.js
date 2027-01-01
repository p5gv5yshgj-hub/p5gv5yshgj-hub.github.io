// Big Fish – Spielkern ohne Oberfläche (läuft auch in Node für die Balance-Simulation)
const rnd = () => Math.random(), ri = (a, b) => a + Math.floor(rnd() * (b - a + 1)), pick = a => a[Math.floor(rnd() * a.length)];
const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const gauss = () => Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(6.283185 * rnd());

// ---------- Werte ----------
const GRUPPEN = { s: { n: 'Scoring', d: 'Ohne Punkte kommst du gar nicht erst zum Doppel.' }, d: { n: 'Doppel', d: 'Ohne Doppel bringt dir das beste Scoring nichts.' }, n: { n: 'Nerven', d: 'Entscheidet, was von deinem Können unter Druck übrig bleibt.' } };
const WERTE = [
  { id: 't20', g: 's', n: 'Triple 20', d: 'Wie eng deine Pfeile um die Triple 20 landen' },
  { id: 'grp', g: 's', n: 'Gruppierung', d: 'Weniger Ausreißer in die 1 und die 5' },
  { id: 'swi', g: 's', n: 'Ausweichen', d: 'Treffsicher auf 19, 18 und 17, wenn die 20 zu ist' },
  { id: 'rhy', g: 's', n: 'Rhythmus', d: 'Nach einem Treffer sitzt der nächste Pfeil besser' },
  { id: 'top', g: 'd', n: 'Lieblingsdoppel', d: 'Doppel 20, 16, 12 und 8' },
  { id: 'aus', g: 'd', n: 'Krumme Doppel', d: 'Alle übrigen Doppel und das Bullseye' },
  { id: 'weg', g: 'd', n: 'Stellen', d: 'Du lässt dir gute Reste und triffst die Einzelfelder' },
  { id: 'fin', g: 'd', n: 'Hohe Finishes', d: 'Triple auf dem Weg zum Checkout' },
  { id: 'dru', g: 'n', n: 'Eiskalt', d: 'Ruhige Hand, wenn das Leg auf der Kippe steht' },
  { id: 'pub', g: 'n', n: 'Publikum', d: 'Große Hallen machen dir weniger aus' },
  { id: 'com', g: 'n', n: 'Comeback', d: 'Du bleibst stark, wenn du hinten liegst' },
  { id: 'kon', g: 'n', n: 'Ausdauer', d: 'Lange Matches kosten weniger Energie' }];
const MAXW = 99;
// Meilensteine: Bei 25, 50, 75 und 99 steigt die Fähigkeit eines Werts um eine Stufe. Gilt genauso für Gegner.
const MARKEN_W = [25, 50, 75, 99], fStufe = v => MARKEN_W.filter(m => v >= m).length, FF = [1, .96, .925, .89, .84];
const FAEHIG = {
  t20: ['Nachlegen', 'Nach 140 oder mehr wird die nächste Aufnahme genauer'], grp: ['Korrektur', 'Gehen zwei Pfeile am Triple vorbei, sitzt der dritte besser'], swi: ['Plan B', 'Nach weniger als 60 Punkten wird die nächste Aufnahme genauer'], rhy: ['Schwung', 'Nach einem Leg-Gewinn startest du genauer ins nächste'],
  top: ['Letzter Pfeil', 'Der dritte Pfeil auf ein Lieblingsdoppel sitzt besser'], aus: ['Wiedergutmachung', 'Nach dem Überwerfen triffst du Doppel besser'], weg: ['Maßarbeit', 'Hast du 40, 32 oder 16 gestellt, triffst du das Doppel besser'], fin: ['Big Fish', 'Bei Finishes ab 100 triffst du die Triples besser'],
  dru: ['Matchwinner', 'Bei Matchdarts wird deine Hand ruhiger'], pub: ['Rampensau', 'Nach deiner 180 wackelt der Gegner'], com: ['Jetzt erst recht', 'Ab zwei Legs Rückstand wirfst du genauer'], kon: ['Zweite Luft', 'Einmal pro Match bekommst du Energie zurück, wenn sie unter 40 fällt'] };
const fsVon = k => Object.fromEntries(WERTE.map(w => [w.id, fStufe(k[w.id])]));
const kosten = l => Math.round(3 + l * .2 + Math.pow(l / 20.5, 3));

const RABATT = .8; // Talente kosten 20 % weniger
const talent = (G, id) => !!G.tal?.includes(id);
const preis = (G, id, l = G.k[id]) => Math.max(1, Math.round(kosten(l) * (talent(G, id) ? RABATT : 1)));
function spielstil(tal) { // ergibt sich aus den Talenten
  const z = { s: 0, d: 0, n: 0 }; for (const t of tal || []) z[WERTE.find(w => w.id === t).g]++; const o = Object.keys(z).sort((a, b) => z[b] - z[a]);
  if (z[o[0]] - z[o[1]] < 2 && !(z[o[0]] >= 3 && z[o[1]] < 3)) return 'Allrounder'; return { s: 'Scoring-Maschine', d: 'Doppel-Killer', n: 'Eisblock' }[o[0]];
}
// ---------- Dartscheibe ----------
const RING = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
const WINKEL = {}; RING.forEach((v, i) => WINKEL[v] = i * Math.PI / 10);
function ziel(z) { // 'T20','D16','S5','BULL','SB'
  if (z === 'BULL' || z === 'SB') return [0, 0];
  const v = +z.slice(1), r = z[0] === 'T' ? 103 : z[0] === 'D' ? 166 : 132;
  return [Math.sin(WINKEL[v]) * r, -Math.cos(WINKEL[v]) * r];
}
function feld(x, y) {
  const r = Math.hypot(x, y);
  if (r <= 6.35) return { t: 'BULL', p: 50, d: true };
  if (r <= 15.9) return { t: '25', p: 25 };
  if (r > 170) return { t: '0', p: 0 };
  const w = (Math.atan2(x, -y) + 6.283185 + Math.PI / 20) % 6.283185, v = RING[Math.floor(w / (Math.PI / 10)) % 20];
  if (r >= 162) return { t: 'D' + v, p: v * 2, d: true };
  if (r >= 99 && r <= 107) return { t: 'T' + v, p: v * 3, tr: true };
  return { t: '' + v, p: v };
}
// ---------- Checkout-Wege ----------
const DPREF = { 20: 0, 16: 0, 8: .4, 12: .5, 10: .6, 18: .8, 4: .9, 14: 1.2, 6: 1, 2: 1.5, 1: 2.2 };
const dk = v => DPREF[v] ?? 1.8;
function wegBau(m) {
  const W = [null, {}, {}, {}], setz = (r, z, k) => { if (!W[1][r] || k < W[1][r].k) W[1][r] = { z, k }; };
  for (let r = 2; r <= 40; r += 2) setz(r, 'D' + r / 2, dk(r / 2)); setz(50, 'BULL', 4);
  if (m !== 'd') for (let v = 1; v <= 20; v++) setz(3 * v, 'T' + v, 2.3 + (20 - v) * .04);
  if (m === 's') { for (let v = 1; v <= 20; v++) setz(v, 'S' + v, -1); setz(25, 'SB', .5); }
  for (let n = 2; n <= 3; n++) for (let r = 1; r <= 180; r++) {
    let b = W[n - 1][r] || null;
    for (let v = 1; v <= 20; v++) for (const [z, p, k] of [['S' + v, v, 1.2 - v * .001], ['T' + v, 3 * v, 2.9 + (20 - v) * .06]]) { const w = W[n - 1][r - p]; if (w && (!b || w.k + k < b.k)) b = { z, k: w.k + k }; }
    for (const [z, p, k] of [['BULL', 50, 5], ['SB', 25, 2.6]]) { const w = W[n - 1][r - p]; if (w && (!b || w.k + k < b.k)) b = { z, k: w.k + k }; }
    if (b) W[n][r] = b;
  }
  return W;
}
const WEGE = { d: wegBau('d'), m: wegBau('m'), s: wegBau('s') }, WEG = WEGE.d;
const zPunkte = z => z === 'BULL' ? 50 : z === 'SB' ? 25 : +z.slice(1) * (z[0] === 'T' ? 3 : z[0] === 'D' ? 2 : 1);
const checkbar = (r, m = 'd') => r <= 180 && !!WEGE[m][3][r];
const gueltig = (w, m) => m === 's' || w.d || (m === 'm' && w.tr); // darf dieser Pfeil das Leg beenden?
function weg(r, n, m = 'd') { const a = []; while (n > 0 && r > 0 && WEGE[m][n]?.[r]) { const z = WEGE[m][n][r].z; a.push(z === 'SB' ? '25' : z === 'BULL' ? 'Bull' : z.replace(/^S/, '')); r -= zPunkte(z); n--; } return r === 0 ? a : null; }

// ---------- Wurf ----------
const streu = (l, dopp) => dopp ? 30 * Math.pow(6.9 / 30, cl(l, 0, 112) / 99) : 24 * Math.pow(7.5 / 24, cl(l, 0, 112) / 99);
// Spieler im Match: k = 12 Werte, form = Faktor auf das Können
const GUTE_RESTE = [40, 32, 36, 24, 16, 20, 8];
function stellen(r, n) { // sicher auf ein gutes Doppel: nur Einzelfelder, sobald das reicht
  if (GUTE_RESTE.includes(r) || (r <= 40 && r % 2 === 0 && n === 1)) return null;
  for (let m = 1; m <= n; m++) for (const q of GUTE_RESTE) {
    const d = r - q; if (d <= 0) continue;
    if (m === 1 && d <= 20) return 'S' + d; if (m === 1 && d === 25) return 'SB';
    if (m === 2 && d <= 40) return 'S' + Math.min(20, d - 1); if (m === 3 && d <= 60) return 'S' + Math.min(20, d - 2);
  }
  return r > 100 ? 'T20' : 'S20';
}
function zielen(P, r, n, erste, plan, m = 'd') {
  const WEG = WEGE[m]; if (m === 's' && r <= 20) return { z: 'S' + r, art: 'ein' };
  if (plan === 'stellen') { const z = stellen(r, n); if (z) return { z, art: z[0] === 'T' ? 't20' : 'ein' }; }
  const w = P.k, schlau = plan === 'angriff' || rnd() < .45 + w.weg * .0056;
  const W = plan === 'angriff' && n === 3 && WEG[2][r] ? WEG[2][r] : WEG[n][r]; // Angriff: lieber zwei Pfeile, damit der dritte ein zweites Doppel ist
  if (W && schlau) { const z = W.z; return { z, art: z[0] === 'D' || z === 'BULL' ? 'dopp' : z[0] === 'T' ? 'fin' : 'ein' }; }
  if (r > 62) {
    if (r > 170 || !schlau) { if (n < 3 && !erste && rnd() < .3) return { z: rnd() < .7 ? 'T19' : 'T18', art: 'swi' }; return { z: 'T20', art: 't20' }; }
    for (const v of [20, 19, 18, 17]) { const q = r - 3 * v; if (q >= 2 && q !== 3 && (q <= 40 || checkbar(q, m))) return { z: 'T' + v, art: v === 20 ? 't20' : 'swi' }; }
    return { z: 'T20', art: 't20' };
  }
  if (r > 40) { if (schlau) for (const q of [40, 32, 24, 16, 36, 20]) if (r - q > 0 && r - q <= 20) return { z: 'S' + (r - q), art: 'ein' }; return { z: 'S' + ri(1, 20), art: 'ein' }; }
  if (r % 2) { if (schlau) for (const q of [32, 16, 8, 24, 20, 4, 2]) if (r - q > 0 && r - q <= 20) return { z: 'S' + (r - q), art: 'ein' }; return { z: 'S1', art: 'ein' }; }
  return { z: 'D' + r / 2, art: 'dopp' };
}
function wurf(P, zl, c) {
  const w = P.k; let l;
  if (zl.art === 't20') l = w.t20; else if (zl.art === 'swi') l = w.swi * .7 + w.t20 * .3;
  else if (zl.art === 'fin') l = w.fin * .75 + w.t20 * .25; else if (zl.art === 'ein') l = w.weg * .7 + w.t20 * .3;
  else { const v = +zl.z.slice(1); l = [20, 16, 12, 8].includes(v) ? w.top : w.aus; }
  l = l * P.form;
  let s = streu(l, zl.art === 'dopp');
  if (c.treffer && zl.art !== 'dopp') s *= .97 - w.rhy * .0011;
  if (rnd() < .22 - w.grp * .002) s *= 1.7;
  if (c.druck) s *= 1 + .3 * (1 - cl(w.dru, 0, 105) / 105);
  if (c.hinten) s *= 1 + .16 * (1 - cl(w.com, 0, 105) / 105);
  s *= 1 + c.halle * (1 - cl(w.pub, 0, 105) / 105);
  if (P.ruhig && zl.art === 'dopp') s *= .85; // sauber gestellt: etwas ruhigere Hand am nächsten Doppel
  s *= P.wirk ? P.wirk.f : 1; if (c.f) s *= c.f;
  const [zx, zy] = ziel(zl.z), x = zx + gauss() * s, y = zy + gauss() * s;
  return { x, y, ...feld(x, y) };
}
// ---------- Match ----------
class Match {
  constructor(a, b, o) { // o: {legs, sets, stufe}
    this.P = [a, b]; this.o = { legs: 3, sets: 0, stufe: 1, start: 501, ...o };
    this.legs = [0, 0]; this.sets = [0, 0]; this.gl = [0, 0]; this.st = [0, 1].map(() => ({ p: 0, d: 0, m180: 0, m140: 0, m100: 0, dv: 0, dt: 0, hi: 0, best: 0 }));
    this.anw = ri(0, 1); this.dran = this.anw; this.rest = [this.o.start, this.o.start]; this.offen = [!this.o.ein, !this.o.ein]; this.ld = [0, 0]; this.aus = false; this.neu();
  }
  neu() { for (const i of [0, 1]) this.form(i); }
  form(i) {
    const P = this.P[i]; let f = P.basis ?? 1;
    if (P.mensch) { f *= P.energie >= 30 ? 1 : .8 + P.energie / 150; }
    P.form = f;
  }
  lage(i) { const j = 1 - i, z = this.zumLeg() - 1; return { hinten: this.o.sets ? this.sets[i] < this.sets[j] || (this.sets[i] === this.sets[j] && this.legs[i] < this.legs[j]) : this.legs[i] < this.legs[j], satz: !this.o.sets, z, matchleg: this.fertig(this.legs[i] + 1, this.legs[j]) && (!this.o.sets || this.sets[i] === this.o.sets - 1), gegnerleg: this.fertig(this.legs[j] + 1, this.legs[i]) && (!this.o.sets || this.sets[j] === this.o.sets - 1) }; }
  // Chance aus 600 Probe-Aufnahmen mit den echten Werten
  probe(i, plan, N = 600) {
    const P = this.P[i], j = 1 - i, L = this.lage(i), start = this.rest[i], m = this.o.aus || 'd'; let aus = 0, gut = 0; if (this.offen && !this.offen[i]) return { aus: 0, gut: 0 };
    for (let k = 0; k < N; k++) {
      let r = start, tr = false;
      for (let n = 3; n > 0; n--) { const z = zielen(P, r, n, n === 3, plan, m), w = wurf(P, z, { treffer: tr, druck: z.art === 'dopp' && (this.rest[j] <= 170 || L.matchleg || L.gegnerleg), hinten: L.hinten, halle: this.o.halle || 0 }), q = r - w.p; if (q < 0 || (q === 1 && m !== 's') || (q === 0 && !gueltig(w, m))) { r = start; break; } r = q; tr = w.tr; if (!r) break; }
      if (!r) aus++; else if (r <= 40 && r % 2 === 0) gut++;
    }
    return { aus: aus / N, gut: gut / N };
  }
  // Steht eine Entscheidung an? (nur für den Menschen, selten)
  frage() {
    if (this.aus || this.dran !== 0) return null; const F = this.fr = this.fr || { n: 0, c: 0, art: {} }, r = this.rest[0], g = this.rest[1], L = this.lage(0), neu = this.ld[0] === 0, m = this.o.aus || 'd';
    const mom = art => { if (F.n >= 2 || F.art[art]) return null; F.art[art] = 1; F.n++; return { typ: 'moment', art }; };
    if (L.matchleg && L.gegnerleg && neu) { const m = mom('alles'); if (m) return m; }
    if (L.matchleg && r <= 60 && checkbar(r, m)) { const m = mom('matchdart'); if (m) return m; }
    if (neu && this.legs[1] - this.legs[0] >= 2) { const m = mom('rueckstand'); if (m) return m; }
    if (neu && this.serie <= -3) { const m = mom('lauf'); if (m) return m; }
    if (m !== 's' && this.wahlLohnt(r, m) && F.c < 3 && F.leg !== this.gl[0] + this.gl[1] && (g <= 170 || L.matchleg || L.gegnerleg) && (g <= 100 || r <= 130)) {
      F.c++; F.leg = this.gl[0] + this.gl[1];
      return { typ: 'checkout', rest: r, gegner: g, droht: this.probe(1, null, 400).aus, weg: weg(r, 3, m) };
    }
    return null;
  }
  wahlLohnt(r, m) { // nur fragen, wenn Finish und Stellen wirklich zwei verschiedene Wege sind
    if (r <= 61 || !checkbar(r, m)) return false; if (r > 100) return true;
    return (WEGE[m][2][r] || WEGE[m][3][r]).z !== stellen(r, 3);
  }
  momentChance(o) { const k = this.P[0].k; return cl(28 + k[o] * .6 - (this.o.halle || 0) * 40, 20, 92) / 100; }
  moment(o) { // o: dru | rhy | com | pub
    const ok = rnd() < this.momentChance(o), P = this.P[0], Q = this.P[1];
    if (o === 'dru') P.wirk = ok ? { f: .8, n: 4 } : { f: 1.04, n: 2 };
    if (o === 'rhy' || o === 'com') { P.wirk = ok ? { f: .72, n: 4 } : { f: 1.16, n: 3 }; P.energie = Math.max(0, P.energie - 4); }
    if (o === 'pub') { if (ok) { P.wirk = { f: .92, n: 4 }; Q.wirk = { f: 1.22, n: 4 }; } else Q.wirk = { f: .88, n: 4 }; }
    return ok;
  }
  aufnahme(plan) {
    const i = this.dran, P = this.P[i], j = 1 - i, S = this.st[i], start = this.rest[i], darts = [], m = this.o.aus || 'd', zu = !!this.offen && !this.offen[i]; let r = start, treffer = false, bust = false, sieg = false;
    const hinten = (this.o.sets ? this.sets[i] < this.sets[j] || (this.sets[i] === this.sets[j] && this.legs[i] < this.legs[j]) : this.legs[i] < this.legs[j]);
    const fs = P.fs || {}, nx = P.nx || null, stoer = P.st || 1, faehig = [], an = n => { if (!faehig.includes(n)) faehig.push(n); }, matchl = this.lage(i).matchleg, rueck = this.legs[j] - this.legs[i] >= 2; P.nx = null; P.st = 0;
    for (let n = 3; n > 0; n--) {
      if (this.offen && !this.offen[i]) { // Double In: erst ein Doppel, dann zählen die Punkte
        const w = wurf(P, { z: 'D20', art: 'dopp' }, { hinten, halle: this.o.halle || 0 }); w.zl = 'D20'; darts.push(w); this.ld[i]++; S.ev = (S.ev || 0) + 1;
        if (w.d) { this.offen[i] = true; S.et = (S.et || 0) + 1; r -= w.p; } else w.p = 0; continue;
      }
      const z = zielen(P, r, n, n === 3, plan, m), end = m !== 'd' && zPunkte(z.z) === r, kipp = (z.art === 'dopp' || end) && (this.rest[j] <= 170 || this.fertig(this.legs[j] + 1, this.legs[i]) || this.fertig(this.legs[i] + 1, this.legs[j]));
      let f = stoer, best = ''; const dz = z.art === 'dopp', sc = z.art === 't20' || z.art === 'swi';
      if (nx && (nx.a === 'alle' || dz)) f *= nx.f; if (fs.com && rueck) f *= 1 - (1 - FF[fs.com]) * .5;
      if (sc && n === 1 && fs.grp && darts.every(x => !x.tr)) { f *= FF[fs.grp]; best = 'Korrektur'; }
      if (dz && n === 1 && fs.top && ['D20', 'D16', 'D12', 'D8'].includes(z.z)) { f *= FF[fs.top]; best = 'Letzter Pfeil'; }
      if (z.art === 'fin' && start >= 100 && fs.fin) { f *= FF[fs.fin]; best = 'Big Fish'; } if (dz && matchl && fs.dru) f *= FF[fs.dru];
      const w = wurf(P, z, { treffer, druck: kipp, hinten, halle: this.o.halle || 0, f });
      if (best === 'Korrektur' && w.tr) an(best); if (best === 'Letzter Pfeil' && w.d && w.p === r) an(best); if (best === 'Big Fish') this.bf = i;
      w.zl = z.z; w.dopp = z.art === 'dopp' || end; if (w.dopp) S.dv++; if (z.art === 'dopp') { const D = S.dop = S.dop || {}, k = z.z; D[k] = D[k] || [0, 0]; D[k][0]++; if (w.d && w.p === r) D[k][1]++; }
      darts.push(w); this.ld[i]++; const q = r - w.p;
      if (q < 0 || (q === 1 && m !== 's') || (q === 0 && !gueltig(w, m))) { bust = true; break; }
      r = q; treffer = w.tr && !w.dopp;
      if (r === 0) { sieg = true; S.dt++; if (!w.dopp) S.dv++; break; }
    }
    const punkte = bust ? 0 : start - r; if (bust) r = start;
    if (P.wirk && --P.wirk.n <= 0) P.wirk = null; P.ruhig = plan === 'stellen' && !sieg && !bust && r <= 40 && r % 2 === 0;
    S.p += punkte; S.d += bust ? 3 : darts.length; this.rest[i] = r;
    if (punkte === 180) S.m180++; else if (punkte >= 140) S.m140++; else if (punkte >= 100) S.m100++;
    if (sieg && nx?.a === 'dopp') an(nx.n); if (nx?.a === 'alle' && punkte >= 100) an(nx.n); if (sieg && matchl && fs.dru) an('Matchwinner'); if (rueck && fs.com && (punkte >= 100 || sieg)) an('Jetzt erst recht');
    if (sieg) { if (fs.rhy) P.nx = { a: 'alle', f: FF[fs.rhy], n: 'Schwung' }; } else if (bust) { if (fs.aus) P.nx = { a: 'dopp', f: FF[fs.aus], n: 'Wiedergutmachung' }; } else if ([40, 32, 16].includes(r)) { if (fs.weg) P.nx = { a: 'dopp', f: FF[fs.weg], n: 'Maßarbeit' }; } else if (punkte >= 140) { if (fs.t20) P.nx = { a: 'alle', f: FF[fs.t20], n: 'Nachlegen' }; } else if (punkte < 60 && start > 170 && !zu) { if (fs.swi) P.nx = { a: 'alle', f: FF[fs.swi], n: 'Plan B' }; }
    if (punkte === 180 && fs.pub) { this.P[j].st = 2 - FF[fs.pub]; an('Rampensau'); }
    const e = { i, darts, start, rest: r, punkte, bust, sieg, faehig, zu, start0: zu && !this.offen[i] };
    if (sieg) {
      if (start >= 100 && this.bf === i && fs.fin) an('Big Fish'); S.hi = Math.max(S.hi, start); if (start >= 100) S.hf = (S.hf || 0) + 1; if (!S.best || this.ld[i] < S.best) S.best = this.ld[i];
      this.legs[i]++; this.gl[i]++; e.leg = true; const v = i ? -1 : 1; this.serie = Math.sign(this.serie || 0) === v ? this.serie + v : v;
      for (const k of [0, 1]) { const Q = this.P[k]; if (Q.mensch) Q.energie = Math.max(0, Q.energie - 2 * (1 - cl(Q.k.kon, 0, 105) * .0062)); if (Q.mensch && Q.fs?.kon && !Q.luft && Q.energie < 40) { Q.luft = true; Q.energie += [0, 6, 10, 15, 22][Q.fs.kon]; e.luft = true; } }
      if (this.fertig(this.legs[i], this.legs[j])) { if (this.o.sets) { this.sets[i]++; e.set = true; e.satz = [...this.legs]; this.legs = [0, 0]; if (this.sets[i] >= this.o.sets) this.aus = true; } else this.aus = true; }
      if (this.aus) { this.sieger = i; e.ende = true; if (this.o.sets) this.legs = e.satz; }
      else { this.rest = [this.o.start, this.o.start]; this.offen = [!this.o.ein, !this.o.ein]; this.ld = [0, 0]; this.anw = 1 - this.anw; this.dran = this.anw; }
      this.neu();
    } else this.dran = j;
    if (!i) { // für den Saisonrückblick: die besten Aufnahmen mit den echten Trefferpunkten
      const B = this.mom = this.mom || {}, d = darts.map(w => [Math.round(w.x * 10) / 10, Math.round(w.y * 10) / 10, w.t]); if (sieg && start > (B.hf?.[0] || 0)) B.hf = [start, d]; if (punkte === 180) B.m = [180, d]; if (punkte > (B.b?.[0] || 0)) B.b = [punkte, d]; if (e.ende) B.ende = [start, d];
    } else if (sieg && !this.o.sets) this.tief = Math.max(this.tief || 0, this.legs[1] - this.legs[0]);
    return e;
  }
  zumLeg() { return this.o.legs; }
  // Reicht a:b für Satz oder Match? klar = zwei Legs Vorsprung nötig, nach spätestens 3 Extra-Legs je Spieler entscheidet das letzte
  fertig(a, b) { const L = this.o.legs, k = this.o.klar === 'immer' || (this.o.klar === 'satz' && this.sets[0] === this.o.sets - 1 && this.sets[1] === this.o.sets - 1); return k ? (a >= L && a - b >= 2) || a >= L + 3 : a >= L; }
  avg(i) { return this.st[i].d ? this.st[i].p / this.st[i].d * 3 : 0; }
  quote(i) { return this.st[i].dv ? this.st[i].dt / this.st[i].dv * 100 : 0; }
}

// ---------- Welt ----------
const STUFEN = [null,
  { n: 'Kneipenliga', kurz: 'Kneipe', b: [3, 13], legs: 3, sieg: 30, lohn: 25, sp: 9, meister: 250, halle: 0, pokal: 'Thekenpokal' },
  { n: 'Kreisliga', kurz: 'Kreis', b: [11, 23], legs: 3, sieg: 70, lohn: 60, sp: 12, meister: 600, halle: 0, pokal: 'Kreispokal' },
  { n: 'Bezirksliga', kurz: 'Bezirk', b: [21, 33], legs: 3, sieg: 160, lohn: 150, sp: 15, meister: 1600, halle: .01, pokal: 'Bezirkspokal' },
  { n: 'Landesliga', kurz: 'Land', b: [31, 43], legs: 4, sieg: 400, lohn: 380, sp: 19, meister: 4500, halle: .03, pokal: 'Landespokal' },
  { n: 'Regionalliga', kurz: 'Region', b: [41, 54], legs: 4, sieg: 1000, lohn: 900, sp: 24, meister: 12000, halle: .05, pokal: 'Regionalpokal' },
  { n: 'Bundesliga', kurz: 'Bund', b: [52, 67], legs: 5, sieg: 2600, lohn: 2300, sp: 30, meister: 45000, halle: .08, pokal: 'Deutscher Pokal' },
  { n: 'European Tour', kurz: 'Tour', b: [60, 82], legs: 6, sieg: 7000, lohn: 9000, sp: 42, meister: 0, halle: .12, pokal: '' }];
const TOUR = 7, TOURG = 64, KARTE = 56; // Tour: 64 Spieler, die besten 56 behalten ihre Tourkarte
const W_ = s => s.split(' '); // Vornamen und Nachnamen je Land, alle Personen sind erfunden
const LAND = {
  DE: ['🇩🇪', 'Deutschland', W_('Jonas Kevin Uwe Ralf Dennis Timo Sven Bernd Marcel Holger Nico Detlef Lukas Torben Sabine Anke Silke Jule Marlene Heike Finn Ole Hinnerk Wolfgang Jupp Hotte Manni Günther Klaus Rüdiger Achim Volker Emil Oskar Anton Mats Leon Pascal Rico Maik Ronny Enrico Birte Nele Frauke Wiebke Carsten Olaf Heiner Ludger Jannik Malte Sören Hauke Xaver Korbinian Veit Alwin Eberhard Lotte Greta Trude Ingo Falk'), W_('Brinkhoff Kowalke Pottmeier Lindnau Schirrmann Grabosch Wuttkau Hülsbeck Dreesen Nowatzki Tillmanns Rademann Oberhuber Petersen-Loh Quast Zumbrink Eickelpasch Kleinschmitt Hagedoorn Butzke Krawuttke Stratmann Overbeck Möllenkamp Dudenhöffner Fassbinder Sauerbier Knopp Zirkel Ellerbrock Wischnewski Tetzlaff Pannekamp Bollwerk Hasenkrug Drosselmann Nagelschmidt Ziegenhals Unterberg Rosshuber Moosgruber Zandermann Klabuhn Ostermoor Fischbach-Ruhl Schlotterbeck Hinrichsen Wattenberg Kieselbach Donnerberg Speckmann Lohkamp Rübsam Schmittke Wendehorst Bierbichler Kaltwasser Trommler Goldacker Hammerstein')],
  EN: ['🏴󠁧󠁢󠁥󠁮󠁧󠁿', 'England', W_('Gary Liam Steve Barry Callum Darren Reece Terry Alfie Wayne Nigel Trevor Kieran Ollie Stuart Dean Lee Tracy Gemma Poppy Archie Colin Duncan Neville Rupert Shaun'), W_('Hobbleton Thackwell Crowhurst Pinfold Bramwick Loxley Marlowe Dunstead Oakridge Fenwick Tewksby Ashcombe Grimshawe Wetherall Puddlecott Sidebotham Hartwick Ramsbury Clutterby Nettleford Birtwhistle Stanhope Cobbold Wexcombe Larkhill Thistlewood Bagshott Ormesby')],
  NL: ['🇳🇱', 'Niederlande', W_('Jeroen Daan Sjors Bram Ruben Wessel Koen Niels Joost Sander Femke Anouk Thijs Bas Gijs Maarten Lotte Henk Willem Floris'), W_('van_Duinen Hoekema de_Wulf Terpstra Kloosterman van_Leeuwarden Brouwerij Spaans Dijkhuis van_der_Zwaan Boersma Kuipers Oosterhof Tulpenberg de_Graafland Vlietstra Molenkamp van_Schoonhoven Hagelaar Waterdrinker')],
  SC: ['🏴󠁧󠁢󠁳󠁣󠁴󠁿', 'Schottland', W_('Ewan Hamish Craig Rory Angus Fraser Isla Gordon Struan Kirsty Lachie Murdo'), W_('McGlennan Dunbarrow Strathmore Kilbride McTavern Abernath Lochhead Glenmuir Carnoch McWhistle Inverbrae Dalkeith Ballantrae')],
  WA: ['🏴󠁧󠁢󠁷󠁬󠁳󠁿', 'Wales', W_('Rhys Dylan Owain Gethin Iwan Carys Emrys Gareth Huw Sian'), W_('Prydderch Llanwick Cadwallon Bevanson Morganall Trefor Penrhyn Llewellock Caerwyn Glyndale')],
  IE: ['🇮🇪', 'Irland', W_('Cormac Declan Padraig Finbar Aoife Brendan Niall Siobhan Eoin Donal'), W_("O'Rafferty Kilkerry McGonnagh Doolanan Ballymore Fitzwarren O'Clannon Tullyard Corrigall Shandon")],
  BE: ['🇧🇪', 'Belgien', W_('Dries Lander Matthias Jelle Pieter Lore Wout Bavo Tine Joris'), W_('Vanhoeck Claessens De_Backere Lambrechts Verstappel Goossens Van_Eyckhout Pralinaerts Vermeulebroek Desmedt')],
  AT: ['🇦🇹', 'Österreich', W_('Florian Franz Lorenz Alois Manuel Resi Valentin Hannes Kathi Leopold'), W_('Hinterholzer Grubmair Edlacher Steinwandt Pichlbauer Knödlseder Almberger Wurzinger Haselsteger Brandstätten')],
  CH: ['🇨🇭', 'Schweiz', W_('Urs Beat Reto Ueli Vreni Luca Noah Köbi Regula Jürg'), W_('Zumbrunn Aebischer Gantenbeil Rüttimatt Hugentobel Oberalp Schüpbacher Niederhauser Bünzlin Käsermann')],
  DK: ['🇩🇰', 'Dänemark', W_('Mikkel Søren Lars Rasmus Freja Kasper Anders Jeppe Signe'), W_('Østerby Hvidberg Kragelund Smørholm Vestergaarden Lindeskov Bjerrehus Tangvig Skovlund')],
  SE: ['🇸🇪', 'Schweden', W_('Anton Gustav Elsa Björn Nils Viggo Linnea Sixten Torsten'), W_('Bergqvistad Elgstrand Nordlunden Snöbäck Lingonberg Hammarholm Stjärnfeldt Åkesund Granlöv')],
  FI: ['🇫🇮', 'Finnland', W_('Mika Teemu Aino Jari Veikko Ville Pekka Onni'), W_('Hirvelainen Koskimaa Saunala Lumimäki Järvikoski Karhulahti Pohjola Salmivaara')],
  PL: ['🇵🇱', 'Polen', W_('Marek Tomasz Pawel Kamil Jacek Agnieszka Bartosz Wojtek Kasia Zbigniew'), W_('Wisnowski Zielonka Kaminczyk Borowiak Sikorzak Pierogowski Grzybowiec Dabrowniak Wrzoski Lipinczak')],
  CZ: ['🇨🇿', 'Tschechien', W_('Karel Jiri Vaclav Ondrej Zdenka Honza Radek Milos'), W_('Hornicek Pivonka Vrabecny Kolarik Smetanka Bublik Dolezalek Kratochwil')],
  HU: ['🇭🇺', 'Ungarn', W_('Gabor Zoltan Istvan Andras Ilona Laszlo Bence'), W_('Kerekesfalvi Paprikas Baranyai Csillaghegyi Fazekasy Tothfalusi Szilvas')],
  HR: ['🇭🇷', 'Kroatien', W_('Ante Goran Luka Zvonimir Ivana Dario Marin Josip'), W_('Brankovac Jadranic Vuletin Maslinar Perkovac Kamenjak Radosevac Sokolic')],
  TR: ['🇹🇷', 'Türkei', W_('Emre Mehmet Yusuf Serkan Elif Kerem Hakan Deniz Tolga Aylin'), W_('Yildizhan Karadenizli Demirkol Tasbasi Altinok Günesli Bozdaglar Kayaalp Simsekoglu Firtina')],
  IT: ['🇮🇹', 'Italien', W_('Matteo Gianni Luca Salvatore Chiara Enzo Paolo Raffaele Giulia'), W_('Bellacorte Montefusco Tagliarini Passalaqua Fontanabella Rossignolo Campodoro Vespucciani Lombardini')],
  ES: ['🇪🇸', 'Spanien', W_('Iker Pablo Javier Carmen Rafa Diego Nuria Alvaro'), W_('Montalbán Riovega Castroviejo Olivares-Ruiz Peñalba Torrequemada Valdemora Zamorana')],
  PT: ['🇵🇹', 'Portugal', W_('Tiago Joao Rui Duarte Ines Nuno Vasco'), W_('Pedrabranca Montenovo Carvalheira Farolinho Azulejo Ribamarim Sardinheira')],
  FR: ['🇫🇷', 'Frankreich', W_('Luc Bastien Thierry Camille Hugo Jean-Marc Margaux Pascal'), W_('Beaumarchand Delacroisette Fromagère Tournesol Clairefontaine Moulinard Rochebrune Pontallier')],
  GR: ['🇬🇷', 'Griechenland', W_('Kostas Yannis Nikos Eleni Stavros Dimitra Petros'), W_('Papalexiou Theodorakopoulos Meltemidis Kalamatas Olympiakakis Zografidis')],
  AU: ['🇦🇺', 'Australien', W_('Brett Lachlan Shane Jarrod Cooper Kylie Bruce Mitch Tahlia'), W_('Whitcombe Barramore Dalgleash Coolabah Hartigan Wattlebrook Billabongs Redfernley Outridge')],
  NZ: ['🇳🇿', 'Neuseeland', W_('Tane Aroha Blair Wiremu Hemi Greer'), W_('Kahurangi Whakamore Ferndale-Low Tuiwhare Ashburner Rimuhana')],
  CA: ['🇨🇦', 'Kanada', W_('Wyatt Logan Maddie Guy Tanner Brooke'), W_('Mapleton Saskatoonian Northcott Tremblayne Iceford Beaverbrook')],
  US: ['🇺🇸', 'USA', W_('Chuck Tyler Randy Brandon Earl Dolly Hank Savannah Duke'), W_('Whitlocke Harrigan Buckner Dillard Tennyson Rattlesby Oakhurst Bluefield Cartwheeler')],
  JP: ['🇯🇵', 'Japan', W_('Haruto Kenji Daiki Ryota Sho Yui Sakura Takumi'), W_('Morisaki Takahara Okuda Nishiyama Hayakawa Fujimoriya Kisaragi Tachikaze Aozora')],
  PH: ['🇵🇭', 'Philippinen', W_('Jomar Rizal Dante Marisol Benjie Crisanto'), W_('Dalisayan Macaraeg-Luz Bayaniham Santolanes Maliwanag Tindalo')],
  IN: ['🇮🇳', 'Indien', W_('Arjun Vikram Priya Nitin Rohan Kavita'), W_('Chandrapuri Mangalwadi Banerjana Rathorekar Suryavan Deshmukhi')],
  ZA: ['🇿🇦', 'Südafrika', W_('Pieter Thabo Kobus Lindiwe Riaan Sipho'), W_('van_Rensdorp Mokoenalo Bothmaskop Springveld Ndlovane Kruisfontein')] };
for (const l in LAND) LAND[l][3] = LAND[l][3].map(x => x.replaceAll('_', ' '));
const SPITZ = 'Der Hammer|Kühlschrank|Die Präzision|Opa|Turbo|Der Professor|Stahlhand|Der Schweiger|Donnerstag|Kaltstart|Der Buchhalter|Blitzableiter|Der Förster|Lokführer|Frikadelle|Der Notar|Zwiebel|Der Magnet|Taschenlampe|Kran|Der Leuchtturm|Mettigel|Der Zahnarzt|Pfeffer|Der Bagger|Sonntag|Der Bäcker|Kompass|Der Dachdecker|Räuber|Kaktus|Der Pate|Schnitzel|Der Kapitän|Nebel|Der Maurer|Kettensäge|Der Bademeister|Laterne|Der Lotse|Wackelkontakt|Teilzeit|Gewitter|Der Pinguin|Zebrastreifen|Beton|Espresso|Dosenöffner|Der Graf|Wühltisch|Mittagspause|Vollmond|Der Installateur|Kurzschluss|Die Wand|Hagelschlag|Gurkenglas|Der Hausmeister|Nachspielzeit|Dynamit|Der Uhu|Schraubstock|Rückenwind|Sparfuchs|Klappstuhl|Der Pilot|Glatteis|Lampenfieber|Die Lawine|Bienenstich|Der Imker|Tacho|Autopilot|Die Säge|Seemann|Blaulicht|Feuermelder|Der Dirigent|Einkaufswagen|Kellergeist|Büroklammer|Der Bär|Zuckerwatte|Karussell|Der Anwalt|Stichflamme|Regenschirm|Die Rakete|Pustekuchen|Lawinenhund|Sperrstunde|Freilauf|Der Gärtner|Lötkolben|Wolkenbruch|Der Schaffner|Eiswürfel|Paukenschlag|Der Wecker|Heimvorteil|Zollstock|Der Fuchs|Goldrand|Reißverschluss|Der Angler|Klingelton|Vorfahrt|Eichhörnchen|Der Tischler|Schleudergang|Vulkan|Teebeutel|Der Klempner|Rolltor|Kreisverkehr|Stoppuhr|Der Clown|Sandsack|Seitenwind|Murmeltier'.split('|');
// Spielertypen: gleiche Gesamtstärke, aber ganz andere Stärken. o = Scoring, Doppel, Nerven
const TYPEN = {
  sc: { n: 'Scoring-Maschine', d: 'Hohe Aufnahmen am laufenden Band, aber viele Doppel gehen daneben.', o: [11, -13, -4] },
  do: { n: 'Doppel-Killer', d: 'Kommt langsam runter. Beim ersten Doppel ist dann aber oft Schluss.', o: [-7, 13, -4] },
  ei: { n: 'Eisblock', d: 'Wird erst richtig gut, wenn es eng wird.', o: [-2, -2, 17] },
  zi: { n: 'Trainingsweltmeister', d: 'Technisch stark. Unter Druck fängt die Hand an zu zittern.', o: [5, 3, -24] },
  wu: { n: 'Wundertüte', d: 'An guten Tagen kaum zu schlagen, an schlechten trifft der Pfeil die Wand.', o: [0, 0, 0] },
  al: { n: 'Allrounder', d: 'Keine echte Schwäche, aber auch nichts, wovor du Angst haben musst.', o: [0, 0, 0] },
  ro: { n: 'Alter Fuchs', d: 'Wirft nicht mehr spektakulär, stellt sich aber immer das richtige Doppel.', o: [-5, 6, 8], al: [42, 52] },
  ju: { n: 'Jungspund', d: 'Wirft schnell und mutig. Läuft es nicht, wird die Hand hektisch.', o: [7, -5, -13], al: [16, 21] } };
const MACKE = ['Trinkt vor jedem Match genau einen Espresso.', 'Bringt immer die eigene Thermoskanne mit.', 'Redet beim Werfen leise mit den Pfeilen.', 'Trägt seit Jahren dieselben Socken.', 'Reist grundsätzlich mit dem Nachtzug an.', 'Hat drei Hunde, alle heißen Bully.', 'Verlässt die Halle immer durch den Hinterausgang.', 'Summt beim Werfen Schlager.', 'Spitzt die Darts mit einem Küchenmesser.', 'Kommt direkt von der Nachtschicht.', 'Schreibt jeden Wurf in ein kleines Heft.', 'Isst vor dem Match ein ganzes Glas Gurken.', 'Hat noch nie ein Auswärtsspiel ohne Stau erlebt.', 'Klopft vor jedem Leg zweimal aufs Holz.', 'Verkauft nebenbei selbst gemachten Honig.', 'Schaut nie auf die Anzeigetafel.', 'Hat das Board zu Hause im Badezimmer hängen.', 'Wurde einmal Dritter bei einer Kürbis-Meisterschaft.', 'Bezahlt Runden nur mit Kleingeld.', 'Hat den ersten Dartpfeil auf dem Flohmarkt gefunden.', 'Zieht nach jeder 180 den Hut, auch ohne Hut.', 'Übt nur sonntags, dafür den ganzen Tag.', 'Fährt mit dem Traktor zum Spiel.', 'Hat 14 Paar Glückshandschuhe und benutzt keins.', 'Diskutiert gern über Zugluft.', 'Kann alle Checkouts rückwärts aufsagen.', 'War früher Schiedsrichter beim Tischtennis.', 'Bringt eigene Fans mit. Es sind die Eltern.', 'Hat einen Papagei, der Spielstände ruft.', 'Putzt vor jedem Leg die Brille.', 'Sammelt Bierdeckel aus 40 Ländern.', 'Trainiert im Hühnerstall, wegen der Ruhe.', 'Wechselt die Flights nach jedem verlorenen Leg.', 'Hat schon mal ein Match verschlafen und trotzdem gewonnen.', 'Lächelt nur bei der Doppel 1.', 'Nimmt die Treppe, auch in den elften Stock.', 'Hat früher Klaviere geschleppt.', 'Kennt jeden Hallenwart mit Vornamen.', 'Wirft zu Hause mit Blick aufs Meer.', 'Legt vor dem Match das Handy in den Kühlschrank.', 'Hat eine eigene Hymne. Sie dauert vier Minuten.', 'Steht jeden Tag um fünf auf, freiwillig.', 'Bastelt Schiffe in Flaschen, für die ruhige Hand.', 'Hat angeblich nie ein Handtuch gebraucht.', 'Isst nach Siegen Milchreis.', 'Zählt laut mit, manchmal falsch.', 'Hat einmal gegen den eigenen Trauzeugen gewonnen. Auf der Hochzeit.', 'Fegt vor dem ersten Wurf die Abwurflinie.'];
let uid = 1;
const potenzial = t => t === TOUR ? (rnd() < .12 ? 92 + rnd() * 17 : 58 + Math.pow(rnd(), 1.2) * 34) : STUFEN[t].b[0] + 2 + rnd() * (STUFEN[t].b[1] - STUFEN[t].b[0]);
const VERGEBEN = []; // zuletzt vergebene Nachnamen, Spitznamen und Macken, damit sich nichts wiederholt
const frisch = (a, n = 40) => { let x; do x = pick(a); while (VERGEBEN.includes(x) && --n > 0); VERGEBEN.push(x); if (VERGEBEN.length > 420) VERGEBEN.shift(); return x; };
const nameFuer = l => { const q = l === 'DE' && rnd() < .22 ? pick(['TR', 'PL', 'IT', 'HR', 'GR', 'NL', 'CZ', 'PT']) : l; return pick(LAND[q][2]) + ' ' + frisch(LAND[q][3]); };
const NAH = ['NL', 'NL', 'AT', 'AT', 'PL', 'PL', 'TR', 'TR', 'CH', 'BE', 'CZ', 'IT', 'HR', 'DK', 'FR', 'GR', 'ES', 'PT', 'EN', 'IE', 'SE', 'HU'], FERN = ['EN', 'EN', 'EN', 'EN', 'EN', 'EN', 'NL', 'NL', 'NL', 'NL', 'SC', 'SC', 'WA', 'WA', 'IE', 'BE', 'BE', 'DE', 'DE', 'DE', 'AT', 'CH', 'DK', 'SE', 'FI', 'PL', 'PL', 'CZ', 'HU', 'HR', 'TR', 'IT', 'ES', 'PT', 'FR', 'GR', 'AU', 'AU', 'NZ', 'CA', 'US', 'US', 'JP', 'JP', 'PH', 'IN', 'ZA'];
const landFuer = t => t === TOUR ? pick(FERN) : rnd() < (t <= 2 ? .6 : t <= 4 ? .52 : .45) ? 'DE' : pick(NAH);
const typMass = r => cl(r / 42, .3, 1); // in den unteren Ligen sind die Unterschiede kleiner
const typVon = g => g?.typ && TYPEN[g.typ];
function person(g, t) { // gibt einem Gegner Land, Namen, Spitznamen und Spielertyp
  g.l = landFuer(t); g.n = nameFuer(g.l); g.sn = frisch(SPITZ); g.mk = frisch(MACKE); if (g.typ) return g;
  const jung = g.al <= 21, alt = g.al >= 42, r = g.s * .42 + g.d * .38 + g.ne * .2; g.typ = pick(jung ? ['ju', 'ju', 'sc', 'zi', 'wu', 'do'] : alt ? ['ro', 'ro', 'ro', 'ei', 'do', 'al'] : ['sc', 'sc', 'do', 'do', 'ei', 'ei', 'zi', 'zi', 'wu', 'al']);
  TYPEN[g.typ].o.forEach((o, i) => { const k = ['s', 'd', 'ne'][i]; g[k] = cl(r + o * typMass(r) + ri(-2, 2), 1, 108); }); return g;
}
function neuerGegner(t, jung, staerke) {
  const [lo, hi] = STUFEN[t].b, r = staerke ?? lo + (hi - lo) * (jung ? rnd() * .4 : rnd());
  return person({ id: 'g' + (uid++) + Date.now().toString(36).slice(-3), al: jung ? ri(17, 24) : ri(18, 48), s: r, d: r, ne: r, t, pot: potenzial(t) }, t);
}
const gStark = g => g.s * .42 + g.d * .38 + g.ne * .2;
const gKoennen = g => { const k = {}; for (const w of WERTE) k[w.id] = w.g === 's' ? g.s : w.g === 'd' ? g.d : g.ne; return k; };

// ---------- Stars: wenige feste Figuren auf der Tour ----------
const STARS = [
  { id: 'mika', n: 'Mika van Aalst', sn: 'Der Metronom', l: 'NL', al: 20, pot: 103, o: [5, 0, -5], stil: 'Scoring-Maschine', bio: 'Trainiert nach Taktgeber, 60 Würfe pro Minute. Zählt auch beim Zähneputzen.', look: { haut: 0, haar: 2, frisur: 0, bart: 0, trikot: 2, brille: 1 }, z: ['„Du wirfst unregelmäßig. Das ist kein Vorwurf. Nur eine Messung.“', '„Letztes Mal lief alles im Takt. Ich ändere nichts.“', '„Ich habe deinen Sieg nachgerechnet. Er stimmt leider.“'] },
  { id: 'rhys', n: 'Rhys Penhallow', sn: 'Kohle', l: 'WA', al: 25, pot: 99, o: [-3, 0, 6], stil: 'Eisblock', bio: 'Fuhr früher unter Tage. Seitdem findet er volle Hallen gemütlich.', look: { haut: 0, haar: 0, frisur: 3, bart: 1, trikot: 4 }, z: ['„Lärm? Das hier ist kein Lärm, Junge.“', '„Wieder du. Bring diesmal Licht mit.“', '„Sauber gespielt. Das Bier danach geht auf dich.“'] },
  { id: 'callum', n: 'Callum Wraxall', sn: 'Popcorn', l: 'EN', al: 18, pot: 105, o: [6, -5, 0], stil: 'Scoring-Maschine', bio: 'Jede 180 feiert er wie einen Titel. Die Doppel sind ihm eher lästig.', look: { haut: 1, haar: 3, frisur: 5, bart: 0, trikot: 5 }, z: ['„Hol dir Popcorn, das wird eine Show!“', '„Schon wieder ich! Die Leute lieben mich.“', '„Okay, das war deine Show. Heute wieder meine.“'] },
  { id: 'jette', n: 'Jette Brandhorst', sn: 'Feierabend', l: 'DE', al: 22, pot: 102, o: [-5, 7, 0], stil: 'Doppel-Killer', bio: 'War Kassiererin im Baumarkt. Macht aus, bevor du dich gesetzt hast.', look: { haut: 0, haar: 1, frisur: 6, bart: 0, trikot: 1 }, z: ['„Lass uns zügig machen, ja? Ich will nach Hause.“', '„Zwei Pfeile reichen mir auch heute.“', '„Gut, einmal Überstunden. Kommt nicht wieder vor.“'] },
  { id: 'kenji', n: 'Kenji Amamiya', sn: 'Stille Post', l: 'JP', al: 24, pot: 100, o: [0, 2, 4], stil: 'Eisblock', bio: 'Hat in fünf Jahren drei Interviews gegeben. Zusammen elf Wörter.', look: { haut: 1, haar: 0, frisur: 2, bart: 0, trikot: 3 }, z: ['Er verbeugt sich. Mehr kommt nicht.', 'Er nickt. Du glaubst, es war ein Lächeln.', '„Gut.“ Für ihn ist das eine Rede.'] },
  { id: 'hamish', n: 'Hamish Kinloch', sn: 'Nebelhorn', l: 'SC', al: 28, pot: 98, o: [1, -2, 5], stil: 'Allrounder', bio: 'Lag in zwei Endspielen fast uneinholbar hinten und gewann beide. Lacht sehr laut.', look: { haut: 0, haar: 3, frisur: 1, bart: 1, trikot: 0 }, z: ['„HA! Endlich mal ein neues Gesicht!“', '„HA! Ich lag wieder hinten, weißt du noch?“', '„HA! Den Abend erzähl ich noch meinen Enkeln. Aber anders.“'] },
  { id: 'alois', n: 'Alois Tannhofer', sn: 'Der Kaiser', l: 'AT', al: 18, pot: 103, o: [1, 4, -3], stil: 'Doppel-Killer', bio: 'Kommt im Trachtenjanker auf die Bühne. Wirft wie aus dem Lehrbuch.', look: { haut: 0, haar: 1, frisur: 4, bart: 0, trikot: 0 }, z: ['„Hab die Ehre. Du darfst anfangen, auszumachen brauchst nicht.“', '„Servus. Gleiche Musik wie letztes Mal?“', '„Heut wird zurückgezahlt. Mit Zinsen.“'] },
  { id: 'zofia', n: 'Zofia Wilkowska', sn: 'Zahnrad', l: 'PL', al: 18, pot: 104, o: [2, 2, 0], stil: 'Allrounder', bio: 'Uhrmacherin. Baut ihre Darts selbst und verrät niemandem das Gewicht.', look: { haut: 0, haar: 0, frisur: 6, bart: 0, trikot: 2, brille: 1 }, z: ['„Bei mir greift alles ineinander. Du wirst sehen.“', '„Ich habe seitdem noch zwei Schrauben nachgezogen.“', '„Ich habe den Fehler gefunden. Er war 0,2 Gramm schwer.“'] },
  { id: 'shane', n: 'Shane Merriwick', sn: 'Sonnenbrand', l: 'AU', al: 19, pot: 101, o: [4, -3, 1], stil: 'Scoring-Maschine', bio: 'Reist mit Surfbrett zu Turnieren in Leipzig. Hat noch keinen Strand gefunden.', look: { haut: 1, haar: 2, frisur: 2, bart: 1, trikot: 1 }, z: ['„Entspann dich, Kumpel. Ist nur eine Weltkarriere.“', '„War nett letztes Mal. Für mich.“', '„Du schuldest mir ein Leg und eine Sonnencreme.“'] },
  { id: 'tyler', n: 'Tyler Maddock', sn: 'Rodeo', l: 'US', al: 19, pot: 102, o: [0, -2, 5], stil: 'Eisblock', bio: 'Ritt mit sechzehn Bullen. Danach kam ihm ein Matchdart ziemlich ruhig vor.', look: { haut: 2, haar: 0, frisur: 4, bart: 1, trikot: 3 }, z: ['„Acht Sekunden musst du dich halten. Dann reden wir.“', '„Wieder im Sattel, was?“', '„Hast mich abgeworfen. Passiert den Besten.“'] }];
const starVon = g => g?.star && STARS.find(x => x.id === g.star);
function alsStar(g, S, neu) { // gibt einem Tourspieler die feste Figur
  Object.assign(g, { n: S.n, sn: S.sn, l: S.l, star: S.id, t: TOUR, pt: TOUR, pot: S.pot }); if (neu) { g.al = S.al; const b = S.pot - (S.al < 22 ? 14 : 7); ['s', 'd', 'ne'].forEach((k, i) => g[k] = cl(b + S.o[i], 1, 108)); } delete g.typ; delete g.mk; return g;
}
// ---------- Kaufbares ----------
const AUSR = [
  { id: 'barrel', n: 'Barrels', d: '+1 auf alle Scoring-Werte je Stufe', auf: ['t20', 'grp', 'swi', 'rhy'], st: ['Kneipendarts', 'Messing 18 g', 'Nickel-Silber', '80 % Tungsten', '90 % Tungsten', 'Handgedrehte Griffe', '95 % Tungsten', 'Maßanfertigung', 'Signature-Modell', 'Titan beschichtet', 'Meisterstück'] },
  { id: 'flight', n: 'Flights und Schäfte', d: '+1 auf alle Doppel-Werte je Stufe', auf: ['top', 'aus', 'weg', 'fin'], st: ['Plastik vom Tresen', 'Standard-Set', 'Verstärkte Flights', 'Alu-Schäfte', 'Geformte Flights', 'Carbon-Schäfte', 'Drehkopf-Schäfte', 'Windkanal-Flights', 'Eigenes Muster', 'Laborfertigung', 'Perfekte Flugbahn'] },
  { id: 'glueck', n: 'Glücksbringer', d: '+1 auf Eiskalt, Publikum und Comeback je Stufe', auf: ['dru', 'pub', 'com'], st: ['Nix dabei', 'Omas Pfennig', 'Bierdeckel vom ersten Sieg', 'Schweißband', 'Hasenpfote', 'Glückssocken', 'Alte Grubenlampe', 'Gravierter Ring', 'Erster Titelpfeil', 'Goldene Triple 20', 'Der heilige Bierdeckel'] },
  { id: 'schuh', n: 'Schuhe', d: '+2 auf Ausdauer je Stufe', auf: ['kon', 'kon'], st: ['Alte Turnschuhe', 'Neue Sohlen', 'Hallenschuhe', 'Gelkissen', 'Einlagen vom Orthopäden', 'Profi-Modell', 'Stabilsohle', 'Maßschuh', 'Bühnenschuh', 'Dämpfung deluxe', 'Wie auf Wolken'] }];
const ausrPreis = (s) => Math.round(40 * Math.pow(3.05, s) / 10) * 10;
const TRAIN = [
  { id: 'board', n: 'Trainingsboard', d: '+8 % Punkte aus Training je Stufe', st: ['Board in der Kneipe', 'Board an der Kellertür', 'Board mit Lichtring', 'Eigener Hobbykeller', 'Abwurflinie mit Laser', 'Kamerasystem', 'Trainingsraum', 'Zweite Bühne', 'Wurfanalyse', 'Akademie', 'Leistungszentrum'], pr: s => Math.round(60 * Math.pow(3, s) / 10) * 10 },
  { id: 'coach', n: 'Trainer', d: '+10 % Punkte aus Training je Stufe, kostet Wochenlohn', st: ['Kein Trainer', 'Onkel Manni', 'Kneipenlegende', 'Vereinstrainer', 'Lizenztrainer', 'Ex-Profi', 'Doppel-Spezialist', 'Mentalcoach dazu', 'Trainerduo', 'Trainerstab', 'Weltmeister-Macher'], pr: s => Math.round(90 * Math.pow(2.9, s) / 10) * 10, lohn: s => s ? Math.round(6 * Math.pow(2.35, s - 1)) : 0 }];
const LUXUS = [
  { id: 'wohn', n: 'Wohnung', st: [['Kinderzimmer', 0, 0], ['WG-Zimmer', 1500, 3], ['Zwei Zimmer mit Balkon', 9000, 7], ['Altbau im Szeneviertel', 60000, 13], ['Haus mit Dartkeller', 350000, 20], ['Villa am See', 1800000, 28], ['Anwesen mit eigener Bühne', 9000000, 36]], d: 'Mehr Energie pro Woche' },
  { id: 'auto', n: 'Fahrzeug', st: [['Fahrrad', 0, 0], ['Gebrauchter Kleinwagen', 1200, 2], ['Kombi mit Dachbox', 8000, 5], ['Sportcoupé', 55000, 11], ['Oldtimer-Cabrio', 220000, 17], ['Supersportwagen', 900000, 25], ['Privatjet', 7500000, 34]], d: 'Mehr Glanz für Werbepartner' },
  { id: 'stil', n: 'Stil', st: [['T-Shirt vom Vatertag', 0, 0], ['Eigenes Trikot', 400, 2], ['Friseurtermin mit Folgen', 3000, 4], ['Maßgeschneiderte Bühnenhemden', 25000, 9], ['Goldkette, dezent', 120000, 14], ['Armbanduhr, nicht dezent', 600000, 21], ['Eigene Modelinie', 4000000, 30]], d: 'Mehr Glanz und bessere Laune' }];
const INVEST = [
  { id: 'imbiss', n: 'Imbissbude', pr: 4000, e: 70, d: 'Pommes gehen immer' }, { id: 'kneipe', n: 'Dartkneipe', pr: 28000, e: 430, d: 'Dein altes Stammlokal' }, { id: 'laden', n: 'Dartshop', pr: 110000, e: 1550, d: 'Auch mit Versand' },
  { id: 'gym', n: 'Fitnessstudio', pr: 420000, e: 5400, d: 'Du selbst warst zweimal da' }, { id: 'haus', n: 'Mietshaus', pr: 1500000, e: 17500, d: 'Acht Parteien, ein Aufzug' }, { id: 'arena', n: 'Eventhalle', pr: 6500000, e: 72000, d: 'Hier läuft jetzt dein eigenes Turnier' }];
const invPreis = (i, s) => Math.round(i.pr * Math.pow(1.7, s)), invErtrag = (i, s) => Math.round(i.e * (s ? (Math.pow(1.5, s) - 1) / .5 : 0));

const TEAMS = [null, ['Zum Schiefen Eck', 'Thekenkraft 04', 'Bei Gerda', 'Die Letzte Runde', 'Hinterzimmer United'], ['DC Halbe Treppe', 'Kegelbahn Süd', 'Pfeilfreunde 98', 'Vereinsheim Ost', 'SV Doppelsechs'], ['Steeldart Rot-Weiß', 'Pfeilfabrik', 'Kellerkinder', 'DC Volltreffer', 'Flutlicht Darts'], ['Team Ruhrstahl', 'Nordlicht Darts', 'Adler & Söhne', 'Team Bullauge', 'Süddart'], ['Union Triple', 'Bahnhof Darts', 'Team Grubenlicht', 'Hansepfeil', 'Rheinschiene'], ['Continental Oche', 'Team Silberpfeil', 'Blackline Darts', 'Oranje Arrows', 'Team Kopenhagen'], ['Crown Arrows', 'Global Bull', 'Team Monarch', 'Apex Darts', 'Golden Oche']];
const MARKEN = [['Brause Bernd', 'Limo'], ['Matratzen Mertens', 'Betten'], ['Kabel Krause', 'Elektro'], ['Wurst Willi', 'Metzgerei'], ['Nordwind Reisen', 'Urlaub'], ['Rasant Reifen', 'Werkstatt'], ['Zack Zack Pizza', 'Lieferdienst'], ['Klarblick Optik', 'Brillen'], ['Hopfenhof', 'Alkoholfreies'], ['Turbo Tarif', 'Handy'], ['Glanzwerk', 'Uhren'], ['Volt & Co', 'Kopfhörer']];

// ---------- Karriere-Medaillen (bleiben über Karrieren hinweg) ----------
const KLEVEL = [[70, 1, 'Vereinsheld'], [75, 2, 'Regionalgröße'], [80, 3, 'Bundesligaprofi'], [85, 4, 'Tourspieler'], [90, 6, 'Major-Format'], [95, 8, 'Weltklasse'], [100, 10, 'Legende'], [105, 13, 'Unsterblich']]; // Average, Medaillen, Name
const besterAvg = G => Math.max(0, ...G.hist.filter(h => h.sp >= 10).map(h => h.avg));
const kLevel = a => KLEVEL.filter(k => a >= k[0]).length;
const ERBE = [
  { id: 'wert', n: 'Startniveau', p: [1, 1, 2, 2, 3, 3, 4, 5], t: s => `Alle Werte +${s * 2} zum Start` },
  { id: 'geld', n: 'Startgeld', p: [1, 1, 2, 2, 3], t: s => `Du beginnst mit ${[80, 500, 2000, 8000, 30000, 100000][s].toLocaleString('de-DE')} €` },
  { id: 'tal', n: 'Mehr Talente', p: [1, 2, 3, 4], t: s => `Du wählst ${5 + s} Talente` },
  { id: 'lern', n: 'Schneller lernen', p: [2, 2, 3, 3, 4], t: s => `${s * 4} % mehr Punkte aus Training und Matches` },
  { id: 'ausr', n: 'Erbstücke', p: [1, 2, 3], t: s => s ? `Ausrüstung startet auf Stufe ${s}` : 'Du startest mit Kneipendarts' },
  { id: 'ruf', n: 'Bekannter Name', p: [1, 1, 2], t: s => s ? `Start mit ${[0, 100, 250, 600][s]} Fans und Bekanntheit ${2 + s * 2}` : 'Niemand kennt dich' },
  { id: 'liga', n: 'Startliga', p: [2, 3, 4], t: s => s ? `Start bis hoch zur ${STUFEN[1 + s].n} möglich` : 'Start in der Kneipenliga' },
  { id: 'fit', n: 'Fit im Alter', p: [2, 3, 4], t: s => `Deine Werte sinken erst ab ${42 + s * 2}` }];
const neuesErbe = () => ({ m: 0, ges: 0, up: {}, k: [] });
const erbeLevel = V => Object.values(V.up).reduce((a, b) => a + b, 0);
function erbeKauf(V, id) { const e = ERBE.find(x => x.id === id), s = V.up[id] || 0; if (!e || s >= e.p.length || V.m < e.p[s]) return false; V.m -= e.p[s]; V.up[id] = s + 1; return true; }
function vererben(G, V) { // am Karriereende, genau einmal
  if (G.erbt) return G.erbt; const a = besterAvg(G), l = kLevel(a), m = l ? KLEVEL[l - 1][1] : 0; V.m += m; V.ges += m;
  V.k.unshift({ n: G.sn || G.name, a, l, m, al: G.hist[G.hist.length - 1]?.a || G.alter, ti: Object.values(G.stat.titel).reduce((x, y) => x + y, 0), wm: G.stat.titel.wm || 0 }); V.k = V.k.slice(0, 30); return G.erbt = { a, l, m };
}
// ---------- Saison ----------
const WOCHEN = 28;
const MONAT = w => ['Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember', 'Januar'][[3, 6, 9, 11, 13, 15, 17, 21, 23, 25, 27, 28].findIndex(x => w <= x)];
const ET = { 1: 'Kiel', 2: 'Antwerpen', 4: 'Graz', 5: 'Utrecht', 7: 'Hannover', 9: 'Prag', 10: 'Dortmund', 12: 'Basel', 15: 'Budapest', 17: 'Göteborg', 19: 'Mannheim', 20: 'Krakau', 23: 'Kopenhagen', 24: 'Leipzig' };
const MAJOR = { // top = wie viele über die Rangliste reinkommen
  3: { id: 'wmasters', n: 'Winter-Masters', gr: 16, top: 16, g: 100000 }, 6: { id: 'insel', n: 'Insel-Open', gr: 64, top: 64, g: 110000 }, 11: { id: 'gprix', n: 'Großer Preis', gr: 32, top: 32, g: 120000 }, 13: { id: 'land', n: 'Länderpokal', gr: 16, land: 1, g: 80000 }, 16: { id: 'sommer', n: 'Sommer-Matchplay', gr: 32, top: 32, g: 200000, lang: 1 }, 21: { id: 'champ', n: 'Champions-Trophäe', gr: 32, top: 32, g: 150000 },
  22: { id: 'em', n: 'Europameisterschaft', gr: 32, top: 32, etl: 1, g: 200000, lang: 1 }, 25: { id: 'finale', n: 'Tour-Finale', gr: 16, top: 16, g: 150000 }, 27: { id: 'wm', n: 'Weltmeisterschaft', gr: 64, top: 48, g: 1000000, wm: 1 } };
const ANTEIL = { et: { 1: 1, 2: .4, 4: .28, 8: .2, 16: .13, 32: .067 }, m: { 1: 1, 2: .45, 4: .25, 8: .14, 16: .08, 32: .05, 64: .02 }, wm: { 1: 1, 2: .4, 4: .2, 8: .1, 16: .06, 32: .035, 64: .015 } };
const RUNDE = { 64: 'Erste Runde', 32: 'Runde der letzten 32', 16: 'Achtelfinale', 8: 'Viertelfinale', 4: 'Halbfinale', 2: 'Finale' };
function spielplan(ids) { // doppelte Runde für 12
  const a = [...ids], n = a.length, R = [];
  for (let r = 0; r < n - 1; r++) { const x = []; for (let i = 0; i < n / 2; i++) x.push(r % 2 ? [a[i], a[n - 1 - i]] : [a[n - 1 - i], a[i]]); R.push(x); a.splice(1, 0, a.pop()); }
  return [...R, ...R.map(x => x.map(([p, q]) => [q, p]))];
}
function neueKarriere(c, up = {}) {
  const G = { v: 6, abs: {}, serie: 0, tal: [...c.staerken], spaet: [], duell: {}, name: c.name, sn: c.sn, ort: c.ort, look: c.look, alter: 16, jahr: 2027, saison: 1, woche: 1, stufe: 1, k: {}, sp: 10, geld: 80, energie: 100, laune: 70, ruf: 2, fans: 12, bez: { manager: 32, kollegen: 32, familie: 62, partner: 0 }, p: null, ausr: { barrel: 0, flight: 0, glueck: 0, schuh: 0 }, tr: { board: 0, coach: 0 }, lux: { wohn: 0, auto: 0, stil: 0 }, inv: {}, spons: [], angebote: [], team: { n: pick(TEAMS[1]), lohn: 25, saisons: 1 }, stat: { sp: 0, si: 0, m180: 0, hi: 0, best: 0, avg: 0, titel: {}, neun: 0, verdient: 0 }, med: {}, hist: [], ev: {}, zust: null, buch: [], wd: 0, trz: 0 };
  for (const w of WERTE) G.k[w.id] = ri(4, 7) + (c.staerken.includes(w.id) ? 5 : 0);
  const u = id => up[id] || 0; G.erbe = { ...up }; for (const w of WERTE) G.k[w.id] += u('wert') * 2; G.geld = [80, 500, 2000, 8000, 30000, 100000][u('geld')];
  if (u('ausr')) for (const a of AUSR) G.ausr[a.id] = u('ausr'); if (u('ruf')) { G.ruf = 2 + u('ruf') * 2; G.fans = [0, 100, 250, 600][u('ruf')]; }
  G.stufe = cl(c.liga || 1, 1, 1 + u('liga')); G.team = { n: pick(TEAMS[G.stufe]), lohn: STUFEN[G.stufe].lohn, saisons: 1 };
  weltNeu(G); saisonStart(G); return G;
}
const lebt = (G, k) => (G.lebt || []).reduce((s, x) => s + (x.e[k] || 0), 0); // laufende Alltagsentscheidungen
const lernBonus = G => 1 + (G.erbe?.lern || 0) * .04 + lebt(G, 'sp') / 100, fit = G => (G.erbe?.fit || 0) * 2;
function weltNeu(G) {
  G.welt = []; for (let t = 1; t <= TOUR; t++) for (let i = 0; i < soll(G, t); i++) G.welt.push(neuerGegner(t));
  G.starN = 6; G.welt.filter(g => g.t === TOUR).slice(0, 6).forEach((g, i) => alsStar(g, STARS[i], true));
  G.rl = {}; G.woche = 1; for (let w = 1; w <= WOCHEN; w++) { G.woche = w; tourWoche(G); } rlWechsel(G); // ein Jahr Tour vorspielen, damit die Rangliste steht
}
const soll = (G, t) => (t === TOUR ? TOURG : 12) - (t === G.stufe ? 1 : 0);
function rlWechsel(G) { const n = {}; for (const [id, x] of Object.entries(G.rl)) if (id === 'ich' ? G.stufe === TOUR : G.welt.some(g => g.id === id)) n[id] = { v: x.l, l: 0, e: 0 }; G.rl = n; }
function saisonStart(G) {
  G.woche = 1; G.tur = null; G.wmQ = false; G.qs = false; G.tab = {}; G.plan = null; G.rnd = 0; G.news = []; G.halb = false;
  if (G.stufe < TOUR) { const ids = ['ich', ...G.welt.filter(g => g.t === G.stufe).map(g => g.id)].sort(() => rnd() - .5); ids.forEach(i => G.tab[i] = { p: 0, s: 0, n: 0, lp: 0, lm: 0 }); G.plan = spielplan(ids); }
  plStart(G);
  G.sst = { k0: { ...G.k }, mo: {}, sp: 0, si: 0, m180: 0, avg: 0, titel: [], geld0: G.geld }; G.energie = Math.max(G.energie, 85);
}
// ---------- Tour und Ranglisten ----------
const rlWert = (G, id) => { const x = G.rl[id]; return x ? x.v * (1 - (G.woche - 1) / 27) + x.l : 0; };
const tourIds = G => [...G.welt.filter(g => g.t === TOUR).map(g => g.id), ...(G.stufe === TOUR ? ['ich'] : [])];
function rangliste(G, et) { const f = et ? id => G.rl[id]?.e || 0 : id => rlWert(G, id); return tourIds(G).map(id => ({ id, g: Math.round(f(id)) })).sort((a, b) => b.g - a.g || (gegner(G, b.id) ? gStark(gegner(G, b.id)) : 0) - (gegner(G, a.id) ? gStark(gegner(G, a.id)) : 0)); }
const meinRang = (G, et) => { const i = rangliste(G, et).findIndex(x => x.id === 'ich'); return i < 0 ? 0 : i + 1; };
function setzen(ids) { // gesetzte Spieler treffen spät aufeinander, der Rest wird gelost
  const n = ids.length; let o = [0]; while (o.length < n) o = o.flatMap(x => [x, o.length * 2 - 1 - x]);
  const k = n / 4 | 0, rest = ids.slice(k).sort(() => rnd() - .5), a = [...ids.slice(0, k), ...rest]; return o.map(i => a[i]);
}
function tourTermin(G, w) { if (ET[w]) return { id: 'et', n: 'European Tour ' + ET[w], gr: 32, top: 32, g: 30000, art: 'et', st: TOUR }; if (w === 28) w = 27; const m = MAJOR[w]; return m ? { ...m, art: m.wm ? 'wm' : 'm', st: TOUR, major: 1 } : null; }
function tourFeld(G, T, mitMir) {
  let r = rangliste(G, T.etl).map(x => x.id).filter(x => x !== 'ich' || mitMir);
  if (mitMir) { const drin = r.slice(0, T.gr).includes('ich'); if (!drin) { r = r.filter(x => x !== 'ich'); r.splice(T.gr - 1, 0, 'ich'); } }
  while (r.length < T.gr) { const b = G.welt.filter(g => g.t === TOUR - 1 && !r.includes(g.id)).sort((a, b) => gStark(b) - gStark(a))[0]; r.push(b.id); }
  return setzen(r.slice(0, T.gr));
}
const finde = (G, T, id) => gegner(G, id) || T.extra?.[id];
function auszahlen(G, T, id, n) { if (!T.art) return; const g = Math.round(T.g * ANTEIL[T.art][n]); const x = G.rl[id] = G.rl[id] || { v: 0, l: 0, e: 0 }; if (!T.land) { x.l += g; if (T.art === 'et') x.e += g; } }
function rundeAndere(G, T) { // spielt alle Partien ohne mich, gibt Sieger zurück
  const w = [], n = T.feld.length; for (let i = 0; i < n; i += 2) { const p = T.feld[i], q = T.feld[i + 1]; if (p === 'ich' || q === 'ich') { w.push('ich'); continue; } const s = rnd() < pSieg(gStark(finde(G, T, p)), gStark(finde(G, T, q)), 4) ? [p, q] : [q, p]; w.push(s[0]); auszahlen(G, T, s[1], n); if (n === 2) auszahlen(G, T, s[0], 1); }
  feldNeu(T, w);
}
const feldNeu = (T, w) => { T.feld = w; if (T.baum) T.baum.push([...w]); };
function turnierZuEnde(G, T) { while (T.feld.length > 1) rundeAndere(G, T); T.sieger = T.feld[0]; const g = finde(G, T, T.sieger); if (T.art && g) G.news = [...(G.news || []), [T.n, g.n, g.l]].slice(-8); }
function tourWoche(G) { // Tour läuft weiter, auch wenn ich nicht dabei bin
  if (G.woche === 27) return; const T = tourTermin(G, G.woche); if (!T) return;
  if (T.land) return; T.feld = tourFeld(G, T, false); turnierZuEnde(G, T); if (T.wm) G.weltm = finde(G, T, T.sieger)?.n;
}
const gegner = (G, id) => G.welt.find(g => g.id === id);
const wert = (G, id) => { let l = G.k[id]; for (const a of AUSR) l += a.auf.filter(x => x === id).length * G.ausr[a.id]; l += lebt(G, WERTE.find(w => w.id === id).g); return l - (G.zust?.auf?.includes(id) ? G.zust.m : 0); };
const gruppe = (G, g) => { const a = WERTE.filter(w => w.g === g); return a.reduce((s, w) => s + wert(G, w.id), 0) / a.length; };
const staerke = G => Math.pow(Math.max(1, gruppe(G, 's')), .42) * Math.pow(Math.max(1, gruppe(G, 'd')), .38) * Math.pow(Math.max(1, gruppe(G, 'n')), .2);
const glanz = G => cl(Math.round(LUXUS.reduce((s, l) => s + l.st[G.lux[l.id]][2], 0) * .55 + G.ruf * .45), 0, 100);
const tabelle = G => Object.entries(G.tab).map(([id, t]) => ({ id, ...t })).sort((a, b) => b.p - a.p || (b.lp - b.lm) - (a.lp - a.lm) || b.lp - a.lp);
function turnierDieseWoche(G, w = G.woche) { // mein Turnier in dieser Woche, sonst null
  const s = G.stufe, S = STUFEN[s], mk = (id, n, gr, f, x) => ({ id, n, gr, f, st: s, ...x });
  if (w >= 27 && !(w === 28 && !G.tur) && (G.wmQ || (s === TOUR && meinRang(G) <= 48))) return tourTermin(G, 27);
  if (s === TOUR) {
    if (w === 26 && meinRang(G) > 48) return mk('wmq', 'WM-Qualifikation', 16, 2, { wmq: 1 });
    if (w >= 27) return null; const T = tourTermin(G, w); if (!T) return null;
    if (T.id === 'et') return { ...T, quali: meinRang(G) > 32 };
    if (T.land) return meinRang(G) <= 32 || G.ruf >= 50 ? T : null;
    return meinRang(G, T.etl) <= T.top ? T : null;
  }
  if (w === 6) return mk('pokal', S.pokal, 16, 6); if (w === 12) return mk('open', 'Offene Meisterschaft', 16, 9);
  if (w === 18) return s >= 4 ? mk('dm', 'Deutsche Meisterschaft', 16, 12) : mk('kirmes', 'Kirmesturnier', 16, 8);
  if (w === 25) return s >= 5 ? mk('wmq', 'WM-Qualifikation', 16, 4, { wmq: 1 }) : mk('herbst', 'Herbstpokal', 16, 8);
  if (w === 27) return mk('weih', 'Weihnachtsturnier', 16, 8);
  if (w === 28 && s === TOUR - 1) return mk('qs', 'Qualifikationsturnier zur Tour', 16, 3, { qs: 1 });
  return null;
}
const ligaWoche = w => ![6, 12, 18, 25, 27, 28].includes(w);
function freiGrund(G) {
  const T = tourTermin(G, G.woche); if (G.stufe < TOUR) return 'Neujahr. Die Liga macht Pause, und du hast das Board für dich.';
  if (!T) return G.woche === 26 ? 'Letzte Pause vor der Weltmeisterschaft.' : 'Kein Turnier in dieser Woche. Zeit zum Trainieren oder Ausruhen.';
  if (T.wm) return G.woche === 28 ? 'Die WM läuft, aber ohne dich.' : 'Für die WM reicht dein Ranglistenplatz nicht. Die besten 48 sind dabei.';
  if (T.land) return 'Für den Länderpokal wurden andere nominiert. Die besten 32 der Rangliste haben gute Karten.';
  return `${T.n}: Du bist nicht qualifiziert. Dabei sind die besten ${T.top} der ${T.etl ? 'Tour-Wertung' : 'Weltrangliste'}, du stehst auf Platz ${meinRang(G, T.etl)}.`;
}
function meinSpieler(G) { const k = {}; for (const w of WERTE) k[w.id] = Math.max(1, wert(G, w.id)); return { n: G.name, sn: G.sn, k, fs: fsVon(G.k), mensch: true, energie: G.energie, basis: .94 + G.laune * .0009 }; }
const alsSpieler = g => ({ n: g.n, sn: g.sn, l: g.l, k: gKoennen(g), fs: fsVon(gKoennen(g)), basis: g.typ === 'wu' ? .89 + rnd() * .21 : .97 + rnd() * .05 });
const pSieg = (a, b, l = 3) => 1 / (1 + Math.exp(-(a - b) / (8.5 - l * .5)));
function naechstesSpiel(G) {
  const pl = plPartie(G); if (pl) return pl;
  const T = G.tur?.feld?.includes('ich') ? G.tur : turnierDieseWoche(G);
  if (T) {
    if (!G.tur) turnierStart(G, T); const t = G.tur, n = t.feld.length, s = STUFEN[t.st];
    if (t.quali) { const g = gegner(G, t.qg); return { art: 'turnier', T: t, runde: 'Qualifikation', g, o: { legs: 6, halle: .06, start: 501 } }; }
    const i = t.feld.indexOf('ich'), g = finde(G, t, t.feld[i ^ 1]);
    const o = t.wm ? { sets: n > 8 ? 3 : n > 2 ? 4 : 5, legs: 3, klar: n <= 32 ? 'satz' : '' } : t.id === 'gprix' ? { sets: n > 16 ? 2 : n > 4 ? 3 : n > 2 ? 4 : 5, legs: 3, ein: 'd' } : t.art ? { legs: (t.lang ? 8 : 6) + (n <= 4 ? 1 : 0) + (n === 2 ? 1 : 0) } : { legs: s.legs + (n <= 4 ? 1 : 0) + (n === 2 ? 1 : 0) };
    return { art: 'turnier', T: t, runde: RUNDE[n], g, o: { ...o, ...(t.id === 'sommer' ? { klar: 'immer' } : t.id === 'kirmes' ? { aus: 'm' } : t.id === 'pokal' && t.st === 1 ? { aus: 's' } : {}), halle: t.wm ? .2 : t.major ? .16 : s.halle + (n === 2 ? .02 : 0), start: t.st <= 1 ? 301 : 501 } };
  }
  if (G.stufe === TOUR || !ligaWoche(G.woche)) return { art: 'frei', grund: freiGrund(G) };
  if (!G.plan?.[G.rnd]) return { art: 'frei', grund: 'Kein Spieltag in dieser Woche.' };
  const m = G.plan[G.rnd].find(x => x.includes('ich')), g = gegner(G, m[0] === 'ich' ? m[1] : m[0]), s = STUFEN[G.stufe];
  return { art: 'liga', g, spieltag: G.rnd + 1, o: { legs: s.legs, halle: s.halle, start: G.stufe === 1 ? 301 : 501 } };
}
function turnierStart(G, T) {
  let f = [], extra = {};
  if (T.land) { for (const l of [...Object.keys(LAND).filter(l => l !== 'DE'), 'EN', 'NL', 'SC', 'WA', 'BE']) { const g = neuerGegner(TOUR); g.l = l; g.n = pick(LAND[l][2]) + ' ' + frisch(LAND[l][3]); extra[g.id] = g; f.push(g.id); } f.sort(() => rnd() - .5); f = f.slice(0, 15); f.push('ich'); f.sort(() => rnd() - .5); }
  else if (T.art) { f = tourFeld(G, T, true); }
  else {
    const kand = G.welt.filter(g => T.qs || T.wmq ? (g.t === T.st && g.t < TOUR) || (T.st === TOUR && g.t === TOUR - 1) || g.t === Math.min(T.st, 6) - 1 : g.t === T.st || (g.t === T.st + 1 && g.t < TOUR && gStark(g) < STUFEN[T.st].b[1] + 5) || g.t === T.st - 1).sort((a, b) => gStark(b) - gStark(a));
    f = kand.slice(0, T.gr - 1).map(g => g.id); while (f.length < T.gr - 1) { const g = neuerGegner(T.st); extra[g.id] = g; f.push(g.id); }
    if (!T.qs) f = f.map(id => { const a = extra[id] || gegner(G, id); if (extra[id] || a.star || rnd() < .4) return id; const g = neuerGegner(a.t, false, gStark(a)); extra[g.id] = g; return g.id; }); // Gäste aus anderen Ligen, gleich stark wie die Ersetzten
    f.push('ich'); f.sort(() => rnd() - .5);
  }
  G.tur = { ...T, feld: f, extra, weg: [], baum: [[...f]] };
  if (!T.art && !T.qs && !T.wmq && G.stufe < TOUR && T.gr === 16 && G.rnd >= 3 && tabelle(G).findIndex(x => x.id === 'ich') < 4) { rundeAndere(G, G.tur); G.tur.gesetzt = true; G.tur.baum = [[...G.tur.feld]]; } // Setzliste: die ersten vier der Tabelle steigen im Viertelfinale ein
  if (T.quali) { const r = rangliste(G).slice(32).filter(x => x.id !== 'ich' && !f.includes(x.id)); G.tur.qg = pick(r).id; }
}
const praemie = (G, T, n) => T.art ? Math.round(T.g * ANTEIL[T.art][n]) : Math.round(STUFEN[T.st].sieg * T.f * { 1: 2, 2: 1, 4: .4, 8: .2, 16: .1 }[n]); // n = Feldgröße beim Aus, 1 = Sieg

// ---------- Premier League: die besten 8 der Weltrangliste, 7 Spieltage, dann Finalabend ----------
const PLW = [2, 4, 5, 7, 8, 9, 10], PLF = 12, PLG = { sieg: 10000, 1: 300000, 2: 150000, 4: 90000, 8: 50000 };
function plStart(G) { const ids = rangliste(G).slice(0, 8).map(x => x.id); G.pl = { ids: [...ids], tab: Object.fromEntries(ids.map(i => [i, { p: 0, s: 0, n: 0, lp: 0, lm: 0 }])), plan: spielplan([...ids].sort(() => rnd() - .5)).slice(0, 7), n: 0, feld: null, sieger: null }; }
const plTab = G => Object.entries(G.pl.tab).map(([id, t]) => ({ id, ...t })).sort((a, b) => b.p - a.p || (b.lp - b.lm) - (a.lp - a.lm) || b.lp - a.lp);
const plDabei = G => !!G.pl?.ids.includes('ich');
function plPartie(G) { // mein offenes Spiel in dieser Woche
  if (!plDabei(G)) return null; const P = G.pl, i = PLW.indexOf(G.woche); let g, runde, n = 0;
  if (i >= 0 && P.n === i) { const m = P.plan[i].find(x => x.includes('ich')); g = gegner(G, m[0] === 'ich' ? m[1] : m[0]); runde = `Abend ${i + 1} von 7`; }
  else if (G.woche === PLF && P.feld?.includes('ich') && P.feld.length > 1) { n = P.feld.length; g = gegner(G, P.feld[P.feld.indexOf('ich') ^ 1]); runde = RUNDE[n]; }
  return g ? { art: 'pl', g, runde, n, o: { legs: n ? 8 : 6, halle: .16, start: 501 } } : null;
}
function plEintrag(P, a, b, la, lb) { for (const [x, m, n] of [[P.tab[a], la, lb], [P.tab[b], lb, la]]) { x.lp += m; x.lm += n; if (m > n) { x.s++; x.p += 2; } else x.n++; } }
const plSim = (G, a, b) => rnd() < pSieg(gStark(gegner(G, a)), gStark(gegner(G, b)), 5);
function plAbend(G) { // übrige Partien des Abends
  const P = G.pl; for (const [a, b] of P.plan[P.n]) if (a !== 'ich' && b !== 'ich') { const v = ri(1, 5); plSim(G, a, b) ? plEintrag(P, a, b, 6, v) : plEintrag(P, a, b, v, 6); }
  if (++P.n === 7) { const t = plTab(G).map(x => x.id); P.feld = [t[0], t[3], t[1], t[2]]; }
}
function plRunde(G, ich) { const P = G.pl, w = []; for (let i = 0; i < P.feld.length; i += 2) { const a = P.feld[i], b = P.feld[i + 1]; w.push(a === 'ich' || b === 'ich' ? (ich ? 'ich' : a === 'ich' ? b : a) : plSim(G, a, b) ? a : b); } P.feld = w; if (w.length === 1) { P.sieger = w[0]; const g = gegner(G, w[0]); if (g) G.news = [...(G.news || []), ['Premier League', g.n, g.l]].slice(-8); } }
function plWoche(G) { // läuft am Wochenende weiter, wenn ich nicht (mehr) dabei bin
  const P = G.pl; if (!P || P.fehlt) return; const i = PLW.indexOf(G.woche); if (i >= 0 && P.n === i && !plDabei(G)) plAbend(G);
  if (G.woche === PLF && P.feld) { let k = 0; while (P.feld.length > 1 && !P.feld.includes('ich') && k++ < 3) plRunde(G); }
}
// ---------- Beziehungen: vier Stufen, nichts sinkt von allein ----------
const BEZ_AB = [0, 30, 60, 90], BEZ_N = ['Okay', 'Gut', 'Eng', 'Unzertrennlich'], BEZ_MIN = 10, BEZ_VON_SELBST = 72;
const bStufe = (G, k) => k === 'partner' && !G.p ? -1 : BEZ_AB.filter(x => G.bez[k] >= x).length - 1;
const bWert = (G, k, a) => { const s = bStufe(G, k); return s < 0 ? 0 : a[s]; };
const BVOR = { familie: [2, 4, 6, 9], kollegen: [0, 5, 10, 16], manager: [0, 10, 20, 35], partner: [1, 3, 5, 8] }; // Energie pro Woche, % Trainingspunkte, % Vertrag, Laune
const waechst = (G, k, v) => { if (k === 'partner' && !G.p) return; if (G.bez[k] < BEZ_VON_SELBST) G.bez[k] = Math.min(BEZ_VON_SELBST, G.bez[k] + v); };
function bezEffekt(G, k, v) { // Zusagen verbinden, Absagen zählen erst ab der dritten hintereinander
  if (k === 'partner' && !G.p) return; G.abs = G.abs || {}; if (v > 0) { G.bez[k] = Math.min(100, G.bez[k] + v * (G.bez[k] >= BEZ_AB[2] ? .6 : 1)); G.abs[k] = 0; return; }
  G.abs[k] = (G.abs[k] || 0) + 1; if (G.abs[k] >= 3) G.bez[k] = Math.max(Math.min(BEZ_MIN, G.bez[k]), G.bez[k] - 6);
}
function beistand(G, N, M) { // kleine Hilfen im Match, gibt den Satz dazu zurück
  const p = (k, a) => rnd() < bWert(G, k, a);
  if (N.runde === 'Finale' && p('familie', [0, .5, .8, 1])) { const m = bWert(G, 'familie', [0, 3, 5, 8]); for (const k of ['dru', 'pub', 'com']) M.P[0].k[k] += m; return 'Papa sitzt in Reihe eins. Du wirst ganz ruhig.'; }
  if (p('kollegen', [0, .06, .12, .2])) { const m = bWert(G, 'kollegen', [0, 6, 8, 11]), k = pick(['ne', 'd']); for (const w of WERTE) if (w.g === (k === 'd' ? 'd' : 'n')) M.P[1].k[w.id] = Math.max(1, M.P[1].k[w.id] - m); return k === 'd' ? 'Tipp vom Kollegen: {g} lässt heute viele Doppel liegen.' : 'Tipp vom Kollegen: {g} wird schnell nervös, wenn es eng wird.'; }
  return '';
}
function nachklang(G, R, win, bitter) { // Teamchef und Beziehung nach dem Match
  G.serie = win ? Math.max(0, G.serie || 0) + 1 : 0; const j = G.saison * 28 + G.woche;
  if (win) { waechst(G, 'manager', .9); if (G.serie >= 4 && j - (G.praem || -99) >= 6 && bStufe(G, 'manager') >= 1) { const g = Math.round(einheit(G) * bWert(G, 'manager', [0, .8, 1.4, 2.5])); G.praem = j; G.geld += g; G.stat.verdient += g; R.bez = ['praemie', g, G.serie]; } }
  else if (bitter && j - (G.trost || -99) >= 6 && rnd() < bWert(G, 'partner', [.15, .3, .5, .8])) { G.trost = j; G.laune = cl(G.laune + 6, 0, 100); G.energie = cl(G.energie + 5, 0, 100); R.bez = ['trost']; }
}
// ---------- Nach dem Spiel ----------
function add(G, e) { // Effekte
  for (const [k, v] of Object.entries(e || {})) {
    if (k === 'geld') G.geld += v; else if (k === 'lohn') G.geld += Math.round(v * einheit(G)); else if (k === 'sp') G.sp += Math.round(v * STUFEN[G.stufe].sp / 9);
    else if (k === 'energie' || k === 'laune' || k === 'ruf') G[k] = cl(G[k] + v, 0, 100);
    else if (k === 'fansp') G.fans = Math.max(0, Math.round(G.fans * (1 + v / 100) + Math.sign(v) * 3));
    else if (k === 'ab') bezEffekt(G, v, -1); else if (k in G.bez) bezEffekt(G, k, v);
    else if (k === 'zust') G.zust = { ...v, m: Math.max(1, Math.round(v.auf.reduce((a, x) => a + G.k[x], 0) / v.auf.length * .1)) }; // 10 % des eigenen Könnens
     else if (k === 'wert') G.k[v[0]] = Math.min(MAXW, G.k[v[0]] + v[1]); else if (k === 'spaeter') (G.spaet = G.spaet || []).push({ id: v[0], w: G.saison * WOCHEN + G.woche + v[1] });
  }
}
const einheit = G => STUFEN[G.stufe].lohn; // Geldbeträge in Ereignissen wachsen mit der Liga
const satt = G => Math.max(0, 1 - G.fans / [0, 300, 900, 3000, 9000, 30000, 120000, 7000000][G.stufe]);
function rufGewinn(G, basis) { const deckel = [0, 7, 13, 21, 31, 43, 57, 100][G.stufe]; return basis > 0 ? basis * cl((deckel - G.ruf) / deckel + .15, .05, 1) : basis; }
// ---------- Sofortaufstieg nach der Hinrunde ----------
const HALB = 11; // Spieltage der Hinrunde
function spieltagAndere(G, t) { // alle Partien des Spieltags ohne mich
  const legs = STUFEN[t].legs;
  for (const [p, q] of G.plan[G.rnd]) if (p !== 'ich' && q !== 'ich') { const w = rnd() < pSieg(gStark(gegner(G, p)), gStark(gegner(G, q)), legs) ? [p, q] : [q, p], v = ri(0, legs - 1); const x = G.tab[w[0]], y = G.tab[w[1]]; x.p += 2; x.s++; y.n++; x.lp += legs; x.lm += v; y.lp += v; y.lm += legs; }
}
function sprungReif(G) { // einmal je Saison geprüft, sobald die Hinrunde gespielt ist
  if (G.stufe >= TOUR - 1 || G.halb || G.rnd < HALB) return false; G.halb = true; if (G.rnd > HALB + 6) return false;
  return tabelle(G).findIndex(x => x.id === 'ich') < 2; // wer auf einem Aufstiegsplatz steht, darf sofort hoch
}
const ligaSchnitt = (G, t) => { const a = G.welt.filter(g => g.t === t); return a.reduce((s, g) => s + gStark(g), 0) / a.length; };
function sprung(G) { // übernimmt mitten in der Saison den Platz eines Spielers aus dem Mittelfeld der höheren Liga
  const alt = G.stufe, neu = alt + 1, ids = G.welt.filter(g => g.t === neu).map(g => g.id).sort(() => rnd() - .5), n = G.rnd;
  G.tab = {}; ids.forEach(i => G.tab[i] = { p: 0, s: 0, n: 0, lp: 0, lm: 0 }); G.plan = spielplan(ids); for (G.rnd = 0; G.rnd < n;) { spieltagAndere(G, neu); G.rnd++; }
  const x = gegner(G, tabelle(G)[6].id); G.tab.ich = G.tab[x.id]; delete G.tab[x.id]; G.plan = G.plan.map(R => R.map(P => P.map(i => i === x.id ? 'ich' : i))); x.t = alt; G.stufe = neu; G.tur = null;
  const geld = Math.round(STUFEN[alt].meister * .5); G.geld += geld; G.stat.verdient += geld; G.ruf = cl(G.ruf + 2, 0, 100); G.laune = cl(G.laune + 10, 0, 100);
  G.team = { n: pick(TEAMS[neu]), lohn: Math.max(G.team.lohn, Math.round(STUFEN[neu].lohn * .9 * (.7 + G.ruf / 130))), saisons: 1 }; return { x, geld, platz: tabelle(G).findIndex(q => q.id === 'ich') + 1 };
}
function nachSpiel(G, N, M) {
  const win = M.sieger === 0, S = M.st[0], a = M.avg(0), b = M.avg(1), T = N.T, st = STUFEN[T ? T.st : G.stufe];
  const note = cl(5.6 + (a - b) / 7 + (win ? 1.3 : -.4) + (M.gl[0] - M.gl[1]) * .12 + S.m180 * .15 + (M.quote(0) - 30) / 60, 2, 10);
  const R = { win, note: Math.round(note * 10) / 10, zeilen: [] }; const n = T ? T.feld.length : 0;
  G.energie = M.P[0].energie; G.stat.sp++; G.sst.sp++; G.stat.avg += (a - G.stat.avg) / G.stat.sp; G.sst.avg += (a - G.sst.avg) / G.sst.sp;
  if (win) { G.stat.si++; G.sst.si++; } G.stat.m180 += S.m180; G.sst.m180 += S.m180; G.stat.hi = Math.max(G.stat.hi, S.hi); if (S.best && (!G.stat.best || S.best < G.stat.best)) G.stat.best = S.best; if (S.best === 9) G.stat.neun++;
  let sp = st.sp * (.55 + note / 12) * (win ? 1.2 : 1) * (T ? T.art ? 1.15 : .75 : 1); sp = Math.round(sp * lernBonus(G)); G.sp += sp; R.sp = sp;
  let ruf = win ? (T ? 1.3 : .9) : -.25; ruf = rufGewinn(G, ruf * (note / 7)); let geld = 0;
  const Z = G.zst = G.zst || { dv: 0, dt: 0, m140: 0, m100: 0, hf: 0, dop: {} }; Z.dv += S.dv; Z.dt += S.dt; Z.m140 += S.m140 + S.m180; Z.m100 += S.m100 + S.m140 + S.m180; Z.hf += S.hf || 0; for (const [k, v] of Object.entries(S.dop || {})) { const d = Z.dop[k] = Z.dop[k] || [0, 0]; d[0] += v[0]; d[1] += v[1]; }
  const BI = G.bil = G.bil || {}, bk = N.g.star || N.g.id, be = BI[bk] = BI[bk]?.n === N.g.n ? BI[bk] : { n: N.g.n, l: N.g.l, s: 0, v: 0 }; if (!be.s && !be.v) { const a = N.g.star ? G.duell[N.g.star] : N.g.du; if (a) { be.s = a[0]; be.v = a[1]; } } be[win ? 's' : 'v']++; be.w = G.saison * 100 + G.woche; const bl = Object.entries(BI); if (bl.length > 160) for (const [k] of bl.sort((a, b) => (a[1].s + a[1].v) * 50 + a[1].w - (b[1].s + b[1].v) * 50 - b[1].w).slice(0, 30)) if (k !== bk) delete BI[k];
  if (!N.g.star) { N.g.du = N.g.du || [0, 0]; N.g.du[win ? 0 : 1]++; }
  if (N.g.star) { const d = G.duell[N.g.star] = G.duell[N.g.star] || [0, 0]; d[win ? 0 : 1]++; d[2] = win ? 1 : 0; }
  if (N.art === 'pl') {
    const P = G.pl; R.pl = true; G.energie = cl(G.energie + 12, 0, 100);
    if (!N.n) { plEintrag(P, 'ich', N.g.id, M.gl[0], M.gl[1]); geld = win ? PLG.sieg : 0; plAbend(G); const pz = plTab(G).findIndex(x => x.id === 'ich') + 1; R.plPlatz = pz; if (P.n === 7 && pz > 4) { geld += PLG[8]; R.plAus = true; } else if (P.n === 7) R.plFinale = true; }
    else { plRunde(G, win); if (!win) { geld = PLG[N.n]; R.plAus = true; if (P.feld.length > 1) plRunde(G); } else if (N.n === 2) { geld = PLG[1]; R.titel = 'Premier League'; G.stat.titel.pl = (G.stat.titel.pl || 0) + 1; G.sst.titel.push('Premier League'); ruf += rufGewinn(G, 8); G.laune = cl(G.laune + 20, 0, 100); G.fans = Math.round(G.fans * (1 + .3 * satt(G))); } }
  } else if (N.art === 'liga') {
    geld = win ? st.sieg : Math.round(st.sieg * .25);
    const t = G.tab.ich, u = G.tab[N.g.id]; for (const [x, y, i] of [[t, u, 0], [u, t, 1]]) { x.lp += M.gl[i]; x.lm += M.gl[1 - i]; if (M.sieger === i) { x.s++; x.p += 2; } else x.n++; }
    spieltagAndere(G, G.stufe);
    G.rnd++;
  } else if (T.quali) {
    if (win) { T.quali = false; T.weg.push(['Qualifikation', N.g.n]); G.energie = cl(G.energie + 10, 0, 100); } else { R.aus = true; rauswurf(G, T); }
  } else {
    if (!win) { geld = praemie(G, T, n); auszahlen(G, T, 'ich', n); R.aus = true; T.feld[T.feld.indexOf('ich')] = N.g.id; const i = T.feld.indexOf(N.g.id); const p = i & ~1; T.feld.splice(p, 2, N.g.id); // Gegner zieht weiter
      const rest = [...T.feld.slice(0, p), ...T.feld.slice(p + 1)]; T.feld = rest; andereNach(G, T, n, p / 2, N.g.id); }
    else {
      auszahlen(G, T, N.g.id, n); rundeAndere(G, T); G.energie = cl(G.energie + 14, 0, 100);
      if (T.qs && n === 4) { G.qs = true; R.karte = true; } if (T.wm && n === 16 && G.stufe < TOUR) { G.qs = true; R.karte = true; }
      if (n === 2) { geld = praemie(G, T, 1); auszahlen(G, T, 'ich', 1); R.titel = T.n; T.sieger = 'ich'; G.stat.titel[T.id] = (G.stat.titel[T.id] || 0) + 1; G.sst.titel.push(T.n); ruf += rufGewinn(G, T.wm ? 14 : T.major ? 7 : 3 + T.st * .3); G.laune = cl(G.laune + 20, 0, 100); G.fans = Math.round(G.fans * (1 + (T.wm ? .5 : .15) * satt(G))) + 20; if (T.wmq) { G.wmQ = true; R.wmq = true; } if (T.wm) G.weltm = G.name; }
      else if (T.wm && n === 16) R.pause = true;
    }
  }
  G.ruf = cl(G.ruf + ruf, 0, 100); G.geld += geld; G.stat.verdient += geld; R.geld = geld;
  const f = Math.round((win ? 1 : .2) * (2 + G.fans * .02 * satt(G) * (note / 6)) * (T ? 1.4 : 1)); G.fans += f; R.fans = f;
  G.laune = cl(G.laune + (win ? 5 : -5), 0, 100); nachklang(G, R, win, !!T || M.gl[1] - M.gl[0] <= 1 || G.serie === 0);
  R.fertig = N.art === 'liga' || R.aus || (R.titel && !R.pl) || R.pause; merke(G, N, M, R); medaillen(G, R); return R;
}
function andereNach(G, T, n, platz, id) { // meine Partie ist entschieden, der Rest der Runde und des Turniers läuft
  const w = []; for (let i = 0, k = 0; k < n / 2; k++) { if (k === platz) { w.push(id); continue; } const p = T.feld[i], q = T.feld[i + 1]; i += 2; const s = rnd() < pSieg(gStark(finde(G, T, p)), gStark(finde(G, T, q)), 4) ? [p, q] : [q, p]; w.push(s[0]); auszahlen(G, T, s[1], n); if (n === 2) auszahlen(G, T, s[0], 1); }
  feldNeu(T, w); if (n === 2) auszahlen(G, T, id, 1); turnierZuEnde(G, T); if (T.wm) G.weltm = finde(G, T, T.sieger)?.n;
}
function rauswurf(G, T) { const i = T.feld.indexOf('ich'); T.feld[i] = T.qg; if (T.baum) T.baum[0][i] = T.qg; turnierZuEnde(G, T); }
const trainPunkte = (G, h) => Math.round(STUFEN[G.stufe].sp * [.3, .62, 1.05][h] * (1 + G.tr.board * .08 + G.tr.coach * .1) * .92 * (1 + bWert(G, 'kollegen', BVOR.kollegen) / 100) * lernBonus(G));
const TRAINE = [14, 26, 40];
function trainieren(G, h) {
  if (G.energie < TRAINE[h]) return null; G.energie -= TRAINE[h]; const p = trainPunkte(G, h); G.sp += p; G.trz = (G.trz || 0) + 1; waechst(G, 'kollegen', .6 + h * .3); let v = null;
  return { p, v };
}
function steigern(G, id, mal = 1) { let n = 0; while (mal-- > 0 && G.k[id] < MAXW && G.sp >= preis(G, id)) { G.sp -= preis(G, id); G.k[id]++; n++; } return n; }
const regen = G => 46 + G.lux.wohn * 3 + bWert(G, 'familie', BVOR.familie) + (G.laune > 70 ? 4 : 0);
function wochenGeld(G) {
  const z = [['Teamgehalt', G.team.lohn]]; for (const s of G.spons) z.push([s.n, s.lohn]);
  const inv = INVEST.reduce((s, i) => s + invErtrag(i, G.inv[i.id] || 0), 0); if (inv) z.push(['Investitionen', inv]);
  const merch = Math.round(G.fans * .01); if (merch > 4) z.push(['Fanartikel', merch]);
  const c = TRAIN[1].lohn(G.tr.coach); if (c) z.push(['Trainer', -c]);
  for (const x of G.lebt || []) if (x.e.geld) z.push([x.n, Math.round(x.e.geld * G.team.lohn) || Math.sign(x.e.geld)]);
  const l = LUXUS.reduce((s, x) => s + Math.round(x.st[G.lux[x.id]][1] * .0012), 0); if (l) z.push(['Unterhalt Luxus', -l]);
  return z;
}
function wocheWeiter(G) { // gibt {geld, ereignis, saisonende}
  const z = wochenGeld(G), sum = z.reduce((s, x) => s + x[1], 0); G.geld += sum; G.stat.verdient += Math.max(0, sum);
  if (G.tur?.wm && G.tur.feld.includes('ich') && G.woche === 27) { /* WM geht im Januar weiter */ } else { const W = G.tur; if (!W?.art && !(G.woche === 28 && G.wmAus)) tourWoche(G); if (W?.wm) G.wmAus = G.woche === 27; else if (G.woche === 28) G.wmAus = false; G.tur = null; }
  G.trz = 0; G.wd = 0;
  G.energie = cl(G.energie + regen(G) - G.spons.length * 2 + lebt(G, 'energie'), 0, 100); G.laune += lebt(G, 'laune'); if (lebt(G, 'fans')) G.fans = Math.max(0, Math.round(G.fans * (1 + lebt(G, 'fans') / 100 * satt(G)) + Math.sign(lebt(G, 'fans'))));
  G.lebt = (G.lebt || []).filter(x => --x.w > 0);
  G.laune += (55 + LUXUS[2].st[G.lux.stil][2] * .5 + bWert(G, 'partner', BVOR.partner) + bStufe(G, 'familie') - G.laune) * .08;
  plWoche(G); if (G.geld < 0) G.laune -= 4; G.laune = cl(G.laune, 0, 100);
  waechst(G, 'familie', .35); waechst(G, 'partner', .6); waechst(G, 'kollegen', .15);
  if (G.zust && --G.zust.w <= 0) G.zust = null;
  G.spons.forEach(s => s.w--); G.spons = G.spons.filter(s => s.w > 0);
  G.angebote = G.angebote.filter(a => --a.bis > 0);
  if (rnd() < .1 + glanz(G) * .003 && G.angebote.length < 2 && G.ruf > 5) { const m = pick(MARKEN.filter(m => !G.spons.some(s => s.n === m[0]) && !G.angebote.some(s => s.n === m[0]))); if (m) G.angebote.push({ n: m[0], art: m[1], lohn: Math.round(einheit(G) * (.15 + glanz(G) / 90) * (.8 + rnd() * .5)), w: ri(10, 30), bis: 5 }); }
  if (G.woche >= WOCHEN) return { sum, z, ende: true }; G.woche++; return { sum, z };
}
// ---------- Saisonrückblick ----------
function merke(G, N, M, R) { // merkt sich je Art den stärksten Moment der Saison
  const B = M.mom; if (!B) return; const mo = G.sst.mo = G.sst.mo || {}, T = N.T, S = M.st[0], a = M.avg(0), wo = N.art === 'liga' ? STUFEN[G.stufe].n : N.art === 'pl' ? 'Premier League' : T.n;
  const setz = (k, w, A, x) => { if (A && !(mo[k]?.w >= w)) mo[k] = { k, w, v: A[0], d: A[1], g: N.g.n, l: N.g.l, e: M.o.sets ? M.sets.join(':') : M.legs.join(':'), wo, ru: N.art === 'liga' ? 'Spieltag ' + N.spieltag : N.runde, mt: MONAT(G.woche), x }; };
  if (R.titel) setz('titel', T?.wm ? 110 : T?.id === 'em' ? 95 : N.art === 'pl' ? 92 : T?.major ? 82 : T?.art ? 64 : T?.id === 'dm' ? 62 : 40 + T.st * 2, B.ende, R.titel);
  if (R.karte) setz('karte', 74, B.ende);
  if (R.win && N.g.star) setz('stern', G.duell[N.g.star][0] === 1 ? 60 : 26 + rnd() * 8, B.ende, G.duell[N.g.star][0]);
  if (B.hf?.[0] >= 60) setz('hoch', B.hf[0] === 170 ? 98 : B.hf[0] >= 100 ? 32 + (B.hf[0] - 100) * .45 : B.hf[0] * .3, B.hf);
  if (B.m) setz('m180', G.stat.m180 === S.m180 ? 70 : 18 + S.m180 * 5, B.m, G.stat.m180 === S.m180 ? 0 : S.m180);
  if (R.win && tief(M) >= 2) setz('dreh', 30 + tief(M) * 7, B.ende, tief(M));
  setz('spiel', (R.win ? 14 : 6) + a * .2, B.b, Math.round(a * 10) / 10);
}
const tief = M => M.tief || 0;
function rueckblick(G, E) { // muss vor dem Altern der Werte laufen
  const mo = Object.values(G.sst.mo || {}).map(m => [m.w - (m.k === G.rbAlt ? 25 : 0) + rnd() * 5, m]).sort((a, b) => b[0] - a[0])[0]?.[1], k0 = G.sst.k0 || G.k;
  const zu = WERTE.map(w => ({ id: w.id, von: k0[w.id], bis: G.k[w.id] })).sort((a, b) => (b.bis - b.von) - (a.bis - a.von) || rnd() - .5); G.rbAlt = mo?.k;
  E.rb = { mo: mo || null, sp: zu[0].bis > zu[0].von ? zu[0] : null, top: zu.slice().sort((a, b) => b.bis - a.bis)[0], sum: zu.reduce((s, x) => s + Math.max(0, x.bis - x.von), 0), s: G.saison, titel: [...G.sst.titel] };
}
function saisonEnde(G) {
  G.wmAus = false; const alt = G.stufe, tour = alt === TOUR, tab = tour ? rangliste(G) : tabelle(G), platz = tab.findIndex(t => t.id === 'ich') + 1, E = { platz, alt, tour };
  const auf = {}, ab = {};
  for (let t = 1; t <= TOUR; t++) { const o = t === alt ? tab.map(x => x.id) : t === TOUR ? rangliste(G).map(x => x.id) : G.welt.filter(g => g.t === t).map(g => [g.id, gStark(g) + gauss() * 5]).sort((a, b) => b[1] - a[1]).map(x => x[0]); if (t < TOUR) auf[t] = o.slice(0, 2); if (t > 1) ab[t] = o.filter(x => !gegner(G, x)?.star).slice(-2); }
  if (tour) { ab[TOUR] = ab[TOUR].filter(x => x !== 'ich'); if (platz > KARTE) ab[TOUR].push('ich'); } else if (G.qs && !auf[alt].includes('ich')) { auf[alt].push('ich'); E.qs = true; }
  for (let t = 1; t <= TOUR; t++) { for (const id of auf[t] || []) id === 'ich' ? (G.stufe = t + 1, E.auf = true) : gegner(G, id).t = t + 1; for (const id of ab[t] || []) id === 'ich' ? (E.auf ? 0 : (G.stufe = t - 1, E.ab = true)) : gegner(G, id).t = t - 1; }
  E.geld = tour ? 0 : Math.round(STUFEN[alt].meister * ([1, .5, .3, .15][platz - 1] || 0)); G.geld += E.geld; G.stat.verdient += E.geld;
  if (platz === 1) { const k = tour ? 'nr1' : 'liga' + alt; G.stat.titel[k] = (G.stat.titel[k] || 0) + 1; G.sst.titel.unshift(tour ? 'Nummer 1 der Welt' : STUFEN[alt].n); G.ruf = cl(G.ruf + 4, 0, 100); }
  E.weltm = G.weltm; rlWechsel(G);
  G.hist.push({ s: G.saison, a: G.alter, t: alt, pl: platz, avg: Math.round(G.sst.avg * 10) / 10, si: G.sst.si, sp: G.sst.sp, titel: G.sst.titel, st: Math.round(staerke(G)) });
  for (const g of G.welt) { // altern und Entwicklung
    g.al++; if (g.pt !== g.t) { g.pt = g.t; g.pot = potenzial(g.t); } const m = g.pot, d = g.al < 28 ? 1.4 : g.al < 40 ? 0 : -1.6;
    for (const k of ['s', 'd', 'ne']) g[k] = cl(g[k] + d + gauss() * 2 + (m + (g.star ? starVon(g).o[k === 's' ? 0 : k === 'd' ? 1 : 2] : g.typ ? TYPEN[g.typ].o[k === 's' ? 0 : k === 'd' ? 1 : 2] * typMass(m) : 0) - g[k]) * .3, 1, 110);
  }
  rueckblick(G, E); E.abschied = [];
  G.welt = G.welt.filter(g => { const w = g.al < 54 && !(g.al > (g.star ? 41 : 44) && rnd() < (g.star ? .3 : .15)); if (!w && g.star) E.abschied.push(g.n); return w; });
  while (G.starN < STARS.length && G.welt.filter(g => g.star).length < 6) { G.welt.push(alsStar(neuerGegner(TOUR), STARS[G.starN++], true)); }
  G.welt = G.welt.map(g => g.star || g.t === TOUR || rnd() > .35 ? g : Object.assign(neuerGegner(g.t, false, gStark(g)), { pot: g.pot, pt: g.pt })); // Vereinswechsel: jede Saison ein paar neue Gesichter
  E.angebote = teamAngebote(G, platz); G.team.saisons--; medaillen(G, E); G.alter++; G.jahr++; G.saison++;
  E.verlust = 0; const al = G.alter - fit(G); if (al >= 42) for (const w of WERTE) if (rnd() < (al - 40) * .06) { const v = ri(1, al > 48 ? 3 : 2); G.k[w.id] = Math.max(5, G.k[w.id] - v); E.verlust += v; }
  E.muss = al >= 56; return E;
}
function teamAngebote(G, platz) {
  const s = staerke(G), r = [], mk = (t, n, f) => ({ n, t, lohn: Math.round(STUFEN[t].lohn * f * (.7 + G.ruf / 130)), saisons: ri(1, 3), hand: Math.round(STUFEN[t].lohn * f * ri(2, 6)) });
  if (G.team.saisons > 1) r.push({ ...G.team, saisons: G.team.saisons - 1, bleibt: true, t: G.stufe, hand: 0 });
  else r.push({ ...mk(G.stufe, G.team.n, .95 * (1 + bWert(G, 'manager', BVOR.manager) / 100)), bleibt: true });
  const namen = t => pick(TEAMS[t].filter(n => n !== G.team.n && !r.some(x => x.n === n)));
  r.push(mk(G.stufe, namen(G.stufe), .85 + rnd() * .45));
  if (G.stufe < TOUR - 1 && s > STUFEN[G.stufe + 1].b[0] + 2 && rnd() < .85) r.push({ ...mk(G.stufe + 1, namen(G.stufe + 1), .75 + rnd() * .3), wild: true });
  else if (rnd() < .6) r.push(mk(G.stufe, namen(G.stufe), .7 + rnd() * .7));
  return r;
}
function teamWahl(G, a) {
  if (!a.bleibt) { if (G.team.saisons > 0) add(G, { ruf: -1 }); for (const k of ['manager', 'kollegen']) { G.bez[k] = Math.max(Math.min(G.bez[k], 40), Math.round(G.bez[k] * .7)); G.abs[k] = 0; } }
  G.team = { n: a.n, lohn: a.lohn, saisons: a.saisons }; G.geld += a.hand || 0; G.stufe = a.t; ordnen(G); saisonStart(G);
}
function ordnen(G) { // jede Liga wieder auf Sollgröße
  const L = t => G.welt.filter(g => g.t === t).sort((a, b) => (b.star ? 1 : 0) - (a.star ? 1 : 0) || gStark(b) - gStark(a));
  for (let t = TOUR; t >= 1; t--) { const l = L(t); while (l.length > soll(G, t)) { const x = l.pop(); if (t > 1) x.t = t - 1; else G.welt.splice(G.welt.indexOf(x), 1); } }
  for (let t = TOUR; t >= 1; t--) while (L(t).length < soll(G, t)) { const u = t > 1 && t < TOUR && L(t - 1)[0]; if (u) { u.t = t; for (const k of ['s', 'd', 'ne']) u[k] = Math.max(u[k], STUFEN[t].b[0] + rnd() * 5); } else G.welt.push(neuerGegner(t, t > 1 || rnd() < .5)); }
}
function umwandeln(G) { // Spielstände aus Version 1
  if (G.v >= 2) return auf6(auf5(auf4(auf3(G)))); const M = { 1: 1, 2: 3, 3: 5, 4: 6, 5: TOUR }; G.stufe = M[G.stufe] || 1; for (const h of G.hist) h.t = M[h.t] || h.t;
  const t = {}; for (const [k, v] of Object.entries(G.stat.titel)) { const m = /^liga(\d)$/.exec(k); t[m ? (m[1] === '5' ? 'nr1' : 'liga' + M[m[1]]) : k] = v; } G.stat.titel = t;
  for (const k of ['auf2', 'auf3', 'auf4', 'auf5', 'liga5', 'masters']) delete G.med[k]; if (G.warte) { G.alter += G.warte.typ === 'ereignis' || G.warte.typ === 'woche' ? 0 : 0; G.warte = null; }
  G.v = 2; G.angebote = []; G.duell = {}; weltNeu(G); saisonStart(G); return auf6(auf5(auf4(auf3(G))));
}
function auf6(G) { // Beziehungen in Stufen, eher zu deinen Gunsten umgerechnet
  if (G.v < 6) { for (const k of ['manager', 'kollegen', 'familie', 'partner']) if (k !== 'partner' || G.p) G.bez[k] = Math.max(40, Math.round((G.bez[k] || 0) * .6 + 30)); G.abs = {}; G.serie = 0; G.v = 6; }
  return G;
}
function auf5(G) { // neue Namen, Länder und Spielertypen, auch für laufende Karrieren
  if (G.v < 5) {
    let halt = null; if (G.lauf) try { halt = naechstesSpiel(G).g.id; } catch (e) { } // Gegner eines laufenden Matches bleibt, wie er ist
    for (const g of [...G.welt, ...Object.values(G.tur?.extra || {})]) if (!g.star && g.id !== halt) { const land = g.l; person(g, g.t); if (G.tur?.land) { g.l = land; g.n = nameFuer(land); } }
    G.sst.k0 = G.sst.k0 || { ...G.k }; G.sst.mo = G.sst.mo || {}; G.v = 5;
  } else for (const g of G.welt) VERGEBEN.push(g.n.split(' ').slice(1).join(' '), g.sn, g.mk);
  return G;
}
function auf4(G) { if (G.v < 4) { G.v = 4; G.zust = null; } return G; } // keine zufälligen Verletzungen mehr: einmalig wieder fit
function auf3(G) { // von Version 2: Stars, Premier League und Talente kommen dazu
  if (G.v >= 3) return G; G.v = 3; G.spaet = []; G.duell = G.duell || {}; G.tal = null; // Talente wählt der Spieler einmal nach
  if (!G.welt.some(g => g.star)) { rangliste(G).map(x => gegner(G, x.id)).filter(Boolean).slice(0, 6).forEach((g, i) => alsStar(g, STARS[i], false)); G.starN = 6; }
  if (!G.pl) { if (G.woche === 1) plStart(G); else { plStart(G); G.pl.fehlt = true; G.pl.ids = []; } } return G;
}
// ---------- Medaillen ----------
const MEDAILLEN = [
  ['sieg1', 'Erster Sieg', 'Gewinne ein Match', G => G.stat.si >= 1], ['sieg50', 'Stammgast', '50 Siege', G => G.stat.si >= 50], ['sieg250', 'Maschine', '250 Siege', G => G.stat.si >= 250], ['sieg500', 'Unersättlich', '500 Siege', G => G.stat.si >= 500],
  ['m1', 'Einhundertachtzig!', 'Wirf deine erste 180', G => G.stat.m180 >= 1], ['m100', 'Dauerbrenner', '100 mal die 180', G => G.stat.m180 >= 100], ['m1000', 'Tausendmal getroffen', '1.000 mal die 180', G => G.stat.m180 >= 1000],
  ['h100', 'Dreistellig raus', 'Checkout ab 100', G => G.stat.hi >= 100], ['h170', 'Big Fish', 'Checkout mit 170', G => G.stat.hi >= 170], ['neun', 'Das perfekte Leg', 'Ein Leg mit 9 Darts', G => G.stat.neun >= 1],
  ['l2', 'Raus aus der Kneipe', 'Erreiche die Kreisliga', G => G.stufe >= 2], ['l4', 'Landesweit', 'Erreiche die Landesliga', G => G.stufe >= 4], ['l6', 'Bundesweit', 'Erreiche die Bundesliga', G => G.stufe >= 6], ['l7', 'Tourkarte', 'Schaffe es auf die European Tour', G => G.stufe >= TOUR],
  ['pokal', 'Pokalheld', 'Gewinne einen Pokal', G => G.stat.titel.pokal], ['dm', 'Deutscher Meister', 'Gewinne die Deutsche Meisterschaft', G => G.stat.titel.dm], ['et', 'Toursieger', 'Gewinne ein Turnier der European Tour', G => G.stat.titel.et], ['major', 'Major-Sieger', 'Gewinne ein Major-Turnier', G => ['wmasters', 'insel', 'gprix', 'sommer', 'champ', 'finale'].some(k => G.stat.titel[k])], ['land', 'Für Deutschland', 'Gewinne den Länderpokal', G => G.stat.titel.land], ['em', 'Europameister', 'Gewinne die Europameisterschaft', G => G.stat.titel.em], ['pl', 'Donnerstagskönig', 'Gewinne die Premier League', G => G.stat.titel.pl], ['stars', 'Alle geknackt', 'Schlage sechs verschiedene Stars', G => Object.values(G.duell || {}).filter(d => d[0]).length >= 6], ['nr1', 'Die Nummer 1', 'Beende eine Saison an der Spitze der Weltrangliste', G => G.stat.titel.nr1], ['wm', 'Weltmeister', 'Gewinne die Weltmeisterschaft', G => G.stat.titel.wm], ['wm3', 'Ära', 'Werde dreimal Weltmeister', G => G.stat.titel.wm >= 3],
  ['mio', 'Erste Million', 'Besitze 1.000.000 €', G => G.geld >= 1e6], ['w99', 'Perfektion', 'Bringe einen Wert auf 99', G => WERTE.some(w => G.k[w.id] >= 99)], ['alle90', 'Komplett', 'Alle Werte auf mindestens 90', G => WERTE.every(w => G.k[w.id] >= 90)], ['ehe', 'Ja, ich will', 'Heirate', G => G.p?.ehe], ['kind', 'Nachwuchs', 'Bekomme ein Kind', G => G.p?.kinder > 0], ['arena', 'Hausherr', 'Kaufe die Eventhalle', G => G.inv.arena]];
function medaillen(G, R) { for (const m of MEDAILLEN) if (!G.med[m[0]] && m[3](G)) { G.med[m[0]] = G.saison; const b = STUFEN[G.stufe].sp * 2; G.sp += b; (R.med = R.med || []).push([m[1], m[2], b]); } }
if (typeof module !== 'undefined') module.exports = { FAEHIG, fStufe, WEGE, checkbar, rnd, ri, pick, cl, WERTE, GRUPPEN, kosten, Match, STUFEN, neuerGegner, gStark, gKoennen, AUSR, ausrPreis, TRAIN, LUXUS, INVEST, invPreis, invErtrag, neueKarriere, naechstesSpiel, meinSpieler, alsSpieler, nachSpiel, trainieren, steigern, wocheWeiter, saisonEnde, teamWahl, tabelle, staerke, gruppe, TRAINE, MEDAILLEN, weg, glanz, rangliste, meinRang, umwandeln, turnierDieseWoche, MONAT, WOCHEN, KLEVEL, ERBE, neuesErbe, erbeKauf, vererben, besterAvg, preis, spielstil, STARS, plTab, gegner, LAND, TYPEN, typVon, merke, sprungReif, sprung, ligaSchnitt, bStufe, BVOR, beistand, add };

/* Berechnet die Schwierigkeitskurve: node werkzeug/kurve.js
   Vorgabe: wie oft man eine Schlacht im Schnitt verliert, bevor man sie packt (ziel), und dass man nach jeder 6. Schlacht aufsteigt.
   Viele automatische Durchläufe passen Gegnerstärke und Aufstiegskosten so lange an, bis das stimmt. */
const path = require('path'), fs = require('fs'), da = fs.existsSync(path.join(__dirname, 'engine.js')), F = path.join(__dirname, da ? 'engine.js' : '../engine.js'), run0 = path.join(__dirname, da ? 'sim.js' : 'simulation.js');
const N = 36, coin = Array.from({ length: N }, (_, i) => +(1.2 * Math.pow(1.42, Math.min(i, 23)) * Math.pow(1.31, Math.max(0, i - 23))).toPrecision(3));
const K = globalThis.KURVE = { m: Array.from({ length: N }, (_, i) => .95 * Math.pow(1.36, i)), coin, evo: [720, 13000, 170000, 2.4e6] }; const run = require(run0);
const ziel = k => (.15 + 5.2 * Math.pow((Math.min(k, 30) - 1) / 29, .85)) * [.55, .75, .95, 1.1, 1.2, 1.45][(k - 1) % 6];
let lm = K.m.map(Math.log), le = K.evo.map(Math.log), S = lm.map(() => 0), Z = 0; const IT = +process.argv[2] || 220, R = 6;
for (let it = 0; it < IT; it++) { const rs = Array.from({ length: R }, (_, j) => run(1e9, 0, 14, j % 2)), eta = .09 * (1 - it / IT) + .012;
  for (let k = 1; k <= N; k++) { let x = 0; for (const r of rs) x += r.log[k] ? r.log[k][2] : r.s.max === k - 1 ? 40 : ziel(k); x /= R; const d = Math.max(-2, Math.min(2, (ziel(k) - x) / Math.max(1, ziel(k)))); lm[k - 1] += eta * d; }
  for (let e = 1; e <= 4; e++) { let x = 0; for (const r of rs) x += r.el[e] ? r.el[e][2] : Math.max(r.s.max, e * 6) + 1; le[e - 1] += eta * .8 * Math.max(-2, Math.min(2, e * 6 + .3 - x / R)); }
  // nie leichter als die Schlacht davor, kein Sprung über 60 %
  for (let i = 1; i < N; i++) lm[i] = Math.min(lm[i - 1] + .47, Math.max(lm[i - 1] + .1, lm[i]));
  if (it % 8 === 7) lm = lm.map((x, i) => i === 0 || i === N - 1 ? x : (lm[i - 1] + 6 * x + lm[i + 1]) / 8);
  if (it >= IT * .75) { S = S.map((x, i) => x + lm[i]); Z++; } K.m = lm.map(Math.exp); K.evo = le.map(Math.exp); }
const rund = x => { const p = Math.pow(10, Math.floor(Math.log10(x)) - 1); return Math.round(x / p) * p; };
K.m = S.map(x => +Math.exp(x / Z).toPrecision(3)); K.evo = K.evo.map(rund); for (let i = 29; i < N; i++) K.m[i] = +(K.m[28] * 1.09 * Math.pow(1.05, i - 29)).toPrecision(4); // nach Schlacht 30 sanft endlos
const q = fs.readFileSync(F, 'utf8'); fs.writeFileSync(F, q.replace(/\/\*KURVE\*\/[\s\S]*?\/\*ENDE\*\//, '/*KURVE*/' + JSON.stringify(K) + '/*ENDE*/')); console.log(JSON.stringify(K)); console.log('Schritt', K.m.slice(1).map((x, i) => (x / K.m[i]).toFixed(2)).join(' ')); console.log('Ziel', Array.from({ length: N }, (_, i) => ziel(i + 1).toFixed(1)).join(' '));

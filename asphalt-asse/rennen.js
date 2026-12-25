// Rennberechnung: echte Fahrphysik im Kleinen, komplett ohne Zufall
import { KEYS } from './daten.js';
const cache = {};
export function pfad(s) { // Geraden und Kreisbögen → Punkte mit Radius
  if (cache[s.id]) return cache[s.id];
  const P = s.p, n = P.length, C = [];
  for (let i = 0; i < n; i++) {
    const [x, y, r] = P[i], a = P[(i + n - 1) % n], b = P[(i + 1) % n];
    const v = (q) => { const dx = q[0] - x, dy = q[1] - y, l = Math.hypot(dx, dy); return [dx / l, dy / l, l]; }, u = v(a), w = v(b);
    const th = Math.acos(Math.max(-1, Math.min(1, u[0] * w[0] + u[1] * w[1]))), t = r / Math.tan(th / 2);
    C.push({ x, y, r, u, w, t, dreh: Math.PI - th, sg: Math.sign(u[0] * w[1] - u[1] * w[0]) });
  }
  const pts = []; let d = 0; const add = (x, y, R) => { const q = pts[pts.length - 1]; if (q) d += Math.hypot(x - q.x, y - q.y); pts.push({ x, y, R, d }); };
  for (let i = 0; i < n; i++) {
    const c = C[i], e = C[(i + 1) % n], sx = c.x + c.u[0] * c.t, sy = c.y + c.u[1] * c.t, k = Math.max(4, Math.ceil(c.r * c.dreh / 4));
    const nx = -c.u[1] * -c.sg * -1, ny = c.u[0] * -c.sg * -1, mx = sx + nx * c.r, my = sy + ny * c.r, a0 = Math.atan2(sy - my, sx - mx);
    for (let j = 0; j <= k; j++) { const a = a0 - c.sg * c.dreh * j / k; add(mx + c.r * Math.cos(a), my + c.r * Math.sin(a), c.r); }
    const ax = c.x + c.w[0] * c.t, ay = c.y + c.w[1] * c.t, bx = e.x + e.u[0] * e.t, by = e.y + e.u[1] * e.t, l = Math.hypot(bx - ax, by - ay), m = Math.ceil(l / 8);
    for (let j = 1; j < m; j++) add(ax + (bx - ax) * j / m, ay + (by - ay) * j / m, 1e6);
  }
  const a = pts[0], z = pts[pts.length - 1], L = d + Math.hypot(a.x - z.x, a.y - z.y);
  // gleichmäßig abtasten, Startpunkt verschieben
  const N = 700, out = []; let j = 0;
  for (let i = 0; i < N; i++) {
    const q = ((i / N + s.start) % 1) * L; if (i && q < out.lq) j = 0; out.lq = q;
    while (j < pts.length - 1 && pts[j + 1].d <= q) j++;
    const A = pts[j], B = j + 1 < pts.length ? pts[j + 1] : { ...a, d: L }, f = (q - A.d) / Math.max(1e-6, B.d - A.d);
    out.push({ x: A.x + (B.x - A.x) * f, y: A.y + (B.y - A.y) * f, R: Math.min(A.R, B.R) });
  }
  out.L = L; return cache[s.id] = out;
}
export const laenge = s => pfad(s).L * s.m;
export const hoehe = s => { let h = 0; for (const [a, b, g] of s.st) if (g > 0) h += (b - a) * g * laenge(s); return Math.round(h); };
export const schotterAnteil = s => s.sch.reduce((a, [x, y]) => a + y - x, 0);
export function werte(auto, stufe = 1) { const o = {}; for (const k of KEYS) o[k] = Math.min(99, auto.w[k] + stufe - 1); return o; }
// Spezialfähigkeit wächst alle zwei Level um 1. Autos ohne eigene bekommen auf Level 4 eine passend zum Antrieb
const GRUND = { Front: ['Eckenbeißer', '+3 Handling in engen Ecken', 'handling', 3, 'ecke'], Heck: ['Kurvengefühl', '+3 Handling bei trockener Straße', 'handling', 3, 'trocken'], Allrad: ['Regentänzer', '+3 Handling bei Regen', 'handling', 3, 'regen'] };
export function spezial(auto, level = 1) { const sp = auto.sp || (level >= 4 && GRUND[auto.antrieb]); if (!sp) return null; const w = sp[3] + Math.floor((level - (auto.sp ? 1 : 4)) / 2); return [sp[0], sp[1].replace(/\+\d+/, '+' + w), sp[2], w, sp[4]]; }
export const gesamt = (auto, stufe = 1) => { const w = werte(auto, stufe); return Math.round(KEYS.reduce((a, k) => a + w[k], 0) / KEYS.length); };
// Wie gut passen Antrieb und Reifen? +1 gut, −1 schlecht, 0 egal
export const passt = (auto, s, nass) => { const g = s.sch.length > 0, b = s.typ === 'berg'; return { antrieb: auto.antrieb === 'Allrad' ? (nass || g || b ? 1 : 0) : auto.antrieb === 'Heck' ? (nass || g ? -1 : 1) : 0, reifen: auto.reifen === 'Regen' ? (nass && !g ? 1 : nass ? 0 : -1) : auto.reifen === 'Semi-Slick' ? (nass || g ? -1 : 1) : auto.reifen === 'Gelände' ? (g ? 1 : -1) : 0 }; };
export const ART = { gerade: 'Geraden', schnell: 'Schnelle Kurven', eng: 'Enge Ecken', berg: 'Steigung' };

export function fahre(auto, stufe, s, nass) {
  const P = pfad(s), N = P.length, T = Math.round(N * s.r), ds = P.L * s.m / N, W = werte(auto, stufe), sp = spezial(auto, stufe), allrad = auto.antrieb === 'Allrad', heck = auto.antrieb === 'Heck';
  const vm = new Float64Array(T), gb = new Float64Array(T), ga = new Float64Array(T), vt = new Float64Array(T), br = new Float64Array(T), art = new Array(T);
  const slick = auto.reifen === 'Semi-Slick', gel = auto.reifen === 'Gelände', rr = auto.reifen === 'Regen';
  for (let i = 0; i < T; i++) {
    const q = i % N, f = q / N, lap = Math.floor(i / N), g = s.sch.some(([a, b]) => f >= a && f < b), R = P[q].R * s.m, st = (s.st.find(([a, b]) => f >= a && f < b) || [0, 0, 0])[2];
    // 60 → 20, 99 → 100
    const w = k => { let x = W[k]; if (sp && sp[2] === k) { const c = sp[4]; if (c === 'ecke' && R < 60 || c === 'berg' && st > .02 || c === 'trocken' && !nass && !g || c === 'erste' && !lap || c === 'letzte' && lap === s.r - 1 || c === 'schotter' && g || c === 'spaet' && i > T / 2 || c === 'regen' && nass) x += sp[3]; } return 20 + (x - 60) * 2.05; };
    let grip = 1; if (nass) grip *= 1 - nass * (allrad ? .13 : heck ? .26 : .18) - (slick ? .09 * nass : 0) + (rr ? .13 * nass : 0); else if (slick && !g) grip *= 1.03; else if (rr && !g) grip *= .93;
    if (nass && !allrad && R < 90) grip *= 1 - nass * (heck ? .11 : .05) * (rr ? .5 : 1); // ohne Allrad rutscht das Auto in engen, nassen Ecken
    if (g && s.schnee) grip *= .54 + (allrad ? .09 : heck ? -.05 : 0) + (gel ? .10 : slick ? -.08 : rr ? .02 : 0); else if (g) grip *= .66 + (allrad ? .07 : heck ? -.05 : 0) + (gel ? .09 : slick ? -.07 : 0); else if (gel) grip *= .97;
    const zug = nass || g ? (allrad ? 1 : heck ? .78 : .86) : st > .02 ? (allrad ? 1.1 : 1) : heck ? 1.03 : allrad ? 1 : .96;
    const ay = (7.2 + .052 * w('handling')) * grip * (1 + Math.max(0, R - 150) / 110), vtop = (27 + .60 * w('tempo')) * (allrad ? .985 : 1) * (g ? s.schnee ? gel ? .95 : .87 : gel ? .90 : .78 : 1);
    vm[i] = Math.min(vtop, Math.sqrt(ay * R)); vt[i] = vtop; ga[i] = Math.min((.6 + .052 * w('beschl')) * zug, 11.5 * grip); gb[i] = Math.min(ga[i] * .62, 9.81 * st * (st > 0 ? 1.25 : .6));
    br[i] = (7.5 + .035 * w('handling')) * Math.min(1, grip * 1.04); art[i] = R < 75 ? 'eng' : R < 1000 ? 'schnell' : st > .02 ? 'berg' : 'gerade';
  }
  const v = Float64Array.from(vm); v[0] = 3;
  for (let i = T - 2; i > 0; i--) v[i] = Math.min(v[i], Math.sqrt(v[i + 1] ** 2 + 2 * br[i] * ds));
  const t = new Float64Array(T + 1), zeit = { gerade: 0, schnell: 0, eng: 0, berg: 0 };
  for (let i = 1; i < T; i++) {
    const a = ga[i] * (1 - (v[i - 1] / vt[i]) ** 2) - gb[i]; v[i] = Math.min(v[i], Math.sqrt(Math.max(16, v[i - 1] ** 2 + 2 * a * ds)));
  }
  for (let i = 0; i < T; i++) { const dt = 2 * ds / (v[i] + (i + 1 < T ? v[i + 1] : v[i])); t[i + 1] = t[i] + dt; zeit[art[i]] += dt; }
  return { t, v, zeit, ges: t[T], T, N };
}
const fc = new Map();
export function zeit(auto, stufe, s, nass) { const k = (auto.key || auto.id) + stufe + s.id + nass; if (!fc.has(k)) fc.set(k, fahre(auto, stufe, s, nass).ges); return fc.get(k); }

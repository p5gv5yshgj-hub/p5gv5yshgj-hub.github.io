// Formen, Gegenstände, Figuren und Texte
import * as THREE from 'three';

// ---------- Baukasten: viele einfache Formen zu EINER Geometrie mit Farben verschmelzen ----------
const cache = {};
function rbox(w, h, d, r) {
  const g = new THREE.BoxGeometry(2, 2, 2, 3, 3, 3), p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3(), q = new THREE.Vector3();
  const s = [w / 2, h / 2, d / 2]; r = Math.min(r, s[0], s[1], s[2]);
  for (let i = 0; i < p.count; i++) {
    const a = [p.getX(i), p.getY(i), p.getZ(i)].map((c, k) => Math.abs(c) > .9 ? Math.sign(c) * s[k] : Math.sign(c) * (s[k] - r));
    v.set(...a); q.set(...a.map((c, k) => Math.max(-(s[k] - r), Math.min(s[k] - r, c))));
    v.sub(q); if (v.lengthSq() > 1e-9) { v.normalize(); n.setXYZ(i, v.x, v.y, v.z); q.addScaledVector(v, r); }
    p.setXYZ(i, q.x, q.y, q.z);
  }
  return g;
}
const base = {
  s: () => new THREE.SphereGeometry(1, 14, 10), S: () => new THREE.SphereGeometry(1, 22, 16),
  h: () => new THREE.SphereGeometry(1, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2),
  c: () => new THREE.CylinderGeometry(1, 1, 1, 12), y: () => new THREE.CylinderGeometry(.72, 1, 1, 12),
  k: () => new THREE.ConeGeometry(1, 1, 10), k4: () => new THREE.ConeGeometry(1, 1, 4, 1),
  t: () => new THREE.TorusGeometry(1, .22, 7, 18), q: () => new THREE.PlaneGeometry(1, 1),
  l: () => { // einzelnes Blatt, von beiden Seiten sichtbar, Normale zeigt nach außen
    const g = new THREE.BufferGeometry(), a = [0, .09, .04], n = 7; for (let i = 0; i < n; i++) { const t = i / n * 6.283, r = 1 - .16 * Math.cos(t); a.push(Math.sin(t) * .33 * r, i ? .02 - .05 * Math.abs(Math.cos(t)) : -.06, Math.cos(t) * .52 * (i ? 1 : 1.12)); } g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute([...Array(n + 1)].flatMap(() => [0, 1, 0]), 3)); const I = []; for (let i = 0; i < n; i++) I.push(0, 1 + i, 1 + (i + 1) % n); g.setIndex(I); return g; },
  f: () => { // Tannenrock mit welligem Saum
    const n = 40, g = new THREE.ConeGeometry(1, 1, n, 3, true), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), t = .5 - y, a = Math.atan2(z, x), w = Math.pow(Math.abs(Math.sin(a * 5)), .7) * t; p.setXYZ(i, x * (1 + .14 * w * t), y - .16 * w * t + .1 * Math.sin(t * 3.14), z * (1 + .14 * w * t)); } g.computeVertexNormals(); return g; },
  o: () => new THREE.OctahedronGeometry(1), d: () => { const g = new THREE.SphereGeometry(1, 13, 9), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + .09 * Math.sin(x * 4.1 + y * 2) * Math.cos(z * 3.3 + 1), e = .55 * 1.12 / Math.pow(Math.abs(x) ** 3 + Math.abs(y) ** 3 + Math.abs(z) ** 3, 1 / 3) + .45; p.setXYZ(i, x * k * e, y * k * e, z * k * e); } g.computeVertexNormals(); return g; },
  g: () => { const g = new THREE.SphereGeometry(1, 5, 5), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setXYZ(i, p.getX(i) * (1 - y * .3), y * .5, p.getZ(i) * (1 - y * .3)); } g.computeVertexNormals(); return g; },
  u: () => new THREE.SphereGeometry(1, 7, 5),
  G: () => { // schlanker, gebogener Halm mit wenigen Flächen
    const a = [], I = [], R = [[-.5, 1, 0], [.05, .72, .18], [.5, 0, .75]]; for (const [y, w, b] of R) for (let i = 0; i < 3; i++) { const t = i * 2.094 + 1.571; a.push(Math.cos(t) * w, y, Math.sin(t) * w + b); } for (let r = 0; r < 2; r++) for (let i = 0; i < 3; i++) { const j = (i + 1) % 3, p = r * 3; I.push(p + i, p + 3 + i, p + j, p + j, p + 3 + i, p + 3 + j); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(a, 3)); g.setIndex(I); g.computeVertexNormals(); return g; },
  p: () => { const s = new THREE.Shape(); s.moveTo(-.5, 0); s.lineTo(.5, 0); s.lineTo(0, 1); const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false }); g.translate(0, 0, -.5); return g; },
};
// Teil: [form, farbe, [x,y,z], [sx,sy,sz], [rx,ry,rz]]  – form 'b' = runde Kiste mit echten Maßen
// Oberfläche: 1 Laub, 2 Holz, 3 Dachschindeln, 4 Putz/Stein, 5 Fenster (leuchtet nachts), 6 Stoff
const KIND = {}; for (const c of ['#5cb85a', '#6cc862', '#55ae58', '#8ade74', '#4fb350', '#5dc25a', '#46a64a', '#74d466', '#2f8f62', '#38a06d', '#45b27a', '#57a84e', '#69bd58', '#8f9a4a', '#7f8c42', '#a3ad58', '#62c65a', '#5fb556', '#4aa84c', '#66c25c', '#7ed46c', '#4d9f58']) KIND[c] = 1;
for (const c of ['#9a6540', '#8a5a3a', '#a86f42', '#c98f5a', '#8a6a52', '#7a5c46', '#a08064', '#b8834f', '#a8733f', '#7a6a5e', '#b87d4a', '#d9a066', '#cf945a', '#8f5b34']) KIND[c] = 2;
for (const c of ['#c9bda8', '#d9d2c4', '#efe6d6', '#b3a794', '#a39a8a', '#e8e0d0', '#b9a58c']) KIND[c] = 4; KIND['#8fd6f2'] = 5;
export function mk(parts) {
  const P = [], N = [], C = [], I = [], TP = [], TN = [], m = new THREE.Matrix4(), nm = new THREE.Matrix3(), v = new THREE.Vector3(), col = new THREE.Color();
  for (const [f, c, t = [0, 0, 0], s = [1, 1, 1], r = [0, 0, 0], kd] of parts) {
    let g, sc = s;
    if (f === 'b') { const k = 'b' + s; g = cache[k] ||= rbox(s[0], s[1], s[2], s[3] ?? Math.min(s[0], s[1], s[2]) * .25); sc = [1, 1, 1]; }
    else g = cache[f] ||= base[f]();
    m.compose(new THREE.Vector3(...t), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(...sc)); nm.getNormalMatrix(m); col.set(c);
    const o = P.length / 3, p = g.attributes.position, n = g.attributes.normal, k = kd ?? (f === 'd' ? 4 : KIND[c] || 0), bx = f === 'b' ? s : sc, ax = k === 2 ? (bx[0] >= bx[1] && bx[0] >= bx[2] ? 0 : bx[2] > bx[1] ? 2 : 1) : 1, off = k === 2 || k === 1 ? parts.length * .37 + P.length * .013 % 7 : 0;
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).applyMatrix4(m); P.push(v.x, v.y, v.z); const q = [p.getX(i) * sc[0], p.getY(i) * sc[1], p.getZ(i) * sc[2]], u = [n.getX(i), n.getY(i), n.getZ(i)]; if (ax !== 1) { [q[1], q[ax]] = [q[ax], q[1]]; [u[1], u[ax]] = [u[ax], u[1]]; } if (f === 'l') { q[0] += .3; } TP.push(q[0] + off, q[1], q[2] + off, k); TN.push(...u);
      v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize(); N.push(v.x, v.y, v.z); C.push(col.r, col.g, col.b);
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) I.push(g.index.getX(i) + o); else for (let i = 0; i < p.count; i++) I.push(i + o);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('aP', new THREE.Float32BufferAttribute(TP, 4)); g.setAttribute('aN', new THREE.Float32BufferAttribute(TN, 3)); g.setIndex(I); return g;
}

// ---------- Gegenstände ----------
const fish = (a, b, l = 1, h = 1, fin = a) => [['S', a, [0, .3, 0], [.38 * l, .2 * h, .13]], ['s', b, [.03, .25, 0], [.33 * l, .15 * h, .135]], ['k4', fin, [-.46 * l, .3, 0], [.2, .22, .05], [0, 0, -1.57]], ['k4', fin, [0, .3 + .2 * h, 0], [.14, .16, .04]], ['s', '#fff', [.24 * l, .35, .1], [.055, .055, .04]], ['s', '#222', [.25 * l, .35, .13], [.032, .035, .025]]];
const fly = (a, b) => [['s', '#4b3a2e', [0, .3, 0], [.045, .17, .045], [.5, 0, 0]], ['s', a, [-.19, .38, 0], [.17, .19, .02], [0, 0, .4]], ['s', a, [.19, .38, 0], [.17, .19, .02], [0, 0, -.4]], ['s', b, [-.15, .2, .01], [.12, .12, .02]], ['s', b, [.15, .2, .01], [.12, .12, .02]]];
const bug = (a, b) => [['S', a, [0, .22, 0], [.24, .19, .3]], ['s', b, [0, .2, .27], [.13, .12, .11]], ['b', b, [0, .39, -.02], [.03, .03, .5, .01]]];
const flower = (a, b = '#ffd23f') => [['c', '#3f9b4f', [0, .16, 0], [.025, .34, .025]], ['s', '#54b45c', [.1, .1, 0], [.11, .03, .06], [0, 0, .5]], ...[0, 1, 2, 3, 4].map(i => ['s', a, [Math.cos(i * 1.257) * .11, .35, Math.sin(i * 1.257) * .11], [.085, .04, .085]]), ['s', b, [0, .37, 0], [.07, .05, .07]]];
const shroom = (a, b) => [['y', b, [0, .13, 0], [.09, .26, .09]], ['h', a, [0, .22, 0], [.24, .2, .24]], ['s', '#fff8e0', [.1, .35, .12], [.045, .03, .045]], ['s', '#fff8e0', [-.12, .33, .08], [.04, .03, .04]]];
const round = (a, leaf = 1) => [['S', a, [0, .24, 0], [.23, .22, .23]], ['c', '#6b4a30', [0, .47, 0], [.018, .13, .018]], ...(leaf ? [['s', '#54b45c', [.09, .5, 0], [.1, .025, .05], [0, 0, .4]]] : [])];
const seed = c => [['b', '#f4e3bd', [0, .25, 0], [.36, .46, .12, .05]], ['s', c, [0, .25, .07], [.11, .11, .03]], ['b', '#54b45c', [0, .44, .01], [.37, .09, .12, .03]]];
// n Name, p Verkaufspreis, k Kategorie, m Form, w Fundort/Zeit
export const ITEMS = {
  holz: { n: 'Holz', p: 5, k: 'mat', m: [['c', '#a86f42', [0, .18, 0], [.12, .6, .12], [0, 0, 1.57]], ['c', '#e8bd85', [.301, .18, 0], [.095, .01, .095], [0, 0, 1.57]], ['c', '#8f5b34', [0, .36, .03], [.1, .55, .1], [0, .3, 1.57]]] },
  stein: { n: 'Stein', p: 5, k: 'mat', m: [['d', '#a9b0ba', [0, .19, 0], [.27, .2, .22]], ['d', '#c4cad2', [.17, .11, .13], [.12, .1, .12]]] },
  eisen: { n: 'Eisen', p: 35, k: 'mat', m: [['d', '#7d8899', [0, .19, 0], [.25, .2, .22]], ['o', '#f0a56a', [.1, .3, .1], [.09, .09, .09]], ['o', '#f0a56a', [-.12, .22, .15], [.08, .08, .08]]] },
  apfel: { n: 'Apfel', p: 12, k: 'essen', m: [...round('#ff5a4d'), ['s', '#ffc9c0', [-.09, .33, .17], [.05, .065, .03], [0, -.4, .4]]] },
  kokos: { n: 'Kokosnuss', p: 20, k: 'essen', m: [['S', '#7a5236', [0, .24, 0], [.24, .24, .24]], ['s', '#4b3a2e', [.06, .36, .18], [.03, .03, .03]], ['s', '#4b3a2e', [-.06, .36, .18], [.03, .03, .03]]] },
  gaense: { n: 'Gänseblümchen', p: 8, k: 'pflanze', w: 'Wiese', m: flower('#ffffff') },
  mohn: { n: 'Klatschmohn', p: 12, k: 'pflanze', w: 'Wiese', m: flower('#ff5a4d', '#4b3a2e') },
  glocke: { n: 'Sternglocke', p: 26, k: 'pflanze', w: 'Wald', m: flower('#8b7bff', '#fff3b0') },
  pilz: { n: 'Rotkappe', p: 20, k: 'pflanze', w: 'Wald', m: shroom('#e8503f', '#fff1d6') },
  beere: { n: 'Blaubeere', p: 14, k: 'pflanze', w: 'Wald', m: [['s', '#4c6ee0', [0, .16, 0], [.13, .13, .13]], ['s', '#5d7ff0', [.17, .13, .05], [.11, .11, .11]], ['s', '#3f5fcc', [-.13, .12, .1], [.11, .11, .11]], ['s', '#54b45c', [0, .3, 0], [.14, .03, .08]]] },
  leucht: { n: 'Leuchtpilz', p: 40, k: 'pflanze', w: 'Moor', m: shroom('#46e0c4', '#d8fff4') },
  muschel: { n: 'Rosenmuschel', p: 15, k: 'pflanze', w: 'Strand', m: [['h', '#ffb3b8', [0, .05, 0], [.24, .2, .2]], ...[-2, -1, 0, 1, 2].map(i => ['s', '#ff8f9b', [i * .075, .13, .05], [.022, .13, .17]])] },
  seestern: { n: 'Seestern', p: 32, k: 'pflanze', w: 'Strand', m: [0, 1, 2, 3, 4].map(i => ['s', '#ff9a4d', [Math.cos(i * 1.257) * .14, .07, Math.sin(i * 1.257) * .14], [.17, .06, .075], [0, -i * 1.257, 0]]) },
  karotte: { n: 'Karotte', p: 38, k: 'essen', m: [['k', '#ff8a3c', [0, .22, 0], [.12, .45, .12], [3.14, 0, 0]], ['k', '#54b45c', [0, .55, 0], [.09, .25, .09]], ['k', '#3f9b4f', [.08, .52, 0], [.06, .22, .06], [0, 0, -.4]]] },
  tomate: { n: 'Tomate', p: 62, k: 'essen', m: [['S', '#f0483c', [0, .22, 0], [.24, .2, .24]], ['k4', '#3f9b4f', [0, .43, 0], [.15, .05, .15]]] },
  kuerbis: { n: 'Kürbis', p: 125, k: 'essen', m: [...[0, 1, 2, 3, 4, 5].map(i => ['s', i % 2 ? '#ff9a2e' : '#f58a1f', [Math.cos(i * 1.047) * .12, .22, Math.sin(i * 1.047) * .12], [.17, .22, .17]]), ['c', '#3f7a3f', [0, .47, 0], [.04, .14, .04]]] },
  s_karotte: { n: 'Karottensamen', p: 5, buy: 15, k: 'samen', crop: 'karotte', d: 1, m: seed('#ff8a3c') },
  s_tomate: { n: 'Tomatensamen', p: 8, buy: 25, k: 'samen', crop: 'tomate', d: 2, m: seed('#f0483c') },
  s_kuerbis: { n: 'Kürbissamen', p: 15, buy: 45, k: 'samen', crop: 'kuerbis', d: 3, m: seed('#ff9a2e') },
  // Fische: o Ort, h Stunden, r Seltenheit (Gewicht), rain nur bei Regen
  rotauge: { n: 'Rotauge', p: 22, k: 'fisch', o: 'See', r: 10, m: fish('#9fb7c9', '#e8f0f2', .9, .9, '#ff6f59') },
  karpfen: { n: 'Dicker Karpfen', p: 45, k: 'fisch', o: 'See', r: 6, m: fish('#c98b3f', '#f2d59b', 1.1, 1.35) },
  hecht: { n: 'Hecht', p: 130, k: 'fisch', o: 'See', r: 2, m: fish('#6f9a4a', '#dfe8b5', 1.45, .75) },
  mondwels: { n: 'Mondwels', p: 260, k: 'fisch', o: 'See', h: [21, 27], r: 2, m: fish('#4a4f9c', '#cfd3ff', 1.35, 1.1, '#ffe27a') },
  forelle: { n: 'Bachforelle', p: 30, k: 'fisch', o: 'Fluss', r: 10, m: fish('#b08a5a', '#ffe0b8', 1, .85, '#e05a4a') },
  stichling: { n: 'Stichling', p: 18, k: 'fisch', o: 'Fluss', r: 9, m: fish('#5fb3a8', '#ffd0c0', .65, .8) },
  lachs: { n: 'Lachs', p: 95, k: 'fisch', o: 'Fluss', r: 3, m: fish('#f0857a', '#ffd9cf', 1.3, 1) },
  goldforelle: { n: 'Goldforelle', p: 320, k: 'fisch', o: 'Fluss', h: [5, 10], r: 1.4, m: fish('#ffc21f', '#fff1a8', 1.1, 1, '#ff9a2e') },
  regenbogen: { n: 'Regenbogenfisch', p: 210, k: 'fisch', o: 'Fluss', rain: 1, r: 5, m: fish('#5b8cff', '#ff9ad5', 1.05, 1, '#ffd23f') },
  sardine: { n: 'Sardine', p: 16, k: 'fisch', o: 'Meer', r: 10, m: fish('#6fa0c9', '#f0f6fa', .8, .6) },
  kugel: { n: 'Kugelfisch', p: 85, k: 'fisch', o: 'Meer', r: 4, m: fish('#ffd05a', '#fff8dc', .75, 1.7) },
  schwert: { n: 'Schwertfisch', p: 380, k: 'fisch', o: 'Meer', r: 1.2, m: [...fish('#3f6fb0', '#dfeaf5', 1.4, 1), ['k', '#9fb7c9', [.78, .3, 0], [.035, .55, .035], [0, 0, -1.57]]] },
  // Krabbeltiere
  zitrone: { n: 'Zitronenfalter', p: 18, k: 'tier', o: 'Dorf', h: [6, 19], r: 8, fl: 1, m: fly('#ffe14d', '#fff3a0') },
  blaeuling: { n: 'Bläuling', p: 28, k: 'tier', o: 'Dorf', h: [6, 19], r: 5, fl: 1, m: fly('#5b8cff', '#a8c4ff') },
  pfau: { n: 'Pfauenauge', p: 48, k: 'tier', o: 'Wald', h: [6, 19], r: 6, fl: 1, m: fly('#e0533f', '#ffd23f') },
  marien: { n: 'Marienkäfer', p: 24, k: 'tier', o: 'Dorf', h: [6, 20], r: 5, m: bug('#f0483c', '#2e2622') },
  hirsch: { n: 'Hirschkäfer', p: 150, k: 'tier', o: 'Wald', h: [17, 27], r: 3, m: [...bug('#7a4a2e', '#4b2e1e'), ['t', '#4b2e1e', [0, .2, .42], [.1, .1, .1], [1.57, 0, 0]]] },
  gluehwurm: { n: 'Glühwürmchen', p: 60, k: 'tier', o: 'Wald', h: [20, 27], r: 8, fl: 1, m: [['s', '#4b3a2e', [0, .3, .1], [.08, .08, .14]], ['s', '#d8ff5a', [0, .3, -.1], [.11, .11, .14]]] },
  nachtfalter: { n: 'Nebelfalter', p: 110, k: 'tier', o: 'Dorf', h: [20, 27], r: 4, fl: 1, m: fly('#c9bdf5', '#8f7fd6') },
  libelle: { n: 'Moorlibelle', p: 75, k: 'tier', o: 'Moor', h: [6, 21], r: 6, fl: 1, m: [['s', '#1fb8a0', [0, .3, 0], [.05, .05, .3]], ...[-1, 1].flatMap(s => [['s', '#d8f8ff', [s * .2, .33, .08], [.2, .015, .06]], ['s', '#d8f8ff', [s * .18, .33, -.06], [.18, .015, .055]]])] },
  goldkaefer: { n: 'Goldkäfer', p: 400, k: 'tier', o: 'Moor', h: [6, 27], r: 1, m: bug('#ffc21f', '#b8860b') },
  krabbe: { n: 'Winkerkrabbe', p: 40, k: 'tier', o: 'Strand', h: [6, 27], r: 8, m: [['S', '#ff7a4d', [0, .18, 0], [.25, .14, .18]], ['s', '#ff9a6e', [-.3, .28, .08], [.13, .11, .08]], ['s', '#ff7a4d', [.27, .2, .08], [.07, .06, .05]], ['s', '#222', [-.07, .36, .08], [.035, .045, .035]], ['s', '#222', [.07, .36, .08], [.035, .045, .035]]] },
  // Grabungen
  muenze: { n: 'Alte Münze', p: 60, k: 'fund', r: 8, m: [['c', '#e0b23f', [0, .25, 0], [.23, .05, .23], [1.57, 0, 0]], ['o', '#fff0b0', [0, .25, .03], [.1, .1, .02]]] },
  krug: { n: 'Tonkrug', p: 75, k: 'fund', r: 7, m: [['S', '#c9703f', [0, .22, 0], [.21, .22, .21]], ['y', '#c9703f', [0, .45, 0], [.12, .16, .12]], ['t', '#a8582e', [.2, .32, 0], [.1, .1, .1]]] },
  schnecke: { n: 'Steinschnecke', p: 110, k: 'fund', r: 5, m: [['t', '#cbb894', [0, .25, 0], [.18, .18, .3]], ['t', '#b39f78', [.02, .25, 0], [.08, .08, .35]]] },
  zahn: { n: 'Riesenzahn', p: 180, k: 'fund', r: 3, m: [['k', '#fff4d6', [0, .3, 0], [.15, .5, .15], [3.14, 0, .15]], ['s', '#d8b98a', [0, .53, 0], [.18, .1, .16]]] },
  loeffel: { n: 'Silberlöffel', p: 65, k: 'fund', r: 7, m: [['s', '#dfe6ee', [0, .48, 0], [.12, .16, .04]], ['b', '#c4cdd8', [0, .2, 0], [.05, .4, .03, .01]]] },
  kompass: { n: 'Kompass', p: 140, k: 'fund', r: 4, m: [['c', '#c98b3f', [0, .25, 0], [.23, .1, .23], [1.57, 0, 0]], ['c', '#fff8e0', [0, .25, .05], [.19, .02, .19], [1.57, 0, 0]], ['o', '#f0483c', [0, .3, .07], [.04, .12, .02]]] },
  spieluhr: { n: 'Spieluhr', p: 220, k: 'fund', r: 2, m: [['b', '#c4568f', [0, .16, 0], [.44, .3, .34, .05]], ['b', '#ffd23f', [0, .32, 0], [.46, .05, .36, .02]], ['k', '#fff', [0, .45, 0], [.08, .2, .08]], ['s', '#ffd9c0', [0, .58, 0], [.055, .055, .055]]] },
  kristall: { n: 'Nebelkristall', p: 300, k: 'fund', r: 1.5, m: [['o', '#a79bff', [0, .3, 0], [.13, .3, .13]], ['o', '#c9c0ff', [.14, .2, .04], [.08, .19, .08], [0, 0, -.4]]] },
};
export const BOOK = Object.keys(ITEMS).filter(i => ['fisch', 'tier', 'fund', 'pflanze'].includes(ITEMS[i].k));
export const TOOLS = {
  angel: { n: 'Angel', m: [['c', '#a86f42', [0, .5, 0], [.03, 1.3, .03]], ['s', '#ff6f59', [0, 1.15, 0], [.05, .05, .05]]] },
  netz: { n: 'Kescher', m: [['c', '#a86f42', [0, .3, 0], [.03, .9, .03]], ['t', '#ff6f59', [0, .98, 0], [.22, .22, .15]], ['s', '#f4fbff', [0, .96, -.1], [.2, .2, .14]]] },
  axt: { n: 'Axt', m: [['c', '#a86f42', [0, .3, 0], [.035, .8, .035]], ['b', '#c4cdd8', [.12, .6, 0], [.28, .24, .07, .03]]] },
  hacke: { n: 'Spitzhacke', m: [['c', '#a86f42', [0, .3, 0], [.035, .85, .035]], ['k', '#8f9bab', [.19, .7, 0], [.06, .36, .06], [0, 0, -1.75]], ['k', '#8f9bab', [-.19, .7, 0], [.06, .36, .06], [0, 0, 1.75]]] },
  schaufel: { n: 'Schaufel', m: [['c', '#a86f42', [0, .3, 0], [.035, .8, .035]], ['b', '#8f9bab', [0, .8, 0], [.26, .32, .05, .05]]] },
  kanne: { n: 'Gießkanne', m: [['y', '#4aa8d8', [0, .2, 0], [.18, .3, .18]], ['c', '#4aa8d8', [.24, .28, 0], [.03, .34, .03], [0, 0, -.9]], ['t', '#2f7fae', [-.16, .3, 0], [.11, .11, .11]]] },
  laterne: { n: 'Sternlaterne', m: [['b', '#4b3a2e', [0, .08, 0], [.28, .06, .28, .02]], ['s', '#ffe27a', [0, .25, 0], [.12, .15, .12]], ['k4', '#4b3a2e', [0, .47, 0], [.24, .14, .24], [0, .785, 0]], ['t', '#4b3a2e', [0, .6, 0], [.07, .07, .07]]] },
};
// ---------- Möbel (auch für draußen) ----------  r = Kollisionsradius
const W = '#c98f5a', W2 = '#a86f42';
export const FURN = {
  stuhl: { n: 'Stuhl', p: 60, r: .4, m: [['b', W, [0, .42, 0], [.6, .1, .6]], ['b', W, [0, .8, -.26], [.6, .7, .09]], ...[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => ['c', W2, [a * .23, .2, b * .23], [.045, .42, .045]])] },
  tisch: { n: 'Runder Tisch', p: 120, r: .7, m: [['c', W, [0, .66, 0], [.75, .1, .75]], ['y', W2, [0, .33, 0], [.2, .62, .2]], ['c', W2, [0, .04, 0], [.4, .08, .4]]] },
  sofa: { n: 'Wolkensofa', p: 320, r: .9, m: [['b', '#6fb7e0', [0, .32, 0], [1.9, .45, .9, .18]], ['b', '#5aa3cf', [0, .7, -.33], [1.9, .8, .32, .15]], ['b', '#5aa3cf', [-.85, .5, 0], [.3, .6, .9, .14]], ['b', '#5aa3cf', [.85, .5, 0], [.3, .6, .9, .14]], ['S', '#ffd23f', [-.45, .7, -.08], [.23, .22, .12]]] },
  regal: { n: 'Bücherregal', p: 240, r: .6, m: [['b', W2, [0, .95, -.1], [1.25, 1.9, .42, .06]], ...[.35, .92, 1.48].flatMap((y, j) => [0, 1, 2, 3, 4].map(i => ['b', ['#ff6f59', '#ffd23f', '#2f9e6b', '#6fb7e0', '#c9a0e8'][(i + j) % 5], [-.42 + i * .2, y, .08], [.15, .36 + (i % 3) * .05, .25, .03]]))] },
  lampe: { n: 'Pilzlampe', p: 180, r: .35, lit: 1, m: [['y', '#fff1d6', [0, .35, 0], [.13, .7, .13]], ['h', '#ff6f59', [0, .62, 0], [.42, .35, .42]], ['s', '#fff8e0', [.18, .86, .24], [.07, .05, .07]], ['s', '#fff8e0', [-.2, .84, .2], [.06, .05, .06]]] },
  teppich: { n: 'Sternteppich', p: 90, r: 0, m: [['c', '#ff6f59', [0, .02, 0], [1.3, .03, 1.3]], ['c', '#fff1d6', [0, .03, 0], [1.08, .03, 1.08]], ['c', '#ffd23f', [0, .04, 0], [.6, .03, .6]]] },
  topf: { n: 'Zimmerpflanze', p: 70, r: .35, m: [['y', '#c9703f', [0, .2, 0], [.27, .4, .27], [3.14, 0, 0]], ...[0, 1, 2, 3, 4, 5].map(i => ['s', i % 2 ? '#3f9b4f' : '#54b45c', [Math.cos(i * 1.05) * .2, .7 + (i % 3) * .1, Math.sin(i * 1.05) * .2], [.1, .32, .05], [0, -i * 1.05, -.5]])] },
  kamin: { n: 'Kamin', p: 540, r: .8, lit: 1, m: [['b', '#b9a58c', [0, .65, -.1], [1.6, 1.3, .6, .1]], ['b', '#4b3a2e', [0, .5, .15], [.85, .72, .2, .06]], ['b', W2, [0, 1.35, -.05], [1.8, .14, .75, .05]], ['k', '#ff8a3c', [0, .42, .28], [.2, .5, .08]], ['k', '#ffe14d', [.03, .34, .32], [.11, .3, .06]]] },
  truhe: { n: 'Schatztruhe', p: 200, r: .55, m: [['b', W2, [0, .25, 0], [1, .5, .65, .06]], ['c', W, [0, .5, 0], [.32, 1, .32], [0, 0, 1.57]], ['b', '#ffd23f', [0, .48, .33], [.18, .22, .06, .02]]] },
  gramm: { n: 'Grammophon', p: 460, r: .4, m: [['b', W2, [0, .4, 0], [.62, .8, .62, .08]], ['c', '#2e2622', [0, .84, 0], [.25, .04, .25]], ['k', '#ffc93c', [.08, 1.28, -.05], [.34, .6, .34], [2.4, 0, .4]]] },
  aqua: { n: 'Aquarium', p: 380, r: .6, m: [['b', W, [0, .3, 0], [1.2, .6, .6, .06]], ['b', '#8fdcf5', [0, .9, 0], [1.1, .62, .5, .05]], ['s', '#ff8a3c', [.2, .92, .27], [.13, .08, .03]], ['s', '#ffd23f', [-.25, 1, .27], [.1, .06, .03]], ['k', '#3f9b4f', [-.05, .75, .26], [.06, .28, .03]]] },
  bank: { n: 'Gartenbank', p: 110, r: .7, m: [['b', W, [0, .42, .05], [1.6, .1, .5]], ['b', W, [0, .8, -.2], [1.6, .4, .08]], ['b', W2, [-.62, .4, -.03], [.12, .8, .5]], ['b', W2, [.62, .4, -.03], [.12, .8, .5]]] },
  laterne2: { n: 'Gartenlaterne', p: 160, r: .3, lit: 1, m: [['c', '#4b3a2e', [0, .8, 0], [.055, 1.6, .055]], ['c', '#4b3a2e', [0, .05, 0], [.2, .1, .2]], ['s', '#ffe27a', [0, 1.75, 0], [.19, .23, .19]], ['h', '#4b3a2e', [0, 1.9, 0], [.27, .15, .27]]] },
  kuebel: { n: 'Blumenkübel', p: 80, r: .45, m: [['y', W, [0, .22, 0], [.42, .44, .42], [3.14, 0, 0]], ...[0, 1, 2, 3, 4, 5, 6].map(i => ['s', ['#ff6f59', '#ffd23f', '#fff', '#c9a0e8'][i % 4], [Math.cos(i * .9) * .24, .52 + (i % 2) * .1, Math.sin(i * .9) * .24], [.13, .11, .13]]), ['s', '#54b45c', [0, .45, 0], [.38, .14, .38]]] },
  zaun: { n: 'Zaunstück', p: 25, r: .4, m: [...[-.4, 0, .4].map(x => ['b', '#fff8e6', [x, .4, 0], [.2, .8, .08, .05]]), ['b', '#f0e2c2', [0, .55, -.05], [1.05, .1, .06]], ['b', '#f0e2c2', [0, .25, -.05], [1.05, .1, .06]]] },
  brunnen2: { n: 'Zierbrunnen', p: 700, r: 1, m: [['c', '#d8d2c4', [0, .22, 0], [1.05, .44, 1.05]], ['c', '#7fd4ee', [0, .43, 0], [.88, .05, .88]], ['y', '#c9c2b2', [0, .7, 0], [.2, .7, .2]], ['h', '#d8d2c4', [0, 1.15, 0], [.5, .16, .5], [3.14, 0, 0]], ['s', '#bfeefb', [0, 1.25, 0], [.2, .22, .2]]] },
  vogel: { n: 'Vogelhäuschen', p: 95, r: .3, m: [['c', W2, [0, .7, 0], [.05, 1.4, .05]], ['b', '#ffd98a', [0, 1.55, 0], [.5, .45, .45, .05]], ['k4', '#ff6f59', [0, 1.95, 0], [.5, .4, .5], [0, .785, 0]], ['s', '#4b3a2e', [0, 1.57, .22], [.09, .09, .03]]] },
};

// ---------- Figuren ----------
const eye = (x, y, z, s = 1) => [['S', '#2e2622', [x, y, z], [.07 * s, .118 * s, .036]], ['s', '#fff', [x + .02, y + .05 * s, z + .029], [.027 * s, .035 * s, .012]], ['s', '#8a6a5e', [x - .012, y - .055 * s, z + .026], [.03 * s, .026 * s, .01]]];
const eyes = (x, y, z, s) => [...eye(-x, y, z, s), ...eye(x, y, z, s)];
const cheek = (y, z, c = '#ff9d8a') => [['s', c, [-.29, y, z], [.075, .05, .03]], ['s', c, [.29, y, z], [.075, .05, .03]]];
export const CHARS = {
  du: { body: [['S', '#3f8fd0', [0, .2, 0], [.27, .3, .23]], ['t', '#ffd23f', [0, .45, 0], [.19, .19, .28], [1.57, 0, 0]], ['b', '#ffd23f', [.13, .3, .2], [.12, .3, .07, .03]], ['s', '#fff', [-.09, .26, .215], [.03, .03, .02]], ['s', '#fff', [-.09, .14, .225], [.03, .03, .02]]],
    head: [['S', '#ffd9b8', [0, .38, 0], [.45, .41, .41]], ['S', '#d9652f', [0, .5, -.07], [.47, .37, .42]], ['s', '#d9652f', [-.2, .66, .28], [.2, .11, .15], [0, 0, .5]], ['s', '#e87a3f', [.1, .7, .26], [.24, .11, .16], [0, 0, -.25]], ['k', '#d9652f', [.05, .95, -.02], [.09, .24, .09], [0, 0, -.4]], ['s', '#ffd9b8', [-.44, .34, .02], [.08, .1, .06]], ['s', '#ffd9b8', [.44, .34, .02], [.08, .1, .06]], ['s', '#f5b48f', [0, .32, .42], [.05, .04, .04]], ['s', '#b8483f', [0, .215, .383], [.088, .068, .03]], ['s', '#ff9a94', [0, .178, .392], [.05, .025, .024]], ['s', '#ffd9b8', [0, .252, .384], [.11, .042, .042]], ...cheek(.26, .33)], eyes: eyes(.17, .38, .375), arm: ['#3f8fd0', '#ffd9b8'], leg: ['#4b3a2e', '#ff6f59'] },
  ottilie: { n: 'Ottilie', body: [['S', '#9a6b48', [0, .22, 0], [.31, .34, .27]], ['S', '#ff8fa0', [0, .19, .05], [.29, .3, .25]], ['b', '#fff1d6', [0, .16, .29], [.24, .18, .04, .03]], ['s', '#9a6b48', [0, .05, -.35], [.12, .1, .3], [.4, 0, 0]]],
    head: [['S', '#9a6b48', [0, .36, 0], [.45, .37, .39]], ['S', '#f5dfc0', [0, .25, .22], [.27, .19, .2]], ['s', '#4b2e22', [0, .33, .42], [.085, .06, .05]], ['s', '#b8483f', [0, .2, .405], [.075, .06, .03]], ['s', '#f5dfc0', [0, .238, .408], [.095, .036, .04]], ['s', '#ffb0a0', [-.3, .28, .27], [.07, .05, .04]], ['s', '#ffb0a0', [.3, .28, .27], [.07, .05, .04]], ['s', '#7d5337', [-.36, .62, 0], [.11, .11, .07]], ['s', '#7d5337', [.36, .62, 0], [.11, .11, .07]], ['s', '#ff6f59', [.3, .7, .12], [.14, .1, .06], [0, 0, .6]], ['s', '#ff6f59', [.47, .62, .12], [.12, .09, .06], [0, 0, -.6]], ['s', '#ffd23f', [.38, .66, .15], [.05, .05, .05]]], eyes: eyes(.2, .43, .35), arm: ['#9a6b48', '#7d5337'], leg: ['#9a6b48', '#7d5337'] },
  bruno: { n: 'Bruno', body: [['S', '#6f7480', [0, .23, 0], [.36, .36, .3]], ['b', '#c98f5a', [0, .16, .16], [.46, .44, .3, .1]], ['b', '#a86f42', [0, .08, .32], [.24, .14, .04, .02]], ['c', '#ffd23f', [.07, .19, .34], [.02, .22, .02]]],
    head: [['S', '#f7f3ea', [0, .36, 0], [.46, .38, .4]], ['s', '#3d3f47', [-.21, .42, .1], [.12, .33, .34]], ['s', '#3d3f47', [.21, .42, .1], [.12, .33, .34]], ['S', '#fffaf0', [0, .24, .26], [.19, .16, .24]], ['s', '#2e2622', [0, .32, .48], [.08, .06, .05]], ['s', '#b8483f', [0, .17, .475], [.065, .05, .03]], ['s', '#fffaf0', [0, .205, .478], [.085, .032, .04]], ['s', '#3d3f47', [-.33, .66, -.03], [.11, .12, .07]], ['s', '#3d3f47', [.33, .66, -.03], [.11, .12, .07]], ['h', '#ffc93c', [0, .62, 0], [.36, .24, .34]], ['c', '#ffc93c', [0, .63, .1], [.42, .04, .4]]], eyes: [['s', '#fff', [-.2, .4, .4], [.075, .1, .05]], ['s', '#fff', [.2, .4, .4], [.075, .1, .05]], ['s', '#2e2622', [-.19, .4, .44], [.045, .07, .03]], ['s', '#2e2622', [.19, .4, .44], [.045, .07, .03]]], arm: ['#6f7480', '#3d3f47'], leg: ['#4a5a78', '#3d3f47'] },
  fips: { n: 'Fips', body: [['S', '#f0cfa0', [0, .2, .03], [.28, .3, .24]], ['S', '#57b894', [0, .16, .06], [.27, .24, .23]], ...[...Array(14)].map((_, i) => ['k', i % 2 ? '#7a5a45' : '#5f4535', [Math.sin(i * 2.4) * .2, .06 + (i % 5) * .1, -.17 - .05 * Math.cos(i)], [.09, .28, .09], [-1.7, 0, Math.sin(i * 2.4) * .7]])],
    head: [['S', '#f0cfa0', [0, .34, .05], [.41, .35, .36]], ['k', '#f0cfa0', [0, .28, .46], [.15, .28, .13], [1.57, 0, 0]], ['s', '#2e2622', [0, .29, .6], [.065, .06, .055]], ...[...Array(30)].map((_, i) => { const a = i * 2.4, r = Math.sqrt(i / 30) * 1.35; return ['k', i % 2 ? '#7a5a45' : '#5f4535', [Math.sin(a) * Math.sin(r) * .4, .4 + Math.cos(r) * .32 * .9, -.08 + Math.cos(a) * Math.sin(r) * .3 - .05], [.1, .3, .1], [Math.cos(a) * r * .8 - .55, 0, -Math.sin(a) * r * .8]]; }), ['t', '#ff6f59', [-.18, .37, .39], [.12, .12, .1]], ['t', '#ff6f59', [.18, .37, .39], [.12, .12, .1]], ...cheek(.24, .32)], eyes: eyes(.18, .37, .37, .85), arm: ['#f0cfa0', '#f0cfa0'], leg: ['#f0cfa0', '#c99a6a'] },
  kasimir: { n: 'Kasimir', body: [['S', '#6fa84a', [0, .2, 0], [.4, .32, .33]], ['S', '#d9e8a0', [0, .16, .08], [.32, .25, .27]], ['b', '#6b4a8f', [0, .36, 0], [.6, .14, .5, .07]]],
    head: [['S', '#7ab854', [0, .3, 0], [.55, .32, .42]], ['s', '#7ab854', [-.25, .56, .1], [.17, .17, .16]], ['s', '#7ab854', [.25, .56, .1], [.17, .17, .16]], ['b', '#4b6e2e', [0, .22, .4], [.55, .025, .06, .01]], ['c', '#4b3a5e', [0, .66, -.12], [.3, .04, .3]], ['y', '#4b3a5e', [0, .85, -.12], [.2, .4, .2]], ['c', '#ffd23f', [0, .72, -.12], [.205, .06, .205]]], eyes: [['s', '#fff8d0', [-.25, .57, .2], [.11, .11, .08]], ['s', '#fff8d0', [.25, .57, .2], [.11, .11, .08]], ['s', '#2e2622', [-.25, .57, .27], [.08, .045, .03]], ['s', '#2e2622', [.25, .57, .27], [.08, .045, .03]]], arm: ['#6fa84a', '#7ab854'], leg: ['#6fa84a', '#7ab854'] },
};

// ---------- Gespräche ----------
export const TALK = {
  ottilie: { hi: ['Na, Goldschatz? Heute schon was Schönes gefunden?', 'Handel ist wie Angeln. Man braucht Geduld und einen guten Hut.', 'Früher stand hier jeden Morgen eine Schlange bis zum Brunnen!', 'Ich habe neue Rezepte in der Kiste. Riecht ein bisschen nach Fisch, geht aber wieder weg.', 'Karotten sind morgen reif, Kürbisse brauchen drei Tage. Und gießen nicht vergessen!'], n: ['Nachts bleibe ich nah am Licht. Im Dunkeln verwechsle ich sonst Käse und Seife!'], r: ['Regen! Bei Regen beißt im Fluss ein ganz besonderer Fisch.'], f: ['Weißt du was? Ich war kurz davor, auch wegzugehen. Dann kamst du.'] },
  bruno: { hi: ['Zwei Mal messen, ein Mal sägen. Und dann noch mal von vorne.', 'Dein Haus hat gute Knochen. Da geht noch was.', 'Die roten Äpfel sind super. Ich nehm immer zwei. Einen für jetzt, einen für gleich.', 'Hab mir heute nur einmal auf den Daumen gehauen. Guter Tag.', 'Am Dorfbrunnen hängt meine Liste mit Dorfprojekten. Schau mal drauf.'], n: ['Um die Uhrzeit sollte man schlafen. Ich hab nur meinen Zollstock verloren.'], r: ['Feuchtes Holz verzieht sich. Ich auch.'], f: ['Ich bau dir irgendwann einen Balkon. Ehrenwort unter Freunden.'] },
  fips: { hi: ['Pssst! Wenn du langsam gehst, hauen die Tierchen nicht ab.', 'Kreuze im Boden? Schaufel raus! Darunter liegt fast immer etwas.', 'Wusstest du, dass Hirschkäfer erst am Abend aufstehen? Wie ich!', 'Mein Buch hat noch so viele leere Seiten …', 'Der Goldkäfer lebt im Moor. Ich habe ihn erst ein Mal gesehen. Von hinten.'], n: ['Glühwürmchen! Überall Glühwürmchen! Im Wald! Los!'], r: ['Regenwetter ist Forscherwetter.'], f: ['Ich habe eine Käferart nach dir benannt. Er ist etwas pummelig, aber sehr nett.'] },
  kasimir: { hi: ['Quaak. Der Matsch blubbert heute besonders schön. Hör mal hin.', 'Der Nebel ist nicht böse. Er ist nur einsam, seit der Stern fort ist.', 'Leuchtpilze schmecken nach Batterie. Ich mag das.', 'Hundertzwölf Jahre bin ich alt. Oder zwölf. Ich hab mich verzählt.'], n: ['Nachts glitzert das Moor. Schön, was? Fass nichts an.'], r: ['Ahh. Endlich ordentliches Wetter.'], f: ['Du riechst nicht mehr nach Fremder. Du riechst nach Moor. Das ist ein Kompliment.'] },
};
export const PAGES = [
  ['Seite 1: Der letzte Sommer', '„Rüggeberg im Hochsommer. Alle Fenster offen, Musik am Brunnen. Und oben auf dem Hügel leuchtet der Stern im Turm, wie jede Nacht. Solange er brennt, bleibt der Nebel hinter den Bergen.“'],
  ['Seite 2: Der Knall', '„Heute Nacht hat es gescheppert. Der Stern ist zerbrochen! Hunderte Splitter sind wie Sternschnuppen über das ganze Tal geflogen. Am Morgen stand Nebel im Wald.“'],
  ['Seite 3: Die leeren Häuser', '„Erst gingen die Bäcker, dann die Müllers. Der Nebel nimmt einem nichts Schlimmes, nur die Lust zu bleiben. Ich habe eine Laterne gebaut, die ihn zurückdrängt. Kasimir hebt sie auf, für jemanden mit Mut.“'],
  ['Seite 4: An dich', '„Wenn du das liest, brennt der Stern wieder. Ich wusste, dass du kommst. Ich bin dem Nebel nach Osten gefolgt, übers Meer. Dort gibt es noch einen Turm. Pass gut auf das Häuschen auf. Deine Oma Wilma.“'],
];
// ---------- Kleine Modelle für Knöpfe und Menüs ----------
export const UI = {
  rucksack: [['b', '#ff7d62', [0, .55, 0], [1.1, 1.2, .62, .26]], ['b', '#f0664b', [0, .36, .34], [.8, .52, .26, .1]], ['b', '#ffd9a0', [0, .56, .47], [.84, .08, .06, .02]], ['b', '#ff9a7e', [0, .98, .1], [1.14, .42, .6, .18]], ['b', '#8a4a2e', [-.26, .82, .4], [.12, .42, .08, .03]], ['b', '#8a4a2e', [.26, .82, .4], [.12, .42, .08, .03]], ['b', '#ffd23f', [-.26, .68, .45], [.17, .13, .06, .03]], ['b', '#ffd23f', [.26, .68, .45], [.17, .13, .06, .03]], ['t', '#8a4a2e', [0, 1.24, 0], [.18, .18, .3]], ['c', '#6fb7e0', [0, 1.3, -.08], [.17, 1.2, .17], [0, 0, 1.57]], ['s', '#4aa0d0', [.61, 1.3, -.08], [.03, .15, .15]]],
  buch: [['b', '#2f9e6b', [0, .5, 0], [.95, 1.2, .3, .06]], ['b', '#fff8e6', [.05, .5, 0], [.93, 1.1, .22, .03]], ['b', '#37b27a', [0, .5, .15], [.98, 1.22, .06, .03]], ['b', '#1f7a50', [-.44, .5, 0], [.12, 1.22, .34, .05]], ['s', '#ffd23f', [-.05, .6, .19], [.17, .2, .03], [0, 0, .5]], ['s', '#ffd23f', [.25, .6, .19], [.17, .2, .03], [0, 0, -.5]], ['s', '#fff3b0', [-.02, .38, .19], [.11, .12, .03]], ['s', '#fff3b0', [.22, .38, .19], [.11, .12, .03]], ['s', '#4b3a2e', [.1, .5, .2], [.035, .2, .035]]],
  karte: [['b', '#f7e3b0', [-.42, .5, .02], [.46, .95, .05, .02], [0, .4, 0]], ['b', '#fff0c8', [0, .5, .02], [.46, .95, .05, .02], [0, -.4, 0]], ['b', '#f7e3b0', [.42, .5, .02], [.46, .95, .05, .02], [0, .4, 0]], ['s', '#6fc46a', [-.4, .66, .06], [.16, .16, .03], [0, .4, 0]], ['s', '#6fb7e0', [.04, .3, .07], [.17, .12, .03], [0, -.4, 0]], ['s', '#ff6f59', [.4, .82, .16], [.17, .17, .12]], ['k', '#ff6f59', [.4, .6, .16], [.13, .32, .09], [3.14, 0, 0]], ['s', '#fff', [.4, .84, .27], [.06, .06, .03]]],
  zahnrad: [['c', '#8fa3b8', [0, .5, 0], [.4, .22, .4], [1.57, 0, 0]], ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => ['b', '#8fa3b8', [Math.cos(i * .785) * .44, .5 + Math.sin(i * .785) * .44, 0], [.24, .2, .2, .05], [0, 0, i * .785]]), ['c', '#ffd23f', [0, .5, .06], [.2, .22, .2], [1.57, 0, 0]], ['c', '#fff3b0', [0, .5, .1], [.1, .2, .1], [1.57, 0, 0]]],
  reden: [['S', '#ffffff', [0, .55, 0], [.62, .46, .2]], ['k', '#ffffff', [-.34, .12, 0], [.16, .36, .12], [3.14, 0, -.5]], ['s', '#ff6f59', [-.28, .56, .2], [.09, .09, .05]], ['s', '#ffc93c', [0, .56, .22], [.09, .09, .05]], ['s', '#2f9e6b', [.28, .56, .2], [.09, .09, .05]]],
  tuer: [['b', '#fff8e6', [0, .6, -.04], [.95, 1.3, .12, .06]], ['b', '#ff6f59', [0, .57, .04], [.74, 1.12, .1, .05]], ['b', '#ff9a86', [0, .8, .09], [.5, .4, .05, .03]], ['b', '#ff9a86', [0, .3, .09], [.5, .36, .05, .03]], ['s', '#ffd23f', [.27, .55, .13], [.07, .07, .06]]],
  bett: [['b', '#a86f42', [0, .2, 0], [.9, .28, 1.3, .06]], ['b', '#fff', [0, .38, 0], [.82, .2, 1.24, .08]], ['b', '#4aa8d8', [0, .44, .2], [.9, .2, .86, .08]], ['b', '#fff', [0, .54, -.4], [.6, .16, .3, .07]], ['b', '#a86f42', [0, .5, -.66], [.95, .8, .1, .05]]],
  hand: [['S', '#ffe0c0', [0, .36, 0], [.31, .32, .17]], ...[-.23, -.08, .08, .23].map((x, i) => ['s', '#ffe0c0', [x * 1.05, .72 + (i % 3 ? .05 : -.02), 0], [.085, .24, .09], [0, 0, -x * .5]]), ['s', '#ffe0c0', [.36, .4, .04], [.09, .22, .1], [0, 0, -.9]], ['c', '#3f8fd0', [0, .02, 0], [.25, .24, .2]]],
  hammer: [['c', '#a86f42', [0, .35, 0], [.07, 1, .07]], ['b', '#8f9bab', [0, .86, 0], [.7, .3, .28, .06]], ['b', '#c4cdd8', [.36, .86, 0], [.14, .36, .34, .05]]],
  schild: [['c', '#a86f42', [0, .3, 0], [.07, .9, .07]], ['b', '#c98f5a', [0, .8, .05], [1, .62, .1, .06]], ['b', '#fff1d6', [0, .8, .11], [.82, .46, .04, .03]], ['b', '#4b3a2e', [0, .9, .14], [.6, .05, .02, .01]], ['b', '#4b3a2e', [-.1, .76, .14], [.4, .05, .02, .01]]],
  auge: [['S', '#fff', [0, .4, 0], [.55, .34, .2]], ['s', '#4aa8d8', [0, .4, .15], [.21, .22, .1]], ['s', '#2e2622', [0, .4, .23], [.11, .12, .05]], ['s', '#fff', [.07, .48, .27], [.05, .05, .02]]],
  brief: [['b', '#fff8e0', [0, .5, 0], [.8, 1, .06, .02], [0, 0, .08]], ...[0, 1, 2, 3].map(i => ['b', '#b9a88c', [-.02 - (i % 2) * .06, .75 - i * .16, .05], [.52 - (i % 2) * .12, .04, .02, .01], [0, 0, .08]]), ['s', '#ff6f59', [.24, .16, .06], [.09, .09, .03]]],
  sessel: FURN.sofa.m,
  spiegel: [['b', '#a86f42', [0, .6, 0], [.8, 1.3, .1, .2]], ['b', '#c5ecf7', [0, .6, .05], [.62, 1.1, .06, .16]], ['b', '#ffffff', [-.12, .8, .09], [.08, .4, .02, .01], [0, 0, -.5]]],
};

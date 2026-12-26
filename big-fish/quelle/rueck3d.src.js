// Saisonrückblick: drei echte 3D-Szenen (three.js), nur beim Rückblick geladen
import { WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Group, Mesh, Points, Sprite, SpriteMaterial, PointsMaterial, MeshPhysicalMaterial, MeshStandardMaterial, MeshBasicMaterial, ShapePath, ExtrudeGeometry, LatheGeometry, CylinderGeometry, TorusGeometry, PlaneGeometry, SphereGeometry, BoxGeometry, Shape, BufferGeometry, Float32BufferAttribute, Vector2, Vector3, CanvasTexture, SpotLight, PointLight, HemisphereLight, PMREMGenerator, ACESFilmicToneMapping, SRGBColorSpace, PCFSoftShadowMap, RepeatWrapping, AdditiveBlending, DoubleSide, Path } from 'three';
import ZIF from './ziffern.json';
const RING = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, aus = t => 1 - Math.pow(1 - cl(t), 3), weich = t => { t = cl(t); return t * t * (3 - 2 * t); };
let R = null, lauf = 0; // ein Renderer für alle Karten
const zufall = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
function leinwand(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; }
const tex = (c, farbe = true) => { const t = new CanvasTexture(c); if (farbe) t.colorSpace = SRGBColorSpace; t.anisotropy = 8; return t; };
// ---- Oberflächen ----
let CACHE = {};
const merk = (k, f) => CACHE[k] || (CACHE[k] = f());
const holz = (a, b) => merk('h' + a, () => { const t = tex(leinwand(512, 512, (x, w, h) => { const r = zufall(7); x.fillStyle = a; x.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { x.strokeStyle = b; x.globalAlpha = .05 + r() * .2; x.lineWidth = .6 + r() * 2.6; const y = r() * h, q = r() * 14; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(w * .3, y + q, w * .6, y - q, w, y + r() * 6); x.stroke(); } })); t.wrapS = t.wrapT = RepeatWrapping; return t; });
const buerste = () => merk('b', () => { const t = tex(leinwand(256, 256, (x, w, h) => { const r = zufall(11); x.fillStyle = '#888'; x.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { x.globalAlpha = .25; x.fillStyle = r() > .5 ? '#fff' : '#333'; x.fillRect(r() * w - 40, r() * h, 60 + r() * 160, .7); } }), false); t.wrapS = t.wrapT = RepeatWrapping; return t; });
const schein = () => merk('s', () => tex(leinwand(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); })));
const strahlTex = () => merk('k', () => tex(leinwand(256, 512, (x, w, h) => { const d = x.createImageData(w, h); for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { const v = y / h, b = .06 + v * .36, u = Math.abs(i / w - .5) / b, k = Math.exp(-u * u * 2.2) * Math.pow(1 - v, 1.5) * (.35 + .65 * Math.min(1, y / 12)), o = (y * w + i) * 4; d.data[o] = d.data[o + 1] = d.data[o + 2] = 255; d.data[o + 3] = Math.max(0, Math.min(255, k * 255)); } x.putImageData(d, 0, 0); })));
const STOFF = {
  holz: () => new MeshPhysicalMaterial({ color: '#d99a5b', map: holz('#b06a34', '#4a2410'), roughness: .42, clearcoat: .7, clearcoatRoughness: .25 }),
  kupfer: () => new MeshPhysicalMaterial({ color: '#d2794a', metalness: 1, roughness: .3, roughnessMap: buerste(), bumpMap: buerste(), bumpScale: .3 }),
  stahl: () => new MeshPhysicalMaterial({ color: '#c3ccd2', metalness: 1, roughness: .36, bumpMap: buerste(), bumpScale: .4 }),
  lack: () => new MeshPhysicalMaterial({ color: '#c81f1f', metalness: .1, roughness: .3, clearcoat: 1, clearcoatRoughness: .04 }),
  silber: () => new MeshPhysicalMaterial({ color: '#eef2f4', metalness: 1, roughness: .12 }),
  bronze: () => new MeshPhysicalMaterial({ color: '#b98a4a', metalness: 1, roughness: .22 }),
  gold: () => new MeshPhysicalMaterial({ color: '#ffc14a', metalness: 1, roughness: .16 }),
  creme: () => new MeshPhysicalMaterial({ color: '#f4e9cf', roughness: .28, clearcoat: 1, clearcoatRoughness: .08 }),
  matt: () => new MeshPhysicalMaterial({ color: '#4a4f55', metalness: .7, roughness: .62 }) };
// ---- Ziffern als Körper ----
function zeichen(c, tiefe = 210) {
  return merk('z' + c + tiefe, () => {
    const [breite, pfad] = ZIF[c], P = new ShapePath(), z = pfad.match(/[A-Z]|-?[\d.]+/g); let i = 0, b = '', x = 0, y = 0; const n = () => parseFloat(z[i++]);
    while (i < z.length) { if (/[A-Z]/.test(z[i])) b = z[i++]; if (b === 'M') { x = n(); y = n(); P.moveTo(x, y); b = 'L'; } else if (b === 'L') { x = n(); y = n(); P.lineTo(x, y); } else if (b === 'H') { x = n(); P.lineTo(x, y); } else if (b === 'V') { y = n(); P.lineTo(x, y); } else if (b === 'Q') { const a = n(), d = n(); x = n(); y = n(); P.quadraticCurveTo(a, d, x, y); } else if (b === 'C') { const a = n(), d = n(), e = n(), f = n(); x = n(); y = n(); P.bezierCurveTo(a, d, e, f, x, y); } else if (b === 'Z') { P.currentPath?.closePath(); b = ''; } else i++; }
    const g = new ExtrudeGeometry(P.toShapes(false), { depth: tiefe, bevelEnabled: true, bevelThickness: 26, bevelSize: 15, bevelOffset: -9, bevelSegments: 5, curveSegments: 14 }); g.scale(.001, .001, .001); g.translate(0, 0, -tiefe / 2000);
    const uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * .0014, uv.getY(k) * .0014); // Holz- und Bürstenbild in passender Größe
    return { g, w: breite / 1000 };
  });
}
function zahl(text, stoff) { const G = new Group(); let x = 0; for (const c of String(text)) { const { g, w } = zeichen(c), m = new Mesh(g, stoff); m.position.x = x; m.castShadow = m.receiveShadow = true; G.add(m); x += w; } G.children.forEach(m => m.position.x -= x / 2); G.userData.w = x; return G; }
// ---- Licht und Raum ----
function umgebung(farben) { // weiche Lichtflächen, die sich im Metall spiegeln
  const s = new Scene(), b = (c, st, x, y, z, w, h) => { const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(st), side: DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.background = new Color(farben[0]).multiplyScalar(.35); b('#fff4dc', 9, 0, 7, 3, 7, 2.2); b(farben[1], 7, -7, 2, 2, 1.6, 6); b(farben[2], 6, 7, 1.5, 1, 1.4, 7); b('#ffffff', 5, 2.5, 3.5, 7, .7, 3.4); b(farben[1], 2.4, 0, 1, -8, 12, 3); b('#fff1da', 2.6, -3.2, 2.2, 7, 3.2, 5); b('#ffe2b8', 1.5, 3.6, .8, 7.5, 2.6, 4); b('#ffffff', 7, -1, 1.4, 8, .5, 6); b(farben[1], 1.3, 0, -4, 5, 9, 4); b('#ffe9c8', 1.1, 1.5, -2.6, 7, 5, 2);
  const p = new PMREMGenerator(R), t = p.fromScene(s, .03).texture; p.dispose(); return t;
}
function raum(F, r) { // Bühne mit spiegelndem Boden, Lichtkegeln und Staub im Licht
  const S = new Scene(); S.background = new Color(F.tief); S.fog = new Fog(F.tief, 5, 13); S.environment = umgebung([F.tief, F.a, F.b]); S.environmentIntensity = 1.05;
  const boden = new Mesh(new PlaneGeometry(40, 40), new MeshPhysicalMaterial({ color: new Color(F.boden).multiplyScalar(.55), envMapIntensity: .35, metalness: .3, roughness: .34, transparent: true, opacity: .86, clearcoat: .15, clearcoatRoughness: .3 })); boden.rotation.x = -Math.PI / 2; boden.receiveShadow = true; S.add(boden);
  const haupt = new SpotLight('#fff1d6', 95, 16, .42, .6, 1.8); haupt.position.set(1.6, 5.4, 3.8); haupt.target.position.set(0, .5, 0); haupt.castShadow = true; haupt.shadow.mapSize.set(1024, 1024); haupt.shadow.radius = 5; haupt.shadow.bias = -.0004; haupt.shadow.normalBias = .02; S.add(haupt, haupt.target);
  const l = new SpotLight(F.a, 40, 14, .5, 1, 1.7), q = new SpotLight(F.b, 36, 14, .5, 1, 1.7); l.position.set(-4, 3, -2.6); q.position.set(4, 2.4, -2.6); l.target.position.set(0, .7, 0); q.target.position.set(0, .7, 0); S.add(l, l.target, q, q.target);
  const kegel = []; for (let i = 0; i < 6; i++) { const m = new Mesh(new PlaneGeometry(3, 4.4), new MeshBasicMaterial({ map: strahlTex(), color: i % 2 ? F.a : F.b, transparent: true, opacity: .42, blending: AdditiveBlending, depthWrite: false, side: DoubleSide, fog: false })), g = new Group(); m.position.y = -2.2; g.add(m); g.position.set((i - 2.5) * 1.05, 5.7, -2.6 - (i % 2) * .8); g.userData.p = r() * 6; S.add(g); kegel.push(g); }
  const n = 170, p = []; for (let i = 0; i < n; i++) p.push((r() - .5) * 7, r() * 4, (r() - .5) * 5 + .4); const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); const staub = new Points(g, new PointsMaterial({ map: schein(), color: '#ffe9c4', size: .032, transparent: true, opacity: .55, blending: AdditiveBlending, depthWrite: false })); S.add(staub);
  S.userData = { t(t) { kegel.forEach((k, i) => { k.rotation.z = Math.sin(t * .5 + k.userData.p) * .32; }); staub.position.y = (t * .035) % .6; staub.rotation.y = t * .02; }, haupt, l, q, boden };
  return S;
}
const spiegel = (S, g) => { const m = g.clone(true), o = new Group(); m.traverse(x => { x.castShadow = x.receiveShadow = false; }); o.scale.y = -1; o.add(m); S.add(o); return m; };
// ---- Pokale ----
function pokal(art, stoff) {
  const G = new Group(), P = a => a.map(([x, y]) => new Vector2(x, y)), dreh = (a, s = stoff) => { const m = new Mesh(new LatheGeometry(P(a), 72), s); m.castShadow = m.receiveShadow = true; G.add(m); return m; };
  const stein = new MeshPhysicalMaterial({ color: '#15161a', roughness: .16, clearcoat: 1, clearcoatRoughness: .05, side: DoubleSide }); stoff.side = DoubleSide;
  const sockel = (r, h) => { dreh([[0, 0], [r, 0], [r, .03], [r * .96, .05], [r * .96, h - .04], [r * .9, h], [0, h]], stein); const p = new Mesh(new BoxGeometry(r * .9, h * .42, .012), stoff); p.position.set(0, h * .5, r * .965); G.add(p); };
  const rund = pts => { const s = new Shape(); s.moveTo(...pts[0]); s.splineThru(pts.slice(1).map(p => new Vector2(...p))); return s.getSpacedPoints(60).map(p => [p.x, p.y]); };
  const henkel = (r, y, w, d = .03) => [-1, 1].forEach(v => { const m = new Mesh(new TorusGeometry(r, d, 18, 60, Math.PI * 1.12), stoff); m.position.set(v * w, y, 0); m.rotation.z = v > 0 ? -Math.PI * .56 : Math.PI * .44; m.castShadow = true; G.add(m); });
  if (art === 'gross') { sockel(.36, .26); dreh([[0, .26], ...rund([[.24, .26], [.2, .31], [.07, .4], [.06, .52], [.11, .57], [.07, .62], [.2, .7], [.4, .92], [.45, 1.24], [.43, 1.4]]), [.47, 1.42], [.46, 1.44], [.41, 1.42], ...rund([[.4, 1.38], [.41, 1.2], [.35, .92], [0, .76]])]); henkel(.25, 1.14, .43, .032); }
  else if (art === 'schale') { sockel(.3, .2); dreh([[0, .2], ...rund([[.2, .2], [.12, .28], [.05, .42], [.05, .62], [.1, .68], [.06, .73], [.3, .8], [.55, .93], [.66, 1.1]]), [.68, 1.12], [.64, 1.12], ...rund([[.62, 1.08], [.5, .95], [.28, .86], [0, .84]])]); }
  else if (art === 'pfeil') { sockel(.32, .24); const d = pfeil('#d3302a', stoff); d.scale.setScalar(.82); d.rotation.x = -Math.PI / 2; d.position.y = .32; d.rotation.z = .4; G.add(d); dreh([[0, .24], [.2, .24], [.1, .3], [.03, .38], [0, .4]]); }
  else { sockel(.26, .18); dreh([[0, .18], ...rund([[.18, .18], [.08, .26], [.05, .4], [.08, .46], [.05, .5], [.2, .62], [.29, .86], [.3, 1.12]]), [.32, 1.14], [.28, 1.13], ...rund([[.275, 1.08], [.26, .86], [.17, .66], [0, .6]])]); henkel(.17, .92, .27, .022); }
  return G;
}
// ---- Pfeil: Spitze bei 0, Flug in Richtung -z, Einheit 10 cm ----
function pfeil(farbe, barrel) {
  const G = new Group(), L = (a, m) => { const g = new LatheGeometry(a.map(([r, z]) => new Vector2(r, z)), 28); g.rotateX(Math.PI / 2); const x = new Mesh(g, m); x.castShadow = true; G.add(x); return x; };
  const metall = barrel || new MeshPhysicalMaterial({ color: '#b9bfc4', metalness: 1, roughness: .24 }), spitz = new MeshStandardMaterial({ color: '#e9edf0', metalness: 1, roughness: .15 }), schaft = new MeshPhysicalMaterial({ color: '#17181b', roughness: .3, clearcoat: 1 });
  L([[0, -.03], [.011, .05], [.012, .3], [.012, .34]], spitz); const b = [[.012, .3], [.026, .34]]; for (let i = 0; i < 17; i++) { const z = .36 + i * .024, r = .032 + Math.sin(i / 16 * Math.PI) * .006; b.push([r, z], [r, z + .015], [r - .006, z + .017], [r - .006, z + .022]); } b.push([.024, .79], [.018, .82]); L(b, metall); L([[.018, .82], [.022, .84], [.017, .9], [.017, 1.2], [.01, 1.26]], schaft);
  const f = new Shape(); f.moveTo(0, 1.02); f.lineTo(.2, 1.14); f.quadraticCurveTo(.23, 1.17, .225, 1.24); f.lineTo(.2, 1.42); f.lineTo(0, 1.42); const fg = new ExtrudeGeometry(f, { depth: .006, bevelEnabled: false }); fg.translate(0, 0, -.003);
  const fm = new MeshPhysicalMaterial({ color: farbe, roughness: .35, clearcoat: .8, side: DoubleSide }); for (let i = 0; i < 4; i++) { const h = new Group(), m = new Mesh(fg, fm); m.rotation.x = Math.PI / 2; m.castShadow = true; h.add(m); h.rotation.z = Math.PI / 4 + i * Math.PI / 2; G.add(h); }
  return G;
}
// ---- Scheibe, Maße echt: 1 Einheit = 10 cm ----
function scheibe() {
  const G = new Group(), N = 2048, w = Math.PI / 20, k = N / 460, rausch = leinwand(512, 512, (x) => { const d = x.createImageData(512, 512), r = zufall(5); for (let i = 0; i < d.data.length; i += 4) { const v = 90 + r() * 130; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); });
  const bild = leinwand(N, N, x => {
    x.translate(N / 2, N / 2); x.scale(k, k); x.fillStyle = '#0c0b0a'; x.beginPath(); x.arc(0, 0, 230, 0, 7); x.fill();
    const s = (i, a, b, f) => { const c = i * Math.PI / 10 - Math.PI / 2; x.fillStyle = f; x.beginPath(); x.arc(0, 0, b, c - w, c + w); x.arc(0, 0, a, c + w, c - w, true); x.fill(); };
    RING.forEach((v, i) => { const g = i % 2; s(i, 15.9, 162, g ? '#e2cd9b' : '#0b0a09'); s(i, 99, 107, g ? '#12704a' : '#bf2420'); s(i, 162, 170, g ? '#12704a' : '#bf2420'); });
    x.fillStyle = '#12704a'; x.beginPath(); x.arc(0, 0, 15.9, 0, 7); x.fill(); x.fillStyle = '#bf2420'; x.beginPath(); x.arc(0, 0, 6.35, 0, 7); x.fill();
    x.globalCompositeOperation = 'overlay'; x.globalAlpha = .2; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) x.drawImage(rausch, -230 + a * 115, -230 + b * 115, 115, 115);
  });
  const bump = tex(rausch, false); bump.wrapS = bump.wrapT = RepeatWrapping; bump.repeat.set(5, 5);
  const seite = new MeshStandardMaterial({ color: '#0d0c0b', roughness: .9 }), vorn = new MeshStandardMaterial({ map: tex(bild), color: '#c9c4bb', envMapIntensity: .5, bumpMap: bump, bumpScale: 1.6, roughness: .86 });
  const z = new Mesh(new CylinderGeometry(2.255, 2.255, .38, 96), seite); z.rotation.x = Math.PI / 2; z.position.z = -.2; z.castShadow = true; const p = new Mesh(new PlaneGeometry(4.6, 4.6), vorn); p.receiveShadow = true; const kreis = new Path(); vorn.alphaTest = .5; const sh = new Shape(); sh.absarc(0, 0, 2.25, 0, Math.PI * 2); p.geometry = new ExtrudeGeometry(sh, { depth: .001, bevelEnabled: false, curveSegments: 96 }); const uv = p.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 4.6 + .5, uv.getY(i) / 4.6 + .5); G.add(z, p);
  const draht = new MeshStandardMaterial({ color: '#dfe4e6', metalness: 1, roughness: .22 }); for (const r of [.0635, .159, .99, 1.07, 1.62, 1.7]) { const m = new Mesh(new TorusGeometry(r, .0062, 8, 140), draht); m.position.z = .008; m.castShadow = true; G.add(m); }
  const weiss = new MeshStandardMaterial({ color: '#d9d6cc', metalness: .25, roughness: .4 });
  RING.forEach((v, i) => { const a = i * Math.PI / 10 + w, m = new Mesh(new BoxGeometry(.009, 1.541, .014), draht); m.position.set(Math.sin(a) * .9295, Math.cos(a) * .9295, .008); m.rotation.z = -a; m.castShadow = true; G.add(m);
    const t = zahl(v, weiss); t.scale.set(.36, .36, .14); const b = i * Math.PI / 10; t.position.set(Math.sin(b) * 1.96, Math.cos(b) * 1.96 - .126, .03); G.add(t); });
  const ringM = new Mesh(new TorusGeometry(2.2, .02, 10, 140), draht); ringM.position.z = .03; G.add(ringM); return G;
}
const glueh = (c, s) => { const m = new Sprite(new SpriteMaterial({ map: schein(), color: c, transparent: true, blending: AdditiveBlending, depthWrite: false, fog: false })); m.scale.setScalar(s); return m; };

const fleck = (c, s) => { const m = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ map: schein(), color: c, transparent: true, blending: AdditiveBlending, depthWrite: false, fog: false })); m.scale.setScalar(s); return m; }; // Lichtfleck, liegt flach auf Wand oder Scheibe
// ================= Karte 1: Platz oder Pokal =================
function karteSaison(o, F, r) {
  const S = raum(F, r), cam = new PerspectiveCamera(34, 1, .1, 60), G = new Group(); let ding, hoehe, breite;
  if (o.pokal) { ding = pokal(o.pokal, STOFF[o.stoff || 'gold']()); hoehe = 1.45; breite = 1.25; } else { ding = zahl(o.platz + '.', STOFF[o.stoff]()); const s = o.platz > 9 ? 1.55 : 1.95; ding.scale.setScalar(s); breite = ding.userData.w * s; hoehe = .7 * s; ding.position.y = .012; }
  G.add(ding); S.add(G); const sp = spiegel(S, ding); const kranz = new Mesh(new TorusGeometry(1.16, .009, 10, 140), new MeshBasicMaterial({ color: new Color(F.a) })); kranz.rotation.x = Math.PI / 2; kranz.position.y = .012; S.add(kranz); const licht = glueh(F.a, 4.4); licht.position.set(0, hoehe * .55, -1.6); licht.material.opacity = .5; S.add(licht);
  const seite = o.dreh % 2 ? 1 : -1, tief = o.dreh % 3 === 1;
  return { S, cam, t(t, asp) {
    const e = aus(t / 2.6), d = Math.max(4.3, breite * 1.55 / Math.tan(17 * Math.PI / 180) / 2 / Math.min(asp, 1)) * mix(1.5, 1, e), a = seite * mix(1.25, .3, e) + Math.sin(t * .35) * .1 * e; cam.position.set(Math.sin(a) * d, mix(2.6, tief ? .55 : 1.25, e), Math.cos(a) * d); cam.lookAt(0, hoehe * .52 - .52, 0);
    S.fog.near = d + .6; S.fog.far = d + 9;
    ding.rotation.y = o.pokal ? t * .38 : seite * (1 - e) * .8; sp.rotation.y = ding.rotation.y; const auf = weich((t - .15) / 1.3); S.userData.haupt.intensity = 95 * auf * (o.duster ? .55 : 1); S.userData.l.intensity = 40 * weich((t - .5) / 1.4); S.userData.q.intensity = 36 * weich((t - .8) / 1.4); licht.material.opacity = .42 * auf; kranz.scale.setScalar(mix(.2, 1, aus((t - .4) / 1.2)));
  } };
}
// ================= Karte 2: die echten Würfe =================
function karteMoment(o, F, r) {
  const S = new Scene(), cam = new PerspectiveCamera(36, 1, .02, 60); S.background = new Color(F.tief); S.fog = new Fog(F.tief, 14, 30); S.environment = umgebung([F.tief, F.a, F.b]); S.environmentIntensity = .5;
  const wand = new Mesh(new PlaneGeometry(26, 20), F.wand === 'holz' ? new MeshPhysicalMaterial({ map: (() => { const t = holz('#6a3a1e', '#1d0d05').clone(); t.repeat.set(4, 3); t.needsUpdate = true; return t; })(), roughness: .5, clearcoat: .3 }) : new MeshStandardMaterial({ color: F.boden, roughness: .8, metalness: .1 })); wand.position.z = -.42; wand.receiveShadow = true; S.add(wand);
  if (F.wand === 'holz') for (let i = -8; i < 9; i++) { const f = new Mesh(new BoxGeometry(.05, 20, .06), new MeshStandardMaterial({ color: '#1a0c05', roughness: .8 })); f.position.set(i * 1.3 + .3, 0, -.41); S.add(f); }
  const B = scheibe(); S.add(B); const kr = new Mesh(new TorusGeometry(2.72, .2, 24, 120), new MeshPhysicalMaterial({ color: F.kranz, roughness: .75 })); kr.scale.z = 1.3; kr.position.z = -.2; kr.castShadow = kr.receiveShadow = true; S.add(kr);
  if (F.wand !== 'holz') { const led = new Mesh(new TorusGeometry(2.96, .035, 10, 140), new MeshBasicMaterial({ color: F.a })), hof = fleck(F.a, 11); led.position.z = -.3; hof.position.z = -.36; hof.material.opacity = .5; S.add(led, hof); }
  const seite = o.dreh % 2 ? 1 : -1, h = new SpotLight('#fff2dc', 150, 22, .5, .7, 1.7); h.position.set(-seite * 3.4, 5.4, 6); h.castShadow = true; h.shadow.mapSize.set(2048, 2048); h.shadow.radius = 3; h.shadow.bias = -.0003; h.shadow.normalBias = .01; S.add(h, h.target); const k1 = new PointLight(F.a, 30, 14, 1.8), k2 = new PointLight(F.b, 26, 14, 1.8); k1.position.set(-4, 1, 1.4); k2.position.set(4, -1.6, 1.4); S.add(k1, k2);
  const D = o.pfeile.map(([x, y, t], i) => { const g = pfeil(o.farbe), z = new Vector3(cl(x, -222, 222) / 100, -cl(y, -222, 222) / 100, 0), aussen = Math.hypot(x, y) > 226; g.rotation.set((r() - .3) * .16 - .1, (r() - .5) * .2, r() * 6); S.add(g); const l = fleck('#fff', .1); l.position.copy(z).setZ(.03); S.add(l); return { g, z, l, dreh: g.rotation.z, t0: .75 + i * 1.12, aussen }; });
  const mitte = D.reduce((v, d) => v.add(d.z), new Vector3()).divideScalar(D.length), ende = .75 + (D.length - 1) * 1.12 + .55, winkel = [[.95, .28], [.62, -.42], [1.12, .05], [.5, .62]][o.dreh % 4]; let gemeldet = 0; const staub = [];
  return { S, cam, ende, t(t, asp, meld) {
    D.forEach((d, i) => { const q = cl((t - d.t0) / .55), f = 1 - Math.pow(1 - q, 1.15); d.g.visible = q > 0; const w = (1 - f) * 7.5; d.g.position.set(d.z.x + seite * w * .05, d.z.y + w * .035 - Math.sin(f * Math.PI) * -.16, w); d.g.rotation.z = d.dreh + (1 - f) * 7; const nach = t - d.t0 - .55; if (nach > 0) { d.g.rotation.x = -.06 + Math.sin(nach * 62) * Math.exp(-nach * 9) * .075; if (i >= gemeldet) { gemeldet = i + 1; meld?.(i); } } d.l.material.opacity = nach > 0 ? Math.exp(-nach * 5) : 0; d.l.scale.setScalar(.25 + Math.max(0, nach) * 1.4); });
    const ziel = D[Math.min(D.length - 1, Math.max(0, Math.floor((t - .55) / 1.12)))], raus = weich((t - ende - .15) / 1.7), nah = new Vector3().copy(ziel.z).lerp(mitte, .35); cam.userData.b = cam.userData.b || nah.clone(); cam.userData.b.lerp(nah, .06); const b = cam.userData.b, ruck = D.reduce((s, d) => { const n = t - d.t0 - .55; return s + (n > 0 ? Math.exp(-n * 11) * Math.sin(n * 90) * .02 : 0); }, 0);
    const a = seite * mix(winkel[0], .3 + Math.sin(t * .3) * .13, raus), h2 = mix(winkel[1], .12, raus), ent = mix(2.15, Math.max(6.6, 5.9 / Math.min(asp, 1.2)), raus); const zx = mix(b.x, mitte.x * .3, raus), zy = mix(b.y, mitte.y * .2, raus), un = mix(.32, 1.75, raus);
    cam.position.set(zx + Math.sin(a) * Math.cos(h2) * ent, zy + Math.sin(h2) * ent + ruck, .25 + Math.cos(a) * Math.cos(h2) * ent); cam.lookAt(zx, zy - un * (1 - raus * .1) + ruck, .12);
  } };
}
// ================= Karte 3: der Wert steigt =================
function karteSprung(o, F, r) {
  const S = raum(F, r), cam = new PerspectiveCamera(34, 1, .1, 60), G = new Group(), farbe = new Color(o.farbe); G.position.y = 1.12; S.add(G);
  const grau = new Color('#1b1e22'), seg = [], hell = new Color(o.farbe).lerp(new Color('#fff'), .08); for (let i = 0; i < 20; i++) { // Doppelring der Scheibe als Anzeige, ein Feld je 5 Punkte
    const s = new Shape(), w = Math.PI / 20 - .018, a = Math.PI / 2 - (i + .5) * Math.PI / 10; s.absarc(0, 0, 1.12, a - w, a + w, false); s.absarc(0, 0, .9, a + w, a - w, true); const g = new ExtrudeGeometry(s, { depth: .12, bevelEnabled: true, bevelSize: .012, bevelThickness: .018, bevelSegments: 3, curveSegments: 8 }), m = new Mesh(g, new MeshPhysicalMaterial({ color: '#22262a', metalness: 0, roughness: .5, clearcoat: .35, clearcoatRoughness: .2, envMapIntensity: .12, specularIntensity: .35, emissive: farbe, emissiveIntensity: 0, toneMapped: false })); m.castShadow = m.receiveShadow = true; G.add(m); const l = glueh(hell, .75); l.position.set(Math.cos(a) * 1.01, Math.sin(a) * 1.01, .2); l.material.opacity = 0; G.add(l); seg.push({ m, l, a }); }
  const metall = new MeshStandardMaterial({ color: '#dfe4e6', metalness: 1, roughness: .2 }); for (const x of [.86, 1.16]) { const m = new Mesh(new TorusGeometry(x, .014, 12, 140), metall); m.position.z = .1; G.add(m); }
  const teller = new Mesh(new CylinderGeometry(.85, .85, .05, 80), new MeshPhysicalMaterial({ color: '#0a0b0d', roughness: .7, envMapIntensity: .1, specularIntensity: .12 })); teller.rotation.x = Math.PI / 2; teller.position.z = -.02; teller.receiveShadow = true; G.add(teller);
  const st = STOFF[o.stoff](), ziffern = new Group(); ziffern.position.set(0, -.36, .2); G.add(ziffern); let alt = -1; const setze = n => { if (n === alt) return; alt = n; ziffern.clear(); const z = zahl(n, st); z.scale.set(1.02, 1.02, .8); ziffern.add(z); };
  const kern = glueh(o.farbe, 4.6); kern.position.set(0, 1.12, -.9); S.add(kern); const seite = o.dreh % 2 ? 1 : -1, dauer = 2.1, start = .95; let gemeldet = false; const sp = new Group(); const vorn = new SpotLight('#fff6e6', 62, 14, .34, .8, 1.6); vorn.position.set(seite * 1.6, 2.6, 5); vorn.target = G; S.add(vorn); S.userData.haupt.intensity = 40; S.userData.l.intensity = S.userData.q.intensity = 12;
  return { S, cam, ende: start + dauer, t(t, asp, meld) {
    const q = weich((t - start) / dauer), v = mix(o.von, o.bis, q); setze(Math.round(v)); if (q >= 1 && !gemeldet) { gemeldet = true; meld?.(9); }
    seg.forEach((s, i) => { const voll = cl(v / 5 - i), neu = i >= Math.floor(o.von / 5), an = voll * weich((t - i * .02) / .7); s.m.material.emissiveIntensity = an * (neu ? 1 : .42); s.m.material.color.copy(grau).multiplyScalar(1 - an * .9); s.l.material.opacity = neu ? an * (.07 + Math.max(0, .3 - Math.abs(v / 5 - i - 1) * .5)) : an * .06; s.m.position.z = neu ? an * .055 : 0; });
    const e = aus(t / 2.4), stoss = t > start + dauer ? Math.exp(-(t - start - dauer) * 4) * .12 : 0; G.rotation.y = seite * mix(1.1, .16, e) + Math.sin(t * .5) * .1; G.scale.setScalar(1 + stoss * .5); kern.material.opacity = .22 + q * .3 + stoss * 2; const d = Math.max(5, 2.75 / Math.tan(17 * Math.PI / 180) / 2 / Math.min(asp, 1)) * mix(1.25, 1, e); S.fog.near = d + .6; S.fog.far = d + 9; cam.position.set(-seite * mix(1.5, .35, e), mix(2.3, 1.35, e), d); cam.lookAt(0, .55, 0);
  } };
}
const KARTEN = { saison: karteSaison, moment: karteMoment, sprung: karteSprung };
function raeumen(S) { S?.traverse(o => { if (o.geometry && !Object.values(CACHE).some(c => c.g === o.geometry)) o.geometry.dispose(); const m = o.material; if (m) (Array.isArray(m) ? m : [m]).forEach(x => x.dispose()); }); S?.environment?.dispose(); }
window.RUECK = {
  zeig(canvas, art, o, F, meld, ruhig) { // gibt {fertig()} zurück
    this.stopp(); if (!R || R.domElement !== canvas) { R?.dispose(); CACHE = {}; R = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); R.toneMapping = ACESFilmicToneMapping; R.toneMappingExposure = 1.05; R.outputColorSpace = SRGBColorSpace; R.shadowMap.enabled = true; R.shadowMap.type = PCFSoftShadowMap; }
    const K = this.k = KARTEN[art](o, F, zufall(o.saat * 7919 % 2147483646 + 1)), mass = () => { const w = canvas.clientWidth, h = canvas.clientHeight, p = Math.min(devicePixelRatio || 1, 2); if (canvas.width !== Math.round(w * p) || canvas.height !== Math.round(h * p)) { R.setPixelRatio(p); R.setSize(w, h, false); K.cam.aspect = w / h; K.cam.updateProjectionMatrix(); } else if (K.cam.aspect !== w / h) { K.cam.aspect = w / h; K.cam.updateProjectionMatrix(); } return w / h; };
    let t0 = 0, vor = ruhig ? 60 : 0; const ich = ++lauf, bild = j => { if (ich !== lauf) return; t0 = t0 || j; const t = (j - t0) / 1000 + vor, a = mass(); K.S.userData.t?.(t); K.t(t, a, meld); R.render(K.S, K.cam); if (!ruhig) requestAnimationFrame(bild); }; requestAnimationFrame(bild);
  },
  stopp() { lauf++; if (this.k) { raeumen(this.k.S); this.k = null; } },
  ende() { this.stopp(); R?.dispose(); R?.forceContextLoss?.(); R = null; CACHE = {}; }
};

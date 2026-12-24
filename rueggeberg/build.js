// Bau-Szene: hämmern, wackeln, wachsen, ploppen, jubeln
import * as THREE from 'three';
import { UI } from './data.js';
import { H, mesh, toon, glow, starGeo } from './world.js';
const HIT = [.35, .65, .95, 1.2, 1.45, 1.7, 1.95, 2.2], POP = 2.55, END = 4.1, GROW = [.3, .42, .55, .68, .82];
const COL = [0xff6f59, 0xffd23f, 0x4aa8d8, 0x57b894, 0xc9a0e8, 0xffffff];

export function builder(g) {
  const { P, out, burst } = g, root = new THREE.Group(); root.visible = false; out.add(root);
  const mat = toon(); mat.userData.see = 0; const white = toon({ vertexColors: false, color: 0xffffff }); white.userData.see = 0; const starM = toon({ vertexColors: false, color: 0xffd23f, emissive: 0xc98a00, emissiveIntensity: .6 }); starM.userData.see = 0;
  const puffGeo = new THREE.SphereGeometry(1, 14, 10), puffs = Array.from({ length: 22 }, () => { const m = new THREE.Mesh(puffGeo, white); m.frustumCulled = false; root.add(m); return m; });
  const hams = [0, 1, 2].map(() => { const q = new THREE.Group(), m = mesh(UI.hammer, mat); m.position.y = -.05; q.add(m); root.add(q); return q; });
  const sG = starGeo(.26), stars = Array.from({ length: 14 }, () => { const m = new THREE.Mesh(sG, starM); m.frustumCulled = false; root.add(m); return m; });
  const ring = new THREE.Mesh(new THREE.RingGeometry(.82, 1, 48).rotateX(-Math.PI / 2), glow(0xfff3b0, .8)); ring.frustumCulled = false; root.add(ring);
  const rays = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const q = c.getContext('2d'); q.translate(128, 128); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; q.beginPath(); q.moveTo(0, 0); q.arc(0, 0, 126, a, a + .27); q.fillStyle = '#fff'; q.fill(); } q.globalCompositeOperation = 'destination-in'; const r = q.createRadialGradient(0, 0, 10, 0, 0, 126); r.addColorStop(0, '#fff'); r.addColorStop(1, '#ffffff00'); q.fillStyle = r; q.fillRect(-128, -128, 256, 256); const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glow(0xffe27a, .8)); m.material.map = new THREE.CanvasTexture(c); m.material.fog = false; m.frustumCulled = false; root.add(m); return m; })();
  let frame = null, c = null;
  // o: x, z, w, d, h, name, key (Gebäude-Mesh), px/pz (Platz der Figur), swap(), done()
  const start = o => {
    c = { ...o, t: 0, n: 0, y: Math.max(0, H(o.x, o.z)), kick: 0, sx: P.x, sz: P.z, sw: 0 }; g.setBusy(1); document.body.classList.add('bau'); g.tone(60, .001, .05);
    root.visible = true; root.position.set(c.x, c.y, c.z); if (frame) { root.remove(frame); frame.geometry.dispose(); }
    const w = c.w / 2 + .35, d = c.d / 2 + .35, h = Math.min(c.h, 5), p = []; // Gerüst
    for (const x of [-w, w]) for (const z of [-d, d]) p.push(['c', '#c98f5a', [x, h / 2, z], [.075, h, .075]]); for (let y = 1.1; y < h; y += 1.3) p.push(['b', '#d9a066', [0, y, d], [c.w + 1.1, .12, .34, .04]], ['b', '#d9a066', [-w, y, 0], [.3, .12, c.d + .9, .04]], ['b', '#d9a066', [w, y, 0], [.3, .12, c.d + .9, .04]]);
    p.push(['b', '#c98f5a', [0, h * .5, d + .1], [Math.hypot(c.w, h * .8), .12, .08, .03], [0, 0, Math.atan2(h * .8, c.w)]], ['b', '#ffd23f', [0, .5, d + .16], [1.5, .5, .08, .04]], ...[-.5, 0, .5].map(x => ['b', '#4b3a2e', [x, .5, d + .2], [.16, .5, .05, .01], [0, 0, -.5]])); frame = mesh(p, mat); root.add(frame);
    puffs.forEach((m, i) => { const a = i / puffs.length * 6.283; m.userData = { x: Math.cos(a) * (c.w / 2 + .5), z: Math.sin(a) * (c.d / 2 + .5), s: .55 + (i * 7 % 5) * .13, p: i * 1.7 }; });
    stars.forEach((m, i) => { const a = i / stars.length * 6.283 + .2, v = 3.6 + (i * 5 % 4) * 1.1; m.userData = { vx: Math.cos(a) * v, vz: Math.sin(a) * v * .5 + .9, vy: 5 + (i * 3 % 5) * .7 }; });
  };
  const tick = (dt, t) => {
    if (!c) return; c.t += dt; const T = c.t, m = () => g.B[c.key], pop = T >= POP, u = T - POP;
    const k = Math.min(1, T / .3); P.x = c.sx + (c.px - c.sx) * k; P.z = c.sz + (c.pz - c.sz) * k; P.a = pop ? 0 : Math.atan2(c.x - P.x, c.z - P.z); if (!pop) g.showTool('hammer');
    while (c.n < HIT.length && T >= HIT[c.n]) { const n = c.n++, h = hams[n % 3]; c.kick = 1; P.c.act = .3; burst(c.x + h.position.x, c.y + h.position.y - .2, c.z + h.position.z - .2, n % 2 ? 0xffd23f : 0xffffff, 6, 2.6); g.tone(n % 2 ? 880 : 740, .06, .07, 'square'); g.tone(150, .13, .12); if (n === 3) { c.swap(); c.sw = 1; } }
    c.kick = Math.max(0, c.kick - dt * 5); const b = m();
    if (b && !pop) { const s = c.sw ? GROW[Math.min(4, c.n - 4)] : 1, q = Math.sin(c.kick * 9) * c.kick * .12, sy = c.grow ??= 1; c.grow = c.sw && c.grow === 1 ? .15 : c.grow + (s - c.grow) * Math.min(1, dt * 16); const xz = c.flat ? 1 : 1 + q * .7 + (c.sw ? (1 - c.grow) * .06 : 0); b.scale.set(xz, c.grow * (1 - q), xz); b.rotation.z = c.flat ? 0 : Math.sin(T * 40) * .012 * c.kick; }
    if (pop && !c.pop) { c.pop = 1; g.showTool(); P.c.up = 1.4; P.hop = 1; P.hopH = 1.2; for (let i = 0; i < 6; i++) burst(c.x + (i / 5 - .5) * c.w, c.y + c.h * .55, c.z + c.d / 2 + .3, COL[i], 16, 5); [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => g.tone(f, .09, i > 3 ? .9 : .22), i * 95)); g.banner(c.name); }
    if (b && pop) { const e = Math.exp(-u * 4.2) * Math.cos(u * 17) * (c.flat ? .12 : .32), sy = u < .07 ? .82 + u * 7 : 1 + e; b.rotation.z = 0; b.scale.set(c.flat ? 1 : 1 - e * .5, sy, c.flat ? 1 : 1 - e * .5); }
    frame.visible = T < POP + .02; frame.scale.setScalar(Math.min(1, T * 5) * (1 + c.kick * .03)); frame.rotation.z = Math.sin(T * 38) * .008 * c.kick;
    hams.forEach((h, i) => { h.visible = !pop && T > .1 + i * .1; const next = HIT.find((q, j) => j % 3 === i && q > T - .02) ?? 9, w = Math.min(1, Math.max(0, (next - T) / .26)); h.position.set([-c.w * .42, c.w * .42, 0][i], Math.min(c.h * [.34, .4, .72][i], 3.6) + .3 + w * .35, c.d / 2 + [.95, .95, .6][i]); h.scale.setScalar(1.45 * Math.min(1, (T - .1 - i * .1) * 6)); h.rotation.set(-.35 + w * .55, i === 1 ? .5 : -.5, (i === 1 ? 1 : -1) * (1.25 - w * 1.5)); });
    puffs.forEach(p => { const q = p.userData, out = pop ? 1 + u * 1.6 : 1, s = pop ? Math.max(0, 1 - u * 2.1) : Math.min(1, T * 4) * (.85 + .3 * Math.sin(T * 9 + q.p) + c.kick * .25); p.visible = s > .01; p.position.set(q.x * out, .28 + q.s * .3 + (pop ? u * .9 : Math.abs(Math.sin(T * 5 + q.p)) * .25), q.z * out); p.scale.setScalar(q.s * s); });
    stars.forEach((s, i) => { const q = s.userData; s.visible = pop && u < 1.35; s.position.set(q.vx * u, c.h * .5 + q.vy * u - 6.5 * u * u, c.d / 2 + .4 + q.vz * u); s.rotation.set(0, u * 7 + i, u * 3); s.scale.setScalar(Math.min(1, u * 9) * Math.min(1, Math.max(0, (1.35 - u) * 4)) * .72); });
    ring.visible = pop && u < .7; ring.scale.setScalar(1 + u * (c.w * 1.5 + 4)); ring.position.y = .15; ring.material.opacity = Math.max(0, .8 - u * 1.2);
    rays.visible = pop && u < 1.4; rays.position.set(0, c.h * .55, -c.d / 2 - 1.2); rays.scale.setScalar((c.h + c.w) * 1.7 * Math.min(1, u * 5)); rays.rotation.z = u * .9; rays.material.opacity = Math.min(.8, (1.4 - u) * 1.4);
    if (T >= END) { const o = c; c = null; if (b) { b.scale.set(1, 1, 1); b.rotation.z = 0; } root.visible = false; document.body.classList.remove('bau'); g.setBusy(0); g.save(); o.done?.(); }
  };
  return { start, tick, get now() { return c; } };
}

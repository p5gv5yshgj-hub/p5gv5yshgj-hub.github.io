// Figuren (aus Rüggeberg übernommen)
import * as THREE from 'three';
import { CHARS } from './data.js';
import * as W from './world.js';
const { toon, MAT, lerp } = W, rnd = Math.random;
export const CM = toon(); CM.userData.see = 0; // Figuren werden nie durchsichtig
export function char(id) {
  const mesh = (p, m = CM, c) => W.mesh(p, m === MAT ? CM : m, c);
  const c = CHARS[id], g = new THREE.Group(), body = new THREE.Group(), head = new THREE.Group(), ey = mesh(c.eyes, MAT, false), L = [], A = []; g.add(body);
  const s = id === 'kasimir' ? .36 : .29; body.position.y = .32; body.add(mesh(c.body)); head.position.y = .42; head.add(mesh(c.head), ey); body.add(head); const [ex, eyy, ez] = [Math.abs(c.eyes[0][2][0]), c.eyes[0][2][1], c.eyes[0][2][2]], froh = mesh([-1, 1].flatMap(q => [-1, 1].map(w => ['b', '#2e2622', [q * ex + w * .042, eyy + .005, ez + (id === 'du' ? .025 : .05)], [.115, .042, .04, .015], [0, 0, -w * .72]])), MAT, false); froh.visible = false; head.add(froh);
  for (const k of [-1, 1]) {
    const l = new THREE.Group(); l.position.set(k * .13, .32, 0); l.add(mesh([['c', c.leg[0], [0, -.12, 0], [.095, .24, .095]], ['s', c.leg[1], [0, -.25, .05], [.12, .085, .17]]])); g.add(l); L.push(l);
    const a = new THREE.Group(); a.position.set(k * s, .36, 0); a.rotation.z = k * .35; a.add(mesh([['s', c.arm[0], [0, -.11, 0], [.09, .17, .09]], ['s', c.arm[1], [0, -.26, 0], [.085, .085, .085]]])); body.add(a); A.push(a);
  }
  const hand = new THREE.Group(); hand.position.set(0, -.27, .05); hand.rotation.x = 1.35; A[1].add(hand); return { g, body, head, ey, frohM: froh, L, A, hand, ph: 0, bl: rnd() * 4, mv: 0, act: 0, up: 0 };
}
export function anim(c, sp, dt, t) {
  c.mv = lerp(c.mv, sp, Math.min(1, dt * 12)); c.ph += dt * (5 + c.mv * 2.1) * Math.min(1, c.mv); const m = Math.min(1, c.mv / 3), s = Math.sin(c.ph);
  c.L[0].rotation.x = s * .95 * m; c.L[1].rotation.x = -s * .95 * m; c.body.position.y = .32 + Math.abs(Math.cos(c.ph)) * .1 * m + Math.sin(t * 2.2 + c.bl) * .008; c.body.rotation.x = m * .13; c.body.rotation.z = s * .05 * m; c.head.rotation.z = -s * .04 * m + Math.sin(t * .7 + c.bl) * .03;
  c.A[0].rotation.x = -s * .9 * m; c.A[1].rotation.x = s * .9 * m;
  if (c.act > 0) { c.act -= dt; const k = 1 - c.act / .5; c.A[1].rotation.x = -2.7 + Math.sin(Math.min(1, k * 1.5) * 1.57) * 2.2; }
  if (c.up > 0) { c.up -= dt; c.A[0].rotation.x = c.A[1].rotation.x = -2.9; }
  if (c.hi) { c.A[0].rotation.x = c.A[1].rotation.x = -2.85 + Math.sin(t * 5) * .06; c.A[0].rotation.z = -.5; c.A[1].rotation.z = .5; c.A[0].scale.y = c.A[1].scale.y = 2.15; c.hiz = 1; } else if (c.hiz) { c.hiz = 0; c.A[0].scale.y = c.A[1].scale.y = 1; c.A[0].rotation.z = -.35; c.A[1].rotation.z = .35; }
  c.frohM.visible = !!c.froh; c.ey.visible = !c.froh;
  if (c.hold) c.A[1].rotation.x = -1.1;
  if (c.schw && !c.hi) { c.body.rotation.x = .3 + m * .75; c.body.position.y = .32 + m * .12; c.L[0].rotation.x = .5 * m + Math.sin(t * 9) * .5; c.L[1].rotation.x = .5 * m - Math.sin(t * 9) * .5; c.A[0].rotation.x = -1.6 * m + Math.sin(t * 4) * .6; c.A[1].rotation.x = -1.6 * m - Math.sin(t * 4) * .6; }
  if (c.sit) { c.L[0].rotation.x = c.L[1].rotation.x = -1.45; c.body.rotation.x = -.06; }
  c.bl -= dt; c.ey.scale.y = c.bl < .12 ? .12 : 1; c.ey.position.y = c.bl < .12 ? .34 : 0; if (c.bl < 0) c.bl = 2 + rnd() * 3;
}

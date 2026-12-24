// Landschaft, Wasser, Bäume, Häuser, Licht
import * as THREE from 'three';
import { mk } from './data.js';
export const R = 70, WL = -.45;
export const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const sm = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const HOME = [0, -8], PLAZA = [0, 1.2], LADEN = [6.7, -2.6], BRUNO = [-6.7, -2.6], GARTEN = [-6.4, 5.4], TEICH = [6.6, 8.2], BANK = [2.9, 4.9], KAS = [0, 0], TOWER = [0, -900], FIPS = [0, 0];
export const riverX = z => 34 + 3.4 * Math.sin(z * .09) + 1.4 * Math.sin(z * .21);
// ---------- Sonneninsel: liegt weit im Osten (x um 200) ----------
export const IX = 200, INSEL = x => x > 120, IT = { steg: [IX + 6, 41], ranken: [IX + 6, 20], dampf: [IX + 4, -10], leucht: [IX + 25, 30], hoehle: [IX + 31, -1], lagune: [IX - 25, 4], tauch: [IX - 12.6, 6], vulkan: [IX + 2, -28], knut: [IX + 12, 33], mimi: [IX + 13, 9], tempel: [IX - 9, -3] };
const irad = (u, v) => { const a = Math.atan2(v, u); return 47 + 2.6 * Math.sin(a * 3 + .6) + 1.6 * Math.sin(a * 5 + 2); }, iw = [[20, 6, .2], [-10, 4, .17]], iwz = (i, u) => iw[i][0] + 1.3 * Math.sin(u * iw[i][2]);
const ridgeI = (u, v) => { let m = 0; for (let i = 0; i < 2; i++) { const d = Math.abs(v - iwz(i, u)); if (d < 3.4) m = Math.max(m, (1 - sm(1.3, 3.2, d)) * sm(2.4, 4.2, Math.abs(u - iw[i][1])) * (1 - sm(50, 54, Math.abs(u)))); } const c = Math.hypot(u - 34, v + 3.5); return Math.max(m, 1 - sm(3.4, 5.6, c)); };
const HI = (u, v) => { const d = Math.hypot(u, v), R0 = irad(u, v); let h = .42 + (Math.sin(u * .14 + 1) * Math.sin(v * .12) + .4 * Math.sin(u * .3) * Math.sin(v * .26)) * .22; h = lerp(h, -3.2, sm(R0 - 9, R0 + 6, d)); h = lerp(h, -1.9, 1 - sm(.72, 1.1, Math.hypot((u + 25) / 12, (v - 4) / 9))); const vd = Math.hypot(u - 2, v + 28); h += 4.4 * (1 - sm(5, 16, vd)) - 1.5 * (1 - sm(2.2, 3.4, vd)); return h + ridgeI(u, v) * 3.4; };
const ridges = [[-18, 7], [-40, 0]], ridgeZ = (i, x) => ridges[i][0] + 1.8 * Math.sin((x - ridges[i][1]) * .13);
export const ridge = () => 0;
// Kleine Insel: Abstand zur Küste in Metern (negativ = Land)
export const land = (x, z) => { const a = Math.atan2(z, x); return (Math.hypot(x / 13.4, z / 17.6) / (1 + .035 * Math.sin(a * 3 + .6) + .025 * Math.sin(a * 5 + 2)) - 1) * 16; };
// Kleines Nebeninselchen im Süden: der Sammelgarten
export const HOF = [.6, 24], hofD = (x, z) => (Math.hypot((x - HOF[0]) / 7.2, (z - HOF[1]) / 5.5) / (1 + .03 * Math.sin(Math.atan2(z - HOF[1], x - HOF[0]) * 4)) - 1) * 6, kueste = (x, z) => Math.min(land(x, z), hofD(x, z));
export const teich = (x, z) => Math.hypot((x - TEICH[0]) / 3.7, (z - TEICH[1]) / 2.7);
export const H = (x, z) => { const d = kueste(x, z); let h = .1 + Math.sin(x * .3) * Math.sin(z * .26) * .05; h = lerp(h, -.36, sm(-3.4, -1.7, d)); h = lerp(h, -3.2, sm(-.9, 5, d)); return lerp(h, -1.7, 1 - sm(.62, 1.06, teich(x, z))); };
export const zone = (x, z) => x > 120 ? z > 20 ? 'Palmenstrand' : z < -10 ? 'Vulkan' : x < IX - 9 ? 'Lagune' : 'Dschungel' : x > riverX(z) ? 'Moor' : z < -40 ? 'Turm' : z < -18 ? 'Wald' : z > 41 ? 'Strand' : 'Dorf';
export const waterKind = (x, z) => x > 120 ? Math.hypot((x - IT.lagune[0]) / 13, (z - 4) / 10) < 1.1 ? 'Lagune' : 'Südsee' : z > 45 ? 'Meer' : x < -20 ? 'See' : 'Fluss';
const paths = [[HOME[0], HOME[1] + 3, 0, 1], [0, 1.2, LADEN[0], LADEN[1] + 3.2], [0, 1.2, BRUNO[0], BRUNO[1] + 3.2], [0, 3, GARTEN[0] + 3, GARTEN[1]], [0, 3, .6, 15.2], [.6, 20.4, .6, 23.6], [-3.4, 24, 4.6, 24], [.5, 8.4, 3.4, 8.4]];
const pathI = [[6, 42, 6, 20], [6, 20, 4, 5], [4, 5, 4, -10], [4, -10, 3, -20], [4, 5, 16, 3], [16, 3, 29, 2], [4, 5, -12, 6], [6, 32, 24, 34], [12, 6, 13, 11]].map(p => [p[0] + IX, p[1], p[2] + IX, p[3]]);
export const pathD = (x, z) => { let m = 99; for (const [a, b, c, d] of x > 120 ? pathI : paths) { const t = Math.min(1, Math.max(0, ((x - a) * (c - a) + (z - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2))); m = Math.min(m, Math.hypot(x - a - t * (c - a), z - b - t * (d - b))); } return m; };
export const PITS = [];

// ---------- Materialien mit gewölbter Welt ----------
export const U = { c: { value: new THREE.Vector2() }, t: { value: 0 }, k: { value: 0 }, d: { value: 0 }, n: { value: 0 }, tex: { value: null }, laub: { value: new THREE.Vector4(1, 1, 1, 0) }, gras: { value: new THREE.Vector4(1, 1, 1, 0) }, snow: { value: 0 }, bl: { value: 0 } };
const ramp = new THREE.DataTexture(new Uint8Array([158, 182, 222, 246, 255]), 5, 1, THREE.RedFormat); ramp.minFilter = ramp.magFilter = THREE.LinearFilter; ramp.needsUpdate = true;
// Vier handgemalte Muster in einem Bild: R Laub, G Holz, B Schindeln, A Putz
(() => {
  const N = 256, K = 512, r = rng(9), lay = f => { const c = document.createElement('canvas'); c.width = c.height = K; const g = c.getContext('2d'); g.scale(2, 2); g.fillStyle = '#808080'; g.fillRect(0, 0, N, N); f(g); return g.getImageData(0, 0, K, K).data; }, wrap = (x, y, f, g) => { for (const a of [-N, 0, N]) for (const b of [-N, 0, N]) if (x + a > -60 && x + a < N + 60 && y + b > -60 && y + b < N + 60) { g.save(); g.translate(x + a, y + b); f(); g.restore(); } }, gr = v => `rgb(${v},${v},${v})`;
  const L = [lay(g => { for (let i = 0; i < 230; i++) { const x = r() * N, y = r() * N, a = r() * 6.28, s = 15 + r() * 9, v = 84 + (i / 230) * 66 + r() * 26 | 0; wrap(x, y, () => { g.rotate(a); g.beginPath(); g.moveTo(0, -s); g.quadraticCurveTo(s * .85, -s * .1, 0, s); g.quadraticCurveTo(-s * .85, -s * .1, 0, -s); g.fillStyle = gr(v - 34); g.save(); g.translate(1.5, 3); g.fill(); g.restore(); g.fillStyle = gr(v); g.fill(); g.strokeStyle = gr(v + 26); g.lineWidth = 1.6; g.beginPath(); g.moveTo(0, -s * .7); g.lineTo(0, s * .8); g.stroke(); }, g); } }),
    lay(g => { for (let i = 0; i < 44; i++) { const x = (i + r() * .6) * N / 44, v = 128 + (r() - .5) * 74 | 0; g.strokeStyle = gr(v); g.lineWidth = 2 + r() * 4; g.beginPath(); for (let y = -4; y <= N + 4; y += 8) g.lineTo(x + Math.sin(y / N * 6.283 * 2 + i * .25) * 4, y); g.stroke(); } for (let i = 0; i < 5; i++) { const x = r() * N, y = r() * N; wrap(x, y, () => { for (const [q, v] of [[13, 92], [9, 150], [5, 84]]) { g.fillStyle = gr(v); g.beginPath(); g.ellipse(0, 0, q * .6, q, 0, 0, 7); g.fill(); } }, g); } }),
    lay(g => { for (let j = 0; j < 9; j++) for (let i = -1; i < 9; i++) { const x = i * 32 + (j % 2) * 16, y = (7 - j) * 32, v = 118 + r() * 34 | 0; g.fillStyle = gr(v - 46); g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 25); g.quadraticCurveTo(x + 16, y + 46, x + 32, y + 25); g.lineTo(x + 32, y); g.fill(); g.fillStyle = gr(v); g.beginPath(); g.moveTo(x + 1, y); g.lineTo(x + 1, y + 21); g.quadraticCurveTo(x + 16, y + 41, x + 31, y + 21); g.lineTo(x + 31, y); g.fill(); } }),
    lay(g => { for (let i = 0; i < 90; i++) { const x = r() * N, y = r() * N, v = 128 + (r() - .5) * 44 | 0, a = r() * 3; wrap(x, y, () => { g.rotate(a); g.fillStyle = gr(v); g.beginPath(); g.ellipse(0, 0, 8 + (i % 7) * 3, 4 + (i % 5) * 2, 0, 0, 7); g.fill(); }, g); } })];
  const D = new Uint8Array(K * K * 4); for (let i = 0; i < K * K; i++) for (let k = 0; k < 4; k++) D[i * 4 + k] = L[k][((K - 1 - (i / K | 0)) * K + i % K) * 4];
  const t = new THREE.DataTexture(D, K, K); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; U.tex.value = t;
})();
const BEND = `vec4 mvPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
mvPosition=instanceMatrix*mvPosition;
#endif
mvPosition=modelMatrix*mvPosition; float bz=mvPosition.z-uC.y; mvPosition.y-=bz*bz*uK; mvPosition=viewMatrix*mvPosition; gl_Position=projectionMatrix*mvPosition;`;
export function bend(m, sway) {
  m.onBeforeCompile = s => {
    s.uniforms.uC = U.c; s.uniforms.uT = U.t; s.uniforms.uK = U.k;
    s.vertexShader = 'uniform vec2 uC;uniform float uT,uK;\n' + s.vertexShader.replace('#include <project_vertex>', BEND);
    if (sway) s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
float sw=sin(uT*1.5+instanceMatrix[3].x*.7+instanceMatrix[3].z*.5)*${sway}*max(0.,transformed.y); transformed.x+=sw; transformed.z+=sw*.5;
#endif`);
    if (m.userData.see) { // gemalte Oberflächen, weicher Rand, warme Fenster
      s.uniforms.uTex = U.tex; s.uniforms.uN = U.n; s.uniforms.uLa = U.laub; s.uniforms.uSn = U.snow; s.uniforms.uBl = U.bl;
      s.vertexShader = 'attribute vec4 aP;attribute vec3 aN;varying vec4 vP;varying vec3 vNo;\n' + s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nvP=aP;vNo=aN;');
      s.fragmentShader = 'uniform sampler2D uTex;uniform float uN,uSn,uBl;uniform vec4 uLa;varying vec4 vP;varying vec3 vNo;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
 float kd=floor(vP.w+.5); if((kd==1.||kd>6.5)&&uLa.w+uBl>0.){ vec3 dc=diffuseColor.rgb; float lb=1.-smoothstep(.28,.36,dc.b/max(dc.g,.01)); float lu=dot(dc,vec3(.3,.6,.1)); diffuseColor.rgb=mix(dc,uLa.rgb*(lu*1.55+.12)*(1.+.25*sin(dc.g*40.)),uLa.w*lb); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.,.56,.7),uBl*lb*step(kd,7.)*step(6.5,kd)*smoothstep(.56,.62,dc.g)); }
 if(kd>.5&&kd!=5.&&kd<6.5){ vec3 b=pow(abs(normalize(vNo)),vec3(4.)); b/=b.x+b.y+b.z; float q=kd<1.5?.62:kd<2.5?.8:kd<3.5?.62:.5; vec3 p=vP.xyz*q;
 vec4 tx=texture2D(uTex,p.zy)*b.x+texture2D(uTex,p.xz)*b.y+texture2D(uTex,p.xy)*b.z; float v=kd<1.5?tx.r:kd<2.5?tx.g:kd<3.5?tx.b:tx.a; float am=kd<1.5?1.25:kd<2.5?.9:kd<3.5?1.:.55; diffuseColor.rgb*=1.+(v-.5)*am; if(kd<1.5) diffuseColor.rgb+=vec3(.05,.05,-.01)*max(0.,v-.55)*2.; }`)
        .replace('#include <opaque_fragment>', `float rim=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.); outgoingLight+=(diffuseColor.rgb*.75+.12)*rim*.42*(1.-uN*.75); if(uSn>0.&&kd!=5.){ float up=dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz); float sn=smoothstep(.42,.62,up+.12*(texture2D(uTex,vP.xz*.7).a-.5))*uSn; outgoingLight=mix(outgoingLight,vec3(.95,.98,1.)*(.25+.72*(1.-uN*.72)),sn*.94); } if(kd==5.) outgoingLight=mix(outgoingLight,vec3(1.,.72,.3),uN*.9);
#include <opaque_fragment>`);
    }
    m.userData.extra?.(s);
  };
  m.customProgramCacheKey = () => 'b' + (sway || 0) + (m.userData.key || '') + (m.userData.see || ''); return m;
}
export const toon = (o = {}, sway) => { const m = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: ramp, ...o }); m.userData.see = 1; return bend(m, sway); };
export const MAT = toon(), SWAY = toon({}, '.02'), GRASS = toon({}, '.16');
export const glow = (c, o = 1) => bend(new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, depthWrite: o >= 1 }));
export const mesh = (parts, mat = MAT, cast = true) => { const m = new THREE.Mesh(Array.isArray(parts) ? mk(parts) : parts, mat); m.castShadow = cast; m.receiveShadow = true; m.frustumCulled = false; return m; };
const softTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, '#fff'); r.addColorStop(.35, '#ffffff88'); r.addColorStop(1, '#ffffff00'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })();
export const halo = (c, s, o = .8) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), bend(new THREE.MeshBasicMaterial({ map: softTex, color: c, transparent: true, opacity: o, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }))); m.rotation.x = -.55; m.frustumCulled = false; return m; };

// ---------- Boden ----------
export let mapCanvas, mapInsel;
function paint(N) {
  const c = mapCanvas = document.createElement('canvas'), F = N / 2, base = new Uint8Array(F * F * 4), mask = new Uint8Array(F * F * 4), b8 = v => Math.max(0, Math.min(255, v * 255)); c.width = c.height = N; const g = c.getContext('2d'), im = g.createImageData(N, N), D = im.data;
  const hx = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), C = { gr: hx('#92da6e'), g2: hx('#7fcf62'), wa: hx('#62b862'), mo: hx('#8b9a50'), sa: hx('#ffe6a3'), pa: hx('#e8c488'), st: hx('#e5dccb'), ro: hx('#b49a86'), mu: hx('#6b5238'), tu: hx('#8fb8a0') };
  const mix = (a, b, t) => [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * t);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = (i / N - .5) * 2 * R, z = (j / N - .5) * 2 * R, h = H(x, z), n = Math.sin(x * 1.7 + Math.sin(z * 1.3)) * Math.sin(z * 1.9 + Math.sin(x)) * .5;
    let k = mix(C.gr, C.g2, sm(-.1, .1, Math.sin(x * .31 + 1) * Math.sin(z * .27) + n * .25));
    k = mix(k, C.tu, 1 - sm(-46, -39, z + n));
    const mo = sm(39, 43, x + n * 2) * sm(-15, -9, z) * (1 - sm(34, 40, z)); k = mix(k, C.mo, mo);
    const half = !(i & 1) && !(j & 1), q = ((j >> 1) * F + (i >> 1)) * 4; if (half) { base[q] = k[0]; base[q + 1] = k[1]; base[q + 2] = k[2]; base[q + 3] = 255; mask[q] = b8(z > 42 ? 0 : .5 + (1.12 - pathD(x, z)) * .22); mask[q + 1] = b8(.5 + Math.max((z - 40.2) * .16, (-.28 - h) * 1.1)); mask[q + 2] = b8(.5 + Math.max(ridge(x, z) - .22, Math.abs(x) > 56 || z < -58 ? (h - 1.6) * .25 : -1) * .8); let mu = -1; for (const [a, b, r] of PITS) mu = Math.max(mu, r - Math.hypot(x - a, z - b)); mask[q + 3] = b8(.5 + mu * .25); }
    k = mix(k, C.sa, Math.max(sm(39, 41.5, z + n * 2), 1 - sm(-.34, -.22, h + n * .05)));
    const pd = pathD(x, z) + n * .35; k = mix(k, C.pa, (1 - sm(.95, 1.25, pd)) * (z > 41 ? 0 : 1));
    const pl = Math.hypot(x - PLAZA[0], z - PLAZA[1]); if (pl < 7) k = mix(k, Math.sin(pl * 4.5) > -.6 && Math.sin(Math.atan2(z - PLAZA[1], x - PLAZA[0]) * Math.max(6, Math.floor(pl * 1.4) * 5)) > -.9 ? C.st : C.pa, 1 - sm(5.8, 6.2, pl + n * .3));
    k = mix(k, C.ro, Math.max(sm(.12, .3, ridge(x, z)) * (h > 3.2 ? 0 : 1), sm(1.2, 2.4, h) * (Math.abs(x) > 57 || z < -60 ? 1 : 0)));
    for (const [a, b, r] of PITS) { const d = Math.hypot(x - a, z - b) + n * .3; if (d < r + .2) k = mix(k, C.mu, 1 - sm(r - .25, r, d)); }
    if (h < -.5) k = mix(k, hx('#5aa9a0'), sm(-.5, -1.6, h) || sm(.5, 1.6, -h));
    const o = (j * N + i) * 4; D[o] = k[0]; D[o + 1] = k[1]; D[o + 2] = k[2]; D[o + 3] = 255;
  }
  g.putImageData(im, 0, 0); return tex2(base, mask, F);
}
const tex2 = (base, mask, F) => { const T = (d, srgb) => { const t = new THREE.DataTexture(d, F, F); t.minFilter = t.magFilter = THREE.LinearFilter; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; }; return [T(base, 1), T(mask)]; };
function paintI(N) {
  const c = mapInsel = document.createElement('canvas'), F = N / 2, base = new Uint8Array(F * F * 4), mask = new Uint8Array(F * F * 4), b8 = v => Math.max(0, Math.min(255, v * 255)); c.width = c.height = N; const g = c.getContext('2d'), im = g.createImageData(N, N), D = im.data, hx = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), mix = (a, b, t) => [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * t);
  const gr = hx('#7fdc6a'), g2 = hx('#5cc766'), ju = hx('#4db35c'), as = hx('#8d8088'), a2 = hx('#6f6470'), sa = hx('#ffe9b0'), pa = hx('#e8c488'), ro = hx('#a98f86'), se = hx('#5ad0cf');
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const u = (i / N - .5) * 2 * R, v = (j / N - .5) * 2 * R, x = u + IX, h = HI(u, v), n = Math.sin(u * 1.7 + Math.sin(v * 1.3)) * Math.sin(v * 1.9 + Math.sin(u)) * .5, d = Math.hypot(u, v) - irad(u, v); let k = mix(gr, g2, sm(-.1, .1, Math.sin(u * .31 + 1) * Math.sin(v * .27) + n * .25)); k = mix(k, ju, sm(21, 17, v + n) || (1 - sm(17, 21, v + n))); k = mix(k, mix(as, a2, sm(-.2, .2, n)), 1 - sm(-13, -9, v + n));
    const sd = Math.max((d + 12.5) * .14 * (v > 14 ? 1 : .55) - (v > 14 ? 0 : .35), (-.28 - h) * 1.1, (1.12 - Math.abs(Math.hypot((u + 25) / 12, (v - 4) / 9))) * 1.6 - .02), rg = ridgeI(u, v), pd = pathD(x, v);
    if (!(i & 1) && !(j & 1)) { const q = ((j >> 1) * F + (i >> 1)) * 4; base[q] = k[0]; base[q + 1] = k[1]; base[q + 2] = k[2]; base[q + 3] = 255; mask[q] = b8(.5 + (1.05 - pd) * .22); mask[q + 1] = b8(.5 + Math.max(-.5, sd)); mask[q + 2] = b8(.5 + Math.max(rg - .22, (1 - sm(2.6, 4.2, Math.hypot(u - 2, v + 28))) - .5) * .8); mask[q + 3] = 0; }
    k = mix(k, sa, sm(-.02, .05, sd)); k = mix(k, pa, 1 - sm(.95, 1.25, pd + n * .35)); k = mix(k, ro, sm(.12, .3, rg)); if (h < -.45) k = mix(k, se, sm(.45, 1.2, -h)); if (Math.hypot(u - 2, v + 28) < 2.8) k = hx('#ff8a3c'); const o = (j * N + i) * 4; D[o] = k[0]; D[o + 1] = k[1]; D[o + 2] = k[2]; D[o + 3] = 255; }
  g.putImageData(im, 0, 0); return tex2(base, mask, F);
}
function ground(insel) {
  const [tx, mk2] = insel ? paintI(640) : paint(1024);
  const d = document.createElement('canvas'); d.width = d.height = 512; const q = d.getContext('2d'); q.scale(4, 4); q.fillStyle = '#808080'; q.fillRect(0, 0, 128, 128); const r = rng(5);
  for (let i = 0; i < 26; i++) { const x = 8 + r() * 112, y = 10 + r() * 108, s = 4 + r() * 5; q.fillStyle = i % 2 ? '#a0a0a0' : '#686868'; q.beginPath(); q.moveTo(x - s, y + s * .6); q.quadraticCurveTo(x, y - s * 1.6, x + s, y + s * .6); q.quadraticCurveTo(x, y + s * .1, x - s, y + s * .6); q.fill(); }
  const dt = new THREE.CanvasTexture(d); dt.wrapS = dt.wrapT = THREE.RepeatWrapping; dt.anisotropy = 8; dt.generateMipmaps = true;
  const S = insel ? 160 : 124, geo = new THREE.PlaneGeometry(2 * R, 2 * R, S, S); geo.rotateX(-Math.PI / 2); const p = geo.attributes.position, hd = new Uint8Array((S + 1) ** 2);
  for (let i = 0; i < p.count; i++) { const h = H(p.getX(i) + (insel ? IX : 0), p.getZ(i)); p.setY(i, h); hd[i] = Math.max(0, Math.min(255, (h + 2.5) * 80)); }
  geo.computeVertexNormals();
  const mat = new THREE.MeshToonMaterial({ map: tx, gradientMap: ramp }); mat.userData = { key: 'g2', extra: s => {
    Object.assign(s.uniforms, { uD: { value: dt }, uM: { value: mk2 }, uTex: U.tex, uPl: { value: insel ? new THREE.Vector2(9e3, 9e3) : new THREE.Vector2(...PLAZA) }, uGr: U.gras, uSn: U.snow, uN: U.n });
    s.vertexShader = 'varying vec3 vG;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvG=position;');
    s.fragmentShader = `uniform sampler2D uD,uM,uTex;uniform vec2 uPl;uniform vec4 uGr;uniform float uSn,uN;varying vec3 vG;
 vec3 L(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}
 float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
 float edge(float v,float w){return smoothstep(-w,w,v);}
` + s.fragmentShader.replace('#include <map_fragment>', `
 vec2 gp=vG.xz, uv=gp/140.+.5; diffuseColor.rgb=texture2D(map,uv).rgb; float tuft=texture2D(uD,gp*.31).r;
 diffuseColor.rgb=mix(diffuseColor.rgb,uGr.rgb*(dot(diffuseColor.rgb,vec3(.3,.6,.1))*1.3+.1),uGr.w); diffuseColor.rgb*=.8+.4*tuft; vec4 mm=texture2D(uM,uv);
 float wob=(sin(gp.x*3.1+sin(gp.y*2.3))*.5+sin(gp.y*3.7+gp.x*1.3)*.5)*.018, fw=max(length(fwidth(gp))*.22,.0015);
 float grain=texture2D(uTex,gp*.42).a, fine=texture2D(uTex,gp*1.3+.37).a;
 // Sand mit feinen Wellen
 float sa=mm.g-.5+wob*.8; vec3 sand=L(255.,228.,160.)*(.9+.2*grain)*(1.+.05*sin(gp.y*5.+sin(gp.x*1.4)*2.)); diffuseColor.rgb=mix(diffuseColor.rgb,sand,edge(sa,fw)); diffuseColor.rgb*=1.-.13*(1.-smoothstep(0.,.03,abs(sa+.012)));
 // Wege: Erde mit Steinchen, dunkler Saum, Graskante
 float pa=mm.r-.5+wob; vec3 dirt=L(233.,195.,135.)*(.86+.28*grain); vec2 pc=floor(gp*2.6), pf=fract(gp*2.6)-.5; float ph=h1(pc); vec2 po=(vec2(h1(pc+3.1),h1(pc+7.7))-.5)*.5; float pb=length((pf-po)*vec2(1.,1.3)); float pr=.1+.13*fract(ph*7.); float pbm=step(.66,ph)*(1.-smoothstep(pr-.03,pr+.01,pb));
 dirt=mix(dirt,L(214.,186.,148.)*(1.1-.5*smoothstep(0.,pr,length(pf-po-vec2(-.03,-.04)))),pbm); dirt*=1.-.2*(1.-smoothstep(0.,.05,pa));
 diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.8,edge(pa+.022,fw)*(1.-edge(pa,fw))); diffuseColor.rgb=mix(diffuseColor.rgb,dirt,edge(pa,fw));
 // Matschlöcher mit glänzendem Rand
 float mu=mm.a-.5+wob*.7; vec3 mud=L(104.,78.,54.)*(.85+.3*grain); mud=mix(mud,L(150.,118.,86.),(1.-smoothstep(.0,.03,abs(mu-.05)))*.5); mud+=.05*smoothstep(.56,.62,fine); diffuseColor.rgb=mix(diffuseColor.rgb,mud,edge(mu,fw)); diffuseColor.rgb*=1.-.18*(1.-smoothstep(0.,.025,abs(mu)));
 // Fels mit Schichten
 float ro=mm.b-.5+wob*1.2; float str=sin(vG.y*7.+sin(gp.x*.9)*1.1+sin(gp.y*.8)); vec3 rock=L(186.,160.,140.)*(.82+.3*texture2D(uTex,vec2(gp.x+gp.y,vG.y*1.6)*.33).a+.05*smoothstep(-.1,.1,str)); diffuseColor.rgb=mix(diffuseColor.rgb,rock,edge(ro,fw*2.)); diffuseColor.rgb*=1.-.2*(1.-smoothstep(0.,.05,abs(ro+.01)));
 // Dorfplatz: runde Pflasterringe, jeder Stein einzeln
 vec2 pp=(gp-uPl)*1.9; float r=length(pp); if(r<6.5){ float curb=step(5.75,r), wr=curb>.5?.75:.71875, ri=curb>.5?8.:floor(r/wr), r0=curb>.5?5.75:ri*wr, cn=max(5.,floor((r0+wr*.5)*6.2832/(curb>.5?1.25:.92))), an=(atan(pp.y,pp.x)/6.2832+.5)*cn+mod(ri,2.)*.5, id=floor(an); id=mod(id,cn); vec2 q=vec2((fract(an)-.5)*(r0+wr*.5)*6.2832/cn,(r-r0-wr*.5)); vec2 hs=vec2((r0+wr*.5)*3.1416/cn,wr*.5)-.045, d=abs(q)-hs+.13; float sd=length(max(d,0.))+min(max(d.x,d.y),0.)-.13; float aa=max(length(fwidth(gp))*.7,.004), hh=h1(vec2(id,ri*3.7)), hk=h1(vec2(ri,id*1.9)); vec3 st=mix(L(232.,222.,203.),L(205.,190.,170.),hh); st=mix(st,L(226.,190.,160.),step(.8,hk)*.7); st=mix(st,L(176.,186.,190.),step(hk,.14)*.6); if(curb>.5) st=mix(L(190.,176.,160.),L(170.,156.,142.),hh);
  st*=.92+.16*texture2D(uTex,gp*.7+hh).a; st*=1.+.1*smoothstep(-.02,-.1,sd)-.16*smoothstep(-.07,0.,sd)*(.5+.5*sign(q.y+q.x*.3)); vec3 fu=mix(L(172.,142.,104.),L(120.,164.,84.),step(.55,h1(floor(gp*1.7)))*.7)*(.85+.3*grain); vec3 pl=mix(st,fu,smoothstep(-aa,aa,sd)); diffuseColor.rgb=mix(diffuseColor.rgb,pl,1.-smoothstep(6.42,6.42+aa*2.,r)); }
 // Schnee
 if(uSn>0.){ float sq=texture2D(uTex,gp*.21).a*.6+texture2D(uTex,gp*.07+.3).a*.5; float sk=smoothstep(.36,.46,sq+.12-max(edge(pa,fw)*.26,(1.-smoothstep(6.,6.6,length(gp-uPl)))*.3)-edge(sa,fw)*.05); diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.62,.75,.9),vec3(.86,.93,.99),smoothstep(.3,.62,texture2D(uTex,gp*.11+.6).a*.6+grain*.45))*(.92+.14*fine),sk*uSn*smoothstep(-.42,-.3,vG.y)); }
 // Seegrund
 diffuseColor.rgb=mix(diffuseColor.rgb,L(90.,169.,160.),smoothstep(-.5,-1.6,vG.y));`); } }; bend(mat);
  const m = new THREE.Mesh(geo, mat); m.receiveShadow = true; m.frustumCulled = false;
  const ht = new THREE.DataTexture(hd, S + 1, S + 1, THREE.RedFormat); ht.minFilter = ht.magFilter = THREE.LinearFilter; ht.unpackAlignment = 1; ht.needsUpdate = true; if (insel) m.position.x = IX; return [m, ht];
}
export const WU = { uL: { value: new THREE.Color(1, 1, 1) }, uF: { value: new THREE.Color() } };
// Wellenmuster einmal vorrechnen statt für jeden Bildpunkt in jedem Bild
function zellen() { const N = 512, K = 8, r = rng(31), P = [...Array(K * K)].map(() => [.12 + r() * .76, .12 + r() * .76]), D = new Uint8Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = i / N * K, y = j / N * K, a = x | 0, b = y | 0; let m = 9, n = 9; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) { const p = P[((b + v + K) % K) * K + (a + u + K) % K], d = Math.hypot(a + u + p[0] - x, b + v + p[1] - y); if (d < m) { n = m; m = d; } else if (d < n) n = d; } D[j * N + i] = Math.min(255, (n - m) * 4 * 255); } const t = new THREE.DataTexture(D, N, N, THREE.RedFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; }
function water(ht, ox = 0) {
  const g = new THREE.PlaneGeometry(2 * R, 2 * R + 60, 50, 90); g.rotateX(-Math.PI / 2); g.translate(0, WL, 30);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, uniforms: { uZ: { value: zellen() }, uHi: WQ, uC: U.c, uT: U.t, uK: U.k, uH: { value: ht }, uO: { value: ox }, ...WU },
    vertexShader: 'uniform vec2 uC;uniform float uT,uK,uO;varying vec3 w;varying float dz;void main(){vec4 p=vec4(position,1.);p.x+=uO;p.y+=sin(p.x*.8+uT)*.03+sin(p.z*.9+uT*1.3)*.03;w=p.xyz;float b=p.z-uC.y;p.y-=b*b*uK;p=viewMatrix*p;dz=-p.z;gl_Position=projectionMatrix*p;}',
    fragmentShader: `uniform sampler2D uH,uZ;uniform float uT,uHi,uO;uniform vec3 uL,uF;varying vec3 w;varying float dz;
    vec2 hh(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5);}
    float cell(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=.5+.4*sin(uT*.7+6.28*hh(i+g));float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
    vec4 nz(vec2 p){return texture2D(uZ,p/8.);}
    void main(){vec2 u=vec2(w.x-uO,w.z)/140.+.5;float h=(u.y<.99&&u.x>.005&&u.x<.995&&u.y>.005?texture2D(uH,u).r*255./80.-2.5:-2.2),d=-.45-h;
    vec3 c=mix(vec3(.30,.80,.82),vec3(.10,.52,.78),smoothstep(.1,1.5,d));
    c+=.16*(1.-smoothstep(.03,.09,nz(w.xz*.55+vec2(.12*sin(uT*.6+w.z*.5),uT*.12+.12*sin(uT*.5+w.x*.6))).r*.25));
    if(uHi>.5){float s1=cell(w.xz*1.7-vec2(uT*.2,0.)),s2=cell(w.xz*2.3+vec2(0.,uT*.25));c+=.07*(1.-smoothstep(.02,.1,s1));c+=vec3(1.,.97,.85)*smoothstep(.62,.75,s2*(.6+.4*sin(uT*2.+w.x*3.+w.z*2.)))*.5;}
    float e=d+.09*sin(uT*1.6+w.x*1.1+w.z*.9);c=mix(c,vec3(1.),1.-smoothstep(.06,.11,e));c=mix(c,vec3(.85,1.,1.),.6*(1.-smoothstep(.02,.05,abs(e-.27))));
    gl_FragColor=vec4(mix(c*c*uL,uF,smoothstep(150.,240.,dz)),mix(.78,.94,smoothstep(0.,1.,d)));
    #include <colorspace_fragment>
    }` }));
  m.frustumCulled = false; m.renderOrder = 1; return m;
}
// Boden und Meer der Insel entstehen erst, wenn sie gebraucht werden
export function inselBoden() { const [gm, ht] = ground(true); return [gm, water(ht, IX)]; }

// ---------- Bäume & Kleinkram ----------
// Einzelne Blätter rund um die Krone machen den Rand schön zerzaust
const leaves = (cx, cy, cz, rx, ry, rz, n, cols, s = .34) => [...Array(n)].map((_, i) => { const y = 1 - 1.75 * (i + .5) / n, q = Math.sqrt(1 - y * y), a = i * 2.39996, nx = Math.cos(a) * q, nz = Math.sin(a) * q, e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(nx, y, nz).normalize()).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-.55, i * 1.7, 0, 'YXZ')))); return ['l', cols[i % cols.length], [cx + nx * rx, cy + y * ry, cz + nz * rz], [s, s, s], [e.x, e.y, e.z], 7]; });
const roots = c => [0, 1, 2, 3, 4].map(i => ['s', c, [Math.cos(i * 1.257) * .27, .08, Math.sin(i * 1.257) * .27], [.2, .13, .11], [0, -i * 1.257, -.35]]);
const LG = ['#66c25e', '#7ad068', '#92e07c', '#5ab85a'], NG = ['#3fa673', '#50b983', '#68c994'], MG = ['#8f9a4a', '#a3ad58', '#b3bb68'];
const TREE = {
  laub: [['y', '#9a6540', [0, .8, 0], [.27, 1.7, .27]], ...roots('#9a6540'), ['y', '#9a6540', [.4, 1.5, .12], [.1, .7, .1], [.2, 0, -.9]], ['S', '#5cb85a', [0, 2.4, 0], [1.22, 1.08, 1.18]], ['S', '#6cc862', [-.74, 2.08, .32], [.78, .7, .74]], ['S', '#55ae58', [.8, 2.12, .1], [.76, .7, .76]], ['S', '#6cc862', [.36, 2.02, .72], [.68, .62, .6]], ['s', '#55ae58', [-.25, 2.1, -.75], [.74, .66, .6]], ['S', '#8ade74', [.06, 3.02, .1], [.84, .64, .8]],
    ...leaves(0, 2.35, 0, 1.24, 1.06, 1.19, 34, LG), ...leaves(-.78, 2.02, .32, .76, .66, .72, 20, LG), ...leaves(.82, 2.08, .1, .74, .68, .74, 20, LG), ...leaves(.38, 1.98, .72, .66, .59, .59, 14, LG), ...leaves(.1, 2.98, .12, .84, .62, .79, 22, ['#86da74', '#98e384', '#74d466'])],
  tanne: [['y', '#8a5a3a', [0, .4, 0], [.24, .8, .24]], ...roots('#8a5a3a'), ['f', '#2f8f62', [0, 1.2, 0], [1.28, 1.3, 1.28]], ['f', '#38a06d', [0, 1.85, 0], [1.08, 1.2, 1.08], [0, .4, 0]], ['f', '#38a06d', [0, 2.48, 0], [.86, 1.1, .86], [0, .9, 0]], ['f', '#45b27a', [0, 3.08, 0], [.62, 1, .62], [0, 1.4, 0]],
    ...[[.62, 1.3, 16], [1.32, 1.1, 14], [2.0, .88, 11], [2.66, .64, 8]].flatMap(([y, r, n], j) => [...Array(n)].map((_, i) => { const a = i / n * 6.283 + j; return ['l', NG[(i + j) % 3], [Math.cos(a) * r * .97, y + .06, Math.sin(a) * r * .97], [.36, .36, .36], [.35, 1.571 - a, 0, ], 0]; })), ['s', '#a8733f', [.8, 1.02, .62], [.09, .15, .09]], ['s', '#a8733f', [-.5, 1.75, .74], [.08, .14, .08]], ['s', '#a8733f', [-.9, .98, .4], [.09, .15, .09]]],
  palme: [...[0, 1, 2, 3, 4].map(i => ['y', i % 2 ? '#b8834f' : '#a8733f', [i * i * .045, .3 + i * .55, 0], [.21 - i * .015, .62, .21 - i * .015], [0, 0, -i * .07]]), ...[0, 1, 2, 3, 4, 5, 6].flatMap(i => { const a = i * .9, c = Math.cos(a), s = Math.sin(a); return [['s', i % 2 ? '#4fb350' : '#62c65a', [.8 + c * .75, 2.85, s * .75], [.95, .07, .2], [0, -a, -.32]], ...[-1, 1].flatMap(k => [.35, .65, .95, 1.25, 1.5].map(d => ['l', i % 2 ? '#5dc25a' : '#74d466', [.8 + c * d - s * k * .22, 3.06 - d * .3, s * d + c * k * .22], [.42, .42, .5], [.35, -a + 1.571 - k * .95, 0], 0]))]; })],
  moor: [['y', '#7a6a5e', [0, .9, 0], [.3, 1.9, .3]], ...roots('#7a6a5e'), ['y', '#7a6a5e', [.35, 1.7, 0], [.1, 1, .1], [0, 0, -.8]], ['y', '#7a6a5e', [-.32, 1.9, .1], [.09, .9, .09], [.2, 0, .8]], ['S', '#8f9a4a', [.75, 2.15, 0], [.62, .38, .6]], ['S', '#7f8c42', [-.6, 2.35, .1], [.7, .42, .6]], ['s', '#a3ad58', [.05, 2.6, 0], [.6, .4, .55]], ...leaves(.75, 2.15, 0, .65, .41, .63, 18, MG, .3), ...leaves(-.6, 2.35, .1, .73, .45, .63, 20, MG, .3), ...leaves(.05, 2.6, 0, .63, .43, .58, 14, MG, .3), ...[[.9, 1.6, .3], [-.8, 1.75, .4], [.5, 1.7, -.4], [-.4, 1.85, .55]].map(p => ['s', '#a3ad58', p, [.045, .38, .045]]), ['h', '#e89a5a', [.24, .7, .14], [.18, .08, .16]], ['h', '#e89a5a', [-.2, 1.05, .2], [.15, .07, .14]]],
};
TREE.urwald = [['y', '#8a6a52', [0, 1.2, 0], [.36, 2.6, .36]], ...[0, 1, 2, 3].map(i => ['s', '#8a6a52', [Math.cos(i * 1.57 + .4) * .42, .22, Math.sin(i * 1.57 + .4) * .42], [.34, .3, .13], [0, -i * 1.57 - .4, -.5]]), ['S', '#3faa55', [0, 3.1, 0], [1.75, .8, 1.6]], ['S', '#54bd62', [-.9, 2.75, .4], [.95, .55, .9]], ['S', '#46b05a', [.95, 2.8, .2], [.95, .55, .9]], ['S', '#66cc6c', [.1, 3.6, 0], [1.15, .55, 1.05]], ...leaves(0, 3.1, 0, 1.76, .8, 1.62, 40, ['#4fb962', '#66cc6c', '#7bdc7c'], .46), ...leaves(-.9, 2.75, .4, .95, .55, .9, 14, ['#4fb962', '#66cc6c'], .42), ...leaves(.95, 2.8, .2, .95, .55, .9, 14, ['#4fb962', '#7bdc7c'], .42), ...[[-1.2, 1.1], [.9, 1.25], [1.45, .3], [-.5, 1.3]].flatMap(([x, z], i) => [['c', '#6fae58', [x, 1.95 - i * .1, z], [.03, 1.5 + i * .16, .03]], ['s', '#8fd06a', [x, 1.25 - i * .16, z], [.09, .13, .05]]]), ['s', '#ff6f8a', [-.9, 2.5, 1.2], [.17, .15, .1]], ['s', '#ffd23f', [-.9, 2.5, 1.3], [.06, .06, .05]], ['s', '#ff6f8a', [.8, 3.3, 1.2], [.15, .13, .1]], ['s', '#ffd23f', [.8, 3.3, 1.29], [.05, .05, .05]]];
const LUSH = {
  laub: [...leaves(0, 2.35, 0, 1.27, 1.09, 1.22, 95, LG, .27), ...leaves(-.78, 2.02, .32, .8, .7, .76, 46, LG, .25), ...leaves(.82, 2.08, .1, .78, .72, .78, 46, LG, .25), ...leaves(.38, 1.98, .72, .7, .63, .63, 34, LG, .25), ...leaves(.1, 2.98, .12, .88, .66, .83, 56, ['#98e384', '#86da74', '#a9ee92'], .25)],
  tanne: [[.62, 1.22, 30], [.95, 1.12, 28], [1.32, 1.02, 26], [1.66, .92, 24], [2, .8, 20], [2.34, .68, 18], [2.66, .56, 14], [3, .4, 10]].flatMap(([y, r, n], j) => [...Array(n)].map((_, i) => { const a = i / n * 6.283 + j * .4; return ['l', NG[(i + j) % 3], [Math.cos(a) * r, y + .12, Math.sin(a) * r], [.28, .28, .3], [.45, 1.571 - a, 0], 0]; })),
  moor: [...leaves(.75, 2.15, 0, .68, .44, .66, 40, MG, .22), ...leaves(-.6, 2.35, .1, .76, .48, .66, 44, MG, .22), ...leaves(.05, 2.6, 0, .66, .46, .61, 34, MG, .22)],
};
const bush = (fl) => [['s', '#4aa84c', [0, .38, 0], [.62, .46, .55]], ['s', '#66c25c', [-.38, .3, .14], [.42, .34, .4]], ['s', '#4aa84c', [.4, .32, .08], [.42, .36, .4]], ...leaves(0, .38, 0, .65, .49, .58, 20, LG, .26), ...leaves(-.38, .3, .14, .45, .37, .43, 12, LG, .26), ...leaves(.4, .32, .08, .45, .39, .43, 12, LG, .26), ...[...Array(9)].flatMap((_, i) => { const a = i * 2.4, y = .3 + (i % 3) * .2, q = .62 - (i % 3) * .1; return [['s', fl, [Math.cos(a) * q, y, Math.sin(a) * q * .9], [.1, .09, .1]], ['s', '#fff3b0', [Math.cos(a) * (q + .07), y + .03, Math.sin(a) * (q + .07) * .9], [.04, .04, .04]]]; })];
// Nur zeichnen, was im Bild ist: spart dem Handy den größten Teil der Arbeit
export let quality = 0; export const WQ = { value: 0 };
// 0 niedrig, 1 mittel, 2 hoch (scharfer Boden, dichtes Gras, volles Laub, glitzerndes Wasser)
export function setQuality(q) { quality = q; WQ.value = q === 2 ? 1 : 0; cx = 1e9; }
const many = []; let cx = 1e9, cz = 1e9, cw = 0, turn = 0, force = 0;
export const cullAll = () => { force = 1; };
function fill(m, x, z, w) {
  const u = m.userData, f = u.full, a = m.instanceMatrix.array, far = u.far || 62; let k = 0; u.dirty = 0; u.cx = x; u.cz = z; u.cw = w;
  for (let i = 0; i < u.n; i++) { const o = i * 16, d = z + 14 - f[o + 14]; if (d < -4 || d > far || (f[o + 5] === 0 && f[o + 4] === 0) || Math.abs(f[o + 12] - x) > Math.max(9, d + 3) * w + 8) continue; const p = k * 16; for (let j = 0; j < 16; j++) a[p + j] = f[o + j]; k++; }
  m.count = k; m.visible = k > 0; const at = m.instanceMatrix; at.clearUpdateRanges(); if (k) { at.addUpdateRange(0, k * 16); at.needsUpdate = true; }
}
// Beim Laufen kommt pro Bild höchstens eine Pflanzensorte an die Reihe, statt alle auf einmal: das verhindert Ruckler
export function cull(x, z, slope) {
  if (force || cx === 1e9 || Math.hypot(x - cx, z - cz) > 6 || Math.abs(slope - cw) > .08) { force = 0; for (const m of many) { if (m.userData.hi && quality < 2) m.visible = false; else fill(m, x, z, slope); } cx = x; cz = z; cw = slope; return; }
  cx = x; cz = z; for (const m of many) if (m.userData.dirty && !(m.userData.hi && quality < 2)) fill(m, x, z, slope);
  for (let g = 0; g < many.length; g++) { const m = many[turn = (turn + 1) % many.length], u = m.userData; if (u.hi && quality < 2) continue; if (Math.abs(x - u.cx) > 1.6 || Math.abs(z - u.cz) > 1.6 || Math.abs(slope - u.cw) > .002) { fill(m, x, z, slope); break; } }
}
// Einmal alles anfassen, damit später nichts mehr nachgeladen werden muss
export function fullLoad(on) { for (const m of many) { if (on) { m.instanceMatrix.array.set(m.userData.full); m.count = m.userData.n; m.visible = true; m.instanceMatrix.clearUpdateRanges(); m.instanceMatrix.needsUpdate = true; } } if (!on) force = 1; }
export { TREE, LUSH, leaves, roots, bush, ground, water };

// ---------- Gebäude ----------
export const win = (x, y, z, c = '#8fd6f2') => [['b', '#fff8e6', [x, y, z], [.78, .84, .1, .04]], ['b', c, [x, y, z + .03], [.6, .66, .1, .03]], ['b', '#fff8e6', [x, y, z + .06], [.07, .66, .06, .02]], ['b', '#fff8e6', [x, y, z + .06], [.6, .07, .06, .02]]];
export const door = (x, z, c) => [['b', '#fff8e6', [x, .85, z], [1.16, 1.75, .12, .06]], ['b', c, [x, .82, z + .05], [.92, 1.6, .12, .06]], ['s', '#ffd23f', [x + .3, .8, z + .13], [.06, .06, .05]]];
const roof = (w, h, d, y, c, c2) => [...[-1, 1].flatMap(s => [['b', c, [s * w * .27, y + h * .5, 0], [Math.hypot(w * .56, h) + .15, .24, d + .7, .1], [0, 0, -s * Math.atan2(h, w * .56)], 3], ...[0, 1, 2].map(i => ['b', c2, [s * (w * .1 + i * w * .16), y + h * (.86 - i * .29) + .12, 0], [.13, .13, d + .74, .05], [0, 0, -s * Math.atan2(h, w * .56)]])]), ['b', c2, [0, y + h + .04, 0], [.34, .3, d + .8, .12]]];
const gable = (w, h, d, y, c) => [['p', c, [0, y, 0], [w * .97, h * .95, d], [0, 0, 0], 4]];
export function house(w, h, d, wall, rf, rf2, dr, o = {}) {
  const P = [['b', '#c9bda8', [0, .1, 0], [w + .3, .5, d + .3, .12]], ['b', wall, [0, h / 2, 0], [w, h, d, .16], [0, 0, 0], 4], ...[-1, 1].map(s => ['b', '#fff8e6', [s * (w / 2 - .04), h / 2, d / 2 - .04], [.2, h, .2, .05]]), ['b', '#fff8e6', [0, h - .06, d / 2 + .01], [w, .16, .1, .04]], ...gable(w, w * .42, d - .1, h - .05, wall), ...roof(w + .5, w * .42, d, h - .08, rf, rf2), ...door(o.dx || 0, d / 2, dr), ['b', '#c9bda8', [o.dx || 0, .06, d / 2 + .5], [1.5, .16, .8, .06]]];
  for (const x of o.wx || [-w * .32, w * .32]) { P.push(...win(x, 1.25, d / 2)); if (o.fl) P.push(['b', '#a86f42', [x, .72, d / 2 + .2], [.9, .2, .3, .06]], ...[-1, 0, 1].map(i => ['s', ['#ff6f59', '#ffd23f', '#fff'][i + 1], [x + i * .25, .9, d / 2 + .22], [.14, .13, .14]])); }
  if (h > 3) for (const x of [-w * .28, w * .28]) P.push(...win(x, h - .85, d / 2));
  if (h > 3) P.push(...win(0, h - .85, d / 2));
  P.push(['c', '#fff8e6', [0, h + w * .16, d / 2 + .02], [.38, .1, .38], [1.57, 0, 0]], ['c', '#8fd6f2', [0, h + w * .16, d / 2 + .06], [.28, .08, .28], [1.57, 0, 0]]);
  if (o.ch) P.push(['b', '#c98a6e', [w * .27, h + w * .38, -d * .18], [.55, 1.5, .55, .06]], ['b', '#a86a50', [w * .27, h + w * .38 + .75, -d * .18], [.7, .18, .7, .05]]);
  return P;
}
export const ruin = (w, h, d, wall) => [['b', '#b3a794', [0, .1, 0], [w + .3, .5, d + .3, .12]], ['b', wall, [-w * .3, h * .45, 0], [w * .4, h * .9, d, .14]], ['b', wall, [w * .2, h * .3, -d * .3], [w * .6, h * .6, d * .4, .14]], ['b', wall, [w * .4, h * .2, .2], [w * .2, h * .4, d * .8, .1]], ['b', '#8a6a52', [-w * .22, h * .98, 0], [w * .62, .2, d + .4, .08], [0, 0, .5]], ['b', '#7a5c46', [w * .22, h * .5, .3], [w * .8, .18, .4, .06], [.2, .5, -.45]], ['b', '#8a6a52', [w * .3, .4, d * .55], [1.7, .14, .3, .05], [.1, .4, .12]], ['b', '#5e4a3c', [-w * .3, .8, d / 2 + .02], [.9, 1.5, .1, .05]], ['b', '#a08064', [-w * .3, .95, d / 2 + .1], [1.4, .2, .07, .03], [0, 0, .5]], ['b', '#a08064', [-w * .3, .8, d / 2 + .12], [1.4, .2, .07, .03], [0, 0, -.45]], ['s', '#57a84e', [-w * .5, .4, d * .4], [.6, .45, .5]], ['s', '#69bd58', [w * .5, .35, d * .3], [.7, .4, .55]], ['s', '#57a84e', [w * .1, h * .62, -d * .3], [.8, .25, .4]]];
// Stufen des eigenen Häuschens
export const HOMES = [
  () => ruin(4.6, 2.3, 3.6, '#d8c4a4'),
  () => house(4.4, 2.1, 3.6, '#ffe9c2', '#c98f5a', '#a86f42', '#4aa8d8'),
  () => house(5, 2.3, 4, '#fff1d6', '#ff7d62', '#dd5a42', '#2f9e6b', { ch: 1, fl: 1 }),
  () => [...house(5.8, 3.7, 4.2, '#fff4de', '#3f8fd0', '#2d70aa', '#ff6f59', { ch: 1, fl: 1 })],
  () => [...house(6.4, 3.9, 4.6, '#fff4de', '#3f8fd0', '#2d70aa', '#ff6f59', { ch: 1, fl: 1 }), ['c', '#fff1d6', [-4, 2.1, -.2], [1.35, 4.4, 1.35]], ['k', '#ff7d62', [-4, 5.2, -.2], [1.85, 2, 1.85]], ...win(-4, 1.3, 1.12), ...win(-4, 3.2, 1.12)],
  () => [...house(7, 4.1, 5, '#fffaf0', '#8b6fd6', '#6b50b5', '#ff6f59', { ch: 1, fl: 1 }), ...[-1, 1].flatMap(s => [['c', '#fff1d6', [s * 4.4, 2.5, -.2], [1.4, 5.2, 1.4]], ['k', '#ff7d62', [s * 4.4, 6.1, -.2], [1.9, 2.2, 1.9]], ['c', '#a86f42', [s * 4.4, 7.5, -.2], [.05, 1.1, .05]], ['b', '#ffd23f', [s * 4.4 + .35, 7.8, -.2], [.65, .4, .05, .02]], ...win(s * 4.4, 1.3, 1.17), ...win(s * 4.4, 3.6, 1.17)]), ['b', '#fff8e6', [0, 2.2, 2.9], [2.6, .18, 1.1, .06]], ...[-1.1, -.55, 0, .55, 1.1].map(x => ['b', '#fff8e6', [x, 2.6, 3.36], [.12, .7, .12, .04]]), ['b', '#fff8e6', [0, 2.95, 3.36], [2.6, .12, .16, .04]]],
];
export const tower = lit => [['c', '#d9d2c4', [0, .3, 0], [2.6, .8, 2.6]], ['y', '#efe6d6', [0, 3.2, 0], [2.1, 5.6, 2.1]], ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => ['b', i % 2 ? '#d8cbb4' : '#cbbca2', [Math.sin(i * 2.4) * 1.75, 1.2 + i * .5, Math.cos(i * 2.4) * 1.75], [.7, .35, .3, .08], [0, i * 2.4, 0]]), ...door(0, 2.06, '#6b50b5'), ['c', '#6b50b5', [0, 6.1, 0], [2, .3, 2]], ...[0, 1, 2, 3, 4, 5].map(i => ['c', '#fff8e6', [Math.cos(i * 1.047) * 1.45, 7.1, Math.sin(i * 1.047) * 1.45], [.12, 1.9, .12]]), ['k', '#8b6fd6', [0, 9, 0], [2.3, 2, 2.3]], ['s', '#ffd23f', [0, 10.1, 0], [.22, .22, .22]], ['k4', lit ? '#ffd23f' : '#8a8377', [0, 6.5, 0], [.6, .5, .6]]];
export const starGeo = (R1 = 1, R2 = .48, d = .32) => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 2, q = i % 2 ? R2 : R1; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: .1 * R1, bevelThickness: .1 * R1, bevelSegments: 2 }); g.translate(0, 0, -d / 2); return g; };

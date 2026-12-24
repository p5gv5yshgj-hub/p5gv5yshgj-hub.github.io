// Der Nintendo-Moment: Fund in die Kamera halten, Melodie, Strahlen, Spruch
import * as THREE from 'three';
import { ITEMS, FURN, TOOLS, BOOK } from './data.js';
import { toon, glow, starGeo, H } from './world.js';
import { WEAR } from './mode.js';
import * as snd from './sound.js';
const $ = i => document.getElementById(i), rnd = Math.random, pick = a => a[rnd() * a.length | 0];
export const ART = { rotauge: 'ein', karpfen: 'einen', hecht: 'einen', mondwels: 'einen', forelle: 'eine', stichling: 'einen', lachs: 'einen', goldforelle: 'eine', regenbogen: 'einen', sardine: 'eine', kugel: 'einen', schwert: 'einen', stiefel: 'einen', zitrone: 'einen', blaeuling: 'einen', pfau: 'ein', marien: 'einen', hirsch: 'einen', gluehwurm: 'ein', nachtfalter: 'einen', libelle: 'eine', goldkaefer: 'einen', krabbe: 'eine', muenze: 'eine', krug: 'einen', schnecke: 'eine', zahn: 'einen', loeffel: 'einen', kompass: 'einen', spieluhr: 'eine', kristall: 'einen', gaense: 'ein', mohn: 'einen', glocke: 'eine', pilz: 'eine', beere: 'eine', leucht: 'einen', muschel: 'eine', seestern: 'einen', saft: 'einen', suppe: 'eine', spiess: 'einen', salat: 'einen', kuchen: 'einen', wolle: '' };
export const SPRUCH = {
  rotauge: 'Es guckt müde. Vielleicht hat es zu lange gelesen.', karpfen: 'Der hat eindeutig am Buffet gewartet.', hecht: 'Ein echt hechtiger Hecht!', mondwels: 'Auf seinem Bauch schimmert der Mond. Voll schön. Vollmond, sozusagen.', forelle: 'Forellt mir gut!', stichling: 'Klein, aber mit Argumenten.', lachs: 'Er hat nicht gelacht. Ich schon.', goldforelle: 'Früher Vogel fängt den Fisch. Goldrichtig!', regenbogen: 'Und am anderen Ende stand ich!', sardine: 'Ohne Dose! Ganz frei!', kugel: 'Jetzt ist er beleidigt. Und rund.', schwert: 'Ergib dich! Oh, er hat gewonnen.', stiefel: 'Größe 43, links. Wer hüpft da draußen auf einem Bein?',
  zitrone: 'Er faltet gar keine Zitronen. Ich habe nachgefragt.', blaeuling: 'So blau, da wird der Himmel neidisch.', pfau: 'Es schaut mich an. Mit allen vier Augen.', marien: 'Eins, zwei, drei … er hält beim Zählen nicht still.', hirsch: 'Röhrt nicht. Kratzt aber beeindruckend.', gluehwurm: 'Ihm geht ein Licht auf. Hinten.', nachtfalter: 'Riecht nach Nebel und altem Pullover.', libelle: 'Vier Flügel, null Geduld.', goldkaefer: 'Alles, was glänzt, krabbelt!', krabbe: 'Sie winkt. Ich winke zurück. Sie winkt wieder. Hilfe.',
  muenze: 'Uralt! Dafür gab es früher ein ganzes Brötchen.', krug: 'Der Krug geht so lange zum Brunnen, bis ich ihn ausgrabe.', schnecke: 'War schon zu Lebzeiten kein Sprinter.', zahn: 'Irgendwo lächelt jemand sehr, sehr schief.', loeffel: 'Suppe wäre jetzt gut.', kompass: 'Er zeigt auf mich. Na ja, fast.', spieluhr: 'Pling, plong … da fehlt ein Plung.', kristall: 'Drinnen wirbelt noch echter Nebel!',
  gaense: 'Ganz ohne Gans.', mohn: 'So rot wie Ottilies Schleife.', glocke: 'Wenn man ganz still ist, bimmelt sie.', pilz: 'Schick mit Punkten. Kommt nicht in den Mund.', beere: 'Meine Zunge ist jetzt auch blau.', leucht: 'Der spart Strom.', muschel: 'Ich höre das Meer. Ach so, da ist es ja.', seestern: 'Fünf Arme und trotzdem kein High five.',
  saft: 'Drei Äpfel auf die leichte Art.', suppe: 'Umrühren, pusten, glücklich sein.', spiess: 'Fisch am Stiel. Das Eis für Otter.', salat: 'Man darf die Blumen mitessen!', kuchen: 'Ein Stück für dich, ein Stück für dich und noch eins für dich.', wolle: 'So weich. Das Schaf war einverstanden.',
};
export const MASS = { rotauge: [14, 32], karpfen: [35, 88], hecht: [48, 128], mondwels: [70, 175], forelle: [20, 48], stichling: [4, 9], lachs: [55, 115], goldforelle: [28, 60], regenbogen: [30, 66], sardine: [9, 20], kugel: [15, 42], schwert: [150, 340] };
export const WT = { angel: 'Ans Wasser stellen, auswerfen, abwarten. Und dann: ziehen!', netz: 'Leise anschleichen, dann: zack!', axt: 'Drei Schläge pro Baum. Achtung, fällt!', hacke: 'Drei Schläge pro Felsen. Mit Glück steckt Eisen drin.', schaufel: 'Wo ein Kreuz im Boden ist, da wartet etwas.', kanne: 'Einmal am Tag gießen, dann wächst alles.', laterne: 'Oma hat sie gebaut. Der Nebel weicht zurück.' };

export function feier(g) {
  const { P, scene, burst } = g, wrap = new THREE.Group(), item = new THREE.Group(); scene.add(wrap); wrap.add(item); wrap.visible = false;
  const rays = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const q = c.getContext('2d'); q.translate(128, 128); for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283; q.beginPath(); q.moveTo(0, 0); q.arc(0, 0, 126, a, a + .22); q.fillStyle = '#fff'; q.fill(); } q.globalCompositeOperation = 'destination-in'; const r = q.createRadialGradient(0, 0, 8, 0, 0, 126); r.addColorStop(0, '#fff'); r.addColorStop(.55, '#ffffffb0'); r.addColorStop(1, '#ffffff00'); q.fillStyle = r; q.fillRect(-128, -128, 256, 256); const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), glow(0xfff0a0, .9)); m.material.map = new THREE.CanvasTexture(c); m.material.fog = false; m.frustumCulled = false; return m; })(); wrap.add(rays);
  const sm = toon({ vertexColors: false, color: 0xffd23f, emissive: 0xc98a00, emissiveIntensity: .6 }); sm.userData.see = 0; const sg = starGeo(.15, .072, .05), stars = Array.from({ length: 9 }, () => { const m = new THREE.Mesh(sg, sm); m.frustumCulled = false; wrap.add(m); return m; });
  let f = null, k = 0; const q = [], bb = new THREE.Box3(), v = new THREE.Vector3();
  const texte = (id, o) => { const I = ITEMS[id], S = g.S, tags = []; let h, p = o.text || SPRUCH[id] || '';
    if (I) { const verb = o.verb || { fisch: 'gefangen', tier: 'gefangen', fund: 'ausgegraben', pflanze: 'gefunden', essen: 'gekocht' }[I.k] || 'bekommen', a = ART[id]; h = a === undefined ? `${I.n}!` : `Ich habe ${a ? a + ' ' : ''}${/^(Alte|Dicker|Alter) /.test(I.n) ? I.n.replace('Dicker ', 'dicken ').replace('Alter ', 'alten ').replace('Alte ', 'alte ') : I.n} ${verb}!`;
      if (MASS[id]) { const [lo, hi] = MASS[id], cm = g.cm = Math.round(lo + (hi - lo) * rnd() ** 1.7), alt = S.rec[id] || 0; tags.push(`${cm} cm`); if (cm > alt) { S.rec[id] = cm; if (alt) tags.push('Neuer Rekord!'); } else tags.push(`Rekord: ${alt} cm`); }
      if (o.neuFund) tags.unshift('+40 Münzen'); if (BOOK.includes(id) && S.rep.museum && !S.don[id] && !o.m) tags.push('Fehlt im Museum'); }
    else if (TOOLS[id]) { h = `Du hast jetzt: ${TOOLS[id].n}!`; p = o.text || WT[id]; } else if (WEAR[id]) { h = `${WEAR[id].n}!`; p = o.text || 'Zum Anziehen: im Spiegel oder in der Tasche unter Kleidung.'; } else { h = `${FURN[id].n}!`; p = o.text || 'Liegt bei deinen Möbeln in der Tasche.'; } return [o.titel || h, p, tags]; };
  const start = (id, o = {}) => {
    if (f || g.redet()) { q.push(() => start(id, o)); return; } const neu = o.neu ?? (g.neuId === id || !ITEMS[id]); if (g.neuId === id && ITEMS[id]) o.neuFund = 1; g.neuId = null; const [h, p, tags] = texte(id, o);
    item.clear(); const m = g.mesh(o.m || g.G(id), g.CM); m.geometry.computeBoundingBox(); bb.copy(m.geometry.boundingBox); bb.getCenter(v); m.position.copy(v).negate(); const s = bb.getSize(v), L = Math.max(s.x, s.y, s.z * .7); item.add(m); item.userData.s = (WEAR[id] ? .85 : L > 1 ? 1 : .8) / L; m.castShadow = false;
    f = { id, neu, t: 0, d: neu ? 5.4 : 2.6, a0: P.a, ry: ITEMS[id]?.k === 'fisch' ? .15 : -.35, fin: 0 }; g.stop(); g.setBusy(1); g.showTool(); document.body.classList.add('fang');
    for (const d of [...$('toast').children]) if (d.dataset.ic === id) d.remove();
    const F = $('fang'); F.className = neu ? 'neu' : ''; F.querySelector('b').textContent = ITEMS[id] && !o.titel ? 'Neu entdeckt!' : 'Neu!'; F.querySelector('h3').textContent = h; F.querySelector('p').textContent = p; F.querySelector(':scope>div>div').innerHTML = tags.map(t => `<i class="${/Neuer/.test(t) ? 'r' : ''}">${t}</i>`).join(''); setTimeout(() => { if (f) { F.hidden = false; } }, 330);
  };
  const ende = () => { if (!f || f.fin) return; f.fin = f.t; $('fang').hidden = true; snd.fx('zu'); };
  $('fang').addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (f && f.t > .75) ende(); });
  const COL = [0xff6f59, 0xffd23f, 0x4aa8d8, 0x57b894, 0xc9a0e8, 0xffffff];
  const tick = (dt, t) => {
    k += ((f && !f.fin ? 1 : 0) - k) * (1 - Math.exp(-dt * (f && !f.fin ? 9 : 7))); if (!f && k < .002) k = 0; if (!f) return; f.t += dt; const T = f.t;
    let d = -P.a; d = Math.atan2(Math.sin(d), Math.cos(d)); P.a += d * (1 - Math.exp(-dt * 13)); P.c.hi = T > .22 && !f.fin; P.c.froh = T > .3;
    if (T > .28 && !f.p) { f.p = 1; snd.fx(f.neu ? 'neu' : 'fang'); P.hop = 1; P.hopH = .45; for (let i = 0; i < (f.neu ? 6 : 3); i++) burst(P.x + (i - 2.5) * .25, P.y + 1.9, P.z + .1, COL[i], f.neu ? 9 : 5, 3.4); }
    if (f.neu && T > 1.6 && !f.p2) { f.p2 = 1; for (let i = 0; i < 6; i++) burst(P.x + (i - 2.5) * .5, P.y + 2.3, P.z - .2, COL[i], 7, 4); }
    const u = Math.max(0, T - .24), pop = f.fin ? Math.max(0, 1 - (T - f.fin) * 5) : Math.min(1, u * 9) * (1 + .38 * Math.exp(-u * 5) * Math.sin(u * 17));
    wrap.visible = T > .24; wrap.position.set(P.x, P.y, P.z); item.scale.setScalar(Math.max(.001, item.userData.s * pop)); item.position.set(0, 2.02 + Math.sin(T * 2.6) * .03 + (P.hop > 0 ? Math.sin(P.hop * 3.14) * (P.hopH || 0) : 0), .42); item.rotation.set(.12, f.ry + Math.sin(T * 1.9) * .32, Math.sin(T * 2.6) * .06);
    rays.position.set(0, 1.75, -.9); rays.rotation.z = T * .35; rays.scale.setScalar((f.neu ? 6.6 : 4.6) * Math.min(1, u * 4) * pop); rays.material.opacity = f.neu ? .85 : .55;
    stars.forEach((s, i) => { const a = i / 9 * 6.283 + T * .9, r = (f.neu ? 1 : .78) * Math.min(1, u * 3.5); s.visible = f.neu || i % 2 === 0; s.position.set(Math.cos(a) * r, 2 + Math.sin(a) * r * .72, .1); s.rotation.set(0, T * 4 + i, a); s.scale.setScalar(pop * (.75 + .35 * Math.sin(T * 6 + i * 2))); });
    if (!f.fin && T > f.d) ende(); if (f.fin && T > f.fin + .24) { f = null; wrap.visible = false; P.c.hi = P.c.froh = 0; document.body.classList.remove('fang'); g.setBusy(0); g.save(); setTimeout(flush, 60); }
  };
  const flush = () => { while (q.length && !f && !g.redet()) q.shift()(); };
  return { start, tick, ende, flush, spaeter: h => q.push(h), get an() { return !!f; }, get offen() { return !!f || q.length > 0; }, get k() { return k; }, get T() { return f?.t || 0; } };
}

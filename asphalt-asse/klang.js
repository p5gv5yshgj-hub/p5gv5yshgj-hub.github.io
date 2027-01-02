// Ton: Motoren nach Drehzahl, Reifen, Regen, Wind, Menü und Musik. Quellen und Lizenzen: ton/QUELLEN.txt
// Motoren: je Typ mehrere nahtlose Schleifen [Anteil der roten Linie, Beginn, Länge] aus echten Aufnahmen. Sie werden nach Drehzahl überblendet und gestimmt
const D = {"motoren":{"vier":[[0.14,0.12,1.74147],[0.4756,2.10147,1.37581],[0.5497,3.71728,1.3845],[0.718,5.34178,1.37609],[0.7613,6.95787,1.36813]],"boxer":[[0.14,0.12,1.61497],[0.4899,1.97497,1.36591],[0.5723,3.58087,1.364],[0.6715,5.18487,1.35228],[0.7876,6.77716,1.35531],[0.9228,8.37247,1.36391]],"turbo":[[0.14,0.12,1.59447],[0.7613,1.95447,1.36694],[0.8324,3.56141,1.36869]],"mini":[[0.14,0.12,1.72947],[0.6228,2.08947,1.3695],[0.6915,3.69897,1.36516],[0.7456,5.30412,1.35753],[0.8221,6.90166,1.35575],[0.9097,8.49741,1.36269]],"v6":[[0.14,0.12,1.75697],[0.6078,2.11697,1.35441],[0.657,3.71137,1.36041],[0.7401,5.31178,1.36653]],"v8":[[0.14,0.12,1.759],[0.4296,2.119,1.36641]],"m6":[[0.14,0.12,1.6335],[0.5392,1.9935,1.34997],[0.576,3.58347,1.36344]],"wrx":[[0.14,0.12,1.1735],[0.444,1.5335,1.48647],[0.5153,3.25997,1.40406]],"diesel":[[0.14,0.12,1.54897],[0.5124,1.90897,1.32584],[0.5637,3.47481,1.37159],[0.6796,5.08641,1.34438],[0.7945,6.67078,1.35641]],"strom":[[0.182,0.12,1.34131],[0.2865,1.70131,1.40334],[0.4861,3.34466,1.37372],[0.6617,4.95838,1.36725],[0.979,6.56562,1.36413]]},"effekte":{"klick":[0.0,0.1364],"tab":[0.2564,0.0909],"karte":[0.4674,0.5981],"legen":[1.1855,0.4175],"auf":[1.723,0.8354],"wucht":[2.6783,2.1881],"neu":[4.9865,0.5295],"level":[5.636,0.7127],"geld":[6.4687,1.125],"kasse":[7.7137,1.2532],"jubel":[9.0869,5.5],"start":[14.7069,4.15],"turbo":[18.9769,1.1],"ampel":[20.1969,0.3348],"hupe":[20.6518,0.4461],"quietsch":[21.33784,1.3155,1],"regen":[22.89334,4.04397,1],"wind":[27.17731,4.2055,1]}};
const TYP = (() => { const t = {}, s = (n, h, l) => l.split(' ').forEach(i => { t[i] = [n, h]; });
  s('strom', 1, 'volta id3 zoe i3 taycan plaid nevera'); s('diesel', 1, 'kombi limo kasten tiguan passat pritsche'); s('v8', 1, 'dakota camaro c63 c8 amggt titan'); s('v8', 1.12, 'wolfram71');
  s('m6', 1, 'autobahn rs6 conti urus chiron'); s('m6', 1.3, 'corsa furia r8 huracan roma mc720 f40 s918 cgt'); s('m6', 1.45, 'f1'); s('m6', 1.1, 'lumiere'); s('v6', 1.1, 'capri z370 nsx giulia strada'); s('v6', 1.3, 'm3e46');
  s('boxer', 1, 'gt86 vento cayman m3e30'); s('boxer', 1.08, 'p911'); s('boxer', 1.18, 'gt3'); s('boxer', .8, 'kaefer'); s('wrx', 1, 'wrx'); s('turbo', 1, 'supra m2 z4 b3 v60p a110 evo'); s('turbo', 1.1, 'touge m4csl');
  s('mini', 1, 'mini jcw gti7 golfr civicr megane i30n formentor s3 octars kolibri_rs a45 rallye a4'); s('mini', 1.12, 'rs3'); return t; })();
const LADER = new Set(['mini', 'turbo', 'wrx']), klemm = (x, a, b) => Math.max(a, Math.min(b, x));
let C = null, AUS, FX, MU, E = { m: .5, s: .8 }, puffer = {}, offen = false;
const daten = n => puffer[n] ??= fetch(`ton/${n}.m4a`).then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(b => new Promise((ja, nein) => C.decodeAudioData(b, ja, nein))).catch(() => { delete puffer[n]; return null; });
const setz = (p, v, z = .05) => p.setTargetAtTime(v, C.currentTime, z);
export const regler = () => ({ ...E });
export function einstellen(e) { E = { ...E, ...e }; if (C) { setz(FX.gain, E.s ** 1.5); setz(MU.gain, E.m ** 1.5 * .8); if (!E.m) spieler?.pause(); else if (offen && wunsch) anspielen(); } }
function wecken() { // Browser erlauben Ton erst nach dem ersten Tippen
  try { if (!C) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch { } C = new A(); AUS = C.createDynamicsCompressor(); AUS.threshold.value = -14; AUS.ratio.value = 5; AUS.connect(C.destination); FX = C.createGain(); MU = C.createGain(); FX.connect(AUS); MU.connect(AUS); einstellen({}); daten('effekte'); }
    if (C.state !== 'running') C.resume().catch(() => { }); if (!offen) { offen = true; if (wunsch) anspielen(); } } catch { }
}
for (const t of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(t, wecken, { capture: true, passive: true });
document.addEventListener('visibilitychange', () => { if (!C) return; if (document.hidden) { spieler?.pause(); C.suspend().catch(() => { }); } else { C.resume().catch(() => { }); if (wunsch && E.m) spieler?.play().catch(() => { }); } });
// ---- einzelne Geräusche
export function geraeusch(n, laut = 1, tempo = 1, wann = 0) {
  if (!C || !E.s || document.hidden) return; const t = D.effekte[n]; if (!t) return; const soll = C.currentTime + wann;
  daten('effekte').then(b => { if (!b || C.currentTime > soll + .5) return; const q = C.createBufferSource(), g = C.createGain(); q.buffer = b; q.playbackRate.value = tempo; g.gain.value = laut; q.connect(g); g.connect(FX); q.start(Math.max(C.currentTime, soll), t[0], t[1]); });
}
const dauer = (b, t, ziel) => { const q = C.createBufferSource(), g = C.createGain(); q.buffer = b; q.loop = true; q.loopStart = t[0]; q.loopEnd = t[0] + t[1]; g.gain.value = 0; q.connect(g); g.connect(ziel); q.start(0, t[0] + Math.random() * t[1] * .5); return { q, g }; };
// ---- Musik: läuft als Datei, damit sie wenig Speicher braucht
const LISTE = { menue: ['menue1', 'menue2', 'menue3'], rennen: ['fahrt1', 'fahrt2', 'fahrt3', 'fahrt4'], finale: ['finale'] }, stand = {}; let spieler = null, wunsch = '', laeuft = '', folge = {}, leise = 1;
const naechstes = w => { const f = folge[w] ??= { l: [...LISTE[w]].sort(() => Math.random() - .5), i: -1 }; f.i = (f.i + 1) % f.l.length; return f.l[f.i]; };
function anspielen(neu) {
  if (!C || !E.m || !wunsch || document.hidden) return; if (!neu && laeuft === wunsch && spieler) { spieler.play().catch(() => { }); return; }
  const w = laeuft = wunsch, alt = spieler, ag = alt?.g; if (alt) { stand[alt.w] = alt.ended ? null : { n: alt.n, t: alt.currentTime }; setz(ag.gain, 0, .25); setTimeout(() => { alt.pause(); URL.revokeObjectURL(alt.src); alt.q.disconnect(); }, 900); }
  const s = !neu && stand[w], n = s ? s.n : naechstes(w), a = spieler = new Audio(); a.w = w; a.n = n; a.q = C.createMediaElementSource(a); a.g = C.createGain(); a.g.gain.value = 0; a.q.connect(a.g); a.g.connect(MU); a.onended = () => { if (spieler === a) anspielen(true); };
  fetch(`ton/m_${n}.m4a`).then(r => { if (!r.ok) throw 0; return r.blob(); }).then(b => { if (spieler !== a) return; a.src = URL.createObjectURL(new Blob([b], { type: 'audio/mp4' })); if (s) a.currentTime = s.t; setz(a.g.gain, leise, .5); if (!document.hidden) a.play().catch(() => { }); }).catch(() => { if (spieler === a) { spieler = null; laeuft = ''; } });
}
export function musik(w, l = 1) { leise = l; if (w === wunsch) { if (spieler) setz(spieler.g.gain, l, .3); return; } wunsch = w; if (offen) anspielen(); }
// ---- Rennen
export function rennton(L, strecke, nass) { // L: Autos, das erste ist deins
  if (!C || !E.s) return null; const R = C.createGain(); R.gain.value = 0; R.connect(FX); let tot = false; const M = [], W = {}; let alt = null, pfiff = 0;
  L.slice(0, 4).forEach((a, j) => { const [typ, h] = TYP[a.id] || ['vier', 1]; daten('e_' + typ).then(b => { if (!b || tot) return; const f = C.createBiquadFilter(), g = C.createGain(), p = C.createStereoPanner ? C.createStereoPanner() : C.createGain(); f.type = 'lowpass'; f.frequency.value = 900; g.gain.value = 0; f.connect(g); g.connect(p); p.connect(R); M[j] = { a, typ, h, f, g, p, S: D.motoren[typ].map(t => ({ r: t[0], ...dauer(b, [t[1], t[2]], f) })) }; }); });
  daten('effekte').then(b => { if (!b || tot) return; for (const n of ['quietsch', 'regen', 'wind']) { const f = C.createBiquadFilter(); f.type = n === 'quietsch' ? 'bandpass' : 'lowpass'; f.frequency.value = n === 'quietsch' ? 1500 : 5000; f.Q.value = .5; f.connect(R); W[n] = { f, ...dauer(b, D.effekte[n], f) }; } });
  // Abrollgeräusch: gefiltertes Rauschen, auf losem Boden heller und lauter
  const rb = C.createBuffer(1, C.sampleRate * 2, C.sampleRate), x = rb.getChannelData(0); let br = 0; for (let i = 0; i < x.length; i++) { br = br * .97 + (Math.random() * 2 - 1) * .03; x[i] = br * 6; } const lose = !!strecke.sch?.length, rf = C.createBiquadFilter(); rf.type = 'lowpass'; rf.frequency.value = lose ? 2600 : 700; rf.connect(R); const roll = dauer(rb, [0, 2], rf);
  setz(R.gain, 1, .2);
  return { // j: Auto, o: { u: Drehzahlanteil, last 0–1, d: Abstand in Metern (gegnerisch), seite }
    motor(j, o) { const m = M[j]; if (!m) return; const u = klemm(o.u, .05, 1.05) * m.h, lu = Math.log(Math.max(.08, u)); let i = 0; const S = m.S; while (i < S.length - 1 && lu > Math.log(S[i + 1].r)) i++; const n = Math.min(S.length - 1, i + 1), k = n === i ? 0 : klemm((lu - Math.log(S[i].r)) / Math.log(S[n].r / S[i].r), 0, 1);
      S.forEach((s, q) => { setz(s.g.gain, q === i ? Math.cos(k * Math.PI / 2) : q === n ? Math.sin(k * Math.PI / 2) : 0, .03); setz(s.q.playbackRate, klemm(u / s.r * (o.doppler || 1), .25, 4), .025); });
      setz(m.f.frequency, (500 + 2600 * u + 6500 * o.last * u) * (o.d ? klemm(1 - o.d / 90, .25, .8) : 1), .05); const nah = o.d === undefined ? 1 : .6 / (1 + (o.d / 9) ** 2); setz(m.g.gain, (m.typ === 'strom' ? .34 : .5) * nah * (.32 + .3 * u + .38 * o.last), .045); if (m.p.pan) setz(m.p.pan, klemm(o.seite || 0, -.7, .7), .1);
      if (!j && o.schalt && LADER.has(m.typ) && m.a.ps > 180 && C.currentTime > pfiff) { pfiff = C.currentTime + 1.2; geraeusch('turbo', .28, .95 + Math.random() * .15); } },
    umfeld(kmh, rutsch) { const v = klemm(kmh / 250, 0, 1); setz(roll.g.gain, kmh < 2 ? 0 : (lose ? .34 : .07) * Math.sqrt(v), .1); if (W.wind) { setz(W.wind.g.gain, v ** 1.6 * .2, .15); setz(W.wind.q.playbackRate, .8 + v * .5, .15); setz(W.regen.g.gain, nass && !strecke.schnee ? .18 + .2 * nass : 0, .3); const q = lose || strecke.schnee ? 0 : klemm((rutsch - .3) * 1.5, 0, 1) * (1 - nass * .75); setz(W.quietsch.g.gain, q * .3, .06); setz(W.quietsch.q.playbackRate, .85 + .25 * klemm(rutsch, 0, 1), .08); } },
    aus(z = .35) { if (tot) return; tot = true; setz(R.gain, 0, z / 3); setTimeout(() => { for (const m of M) m?.S.forEach(s => s.q.stop()); for (const n in W) W[n].q.stop(); roll.q.stop(); R.disconnect(); }, z * 1000 + 200); }
  };
}
export const pruef = () => ({ C, wunsch, laeuft, spieler, AUS });

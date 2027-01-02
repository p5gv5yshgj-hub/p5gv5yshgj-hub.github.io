// ---- Hallenstimmung: echte Klänge aus bilder/ton/. Fehlt eine Datei oder ist der Ton aus, läuft alles ohne weiter ----
const SCHL = { kneipe: 28.3, saal: 28.3, arena: 28.05, sing: 21.3, m_rock: 12, m_blas: 12.69, m_techno: 15, m_hiphop: 16, m_synth: 13.73, m_folk: 14.32 }; // Länge der Schleifen in Sekunden
const tonUrl = n => bUrl(`ton/${n}.m4a`), HK = { b: {}, lauf: null, mus: null, art: 0, rt: 0 };
const acAn = () => { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state !== 'running') AC.resume(); return AC; } catch (e) { return null; } };
const tonLade = n => HK.b[n] = HK.b[n] || (async () => { try { const r = await fetch(tonUrl(n)); if (!r.ok) throw 0; const a = await r.arrayBuffer(); return await new Promise((ja, nein) => { const p = acAn().decodeAudioData(a, ja, nein); p?.catch?.(nein); }); } catch (e) { delete HK.b[n]; return null; } })();
async function ton(n, v = 1, o = {}) { // spielt einmal (oder in Schleife) und gibt {s, g} zurück
  const ac = acAn(), t0 = Date.now(); if (!ac) return null; const b = await tonLade(n); if (!b || (!o.loop && Date.now() - t0 > 1200)) return null;
  const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; if (o.loop) { s.loop = true; s.loopStart = .12; s.loopEnd = Math.min(b.duration, .12 + (SCHL[n] || 99)); } g.gain.setValueAtTime(o.rein ? .0001 : v, ac.currentTime); if (o.rein) g.gain.linearRampToValueAtTime(v, ac.currentTime + o.rein); s.connect(g).connect(ac.destination); s.start(ac.currentTime + (o.warte || 0), o.loop ? .12 : 0); return { s, g, v };
}
const rampe = (x, v, t) => { if (!x) return; const g = x.g.gain, n = AC.currentTime; g.cancelScheduledValues(n); g.setValueAtTime(g.value, n); g.linearRampToValueAtTime(Math.max(.0001, v), n + t); };
const tonAus = (x, t) => { if (!x) return; rampe(x, 0, t); try { x.s.stop(AC.currentTime + t + .05); } catch (e) { } };
// 0 Kneipe, 1 Vereinsheim und Saal, 2 Halle der Tour, 3 die ganz großen Abende
const hallenArt = N => { const T = N.T, st = T ? T.st : G.stufe; return N.art === 'pl' || T?.wm || T?.major || T?.id === 'em' ? 3 : st >= 6 ? 2 : st >= 3 ? 1 : 0; };
const HV = [.3, .34, .42, .5]; // Grundlautstärke
async function halleAn(N) {
  halleAus(.1); HK.art = hallenArt(N); HK.grund = HV[HK.art] * (N.runde === 'Finale' ? 1.2 : 1); HK.nr = (HK.nr || 0) + 1; const nr = HK.nr; if (!EIN.jubel) return;
  const J = ['jubelk', 'jubels', 'jubela', 'jubela'][HK.art]; [J, 'applaus', HK.art > 1 ? 'oha' : 'ohk', ...(EIN.ruf ? HK.art ? ['c180', 'cleg'] : ['c180k'] : [])].forEach(tonLade);
  const x = await ton(['kneipe', 'saal', 'arena', 'arena'][HK.art], HK.grund, { loop: true, rein: 1.5 }); if (nr !== HK.nr || !M) { tonAus(x, .1); return; } HK.lauf = x; if (HK.art === 3) { const y = await ton('sing', .0001, { loop: true }); if (nr !== HK.nr || !M) { tonAus(y, .1); return; } HK.sing = y; rampe(y, HK.grund * .55, 3); }
}
function halleAus(t = 1.2) { HK.nr = (HK.nr || 0) + 1; tonAus(HK.lauf, t); tonAus(HK.sing, t); HK.lauf = HK.sing = null; $('#spiel')?.classList.remove('still', 'tobt'); }
function halleStill(an, tief) { // vor Matchdarts wird es ruhig und dunkel
  $('#spiel').classList.toggle('still', !!an); rampe(HK.lauf, HK.grund * (an ? tief ? .07 : .22 : 1), an ? .5 : 1.4); rampe(HK.sing, HK.grund * (an ? 0 : .55), an ? .4 : 2.5);
}
function halleTobt(w) { // w von 0 bis 1
  const e = $('#spiel'); if (w > .5) { e.classList.remove('still', 'tobt'); void e.offsetWidth; e.classList.add('tobt'); } if (!EIN.jubel) return;
  ton(['jubelk', 'jubels', 'jubela', 'jubela'][HK.art], Math.min(1, [.55, .65, .8, .95][HK.art] * w)); rampe(HK.lauf, HK.grund * (1 + w), .2); setTimeout(() => M && rampe(HK.lauf, HK.grund, 3), 1800);
}
const raunen = (v = 1) => { if (!EIN.jubel || Date.now() - HK.rt < 1300) return; HK.rt = Date.now(); ton(HK.art > 1 ? 'oha' : 'ohk', .45 * v); };
const tobtNach = w => { if (EIN.ruf && HK.art) setTimeout(() => M && halleTobt(w), 650); else halleTobt(w); }; // erst der Caller, dann der Jubel
const klatschen = v => { if (EIN.jubel) ton(HK.art ? 'applaus' : 'jubelk', .5 * v); };
const caller = (k, w = 0) => { if (EIN.ruf && (HK.art || k === 180)) ton('c' + (k === 180 && !HK.art ? '180k' : k), !HK.art ? .6 : k === 180 ? 1 : .85, { warte: w }); };
// ---- Einlauf ----
const MUSIK = [['rock', 'Stampfer', 'Rockgitarre und Klatschen'], ['blas', 'Blaskapelle', 'Tuba, Trompeten, Festzelt'], ['techno', 'Großraum', 'Techno mit Bassgewitter'], ['hiphop', 'Dicke Hose', 'Hip-Hop mit Bläsern'], ['synth', 'Neonlicht', 'Achtziger-Synthesizer'], ['folk', 'Letzte Runde', 'Folk-Punk mit Geige']];
const SFARB = ['#c8322b', '#1d5fb8', '#15181a', '#f1ede2', '#e3a822', '#1b7d4f', '#7a3aa8', '#e5671f', '#e0588f', '#3aa9b8'], SMUST = [['uni', 'Schlicht'], ['str', 'Streifen'], ['halb', 'Halb und halb'], ['brust', 'Brustring'], ['blitz', 'Blitze'], ['karo', 'Karos']];
const einl = () => G.einl = { m: 'rock', f: 0, z: 4, p: 'brust', ...G.einl };
const hell = f => { const n = parseInt(f.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11 > 150; };
function trikot(name, e = einl(), gross) { // Rückansicht mit Name
  const f = SFARB[e.f], z = SFARB[e.z], id = gross ? 'tg' : 'tk', F = 'M78 22C92 33 128 33 142 22L170 31 212 76 184 103 170 90V214H50V90L36 103 8 76 50 31Z';
  const P = { uni: '', str: [60, 84, 108, 132, 156].map(x => `<rect x="${x - 4}" width="8" height="220" fill="${z}"/>`).join(''), halb: `<rect x="110" width="110" height="220" fill="${z}"/>`, brust: `<rect y="118" width="220" height="30" fill="${z}"/><path d="M0 62 46 104 30 116 0 84ZM220 62 174 104 190 116 220 84Z" fill="${z}"/>`, blitz: `<path d="M0 150 46 122 62 142 92 112 110 138 140 108 158 134 220 100V128L154 162 136 138 108 168 90 142 60 172 44 150 0 178Z" fill="${z}"/><path d="M0 190 46 164 62 184 92 154 110 180 140 150 158 176 220 142V150L156 186 138 160 109 190 91 164 61 194 45 174 0 199Z" fill="${z}"/>`, karo: Array.from({ length: 50 }, (_, i) => (i + (i / 7 | 0)) % 2 ? '' : `<rect x="${40 + i % 7 * 20}" y="${140 + (i / 7 | 0) * 20}" width="20" height="20" fill="${z}"/>`).join('') }[e.p];
  const n = esc(name), gr = Math.min(30, 210 / Math.max(5, name.length)), tf = e.p === 'halb' ? '#fff' : hell(f) ? '#15181a' : '#fff';
  const hz = ['#3a2a1c', '#3a2a1c', '#57402a', '#8b8378', '#b9b4ac'][G.alter < 30 ? 0 : G.alter < 42 ? 1 : G.alter < 52 ? 2 : G.alter < 64 ? 3 : 4], H = '#d9a27c', R = '#8d5a3d', koerper = gross ? `<g stroke="#1a0d08" stroke-width="2" stroke-linejoin="round"><path d="M10 80 36 101C34 124 32 138 36 156L20 166C8 138 4 108 10 80ZM210 80 184 101C186 124 188 138 184 156L200 166C212 138 216 108 210 80Z" fill="${H}"/><path d="M92 -6V26Q110 36 128 26V-6Z" fill="${R}"/><path d="M74 -38Q66 -40 68 -28 70 -16 78 -18ZM146 -38Q154 -40 152 -28 150 -16 142 -18Z" fill="${H}"/><path d="M76 -40C72 -88 148 -88 144 -40 144 -14 134 4 124 6Q110 1 96 6C86 4 76 -14 76 -40Z" fill="${hz}"/></g><path d="M84 -50C86 -72 104 -78 118 -75M92 -4Q110 -9 128 -4" fill="none" stroke="#fff3" stroke-width="3" stroke-linecap="round"/>` : '';
  return `<svg class="trikot" viewBox="${gross ? '-4 -84 228 284' : '0 0 220 220'}" role="img" aria-label="Dein Shirt von hinten"><defs><clipPath id="${id}"><path d="${F}"/></clipPath><linearGradient id="${id}l"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".3" stop-color="#fff" stop-opacity=".1"/><stop offset=".65" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient></defs>${koerper}<g clip-path="url(#${id})"><rect width="220" height="220" fill="${f}"/>${P}<rect width="220" height="220" fill="url(#${id}l)"/></g><path d="${F}" fill="none" stroke="#0008" stroke-width="2"/><path d="M78 22C92 33 128 33 142 22 130 16 90 16 78 22Z" fill="${z}" stroke="#0008" stroke-width="2"/><path d="M50 90 54 48M170 90 166 48" stroke="#0005" stroke-width="2" fill="none"/><text x="110" y="${72 + gr * .35}" text-anchor="middle" font-family="Barlow Condensed" font-weight="700" font-size="${gr.toFixed(1)}" fill="${tf}" stroke="${tf === '#fff' ? '#0009' : '#fff9'}" stroke-width="3" paint-order="stroke">${n}</text></svg>`;
}
function einlaufBlatt(ruhig) {
  const e = einl(), F = k => `<div class="farben">${SFARB.map((c, i) => `<button class="chip ${e[k] === i ? 'an' : ''}" style="background:${c}" data-a="ein${k}" data-v="${i}" aria-label="Farbe ${i + 1}"></button>`).join('')}</div>`;
  blatt(`<div class="mitB">${trikot(G.sn || G.name, e)}<div><h2>Dein Einlauf</h2><small>Bei Finals, großen Turnieren, in der Premier League und bei der WM.</small></div></div><div><h3 class="kz">Shirt</h3>${F('f')}${F('z')}<div class="must">${SMUST.map(([k, n]) => `<button class="chip ${e.p === k ? 'an' : ''}" data-a="einp" data-v="${k}">${n}</button>`).join('')}</div></div><div><h3 class="kz">Musik</h3><div class="zwei">${MUSIK.map(([k, n, d]) => `<button class="chip mus ${e.m === k ? 'an' : ''}" data-a="einm" data-v="${k}"><b>${n}</b><small>${d}</small></button>`).join('')}</div></div><button data-a="einlZu">Fertig</button>`);
  if (ruhig) $('#blatt>div').style.animation = 'none';
}
const musikAus = (t = 1.2) => { HK.mnr = (HK.mnr || 0) + 1; tonAus(HK.mus, t); HK.mus = null; };
async function musikAn(v = .8) { musikAus(.15); const nr = HK.mnr; if (!EIN.musik) return; const x = await ton('m_' + einl().m, v, { loop: true }); if (nr !== HK.mnr) { tonAus(x, .05); return; } HK.mus = x; }
const mitEinlauf = N => N.art === 'pl' || N.art !== 'liga' && !!N.T && !N.T.quali && (N.T.wm || N.T.major || N.T.id === 'em' || N.runde === 'Finale' || N.runde === 'Halbfinale' && N.T.st >= 5);
function gang(N) { // Einlauf ohne Film: Scheinwerfer, dein Rücken, dein Name
  const g = N.g, wo = N.art === 'pl' ? 'Premier League' : N.T.n, t = Object.values(G.stat.titel).reduce((a, b) => a + b, 0);
  buehne(`<div class="gang"><div class="halle" style="background-image:url('${bUrl('ort' + ortNr(N))}')"></div><i class="strahl"></i><i class="strahl b"></i><i class="strahl c"></i>${trikot(G.sn || G.name, einl(), true)}<div class="vorn">${Array.from({ length: 9 }, (_, i) => `<g class="fan" style="animation-delay:${-(i * 7 % 10) / 10}s"><path d="M${i * 50 - 32} 90Q${i * 50 - 30} 44 ${i * 50} 42 ${i * 50 + 30} 44 ${i * 50 + 32} 90Z" fill="#06110d"/><circle cx="${i * 50}" cy="${26 + i * 5 % 7}" r="14" fill="#06110d"/>${i % 3 === 1 ? `<path d="M${i * 50 + 24} 56 ${i * 50 + 27} 12" stroke="#06110d" stroke-width="9" stroke-linecap="round"/>` : ''}</g>`).join('')}</div></div><div class="ansage"><p>${esc(wo)}, ${N.runde || ''}</p><h1>${esc(G.sn || G.name)}</h1><p>${G.sn ? esc(G.name) + ' aus ' : 'Aus '}${esc(G.ort)}, ${t ? `${t} Titel bisher` : spielstil(G.tal)}</p><p>Gegner: ${esc(g.n)} ${flagge(g)}</p><button class="haupt" data-a="aufBuehne">Auf die Bühne</button></div>`);
  $('#buehne .vorn').innerHTML = `<svg viewBox="0 0 400 80" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${$('#buehne .vorn').innerHTML}</svg>`; HK.art = hallenArt(N); musikAn(); if (EIN.jubel) ton(['jubelk', 'jubels', 'jubela', 'jubela'][HK.art], .5);
}
// ---- Neundarter ----
const neunKurs = v => M.o.start === 501 && !M.o.ein && M.ld[v] === 6 && M.rest[v] === 141;
function neunFeier(W, weiter) { // W: die drei Aufnahmen [[punkte, darts], …]
  const orte = []; const P = W.flatMap(x => x[1]).map((d, i) => { const [x, y] = spitze(d, orte); orte.push([x, y]); return `<g class="neunp" style="animation-delay:${i * 170}ms" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${20 + i % 3 * 7})">${PFEIL(0)}</g>`; }).join('');
  buehne(`<div class="neun"><svg viewBox="-232 -232 464 464" aria-hidden="true">${SCHEIBE}${GITTER}${P}</svg></div><div class="ansage"><p>${G.stat.neun ? `Dein ${G.stat.neun + 1}. Neundarter` : 'Das perfekte Leg'}</p><h1>Neun Darts</h1><div class="neunr">${W.map(x => `<div><b class="z">${x[0]}</b><small>${x[1].map(d => d.t).join(' ')}</small></div>`).join('')}</div><p>${['Fremde Leute umarmen sich. Besser kann man ein Leg nicht spielen.', 'Die ganze Kneipe steht auf den Tischen. Perfekter geht es nicht.'][HK.art ? 0 : 1]}</p><button class="haupt" data-a="neunZu">Weiterspielen</button></div>`); HK.weiter = weiter;
}
document.addEventListener('visibilitychange', () => { if (!AC) return; try { document.hidden ? AC.suspend() : AC.resume(); } catch (e) { } });

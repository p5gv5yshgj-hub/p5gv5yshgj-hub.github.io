import { AUTOS, AUTO, WERTE, STUFEN, ANTRIEB, REIFEN, STRECKE, WETTER } from './daten.js';
import { pfad, laenge, hoehe, werte, gesamt, passt, fahre, zeit, ART } from './rennen.js';
import { START, KAPITEL, INTRO, CUPS, PACKS, SIEGE_PRO_PACK, packStufe, gegner } from './karriere.js';
import { rennansicht } from './ansicht.js';
const VERSION = '1.3', KEY = 'asphalt-asse', $ = s => document.querySelector(s), app = $('#app'), lage = $('#lage');
const neu = () => ({ v: 1, geld: 600, autos: Object.fromEntries(START.map(i => [i, { s: 1, k: 0 }])), cups: {}, deck: [...START], intro: 0, lauf: null, packs: [], siege: 0 });
let S; try { S = JSON.parse(localStorage.getItem(KEY)) || neu(); } catch { S = neu(); }
S.packs ??= []; S.siege ??= 0;
const sichern = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } };
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const eur = n => n.toLocaleString('de-DE') + ' €', bild = id => `bilder/${id}.webp`, luft = (id, k) => `bilder/s_${id}${k ? '_k' : ''}.webp`;
const zt = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(2).replace('.', ',').padStart(5, '0')}`, dz = (d) => (d < 0 ? '−' : '+') + Math.abs(d).toFixed(2).replace('.', ',');
const I = { karriere: '<path d="M5 21V4m0 1h13l-3 4 3 4H5"/>', garage: '<path d="M3 20V9l9-5 9 5v11M7 20v-7h10v7M7 16.5h10"/>', packs: '<path d="M6 3h12v18H6zM6 7h12M10 12l2-2 2 2-2 3z"/>', zahn: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.2 2.2m8.4 8.4 2.2 2.2M5.6 18.4l2.2-2.2m8.4-8.4 2.2-2.2"/>', zur: '<path d="M15 5l-7 7 7 7"/>', kurve: '<path d="M5 21c0-9 14-6 14-15M15 9l4-4 2 4"/>', regen: '<path d="M7 15a4 4 0 010-8 5.5 5.5 0 0110.5 1.5A3.3 3.3 0 0117 15M9 18l-1 3m5-3-1 3m5-3-1 3"/>', berg: '<path d="M3 19l6-11 4 6 2-3 6 8z"/>', stein: '<path d="M3 17h18M6 13h.1M11 14h.1M16 12h.1M9 9h.1M14 8h.1M19 14h.1"/>', eng: '<path d="M8 3v18M16 3v18M12 5v2m0 4v2m0 4v2"/>', schnell: '<path d="M4 17a8 8 0 1116 0M12 17l4-6"/>' };
const ic = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const KURZ = { Beschleunigung: 'Beschl.' }, kz = n => KURZ[n] || n;
const drei = (a, st) => { const w = werte(a, st); return `<span class="drei">${WERTE.map(([k, n]) => `<span><b>${w[k]}</b>${kz(n)}</span>`).join('')}</span>`; };
const technik = a => a.ps ? `${a.ps} PS · ${a.sprint.toFixed(1).replace('.', ',')} s · ${a.vmax} km/h` : 'Eigenbau, Daten geheim';
const stufe = id => S.autos[id]?.s || 1;
// Besonderheiten, grün wenn sie zur Strecke passen, rot wenn nicht
const merk = (a, p) => { const z = (t, v) => `<i class="${v > 0 ? 'plus' : v < 0 ? 'minus' : ''}">${v > 0 ? '▲ ' : v < 0 ? '▼ ' : ''}${t}</i>`; return `<span class="merk">${z(a.antrieb + (a.antrieb === 'Allrad' ? '' : 'antrieb'), p?.antrieb)}${z(a.reifen === 'Semi-Slick' ? 'Semi-Slicks' : a.reifen + (a.reifen === 'Straße' ? 'nreifen' : 'reifen'), p?.reifen)}</span>`; };
const karte = (id, o = {}) => { const a = AUTO[id], b = S.autos[id], st = o.s || b?.s || 1; return `<button class="karte ${o.k || ''}" style="--sf:${STUFEN[a.stufe].f}" data-a="${o.a || 'auto:' + id}"><span class="bild" style="background-image:url(${bild(id)})"></span><span class="ges"><b>${gesamt(a, st)}</b></span>${o.nr ? `<span class="nr">${o.nr}</span>` : ''}<span class="na">${esc(a.name)}</span><span class="ma">${st > 1 ? 'Stufe ' + st : a.marke}<i>${STUFEN[a.stufe].n}</i></span><span class="te">${technik(a)}</span>${drei(a, st)}${merk(a)}</button>`; };
let tab = 'karriere', cup = null, wahl = null;
const cupOffen = i => i === 0 || S.cups[CUPS[i - 1].id];
const nav = () => `<nav class="nav">${[['karriere', 'Karriere'], ['garage', 'Garage'], ['packs', 'Packs']].map(([k, n]) => `<button class="${tab === k ? 'an' : ''}" data-a="tab:${k}">${ic(k)}${n}${k === 'packs' && S.packs.length ? `<i class="zahl">${S.packs.length}</i>` : ''}</button>`).join('')}</nav>`;
const kopf = (t, z, kl) => `<header class="kopf">${z ? `<button class="rund" data-a="${z}" aria-label="Zurück">${ic('zur')}</button>` : ''}<h1 class="${kl ? 'kl' : ''}">${t}</h1><span class="geld">${eur(S.geld)}</span>${z ? '' : `<button class="rund" data-a="opt" aria-label="Einstellungen">${ic('zahn')}</button>`}</header>`;
function toast(t) { document.querySelector('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 2200); }
const zu = () => { lage.innerHTML = ''; };
const blatt = h => { lage.innerHTML = `<div class="blatt" data-a="zu"><div data-a="nix">${h}</div></div>`; };

function karriere() {
  const dran = CUPS.findIndex(c => !S.cups[c.id]);
  app.innerHTML = kopf('Asphalt-Asse') + `<main class="roll"><div class="titelbild" style="background-image:url(${bild('wolfram71')})"><div><p class="t2">Kapitel 1 · Deutschland</p><h2>Der letzte Schlüssel</h2></div></div>
  ${CUPS.map((c, i) => { const ok = S.cups[c.id], auf = cupOffen(i); return `<button class="cup ${ok ? 'ok' : auf ? 'dran' : 'zu'}" ${auf ? `data-a="cup:${c.id}"` : 'disabled'}><span class="bi" style="background-image:url(${c.boss ? bild(c.boss) : luft(c.rennen[0][0], 1)})"></span><span><h3>${c.n}</h3><span class="t2">${c.boss ? 'Boss: ' : 'gegen '}${c.geg}</span></span><span class="st">${ok ? 'Stufe ' + Math.min(5, ok + 1) : auf ? 'Los' : 'Gesperrt'}</span></button>`; }).join('')}
  ${dran < 0 ? '<p style="padding:16px 0">Kapitel 1 ist geschafft. Jeder Cup wird nach einem Sieg schwerer, bis Stufe 5.</p>' : ''}
  <h2 style="margin:26px 0 6px">Die Reise danach</h2>${KAPITEL.slice(1).map((k, i) => `<div class="kap"><b>${i + 2}. ${k.n}</b><span>${k.t}</span></div>`).join('')}<p class="t2 kl" style="margin-top:10px">Diese Kapitel kommen mit den nächsten Versionen.</p></main>` + nav();
}
let sort = 'stufe';
function garage() {
  const l = AUTOS.filter(a => S.autos[a.id]).sort((x, y) => sort === 'stufe' ? gesamt(y, stufe(y.id)) - gesamt(x, stufe(x.id)) : werte(y, S.autos[y.id].s)[sort] - werte(x, S.autos[x.id].s)[sort]), f = AUTOS.filter(a => !S.autos[a.id]);
  app.innerHTML = kopf('Garage') + `<main class="roll"><div class="zeile zw" style="margin-bottom:14px"><span class="t2">${l.length} von ${AUTOS.length} Autos</span><label class="zeile t2">Sortieren <select id="sort" style="font:600 16px BC;background:var(--f2);color:var(--tx);border:0;border-radius:8px;padding:9px 10px"><option value="stufe">Gesamtwert</option>${WERTE.map(w => `<option value="${w[0]}" ${sort === w[0] ? 'selected' : ''}>${w[1]}</option>`).join('')}</select></label></div><div class="gitter">${l.map(a => karte(a.id)).join('')}</div>
  ${f.length ? `<h2 style="margin:26px 0 6px">Fehlen dir noch</h2>${f.map(a => `<div class="kap"><b>${a.name}</b><span style="color:${STUFEN[a.stufe].f}">${a.id === 'wolfram71' ? 'Finale der Karriere' : a.id === 'dakota' ? 'Boss oder Pack' : STUFEN[a.stufe].n}</span></div>`).join('')}` : ''}</main>` + nav();
  $('#sort').onchange = e => { sort = e.target.value; garage(); };
}
const brauch = s => s, kosten = (a, s) => 100 * s * (a.stufe + 1);
function auto(id) {
  const a = AUTO[id], b = S.autos[id], s = b?.s || 1, w = werte(a, s);
  blatt(`<div class="bild" style="aspect-ratio:16/10;margin:-16px -16px 12px;background:center/cover url(${bild(id)});border-radius:18px 18px 0 0"></div><div class="zeile zw"><h2>${esc(a.name)}</h2><b style="font:800 18px BC;color:${STUFEN[a.stufe].f}">${STUFEN[a.stufe].n}</b></div><p class="t2" style="margin:2px 0 10px">Gesamt <b style="color:var(--tx)">${gesamt(a, s)}</b> · ${a.marke}, ${a.bj}${b ? ` · Stufe ${s}` : ''}</p>
  ${a.ps ? `<div class="tech"><div><b>${a.ps}</b>PS</div><div><b>${a.sprint.toFixed(1).replace('.', ',')} s</b>0–100 km/h</div><div><b>${a.vmax}</b>km/h Spitze</div></div>` : '<p style="margin-bottom:10px">Von Theo selbst gebaut. Die echten Daten kannte nur er.</p>'}${WERTE.map(([k, n, t]) => `<div class="wert" style="--sf:${STUFEN[a.stufe].f}"><span>${n}<small>${t}</small></span><u><i style="width:${(w[k] - 50) * 2}%"></i></u><b>${w[k]}</b></div>`).join('')}<div class="bes"><p>${ANTRIEB[a.antrieb]}</p><p>${REIFEN[a.reifen]}</p>${a.sp ? `<p><b>${a.sp[0]}:</b> ${a.sp[1]}.</p>` : ''}</div>
  ${b && !S.lauf ? (s < 5 ? `<p class="t2" style="margin:14px 0 10px">Aufwerten: +1 auf alle Werte. Dafür brauchst du ${brauch(s)} doppelte ${brauch(s) > 1 ? 'Karten' : 'Karte'}, du hast ${b.k}.</p><button class="kn" data-a="auf:${id}" ${b.k < brauch(s) || S.geld < kosten(a, s) ? 'disabled' : ''}>Aufwerten für ${eur(kosten(a, s))}</button>` : '<p class="t2" style="margin-top:14px">Höchste Stufe erreicht.</p>') : ''}<button class="kn zw" style="margin-top:10px;text-align:center" data-a="zu">Schließen</button>`);
}
const punkte = () => `<div class="punkte" role="img" aria-label="${S.siege} von ${SIEGE_PRO_PACK} Siegen">${Array.from({ length: SIEGE_PRO_PACK }, (_, i) => `<i class="${i < S.siege ? 'an' : ''}"></i>`).join('')}</div>`;
function packs() {
  const l = packStufe(S.cups);
  app.innerHTML = kopf('Packs') + `<main class="roll">${S.packs.length ? `<section class="pack sport" style="margin-bottom:22px"><div><h2>${PACKS[S.packs[0]].n}</h2><p class="t2">${S.packs.length > 1 ? `${S.packs.length} Packs warten auf dich` : 'Wartet auf dich'}</p></div><button class="kn" data-a="oeffnen">Öffnen</button></section>` : ''}
  <h2>Nächstes Pack</h2><p style="margin:4px 0 12px">Noch ${SIEGE_PRO_PACK - S.siege} ${SIEGE_PRO_PACK - S.siege > 1 ? 'Rennsiege' : 'Rennsieg'} bis zum ${PACKS[l].n}.</p>${punkte()}
  <p class="t2" style="margin:14px 0 24px">Packs gibt es nur fürs Gewinnen: eins alle ${SIEGE_PRO_PACK} Rennsiege und eins für jeden Cup, den du zum ersten Mal holst. Mit Geld wertest du deine Autos auf.</p><h2 style="margin-bottom:4px">Pack-Stufen</h2>
  ${PACKS.map((p, i) => `<div class="pst ${i === l ? 'an' : i > l ? 'zu' : ''}"><b>${p.n}</b><span>${i === l ? 'Deine Stufe' : i > l ? p.wo : 'Überholt'}</span><small>${p.chance.map((c, q) => c ? `${STUFEN[q].n} ${(c * 100).toLocaleString('de-DE')} %` : '').filter(Boolean).join(' · ')}</small></div>`).join('')}</main>` + nav();
}
function ziehe(k) {
  const p = PACKS[k], z = [];
  for (let i = 0; i < p.zahl; i++) { let r = Math.random(), st = 0; while (st < 3 && r >= p.chance[st]) r -= p.chance[st++]; const l = AUTOS.filter(a => a.stufe === st && a.id !== 'wolfram71' && !z.includes(a.id)); z.push(l[Math.floor(Math.random() * l.length)].id); }
  return z.sort((a, b) => AUTO[a].stufe - AUTO[b].stufe);
}
function gib(id) { const b = S.autos[id]; if (!b) { S.autos[id] = { s: 1, k: 0 }; return 'neu'; } let rest = 0; for (let s = b.s; s < 5; s++) rest += brauch(s); if (b.k < rest) { b.k++; return `Doppelt: ${b.k} von ${brauch(b.s)} zum Aufwerten`; } const g = 60 * (AUTO[id].stufe + 1); S.geld += g; return `Voll ausgebaut: ${eur(g)}`; }
function oeffne(ids, danach) {
  const erg = ids.map(gib); sichern(); let i = 0; const d = document.createElement('div'); d.className = 'offen'; app.append(d);
  const z = () => { d.innerHTML = `<p class="t2" style="text-align:center">Karte ${i + 1} von ${ids.length}</p><div class="mi"><div style="width:100%;display:grid;justify-items:center;gap:16px">${karte(ids[i], { k: erg[i] === 'neu' ? 'neu' : '', a: 'nix' })}<p style="font:800 20px BC">${erg[i] === 'neu' ? 'Neu in deiner Garage' : erg[i]}</p></div></div><button class="kn">${i < ids.length - 1 ? 'Nächste Karte' : 'Fertig'}</button>`; d.querySelector('.kn').onclick = () => { if (++i < ids.length) z(); else { d.remove(); danach(); } }; };
  z();
}
function story(zeilen, hg, danach) {
  let i = 0; const d = document.createElement('button'); d.className = 'story' + (hg.includes('/s_') ? '' : ' wagen'); d.style.backgroundImage = `url(${hg})`; app.append(d);
  const z = () => { d.innerHTML = `<div class="tx">${zeilen[i][0] ? `<h2>${zeilen[i][0]}</h2>` : ''}<p>${zeilen[i][1]}</p><span class="w">Tippen zum Weiterlesen</span></div>`; };
  d.onclick = () => { if (++i < zeilen.length) z(); else { d.remove(); danach(); } }; z();
}
// ---- Cup
function hinweise(c) {
  const R = c.rennen.map(([s, w]) => [STRECKE[s], WETTER[w].nass]), n = f => R.filter(f).length, h = [];
  for (const [k, ic1, t] of [['schnell', 'schnell', 'mit langen Geraden'], ['kurve', 'kurve', 'mit schnellen Kurven'], ['eng', 'eng', 'mit engen Ecken'], ['berg', 'berg', 'am Steilhang'], ['stein', 'stein', 'auf Schotter']]) { const z = n(([s]) => s.typ === k); if (z) h.push(`<p>${ic(ic1)}<span>${z} ${z > 1 ? 'Strecken' : 'Strecke'} ${t}</span></p>`); }
  const g = n(([, w]) => w === 1), l = n(([, w]) => w === .5); if (g || l) h.push(`<p>${ic('regen')}<span>${[g && `${g}× Starkregen`, l && `${l}× Nieselregen`].filter(Boolean).join(', ')}</span></p>`); return h.join('');
}
function cupSeite() {
  const c = gegner(cup, S.cups[cup.id]), l = AUTOS.filter(a => S.autos[a.id]).sort((a, b) => gesamt(b, stufe(b.id)) - gesamt(a, stufe(a.id))); S.deck = S.deck.filter(i => S.autos[i]);
  const alt = app.querySelector('.roll')?.scrollTop || 0;
  app.innerHTML = kopf(c.n, 'tab:karriere', 1) + `<main class="roll"><p style="margin-bottom:12px">5 Rennen gegen <b>${c.geg}</b>. Wer 3 gewinnt, holt den Cup. ${S.cups[c.id] ? `Schwierigkeit Stufe ${c.stufe}. Sieg: ${eur(c.geld)}.` : `Sieg: ${eur(c.geld)} und ein ${PACKS[packStufe({ ...S.cups, [c.id]: 1 })].n}${c.boss ? ` plus sein ${AUTO[c.boss].name}` : ''}.`}</p>
  <div class="hin">${hinweise(c)}</div>${S.cups[c.id] ? `<h3>Sein Deck</h3><div class="geg">${c.deck.map(i => `<button data-a="gauto:${i}"><span class="bild" style="background-image:url(${bild(i)})"></span><em>${AUTO[i].name}<b>${gesamt(AUTO[i], c.lv)}</b></em></button>`).join('')}</div>` : ''}<div class="zeile zw" style="margin-bottom:10px"><h2>Dein Deck</h2><span class="t2">${S.deck.length} von 5</span></div><div class="slots" style="margin-bottom:16px">${[0, 1, 2, 3, 4].map(i => S.deck[i] ? `<button class="slot v" style="--sf:${STUFEN[AUTO[S.deck[i]].stufe].f};background-image:url(${bild(S.deck[i])})" data-a="deck:${S.deck[i]}" aria-label="${AUTO[S.deck[i]].name} entfernen"></button>` : '<span class="slot"></span>').join('')}</div>
  <div class="gitter">${l.map(a => { const i = S.deck.indexOf(a.id); return `<div>${karte(a.id, { a: 'deck:' + a.id, k: i >= 0 ? 'an' : '', nr: i >= 0 ? i + 1 : 0 })}<button class="kl t2" style="display:block;width:100%;padding:9px 0;text-align:center" data-a="auto:${a.id}">Details</button></div>`; }).join('')}</div></main><footer class="fuss"><button class="kn" data-a="start" ${S.deck.length < 5 ? 'disabled' : ''}>${S.deck.length < 5 ? `Noch ${5 - S.deck.length} wählen` : 'Zum ersten Rennen'}</button></footer>`;
  app.querySelector('.roll').scrollTop = alt;
}
export function plan(deck, lv, rennen, skill, zuf = Math.random) { // beste Aufteilung, je nach Können mit Fehlern
  const M = rennen.map(([s, w]) => { const t = deck.map(a => zeit(AUTO[a], lv(a), STRECKE[s], WETTER[w].nass)), b = Math.min(...t); return t.map(x => x / b); }); let bs = 1e9, bp;
  (function p(r, u, s) { if (s >= bs) return; if (r === 5) { bs = s; bp = [...u]; return; } for (let i = 0; i < 5; i++) if (!u.includes(i)) p(r + 1, [...u, i], s + M[r][i]); })(0, [], 0);
  const n = zuf() < skill ? 0 : zuf() < skill ? 1 : 2; for (let k = 0; k < n; k++) { const i = Math.floor(zuf() * 5), j = Math.floor(zuf() * 5);[bp[i], bp[j]] = [bp[j], bp[i]]; }
  return bp.map(i => deck[i]);
}
function wahlSeite() {
  const L = S.lauf, c = gegner(CUPS.find(x => x.id === L.cup), L.st || 0), r = L.erg.length, [sid, wid] = c.rennen[r], s = STRECKE[sid], w = WETTER[wid], P = pfad(s), hm = hoehe(s), meine = L.deck, weg = L.erg.map(e => e.ich), gw = L.erg.map(e => e.er);
  const alt = app.querySelector('.roll')?.scrollTop || 0, k = 26, A = P[0], B = P[6], an = Math.atan2(B.y - A.y, B.x - A.x) * 180 / Math.PI;
  app.innerHTML = `<header class="kopf"><button class="rund" data-a="abbruch" aria-label="Cup verlassen">${ic('zur')}</button><h1 class="kl">Rennen ${r + 1} von 5</h1><span class="stand" role="img" aria-label="${L.erg.filter(e => e.sieg).length} gewonnen, ${L.erg.filter(e => !e.sieg).length} verloren">${[0, 1, 2, 3, 4].map(i => `<i class="${L.erg[i] ? L.erg[i].sieg ? 's' : 'n' : ''}"></i>`).join('')}</span></header><main class="roll">
  <div class="strecke" style="background-image:url(${luft(sid)})">${w.nass ? `<div class="nassbild" style="opacity:${.45 + w.nass * .4}"></div>` : ''}<svg class="weg" viewBox="0 0 1000 1000"><path d="M${P.map(p => p.x.toFixed(0) + ' ' + p.y.toFixed(0)).join('L')}Z" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="5"/><g transform="translate(${A.x} ${A.y}) rotate(${an})"><path d="M-16 -${k}L34 0L-16 ${k}z" fill="#ff5a1f" stroke="#160700" stroke-width="5"/></g></svg><div class="ob"><h2>${s.n}</h2><span>${s.o} · ${w.n}</span></div></div>
  <div class="daten"><div><b>${(laenge(s) / 1000).toFixed(1).replace('.', ',')} km</b>pro Runde</div><div><b>${s.r}</b>Runden</div><div><b>${hm ? hm + ' m' : 'flach'}</b>${hm ? 'bergauf' : 'Profil'}</div><div><b>${s.sch.length ? 'Schotter' : 'Asphalt'}</b>${w.nass ? 'nass' : 'trocken'}</div></div>
  <button class="kl t2 hilf" data-a="hilfe">Welcher Wert zählt wo?</button><h3>Gegner: ${c.geg}</h3><div class="geg">${c.deck.map(i => `<button class="${gw.includes(i) ? 'weg' : ''}" data-a="gauto:${i}"><span class="bild" style="background-image:url(${bild(i)})"></span><em>${AUTO[i].name}<b>${gesamt(AUTO[i], c.lv)}</b></em></button>`).join('')}</div>
  <h3 style="margin-bottom:8px">Welches Auto setzt du?</h3><div class="hand">${meine.map(i => { const a = AUTO[i], u = weg.includes(i), p = passt(a, s, w.nass); return `<button class="hk ${u ? 'weg' : ''} ${wahl === i ? 'an' : ''}" style="--sf:${STUFEN[a.stufe].f}" ${u ? 'disabled' : `data-a="setz:${i}"`}><span class="bild" style="background-image:url(${bild(i)})"></span><span><span class="na">${a.name}<b>${gesamt(a, stufe(i))}</b></span><span class="te">${technik(a)}</span>${drei(a, stufe(i))}${merk(a, p)}${a.sp ? `<span class="sp">${a.sp[1]}</span>` : ''}</span></button>`; }).join('')}</div>
  ${r < 4 ? `<h3 style="margin:20px 0 8px">Danach kommen</h3>${c.rennen.slice(r + 1).map(([a, b]) => `<div class="kap"><b>${STRECKE[a].n}</b><span>${WETTER[b].n}</span></div>`).join('')}` : ''}</main><footer class="fuss"><button class="kn" data-a="renne" ${wahl ? '' : 'disabled'}>${wahl ? AUTO[wahl].name + ' setzen' : 'Wähle ein Auto'}</button></footer>`;
  app.querySelector('.roll').scrollTop = alt; app.querySelector('.roll').style.paddingTop = 0;
}
function renne() {
  const L = S.lauf, c = gegner(CUPS.find(x => x.id === L.cup), L.st || 0), r = L.erg.length, [sid, wid] = c.rennen[r], s = STRECKE[sid], n = WETTER[wid].nass, ich = wahl, er = L.plan[r];
  const A = fahre(AUTO[ich], S.autos[ich].s, s, n), B = fahre(AUTO[er], c.lv, s, n), sieg = A.ges <= B.ges;
  L.erg.push({ ich, er, a: A.ges, b: B.ges, sieg }); let np = 0; if (sieg) { S.geld += 40; if (++S.siege >= SIEGE_PRO_PACK) { S.siege = 0; S.packs.push(packStufe(S.cups)); np = 1; } } L.np = np; sichern(); wahl = null;
  rennansicht(app, { s, nass: n, A, B, ich: AUTO[ich], er: AUTO[er], geg: c.geg, luft: luft(sid) }, () => ergebnis(A, B));
}
function ergebnis(A, B) {
  const L = S.lauf, e = L.erg[L.erg.length - 1], c = gegner(CUPS.find(x => x.id === L.cup), L.st || 0), d = e.a - e.b, tl = Object.keys(ART).filter(k => A.zeit[k] + B.zeit[k] > 1).map(k => [ART[k], A.zeit[k] - B.zeit[k]]), mx = Math.max(...tl.map(x => Math.abs(x[1])), .1), si = L.erg.filter(x => x.sieg).length, ve = L.erg.length - si, fertig = si === 3 || ve === 3 || L.erg.length === 5;
  const g = tl.filter(x => x[1] * d > 0).sort((x, y) => Math.abs(y[1]) - Math.abs(x[1]))[0];
  app.innerHTML = `<main class="roll" style="padding-top:calc(var(--oben) + 24px)"><div class="erg"><h1 class="${e.sieg ? 'gewo' : 'verl'}">${e.sieg ? 'Gewonnen' : 'Verloren'}</h1><p style="font-size:18px">${Math.abs(d) < .005 ? 'Fotofinish. Bei Gleichstand geht der Punkt an dich' : `${Math.abs(d).toFixed(2).replace('.', ',')} Sekunden ${e.sieg ? 'Vorsprung' : 'Rückstand'}${g ? `, vor allem ${({ Geraden: 'auf den Geraden', 'Schnelle Kurven': 'in den schnellen Kurven', 'Enge Ecken': 'in den engen Ecken', Steigung: 'am Berg' })[g[0]]}` : ''}`}.</p></div>
  <div class="vs2">${[[e.ich, e.a, 'Du'], [e.er, e.b, c.geg]].map(([i, t, n]) => `<div class="hk" style="--sf:${STUFEN[AUTO[i].stufe].f};margin-bottom:8px"><span class="bild" style="background-image:url(${bild(i)})"></span><span class="zeile zw"><span><span class="na">${AUTO[i].name}</span><span class="t2">${n}</span></span><b style="font:800 22px BC;font-variant-numeric:tabular-nums">${zt(t)}</b></span></div>`).join('')}</div>
  <h2 style="margin:22px 0 4px">Wo die Zeit blieb</h2>${tl.map(([n, x]) => `<div class="ana"><span>${n}</span><span class="ba"><i style="${x <= 0 ? 'right' : 'left'}:50%;width:${Math.abs(x) / mx * 48}%;background:var(--${x <= 0 ? 'gut' : 'weg'})"></i></span><b class="${x <= 0 ? 'gewo' : 'verl'}">${dz(x)}</b></div>`).join('')}<p class="t2 kl" style="margin-top:8px">Sekunden gegenüber deinem Gegner. Grün heißt, du warst schneller.</p>
  <h2 style="margin-top:22px">Stand ${si} : ${ve}</h2>${e.sieg ? `<div class="zeile zw" style="margin-top:18px"><b>${L.np ? 'Neues Pack verdient' : `Noch ${SIEGE_PRO_PACK - S.siege} bis zum nächsten Pack`}</b>${L.np ? '' : punkte()}</div>` : ''}</main><footer class="fuss"><button class="kn" data-a="${fertig ? 'cupende' : 'weiter'}">${fertig ? 'Zum Cup-Ergebnis' : 'Nächstes Rennen'}</button></footer>`;
}
function cupEnde() {
  const L = S.lauf, c = gegner(CUPS.find(x => x.id === L.cup), L.st || 0), si = L.erg.filter(x => x.sieg).length, sieg = si >= 3, erst = sieg && !S.cups[c.id], gg = sieg ? c.geld : 100;
  S.geld += gg; if (sieg) S.cups[c.id] = (S.cups[c.id] || 0) + 1; S.lauf = null; let p = null; if (erst) { p = ziehe(packStufe(S.cups)); if (c.boss) p.push(c.boss); } sichern();
  const heim = () => { tab = 'karriere'; karriere(); };
  app.innerHTML = `<main class="roll" style="display:grid;align-content:center;gap:14px"><h1 class="${sieg ? 'gewo' : 'verl'}" style="font-size:52px">${sieg ? 'Cup gewonnen' : 'Cup verloren'}</h1><p style="font-size:19px">${si} zu ${L.erg.length - si} gegen ${c.geg}.</p><p class="geld" style="font-size:26px">+ ${eur(gg)}</p>${sieg ? (erst ? `<p>Dazu ein ${PACKS[packStufe(S.cups)].n}${c.boss ? ` und der ${AUTO[c.boss].name}` : ''}.</p>` : '') : '<p class="t2">Schau dir an, welche Autos auf welcher Strecke stark waren, und stell dein Deck um. Neue Karten bekommst du für Rennsiege.</p>'}</main><footer class="fuss"><button class="kn">${erst ? 'Pack öffnen' : 'Weiter'}</button></footer>`;
  $('.kn').onclick = () => { if (!erst) return heim(); const st = () => { heim(); story(c.nach, bild(c.boss || c.deck[0]), () => { }); }; oeffne(p, st); };
}
// Wirkung der Werte: ein Durchschnittsauto, je +10 auf einen Wert, gemessen auf den echten Strecken
function wirkung(s, nass) { const f = (t, b, h) => fahre({ id: '', w: { tempo: t, beschl: b, handling: h }, antrieb: 'Front', reifen: 'Straße' }, 1, s, nass).ges, z = f(75, 75, 75), d = [f(85, 75, 75), f(75, 85, 75), f(75, 75, 85)].map(x => Math.max(0, z - x)), m = d[0] + d[1] + d[2]; return d.map(x => x / m * 100); }
function werteHilfe() {
  const T = [['schnell', 'Lange Geraden'], ['eng', 'Enge Ecken'], ['kurve', 'Schnelle Kurven'], ['berg', 'Steilhang'], ['stein', 'Schotter']];
  blatt(`<h2>Welcher Wert zählt wo?</h2><p class="t2" style="margin:6px 0 12px">So stark beeinflusst jeder Wert die Rundenzeit bei trockenem Wetter.</p><div class="wirk"><span></span>${WERTE.map(w => `<span class="t2">${kz(w[1])}</span>`).join('')}${T.map(([k, n]) => { const l = Object.values(STRECKE).filter(s => s.typ === k).map(s => wirkung(s, 0)), q = [0, 1, 2].map(i => Math.round(l.reduce((a, x) => a + x[i], 0) / l.length)), m = Math.max(...q); return `<b>${n}</b>${q.map(x => `<span class="${x > m - 8 ? 'top' : ''}">${x} %</span>`).join('')}`; }).join('')}</div><div class="bes"><p><b>Tempo:</b> Höchstgeschwindigkeit. Zählt erst, wenn die Gerade lang genug ist.</p><p><b>Beschleunigung:</b> Schub am Start, aus jeder Ecke heraus und bergauf.</p><p><b>Handling:</b> Geschwindigkeit in der Kurve und wie spät du bremsen kannst.</p><p>Tempo wird aus der echten Höchstgeschwindigkeit berechnet, Beschleunigung aus der echten Zeit von 0 auf 100. Handling ist geschätzt.</p><p>Allrad und Geländereifen helfen auf Schotter. Bei Regen verlieren Heckantrieb und Semi-Slicks.</p></div><button class="kn" style="margin-top:16px" data-a="zu">Verstanden</button>`);
}
const tun = {
  hilfe: werteHilfe,
  nix() { }, zu, tab(k) { tab = k; cup = null; ({ karriere, garage, packs })[k](); }, auto, gauto: auto,
  cup(id) { cup = CUPS.find(c => c.id === id); const auf = () => { cupSeite(); app.querySelector('.roll').scrollTop = 0; }; if (!S.cups[id]) { auf(); story(cup.vor, luft(cup.rennen[0][0]), () => { }); } else auf(); },
  deck(id) { const i = S.deck.indexOf(id); if (i >= 0) S.deck.splice(i, 1); else if (S.deck.length < 5) S.deck.push(id); else return toast('Dein Deck ist voll. Nimm zuerst ein Auto raus.'); sichern(); cupSeite(); },
  start() { const g = gegner(cup, S.cups[cup.id]); S.lauf = { cup: cup.id, st: S.cups[cup.id] || 0, deck: [...S.deck], plan: plan(g.deck, () => g.lv, g.rennen, g.skill), erg: [] }; wahl = null; sichern(); wahlSeite(); app.querySelector('.roll').scrollTop = 0; },
  setz(id) { wahl = wahl === id ? null : id; wahlSeite(); }, renne, weiter() { wahlSeite(); app.querySelector('.roll').scrollTop = 0; }, cupende: cupEnde,
  abbruch() { blatt(`<h2>Cup abbrechen?</h2><p style="margin:8px 0 16px">Der Cup zählt dann als verloren und du startest neu bei Rennen 1.</p><button class="kn" data-a="raus">Cup abbrechen</button><button class="kn zw" style="margin-top:10px;text-align:center" data-a="zu">Weiterfahren</button>`); },
  raus() { zu(); S.lauf = null; sichern(); tun.tab('karriere'); },
  auf(id) { const b = S.autos[id], a = AUTO[id], k = kosten(a, b.s); if (b.k < brauch(b.s) || S.geld < k) return; b.k -= brauch(b.s); S.geld -= k; b.s++; sichern(); garage(); auto(id); toast(`${a.name} ist jetzt Stufe ${b.s}`); },
  oeffnen() { if (!S.packs.length) return; oeffne(ziehe(S.packs.shift()), packs); },
  opt() { blatt(`<h2>Einstellungen</h2><p class="t2" style="margin:6px 0 16px">Dein Spielstand liegt auf diesem Gerät. Zum Sichern kannst du ihn kopieren und zum Beispiel in den Notizen ablegen.</p><button class="kn zw" style="text-align:center;margin-bottom:10px" data-a="hilfe">Welcher Wert zählt wo?</button><button class="kn zw" style="text-align:center" data-a="exp">Spielstand kopieren</button><button class="kn zw" style="margin-top:10px;text-align:center" data-a="imp">Spielstand einfügen</button><button class="kn zw" style="margin-top:10px;text-align:center;color:var(--weg)" data-a="neu1">Neu anfangen</button><button class="kn" style="margin-top:10px" data-a="zu">Schließen</button><p class="t2 kl" style="text-align:center;margin-top:14px">Version ${VERSION}</p>`); },
  async exp() { try { await navigator.clipboard.writeText(btoa(unescape(encodeURIComponent(JSON.stringify(S))))); toast('Spielstand kopiert'); } catch { toast('Kopieren hat nicht geklappt'); } },
  imp() { blatt(`<h2>Spielstand einfügen</h2><p class="t2" style="margin:6px 0 12px">Dein jetziger Spielstand wird dabei ersetzt.</p><textarea id="in" aria-label="Kopierter Spielstand" style="width:100%;height:110px;font-size:16px;border-radius:10px;padding:10px;background:var(--bg);color:var(--tx);border:1px solid var(--li)"></textarea><button class="kn" style="margin-top:10px" data-a="imp2">Übernehmen</button><button class="kn zw" style="margin-top:10px;text-align:center" data-a="zu">Abbrechen</button>`); },
  imp2() { try { const n = JSON.parse(decodeURIComponent(escape(atob($('#in').value.trim())))); if (!n.autos || typeof n.geld !== 'number' || !Object.keys(n.autos).every(i => AUTO[i])) throw 0; S = n; sichern(); zu(); start(); toast('Spielstand übernommen'); } catch { toast('Das ist kein gültiger Spielstand'); } },
  neu1() { blatt(`<h2>Wirklich neu anfangen?</h2><p style="margin:8px 0 16px">Alle Autos, Cups und dein Geld werden gelöscht.</p><button class="kn" data-a="neu2">Alles löschen</button><button class="kn zw" style="margin-top:10px;text-align:center" data-a="zu">Abbrechen</button>`); },
  neu2() { S = neu(); sichern(); zu(); start(); } };
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (!b || b.disabled) return; const [f, a] = b.dataset.a.split(':'); tun[f]?.(a); });
function start() {
  if (S.lauf) { const L = S.lauf, si = L.erg.filter(x => x.sieg).length; if (si === 3 || L.erg.length - si === 3) cupEnde(); else wahlSeite(); return; }
  tun.tab('karriere'); if (!S.intro) story(INTRO, bild('wolfram71'), () => { S.intro = 1; sichern(); });
}
start(); if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js');

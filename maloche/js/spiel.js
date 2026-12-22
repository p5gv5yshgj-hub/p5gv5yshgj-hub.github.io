// Bedienung und Speichern von „Pottblut“
(function () {
  const R = REGELN, B = BILD, $ = s => document.querySelector(s), KEY = 'pottblut_v1';
  const el = (t, k, x) => { const e = document.createElement(t); if (k) e.className = k; if (x !== undefined) e.textContent = x; return e; };
  const lesen = k => { try { const d = JSON.parse(localStorage.getItem(k)); return d && d.v === 1 && d.ich && d.figs && Number.isFinite(d.jahr) ? d : null; } catch (e) { return null; } };
  let S = lesen(KEY) || lesen(KEY + '_bak'), tab = 'leben', erg = null, vorher = null, wahl = [], meld = '', bild = null, sicher = false;
  const sichern = () => { try { const a = localStorage.getItem(KEY); if (a) localStorage.setItem(KEY + '_bak', a); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const geldText = v => `${v < 0 ? '−' : ''}${Math.abs(Math.round(v)).toLocaleString('de-DE')} ${R.waehrung(S.jahr)}`;
  const ichBild = () => ({ knast: !!S.knast, id: 'ich', name: S.ich.name, mann: S.ich.mann, alter: R.alter(S), haar: S.ich.haar, stoff: '#b8301f' });
  const firmaBild = () => S.firma ? { art: S.firma.art, stufe: S.firma.stufe, name: S.firma.name, em: R.FIRMEN[S.firma.art][0] } : null;
  const unterBild = () => S.unter ? { bau: S.unter.bau, ges: S.unter.ges.map(g => SYS.GESCHAEFT[g.k][0]), rang: S.unter.rang } : null;
  const GERETTET = { bolzplatz: ['⚽', 'Der Bolzplatz'], linde: ['🌳', 'Die Linde'], hektor: ['🐎', 'Hektors Wiese'], stolperstein: ['✨', 'Der Stolperstein'], v_siedlung: ['🏘️', 'Die alte Siedlung'], v_kino: ['🎬', 'Dat Kino'], v_baum: ['🌰', 'Die alte Kastanie'], v_bad: ['🏊', 'Dat Freibad'], v_denkmal: ['🗿', 'Dat Denkmal mit der glänzenden Nase'], v_dackel: ['🐕', 'Der Bronze-Dackel'], v_bank: ['🪑', 'Die „Setz dich“-Bank'], v_garten: ['🥕', 'Die Schrebergärten'], v_kreisel: ['🎠', 'Der Kreisverkehr mit eurem Namen'], museum: ['🗼', 'Der Förderturm'] };
  const orte = () => Object.keys(GERETTET).filter(k => S.fam[k] !== undefined);
  const viertelBild = () => ({ haus: S.haus, immo: (S.immo || []).map(h => ({ t: h.t, z: Math.round(h.z / 10) * 10 })), orte: orte().map(k => GERETTET[k][0]) });
  const figBild = f => ({ hut: f.hut, id: f.rolle === 'kind' ? 'kind' : f.id, name: f.name, mann: f.mann, alter: Math.max(0, S.jahr - f.geb), haar: f.haar });
  const inhalt = $('#inhalt'), knopf = (t, k, f, klein) => { const b = el('button', 'w ' + (k || ''), t); if (klein) b.append(el('small', '', klein)); b.onclick = f; return b; };
  const chips = l => { const d = el('div', 'chips'); l.forEach(x => d.append(el('span', x.gut === null ? 'n' : x.gut ? 'gut' : 'mies', x.t))); return d; };

  function buehne(b, jahr) { const d = el('div', 'bild'), c = el('canvas'); c.setAttribute('aria-hidden', 'true'); d.append(c); if (jahr) d.append(el('div', 'jahr', String(S.jahr))); if (bild) { const v = bild; requestAnimationFrame(() => v.c.isConnected && B.malen(v.c, v.b, 1)); } bild = { c, b }; return d; }
  const laut = !matchMedia('(prefers-reduced-motion: reduce)').matches; let zuletzt = 0;
  (function takt(t) { requestAnimationFrame(takt); if (!bild || document.hidden || t - zuletzt < 60 || !bild.c.isConnected || (!laut && bild.fertig)) return; zuletzt = t || 0; B.malen(bild.c, bild.b, laut ? (t || 0) / 1000 : 1); bild.fertig = 1; })(0);

  function kopfzeile() {
    const da = S && S.phase !== 'tod'; $('#kopf').hidden = $('#tabs').hidden = !da; if (!da) return;
    B.kopf($('#ichbild'), ichBild()); $('#wer b').textContent = `${S.ich.name} ${S.ich.nach}`; const a = R.alter(S);
    $('#wer span').textContent = `${a} ${a === 1 ? 'Jahr' : 'Jahre'} · ${S.knast ? `Im Knast, noch ${Math.max(1, S.knast.bis - S.jahr)} ${S.knast.bis - S.jahr < 2 ? 'Jahr' : 'Jahre'}` : S.job ? R.titel(S) : S.f.rente !== undefined ? 'Rente' : a < 6 ? 'Klein, aber laut' : a < 14 || (a < 19 && S.f.gymnasium !== undefined) ? 'Schulkind' : 'Ohne Arbeit'}`;
    const g = $('#geld'); g.textContent = geldText(S.geld); g.className = S.geld < 0 ? 'minus' : '';
    for (const [i, v] of [['#ge', S.ich.gesund], ['#gl', S.ich.gluck]]) { $(i).style.setProperty('--w', v + '%'); $(i).style.setProperty('--f', v > 55 ? '#58c08a' : v > 28 ? '#ffc629' : '#ff6b52'); }
    document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('an', b.dataset.t === tab));
  }
  function zeigen(oben = true) { inhalt.textContent = ''; bild = null; kopfzeile(); if (!S) startbild(); else if (S.phase === 'tod' && !erg) tod(); else ({ leben, leute, arbeit, haus, viertel, chronik })[tab](); if (oben) inhalt.scrollTop = 0; }

  // ---- Start ----
  function startbild() {
    let mann = Math.random() < .5; const d = el('div'); d.id = 'start';
    d.append(buehne({ ort: 'siedlung', jahr: 1890, haus: 0, leute: [{ id: 'omma', name: 'a', mann: false, alter: 58, haar: 1 }, { id: 'vater', name: 'b', mann: true, alter: 30, haar: 0 }, { id: 'mutter', name: 'c', mann: false, alter: 26, haar: 2 }, { id: 'kind', name: 'd', mann: true, alter: 7, haar: 2, stimmung: 'froh' }] }), el('h1', '', 'Pottblut'), el('p', '', 'Bochum, 1890. Eine Familie, viele Generationen. Und du entscheidest.'));
    const f = el('form'), z = el('div', 'zwei'), jm = [el('button', 'w', 'Junge'), el('button', 'w', 'Mädken')]; jm.forEach((b, i) => { b.type = 'button'; b.onclick = () => { mann = !i; vor.value = R.name(mann, 1890); an(); }; z.append(b); }); const an = () => jm.forEach((b, i) => b.classList.toggle('an', mann === !i));
    const feld = (t, v) => { const l = el('label', '', t), i = el('input'); i.value = v; i.maxLength = 16; i.autocomplete = 'off'; i.id = t; l.append(i); f.append(l); return i; }; f.append(z);
    const vor = feld('Vorname', R.name(mann, 1890)), nach = feld('Familienname', R.NACH[Math.floor(Math.random() * R.NACH.length)]); an();
    const los = el('button', 'w los', 'Auf die Welt kommen'); los.type = 'submit'; f.append(los);
    const putz = (s, e) => s.replace(/[^\p{L} .'-]/gu, '').trim() || e;
    f.onsubmit = e => { e.preventDefault(); S = R.neuesSpiel({ mann, vorname: putz(vor.value, R.name(mann, 1890)), nach: putz(nach.value, 'Schimanek') }); tab = 'leben'; erg = null; sichern(); document.activeElement.blur(); zeigen(); };
    d.append(f); inhalt.append(d);
  }

  // ---- Leben ----
  const WERTN = { klug: 'Klugheit', kraft: 'Kraft', charme: 'Charme', mut: 'Mut' }, wieGut = p => p > .72 ? 'sehr gute Chance' : p > .55 ? 'gute Chance' : p > .4 ? 'kann klappen' : p > .2 ? 'riskant' : 'sehr riskant';
  function leben() {
    if (erg) return ergebnis();
    if (S.phase === 'szene') { const z = R.szene(S); if (z) return szene(z); S.phase = R.alter(S) >= 6 ? 'zeit' : 'jahr'; }
    if (S.phase === 'zeit') { if (!routineGilt()) return zeit(); alltag(); return weiter(); } weiter();
  }
  // Der Alltag läuft weiter wie zuletzt gewählt. Gefragt wird nur, wenn sich im Leben wat Großes ändert.
  const GROSS = ['arbeit', 'partner', 'kinder', 'liebe', 'grosse', 'betrieb'];
  function routineGilt() {
    if (S.zeitErg || S.fragen || !S.routine) return false; if (S.knast) { if (!S.alltagVor) { S.alltagVor = S.routine; S.routine = ['lernen', 'sport']; } return true; } if (S.alltagVor) { S.routine = S.alltagVor; delete S.alltagVor; } const l = R.zeitListe(S).map(x => x.k); S.bekannt = S.bekannt.filter(k => l.includes(k));
    return S.routine.every(k => l.includes(k)) && !GROSS.some(k => l.includes(k) && !S.bekannt.includes(k));
  }
  function alltag() { const r = R.zeitNutzen(S, S.routine); if (r.length) { const x = r[Math.floor(Math.random() * r.length)]; S.satz = `${x.em} ${x.text}`; } }
  // Wat seit der letzten Szene passiert is
  function inzwischen() {
    const von = (S.letzte || S.jahr) + 1, bis = S.jahr - 1, neu = S.chron.slice(S.chronBis === undefined ? S.chron.length : S.chronBis).filter(c => c.tod || c.gold).map(c => c.t), ruhig = bis >= von;
    const F = S.firma, fg = F && ruhig && F.summe ? `${F.name}: ${F.summe > 0 ? '+' : ''}${geldText(F.summe)}. ` : ''; if (F) F.summe = 0; if (!ruhig && !neu.length) return null; const d = el('div', 'zwischen'); if (ruhig) d.append(el('b', '', von === bis ? `${von}: ein ruhiges Jahr. ` : `${von} bis ${bis}: ruhige Jahre. `)); d.append(el('span', '', (ruhig && S.satz ? S.satz + ' ' : '') + fg + neu.join(' '))); return d;
  }
  function weiter() { R.jahrBeginnen(S); wahl = []; vorher = null; sichern(); zeigen(); }
  const leuteBilder = (z, st) => [{ ...ichBild(), stimmung: st }].concat(z.wer.map(w => ({ ...figBild(S.figs[w]), stimmung: st })));
  function szene(z) {
    const d = el('div', z.ernst ? 'ernst' : ''); d.append(buehne({ ort: z.ort, jahr: S.jahr, ernst: z.ernst, haus: S.haus, dinge: S.dinge, firma: firmaBild(), u: unterBild(), v: z.ort === 'viertel' ? viertelBild() : null, deko: z.deko, leute: leuteBilder(z) }, true));
    const t = el('div', 'text'), iz = inzwischen(); if (iz) t.append(iz); if (z.bogen) t.append(el('div', 'bogen', `${z.bogen.em} ${z.bogen.traum ? 'Dein Traum: ' : ''}${z.bogen.n}`)); t.append(el('p', '', z.text)); const k = el('div', 'knoepfe');
    z.antw.forEach(a => k.append(knopf(a.t, '', () => { if (a.chance && a.chance.mini && !MINI.offen) { MINI.offen = 1; MINI.start(a.chance.mini, a.chance.p, e => { MINI.offen = 0; waehlen(a, e); }); } else if (!MINI.offen) waehlen(a); }, a.chance ? (a.chance.mini ? '🎮 Minispiel, kannste auch überspringen' : (a.chance.wert ? `${WERTN[a.chance.wert]}: ` : 'Glück: ') + (S.karten && S.karten.siebter ? `🔮 ${Math.round(a.chance.p * 100)} %` : wieGut(a.chance.p))) : '')));
    function waehlen(a, erspielt) {
      vorher = JSON.stringify(S); const vorBild = bild.b, r = R.antworten(S, a.i, erspielt); S.letzte = S.jahr; S.chronBis = S.chron.length; delete S.satz; erg = { ...r, bogen: z.bogen, ernst: z.ernst, wahl: a.t, bild: { ...vorBild, leute: vorBild.leute.map(m => ({ ...m, stimmung: z.ernst ? 'ernst' : r.gut === false ? 'normal' : 'froh' })) } }; sichern(); zeigen();
    }
    d.append(t, k); inhalt.append(d);
  }
  function ergebnis() {
    const d = el('div', erg.ernst ? 'ernst' : ''); d.append(buehne(erg.bild, true)); const t = el('div', 'text'); if (erg.bogen) t.append(el('div', 'bogen', `${erg.bogen.em} ${erg.bogen.n}`)); t.append(el('p', 'gewaehlt', erg.wahl), el('p', '', erg.text), chips(erg.zeig)); const k = el('div', 'knoepfe');
    k.append(knopf('Weiter', 'los', () => { erg = null; vorher = null; if (S.phase === 'jahr') weiter(); else zeigen(); }));
    if (S.phase === 'zeit' && routineGilt()) { const l = R.zeitListe(S).filter(x => S.routine.includes(x.k)); k.append(knopf('Alltag ändern', '', () => { S.fragen = 1; erg = null; vorher = null; sichern(); zeigen(); }, 'Grad: ' + l.map(x => `${x.em} ${x.n}`).join(' und '))); }
    if (vorher && JSON.parse(vorher).omma > 0) k.append(knopf('„Omma erzählt dat anders“', 'omma', () => { S = JSON.parse(vorher); S.omma = 0; vorher = null; erg = null; sichern(); zeigen(); }, 'Einmal pro Leben: diese Entscheidung nochma treffen'));
    d.append(t, k); inhalt.append(d);
  }
  function zeit() {
    const fam = [ichBild()].concat(['partner'].filter(i => R.lebt(S, i)).map(i => figBild(S.figs[i])), R.kinder(S).filter(k => k.lebt && S.jahr - k.geb < 19).slice(0, 3).map(figBild)); if (fam.length === 1) for (const i of R.alter(S) < 18 ? ['mutter', 'vater', 'freund'] : ['freund']) if (R.lebt(S, i)) fam.push(figBild(S.figs[i]));
    const d = el('div'); d.append(buehne({ ort: S.knast ? 'knast' : 'siedlung', jahr: S.jahr, haus: S.haus, dinge: S.dinge, leute: (S.knast ? fam.slice(0, 1) : fam).map(m => ({ ...m, stimmung: S.ich.gluck > 60 ? 'froh' : 'normal' })) }, true));
    const t = el('div', 'text'); d.append(t);
    if (S.zeitErg) { S.zeitErg.forEach(z => { t.append(el('p', '', `${z.em} ${z.text}`), chips(z.zeig.slice(0, 5))); }); const k = el('div', 'knoepfe'); k.append(knopf('Weiter', 'los', () => { delete S.zeitErg; S.phase = 'jahr'; weiter(); })); d.append(k); inhalt.append(d); return; }
    const liste = R.zeitListe(S), noetig = Math.min(2, liste.length); t.append(el('p', '', noetig === 2 ? (S.routine ? 'Dein Leben ändert sich. ' : '') + 'Wofür nimmst du dir ab getz Zeit? Such dir zwei Sachen aus. Dat gilt, bis du wat änderst.' : 'Dat Jahr geht zu Ende.'));
    const z = el('div', 'zeit'), k = el('div', 'knoepfe'), los = knopf('So machen wir dat', 'los', () => { S.routine = wahl.slice(); S.bekannt = liste.map(l => l.k); delete S.fragen; S.zeitErg = R.zeitNutzen(S, wahl); S.phase = 'zeit'; wahl = []; sichern(); zeigen(); }); if (!wahl.length && S.routine) wahl = S.routine.slice(); wahl = wahl.filter(w => liste.some(l => l.k === w));
    const an = () => { [...z.children].forEach((b, i) => { b.classList.toggle('an', wahl.includes(liste[i].k)); b.setAttribute('aria-pressed', wahl.includes(liste[i].k)); }); los.disabled = wahl.length < noetig; };
    liste.forEach(l => { const b = el('button', 'w'); b.append(el('u', '', l.em), el('span', '', l.n)); b.onclick = () => { if (wahl.includes(l.k)) wahl = wahl.filter(w => w !== l.k); else { wahl.push(l.k); if (wahl.length > 2) wahl.shift(); } an(); }; z.append(b); });
    k.append(los); d.append(z, k); an(); inhalt.append(d);
  }

  // ---- Leute ----
  const ROLLE = { vater: 'Vatter', mutter: 'Mutter', omma: 'Omma', g1: 'Geschwister', g2: 'Geschwister', g3: 'Geschwister', freund: 'Bester Freund', rivale: 'Rivale', nachbar: 'Nachbar', lehrer: 'Lehrer', ruth: 'Freundin aus dem Laden', rosenbaum: 'Ladenbesitzer', partner: 'Dein Herzblatt', zwilling: 'Dein Zwilling' };
  const rolle = f => f.rolle === 'kind' ? (f.mann ? 'Sohn' : 'Tochter') : f.id === 'partner' && S.f.verheiratet !== undefined ? (f.mann ? 'Ehemann' : 'Ehefrau') : /^g\d/.test(f.id) ? (f.mann ? 'Bruder' : 'Schwester') : ROLLE[f.id];
  const kennt = f => R.alter(S) >= 5 || ['vater', 'mutter', 'omma', 'zwilling', 'g1', 'g2', 'g3'].includes(f.id);
  function leute() {
    const s = el('div', 'seite'); s.append(el('h1', '', 'Deine Leute')); if (meld) { s.append(el('div', 'meld', meld)); meld = ''; }
    const klein = R.alter(S) < 6, rest = 2 - (S.leute || 0); s.append(el('p', '', klein ? 'Du bist noch zu klein, um wat zu unternehmen.' : rest ? `Dieses Jahr kannst du noch ${rest === 2 ? 'zweimal' : 'einmal'} wat mit jemandem machen.` : 'Für dieses Jahr is dat Pensum voll. Nächstes Jahr wieder.'));
    const ord = ['partner', 'kind', 'freund', 'vater', 'mutter', 'omma', 'zwilling', 'g1', 'g2', 'g3', 'ruth', 'rosenbaum', 'rivale', 'nachbar', 'lehrer'], platz = f => { const i = ord.indexOf(f.rolle === 'kind' ? 'kind' : f.id); return i < 0 ? 99 : i; };
    Object.values(S.figs).filter(f => R.lebt(S, f.id) && platz(f) < 99 && kennt(f) && f.geb <= S.jahr && !(f.id === 'lehrer' && R.alter(S) > 25)).sort((a, b) => platz(a) - platz(b)).forEach(f => {
      const m = el('div', 'mensch'), c = el('canvas'), t = el('div'), h = el('i', 'herz'); h.style.cssText = `display:block;background:linear-gradient(to right,${f.bez > 55 ? '#2f9a6a' : f.bez > 30 ? '#e0a21c' : '#c8402c'} ${f.bez}%,#e4d2b0 ${f.bez}%)`; t.append(el('b', '', f.name), el('br'), el('span', '', `${rolle(f)}, ${S.jahr - f.geb}${f.job ? ' · ' + R.JOBS[f.job].st[f.stufe][f.mann ? 0 : 1] : ''}${(f.enkel || []).length ? ` · ${f.enkel.length} ${f.enkel.length === 1 ? 'Kind' : 'Kinder'}` : ''}`), h); m.append(c, t);
      if (f.char && SYS.CHAR[f.char]) m.append(el('div', 'art', `${SYS.CHAR[f.char].join(' ')}${f.wunsch ? ` · ${SYS.WUNSCH[f.wunsch][0]} will ${SYS.WUNSCH[f.wunsch][1]}${f.erg === 'wahr' ? ': geschafft!' : f.erg ? ': hat nich sollen sein' : ''}` : ''}`)); if ((f.groll || 0) > 28) m.append(el('div', 'art mies', f.groll > 60 ? '⛈️ Trägt dir ganz viel nach' : '🌧️ Trägt dir wat nach')); if (S.streit && S.streit.id === f.id) m.append(el('div', 'art mies', S.streit.h > 60 ? '💥 Ihr seid mitten im Erbstreit' : '⚖️ Ihr habt Streit ums Erbe'));
      f.erinn.slice(-2).forEach(e => m.append(el('q', '', `💭 ${R.ERINN[e.k]} (${e.j})`)));
      if (!klein) { const w = el('div', 'tut'), tu = (n, a) => { const b = el('button', '', n); b.disabled = !rest; b.onclick = () => { fertig(R.mitPerson(S, f.id, a)); }; w.append(b); }; tu('Zeit verbringen', 'zeit'); tu(`Schenken (${geldText(8 * R.fak(S.jahr))})`, 'geschenk'); if (f.bez < 45) tu('Aussprechen', 'aussprechen'); m.append(w); }
      s.append(m); requestAnimationFrame(() => B.kopf(c, figBild(f)));
    }); const weg = Object.values(S.figs).filter(f => f.lebt && f.fort && (f.rolle === 'kind' || /^g\d/.test(f.id))); if (weg.length) { s.append(el('h2', '', 'Nich mehr da')); weg.forEach(f => s.append(el('div', 'mensch weg', `🚪 ${f.name}, weg seit ${f.fort}. ${f.rolle === 'kind' ? 'Vielleicht klopft et ja irgendwann.' : ''}`))); } inhalt.append(s);
  }

  // ---- Arbeit und eigener Betrieb ----
  const zeileIn = s => (em, n, k, e, f, aus) => { const b = el(f ? 'button' : 'div', 'reihe'), t = el('div', '', n); if (k) t.append(el('small', '', k)); b.append(el('u', '', em), t); if (e) b.append(el('em', '', e)); if (f) { b.onclick = f; b.disabled = !!aus; } s.append(b); return b; };
  const meldung = s => { if (meld) { s.append(el('div', 'meld', meld)); meld = ''; } }, fertig = t => { const y = inhalt.scrollTop, bleib = tab !== 'leben'; sichern(); zeigen(!bleib); if (bleib) inhalt.scrollTop = y; if (t) hinweis(t); };
  // Kurzer Hinweis oben, damit man beim Tippen nich jedes Mal nach oben springt
  function hinweis(t) { document.querySelectorAll('.hinweis').forEach(x => x.remove()); const h = el('div', 'hinweis', t); h.setAttribute('role', 'status'); h.onclick = () => h.remove(); $('#app').append(h); setTimeout(() => h.remove(), 2600 + t.length * 55); }
  const leiste = v => { const l = el('i', 'leiste'); l.style.setProperty('--w', v + '%'); return l; };
  const uebrig = l => '+' + geldText(l * .05);
  let kuendigen = false;
  function arbeit() {
    const s = el('div'), seite = el('div', 'seite'), a = R.alter(S), F = S.firma; if (F) s.append(buehne({ ort: 'betrieb', jahr: S.jahr, firma: firmaBild(), leute: [ichBild()].concat(F.team.filter(i => R.lebt(S, i)).slice(0, 4).map(i => figBild(S.figs[i]))).map(m => ({ ...m, stimmung: F.letzter >= 0 ? 'froh' : 'ernst' })) }));
    s.append(seite); seite.append(el('h1', '', 'Arbeit')); meldung(seite); const zeile = zeileIn(seite);
    if (S.knast) { seite.append(el('p', '', `Du sitzt. Noch ${Math.max(1, S.knast.bis - S.jahr)} Jahre. Et gibt mittwochs Graupen.`)); if (S.unter && !S.unter.ruht) seite.append(el('p', '', `${SYS.BANDE(S.jahr)} macht ohne dich weiter, so halb: ${geldText(S.unter.letzter || 0)} letztes Jahr.`)); inhalt.append(s); return; }
    if (F) betrieb(seite, zeile, F);
    if (S.job !== 'selbst') { if (F) seite.append(el('h2', '', 'Deine Stelle'));
      if (S.job) { zeile(R.JOBS[S.job].em, R.titel(S), `Lohn ${geldText(R.lohn(S) * R.fak(S.jahr))}, davon bleibt übrig:`, uebrig(R.lohn(S) * R.fak(S.jahr)) + '/Jahr'); seite.append(el('p', 'knapp', 'Ansehen im Beruf'), leiste(S.lei));
        if (R.kannAufsteigen(S)) zeile('📈', 'Nach Beförderung fragen', S.gefragt ? 'Dieses Jahr schon gefragt' : S.lei > 70 ? 'Deine Karten sind gut' : S.lei > 45 ? 'Könnte klappen' : 'Häng dich erst ma rein', '', () => fertig(R.befoerderungFragen(S) ? `Et hat geklappt! Du bist getz ${R.titel(S)}.` : '„Nächstes Jahr vielleicht“, sagt der Chef. Dat hat er letztes Jahr auch gesagt.'), S.gefragt); else if (R.JOBS[S.job].sperre && S.stufe === R.JOBS[S.job].sperre[0] - 1) seite.append(el('p', '', 'Für den nächsten Posten brauchst du die Bergschule. Klugheit hilft.')); }
      else seite.append(el('p', '', a < 14 ? 'Erst ma groß werden.' : S.f.rente !== undefined ? 'Verdient is verdient. Du kriegst Rente.' : 'Grad keine Stelle. Schau dich um.')); }
    if (!F && a >= 18) { const d = el('details'); d.append(el('summary', '', '🏪 Wat Eigenes aufmachen'), el('p', '', 'Dein eigener Chef sein. Nebenbei bringt et weniger, is aber sicherer. Der Betrieb bleibt inne Familie.')); const z = zeileIn(d); R.firmaSorten(S).forEach(k => { const D = R.FIRMEN[k], p = R.firmaPreis(S, k), arm = S.geld < p, b = z(D[0], D[1], `Hilft: ${WERTN[D[5]]} (${S.ich[D[5]] > 60 ? 'liegt dir' : S.ich[D[5]] > 40 ? 'geht schon' : 'wird schwer'})`, geldText(p), () => { const w = b.nextSibling; if (w && w.classList.contains('zwei')) { w.remove(); return; } d.querySelectorAll('.zwei').forEach(x => x.remove()); const q = el('div', 'zwei'); q.append(knopf('Volle Kraft', '', () => { if (R.firmaGruenden(S, k, true)) fertig(`${S.firma.name} is eröffnet!`); }), knopf('Nebenbei', '', () => { if (R.firmaGruenden(S, k, false)) fertig(`${S.firma.name} is eröffnet! Nach Feierabend.`); })); b.after(q); }, arm); }); seite.append(d); }
    const l = a >= 14 && S.f.rente === undefined && a < 66 && !(a < 18 && S.f.gymnasium !== undefined) ? R.wechselListe(S) : []; if (l.length) { const d = el('details'); d.append(el('summary', '', S.job === 'selbst' ? 'Zurück in ne Anstellung (Betrieb läuft nebenbei)' : S.job ? 'Andere Stelle suchen' : 'Stelle suchen')); const z = zeileIn(d); l.forEach(x => z(x.em, x.n, `${R.JOBS[x.k].n} · bleibt übrig pro Jahr:`, uebrig(x.lohn), () => fertig(R.wechseln(S, x.k) ? `Neuer Anfang: ${R.titel(S)}!` : ''), S.gefragt)); seite.append(d); }
    if (S.ruhm) ruhm(seite, zeile); if (S.unter && !S.unter.ruht) unterwelt(seite); else if (a >= 16 && !S.unter && S.job !== 'polizei') { seite.append(el('h2', '', 'Nach Feierabend')); zeile('🎩', 'Dich ma umhören, wegen krumme Dinger', S.umgehoert === S.jahr ? 'Dieses Jahr weiß keiner wat' : 'Kann lustig werden. Kann aber auch richtig schiefgehen', '', () => { if (SYS.umhoeren(S)) { tab = 'leben'; fertig(); } }, S.umgehoert === S.jahr); }
    inhalt.append(s);
  }
  const spielen = (art, p, f) => { if (MINI.offen) return; MINI.offen = 1; MINI.start(art, p, e => { MINI.offen = 0; f(e); }); };
  function ruhm(s, zeile) {
    const X = S.ruhm, A = SYS.RUHM[X.art], zu = X.t === S.jahr; s.append(el('h2', '', `${A.em} Dein Ruhm: ${A.n}`), el('p', 'knapp', SYS.bekannt(S)), leiste(X.wert)); s.append(el('p', '', zu ? 'Für dieses Jahr warst du genug im Licht.' : `Bringt grad ungefähr ${geldText(SYS.ruhmGeld(S))} im Jahr. Einmal pro Jahr kannst du wat dafür tun:`));
    const tu = (em, n, k, w) => zeile(em, n, k, '', () => { if (w === 'auftritt' && A.mini) spielen(A.mini, .5, e => fertig(SYS.ruhmTun(S, w, e))); else fertig(SYS.ruhmTun(S, w)); }, zu); tu(A.em, A.akt, A.mini ? '🎮 Minispiel, bringt am meisten' : `${WERTN[A.w]} hilft, kann auch danebengehen`, 'auftritt'); tu('📰', 'Interview geben', 'Man weiß nie, wat die draus machen', 'presse'); tu('✍️', 'Zeit für die Fans', 'Guter Ruf, gutes Gefühl', 'fans'); tu('🦢', 'Nen Skandal anzetteln', 'Alle reden über dich. Auch über deine Geheimnisse', 'skandal');
  }
  let uTeil = '';
  function unterwelt(s) {
    const U = S.unter, z0 = zeileIn(s), kopf = el('div', 'unten'); s.append(el('h2', '', `🎩 ${SYS.BANDE(S.jahr)}`)); const b = buehne({ ort: 'unterwelt', jahr: S.jahr, u: unterBild(), leute: [ichBild()].concat(U.leute.slice(0, 4).map((l, i) => ({ id: 'gast', name: SYS.LEUTE[l.i][0], mann: !/Lotte|Berta|Oma|Fräulein|Inge|Zahl/.test(SYS.LEUTE[l.i][0]), alter: /Oma/.test(SYS.LEUTE[l.i][0]) ? 81 : 40, haar: l.i % 5, hut: ['#4a3a6a', '#3a4a3a', '#6a3a3a', '#3a3f5a'][i % 4] }))).map(m => ({ ...m, drin: 1 })) }); s.append(b);
    s.append(el('p', '', `Du bist ${SYS.uRang(S)}. ${U.rang < 3 ? 'Dinger drehen bringt Respekt.' : U.rang === 3 ? 'Der Alte guckt schon, wer ma nach ihm kommt.' : U.rang === 4 ? 'Mit Respekt und drei Gebieten wirst du ' + SYS.RANG[5][S.ich.mann ? 0 : 1] + '.' : 'Höher geht et nich. Tiefer schon.'}`)); if (U.rang < 5) { const v = SYS.RP[U.rang], n = SYS.RP[U.rang + 1]; s.append(el('p', 'knapp', 'Respekt'), leiste(Math.max(0, Math.min(100, (U.p - v) / (n - v) * 100)))); }
    const h = U.h; s.append(el('p', 'knapp', `Hitze: ${h < 18 ? 'Kein Mensch interessiert sich für euch' : h < 38 ? `${U.komm} stellt Fragen` : h < 62 ? 'Et wird eng' : 'Dat riecht nach Blaulicht!'}`)); const hl = leiste(h); hl.classList.add('hitze'); s.append(hl);
    zeileIn(s)('💼', 'Bleibt ungefähr übrig', `Gebiete: ${U.gebiet}, Leute: ${U.leute.length}`, geldText(SYS.uEinnahme(S)) + '/Jahr');
    const art = el('div', 'drei'); for (const [k, n, t] of [['leise', 'Leise', 'Weniger Geld, kaum Hitze'], ['normal', 'Normal', 'Wie et sich gehört'], ['gross', 'Dick auftragen', 'Viel Geld, viel Hitze']]) { const q = knopf(n, U.art === k ? 'an' : '', () => { U.art = k; fertig(); }, t); q.setAttribute('aria-pressed', U.art === k); art.append(q); } s.append(art);
    const auf = (k, t, f) => { const d = el('details'); d.open = uTeil === k; d.append(el('summary', '', t)); d.addEventListener('toggle', () => { if (d.open) uTeil = k; else if (uTeil === k) uTeil = ''; }); f(d, zeileIn(d)); s.append(d); };
    const l = SYS.dingListe(S), rest = 2 - U.ang.n; auf('ding', `💰 Dinger (${rest ? 'noch ' + rest + ' dieses Jahr' : 'für dieses Jahr reicht et'})`, (d, z) => { if (!l.length) d.append(el('p', '', 'Grad is nix auf dem Zettel.')); l.forEach(x => { const los = e => { const g = SYS.ding(S, x.i, e); if (g) fertig(`${g.gut ? '✅' : '❌'} ${g.text}${g.geld ? ` (+${geldText(g.geld)})` : ''}`); }; z(x.em, x.n, `${WERTN[x.wert]}: ${wieGut(x.p)}${x.mini ? ' · 🎮' : ''} · Hitze ${x.hitze < 9 ? 'klein' : x.hitze < 19 ? 'mittel' : 'groß'}`, geldText(x.beute), () => x.mini ? spielen(x.mini, x.p, los) : los(), !rest); }); });
    auf('ges', `🏭 Geschäfte (${U.ges.length} von ${SYS.geschMax(S)})`, (d, z) => { d.append(el('p', '', 'Laufen von allein, jedes Jahr. Machen aber auch jedes Jahr Hitze.')); U.ges.forEach(g => { const G = SYS.GESCHAEFT[g.k], p = SYS.geschPreis(S, g.k); z(G[0], `${G[1]}, Stufe ${g.st}`, g.st < 3 ? 'Vergrößern' : 'Größer geht et nich', g.st < 3 ? geldText(p) : '', () => fertig(SYS.geschaeft(S, g.k)), g.st > 2 || S.geld < p); z('✖️', `${G[1]} zumachen`, 'Nimmt Hitze raus', '', () => fertig(SYS.geschZu(S, g.k))).classList.add('duenn'); }); if (U.ges.length < SYS.geschMax(S)) for (const k in SYS.GESCHAEFT) { const G = SYS.GESCHAEFT[k]; if (U.ges.some(g => g.k === k) || S.jahr < G[3] || S.jahr > G[4]) continue; const p = SYS.geschPreis(S, k); if (U.rang < G[5]) { if (U.rang === G[5] - 1) z('🔒', G[1], `Erst als ${SYS.RANG[G[5]][S.ich.mann ? 0 : 1]}`); continue; } z(G[0], G[1], G[2], geldText(p), () => fertig(SYS.geschaeft(S, k)), S.geld < p); } });
    auf('bau', '🕳️ Dein Reich unter der Straße', (d, z) => { for (const k in SYS.BAU) { const B2 = SYS.BAU[k], st = U.bau[k] || 0, p = st < 3 ? SYS.bauPreis(S, k) : 0; z(B2[0], `${B2[1]}${st ? ': ' + B2[3][st - 1] : ''}`, st < 3 ? `${B2[2]}. Als Nächstes: ${B2[3][st]}` : `${B2[2]}. Besser geht et nich`, st < 3 ? geldText(p) : '✓', () => fertig(SYS.bauen(S, k)), st > 2 || S.geld < p); } });
    auf('crew', `👥 Deine Leute (${U.leute.length} von ${3 + U.rang})`, (d, z) => { U.leute.forEach(x => z(SYS.LEUTE[x.i][1], SYS.LEUTE[x.i][0], `${SYS.LEUTE[x.i][2]}. ${x.t > 70 ? '❤️ Geht für dich durchs Feuer' : x.t > 42 ? 'Zuverlässig' : x.t > 24 ? '⚠️ Guckt manchmal so' : '🚨 Dem würd ich nix mehr erzählen'}`)); const p = SYS.crewPreis(S), voll = U.leute.length >= 3 + U.rang; z('➕', 'Jemanden dazuholen', voll ? 'Mehr geht grad nich' : 'Mehr Leute, bessere Chancen', geldText(p), () => fertig(SYS.crewDazu(S)), voll || S.geld < p); d.append(el('p', '', 'Wie viel kriegen deine Leute ab? Wer sich lumpen lässt, wird irgendwann verpfiffen.')); const a = el('div', 'drei'); for (const [k, n] of [['geizig', 'Wenig'], ['fair', 'Fair'], ['gross', 'Viel']]) a.append(knopf(n, U.anteil === k ? 'an' : '', () => { U.anteil = k; fertig(); })); d.append(a); });
  }
  function betrieb(s, zeile, F) {
    const D = R.FIRMEN[F.art], jahre = S.jahr - F.seit; s.append(el('h2', '', F.name), el('p', '', `${D[8][F.stufe]}, gegründet ${F.seit} von ${F.gruender}${F.gen ? `, ${F.gen + 1}. Generation` : ''}.`));
    const soll = R.firmaGewinn(S) * R.fak(S.jahr); zeile('💶', soll >= 0 ? 'Gewinn, ungefähr' : 'Verlust, ungefähr', jahre ? `Letztes Jahr: ${geldText(F.letzter)}` : 'Frisch eröffnet', geldText(soll) + '/Jahr'); s.append(el('p', 'knapp', `Ruf vom Betrieb: ${F.ruf > 70 ? 'Alle reden davon' : F.ruf > 50 ? 'Läuft rund' : F.ruf > 32 ? 'Geht so' : 'Die Leute gehen lieber woanders hin'}`), leiste(F.ruf));
    const p = el('div', 'drei'); for (const k in R.PLAENE) { const b = knopf(R.PLAENE[k][0], F.plan === k ? 'an' : '', () => { F.plan = k; fertig(); }, R.PLAENE[k][1]); b.setAttribute('aria-pressed', F.plan === k); p.append(b); } s.append(p);
    if (F.stufe < 4) { const pr = R.ausbauPreis(S), rf = R.ausbauRuf(S), ok = S.geld >= pr && F.ruf >= rf; zeile('🔨', 'Ausbauen: ' + D[8][F.stufe + 1], F.ruf < rf ? 'Dafür braucht der Betrieb nen besseren Ruf' : S.geld < pr ? 'Da musst du noch für sparen' : 'Alles bereit!', geldText(pr), () => fertig(R.firmaAusbauen(S) ? `Wat für ein Tag: ${D[8][F.stufe]}!` : ''), !ok); }
    if (S.job !== 'selbst') zeile('🚪', S.job ? 'Stelle kündigen, voll einsteigen' : 'Voll einsteigen', 'Fast doppelt so viel Gewinn, aber kein fester Lohn', '', () => { R.firmaVoll(S, true); fertig('Ab getz bist du dein eigener Chef!'); });
    const kand = R.teamKandidaten(S); if (kand.length) { const d = el('details'); d.append(el('summary', '', `👥 Dein Team (${F.team.length} von ${F.stufe + 1})`), el('p', '', 'Familie und Freunde bringen mehr Gewinn, und ihr rückt zusammen.')); const z = zeileIn(d); kand.forEach(f => z(F.team.includes(f.id) ? '✅' : '➕', f.name, `${rolle(f)}, ${S.jahr - f.geb}`, '', () => { const r = R.teamWechsel(S, f.id); fertig(r === 'rein' ? `${f.name} is dabei!` : r === 'raus' ? `${f.name} macht wieder wat anderes.` : r === 'nein' ? `„Für dich? Nä“, sagt ${f.name}. Ihr solltet ma reden.` : 'Dat Team is voll. Erst ausbauen.'); })); s.append(d); }
    zeile('🏷️', kuendigen ? 'Wirklich verkaufen?' : 'Betrieb verkaufen', kuendigen ? 'Noch ma tippen, dann is er weg' : '', geldText(R.firmaWert(S)), () => { if (!kuendigen) { kuendigen = true; zeigen(false); return; } kuendigen = false; const n = F.name; fertig(`${n} is verkauft, für ${geldText(R.firmaVerkaufen(S))}.`); });
  }

  // ---- Zuhause ----
  function haus() {
    const s = el('div', 'seite'), a = R.alter(S), zeile = zeileIn(s); s.append(el('h1', '', 'Du und dein Zuhause')); meldung(s);
    const w = el('div', 'werte'); for (const k in WERTN) { const d = el('div', '', WERTN[k]), i = el('i'); i.style.setProperty('--w', S.ich[k] + '%'); d.append(i); w.append(d); } s.append(w); const ruf = S.ruf > 50 ? 'Dat Viertel zieht den Hut.' : S.ruf > 15 ? 'Man grüßt dich gern.' : S.ruf > -15 ? 'Du bist einer von vielen.' : S.ruf > -40 ? 'Hinter deinem Rücken wird geredet.' : 'Wenn du kommst, wird et still.'; const rp = el('p', '', 'Dein Ruf: ' + (S.ich.mann ? ruf : ruf.replace('einer von', 'eine von'))); rp.style.marginTop = '12px'; s.append(rp);
    const ka = Object.keys(S.karten || {}).filter(k => SCHICKSAL[k]); if (ka.length) { s.append(el('h2', '', 'Dein Schicksal')); ka.forEach(k => zeile(SCHICKSAL[k].em, SCHICKSAL[k].n, SCHICKSAL[k].t)); }
    if ((S.geh || []).length) { s.append(el('h2', '', '🤫 Deine Geheimnisse'), el('p', '', 'Je länger, desto riskanter. Wat du mit ins Grab nimmst, finden vielleicht die Enkel.')); S.geh.forEach(g => { const G = SYS.GEHEIM[g.k]; zeile(G.em, R.fuelle(S, G.n), g.r < 22 ? 'Ahnt keiner' : g.r < 45 ? 'Ein, zwei Leute gucken komisch' : g.r < 70 ? 'Et wird getuschelt' : 'Dat hängt am seidenen Faden'); const l = leiste(g.r); l.classList.add('hitze'); s.append(l); if (S.knast) return; const w = el('div', 'zwei'), p = SYS.vertuschPreis(S), v = knopf('Vertuschen', '', () => fertig(SYS.vertuschen(S, g.k)), g.t === S.jahr ? 'Dieses Jahr schon' : geldText(p)); v.disabled = g.t === S.jahr || S.geld < p; w.append(knopf('Beichten', '', () => fertig(SYS.beichten(S, g.k)), 'Danach is et raus'), v); s.append(w); }); }
    s.append(el('h2', '', 'Zuhause')); zeile('🏠', R.HAEUSER[S.haus][0], a < 18 ? 'Bei deinen Eltern' : ''); const hp = R.hausPreis(S); if (hp && a >= 18) zeile('🔑', 'Umziehen: ' + R.HAEUSER[S.haus + 1][0], S.geld < hp ? 'Da musst du noch für sparen' : 'Dat Geld reicht!', geldText(hp), () => fertig(R.hausKaufen(S) ? `Willkommen zu Hause: ${R.HAEUSER[S.haus][0]}!` : ''), S.geld < hp);
    if (a >= 14) { s.append(el('h2', '', 'Sich wat gönnen')); R.dingListe(S).forEach(x => zeile(x.em, x.n, '', geldText(x.p), () => { const r = R.dingKaufen(S, x.k); fertig(r ? `${x.n}: ${r.map(y => y.t).join(', ')}` : ''); }, S.geld < x.p)); if (S.dinge.length) s.append(el('p', '', 'Dat hast du schon: ' + S.dinge.map(k => R.DINGE[k][0] + ' ' + R.DINGE[k][1]).join(', '))); }
    inhalt.append(s);
  }

  // ---- Viertel ----
  function viertel() {
    const s = el('div'), seite = el('div', 'seite'), a = R.alter(S); s.append(buehne({ ort: 'viertel', jahr: S.jahr, haus: S.haus, firma: firmaBild(), v: viertelBild(), leute: [ichBild()].concat(R.lebt(S, 'partner') ? [figBild(S.figs.partner)] : [], R.kinder(S).filter(k => R.lebt(S, k.id) && S.jahr - k.geb < 18).slice(0, 3).map(figBild)) }, true), seite); seite.append(el('h1', '', 'Dein Viertel')); meldung(seite); const zeile = zeileIn(seite), H = S.immo || [];
    if (!H.length && !orte().length) seite.append(el('p', '', 'Dat Haus mit dem Herz is euers. Wat du kaufst oder rettest, kriegt hier ne Fahne oder nen Platz. Und bleibt, auch für die nach dir.'));
    if (H.length) { seite.append(el('h2', '', 'Deine Häuser'), el('p', '', `Mieten letztes Jahr: ${geldText(S.mieten || 0)}`)); H.forEach((h, i) => { const T = SYS.IMMO[h.t], m = SYS.MIETER[h.w], d = el('details'), u = el('summary', '', `${T[0]} ${h.n}`), kaputt = h.z < 12; u.append(el('small', '', kaputt ? 'Zerbombt. Da wohnt keiner mehr' : `${T[1]} · ${geldText(SYS.immoMiete(S, h))}/Jahr · ${h.z > 75 ? 'tipptopp' : h.z > 45 ? 'in Ordnung' : h.z > 25 ? 'bröckelt' : 'zieht durch alle Ritzen'}`)); d.append(u); d.open = hausAuf === h.n; d.addEventListener('toggle', () => { if (d.open) hausAuf = h.n; }); const z = zeileIn(d); if (!kaputt) d.append(el('p', '', `${m[0]} Mit drin: ${m[1]}. ${m[2]}`)); if (!kaputt) { const q = el('div', 'drei'); for (const k in SYS.MIETE) q.append(knopf(SYS.MIETE[k][0], h.m === k ? 'an' : '', () => { h.m = k; fertig(); })); d.append(q); }
        const p = SYS.renPreis(S, h); if (h.z <= 88) z('🧱', kaputt ? 'Wieder aufbauen' : 'Renovieren', kaputt ? 'Stein für Stein' : 'Bessere Miete, frohe Leute', geldText(p), () => fertig(SYS.immoRenovieren(S, i)), S.geld < p); if (!kaputt) z('🧳', 'Mieter rauswerfen', h.raus === S.jahr ? 'Dieses Jahr schon' : 'Kostet Ruf. Et kommt wer Neues', '', () => fertig(SYS.mieterWechsel(S, i)), h.raus === S.jahr); z('🏷️', 'Verkaufen', '', geldText(SYS.immoWert(S, h)), () => fertig(SYS.immoVerkaufen(S, i))); seite.append(d); }); }
    if (a >= 18 && !S.knast) { seite.append(el('h2', '', 'Zu verkaufen')); if (H.length >= 8) seite.append(el('p', '', 'Acht Häuser. Mehr Schlüssel passen nich inne Tasche.')); else SYS.markt(S).forEach((o, i) => { const p = SYS.immoWert(S, o), t = SYS.IMMO[o.t]; zeile(t[0], `${t[1]}, ${o.n}`, `${o.z > 75 ? 'Tipptopp' : o.z > 45 ? 'In Ordnung' : 'Ne Bruchbude, dafür billig'} · Miete ungefähr ${geldText(SYS.immoMiete(S, { ...o, m: 'fair', w: 9 }))}`, geldText(p), () => fertig(SYS.immoKaufen(S, i)), S.geld < p); }); }
    const O = orte(); if (O.length) { seite.append(el('h2', '', 'Wat ihr gerettet habt')); O.forEach(k => zeile(GERETTET[k][0], GERETTET[k][1], `Seit ${S.fam[k]}. Steht heute noch`)); }
    inhalt.append(s);
  }
  let hausAuf = '';

  // ---- Familie ----
  const chronZeile = c => { const z = el('div', 'zeile' + (c.tod ? ' tod' : '') + (c.gold ? ' gold' : '')); z.append(el('b', '', String(c.j)), el('span', '', c.t)); return z; };
  function chronik() {
    const s = el('div', 'seite'); s.append(el('h1', '', `Familie ${S.ich.nach}`), el('p', '', `Generation ${S.gen + 1}. ${S.omma ? 'Omma kann noch einmal wat anders erzählen.' : 'Omma hat für dieses Leben schon wat anders erzählt.'}`));
    const kids = R.erben(JSON.parse(JSON.stringify(S))).filter(k => k.id !== 'erbe' && k.alter >= 6);
    if (kids.length && !erg && S.phase !== 'tod') { const d = el('details'); d.append(el('summary', '', 'Ab hier als dein Kind weiterspielen'), el('p', '', 'Du bleibst als Elternteil dabei, aber die Entscheidungen trifft ab getz die nächste Generation. Dat geht nich zurück.')); kids.forEach(k => d.append(erbeKnopf(k, true))); s.append(d); }
    const T = S.traum && BOGEN[S.traum.id], offen = Object.keys(S.bogen || {}).filter(k => !BOGEN[k].traum && S.bogen[k].k); if (T || offen.length) { s.append(el('h2', '', 'Wat dich umtreibt')); const z = zeileIn(s); if (T) z(T.em, T.n, S.traum.wahr ? `Erfüllt, ${S.traum.wahr}!` : S.traum.aus ? 'Geplatzt. Vielleicht schafft et die nächste Generation' : 'Dein Lebenstraum. Da kommt noch wat'); offen.forEach(k => z(BOGEN[k].em, BOGEN[k].n, 'Noch nich zu Ende')); }
    const tk = R.kinder(S).filter(k => R.lebt(S, k.id)); if (R.alter(S) >= 40 && tk.length > 1) { s.append(el('h2', '', '📜 Dein Testament'), el('p', '', SYS.testamentText(S) + '.')); const d = el('details'); d.append(el('summary', '', 'Testament schreiben'), el('p', '', 'Wer sich übergangen fühlt, vergisst dat nich. Ob et Streit gibt, hängt aber auch davon ab, wie ihr miteinander wart.')); const z = zeileIn(d), T = S.testament || {}, ja = (x, i) => T.art === x && (!i || T.id === i) ? '✓' : '', setz = (x, i) => () => { SYS.testament(S, x, i); fertig('Unterschrieben, gestempelt, inne Schublade.'); }; z('⚖️', 'Alle dat Gleiche', 'Am friedlichsten', ja('gleich'), setz('gleich')); tk.forEach(k => z('💝', `Dat meiste für ${k.name}`, 'Die andern werden et merken', ja('lieb', k.id), setz('lieb', k.id))); if (S.firma) tk.filter(k => S.jahr - k.geb > 13).forEach(k => z('🏪', `Betrieb an ${k.name}, Geld an die andern`, 'Klar geregelt', ja('firma', k.id), setz('firma', k.id))); z('🐕', 'Die Hälfte fürs Tierheim', 'Getz sind sie sich wenigstens einig', ja('tier'), setz('tier')); s.append(d); }
    if ((S.riss || []).length) { s.append(el('h2', '', 'Risse inne Familie')); S.riss.slice().reverse().forEach(x => s.append(el('p', '', `${x.j}: ${x.n}. ${x.art === 'tot' ? 'Gestorben, bevor ihr euch vertragen konntet.' : x.art === 'aus' ? 'Für immer weg.' : 'Ihr redet nich mehr.'}`))); }
    s.append(el('h2', '', 'Dein Leben bis hierher')); S.chron.slice().reverse().forEach(c => s.append(chronZeile(c)));
    if (S.ahnen.length) { s.append(el('h2', '', 'Eure Ahnen')); S.ahnen.slice().reverse().forEach(a => { const d = el('details'), u = el('summary', '', `${a.name} (${a.geb}–${a.tod || '…'})`); u.append(el('small', '', `${a.titel}${a.beruf ? ' · ' + a.beruf : ''}`)); d.append(u); a.chron.forEach(c => d.append(chronZeile(c))); s.append(d); }); }
    s.append(el('h2', '', 'Sonstiges')); s.append(knopf(sicher ? 'Wirklich? Die ganze Familie wird gelöscht' : 'Ganz neue Familie anfangen', sicher ? 'los' : '', () => { if (!sicher) { sicher = true; zeigen(false); return; } sicher = false; S = null; erg = null; tab = 'leben'; try { localStorage.removeItem(KEY); localStorage.removeItem(KEY + '_bak'); } catch (e) {} zeigen(); }));
    const p = el('p'), a = el('a', '', 'Zum alten Idle-Game „Maloche“'); a.href = 'idle/'; p.append(a); p.style.marginTop = '16px'; s.append(p); inhalt.append(s);
  }
  const erbeKnopf = (k, lebend) => knopf(`${k.name}, ${k.alter}`, '', () => { S = R.weiterAls(S, k.id, lebend); erg = null; vorher = null; wahl = []; tab = 'leben'; sichern(); zeigen(); }, `${k.beruf} · ${k.art}`);

  function tod() {
    const n = R.nachruf(S), d = el('div', 'kreuz'); d.append(buehne({ ort: 'friedhof', jahr: S.jahr, ernst: true, leute: n.gaeste.slice(0, 4).map(g => ({ ...figBild(S.figs[g.id]), stimmung: 'ernst' })) }, true));
    const s = el('div', 'seite'); s.append(el('h1', '', `${S.ich.name} ${S.ich.nach}`), el('p', '', `${S.ich.geb} bis ${S.jahr}, ${n.alter} Jahre. ${n.grund}`), el('h2', '', `„${n.titel}“`));
    if (n.gaeste.length) { s.append(el('h2', '', 'Am Grab sagen sie')); n.gaeste.forEach(g => { const m = el('div', 'mensch'), c = el('canvas'), t = el('div'); t.append(el('b', '', g.name), el('br'), el('span', '', g.satz)); m.append(c, t); s.append(m); requestAnimationFrame(() => B.kopf(c, { ...figBild(S.figs[g.id]), stimmung: 'ernst' })); }); }
    s.append(el('h2', '', 'Wer führt die Familie weiter?')); const k = el('div', 'knoepfe'); k.style.padding = '0'; R.erben(S).forEach(e => k.append(erbeKnopf(e, false))); s.append(k); d.append(s); inhalt.append(d); sichern();
  }

  document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => { document.querySelectorAll('.hinweis').forEach(x => x.remove()); if (MINI.offen) return; tab = b.dataset.t; meld = ''; sicher = kuendigen = false; zeigen(); });
  new ResizeObserver(() => { if (bild) bild.fertig = 0; }).observe(inhalt);
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  if (/[?&]test/.test(location.search)) window.POTT = { get S() { return S; }, set S(x) { S = x; erg = null; tab = 'leben'; zeigen(); }, zeigen };
  zeigen();
})();

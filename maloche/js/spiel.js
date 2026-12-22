// Bedienung und Speichern von „Pottblut“
(function () {
  const R = REGELN, B = BILD, $ = s => document.querySelector(s), KEY = 'pottblut_v1';
  const el = (t, k, x) => { const e = document.createElement(t); if (k) e.className = k; if (x !== undefined) e.textContent = x; return e; };
  const lesen = k => { try { const d = JSON.parse(localStorage.getItem(k)); return d && d.v === 1 && d.ich && d.figs && Number.isFinite(d.jahr) ? d : null; } catch (e) { return null; } };
  let S = lesen(KEY) || lesen(KEY + '_bak'), tab = 'leben', erg = null, vorher = null, wahl = [], meld = '', bild = null, sicher = false;
  const sichern = () => { try { const a = localStorage.getItem(KEY); if (a) localStorage.setItem(KEY + '_bak', a); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
  const geldText = v => `${v < 0 ? '−' : ''}${Math.abs(Math.round(v)).toLocaleString('de-DE')} ${R.waehrung(S.jahr)}`;
  const ichBild = () => ({ id: 'ich', name: S.ich.name, mann: S.ich.mann, alter: R.alter(S), haar: S.ich.haar, stoff: '#b8301f' });
  const firmaBild = () => S.firma ? { art: S.firma.art, stufe: S.firma.stufe, name: S.firma.name, em: R.FIRMEN[S.firma.art][0] } : null;
  const figBild = f => ({ hut: f.hut, id: f.rolle === 'kind' ? 'kind' : f.id, name: f.name, mann: f.mann, alter: Math.max(0, S.jahr - f.geb), haar: f.haar });
  const inhalt = $('#inhalt'), knopf = (t, k, f, klein) => { const b = el('button', 'w ' + (k || ''), t); if (klein) b.append(el('small', '', klein)); b.onclick = f; return b; };
  const chips = l => { const d = el('div', 'chips'); l.forEach(x => d.append(el('span', x.gut === null ? 'n' : x.gut ? 'gut' : 'mies', x.t))); return d; };

  function buehne(b, jahr) { const d = el('div', 'bild'), c = el('canvas'); c.setAttribute('aria-hidden', 'true'); d.append(c); if (jahr) d.append(el('div', 'jahr', String(S.jahr))); bild = { c, b }; return d; }
  const laut = !matchMedia('(prefers-reduced-motion: reduce)').matches; let zuletzt = 0;
  (function takt(t) { requestAnimationFrame(takt); if (!bild || document.hidden || t - zuletzt < 60 || !bild.c.isConnected || (!laut && bild.fertig)) return; zuletzt = t || 0; B.malen(bild.c, bild.b, laut ? (t || 0) / 1000 : 1); bild.fertig = 1; })(0);

  function kopfzeile() {
    const da = S && S.phase !== 'tod'; $('#kopf').hidden = $('#tabs').hidden = !da; if (!da) return;
    B.kopf($('#ichbild'), ichBild()); $('#wer b').textContent = `${S.ich.name} ${S.ich.nach}`; const a = R.alter(S);
    $('#wer span').textContent = `${a} ${a === 1 ? 'Jahr' : 'Jahre'} · ${S.job ? R.titel(S) : S.f.rente !== undefined ? 'Rente' : a < 6 ? 'Klein, aber laut' : a < 14 || (a < 19 && S.f.gymnasium !== undefined) ? 'Schulkind' : 'Ohne Arbeit'}`;
    const g = $('#geld'); g.textContent = geldText(S.geld); g.className = S.geld < 0 ? 'minus' : '';
    for (const [i, v] of [['#ge', S.ich.gesund], ['#gl', S.ich.gluck]]) { $(i).style.setProperty('--w', v + '%'); $(i).style.setProperty('--f', v > 55 ? '#58c08a' : v > 28 ? '#ffc629' : '#ff6b52'); }
    document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('an', b.dataset.t === tab));
  }
  function zeigen(oben = true) { inhalt.textContent = ''; bild = null; kopfzeile(); if (!S) startbild(); else if (S.phase === 'tod' && !erg) tod(); else ({ leben, leute, arbeit, haus, chronik })[tab](); if (oben) inhalt.scrollTop = 0; }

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
    if (S.zeitErg || S.fragen || !S.routine) return false; const l = R.zeitListe(S).map(x => x.k); S.bekannt = S.bekannt.filter(k => l.includes(k));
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
    const d = el('div', z.ernst ? 'ernst' : ''); d.append(buehne({ ort: z.ort, jahr: S.jahr, ernst: z.ernst, haus: S.haus, dinge: S.dinge, firma: firmaBild(), deko: z.deko, leute: leuteBilder(z) }, true));
    const t = el('div', 'text'), iz = inzwischen(); if (iz) t.append(iz); if (z.bogen) t.append(el('div', 'bogen', `${z.bogen.em} ${z.bogen.traum ? 'Dein Traum: ' : ''}${z.bogen.n}`)); t.append(el('p', '', z.text)); const k = el('div', 'knoepfe');
    z.antw.forEach(a => k.append(knopf(a.t, '', () => {
      vorher = JSON.stringify(S); const vorBild = bild.b, r = R.antworten(S, a.i); S.letzte = S.jahr; S.chronBis = S.chron.length; delete S.satz; erg = { ...r, bogen: z.bogen, ernst: z.ernst, wahl: a.t, bild: { ...vorBild, leute: vorBild.leute.map(m => ({ ...m, stimmung: z.ernst ? 'ernst' : r.gut === false ? 'normal' : 'froh' })) } }; sichern(); zeigen();
    }, a.chance ? (a.chance.wert ? `${WERTN[a.chance.wert]}: ` : 'Glück: ') + (S.karten && S.karten.siebter ? `🔮 ${Math.round(a.chance.p * 100)} %` : wieGut(a.chance.p)) : '')));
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
    const d = el('div'); d.append(buehne({ ort: 'siedlung', jahr: S.jahr, haus: S.haus, dinge: S.dinge, leute: fam.map(m => ({ ...m, stimmung: S.ich.gluck > 60 ? 'froh' : 'normal' })) }, true));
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
      f.erinn.slice(-2).forEach(e => m.append(el('q', '', `💭 ${R.ERINN[e.k]} (${e.j})`)));
      if (!klein) { const w = el('div', 'tut'), tu = (n, a) => { const b = el('button', '', n); b.disabled = !rest; b.onclick = () => { meld = R.mitPerson(S, f.id, a) || ''; sichern(); zeigen(); }; w.append(b); }; tu('Zeit verbringen', 'zeit'); tu(`Schenken (${geldText(8 * R.fak(S.jahr))})`, 'geschenk'); if (f.bez < 45) tu('Aussprechen', 'aussprechen'); m.append(w); }
      s.append(m); requestAnimationFrame(() => B.kopf(c, figBild(f)));
    }); inhalt.append(s);
  }

  // ---- Arbeit und eigener Betrieb ----
  const zeileIn = s => (em, n, k, e, f, aus) => { const b = el(f ? 'button' : 'div', 'reihe'), t = el('div', '', n); if (k) t.append(el('small', '', k)); b.append(el('u', '', em), t); if (e) b.append(el('em', '', e)); if (f) { b.onclick = f; b.disabled = !!aus; } s.append(b); return b; };
  const meldung = s => { if (meld) { s.append(el('div', 'meld', meld)); meld = ''; } }, fertig = t => { if (t) meld = t; sichern(); zeigen(); };
  const leiste = v => { const l = el('i', 'leiste'); l.style.setProperty('--w', v + '%'); return l; };
  const uebrig = l => '+' + geldText(l * .05);
  let kuendigen = false;
  function arbeit() {
    const s = el('div'), seite = el('div', 'seite'), a = R.alter(S), F = S.firma; if (F) s.append(buehne({ ort: 'betrieb', jahr: S.jahr, firma: firmaBild(), leute: [ichBild()].concat(F.team.filter(i => R.lebt(S, i)).slice(0, 4).map(i => figBild(S.figs[i]))).map(m => ({ ...m, stimmung: F.letzter >= 0 ? 'froh' : 'ernst' })) }));
    s.append(seite); seite.append(el('h1', '', 'Arbeit')); meldung(seite); const zeile = zeileIn(seite);
    if (F) betrieb(seite, zeile, F);
    if (S.job !== 'selbst') { if (F) seite.append(el('h2', '', 'Deine Stelle'));
      if (S.job) { zeile(R.JOBS[S.job].em, R.titel(S), `Lohn ${geldText(R.lohn(S) * R.fak(S.jahr))}, davon bleibt übrig:`, uebrig(R.lohn(S) * R.fak(S.jahr)) + '/Jahr'); seite.append(el('p', 'knapp', 'Ansehen im Beruf'), leiste(S.lei));
        if (R.kannAufsteigen(S)) zeile('📈', 'Nach Beförderung fragen', S.gefragt ? 'Dieses Jahr schon gefragt' : S.lei > 70 ? 'Deine Karten sind gut' : S.lei > 45 ? 'Könnte klappen' : 'Häng dich erst ma rein', '', () => fertig(R.befoerderungFragen(S) ? `Et hat geklappt! Du bist getz ${R.titel(S)}.` : '„Nächstes Jahr vielleicht“, sagt der Chef. Dat hat er letztes Jahr auch gesagt.'), S.gefragt); else if (R.JOBS[S.job].sperre && S.stufe === R.JOBS[S.job].sperre[0] - 1) seite.append(el('p', '', 'Für den nächsten Posten brauchst du die Bergschule. Klugheit hilft.')); }
      else seite.append(el('p', '', a < 14 ? 'Erst ma groß werden.' : S.f.rente !== undefined ? 'Verdient is verdient. Du kriegst Rente.' : 'Grad keine Stelle. Schau dich um.')); }
    if (!F && a >= 18) { const d = el('details'); d.append(el('summary', '', '🏪 Wat Eigenes aufmachen'), el('p', '', 'Dein eigener Chef sein. Nebenbei bringt et weniger, is aber sicherer. Der Betrieb bleibt inne Familie.')); const z = zeileIn(d); R.firmaSorten(S).forEach(k => { const D = R.FIRMEN[k], p = R.firmaPreis(S, k), arm = S.geld < p, b = z(D[0], D[1], `Hilft: ${WERTN[D[5]]} (${S.ich[D[5]] > 60 ? 'liegt dir' : S.ich[D[5]] > 40 ? 'geht schon' : 'wird schwer'})`, geldText(p), () => { const w = b.nextSibling; if (w && w.classList.contains('zwei')) { w.remove(); return; } d.querySelectorAll('.zwei').forEach(x => x.remove()); const q = el('div', 'zwei'); q.append(knopf('Volle Kraft', '', () => { if (R.firmaGruenden(S, k, true)) fertig(`${S.firma.name} is eröffnet!`); }), knopf('Nebenbei', '', () => { if (R.firmaGruenden(S, k, false)) fertig(`${S.firma.name} is eröffnet! Nach Feierabend.`); })); b.after(q); }, arm); }); seite.append(d); }
    const l = a >= 14 && S.f.rente === undefined && a < 66 && !(a < 18 && S.f.gymnasium !== undefined) ? R.wechselListe(S) : []; if (l.length) { const d = el('details'); d.append(el('summary', '', S.job === 'selbst' ? 'Zurück in ne Anstellung (Betrieb läuft nebenbei)' : S.job ? 'Andere Stelle suchen' : 'Stelle suchen')); const z = zeileIn(d); l.forEach(x => z(x.em, x.n, `${R.JOBS[x.k].n} · bleibt übrig pro Jahr:`, uebrig(x.lohn), () => fertig(R.wechseln(S, x.k) ? `Neuer Anfang: ${R.titel(S)}!` : ''), S.gefragt)); seite.append(d); }
    inhalt.append(s);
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
    s.append(el('h2', '', 'Zuhause')); zeile('🏠', R.HAEUSER[S.haus][0], a < 18 ? 'Bei deinen Eltern' : ''); const hp = R.hausPreis(S); if (hp && a >= 18) zeile('🔑', 'Umziehen: ' + R.HAEUSER[S.haus + 1][0], S.geld < hp ? 'Da musst du noch für sparen' : 'Dat Geld reicht!', geldText(hp), () => fertig(R.hausKaufen(S) ? `Willkommen zu Hause: ${R.HAEUSER[S.haus][0]}!` : ''), S.geld < hp);
    if (a >= 14) { s.append(el('h2', '', 'Sich wat gönnen')); R.dingListe(S).forEach(x => zeile(x.em, x.n, '', geldText(x.p), () => { const r = R.dingKaufen(S, x.k); fertig(r ? `${x.n}: ${r.map(y => y.t).join(', ')}` : ''); }, S.geld < x.p)); if (S.dinge.length) s.append(el('p', '', 'Dat hast du schon: ' + S.dinge.map(k => R.DINGE[k][0] + ' ' + R.DINGE[k][1]).join(', '))); }
    inhalt.append(s);
  }

  // ---- Familie ----
  const chronZeile = c => { const z = el('div', 'zeile' + (c.tod ? ' tod' : '') + (c.gold ? ' gold' : '')); z.append(el('b', '', String(c.j)), el('span', '', c.t)); return z; };
  function chronik() {
    const s = el('div', 'seite'); s.append(el('h1', '', `Familie ${S.ich.nach}`), el('p', '', `Generation ${S.gen + 1}. ${S.omma ? 'Omma kann noch einmal wat anders erzählen.' : 'Omma hat für dieses Leben schon wat anders erzählt.'}`));
    const kids = R.erben(JSON.parse(JSON.stringify(S))).filter(k => k.id !== 'erbe' && k.alter >= 6);
    if (kids.length && !erg && S.phase !== 'tod') { const d = el('details'); d.append(el('summary', '', 'Ab hier als dein Kind weiterspielen'), el('p', '', 'Du bleibst als Elternteil dabei, aber die Entscheidungen trifft ab getz die nächste Generation. Dat geht nich zurück.')); kids.forEach(k => d.append(erbeKnopf(k, true))); s.append(d); }
    const T = S.traum && BOGEN[S.traum.id], offen = Object.keys(S.bogen || {}).filter(k => !BOGEN[k].traum && S.bogen[k].k); if (T || offen.length) { s.append(el('h2', '', 'Wat dich umtreibt')); const z = zeileIn(s); if (T) z(T.em, T.n, S.traum.wahr ? `Erfüllt, ${S.traum.wahr}!` : S.traum.aus ? 'Geplatzt. Vielleicht schafft et die nächste Generation' : 'Dein Lebenstraum. Da kommt noch wat'); offen.forEach(k => z(BOGEN[k].em, BOGEN[k].n, 'Noch nich zu Ende')); }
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

  document.querySelectorAll('#tabs button').forEach(b => b.onclick = () => { tab = b.dataset.t; meld = ''; sicher = kuendigen = false; zeigen(); });
  new ResizeObserver(() => { if (bild) bild.fertig = 0; }).observe(inhalt);
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  if (/[?&]test/.test(location.search)) window.POTT = { get S() { return S; }, set S(x) { S = x; erg = null; tab = 'leben'; zeigen(); }, zeigen };
  zeigen();
})();

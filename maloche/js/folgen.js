// Kapitel mit Zielen, Weichen mit Spätfolgen, Absturz und Aufstieg. Szenen dazu: szenen-weichen.js
(function (root) {
  const R = root.REGELN, { aus, zwischen, wirke, klemm } = R.intern, rnd = () => R.zufall(), lebt = R.lebt, alter = R.alter;
  const gold = (S, t) => S.chron.push({ j: S.jahr, t, gold: 1 });

  // ---- Wo stehst du? Alles, wat du hast, in Mark von 1900 ----
  function vermoegen(S) { let v = S.geld / R.fak(S.jahr) + (R.HAEUSER[S.haus] || [0, 0])[1] * .7; for (const h of S.immo || []) v += root.SYS.immoWert(S, h) / R.fak(S.jahr); if (S.firma) v += R.firmaWert(S) / R.fak(S.jahr); return Math.round(v); }
  const STAND = [['🕳️', 'Ganz unten'], ['🥔', 'Knapp bei Kasse'], ['🙂', 'Kommt klar'], ['👍', 'Gut dabei'], ['🎩', 'Oben'], ['👑', 'Ganz oben']], GRENZE = [30, 320, 1300, 3400, 9000];
  function stand(S) { if (S.fall && S.fall.st > 1) return 0; const v = vermoegen(S); if (v < -60) return 0; let i = 1 + GRENZE.slice(1).filter(g => v >= g).length; if (S.fall) i = Math.min(i, 2); return Math.min(5, i); }

  // ---- Kapitel ----
  const KAP = [[0, 'Kindheit', '🪁', 'Alles is groß. Außer dir.'], [13, 'Jugend', '🔥', 'Getz wird et ernst. Oder peinlich. Meistens beides.'], [21, 'Aufbruch', '🚀', 'Die Welt is offen. Die Tür klemmt noch ein bisschen.'], [35, 'Mitte', '⚙️', 'Getz zeigt sich, wat du gebaut hast.'], [55, 'Spätlese', '🍂', 'Du weißt getz, wie et geht. Deine Knie auch.'], [70, 'Abend', '🌅', 'Kaffee, Kuchen und die ganz großen Fragen.']];
  const kapVon = a => KAP.reduce((m, k, i) => a >= k[0] ? i : m, 0);
  const kk = S => R.kinder(S).filter(k => k.lebt), schnitt = l => l.length ? l.reduce((a, k) => a + (k.fort ? 0 : k.bez), 0) / l.length : 0, p01 = (x, z) => Math.max(0, Math.min(1, x / z));
  // Ziel: [Emoji, Name, Satz, ab Kapitel, bis Kapitel, Fortschritt 0–1, darf auftauchen]
  const ZIEL = {
    schlau: ['🦉', 'Schlau werden', 'Klugheit auf 60', 1, 1, S => p01(S.ich.klug, 60)], stark: ['💪', 'Stark werden', 'Kraft auf 60', 1, 1, S => p01(S.ich.kraft, 60)], beliebt: ['😏', 'Alle um den Finger wickeln', 'Charme auf 60', 1, 1, S => p01(S.ich.charme, 60)], furchtlos: ['🦁', 'Vor nix mehr Angst haben', 'Mut auf 60', 1, 1, S => p01(S.ich.mut, 60)], blutsbruder: ['🤝', 'Einen Freund fürs Leben', 'Bester Freund ganz eng', 1, 1, S => lebt(S, 'freund') ? p01(S.figs.freund.bez, 72) : 0, S => lebt(S, 'freund')], erstesgeld: ['🪙', 'Dat erste eigene Geld', 'Et muss für ein halbes Jahr reichen', 1, 1, S => p01(S.geld / R.fak(S.jahr), 45)],
    karriere: ['🪜', 'Aufsteigen', 'Zwei Stufen hoch im Beruf', 2, 2, S => p01(S.job && S.job !== 'selbst' ? S.stufe : 0, 2), S => S.job !== 'selbst'], liebe: ['💛', 'Die große Liebe', 'Verheiratet und glücklich damit', 2, 2, S => lebt(S, 'partner') ? .35 + (S.f.verheiratet !== undefined ? .3 : 0) + .35 * p01(S.figs.partner.bez, 62) : 0], laden: ['🏪', 'Wat Eigenes', 'Ein Betrieb, der wächst', 2, 3, S => S.firma ? .5 + .5 * p01(S.firma.stufe, S.kap && S.kap.i > 2 ? 3 : 1) : 0], nest: ['🏠', 'Ein eigenes Dach', 'Eigenes Haus', 2, 2, S => p01(S.haus, 2), S => S.haus < 2], polster: ['💰', 'Raus aus dem Kleinkram', 'Mindestens „Gut dabei“', 2, 2, S => p01(vermoegen(S), GRENZE[2]), S => stand(S) < 3], kinder: ['🍼', 'Ne ganze Bande', 'Zwei Kinder', 2, 2, S => p01(kk(S).length, 2), S => kk(S).length < 2],
    spitze: ['🏔️', 'An die Spitze', 'Ganz oben im Beruf', 3, 3, S => S.job && S.job !== 'selbst' && R.JOBS[S.job] ? p01(S.stufe, R.JOBS[S.job].st.length - 1) : 0, S => S.job && S.job !== 'selbst'], reich: ['👑', 'Richtig reich', 'Mindestens „Oben“', 3, 4, S => p01(vermoegen(S), GRENZE[3]), S => stand(S) < 4], herzen: ['👨‍👩‍👧', 'Kinder, die gern kommen', 'Ein gutes Verhältnis zu allen', 3, 4, S => p01(schnitt(kk(S)), 62), S => kk(S).length], viertel: ['🏘️', 'Dat Viertel im Rücken', 'Ruf auf 55', 3, 4, S => p01(S.ruf, 55)], strasse: ['🔑', 'Die halbe Straße', 'Drei Häuser', 3, 4, S => p01((S.immo || []).length, 3), S => (S.immo || []).length < 3], treu: ['💍', 'Zusammen bleiben', 'Die Liebe übersteht dat alles', 3, 3, S => lebt(S, 'partner') ? p01(S.figs.partner.bez, 58) : 0, S => lebt(S, 'partner')],
    frieden: ['🕊️', 'Mit allen im Reinen', 'Kein Streit, keiner weg, kein Geheimnis', 4, 4, S => 1 - Math.min(1, (S.streit ? .4 : 0) + (S.geh || []).length * .25 + Object.values(S.figs).filter(f => f.rolle === 'kind' && f.lebt && f.fort).length * .4)], fit: ['🚲', 'Fit bleiben', 'Gesundheit über 50', 4, 4, S => p01(S.ich.gesund, 50)], glueck: ['☀️', 'Einfach glücklich sein', 'Glück auf 65', 4, 4, S => p01(S.ich.gluck, 65)],
    raus: ['🪜', 'Wieder hochkommen', 'Raus ausm Loch und nie zurück', 1, 5, S => S.fall ? .1 : p01(vermoegen(S) + 60, 180), S => S.fall || S.geld < 0], uralt: ['🎂', 'Die Neunzig knacken', 'Einfach weiteratmen', 5, 5, S => p01(alter(S) - 60, 30)], lachen: ['😄', 'Mit nem Lachen gehen', 'Glück über 60 am Schluss', 5, 5, S => p01(S.ich.gluck, 60)], erbe: ['🎁', 'Wat hinterlassen', 'Mindestens „Gut dabei“', 5, 5, S => p01(vermoegen(S), GRENZE[2])]
  };
  const STAERKE = { gluecksgriff: ['🍀', 'Glückliches Händchen', 'Wat schiefgehen kann, geht öfter gut'], dickfell: ['🛡️', 'Dickes Fell', 'Schläge aufs Glück tun nur halb so weh'], sparfuchs: ['🦊', 'Sparfuchs', 'Et bleibt immer wat mehr übrig'], zaeh: ['🌵', 'Nich kleinzukriegen', 'Dein Körper macht länger mit'], bindung: ['🧲', 'Menschenfänger', 'Nähe hält länger'], name: ['📯', 'Ein Name, den man kennt', 'Guter Ruf wächst schneller'], phoenix: ['🔥', 'Wieder aufgestanden', 'Wer ma unten war, hat vor nix mehr Angst'] };
  const NARBE = { misstrau: ['🧊', 'Misstrauisch', 'Nähe wächst langsamer'], unruhe: ['🌧️', 'Unruhig', 'Dat Glück bleibt nie ganz'], zweifel: ['🫥', 'Zweifel', 'Wat klappen könnte, klappt seltener'] };
  const hat = (S, k) => (S.staerken || []).includes(k), narbe = (S, k) => (S.narben || []).includes(k);
  function ziele(S) { const i = S.kap.i, l = Object.keys(ZIEL).filter(k => { const z = ZIEL[k]; return i >= z[3] && i <= z[4] && (!z[6] || z[6](S)) && z[5](S) < .97; }), o = []; if (l.includes('raus')) o.push('raus'); while (o.length < 3 && l.length) { const k = aus(l); l.splice(l.indexOf(k), 1); if (!o.includes(k)) o.push(k); } return o; }
  const messen = (S, still) => ({ v: vermoegen(S), st: stand(S), gluck: Math.round(S.ich.gluck), ruf: Math.round(S.ruf) });
  // Kapitelwechsel: S.kapKarte wird angezeigt, bis ein neues Ziel gewählt is
  function kapitelJahr(S) {
    const i = kapVon(alter(S)); if (!S.kap) { S.kap = { i, von: S.jahr, m: messen(S) }; if (i > 0) karte(S, null); return; } if (i <= S.kap.i) return;
    const alt = S.kap, Z = alt.ziel && ZIEL[alt.ziel], f = Z ? Z[5](S) : 0, erg = Z ? { k: alt.ziel, ok: f >= .97, f } : null, m = messen(S); let lohn = null, wunde = null;
    if (erg && erg.ok) { const l = Object.keys(STAERKE).filter(k => k !== 'phoenix' && !hat(S, k)); lohn = [aus(l), aus(l)].filter((x, n, q) => x && q.indexOf(x) === n); if (lohn.length < 2) { const r = l.filter(x => !lohn.includes(x)); if (r.length) lohn.push(aus(r)); } S.ich.gluck = klemm(S.ich.gluck + 8); gold(S, `Ziel erreicht: ${Z[1]}.`); if (S.saga) S.saga.ziele++; }
    else if (erg) { S.ich.gluck = klemm(S.ich.gluck - (f < .5 ? 12 : 5)); S.chron.push({ j: S.jahr, t: `Ziel verfehlt: ${Z[1]}.` }); if (f < .5) { const l = Object.keys(NARBE).filter(k => !narbe(S, k)); if (l.length) { wunde = aus(l); (S.narben = S.narben || []).push(wunde); } } }
    S.kap = { i, von: S.jahr, m }; karte(S, { i: alt.i, von: alt.von, erg, lohn, wunde, vor: alt.m, nach: m, momente: (S.gross || []).filter(x => x.j >= alt.von).slice(-3) });
  }
  function karte(S, alt) { S.kapKarte = { i: S.kap.i, alt, ziele: ziele(S) }; }
  function kapitelWaehlen(S, ziel, staerke) { if (!S.kapKarte) return; if (staerke && !hat(S, staerke)) (S.staerken = S.staerken || []).push(staerke); S.kap.ziel = ziel; delete S.kapKarte; }
  const fortschritt = S => S.kap && S.kap.ziel ? ZIEL[S.kap.ziel][5](S) : 0;

  // ---- Absturz: 1 et wird eng, 2 Wohnung weg, 3 auf der Straße ----
  const FALL = ['', 'Et wird eng', 'Alles verpfändet', 'Auf der Straße'];
  function fallen(S, st, grund) {
    const alt = S.fall ? S.fall.st : 0; if (st <= 0) { if (S.fall) { const tief = S.fall.tief; S.fall = null; S.ich.gluck = klemm(S.ich.gluck + 14); if (S.geld < 0) S.geld = Math.round(10 * R.fak(S.jahr)); gold(S, 'Wieder auf den Beinen.'); if (tief > 1 && !hat(S, 'phoenix')) (S.staerken = S.staerken || []).push('phoenix'); S.fallRuhe = S.jahr + 8; } return; }
    S.fall = { ...(S.fall || { von: S.jahr, tief: st }), st, grund: grund || (S.fall || {}).grund || 'schulden', ab: S.jahr }; S.fall.tief = Math.max(S.fall.tief, st);
    if (st > 1 && alt < 2) { S.haus = 0; S.immo = []; S.dinge = []; if (S.firma) R.intern.firmaWeg(S, 'geht pleite'); if (S.geld > 0) S.geld = 0; gold(S, 'Alles verpfändet. Haus weg, Möbel weg.'); }
    if (st > 2 && alt < 3) { if (S.job) { R.intern.merkeJob(S); S.job = null; S.stufe = 0; } S.geld = 0; gold(S, `${S.ich.name} schläft auf der Straße.`); }
  }
  const armsein = S => !!S.fall && S.fall.st > 2;
  // Auf der Straße gibt et keine Szenen mit Sofa und Chef
  const OFFEN = ['strasse', 'park', 'bahnhof', 'kneipe', 'bude', 'nacht', 'amt', 'arzt', 'kirche', 'friedhof', 'kirmes', 'feld'];
  // Welche Weiche dran is, wird vorher ausgesucht: am liebsten eine, die die Familie noch nie hatte
  function weiche(S, gr) { const W = S.weiche || (S.weiche = {}); if (!W[gr]) { const l = root.SZENEN.filter(z => z.gr === gr && S.gesehen[z.id + '*'] === undefined), alt = z => (S.alt || {})[z.id + '*'] || 0; if (!l.length) return ''; const m = Math.min(...l.map(alt)), v = z => root.WECHSEL ? Math.min(4, root.WECHSEL.vorher(S, z.id)) : 0, L = l.filter(z => alt(z) === m), mv = Math.max(...L.map(v)); W[gr] = aus(L.filter(z => v(z) === mv)).id; } return W[gr]; }
  function sperrt(S, z) { if (z.gross && !armsein(S)) { if (S.gesehen[z.id + '*'] !== undefined) return true; if (weiche(S, z.gr) !== z.id && alter(S) < z.a[0] + (z.a[1] - z.a[0]) * .6) return true; } if (z.fall && !S.fall) return true; if (!armsein(S) || z.fall || z.folge) return false; return !!z.gross || !OFFEN.includes(z.o) || z.firma || /^(la_|r_|u_|freundtreffen|liebe|jobsuche)/.test(z.gr || z.id) || z.w.includes('kind') || z.w.includes('partner'); }

  // ---- Jahr ----
  function grundglueck(S) {
    const a = alter(S); if (a < 18) return 60 + (lebt(S, 'mutter') ? 3 : -6) + (lebt(S, 'freund') ? (S.figs.freund.bez - 50) * .12 : -5); const p = lebt(S, 'partner') ? (S.figs.partner.bez - 46) * .26 : a > 27 ? -5 : 0, l = kk(S);
    return 47 + p + (l.length ? (schnitt(l) - 48) * .14 : 0) + (S.job ? 3 : a < 63 ? -7 : 2) + [-14, -5, 1, 5, 7, 8][stand(S)] + (S.geld < 0 ? -7 : 0) + (S.ich.gesund < 35 ? -7 : 0) + S.ruf * .05 + (narbe(S, 'unruhe') ? -7 : 0) + (S.fall ? -7 * S.fall.st : 0) + (S.knast ? -14 : 0);
  }
  function jahr(S) {
    const a = alter(S), I = S.ich; I.gluck = klemm(I.gluck + (grundglueck(S) - I.gluck) * .24);
    if (a > 20) for (const k of ['klug', 'kraft', 'charme', 'mut']) if (I[k] > 52) I[k] = klemm(I[k] - (I[k] - 46) * .02); if (hat(S, 'zaeh')) I.gesund = klemm(I.gesund + .5); S.ruf = klemm(S.ruf * .985, -100, 100);
    if (hat(S, 'sparfuchs') && S.job && !S.knast) S.geld += Math.round(14 * R.fak(S.jahr)); if (hat(S, 'bindung')) for (const i of ['partner', 'freund']) if (lebt(S, i)) S.figs[i].bez = klemm(S.figs[i].bez + 1);
    // Absturz
    if (!S.knast && a >= 19) { S.minus = S.geld < -25 * R.fak(S.jahr) ? (S.minus || 0) + 1 : 0; S.leer = I.gluck < 30 ? (S.leer || 0) + 1 : 0; if (!S.fall && S.jahr >= (S.fallRuhe || 0)) { if (S.minus > 1) fallen(S, 1, 'schulden'); else if (S.leer > 1) fallen(S, 1, 'leer'); } }
    if (S.fall && !S.knast) { I.gesund = klemm(I.gesund - [0, .5, 1.5, 4][S.fall.st]); if (S.fall.st > 1 && lebt(S, 'partner')) S.figs.partner.bez = klemm(S.figs.partner.bez - 4); if (S.fall.st === 3 && S.jahr - S.fall.ab > 5) fallen(S, 2); }
    // Stand hat sich verändert?
    const st = stand(S); if (S.standAlt === undefined) S.standAlt = st; else if (st !== S.standAlt && a > 17) { S.standZeit = (S.standZeit || 0) + 1; if (S.standZeit > 1 || Math.abs(st - S.standAlt) > 1) { (S.neu = S.neu || []).push({ j: S.jahr, em: st > S.standAlt ? '📈' : '📉', t: st > S.standAlt ? `Et geht aufwärts! Du bist getz: ${STAND[st][1]}.` : `Et geht bergab. Du bist getz: ${STAND[st][1]}.`, g: 3 }); S.standAlt = st; S.standZeit = 0; } } else S.standZeit = 0;
    kapitelJahr(S); if (root.SAGA) root.SAGA.jahr(S);
  }
  function sysWirke(S, w, z) {
    let m;
    if ((m = w.match(/^sp\.(\w+?):(\d+)$/))) { (S.spaeter = S.spaeter || []).push({ id: m[1], ab: S.jahr + +m[2] + zwischen(0, 2) }); z('🕰️ Dat kommt noch ma zurück', null); }
    else if ((m = w.match(/^gx(\d+)$/))) { const alt = S.geld; if (alt > 0) { S.geld = Math.round(alt * m[1] / 100); z(+m[1] < 100 ? (+m[1] ? `Dein Geld: ${m[1]} % davon übrig` : 'Dein ganzes Geld is weg') : `Dein Geld mal ${(m[1] / 100).toLocaleString('de-DE')}`, +m[1] > 100); } }
    else if ((m = w.match(/^wg\.(\w+)$/))) (S.wege = S.wege || {})[m[1]] = S.jahr;
    else if ((m = w.match(/^nie\.(\w+)$/))) { (S.nie = S.nie || {})[m[1]] = S.jahr; z(`🚪 Tür zu für immer: ${{ arzt: 'Medizin', politik: 'Politik', polizei: 'Polizei', amt: 'Ämter', schule: 'Studium', sport: 'schwere Arbeit' }[m[1]] || m[1]}`, false); }
    else if ((m = w.match(/^fall([+-]?\d)$/))) { const n = m[1][0] === '+' || m[1][0] === '-' ? (S.fall ? S.fall.st : 0) + +m[1] : +m[1]; const vor = S.fall ? S.fall.st : 0; fallen(S, Math.min(3, n)); const nach = S.fall ? S.fall.st : 0; z(nach ? `${nach > vor ? '📉' : '📈'} ${FALL[nach]}` : '📈 Wieder auf den Beinen', nach < vor); }
    else if ((m = w.match(/^narbe\.(\w+)$/))) { if (!narbe(S, m[1])) (S.narben = S.narben || []).push(m[1]); z(`${NARBE[m[1]][0]} Bleibt: ${NARBE[m[1]][1]}`, false); }
    else if ((m = w.match(/^kann\.(\w+)$/))) { if (!hat(S, m[1])) (S.staerken = S.staerken || []).push(m[1]); z(`${STAERKE[m[1]][0]} Für immer: ${STAERKE[m[1]][1]}`, true); }
    else if (w === 'spitze') { if (S.job && R.JOBS[S.job]) { S.stufe = R.JOBS[S.job].st.length - 1; S.lei = 60; z(`Ganz oben: ${R.titel(S)}`, true); gold(S, `${S.ich.name} is ganz oben: ${R.titel(S)}.`); } }
    else return false; return true;
  }
  const chancePlus = (S, wert) => (hat(S, 'gluecksgriff') ? .08 : 0) + (hat(S, 'phoenix') && wert === 'mut' ? .14 : 0) - (narbe(S, 'zweifel') ? .06 : 0);
  const fristig = (S, id) => (S.spaeter || []).some(x => x.id === id && S.jahr >= x.ab);
  function nachSzene(S, z, wahl, gut) { if (z.folge) S.spaeter = (S.spaeter || []).filter(x => x.id !== z.id); if (z.gross && S.weiche) delete S.weiche[z.gr]; if (z.gross || z.folge) (S.gross = S.gross || []).push({ j: S.jahr, t: wahl.split('¦')[0], gut }); }
  function erbe(S, N) { delete N.kap; delete N.kapKarte; const i = kapVon(alter(N)); N.kap = { i, von: N.jahr, m: messen(N) }; karte(N, null); if (S.fall && S.fall.st > 1) { N.haus = 0; } if (root.SAGA) root.SAGA.erbe(S, N); }
  const nachruf = S => [[armsein(S), 'Zuletzt war die Bank im Park zu Hause'], [hat(S, 'phoenix') && stand(S) > 3, 'Ganz unten gewesen, ganz oben gestorben'], [stand(S) === 5, 'Von hier oben sieht man bis Holland'], [hat(S, 'phoenix'), 'Zweimal gefallen, dreimal aufgestanden']];

  root.FOLGEN = { KAP, ZIEL, STAERKE, NARBE, STAND, FALL, vermoegen, stand, ziele, kapitelWaehlen, fortschritt, jahr, wirke: sysWirke, sperrt, chancePlus, fristig, nachSzene, erbe, nachruf, hat, narbe, fallen, armsein };
  if (typeof module !== 'undefined') module.exports = root.FOLGEN;
})(typeof window !== 'undefined' ? window : globalThis);

// Lebensaufträge: ein großer für die ganze Familie, ein kleiner für jedes Leben. Freiwillig. Geschaffte landen für immer inner Sammlung (pottblut_meta).
(function (root) {
  const R = root.REGELN, F = root.FOLGEN, SA = root.SAGA, rnd = () => R.zufall(), alter = R.alter, lebt = R.lebt;
  const p = (x, z) => Math.max(0, Math.min(1, x / z)), kk = S => R.kinder(S).filter(k => k.lebt), fam = S => Object.keys(S.fam), konto = S => S.figs.freund && S.figs.freund.ku ? S.figs.freund.ku.konto : 0;
  const kurz = S => (S.erste || 1890) >= 1930, lang = S => !S.einzel, orte = S => fam(S).filter(k => /^v_/.test(k)).length + ['bolzplatz', 'linde', 'museum'].filter(k => S.fam[k] !== undefined).length, wahr = S => fam(S).filter(k => /^wahr_/.test(k)).length;
  const krumm = S => !!S.unter || S.fam.gesessen !== undefined, rissJetzt = S => (S.riss || []).some(x => x.gen === S.gen) || !!S.streit, oben = S => S.job && S.job !== 'selbst' && R.JOBS[S.job] ? p(S.stufe, R.JOBS[S.job].st.length - 1) : 0;
  const log = S => S.auftrag.log, alle = (S, f) => log(S).leben.every(f);
  // Der Beruf, den man in diesem Leben am längsten hatte (zählt ab fünf Jahren)
  const haupt = S => { const l = Object.entries((S.auftrag && S.auftrag.jobs) || {}).sort((a, b) => b[1] - a[1])[0]; return l && l[1] >= 5 ? l[0] : ''; };
  // [Emoji, Name, Satz (Text oder Funktion), Grubengold, Fortschritt 0–1, Stand als Text, { darf, kaputt, ende: erst am Schluss gewertet }]
  const LEBEN = {
    schluessel: ['🔑', 'Ein Bund voller Schlüssel', 'Fünf Häuser besitzen, in einem Leben', 2, S => p((S.immo || []).length, 5), S => `${(S.immo || []).length} von 5 Häusern`, { darf: S => (S.immo || []).length < 2 }],
    meister: ['🪜', 'Ganz nach oben', 'Den höchsten Posten in deinem Beruf kriegen', 2, oben, S => S.job && S.job !== 'selbst' ? `Getz: ${R.titel(S)}` : 'Grad ohne Stelle', { darf: S => oben(S) < .7 }],
    laden: ['🏪', 'Vom Bauchladen zum Betrieb', 'Nen eigenen Betrieb gründen und dreimal ausbauen', 2, S => S.firma ? .25 + .75 * p(S.firma.stufe, 3) : 0, S => S.firma ? `Ausbaustufe ${S.firma.stufe} von 3` : 'Noch kein Betrieb', { darf: S => !S.firma || S.firma.stufe < 2 }],
    mannschaft: ['👶', 'Volles Haus', 'Vier Kinder großziehen', 1, S => p(kk(S).length, 4), S => `${kk(S).length} von 4 Kindern`, { darf: S => alter(S) < 32 && kk(S).length < 3 }],
    traum: ['🌠', 'Kein Traum bleibt liegen', 'Deinen Lebenstraum wahr machen', 2, S => S.traum ? S.traum.wahr ? 1 : .3 : 0, S => S.traum ? S.traum.aus ? 'Geplatzt' : 'Der Traum läuft' : 'Du weißt noch nich, wovon du träumst', { darf: S => alter(S) < 45 && !(S.traum && (S.traum.wahr || S.traum.aus)), kaputt: S => !!(S.traum && S.traum.aus && !S.traum.wahr) }],
    plakat: ['🎤', 'Dein Name aufm Plakat', 'So berühmt werden, dat Fremde dich grüßen (Ruhm 45)', 3, S => S.ruhm ? p(S.ruhm.hoch, 45) : 0, S => S.ruhm ? `Ruhm ${Math.round(S.ruhm.hoch)} von 45` : 'Noch kennt dich keiner', { darf: S => alter(S) < 40 && !(S.ruhm && S.ruhm.hoch > 35) }],
    frieden: ['🕊️', 'Vom Feind zum Freund', 'Dich mit deinem Rivalen richtig gut verstehen', 2, S => lebt(S, 'rivale') ? p(S.figs.rivale.bez, 60) : 0, S => lebt(S, 'rivale') ? `Er heißt ${S.figs.rivale.name}` : 'Er lebt nich mehr', { darf: S => alter(S) < 50 && lebt(S, 'rivale') && S.figs.rivale.bez < 48, kaputt: S => alter(S) > 50 && !lebt(S, 'rivale') }],
    pech: ['🤝', 'Pech und Schwefel', 'Dein Kumpel geht für dich durchs Feuer', 2, S => lebt(S, 'freund') ? p(konto(S), 66) : 0, S => root.KUMPEL && lebt(S, 'freund') ? root.KUMPEL.band(root.KUMPEL.ku(S))[2] : 'Er lebt nich mehr', { darf: S => alter(S) < 50 && lebt(S, 'freund') && konto(S) < 45, kaputt: S => alter(S) > 50 && !lebt(S, 'freund') }],
    hochzeit: ['💍', 'Vierzig Jahre dieselbe Seite vom Bett', 'Vierzig Jahre mit demselben Menschen verheiratet sein', 2, S => S.f.verheiratet !== undefined && lebt(S, 'partner') ? p(S.jahr - S.f.verheiratet, 40) : 0, S => S.f.verheiratet !== undefined ? `${S.jahr - S.f.verheiratet} von 40 Jahren` : 'Noch nich verheiratet', { darf: S => alter(S) < 35 }],
    boss: ['🕶️', 'Chef unter Tage', 'Inne Unterwelt bis zum Boss aufsteigen', 3, S => S.unter && !S.unter.ruht ? p(S.unter.rang + 1, 5) : 0, S => S.unter && !S.unter.ruht ? `Rang ${S.unter.rang + 1} von 5` : 'Du bist noch nich drin', { darf: S => alter(S) < 40 && !(S.unter && S.unter.rang > 3) && S.job !== 'polizei' }],
    kurve: ['💙', 'Acht Ma VfL', 'Acht Geschichten mit dem VfL erleben', 2, (S, L) => p((S.vflz || 0) - L.vfl, 8), (S, L) => `${Math.max(0, (S.vflz || 0) - L.vfl)} von 8 Geschichten`, { darf: S => S.f.vfl !== undefined ? alter(S) < 40 : alter(S) < 7 && S.jahr > 1930, kaputt: S => S.f.vfl === undefined && alter(S) > 45 }],
    phoenix: ['🔥', 'Einmal ganz unten', 'Alles verlieren und danach wieder „Gut dabei“ sein', 3, (S, L) => L.tief ? .4 + .6 * p(S.fall ? 0 : F.stand(S), 3) : 0, (S, L) => L.tief ? 'Unten warst du. Getz wieder hoch' : 'Du bist noch nich tief genug gefallen', { darf: S => alter(S) < 50 }],
    kopf: ['🦉', 'Der klügste Kopf vonner Straße', 'Klugheit auf 85', 1, S => p(S.ich.klug, 85), S => `Klugheit ${Math.round(S.ich.klug)} von 85`, { darf: S => S.ich.klug < 65 }],
    neunzig: ['🎂', 'Neunzig Kerzen', 'Neunzig Jahre alt werden', 2, S => p(alter(S), 90), S => `${alter(S)} von 90 Jahren`, { darf: S => alter(S) < 60 && (2026 - S.ich.geb >= 90 || !!S.einzel) }],
    tisch: ['🍲', 'Alle am Tisch', 'Am Ende mindestens zwei Kinder, die alle gern kommen', 2, S => { const l = R.kinder(S).filter(k => k.lebt || k.fort); return l.length < 2 ? l.length * .25 : l.filter(k => k.lebt && !k.fort && k.bez >= 58).length / l.length; }, S => `${kk(S).filter(k => !k.fort && k.bez >= 58).length} von ${Math.max(2, R.kinder(S).length)} kommen gern`, { ende: 1, darf: S => alter(S) < 40 }],
    ruhe: ['🌿', 'Kein böses Wort', 'Am Ende mit keinem im Streit, auch nich mit Rivale und Kumpel', 2, S => (!rissJetzt(S) + (!lebt(S, 'rivale') || S.figs.rivale.bez >= 34) + (konto(S) >= 0) + (alter(S) >= 50)) / 4, S => rissJetzt(S) ? 'Et hängt der Haussegen schief' : konto(S) < 0 ? 'Mit dem Kumpel is wat' : lebt(S, 'rivale') && S.figs.rivale.bez < 34 ? 'Der Rivale kocht noch' : 'Bis getz is Ruhe', { ende: 1, darf: () => true }],
    lachen: ['😄', 'Mit nem Lachen im Gesicht', 'Am Ende Glück über 72', 2, S => alter(S) < 50 ? .5 * p(S.ich.gluck, 72) : p(S.ich.gluck, 72), S => `Glück ${Math.round(S.ich.gluck)} von 72`, { ende: 1, darf: () => true }],
    hemd: ['👕', 'Dat letzte Hemd hat keine Taschen', 'Arm sterben, aber mit Ruf über 60: alles verschenkt', 3, S => (p(S.ruf, 60) + (F.stand(S) < 2 ? 1 : 0)) / 2, S => `Ruf ${Math.round(S.ruf)}, ${F.stand(S) < 2 ? 'arm genug' : 'noch zu reich'}`, { ende: 1, darf: S => alter(S) < 40 }],
    ohnering: ['🎈', 'Frei wie ne Taube', 'Nie heiraten, sechzig werden und trotzdem glücklich sein (Glück 60)', 2, S => S.f.verheiratet !== undefined ? 0 : (p(alter(S), 60) + p(S.ich.gluck, 60)) / 2, S => `${alter(S)} Jahre, Glück ${Math.round(S.ich.gluck)}`, { ende: 1, darf: S => alter(S) < 25 && S.f.verheiratet === undefined, kaputt: S => S.f.verheiratet !== undefined }],
    stein: ['🪨', 'Einer Arbeit treu', 'Dreißig Jahre im selben Beruf, ohne Wechsel', 2, (S, L) => p(L.jobJ, 30), (S, L) => `${L.jobJ} von 30 Jahren`, { darf: S => alter(S) < 30, kaputt: (S, L) => alter(S) > 45 && L.jobJ < 8 }]
  };
  const gen = (S, a, b) => kurz(S) ? b : a;
  const FAMILIE = {
    sauber: ['💰', 'Sauber reich', 'Einmal ganz oben stehen, 👑, ohne ein einziges krummes Ding in der Familie', 7, S => p(Math.max(SAG(S).v, F.vermoegen(S)), 9000), S => `Höchster Stand bisher: ${F.STAND[Math.min(5, stufe(SAG(S).v))][1]}`, { darf: S => !krumm(S), kaputt: krumm }],
    bank: ['🕳️', 'Vonner Bank zur Villa', 'Einer landet auf der Straße. Danach steht die Familie ganz oben, 👑', 8, S => log(S).strasse ? .4 + .6 * p(log(S).vDanach || 0, 9000) : 0, S => log(S).strasse ? 'Unten wart ihr. Getz nach ganz oben' : 'Noch hat keiner auf der Bank geschlafen', { darf: () => true }],
    pate: ['🕵️', 'König unter Tage', 'Einer wird Boss vonner Unterwelt, und keiner aus der Familie sitzt je im Knast', 8, S => p(log(S).rang + (S.unter ? 1 : 0), 5), S => log(S).rang || S.unter ? `Höchster Rang: ${log(S).rang + 1} von 5` : 'Noch keiner unter Tage', { darf: S => S.fam.gesessen === undefined, kaputt: S => S.fam.gesessen !== undefined }],
    kumpel: ['🤝', 'Eine Freundschaft, viele Leben', S => `Die Freundschaft mit der Familie vom Kumpel hält ${gen(S, 'drei', 'zwei')} Generationen`, 6, S => p((S.fam.kugen || 1) - 1 + (konto(S) > 12 ? .4 : 0), gen(S, 3, 2) - 1), S => `${S.fam.kugen || 1} von ${gen(S, 3, 2)} Generationen`, { darf: S => lang(S) && (S.fam.kugen || 1) < gen(S, 3, 2) }],
    blau: ['💙', 'Blau-weißes Blut', 'Jede Generation wird VfL-Fan. Mindestens zwei', 5, S => p(log(S).leben.length + (S.f.vfl !== undefined ? 1 : 0), Math.max(2, log(S).leben.length + 1)), S => S.f.vfl !== undefined ? 'Du bist dabei' : 'Du musst noch Fan werden', { ende: 1, darf: S => lang(S) && (S.f.vfl !== undefined || alter(S) < 7), kaputt: S => !alle(S, l => l.vfl) }],
    viertel: ['🏘️', 'Die Seele vom Viertel', S => `${gen(S, 'Fünf', 'Vier')} Orte im Viertel retten oder aufbauen`, 6, S => p(orte(S), gen(S, 5, 4)), S => `${orte(S)} von ${gen(S, 5, 4)} Orten`, { darf: S => orte(S) < 3 && lang(S) }],
    licht: ['🕯️', 'Licht inne dunkle Zeit', 'Sechsmal Haltung zeigen, wenn et drauf ankommt', 7, S => p(SA.haltung(S), 6), S => `${SA.haltung(S)} von 6`, { darf: S => S.jahr < 1925 && lang(S) }],
    traeume: ['🌠', 'Traumfabrik', S => `${gen(S, 'Drei', 'Zwei')} verschiedene Lebensträume wahr machen`, 7, S => p(wahr(S), gen(S, 3, 2)), S => `${wahr(S)} von ${gen(S, 3, 2)} Träumen`, { darf: S => lang(S) && wahr(S) < 2 }],
    leder: ['🎂', 'Zäh wie Leder', 'Jeder von euch wird mindestens 70. Mindestens zwei Leben', 5, S => p(log(S).leben.length + (alter(S) >= 70 ? 1 : p(alter(S), 70) * .9), 2), S => log(S).leben.length ? `Bisher: ${log(S).leben.map(l => l.alter).join(', ')} Jahre` : 'Noch lebt der Erste', { ende: 1, darf: lang, kaputt: S => !alle(S, l => l.lebend || l.alter >= 70) }],
    bunt: ['🎨', 'Nich wie Vatter', S => `${gen(S, 'Drei', 'Zwei')} Generationen, jede mit nem andern Beruf`, 5, S => p(new Set(log(S).leben.map(l => l.job).concat(haupt(S) || []).filter(Boolean)).size, gen(S, 3, 2)), S => `Bisher: ${new Set(log(S).leben.map(l => l.job).concat(haupt(S) || []).filter(Boolean)).size} Berufe`, { darf: lang, kaputt: S => { const l = log(S).leben.map(x => x.job).filter(Boolean); return new Set(l).size < l.length; } }],
    ganz: ['🧵', 'Kein Riss', 'Bis 2026 kein einziger Bruch in der Familie', 6, S => p(S.jahr - S.auftrag.fam.von, 2026 - S.auftrag.fam.von), () => 'Bis getz halten alle zusammen', { ende: 1, darf: S => lang(S) && !(S.riss || []).length && !S.streit && S.jahr < 1990, kaputt: S => (S.riss || []).some(x => x.j >= S.auftrag.fam.von) }],
    monopoly: ['🎩', 'Die halbe Straße', 'Acht Häuser gleichzeitig besitzen', 6, S => p(log(S).haeuser, 8), S => `Höchstens ${log(S).haeuser} von 8 gleichzeitig`, { darf: () => true }],
    sterne: ['⭐', 'Glanz und Kohle', 'Bei der Abrechnung mindestens 24 Sterne', 6, S => S.abgerechnet ? p(S.abgerechnet.roh, 24) : p(S.jahr - S.auftrag.fam.von, 2026 - S.auftrag.fam.von) * .9, () => 'Zeigt sich erst ganz am Ende', { ende: 1, darf: S => S.jahr < 2000 }]
  };
  const SAG = S => S.saga || { v: 0 }, stufe = v => { let i = 1; for (const g of [320, 1300, 3400, 9000]) if (v >= g) i++; return i; };
  const von = (art, k) => (art === 'fam' ? FAMILIE : LEBEN)[k], satz = (S, art, k) => { const t = von(art, k)[2]; return typeof t === 'function' ? t(S) : t; };
  const auf = S => S.auftrag || (S.auftrag = {}), init = S => { const A = auf(S); A.log = A.log || { leben: [], rang: 0, haeuser: 0 }; return A; };
  const wert = (S, art) => { const X = S.auftrag[art]; return X ? von(art, X.k)[4](S, X) : 0; }, stand = (S, art) => von(art, S.auftrag[art].k)[5](S, S.auftrag[art]);

  // ---- Anbieten: drei, die gehen. Lieber welche, die noch inner Sammlung fehlen ----
  function karte(S) {
    if (S.aufKarte) return S.aufKarte; if (S.frei || S.abgerechnet || S.jahr > 2016 && !S.einzel) return null; const A = init(S), art = A.fam === undefined ? 'fam' : A.leb === undefined && alter(S) < 55 ? 'leb' : null; if (!art) return null;
    const m = SA.meta(), T = art === 'fam' ? FAMILIE : LEBEN, zu = A.dran || [], l = Object.keys(T).filter(k => T[k][6].darf(S) && !zu.includes(k)), g = k => ((m.auftrag || {})[k] ? .35 : 1) * ((m.aufAlt || []).includes(k) ? .4 : 1), o = [];
    while (o.length < 3 && l.length) { let r = rnd() * l.reduce((a, k) => a + g(k), 0), i = 0; while ((r -= g(l[i])) > 0 && i < l.length - 1) i++; o.push(l.splice(i, 1)[0]); } if (!o.length) { A[art] = null; return karte(S); }
    m.aufAlt = (m.aufAlt || []).concat(o).slice(-9); SA.merken(); return S.aufKarte = { art, l: o };
  }
  function waehlen(S, k) { const K = S.aufKarte; if (!K) return; const A = init(S); delete S.aufKarte; if (K.erg) return; if (!k) { A[K.art] = null; return; } A[K.art] = { k, von: S.jahr, vfl: S.vflz || 0, jobJ: 0, job: S.job }; (A.dran = A.dran || []).push(k); }

  // ---- Gewinnen und verlieren ----
  function fertig(S, art, ok, still) {
    const A = S.auftrag, X = A[art], T = von(art, X.k), m = SA.meta(), id = `${S.lauf || 0}:${art === 'fam' ? 'f' : S.gen}:${X.k}`; let gold = 0;
    if (ok) { m.auftrag = m.auftrag || {}; m.aufGez = m.aufGez || []; if (!m.aufGez.includes(id)) { gold = T[3]; m.gold += gold; m.auftrag[X.k] = (m.auftrag[X.k] || 0) + 1; m.aufGez = m.aufGez.concat(id).slice(-60); SA.merken(); } S.chron.push({ j: S.jahr, t: `Auftrag geschafft: ${T[1]}.`, gold: 1 }); }
    const e = { art, k: X.k, ok, gold: T[3], j: S.jahr }; (A.erg = A.erg || []).push(e); A[art] = null; A[art + 'Zu'] = 1; if (!still) S.aufKarte = { erg: e }; return e;
  }
  function jahr(S) {
    const A = S.auftrag; if (!A) return; const L = init(S) && A.log, a = alter(S); if (S.fall && S.fall.st > 2) L.strasse = 1; if (L.strasse && !S.fall) L.vDanach = Math.max(L.vDanach || 0, F.vermoegen(S)); L.haeuser = Math.max(L.haeuser, (S.immo || []).length); if (S.unter && !S.unter.ruht) L.rang = Math.max(L.rang, S.unter.rang); if (S.job) (A.jobs = A.jobs || {})[S.job] = (A.jobs[S.job] || 0) + 1;
    if (A.leb) { const X = A.leb; if (S.fall && S.fall.st > 1) X.tief = 1; if (S.job && S.job === X.job) X.jobJ++; else { X.job = S.job; X.jobJ = S.job ? 1 : 0; } }
    if (S.aufKarte || S.frei) return; for (const art of ['fam', 'leb']) { const X = A[art]; if (!X) continue; const o = von(art, X.k)[6]; if (o.kaputt && o.kaputt(S, X)) { fertig(S, art, false); return; } if (!o.ende && wert(S, art) >= 1) { fertig(S, art, true); return; } }
    // Kleiner Auftrag früh geschafft oder geplatzt: et gibt einen Nachschlag
    if (A.lebZu && A.leb === null && a < 42 && !A.nach) { A.nach = 1; delete A.leb; }
  }
  // Ende von nem Leben (Tod, Übergabe) oder ganz am Schluss. Darf mehrfach aufgerufen werden.
  function schluss(S, ganz, lebend) {
    const A = S.auftrag; if (!A) return []; jahrOhne(S); if (A.leb) { const o = von('leb', A.leb.k)[6]; fertig(S, 'leb', wert(S, 'leb') >= 1 && !(o.kaputt && o.kaputt(S, A.leb)), true); }
    if (A.log.gen !== S.gen) { A.log.gen = S.gen; if (!ganz || S.einzel) A.log.leben.push({ vfl: S.f.vfl !== undefined, alter: alter(S), job: haupt(S), lebend: lebend ? 1 : 0 }); }
    if (A.fam) { const o = von('fam', A.fam.k)[6]; if (o.kaputt && o.kaputt(S, A.fam)) fertig(S, 'fam', false, true); else if (ganz || !o.ende && wert(S, 'fam') >= 1) fertig(S, 'fam', wert(S, 'fam') >= 1, true); } return (A.erg || []).filter(e => ganz || e.j === S.jahr || e.art === 'leb');
  }
  function jahrOhne(S) { const L = init(S).log; if (L.strasse && !S.fall) L.vDanach = Math.max(L.vDanach || 0, F.vermoegen(S)); }
  function erbe(S, N, lebend) { delete N.aufKarte; if (!S.auftrag) return; schluss(S, false, lebend); const A = S.auftrag; N.auftrag = { log: A.log, dran: (A.dran || []).slice(-8), erg: [], alt: (A.alt || []).concat(A.erg || []) }; if (A.fam) N.auftrag.fam = A.fam; else if (A.fam === null && !A.famZu) N.auftrag.fam = null; }
  root.AUFTRAG = { LEBEN, FAMILIE, von, satz, karte, waehlen, jahr, schluss, erbe, wert, stand, init };
})(typeof window !== 'undefined' ? window : globalThis);

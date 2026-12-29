// Zusatzsysteme von „Pottblut“: Kinder mit eigenem Kopf, Geheimnisse, Testament und Erbstreit, Häuser, Unterwelt, Knast, Ruhm.
// regeln.js ruft SYS an festen Stellen auf (jahr, wirke, wort, erbe, nachSzene, nachruf). Alle Felder dürfen in alten Spielständen fehlen.
(function (root) {
  const R = root.REGELN, { klemm, zwischen, aus, figur, wirke, sicht } = R.intern, rnd = () => R.zufall(), lebt = R.lebt, alter = R.alter;
  const M = (S, v) => Math.round(v * R.fak(S.jahr)), melde = (S, t) => S.chron.push({ j: S.jahr, t, gold: 1 });
  const passtJahr = (x, j) => j >= x.j[0] && j <= x.j[1];

  // ================= KINDER MIT EIGENEM KOPF =================
  const CHAR = { wild: ['🔥', 'Wirbelwind'], still: ['🌙', 'Stilles Wasser'], stolz: ['👑', 'Ganz schön stolz'], schlau: ['🦊', 'Schlitzohr'], herz: ['💛', 'Herzensgut'], stur: ['🪨', 'Dickkopf'] };
  const WUNSCH = {
    welt: ['🌍', 'die Welt sehen', 1800, ['schickt ne Karte aus Valparaíso. Drauf is ein Esel mit Hut.', 'is einmal um die Welt gefahren und findet et hier getz erst richtig schön.'], ['kam nur bis Castrop. Da war et aber auch nett.']],
    buehne: ['🎤', 'auf die Bühne', 1800, ['steht auf der Bühne, und du heulst inne erste Reihe.'], ['spielt am Theater. Den Baum. Aber mit Tiefe.']],
    sport: ['🏅', 'Sieger werden, egal worin', 1900, ['gewinnt nen Pokal, der größer is als der Küchentisch.'], ['wird Vorletzter bei der Stadtmeisterschaft und feiert, als wärs Gold.']],
    forschen: ['🔬', 'wat erfinden', 1800, ['erfindet nen Regenschirm, der auch Suppe kocht. Et gibt Leute, die dat kaufen.'], ['sprengt den Schuppen weg. Zum dritten Mal.']],
    laden: ['🏪', 'wat Eigenes aufmachen', 1800, ['macht nen Laden auf. Die Schlange geht bis zur Kirche.'], ['macht nen Laden für einzelne Socken auf. Und wieder zu.']],
    schafe: ['🐑', 'Schafe züchten', 1800, ['hat vierzig Schafe auf der Halde. Alle heißen nach Verwandten.'], ['hat ein Schaf. Et wohnt inner Küche und hat Meinungen.']],
    reich: ['💰', 'reich werden', 1800, ['hat so viel Geld, dat et peinlich is, und zahlt trotzdem nie die Pommes.'], ['wollte reich werden und schuldet getz sogar dem Papagei Geld.']],
    helfen: ['🩹', 'Leuten helfen', 1800, ['hat einem ganzen Dorf wieder auf die Beine geholfen. Ihr redet am Tisch einfach übers Wetter.'], ['hilft allen, nur nich sich selber. Du bringst Suppe vorbei.']],
    weltall: ['🚀', 'ins Weltall', 1958, ['war OBEN. Im Weltall. Und hat ne Stulle von dir mitgenommen.'], ['putzt die Raketen. „Näher dran als die meisten“, sagt et.']],
    zocken: ['🎮', 'vom Zocken leben', 1996, ['füllt Hallen mit nem Computerspiel. Du verstehst nix und schreist am lautesten.'], ['testet getz Drucker. Is auch irgendwie ein Endgegner.']]
  };
  const KSATZ = {
    wild: ['is mit nem Motorrad durch die Fußgängerzone gefahren. Et gab noch keine Fußgängerzone. Getz schon.', 'hat drei Tage im Zirkus ausgeholfen. Als Kanonenkugel.', 'hat sich verlobt, entlobt und verlobt. An einem Wochenende.'],
    still: ['hat jahrelang heimlich Gedichte geschrieben. Eins hängt getz inner Straßenbahn.', 'sagt beim Kaffeetrinken einen einzigen Satz. Alle denken noch Wochen drüber nach.'],
    stolz: ['redet seit Ostern nich mit dem Nachbarn. Et geht um ne Leiter.', 'hat sich malen lassen. In Öl. Auf nem Pferd.'],
    schlau: ['hat dem Finanzamt wat verkauft. Keiner weiß genau, wat.', 'hat ne Wette gewonnen, bei der keiner wusste, dat et ne Wette war.'],
    herz: ['hat drei Katzen, zwei Hunde und nen Esel mit nach Hause gebracht. Alle sind geblieben.', 'hat dem halben Haus Socken gestrickt. Auch dem Vermieter.'],
    stur: ['weigert sich seit einem Jahr, den Schrank umzustellen. Der Schrank steht inner Tür.', 'is zu Fuß nach Hattingen gegangen, weil einer gesagt hat: „Dat schaffste nie.“']
  };
  function kindWerden(S, k) { const a = S.jahr - k.geb; if (a >= 5 && !k.char) k.char = aus(Object.keys(CHAR)); if (a >= 9 && !k.wunsch) k.wunsch = aus(Object.keys(WUNSCH).filter(w => S.jahr >= WUNSCH[w][2])); }
  function kindJahr(S, k) {
    if (!k.lebt) return; kindWerden(S, k); const a = S.jahr - k.geb; if (!k.char) return;
    k.groll = klemm((k.groll || 0) + (k.bez < 35 ? 3 : k.bez > 60 ? -2 : 0));
    if (k.fort) { if (rnd() < .02 + k.bez / 1300) { delete k.fort; k.bez = klemm(k.bez + 12); k.zurueck = S.jahr; } return; }
    if (S.knast) return;
    if (a >= 15 && a <= 32 && rnd() < (a < 25 ? { wild: .013, stur: .009, stolz: .006 }[k.char] || .001 : 0) + Math.max(0, 52 - k.bez) / 52 * .08 * ({ wild: 1.9, stur: 1.5, stolz: 1.4, herz: .35, still: .8 }[k.char] || 1)) { k.fort = S.jahr; k.weggelaufen = S.jahr; S.verschwunden = k.id; return; }
    if (a >= 21 && a < 60 && k.wunsch && !k.erg && rnd() < .055) {
      const W = WUNSCH[k.wunsch], p = .22 + ((k.z || {}).frei ? .15 : 0) + (k.erinn.some(e => ['gefoerdert', 'schafe', 'schule'].includes(e.k)) ? .3 : 0) + (k.klug + k.mut) / 700; k.erg = rnd() < p ? 'wahr' : 'aus'; melde(S, `${k.name} ${aus(W[k.erg === 'wahr' ? 3 : 4])}`); if (k.erg === 'wahr') { k.bez = klemm(k.bez + 5); S.ich.gluck = klemm(S.ich.gluck + 5); }
    } else if (a >= 17 && rnd() < .028) { const l = KSATZ[k.char].filter(x => !(S.ksatz || []).includes(x)); if (l.length) { const x = aus(l); S.ksatz = (S.ksatz || []).concat([x]); melde(S, `${k.name} ${x}`); } }
  }

  // ================= GEHEIMNISSE =================
  const GEHEIM = {
    affaere: { em: '💋', n: 'Die Sache mit {geliebt}', r: 14, w: 4, erb: 1 }, halbkind: { em: '🍼', n: 'Ein Kind, von dem keiner weiß', r: 8, w: 1.6, erb: 1 }, buecher: { em: '📒', n: 'Die zweite Buchführung', r: 12, w: 3.5 },
    spiel: { em: '🎲', n: 'Die Spielschulden', r: 18, w: 5 }, name: { em: '📜', n: 'Der falsche Name', r: 5, w: 1, erb: 1 }, bild: { em: '🖼️', n: 'Dat Bild im Keller', r: 6, w: 1.4, erb: 1 }, brief: { em: '✉️', n: 'Der Brief, den du nie abgegeben hast', r: 5, w: 1.1, erb: 1 }, unterwelt: { em: '🎩', n: 'Dein zweites Leben unter Tage', r: 5, w: 2 }
  };
  const hatGeheim = (S, k) => (S.geh || []).some(g => g.k === k), geheimWeg = (S, k) => { S.geh = (S.geh || []).filter(g => g.k !== k); if (S.auf === k) delete S.auf; };
  function geheimJahr(S) {
    if (!S.geh || S.knast) return; if (S.geh.some(g => g.k === 'affaere') && !S.figs.geliebt) geheimWeg(S, 'affaere');
    if (!S.unter && hatGeheim(S, 'unterwelt')) geheimWeg(S, 'unterwelt'); if (S.auf && !hatGeheim(S, S.auf)) delete S.auf;
    for (const g of S.geh) { const G = GEHEIM[g.k]; g.r = klemm(g.r + G.w * (.4 + rnd()) + (S.ruhm ? S.ruhm.wert / 45 : 0) - (S.unter && g.k === 'unterwelt' ? S.unter.bau.tarn || 0 : 0)); if (!S.auf && S.jahr > g.von && rnd() < Math.max(0, g.r - 18) / 240) S.auf = g.k; }
  }
  const vertuschPreis = S => M(S, 35);
  function vertuschen(S, k) { const g = (S.geh || []).find(x => x.k === k); if (!g || g.t === S.jahr || S.geld < vertuschPreis(S)) return ''; S.geld -= vertuschPreis(S); g.t = S.jahr; g.r = klemm(g.r - zwischen(14, 30)); return aus(['Drei Leute haben getz nix gesehen, einer hat nie wat gehört.', 'Du hast die Spuren verwischt. Und dann die Wischspuren.', 'Der Einzige, der et noch weiß, is der Papagei. Der kriegt Nüsse.']); }
  function beichten(S, k) {
    const p = S.figs.partner, wer = lebt(S, 'partner') ? p.name : lebt(S, 'freund') ? S.figs.freund.name : 'der Pastor', schwer = { affaere: 34, halbkind: 28, unterwelt: 20, spiel: 18, buecher: 10, name: 8, bild: 6, brief: 8 }[k] || 10; geheimWeg(S, k); wirke(S, 'gl+9 mu+3');
    if (k === 'halbkind') S.fam.halbkind_bekannt = S.jahr; if (k === 'affaere') { delete S.figs.geliebt; }
    if (lebt(S, 'partner')) { p.bez = klemm(p.bez - schwer * (.6 + rnd() * .6)); p.erinn.push({ k: 'gebeichtet', j: S.jahr }); if (p.bez < 14 && k !== 'name') { wirke(S, 'trennung gl-10'); return `Du sagst alles. ${wer} hört zu, bis zum Ende. Dann steht der Koffer im Flur. „Danke, dat du et selber gesagt hast. Aber bleiben kann ich nich.“`; } return p.bez > 45 ? `Du sagst alles. ${wer} is lange still. „Dat hättest du mir früher sagen können“, kommt dann. Und eine Hand auf deiner.` : `Du sagst alles. ${wer} geht raus, drei Stunden, im Regen. Und kommt wieder. „Reden wir morgen“, sagt ${wer}. Dat is ein Anfang.`; }
    return `Du erzählst alles, und ${wer} nickt nur. Et wiegt auf einmal nix mehr.`;
  }

  // ================= TESTAMENT UND ERBSTREIT =================
  const testamentText = S => { const T = S.testament, n = T && T.id && S.figs[T.id] ? S.figs[T.id].name : ''; return !T ? 'Noch keins. Dann wird gerecht geteilt, und gestritten' : T.art === 'gleich' ? 'Alle kriegen dat Gleiche' : T.art === 'lieb' ? `${n} kriegt dat meiste` : T.art === 'firma' ? `${n} kriegt den Betrieb, die andern dafür mehr Geld` : 'Die Hälfte geht ans Tierheim'; };
  function testament(S, art, id) { S.testament = { art, id, j: S.jahr }; }
  function erbe(S, N, id, lebend, geschw) {
    // Häuser, Unterwelt, Ruhm und Geheimnisse gehen weiter
    const T = S.testament || { art: 'offen' }, n = geschw.length + 1, ich = id.split('/')[0], pot = Math.max(0, S.geld) * .92; let teil = 1 / n;
    if (geschw.length && !lebend) { if (T.art === 'lieb') teil = T.id === ich ? .8 : .5 / n; if (T.art === 'firma' && T.id === ich) teil = .55 / n; if (T.art === 'tier') teil = .5 / n; if (S.geld > 0) N.geld = Math.round(pot * teil); }
    const I = S.immo || []; N.immo = lebend ? [] : I.slice(0, Math.max(I.length ? 1 : 0, Math.round(I.length * Math.min(1, teil + (n > 1 ? .25 : 0))))).map(x => ({ ...x })); if (lebend && N.jahr - N.ich.geb >= 18) N.immo = I.map(x => ({ ...x }));
    N.riss = (S.riss || []).slice(-6); if (S.streit && S.streit.stand !== 'aus') N.riss.push({ n: S.streit.name, j: S.jahr, art: 'kalt', gen: S.gen });
    if (S.unter && !S.unter.ruht && S.unter.rang >= 2) { const U = JSON.parse(JSON.stringify(S.unter)); N.unter = { ...U, ruht: 1, h: Math.round(U.h * .35), rang: Math.max(2, U.rang - 1), p: Math.round(U.p * .6), nie: 1, seit: N.jahr, vor: S.ich.name, ang: null, razzia: 0 }; }
    if (S.ruhm && S.ruhm.hoch > 45) N.f.promikind = N.jahr;
    N.nachlass = []; if (!lebend) for (const g of S.geh || []) if (GEHEIM[g.k].erb || rnd() < .4) if (g.k !== 'unterwelt' && g.k !== 'spiel') N.nachlass.push({ k: g.k, ab: N.jahr + zwischen(2, 18), wer: S.ich.name });
    for (const k of R.kinder(N)) kindWerden(N, k);
    // Wer fühlt sich übergangen?
    const S2 = geschw.slice(0, 3).map((g, i) => ({ g, i: 'g' + (i + 1) })).filter(x => N.jahr - x.g.geb >= 16); if (!S2.length || N.jahr - N.ich.geb < 14 || !!id.split('/')[1]) return;
    const reich = pot + (N.immo.length ? M(S, 400) : 0) + (S.firma ? M(S, 300) : 0) > M(S, 250) ? 9 : pot > M(S, 40) ? 3 : -6;
    const wut = x => { const g = x.g; return 8 + (55 - (g.bez || 55)) * .45 + (g.groll || 0) * .35 + ({ stolz: 13, stur: 11, schlau: 8, wild: 5, still: 0, herz: -13 }[g.char] || 0) + reich + (T.art === 'lieb' ? (T.id === ich ? 24 : T.id === g.id ? -20 : 8) : T.art === 'gleich' ? -8 : T.art === 'tier' ? -4 : T.art === 'firma' ? (T.id === ich ? -2 : 4) : 5) + (S.firma && T.art !== 'firma' ? 7 : 0) + (lebend ? -16 : 0) + rnd() * 24; };
    if (T.art === 'lieb' && T.id !== ich) { const l = S2.find(x => x.g.id === T.id); if (l) { N.streit = { id: l.i, name: l.g.name, h: 40, von: N.jahr, ab: N.jahr + 1, seite: 'du', runde: 0, stand: 'offen', fest: rnd() < .25 }; return; } }
    const w = S2.map(x => [wut(x), x]).sort((a, b) => b[0] - a[0])[0]; if (w[0] < 19) return; const g = w[1].g;
    N.streit = { id: w[1].i, name: g.name, h: Math.round(klemm(w[0] + 8, 32, 72)), von: N.jahr, ab: N.jahr + 1, seite: 'er', runde: 0, stand: 'offen', fest: rnd() < .16 + (['stolz', 'stur'].includes(g.char) ? .14 : 0) + (g.groll || 0) / 260 - (g.char === 'herz' ? .1 : 0) }; N.figs[w[1].i].bez = 32;
  }
  // Nach jeder Runde: Wird et besser, oder is et vorbei? „fest“ heißt: Et is nich zu retten, egal wat du tust. Dat weiß man vorher nie.
  function streitRunde(S, d) {
    const X = S.streit; if (!X) return; X.h = klemm(X.h + d); if (X.fest) X.h = Math.max(X.h, 34); X.runde++; X.ab = S.jahr + zwischen(1, 3); const g = S.figs[X.id]; if (g) g.bez = klemm(g.bez - d * .6);
    if (X.h <= 14) X.stand = 'gut'; else if (X.h >= 86) X.stand = 'aus'; else if (X.runde >= 5) X.stand = X.fest ? (X.h > 48 ? 'aus' : 'kalt') : X.h > 62 ? 'aus' : X.h > 30 ? 'kalt' : 'gut';
  }
  function streitJahr(S) {
    const X = S.streit; if (!X) return; if (!lebt(S, X.id)) { if (S.figs[X.id] && S.figs[X.id].lebt) { S.streit = null; return; } X.stand = 'tot'; X.ab = S.jahr; return; }
    if (X.konk && S.firma) S.firma.ruf = klemm(S.firma.ruf - 1.6); if (!X.fest && rnd() < .3) X.h = klemm(X.h + zwischen(-6, 5));
  }

  // ================= HÄUSER UND VIERTEL =================
  const IMMO = {
    hinterhof: ['🏚️', 'Hinterhaus', 1880, 1990, 130, 17], garagen: ['🚪', 'Garagenhof', 1956, 9999, 170, 19], kotten: ['🛖', 'Alter Kotten', 1880, 9999, 190, 20], zechenhaus: ['🏠', 'Zechenhäusken', 1880, 9999, 270, 27], mietshaus: ['🏢', 'Mietshaus', 1885, 9999, 640, 64], eckhaus: ['🍺', 'Eckhaus mit Kneipe', 1885, 9999, 820, 84],
    halle: ['🏭', 'Alte Fabrikhalle', 1900, 9999, 950, 92], villa: ['🏰', 'Villa mit Türmchen', 1885, 9999, 3000, 240], hochhaus: ['🏬', 'Hochhaus', 1962, 9999, 2500, 255], buero: ['🏙️', 'Bürohaus', 1970, 9999, 3900, 390], turm: ['🗼', 'Grubenwärme-Turm', 2048, 9999, 6200, 660]
  };
  const STRASSEN = 'Hermannstraße Kohlenweg Flözgasse Kaiserstraße Schachtstraße Taubenweg Barbarastraße Kanalstraße Steigerweg Haldenweg Am_Förderturm Ringstraße Marktgasse Bergmannsgasse Lindenstraße'.split(' ').map(x => x.replace('_', ' '));
  // Mieter: [Emoji, wer, wat dann passiert, Miete ×, Zustand pro Jahr, Ruf, ab Jahr, bis Jahr]
  const MIETER = [
    ['🎺', 'Tubaspieler im dritten Stock', 'Er übt. Immer. Dat Haus vibriert, aber alle können inzwischen mitpfeifen.', 1, -1.5, 0], ['👵', 'Frau Kaczmarek mit neun Katzen', 'Offiziell is et eine. Sie heißt neunmal Minka.', 1, -1, .4], ['🐐', 'Familie mit Ziege auf dem Balkon', 'Die Ziege grüßt. Zuverlässiger als der Hausmeister.', .9, -2, .6, 1800, 1970], ['🔮', 'Wahrsagerin', 'Sie wusste schon vorher, dat du die Miete erhöhst.', 1.1, 0, 0],
    ['🧳', 'Mann mit Koffer, der nie redet', 'Zahlt immer pünktlich, immer bar, immer nachts.', 1.25, 0, -.2], ['👨‍👩‍👧‍👦', 'Familie mit elf Kindern', 'Du verzählst dich jedes Mal. Sie auch.', .95, -3, .8], ['🎨', 'Maler ohne Geld', 'Er zahlt mit Bildern. Du hast getz 34 Bilder von derselben Gurke.', .5, 0, .5], ['🕊️', 'Taubenzüchter', 'Vierzig Tauben, ein Dachboden, null Schlaf.', 1, -2, .3],
    ['🧹', 'Frau, die alles putzt', 'Treppe, Keller, Bürgersteig, vorbeifahrende Autos.', 1, 2.5, .5], ['🔨', 'Rentner mit Werkzeug', 'Er repariert alles. Auch Sachen, die gar nich kaputt waren.', .95, 2, .3], ['🎻', 'Zwei Schwestern mit Geige', 'Et klingt wunderschön. Seit letztem Herbst.', 1, 0, .5], ['🧪', 'Junger Mann mit Reagenzgläsern', 'Manchmal leuchtet dat Fenster grün. Man gewöhnt sich dran.', 1.05, -3.5, 0],
    ['🍲', 'Köchin aus Neapel', 'Dat ganze Treppenhaus riecht so gut, dat Leute zum Atmen vorbeikommen.', 1, 0, 1, 1955, 9999], ['🥁', 'Kellerband', 'Drei Akkorde, vier Leute, keine Gnade.', .9, -2, 0, 1962, 2040], ['📦', 'Student mit 200 Kartons', 'Er zieht seit vier Jahren ein.', .95, -.5, 0, 1965, 9999], ['🪴', 'Mann im Dschungel', 'Sein Wohnzimmer hat ein eigenes Klima. Und Frösche.', 1, -1.5, .3, 1970, 9999],
    ['🎥', 'Junge Frau, die alles filmt', 'Dein Treppenhaus hat zwei Millionen Fans.', 1.15, 0, .6, 2008, 2090], ['🤖', 'Roboter, dem keiner gehört', 'Zahlt Miete und möchte, dat du ihn „Horst“ nennst.', 1.2, 1.5, .4, 2045, 9999], ['🐕', 'Herr Schmitz und ein sehr großer Hund', 'Der Hund zahlt nich. Alle fragen aber zuerst nach ihm.', 1, -1.5, .6], ['🎭', 'Schauspieler mit Schnurrbart', 'Du hast ihm viermal gekündigt. Et waren vier verschiedene Schnurrbärte.', .8, 0, .2]
  ];
  const mieterWahl = (S, ohne) => { const l = MIETER.map((m, i) => i).filter(i => i !== ohne && S.jahr >= (MIETER[i][6] || 0) && S.jahr <= (MIETER[i][7] || 9999) && !(S.immo || []).some(h => h.w === i)); return aus(l.length ? l : [0]); };
  const MIETE = { billig: ['Freundschafts\u00ADpreis', .62, .5], fair: ['Fair', 1, 0], teuer: ['Teuer', 1.4, -.9] };
  const boom = j => j >= 1914 && j < 1919 ? .8 : j >= 1930 && j < 1934 ? .65 : j >= 1943 && j < 1949 ? .5 : j > 1953 && j < 1973 ? 1.15 : j > 1985 && j < 2006 ? .85 : j > 2012 && j < 2060 ? 1.35 : 1;
  const immoWert = (S, h) => Math.round(IMMO[h.t][4] * R.fak(S.jahr) * boom(S.jahr) * (.45 + h.z / 150)), immoMiete = (S, h) => h.z < 12 ? 0 : Math.round(IMMO[h.t][5] * R.fak(S.jahr) * klemm(h.z / 72, .35, 1.18) * MIETE[h.m][1] * MIETER[h.w][3] - IMMO[h.t][4] * .012 * R.fak(S.jahr));
  const renPreis = (S, h) => Math.round(IMMO[h.t][4] * R.fak(S.jahr) * (h.z < 12 ? .42 : .24 * (100 - h.z) / 100));
  function markt(S) { if (!S.markt || S.markt.j !== S.jahr) { const l = Object.keys(IMMO).filter(k => S.jahr >= IMMO[k][2] && S.jahr <= IMMO[k][3]), o = []; for (let i = 0; i < 3; i++) o.push({ t: aus(l.slice(0, i ? l.length : 5)), z: zwischen(18, 92), n: `${aus(STRASSEN)} ${zwischen(1, 98)}` }); S.markt = { j: S.jahr, l: o }; } return S.markt.l; }
  function immoKaufen(S, i) { const o = markt(S)[i], p = o && immoWert(S, o); if (!o || S.geld < p || alter(S) < 18 || (S.immo || []).length >= 8) return ''; S.geld -= p; S.immo = S.immo || []; S.immo.push({ ...o, m: 'fair', w: mieterWahl(S), von: S.jahr, sum: 0 }); S.markt.l.splice(i, 1); melde(S, `Gekauft: ${IMMO[o.t][1]}, ${o.n}.`); S.ruf = klemm(S.ruf + 2, -100, 100); const m = MIETER[S.immo[S.immo.length - 1].w]; return `Et gehört dir! Mit drin: ${m[0]} ${m[1]}. ${m[2]}`; }
  function immoRenovieren(S, i) { const h = S.immo[i], p = renPreis(S, h); if (S.geld < p || h.z > 88) return ''; const kaputt = h.z < 12; S.geld -= p; h.z = 96; if (kaputt) h.w = mieterWahl(S); return kaputt ? `${h.n} steht wieder. Stein für Stein. Dat ganze Viertel guckt zu.` : aus([`${h.n} strahlt wieder. Unter der Tapete war noch ne Tapete. Unter der war ne Tür.`, 'Frisch gestrichen. Einer hat sich schon drangelehnt.']); }
  function immoVerkaufen(S, i) { const h = S.immo.splice(i, 1)[0], w = immoWert(S, h); S.geld += w; return `${h.n} is verkauft.`; }
  function mieterWechsel(S, i) { const h = S.immo[i]; if (h.raus === S.jahr) return ''; h.raus = S.jahr; h.w = mieterWahl(S, h.w); S.ruf = klemm(S.ruf - 4, -100, 100); const m = MIETER[h.w]; return `Neu eingezogen: ${m[0]} ${m[1]}. ${m[2]}`; }
  function immoJahr(S) {
    if (!S.immo || !S.immo.length) return; let sum = 0;
    for (const h of S.immo) {
      const m = immoMiete(S, h), e = MIETER[h.w]; sum += m; h.sum = m; if (h.z >= 12) { h.z = klemm(h.z - 2 + e[4], 8, 97); S.ruf = klemm(S.ruf + (MIETE[h.m][2] + e[5]) * .5, -100, 100); if (rnd() < .07) h.w = mieterWahl(S, h.w); }
      if (S.jahr >= 1943 && S.jahr <= 1945 && h.z >= 12 && rnd() < .24) { h.z = 0; melde(S, `Bomben auf ${h.n}. Von dem Haus steht nur noch die Treppe. Et war zum Glück keiner drin.`); }
    }
    S.geld += sum; S.mieten = sum;
  }

  // ================= UNTERWELT =================
  const RANG = [['Schmieresteher', 'Schmieresteherin'], ['Laufbursche', 'Laufmädken'], ['Ganove', 'Ganovin'], ['Rechte Hand', 'Rechte Hand'], ['Unterwelt-Boss', 'Unterwelt-Chefin'], ['Pate vom Pott', 'Patin vom Pott']], RP = [0, 10, 28, 58, 100, 175];
  const BANDE = j => j < 1919 ? 'Die Kohlenschieber' : j < 1934 ? 'Ringverein „Treue Hand“' : j < 1950 ? 'Die Kellerkinder' : j < 1975 ? 'Kegelklub „Alle Neune“' : j < 2005 ? 'Die Taubenconnection' : j < 2046 ? 'Dat Netzwerk Grubengold' : 'Die Schattenschicht';
  const LEUTE = [['Finger-Paule', '🧤', 'öffnet jede Tür, außer seine eigene. Schlüssel vergessen'], ['Die leise Lotte', '🩰', 'war schon da. Du hast et nur nich gemerkt'], ['Bomben-Berta', '🧨', 'macht nur Feuerwerk. Sagt sie'], ['Der schöne Egon', '💈', 'lenkt ab. Hauptsächlich sich selber'], ['Doktor Murks', '🩺', 'is kein Doktor'], ['Zwiebel-Heinz', '🧅', 'kann auf Kommando weinen, dat hilft bei Kontrollen'], ['Oma Gefährlich', '👵', '81 Jahre, sieben Handtaschen, in keiner is ne Brille'], ['Tunnel-Toni', '⛏️', 'gräbt schneller, als du denken kannst. Meistens in die falsche Richtung'], ['Die Zahl', '🧮', 'weiß immer, wie viel fehlt'], ['Stulle', '🥪', 'fährt den Fluchtwagen. Hält für Stullen'], ['Fräulein Tinte', '🖋️', 'unterschreibt besser als der Minister'], ['Der dicke Schatten', '🌑', 'passt trotzdem durch jedes Fenster'], ['Papagei-Paul', '🦜', 'der Papagei plant, Paul trägt'], ['Kleister-Klaus', '🖼️', 'malt nen Rembrandt vorm Frühstück'], ['Zwei-Meter-Inge', '🚪', 'IS die Tür'], ['Nebel-Norbert', '🌫️', 'verschwindet gern. Auch beim Bezahlen']];
  // Dinger: [id, Emoji, Name, von, bis, ab Rang, Talent, Schwere, Beute, Hitze, klappt, klappt nich, Minispiel]
  const DINGER = [
    ['kohlenzug', '🚂', 'Einen Kohlenwaggon verlieren lassen', 1880, 1965, 0, 'mut', .06, 14, 7, 'Der Zug hatte vorher zwölf Waggons. Hinterher elf. Keiner hat gezählt, außer Mutter, und die hat gelächelt.', 'Ihr habt den falschen Waggon. Er is voll mit Nonnen auf Ausflug. Sie singen.'],
    ['tauben', '🕊️', 'Taubenrennen „begleiten“', 1880, 9999, 0, 'klug', .04, 12, 5, 'Eure Taube war erster. Sie is mit der Straßenbahn gekommen.', 'Die Taube is ausgestiegen. In Wanne-Eickel. Mit wem anders.', 'taube'],
    ['kaffee', '☕', 'Kaffee über die Grenze, im Kinderwagen', 1918, 1990, 0, 'charme', .08, 24, 9, '„Wat ein hübsches Kind“, sagt der Zöllner. Et wiegt vierzig Kilo und riecht nach Mokka.', 'Dat „Kind“ platzt auf. Der Zöllner macht sich erst ma nen Kaffee.'],
    ['schnaps', '🥃', 'Ne Ladung Selbstgebrannten ausliefern', 1880, 9999, 0, 'kraft', .06, 18, 7, 'Als Weihwasser getarnt. Der Pfarrer hat nachbestellt.', 'Ihr habt unterwegs probiert. Ihr habt sehr gründlich probiert.'],
    ['bilder', '🖼️', 'Dem Protz sein eigenes Porträt verkaufen', 1880, 9999, 1, 'charme', .12, 46, 11, 'Er hat et zweimal gekauft. Einmal is et noch schöner als dat Original.', 'Dat Bild zwinkert. Die Farbe war noch nass.'],
    ['denkmal', '🗿', 'Dat Denkmal vom Marktplatz umparken', 1890, 9999, 1, 'kraft', .12, 40, 14, 'Der Kaiser steht getz in nem Schrebergarten und hält ne Gießkanne. Lösegeld wurde bezahlt.', 'Er war hohl. Drin saß ein Beamter und hat Pause gemacht.'],
    ['kasse', '🔐', 'Die Kasse vom Kegelklub', 1880, 9999, 1, 'klug', .1, 52, 14, 'Der Geldschrank war offen. Dat Schwerste war, et nich persönlich zu nehmen.', 'Drin liegen neun Kegel und ein Zettel: „Netter Versuch.“', 'tresor'],
    ['pferd', '🐎', 'Dat Rennpferd tauschen', 1890, 9999, 2, 'mut', .16, 90, 17, 'Euer Gaul wurde Letzter, wie bestellt. Dat echte Pferd wohnt getz bei Omma und kriegt Streuselkuchen.', 'Beide Pferde sind weg. Sie sind zusammen durchgebrannt.'],
    ['museum', '🏛️', 'Nachts ins Museum', 1895, 9999, 2, 'klug', .18, 130, 22, 'Ihr habt die Krone. Und dem Dinosaurier ne Mütze dagelassen.', 'Der Ritter in der Ecke hat geniest. Et war der Nachtwächter.', 'tresor'],
    ['lohngeld', '💼', 'Den Koffer vertauschen', 1900, 9999, 2, 'mut', .2, 150, 24, 'Der andere Koffer war voll mit Frikadellen. Man hat sich nich ma beschwert.', 'Ihr habt den mit den Frikadellen.'],
    ['schwarzsender', '📡', 'Werbung in die Nachrichten schmuggeln', 1926, 9999, 2, 'klug', .16, 110, 15, 'Mitten inner Regierungserklärung läuft ein Lied für Erbsensuppe. Die Umfragen steigen.', 'Ihr wart die ganze Zeit auf der Polizeifrequenz.'],
    ['faelschung', '💶', 'Zehntausend Fahrkarten drucken', 1900, 2040, 2, 'klug', .16, 120, 18, 'Dat halbe Ruhrgebiet fährt umsonst. Der Fahrplan stimmt zum ersten Mal.', 'Schreibfehler. Auf allen zehntausend steht „Bohcum“.'],
    ['casino', '🎰', 'Dem Kasino zeigen, wie Glück geht', 1950, 9999, 3, 'charme', .22, 320, 26, 'Siebenmal hintereinander die Sieben. Der Croupier is Zwei-Meter-Inges Neffe.', 'Der Croupier is getz auch Zauberer. Euer Geld is weg, und in deinem Ohr war ne Münze.', 'skat'],
    ['geldzug', '🚆', 'Der Zug, der eine Minute zu lang hält', 1920, 9999, 3, 'mut', .26, 420, 34, 'Eine Minute. Elf Säcke. Keiner verletzt, keiner gesehen. Man wird noch in hundert Jahren davon reden.', 'Der Zug hatte Verspätung. Vier Stunden. Ihr standet da, mit Masken.'],
    ['schloss', '🏰', 'Dat Schloss verkaufen, dat euch nich gehört', 1900, 9999, 3, 'charme', .22, 380, 24, 'Ein Amerikaner hat et gekauft und in Kisten verpackt. Der Graf suchte tagelang sein Schlafzimmer.', 'Der Käufer war der Graf.'],
    ['daten', '💾', 'Den Rechner der Stadt überreden', 1984, 9999, 2, 'klug', .18, 190, 20, 'Alle Knöllchen von 1984 bis heute sind weg. Man will dir ein Denkmal bauen.', 'Der Rechner hat ZURÜCKgeredet. Zwei Stunden. Über seine Gefühle.'],
    ['goldbarren', '🪙', 'Dat Gold unterm alten Schacht', 1950, 9999, 4, 'mut', .3, 900, 38, 'Et gab die Legende seit hundert Jahren. Getz gibt et nur noch die Legende. Dat Gold habt ihr.', 'Der Stollen is nass, dunkel, und am Ende steht ne Kiste. Drin: Grubenlampen und ein Butterbrot von 1911.', 'tresor'],
    ['mond', '🌙', 'Mondgestein, frisch vom Mond', 2050, 9999, 3, 'klug', .24, 700, 28, 'Ihr habt den Frachter umgeleitet. Er is auf der Halde gelandet. Die Kinder rutschen drauf.', 'Et is Käse. Wirklich. Alle ham et immer gesagt.']
  ];
  // Geschäfte: laufen von allein. [Emoji, Name, Satz, von, bis, ab Rang, Preis, Ertrag, Hitze]
  const GESCHAEFT = {
    wetten: ['🕊️', 'Schwarze Taubenwetten', 'Die Tauben wissen von nix', 1880, 9999, 0, 45, 15, 2], brennerei: ['🥃', 'Schwarzbrennerei', 'Schmeckt nach Pflaume und Ärger', 1880, 9999, 1, 70, 24, 3], fundbuero: ['📦', '„Fundbüro“', 'Hier wird gefunden, bevor et verloren geht', 1880, 9999, 1, 90, 30, 4], schmuggel: ['☕', 'Kaffeeschmuggel', 'Drei Kinderwagen, kein Kind', 1890, 1990, 1, 110, 38, 4],
    kasino: ['🎰', 'Kasino hinter der Waschküche', 'Wer verliert, darf wenigstens die Hemden mitnehmen', 1880, 9999, 2, 190, 62, 5], atelier: ['🖼️', 'Fälscher-Atelier', 'Vier echte Mona Lisas im Lager', 1890, 9999, 2, 220, 72, 4], sender: ['📻', 'Piratensender', 'Musik, Witze und wo die Polizei steht', 1926, 2010, 2, 150, 46, 3], kopien: ['💿', 'Raubkopien-Keller', 'Der Film läuft hier schon, bevor er gedreht is', 1980, 2025, 2, 200, 78, 5], server: ['🕶️', 'Schatten-Server', 'Steht im Stollen, weil et da schön kühl is', 2004, 9999, 2, 260, 88, 4], fleisch: ['🥩', 'Echte-Frikadellen-Schwarzmarkt', 'Seit et offiziell nur noch Pulver gibt', 2048, 9999, 2, 240, 90, 4], spedition: ['🚚', 'Spedition Nachtnebel', 'Liefert alles, fragt nix, kommt pünktlich', 1920, 9999, 3, 480, 160, 6], bank: ['🏦', 'Die Bank unter der Bank', 'Oben Sparkasse, unten du', 1920, 9999, 4, 1300, 420, 7]
  };
  // Dat Reich unter der Straße: [Emoji, Name, wat et bringt, Stufen-Namen]
  const BAU = { stollen: ['🕳️', 'Stollennetz', 'Weniger Hitze bei allem', ['ein vergessener Gang', 'Gänge unterm ganzen Viertel', 'ne eigene U-Bahn, mit Fahrplan']], tuer: ['🚪', 'Fluchtwege', 'Hilft, wenn die Polizei kommt', ['ne Klappe unterm Teppich', 'der Schrank mit doppelter Rückwand', 'ne Rutsche bis zum Kanal']], amt: ['🤝', 'Freunde im Amt', 'Weniger Razzien', ['der Pförtner', 'der halbe zweite Stock', 'jemand, dessen Namen keiner sagt']], tarn: ['🏪', 'Tarnladen', 'Mehr bleibt übrig, die Familie merkt weniger', ['ne Reinigung, die nix reinigt', 'ein Blumenladen mit Buchhaltung', 'ein Museum für Knöpfe']], spaeh: ['👀', 'Späher', 'Die Dinger klappen öfter', ['zwei Rentner mit Fernglas', 'jede Bude, jede Omma', 'die Tauben, alle Tauben']], halle: ['🛋️', 'Hauptquartier', 'Deine Leute bleiben treu', ['ein Tisch und ne Funzel', 'ne Halle mit Tresen', 'ein Festsaal, 300 Meter tief']] };
  const bauPreis = (S, k) => M(S, [70, 240, 780][S.unter.bau[k] || 0]), geschPreis = (S, k) => { const g = S.unter.ges.find(x => x.k === k); return M(S, GESCHAEFT[k][6] * (g ? [0, 1.4, 2.6][g.st] : 1)); };
  const uRang = S => RANG[S.unter.rang][S.ich.mann ? 0 : 1], geschMax = S => 1 + S.unter.rang + S.unter.gebiet;
  function umhoeren(S) { if (S.unter || S.knast || S.phase !== 'zeit' && S.phase !== 'jahr' || S.umgehoert === S.jahr) return false; S.umgehoert = S.jahr; S.reihe = [{ id: 'u_rein1', kind: null }]; S.phase = 'szene'; return true; }
  function rein(S) { if (S.unter) return; S.unter = { rang: 0, h: 4, p: 0, leute: [], bau: {}, ges: [], art: 'normal', anteil: 'fair', gebiet: 0, seit: S.jahr, nie: 1, coups: 0, summe: 0, komm: aus(['Kommissar Dackelmann', 'Kommissarin Spitz', 'Kommissar Pünktlich', 'Kommissarin Wachsam']) }; S.f.ganove = S.jahr; if (!hatGeheim(S, 'unterwelt')) (S.geh = S.geh || []).push({ k: 'unterwelt', r: 5, von: S.jahr }); }
  const aufRang = S => { const U = S.unter; while (U.rang < 3 && U.p >= RP[U.rang + 1]) { U.rang++; melde(S, `Unter Tage steigt ${S.ich.name} auf: ${uRang(S)}.`); } if (U.rang === 4 && U.p >= RP[5] && U.gebiet >= 3) { U.rang = 5; melde(S, `${S.ich.name} is ${uRang(S)}.`); } };
  function dingListe(S) { const U = S.unter; if (!U.ang || U.ang.j !== S.jahr) { const l = DINGER.map((d, i) => i).filter(i => S.jahr >= DINGER[i][3] && S.jahr <= DINGER[i][4] && U.rang >= DINGER[i][5] && U.rang <= DINGER[i][5] + 3), o = []; while (o.length < 3 && l.length) o.push(l.splice(Math.floor(rnd() * l.length), 1)[0]); U.ang = { j: S.jahr, l: o, n: 0 }; } return U.ang.l.map(i => { const d = DINGER[i]; return { i, k: d[0], em: d[1], n: d[2], wert: d[6], beute: M(S, d[8] * (1 + U.rang * .12)), hitze: d[9], p: dingChance(S, d), mini: d[12] }; }); }
  function dingChance(S, d) { const U = S.unter, K = S.karten || {}; return klemm(.44 + S.ich[d[6]] / 210 - d[7] + Math.min(4, U.leute.length) * .045 + (U.bau.spaeh || 0) * .05 + U.rang * .02 + (K.glueck ? .08 : 0) - (K.pech ? .06 : 0), .1, .94); }
  function ding(S, i, erspielt) {
    const U = S.unter, d = DINGER[i]; if (!d || S.knast || !U.ang || U.ang.n >= 2 || !U.ang.l.includes(i)) return null; U.ang.n++; U.ang.l = U.ang.l.filter(x => x !== i); U.coups++;
    const gut = typeof erspielt === 'boolean' ? erspielt : rnd() < dingChance(S, d), leise = (1 - (U.bau.stollen || 0) * .13) * (S.ruhm ? 1 + S.ruhm.wert / 160 : 1); let g = 0;
    if (gut) { g = Math.round(M(S, d[8] * (1 + U.rang * .12)) * (.8 + rnd() * .5) * (U.leute.length ? { geizig: .92, fair: .78, gross: .6 }[U.anteil] : 1)); S.geld += g; U.summe += g; U.p += 5 + d[5] * 5; U.h = klemm(U.h + d[9] * leise); } else { U.p = Math.max(0, U.p - 1); U.h = klemm(U.h + d[9] * 1.7 * leise); if (rnd() < U.h / 190) U.razzia = 1; }
    aufRang(S); return { gut, text: (gut ? d[10] : d[11]) + (!gut && U.razzia ? ' Und dann: Blaulicht.' : ''), geld: g };
  }
  function bauen(S, k) { const p = bauPreis(S, k), U = S.unter; if ((U.bau[k] || 0) > 2 || S.geld < p) return ''; S.geld -= p; U.bau[k] = (U.bau[k] || 0) + 1; U.p += 3; aufRang(S); return `${BAU[k][0]} ${BAU[k][1]}: ${BAU[k][3][U.bau[k] - 1]}.`; }
  function geschaeft(S, k) { const p = geschPreis(S, k), U = S.unter, g = U.ges.find(x => x.k === k); if (S.geld < p || (g ? g.st > 2 : U.ges.length >= geschMax(S))) return ''; S.geld -= p; if (g) g.st++; else U.ges.push({ k, st: 1 }); U.p += 5; aufRang(S); return g ? `${GESCHAEFT[k][1]} wird größer.` : `Neu im Keller: ${GESCHAEFT[k][0]} ${GESCHAEFT[k][1]}.`; }
  function geschZu(S, k) { S.unter.ges = S.unter.ges.filter(x => x.k !== k); S.unter.h = klemm(S.unter.h - 5); return `${GESCHAEFT[k][1]}: zu. Als wär da nie wat gewesen.`; }
  const crewPreis = S => M(S, 12 + S.unter.leute.length * 14);
  function crewDazu(S, umsonst) { const U = S.unter; if (!U || U.leute.length >= 3 + U.rang) return ''; const l = LEUTE.map((x, i) => i).filter(i => !U.leute.some(q => q.i === i) && !(U.weg || []).includes(i)); if (!l.length) return ''; if (!umsonst) { if (S.geld < crewPreis(S)) return ''; S.geld -= crewPreis(S); } const i = aus(l); U.leute.push({ i, t: zwischen(42, 78), von: S.jahr }); return `${LEUTE[i][1]} ${LEUTE[i][0]} is dabei: ${LEUTE[i][2]}.`; }
  function crewRaus(S, n) { const U = S.unter; if (!U || !U.leute.length) return ''; const x = U.leute.splice(n === undefined ? Math.floor(rnd() * U.leute.length) : n, 1)[0]; U.weg = (U.weg || []).concat([x.i]); return LEUTE[x.i][0]; }
  const uEinnahme = S => { const U = S.unter; return Math.round(U.ges.reduce((a, g) => a + GESCHAEFT[g.k][7] * [0, 1, 2.1, 4][g.st], 0) * R.fak(S.jahr) * { leise: .6, normal: 1, gross: 1.55 }[U.art] * (1 + U.gebiet * .14) * (1 + (U.bau.tarn || 0) * .08) * (U.leute.length ? { geizig: .92, fair: .8, gross: .64 }[U.anteil] : 1)); };
  // Hitze zwischen 0 und 100. Unter 20 passiert so gut wie nie wat: Wer leise bleibt, kann damit alt werden.
  const razziaP = S => { const U = S.unter; return (.004 + Math.pow(Math.max(0, U.h - 18) / 82, 1.5) * .34) * (1 - (U.bau.amt || 0) * .2); };
  function unterJahr(S) {
    const U = S.unter; if (!U || U.ruht) return; for (const g of U.ges.slice()) if (S.jahr > GESCHAEFT[g.k][4]) { U.ges = U.ges.filter(x => x !== g); melde(S, `${GESCHAEFT[g.k][1]} lohnt sich nich mehr. Die Zeiten ändern sich.`); }
    const e = Math.round(uEinnahme(S) * (S.knast ? .5 : 1)); S.geld += e; U.letzter = e; U.summe += e;
    const heiss = U.ges.reduce((a, g) => a + GESCHAEFT[g.k][8] * (.7 + g.st * .3), 0) * { leise: .4, normal: 1, gross: 2 }[U.art] * (1 - (U.bau.stollen || 0) * .13) * (S.ruhm ? 1 + S.ruhm.wert / 160 : 1);
    U.h = klemm(U.h + heiss - 6 - (U.bau.amt || 0) * 2 - (U.art === 'leise' ? 4 : 0) - U.h * .07); U.p += U.art === 'gross' ? 2.5 : U.ges.length ? 1 : 0; aufRang(S);
    for (const l of U.leute.slice()) { l.t = klemm(l.t + { geizig: -5, fair: .4, gross: 3 }[U.anteil] + (U.bau.halle || 0) * .8 - (S.knast ? 2 : 0)); if (l.t < 22 && rnd() < .14) { const n = crewRaus(S, U.leute.indexOf(l)); if (rnd() < .5) { U.h = klemm(U.h + 26); U.verrat = n; } melde(S, `${n} is weg. ${U.verrat === n ? 'Und hat geredet.' : 'Ohne Tschüss.'}`); } }
    if (!S.knast && rnd() < razziaP(S)) U.razzia = 1; if (!S.knast && U.rang > 2 && !U.krieg && rnd() < .06) U.krieg = 1;
  }

  // ================= KNAST =================
  function knast(S, n) { S.knast = { von: S.jahr, bis: S.jahr + n }; if (S.unter) { S.unter.nie = 0; S.unter.h = klemm(S.unter.h * .5); S.unter.razzia = 0; } S.f.gesessen = S.jahr; S.fam.gesessen = S.jahr; if (S.job === 'selbst') S.job = null; else if (S.job) { R.intern.merkeJob(S); S.job = null; S.stufe = 0; } S.reihe = S.reihe.filter(q => (q.z || root.SZENEN.find(z => z.id === q.id)).kn); melde(S, `${S.ich.name} muss hinter Gitter: ${n} ${n === 1 ? 'Jahr' : 'Jahre'}.`); if (hatGeheim(S, 'unterwelt')) geheimWeg(S, 'unterwelt'); }
  function frei(S, flucht) { if (!S.knast) return; const n = S.jahr - S.knast.von; S.knast = null; S.f.frei = S.jahr; if (flucht) { S.f.flucht = S.jahr; if (S.unter) S.unter.h = klemm(S.unter.h + 35); } melde(S, flucht ? `${S.ich.name} is ausgebrochen!` : `${S.ich.name} is wieder draußen, nach ${Math.max(1, n)} ${n < 2 ? 'Jahr' : 'Jahren'}.`); }

  // ================= RUHM =================
  const RUHM = { fussball: { em: '⚽', n: 'Fußball', w: 'kraft', akt: 'Dat große Spiel', mini: 'elfmeter', g: j => j < 1963 ? .6 : j < 1990 ? 2 : 7 }, buehne: { em: '🎤', n: 'Bühne', w: 'charme', akt: 'Großer Auftritt', g: () => 2.2 }, malerei: { em: '🎨', n: 'Kunst', w: 'klug', akt: 'Neue Ausstellung', g: () => 2 }, netz: { em: '📱', n: 'Netz', w: 'charme', akt: 'Live gehen', g: () => 3.2 }, volk: { em: '📣', n: 'Politik', w: 'mut', akt: 'Große Rede', g: () => 1.6 } };
  const BEKANNT = [[82, 'Weltberühmt'], [60, 'Kennt dat ganze Land'], [38, 'Kennt der ganze Pott'], [18, 'Kennt dat Viertel'], [0, 'Kennt deine Straße']], bekannt = S => BEKANNT.find(b => S.ruhm.wert >= b[0])[1];
  const ruhmGeld = S => Math.round(M(S, S.ruhm.wert * 1.1 * RUHM[S.ruhm.art].g(S.jahr)) * (S.ruhm.wert > 60 ? 1.8 : 1));
  function ruhmJahr(S) { const X = S.ruhm; if (!X || S.knast) return; if (X.wert > 4) S.geld += ruhmGeld(S); X.wert = klemm(X.wert - 2.5 - X.wert * .04); X.hoch = Math.max(X.hoch, X.wert); if (X.art === 'netz' && S.jahr > 2070) X.wert -= 3; }
  function ruhmTun(S, was, erspielt) {
    const X = S.ruhm; if (!X || X.t === S.jahr || S.knast) return ''; X.t = S.jahr; const A = RUHM[X.art], steil = d => { X.wert = klemm(X.wert + (d > 0 ? d * Math.max(.15, 1.15 - X.wert / 95) : d)); X.hoch = Math.max(X.hoch, X.wert); };
    if (was === 'auftritt') { const gut = typeof erspielt === 'boolean' ? erspielt : rnd() < .3 + S.ich[A.w] / 160; steil(gut ? zwischen(8, 15) : -zwischen(3, 7)); if (gut) wirke(S, 'gl+6'); return gut ? aus({ fussball: ['Neunzigste Minute, Winkel, Jubeltraube. Unten liegst du, oben der Torwart. Vom Gegner.', 'Drei Tore. Eins mit dem Hintern. Zählt.'], buehne: ['Sieben Zugaben. Bei der achten hat der Hausmeister mitgesungen.', 'Der Saal steht. Auch die, die vorher schon lagen.'], malerei: ['Alles verkauft. Auch der Feuerlöscher. Den hielt einer für dat Hauptwerk.'], netz: ['Drei Millionen gucken zu, wie du ne Stulle schmierst. Einer weint.'], volk: ['„Leute“, sagst du, „et is doch so.“ Zehntausend nicken.'] }[X.art]) : aus({ fussball: ['Vorbei. Weit vorbei. Der Ball is bis heute nich gefunden.'], buehne: ['Dat Mikro war aus. Zwei Stunden. Keiner hat wat gesagt.'], malerei: ['Ein Kritiker schreibt: „Mutig.“ Dat is dat schlimmste Wort, wat et gibt.'], netz: ['Du warst die ganze Zeit falsch rum. Et gucken trotzdem elf Leute.'], volk: ['Der Wind nimmt den Zettel mit. Du redest frei. Über Suppe.'] }[X.art]); }
    if (was === 'presse') { const l = [['„Wat sagen Sie dazu?“ – „Wozu?“ – „Eben!“ Titelseite.', 7, 'ru+1'], ['Du lobst deine Mutter. Dat ganze Land ruft seine Mutter an.', 9, 'ru+5 b.mutter+8'], ['Sie drucken dat Foto, auf dem du niest.', 4, 'gl-3'], ['Du sagst ma genau, wat du denkst. Ohje.', 11, 'ru-8']], x = aus(l); steil(x[1]); wirke(S, x[2]); return x[0]; }
    if (was === 'skandal') { steil(zwischen(12, 20)); for (const g of S.geh || []) g.r = klemm(g.r + 14); wirke(S, 'ru-14'); return aus(['Du heiratest im Fernsehen nen Kaktus. Et reden wirklich alle.', 'Du fällst auf dem Empfang in die Torte. Mit Anlauf.', 'Du erklärst Dortmund den Krieg. Schriftlich.']); }
    if (was === 'fans') { steil(3); wirke(S, 'ru+7 gl+8'); return aus(['Vier Stunden Autogramme. Einer wollte nur wissen, wo dat Klo is.', 'Ein kleines Mädchen sagt: „Ich will ma werden wie du.“ Du sagst: „Werd wie du.“ Dann musst du dich kurz umdrehen.']); }
  }

  // ================= ANSCHLUSS AN DIE REGELN =================
  const jahr = S => { for (const k of R.kinder(S)) kindJahr(S, k); geheimJahr(S); streitJahr(S); immoJahr(S); unterJahr(S); ruhmJahr(S); if (S.knast && S.jahr >= S.knast.bis) frei(S); if (root.ZW) root.ZW.jahr(S); if (root.NAHE) root.NAHE.jahr(S); if (root.FOLGEN) root.FOLGEN.jahr(S); };
  function sysWirke(S, w, z) {
    let m;
    if ((m = w.match(/^g\.(\w+)$/))) { if (!hatGeheim(S, m[1])) { (S.geh = S.geh || []).push({ k: m[1], r: GEHEIM[m[1]].r, von: S.jahr }); z('Getz hast du ein Geheimnis', null); } }
    else if ((m = w.match(/^-g\.(\w+)$/))) geheimWeg(S, m[1]);
    else if ((m = w.match(/^gr([+-]\d+)$/))) { for (const g of S.geh || []) g.r = klemm(g.r + +m[1]); z(+m[1] > 0 ? 'Die Leute werden neugierig' : 'Keiner ahnt wat', +m[1] < 0); }
    else if ((m = w.match(/^-n\.(\w+)$/))) S.nachlass = (S.nachlass || []).filter(n => n.k !== m[1]);
    else if (w === 'geliebt') { figur(S, 'geliebt', !S.ich.mann, S.ich.geb + zwischen(-6, 4), 60); if (S.jahr - S.figs.geliebt.geb < 20) S.figs.geliebt.geb = S.jahr - 20; }
    else if (w === '-geliebt') { delete S.figs.geliebt; geheimWeg(S, 'affaere'); }
    else if (w === 'mitgeliebt') { const f = S.figs.geliebt; delete S.figs.geliebt; geheimWeg(S, 'affaere'); if (f && !S.figs.partner) { S.figs.partner = { ...f, id: 'partner', bez: 66, erinn: [] }; S.chron.push({ j: S.jahr, t: `Neuanfang mit ${f.name}.`, gold: 1 }); z(`${f.name} ♥`, true); } }
    else if ((m = w.match(/^st([+-]\d+)$/))) { streitRunde(S, +m[1]); z(+m[1] > 0 ? 'Der Streit wird schlimmer' : 'Der Streit kühlt ab', +m[1] < 0); }
    else if ((m = w.match(/^streit\.(\w+)$/))) { const X = S.streit; if (X) { if (m[1] === 'konk') X.konk = 1; else { S.riss = (S.riss || []); if (m[1] !== 'gut') S.riss.push({ n: X.name, j: S.jahr, art: m[1], gen: S.gen, id: X.id }); const g = S.figs[X.id]; if (g) { if (m[1] === 'gut') { g.bez = 72; S.fam.versoehnt = S.jahr; } else if (m[1] === 'aus') g.fort = S.jahr; else g.bez = 14; } S.streit = null; melde(S, m[1] === 'gut' ? `Frieden mit ${X.name}. Endlich.` : m[1] === 'aus' ? `Die Familie zerbricht. ${X.name} geht für immer.` : m[1] === 'tot' ? `${X.name} is tot, und der Streit war nie zu Ende.` : `${X.name} und ${S.ich.name} reden nich mehr miteinander.`); } } }
    else if ((m = w.match(/^riss\.(\w+)$/))) { const X = (S.riss || []).filter(x => x.gen === S.gen || m[1] === 'cousin').pop(); if (X) { S.riss = S.riss.filter(x => x !== X); if (m[1] === 'heil') { const g = S.figs[X.id]; if (g && g.lebt) { delete g.fort; g.bez = 66; } } S.fam.versoehnt = S.jahr; z('Die Familie is wieder ganz', true); } }
    else if ((m = w.match(/^im([+-]\d+)$/))) { if ((S.immo || []).length) { const h = S.immo[S.immo.length - 1]; h.z = klemm(h.z + +m[1], 5, 97); z(`${h.n} ${+m[1] > 0 ? '▲' : '▼'}`, +m[1] > 0); } }
    else if (w === 'immo+') { S.immo = S.immo || []; if (S.immo.length < 8) { const t = S.jahr > 1956 ? 'mietshaus' : 'zechenhaus'; S.immo.push({ t, n: `${aus(STRASSEN)} ${zwischen(1, 98)}`, z: 55, m: 'fair', w: mieterWahl(S), von: S.jahr }); z('Du hast ein Haus!', true); } }
    else if (w === 'immo-') { if ((S.immo || []).length) { const h = S.immo.pop(); z(`${h.n} is weg`, false); } }
    else if (w === 'U.rein') { rein(S); z(`Willkommen: ${BANDE(S.jahr)}`, null); }
    else if (w === 'U.weg') { S.unter = null; geheimWeg(S, 'unterwelt'); z('Du bist raus', null); }
    else if (w === 'U.erbe') { S.unter.ruht = 0; S.unter.seit = S.jahr; S.f.ganove = S.jahr; if (!hatGeheim(S, 'unterwelt')) (S.geh = S.geh || []).push({ k: 'unterwelt', r: 5, von: S.jahr }); z(`Du bist getz: ${uRang(S)}`, true); }
    else if (w === 'U.boss') { S.unter.rang = 4; S.unter.gebiet = Math.max(1, S.unter.gebiet); melde(S, `${S.ich.name} übernimmt: ${uRang(S)}.`); z(`Neuer Rang: ${uRang(S)}`, true); }
    else if ((m = w.match(/^hi([+-]\d+)$/))) { if (S.unter) { S.unter.h = klemm(S.unter.h + +m[1]); z(+m[1] > 0 ? 'Et wird heißer' : 'Et kühlt ab', +m[1] < 0); } }
    else if ((m = w.match(/^re([+-]\d+)$/))) { if (S.unter) { S.unter.p = Math.max(0, S.unter.p + +m[1]); z(`Respekt ${+m[1] > 0 ? '▲' : '▼'}`, +m[1] > 0); aufRang(S); } }
    else if ((m = w.match(/^tr([+-]\d+)$/))) { if (S.unter) { for (const l of S.unter.leute) l.t = klemm(l.t + +m[1]); z(`Treue ${+m[1] > 0 ? '▲' : '▼'}`, +m[1] > 0); } }
    else if ((m = w.match(/^T\.(\w+)$/))) { const l = R.kinder(S).filter(k => k.lebt && !k.fort).sort((x, y) => y.bez - x.bez); if (l.length) { testament(S, m[1], m[1] === 'lieb' ? l[0].id : undefined); z(testamentText(S), null); } }
    else if (w === 'crew+') { const t = crewDazu(S, true); if (t) z(t.split(' is dabei')[0] + ' is dabei', true); }
    else if (w === 'crew-') { const n = crewRaus(S); if (n) z(`${n} is weg`, false); }
    else if ((m = w.match(/^gb([+-]1)$/))) { if (S.unter) { S.unter.gebiet = klemm(S.unter.gebiet + +m[1], 0, 6); z(`Gebiet ${+m[1] > 0 ? '▲' : '▼'}`, +m[1] > 0); aufRang(S); } }
    else if (w === 'ges-') { if (S.unter && S.unter.ges.length) { const g = S.unter.ges.pop(); z(`${GESCHAEFT[g.k][1]} is zu`, false); } }
    else if ((m = w.match(/^knast\+(\d+)$/))) { const n = Math.max(1, +m[1] + (S.unter ? Math.floor(S.unter.rang / 2) : 0) + (S.f.gesessen !== undefined ? 1 : 0)); knast(S, n); z(`${n} ${n === 1 ? 'Jahr' : 'Jahre'} Knast`, false); }
    else if ((m = w.match(/^kz([+-]\d+)$/))) { if (S.knast) { S.knast.bis = Math.max(S.jahr + 1, S.knast.bis + +m[1]); z(+m[1] > 0 ? 'Dat dauert länger' : 'Früher raus!', +m[1] < 0); } }
    else if (w === 'raus') frei(S); else if (w === 'flucht') { frei(S, 1); z('Freiheit!', true); }
    else if ((m = w.match(/^ruhm\.(\w+)$/))) { if (m[1] === 'weg') S.ruhm = null; else if (!S.ruhm) { S.ruhm = { art: m[1], wert: 14, hoch: 14, von: S.jahr }; S.f.ruhm = S.jahr; z('Dein Name spricht sich rum', true); melde(S, `${S.ich.name} wird bekannt: ${RUHM[m[1]].n}.`); } }
    else if ((m = w.match(/^rw([+-]\d+)$/))) { if (S.ruhm) { S.ruhm.wert = klemm(S.ruhm.wert + +m[1]); S.ruhm.hoch = Math.max(S.ruhm.hoch, S.ruhm.wert); z(`Ruhm ${+m[1] > 0 ? '▲' : '▼'}`, +m[1] > 0); } }
    else if ((m = w.match(/^gro([+-]\d+)$/))) { const f = S.figs[S.fokus]; if (f) f.groll = klemm((f.groll || 0) + +m[1]); }
    else if ((m = w.match(/^la\.(\w+)$/))) { root.ZW.lageStart(S, m[1]); z(`${root.ZW.LAGE[m[1]][0]} Dat geht getz ne Weile so`, null); }
    else if (w === 'lage-') root.ZW.lageEnde(S);
    else if (w === 'heimkehr') { const f = S.figs[S.verschwunden]; if (f) { delete f.fort; f.bez = klemm(f.bez + 22); z(`${f.name} is wieder da`, true); } delete S.verschwunden; }
    else if (w === 'fortbleibt') delete S.verschwunden;
    else return !!(root.FOLGEN && root.FOLGEN.wirke(S, w, z)) || !!(root.NAHE && root.NAHE.wirke(S, w)); return true;
  }
  // Nach den Pflicht-Szenen der Systeme die Auslöser zurücksetzen
  function nachSzene(S, z) { if (z.id.startsWith('u_razzia') && S.unter) S.unter.razzia = 0; if (z.id === 'u_revier' && S.unter) S.unter.krieg = 0; if (z.id === 'u_verrat' && S.unter) delete S.unter.verrat; if (z.id.startsWith('auf_')) { geheimWeg(S, z.id.slice(4)); delete S.auf; } if (z.k && S.figs[S.fokus] && z.gr === 'heimkehrer') delete S.figs[S.fokus].zurueck; }
  function wort(S, id, k) {
    const eigen = root.NAHE && root.NAHE.wort(S, id); if (eigen !== undefined) return eigen;
    const X = S.streit, U = S.unter, h = (S.immo || [])[(S.immo || []).length - 1];
    return id === 'gegner' ? (X ? X.name : 'Jemand') : id === 'wunsch' ? (k && k.wunsch ? WUNSCH[k.wunsch][1] : 'wat ganz anderes') : id === 'weg' ? (S.figs[S.verschwunden] || { name: 'Dat Kind' }).name : id === 'bande' ? BANDE(S.jahr) : id === 'komm' ? (U ? U.komm : 'Der Kommissar') : id === 'crew' ? (U && U.leute.length ? LEUTE[U.leute[U.leute.length - 1].i][0] : 'Finger-Paule') : id === 'verrat' ? (U && U.verrat || 'Einer von euch') : id === 'vorher' ? (U && U.vor || 'Vatter') : id === 'immo' ? (h ? h.n : 'Dat Haus') : id === 'mieter' ? (h ? MIETER[h.w][1] : 'der Mieter') : id === 'riss' ? ((S.riss || []).slice(-1)[0] || { n: 'Jemand' }).n : id === 'jahre' ? String(S.knast ? Math.max(1, S.knast.bis - S.jahr) : 1) : id === 'nachlass' ? ((S.nachlass || [])[0] || { wer: 'Vatter' }).wer : '';
  }
  function nachruf(S) { const U = S.unter && !S.unter.ruht ? S.unter : null, X = S.ruhm, m = S.ich.mann, v = (S.immo || []).length; return [[U && U.rang > 4, m ? 'Der Pate vom Pott' : 'Die Patin vom Pott'], [U && U.nie && S.jahr - U.seit > 24, 'Ein Leben lang nie erwischt'], [S.knast, 'Hinter Gittern, aber nie allein'], [S.f.flucht !== undefined, 'Einfach durch die Wand gegangen'], [X && X.hoch > 80, 'Den Namen kennt die ganze Welt'], [v > 5, 'Die halbe Straße hat gehört ' + (m ? 'ihm' : 'ihr')], [X && X.hoch > 58, 'Dat ganze Land hat applaudiert'], [U && U.rang > 2, 'Tagsüber nett, nachts Legende']]; }

  root.SYS = { jahr, wirke: sysWirke, nachSzene, wort, erbe, nachruf, CHAR, WUNSCH, kindWerden, GEHEIM, hatGeheim, vertuschen, vertuschPreis, beichten, testament, testamentText, IMMO, MIETER, MIETE, markt, immoWert, immoMiete, renPreis, immoKaufen, immoRenovieren, immoVerkaufen, mieterWechsel, RANG, RP, BANDE, LEUTE, DINGER, GESCHAEFT, BAU, bauPreis, geschPreis, uRang, geschMax, dingListe, ding, bauen, geschaeft, geschZu, crewDazu, crewRaus, crewPreis, uEinnahme, razziaP, rein, umhoeren, RUHM, bekannt, ruhmGeld, ruhmTun };
  if (typeof module !== 'undefined') module.exports = root.SYS;
})(typeof window !== 'undefined' ? window : globalThis);

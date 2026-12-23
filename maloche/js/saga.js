// Dat große Ende: 2026 wird abgerechnet, auf acht Ebenen. Dafür gibt et Grubengold, und dat bleibt für alle weiteren Familien.
(function (root) {
  const R = root.REGELN, F = root.FOLGEN, { klemm, aus, wirke, figur } = R.intern, ENDE = 2026, KEY = 'pottblut_meta';
  // ---- Schatzkammer, unabhängig vom Spielstand ----
  let fluechtig = null; const leer = () => ({ gold: 0, frei: [], laeufe: [] });
  function meta() { if (fluechtig) return fluechtig; let m = null; try { m = JSON.parse(root.localStorage.getItem(KEY)); } catch (e) {} return fluechtig = { ...leer(), ...(m || {}) }; }
  function merken() { try { root.localStorage.setItem(KEY, JSON.stringify(fluechtig)); } catch (e) {} }
  function mischen(m) { if (!m || !Array.isArray(m.frei)) return; const a = meta(); a.gold = Math.max(a.gold, +m.gold || 0); a.frei = [...new Set(a.frei.concat(m.frei.filter(x => HERKUNFT[x] || STUECK[x])))]; if ((m.laeufe || []).length > a.laeufe.length) a.laeufe = m.laeufe.slice(-30); if (m.auftrag) { a.auftrag = a.auftrag || {}; for (const k in m.auftrag) a.auftrag[k] = Math.max(a.auftrag[k] || 0, +m.auftrag[k] || 0); } merken(); }

  // Herkunft: wie dein Leben losgeht. [Emoji, Name, Satz, Preis, tun]
  const kann = (S, k) => (S.staerken = S.staerken || []).push(k), narbe = (S, k) => (S.narben = S.narben || []).push(k);
  const HERKUNFT = {
    kumpel: ['⛏️', 'Kumpelkind', 'Kohle, Kittel, Kaninchenstall. So fängt et an', 0, () => {}],
    bude: ['🍬', 'Budenkind', 'Aufgewachsen zwischen Brötchen und Bierkästen. Du kennst jeden', 0, S => { S.ich.charme = klemm(S.ich.charme + 10); S.ruf = 15; S.geld = Math.round(6 * R.fak(S.jahr)); S.ich.kraft = klemm(S.ich.kraft - 6); }],
    strasse: ['🧳', 'Straßenkind', 'Keine Eltern, kein Geld, kein Bett. Zählt am Ende 25 % mehr', 6, S => { for (const i of ['vater', 'mutter']) if (S.figs[i]) S.figs[i].fort = S.jahr; S.ich.mut = klemm(S.ich.mut + 22); S.ich.gluck = 45; kann(S, 'phoenix'); S.bonus = 1.25; }],
    ganove: ['🎩', 'Kind der Unterwelt', 'Mit 18 wartet unter der Straße ein Stuhl auf dich', 8, S => { S.unter = { rang: 2, h: 6, p: 30, leute: [{ i: 0, t: 70, von: S.jahr }, { i: 1, t: 74, von: S.jahr }], bau: { stollen: 1 }, ges: [{ k: 'wetten', st: 1 }, { k: 'brennerei', st: 1 }], art: 'normal', anteil: 'fair', gebiet: 1, seit: S.jahr, nie: 1, coups: 0, summe: 0, komm: 'Kommissar Dackelmann', ruht: 1, vor: S.figs.vater.name }; S.ich.mut = klemm(S.ich.mut + 10); S.ruf = -12; }],
    zirkus: ['🎪', 'Zirkuskind', 'In der Manege geboren. Die Leute klatschen, wenn du niest', 9, S => { S.ruhm = { art: 'buehne', wert: 26, hoch: 26, von: S.jahr }; S.f.ruhm = S.jahr; S.ich.charme = klemm(S.ich.charme + 16); S.ich.klug = klemm(S.ich.klug - 6); }],
    tueftler: ['🔬', 'Tüftlerkind', 'Der Schuppen raucht, seit du denken kannst', 10, S => { S.ich.klug = klemm(S.ich.klug + 20); S.f.tueftler = S.jahr; kann(S, 'gluecksgriff'); S.ich.kraft = klemm(S.ich.kraft - 8); }],
    vermieter: ['🔑', 'Hausbesitzerkind', 'Zwei Mietshäuser und neununddreißig Schlüssel. Keiner passt', 12, S => { wirke(S, 'immo+ immo+'); S.haus = Math.max(S.haus, 1); S.ruf = -8; }],
    fabrik: ['👑', 'Fabrikantenkind', 'Villa, Geld und keiner, der ehrlich zu dir is', 14, S => { S.haus = 3; S.reichGeb = Math.round(900 * R.fak(S.jahr)); S.geld = S.reichGeb; S.ruf = -28; narbe(S, 'misstrau'); S.ich.gluck = 50; S.ich.kraft = klemm(S.ich.kraft - 12); S.bonus = .85; }]
  };
  // Erbstücke: gelten für jede Generation der Familie
  const STUECK = { groschen: ['🪙', 'Glücksgroschen', 'Wat schiefgehen kann, geht öfter gut', 9], loeffel: ['🥄', 'Ommas Kochlöffel', 'Zweimal pro Leben „Omma erzählt dat anders“', 7], lampe: ['🏮', 'Oppas Grubenlampe', 'Schläge aufs Glück tun nur halb so weh', 9], uhr: ['⌚', 'Die Taschenuhr', 'Dein Körper macht länger mit', 10] }, STAERKE = { groschen: 'gluecksgriff', lampe: 'dickfell', uhr: 'zaeh' };
  const frei = k => (HERKUNFT[k] && !HERKUNFT[k][3]) || meta().frei.includes(k);
  function kaufen(k) { const m = meta(), p = (HERKUNFT[k] || STUECK[k])[3]; if (frei(k) || m.gold < p) return false; m.gold -= p; m.frei.push(k); merken(); return true; }
  function anwenden(S, herkunft, stueck) { S.erste = S.jahr; if (S.jahr > 1940) S.einzel = 1; if (HERKUNFT[herkunft] && frei(herkunft)) { S.herkunft = herkunft; HERKUNFT[herkunft][4](S); } if (STUECK[stueck] && frei(stueck)) { S.stueck = stueck; stueckTun(S); } return S; }
  function stueckTun(S) { if (S.stueck === 'loeffel') S.omma = 2; else if (STAERKE[S.stueck] && !F.hat(S, STAERKE[S.stueck])) kann(S, STAERKE[S.stueck]); }

  // ---- Mitschreiben über alle Generationen ----
  const saga = S => S.saga || (S.saga = { v: 0, ruf: 0, ziele: 0, fall: 0, auf: 0, unter: 0, ruhm: 0, gluck: [], bez: [], fall2: 0 });
  function jahr(S) { const g = saga(S); g.v = Math.max(g.v, F.vermoegen(S)); g.ruf = Math.max(g.ruf, S.ruf); if (S.fall && S.fall.st > 1) g.fall = 1; if (F.hat(S, 'phoenix') && g.fall) g.auf = 1; if (S.unter && !S.unter.ruht) g.unter = Math.max(g.unter, S.unter.rang); if (S.ruhm) g.ruhm = Math.max(g.ruhm, S.ruhm.wert); }
  function abschluss(S) { const g = saga(S), l = ['partner', 'freund', 'g1', 'g2'].map(i => S.figs[i]).concat(R.kinder(S)).filter(f => f && f.lebt); g.gluck.push(Math.round(S.ich.gluck)); g.bez.push(l.length ? Math.round(l.reduce((a, f) => a + (f.fort ? 0 : f.bez), 0) / l.length) : 20); }
  function erbe(S, N) { abschluss(S); N.saga = S.saga; for (const k of ['erste', 'einzel', 'frei', 'abgerechnet', 'stueck', 'herkunft', 'bonus']) if (S[k] !== undefined) N[k] = S[k]; stueckTun(N); }
  const fertig = S => S.jahr >= ENDE && !S.frei && !S.einzel;

  // ---- Die Abrechnung ----
  const stern = (w, g) => g.filter(x => w >= x).length, mittel = l => l.length ? l.reduce((a, b) => a + b, 0) / l.length : 0;
  const HALTUNG = ['ruth_gerettet', 'ruth_geholfen', 'katz', 'tunnel_gerettet', 'standhaft', 'bild_zurueck', 'held', 'stolperstein', 'friede_protz', 'hektor', 'versoehnt', 'familie_ganz', 'v_siedlung', 'v_wg'];
  function auswerten(S) {
    if (S.abgerechnet) return S.abgerechnet; abschluss(S); const g = saga(S), fam = S.fam, n = k => fam[k] !== undefined, orte = Object.keys(fam).filter(k => /^v_/.test(k)).length + ['bolzplatz', 'linde', 'museum'].filter(n).length, wahr = Object.keys(fam).filter(k => /^wahr_/.test(k)).length, risse = (S.riss || []).filter(x => x.art === 'aus' || x.art === 'kalt').length, gut = HALTUNG.filter(n).length - (n('tunnel_verraten') ? 2 : 0) - (n('gesessen') ? .5 : 0), E = S.einzel;
    const kurz = (S.erste || 1890) >= 1930, x = (l, f = .5) => E ? l.map(v => v * f) : kurz ? l.map(v => v * (f + 1) / 2) : l; // kürzere Strecke, kleinere Hürden
    const P = [
      ['💰', 'Wohlstand', stern(g.v, x([350, 1400, 4500, 13000, 32000])), ['Ihr hattet nie viel. Aber immer Pommes.', 'Et hat gereicht. Meistens.', 'Man konnte sich wat leisten.', 'Da staunt sogar die Sparkasse.', 'Der alte Protz müsste bei euch klingeln.', 'So viel Geld gibt et im Pott eigentlich gar nich.']],
      ['💛', 'Zusammenhalt', Math.max(0, stern(mittel(g.bez), [34, 47, 57, 66, 75]) - Math.min(2, risse)), ['Jeder isst allein.', 'Man sieht sich auf Beerdigungen.', 'Zu Weihnachten sind alle da. Kurz.', 'Bei euch steht immer ein Teller mehr.', 'Ihr streitet laut und vertragt euch lauter.', 'Wer euch einen wegnimmt, kriegt et mit allen zu tun.']],
      ['☀️', 'Glück', stern(mittel(g.gluck), [40, 53, 64, 73, 81]), ['Gelacht wurde woanders.', 'Et gab gute Tage. Einzelne.', 'Et war, wie et war.', 'Man hat euch oft pfeifen hören.', 'Ihr habt et gut gehabt, und ihr habt et gemerkt.', 'So glücklich, dat die Nachbarn gefragt ham, wat ihr nehmt.']],
      ['📯', 'Ansehen', stern(g.ruf, x([25, 48, 68, 84, 94], .8)), ['„Wer?“', 'Man kennt euch vom Sehen.', 'Man grüßt euch zuerst.', 'Euer Name öffnet Türen.', 'Wenn ihr kommt, rückt man zusammen.', 'Nach euch heißt ne Straße. Die lange.']],
      ['🏘️', 'Viertel', stern(orte, x([1, 2.5, 4, 6.5, 9], .35)), ['Dat Viertel stand auch ohne euch rum.', 'Eine Sache steht noch wegen euch.', 'Ein paar Ecken gibt et nur, weil ihr da wart.', 'Ohne euch wär hier alles Parkhaus.', 'Die Stadt müsste euch Miete zahlen.', 'Dat hier IS euer Viertel.']],
      ['🕯️', 'Haltung', stern(gut, !E && kurz ? [1, 2, 3, 4, 5] : x([1, 2.5, 4.5, 6.5, 9], .35)), ['Wenn et drauf ankam, habt ihr weggeguckt.', 'Einmal habt ihr et richtig gemacht.', 'Meistens habt ihr gewusst, wat richtig is.', 'Et gibt Leute, die leben, weil ihr da wart.', 'Ihr habt euch nich verbogen. Nie lange jedenfalls.', 'In den dunkelsten Jahren war bei euch Licht.']],
      ['🎭', 'Abenteuer', stern(wahr * 1.6 + g.ruhm / 34 + g.unter * .75 + (g.auf ? 1 : 0), x([1, 2.2, 3.8, 5.5, 7.5])), ['Et war ein ruhiges Jahrhundert.', 'Einmal war richtig wat los.', 'Da gibt et wat zu erzählen.', 'Dat glaubt euch keiner.', 'Man sollte nen Film draus machen.', 'Der Film würd zu lang.']],
      ['🏔️', 'Ziele', stern(g.ziele, x([1, 3, 5, 8, 11], .45)), ['Pläne waren da.', 'Eins habt ihr geschafft.', 'Ihr habt euch wat vorgenommen und et gemacht.', 'Wat ihr anpackt, wird wat.', 'Ihr gebt nich auf.', 'Unaufhaltsam. Mit Pausen für Kaffee.']]
    ].map(p => ({ em: p[0], n: p[1], s: p[2], t: p[3][p[2]] }));
    const roh = P.reduce((a, p) => a + p.s, 0), summe = Math.round(roh * (S.bonus || 1)), T = P.slice().sort((a, b) => b.s - a.s)[0];
    const TITEL = { Wohlstand: 'Die Reichen vonner Ruhr', Zusammenhalt: 'Die, die zusammenhalten', Glück: 'Die Glückspilze vom Pott', Ansehen: 'Die mit dem guten Namen', Viertel: 'Die Seele vom Viertel', Haltung: 'Die Aufrechten', Abenteuer: 'Die Legenden', Ziele: 'Die Unaufhaltsamen' }, titel = roh < 7 ? 'Die, die einfach da waren' : g.unter > 3 && T.n === 'Abenteuer' ? 'Die Könige unter Tage' : TITEL[T.n];
    const e = S.abgerechnet = { P, summe, roh, bonus: S.bonus || 1, titel, gen: S.gen, von: S.erste || (S.ahnen[0] ? S.ahnen[0].geb : S.ich.geb), bis: S.jahr, note: summe >= 32 ? 'Eine Familie, über die man singt' : summe >= 24 ? 'Ganz großes Kino' : summe >= 16 ? 'Da kann man stolz drauf sein' : summe >= 9 ? 'Ordentlich malocht' : 'Et war nich immer leicht' };
    if (n('vfl') && (S.vflz || 0) >= 6) e.vfl = { seit: fam.vfl, z: S.vflz, gold: S.vflz >= 14 ? 3 : 2 }; const m = meta(); if ((fam.kugen || 1) > 1) e.ku = { gen: fam.kugen, gold: fam.kugen > 2 ? 3 : 1 }; if (root.AUFTRAG) e.auf = root.AUFTRAG.schluss(S, true).concat((S.auftrag || {}).alt || []).filter((x, i, l) => l.indexOf(x) === i); m.gold += summe + (e.vfl ? e.vfl.gold : 0) + (e.ku ? e.ku.gold : 0); m.laeufe = m.laeufe.concat([{ n: S.ich.nach, t: titel, s: summe, v: e.von, b: S.jahr, g: S.gen + 1 }]).slice(-30); merken(); return e;
  }
  const haltung = S => HALTUNG.filter(k => S.fam[k] !== undefined).length;
  root.SAGA = { haltung, ENDE, HERKUNFT, STUECK, meta, merken, mischen, frei, kaufen, anwenden, jahr, erbe, fertig, auswerten };
  if (typeof module !== 'undefined') module.exports = root.SAGA;
})(typeof window !== 'undefined' ? window : globalThis);

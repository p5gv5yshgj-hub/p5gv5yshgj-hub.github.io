// Regeln von „Pottblut“: Leben, Figuren, Geld, Zeit. Ohne Anzeige, läuft auch in Node zum Testen.
(function (root) {
  const rnd = () => root.REGELN.zufall(), zwischen = (a, b) => a + Math.floor(rnd() * (b - a + 1)), aus = l => l[Math.floor(rnd() * l.length)];
  const klemm = (x, a = 0, b = 100) => Math.max(a, Math.min(b, x));

  const NAMEN = [
    [1905, 'Heinrich Wilhelm Karl August Gustav Hermann Otto Ernst Emil Paul Johann Friedrich', 'Hedwig Martha Anna Emma Frieda Bertha Luise Elisabeth Minna Klara Auguste Ida'],
    [1938, 'Heinz Günter Werner Kurt Walter Erich Willi Hans Horst Alfred Ewald Fritz', 'Hilde Irmgard Gertrud Ilse Käthe Lieselotte Edith Else Erna Ruthild Inge Waltraud'],
    [1965, 'Manfred Klaus Jürgen Wolfgang Uwe Bernd Dieter Rainer Detlef Norbert Peter Rolf', 'Renate Monika Karin Ursula Brigitte Gisela Bärbel Petra Gabi Angelika Uschi Heike'],
    [1995, 'Thomas Stefan Andreas Sven Frank Michael Dirk Mehmet Marcel Dennis Kevin Oliver', 'Sandra Nicole Stefanie Tanja Anja Melanie Ayşe Nadine Jessica Yvonne Katja Silke'],
    [3000, 'Leon Finn Emre Paul Noah Ben Ali Luis Jonas Matteo Theo Milan', 'Mia Emma Lina Elif Hannah Lea Marie Zoe Ella Nele Aylin Frieda']];
  const NACH = 'Schimanek Nowak Stratmann Kaminski Borgmann Piontek Schulte Wischnewski Overbeck Grabowski Kellermann Jankowski'.split(' ');
  function name(mann, geb, ohne = []) { const l = NAMEN.find(n => geb <= n[0])[mann ? 1 : 2].split(' ').filter(n => !ohne.includes(n)); return aus(l); }

  // Jahre, in denen sich dat Geld ändert, und wie viel ne Mark von 1900 wert is
  const FAK = [[1890, 1], [1914, 1.1], [1924, 1.6], [1939, 1.8], [1948, 2.5], [1955, 4], [1960, 6], [1970, 12], [1980, 24], [1990, 34], [2001, 45], [2002, 23], [2026, 42], [2060, 80], [2200, 400]];
  const fak = j => { for (let i = 1; i < FAK.length; i++) if (j <= FAK[i][0]) { const [a, x] = FAK[i - 1], [b, y] = FAK[i]; return x + (y - x) * (j - a) / (b - a); } return 400; };
  const waehrung = j => j < 1924 ? 'Mark' : j < 1948 ? 'RM' : j < 2002 ? 'DM' : '€';

  // Berufe: [Männer, Frauen, Jahreslohn in Mark von 1900]
  const JOBS = {
    zeche: { n: 'Zeche', em: '⛏️', ab: 1800, bis: 2017, nur: 'm', st: [['Pferdejunge', '', 500], ['Schlepper', '', 900], ['Lehrhauer', '', 1250], ['Hauer', '', 1650], ['Steiger', '', 2700], ['Obersteiger', '', 4000], ['Betriebsführer', '', 7000]], sperre: [4, 'bergschule'] },
    stahl: { n: 'Stahlwerk', em: '🔥', ab: 1800, bis: 2100, nur: 'm', st: [['Laufbursche', '', 450], ['Hilfsarbeiter', '', 900], ['Walzer', '', 1400], ['Vorarbeiter', '', 1900], ['Meister', '', 2700], ['Werksleiter', '', 6000]] },
    laden: { n: 'Laden', em: '🛍️', ab: 1800, bis: 3000, st: [['Lehrling', 'Lehrmädchen', 350], ['Verkäufer', 'Verkäuferin', 900], ['Filialleiter', 'Filialleiterin', 1600], ['Ladenbesitzer', 'Ladenbesitzerin', 2600], ['Kaufhausbesitzer', 'Kaufhausbesitzerin', 8000]] },
    haushalt: { n: 'In Stellung', em: '🧹', ab: 1800, bis: 1950, nur: 'f', st: [['', 'Dienstmädchen', 350], ['', 'Köchin', 700], ['', 'Hausdame', 1300]] },
    naeh: { n: 'Schneiderei', em: '🧵', ab: 1800, bis: 3000, st: [['Nähgehilfe', 'Näherin', 450], ['Schneider', 'Schneiderin', 950], ['Schneidermeister', 'Schneidermeisterin', 1700], ['Modehaus-Chef', 'Modehaus-Chefin', 5000]] },
    pflege: { n: 'Krankenhaus', em: '🩹', ab: 1880, bis: 3000, st: [['Hilfspfleger', 'Hilfsschwester', 500], ['Pfleger', 'Krankenschwester', 1000], ['Oberpfleger', 'Oberschwester', 1700], ['Pflegedirektor', 'Pflegedirektorin', 3500]] },
    amt: { n: 'Amt', em: '🗂️', ab: 1800, bis: 3000, st: [['Laufbursche', 'Tippfräulein', 450], ['Schreiber', 'Schreiberin', 1100], ['Sekretär', 'Sekretärin', 1700], ['Amtmann', 'Amtfrau', 2800], ['Stadtdirektor', 'Stadtdirektorin', 6500]], klug: 45 },
    lehrer: { n: 'Schule', em: '📚', ab: 1800, bis: 3000, st: [['Hilfslehrer', 'Hilfslehrerin', 1000], ['Lehrer', 'Lehrerin', 1900], ['Rektor', 'Rektorin', 3500]], flag: 'gymnasium' },
    arzt: { n: 'Praxis', em: '🩺', ab: 1800, bis: 3000, st: [['Assistenzarzt', 'Assistenzärztin', 1800], ['Knappschaftsarzt', 'Knappschaftsärztin', 4000], ['Chefarzt', 'Chefärztin', 9000]], flag: 'studiert' },
    handwerk: { n: 'Handwerk', em: '🔨', ab: 1800, bis: 3000, st: [['Lehrling', 'Lehrling', 400], ['Geselle', 'Gesellin', 1200], ['Meister', 'Meisterin', 2200], ['Firmenchef', 'Firmenchefin', 5500]] },
    polizei: { n: 'Polizei', em: '🚓', ab: 1850, bis: 3000, von: 20, st: [['Schutzmann', 'Polizistin', 1200], ['Wachtmeister', 'Hauptwachtmeisterin', 1700], ['Kommissar', 'Kommissarin', 2800], ['Polizeirat', 'Polizeirätin', 5000]], frauAb: 1926 },
    politik: { n: 'Politik', em: '📣', ab: 1919, bis: 3000, st: [['Vertrauensmann', 'Vertrauensfrau', 1300], ['Gewerkschaftssekretär', 'Gewerkschaftssekretärin', 2200], ['Stadtrat', 'Stadträtin', 3500], ['Oberbürgermeister', 'Oberbürgermeisterin', 8000]], flag: 'politik', pause: [1933, 1945] },
    opel: { n: 'Opel', em: '🚗', ab: 1962, bis: 2013, st: [['Bandarbeiter', 'Bandarbeiterin', 1500], ['Vorarbeiter', 'Vorarbeiterin', 2100], ['Schichtleiter', 'Schichtleiterin', 3000]] },
    it: { n: 'Computer', em: '💻', ab: 1985, bis: 3000, st: [['Programmierer', 'Programmiererin', 2000], ['Teamleiter', 'Teamleiterin', 3500], ['Firmengründer', 'Firmengründerin', 9000]], klug: 55 },
    energie: { n: 'Grubenwärme', em: '♨️', ab: 2030, bis: 3000, st: [['Techniker', 'Technikerin', 2200], ['Ingenieur', 'Ingenieurin', 3800], ['Leiter Grubenwärme', 'Leiterin Grubenwärme', 8000]] }
  };
  const HAEUSER = [['Zechenwohnung', 0], ['Größere Wohnung', 150], ['Eigenes Häusken', 900], ['Haus mit Garten', 2000], ['Villa', 8000]];
  const DINGE = {
    fahrrad: ['🚲', 'Fahrrad', 60, 1895, 'ge+4 gl+4'], taubenschlag: ['🕊️', 'Taubenschlag', 40, 1890, 'gl+6 ru+2'], garten: ['🥕', 'Schrebergarten', 50, 1890, 'ge+5 gl+5'], buecher: ['📚', 'Bücherregal', 30, 1890, 'kl+6'],
    klavier: ['🎹', 'Klavier', 150, 1890, 'ch+6 ru+4'], radio: ['📻', 'Radio', 80, 1926, 'gl+7'], fernseher: ['📺', 'Fernseher', 120, 1953, 'gl+7 ru+3'], auto: ['🚗', 'Auto', 300, 1950, 'gl+10 ru+6'], urlaub: ['🏖️', 'Urlaub in Italien', 100, 1955, 'gl+14 b.partner+8'], computer: ['🖥️', 'Computer', 100, 1985, 'kl+5 gl+4']
  };
  const ERINN = {
    erster: 'Du hast dich danebengesetzt, als keiner wollte.', ausgelacht: 'Du hast damals mitgelacht.', raeder: 'Du hast mir Räder geschnitzt. Viereckige.', bonbon: 'Du hast ein Bonbon geklaut und ich hab geschwiegen.', geschenkt: 'Fragen is besser als klauen.', gefegt: 'Du hast unsern Laden gefegt.', pfuetze: 'Du hast mich inne Pfütze geschubst.', nase: '„Ne Nase mit Schuhen dran.“', murmeln: 'Du hast mit mir Murmeln gespielt.',
    getanzt: 'Bis vier Uhr morgens getanzt.', halbzwei: '„Wie heißt du?“ – „Halb zwei!“', papagei: 'Der Papagei mochte dich zuerst.', foto: 'Dein Foto war zehn Jahre alt.', kneipe: 'Ich hab in der Kneipe ans Glas geklopft.', beule: 'Zwei Beulen, eine Ehe.', taube2: 'Die Taube auf deinem Hut.', vordach: 'Dat Ja unterm Vordach.', scheibe2: 'Die Scheibe war dein Schuss.', hof: 'Zwei Wochen Schulhof fegen, zusammen.', flickenball: 'Mein Flickenball, 14:14.', trikot: 'Mein erstes Trikot hängt bei dir.', kassette: 'Die Kassette mit meiner Mutter drauf.', sonderzug: 'Der Sonderzug!',
    zug: 'Der Kohlenzug, weißte noch?', gewarnt: 'Du hast mich vom Zug abgehalten.', verpfiffen: 'Du hast mich verpfiffen.', gedeckt: 'Zehn Schläge für mich.', ausrede: '„Et war windig!“', pass: 'Dein Pass, mein Tor.', buch: 'Du hast dat Buch in zwei Nächten gelesen.', vorgelesen: 'Du hast mir vorgelesen und nich gelacht.', gepflegt: 'Du warst die ganze Nacht da.', geliehen: 'Ich hab et nie aufgeschrieben.', taube: 'Du hast die Kaiserin gesund gemacht.',
    gymnasium: 'Du durftest. Mach wat draus.', verboten: 'Ich hab dir dat Gymnasium verboten.', naehgeld: 'Mein Nähgeld war gut angelegt.', auge: 'Dat blaue Auge tut immer noch weh.', lohn: 'Du hast den ganzen Lohn abgegeben.', zuckerwatte: 'Zuckerwatte im Gesicht.', rose: 'Deine Rose hab ich noch.', fuesse: 'Du bist mir aufe Füße getreten.', geredet: 'Wir haben geredet, bis die Stühle oben waren.', scheibe: 'Mein Ring is ne Unterlegscheibe.', ring: 'Ein Jahr Stullen ohne Wurst, für meinen Ring.',
    wand: 'Die Familie anner Küchenwand.', pruegelei: '„Hast du gewonnen?“', schule: 'Du hast mir die Schule bezahlt.', frei: 'Ich durfte machen, wat ich wollte.', treppe: 'Der Abend aufe Treppe.', tisch: '„Solange du deine Füße …“', gelogen: '„Überstunden“, ja?', koffer: 'Der Koffer stand schon.', entschuldigt: 'Du hast dich entschuldigt. Spät, aber doch.', geld: 'Du hast nich gefragt, nur gegeben.', abgewiesen: 'Ich stand im Regen.', spitzel: 'Ich hab den Zettel gesehen.', bank: 'Du hast dich zu mir gesetzt.',
    gerettet: 'Vier Stunden, mit bloßen Händen.', hilfe: 'Du bist gerannt und hast Hilfe geholt.', regen: 'Durch den Regen, unterm Mantel.', katze: 'Du hast meine Katze gerettet.', erzaehlt: 'Du hast mir alles erzählt.', brot: 'Dein letztes Brot, mein letztes Brot.', streikbruch: 'Du bist eingefahren. Ich nich.', marcel: 'Du bist raus und hast ihn geholt.', gehalten: 'Du hast mich festgehalten.', gekauft: 'Du bist reingekommen. Vorne.', hintertuer: 'Du kamst durch die Hintertür.', vorbei: 'Du bist vorbeigegangen.',
    versteckt: 'Eine Nacht in deiner Küche.', mantel: 'Du hast mir den Mantel gegeben.', tuer: 'Du hast nich aufgemacht.', bahnhof: 'Du hast mich am Bahnhof festgehalten.', gegraben: 'Du hast mich ausgegraben.', wahrheit: 'Du hast die Wahrheit geschrieben.', schein: 'Du hast mir den Schein gegeben.'
  };

  // Wofür nimmst du dir Zeit? [Emoji, Name, Wirkung, Sätze, Bedingung]
  const ZEIT = {
    lernen: ['📖', 'Lernen', 'kl+3', ['Dein Kopf raucht mehr als der Schornstein.', 'Du kannst getz Prozentrechnen. Dat macht einsam.', 'Du liest alles, sogar die Rückseite vom Waschpulver.'], s => s.alter >= 6],
    freunde: ['🍻', 'Freunde', 'b.freund+9 gl+4 ch+1', ['{freund} und du, wie Pott und Deckel.', 'Ihr habt gelacht, bis einer Schluckauf hatte.', 'Ihr habt nix gemacht. Dat aber zusammen.'], s => s.alter >= 6 && s.lebt('freund')],
    familie: ['🏠', 'Eltern und Geschwister', 'b.vater+6 b.mutter+6 b.omma+6 b.g1+5 b.g2+5 b.g3+5 gl+2', ['Sonntags Kuchen, danach Streit, danach nochma Kuchen.', 'Alle reden gleichzeitig. Keiner hört zu. Schön war et.', 'Du hast den Tisch gedeckt. Falsch, aber gedeckt.'], s => s.alter >= 6 && ['vater', 'mutter', 'omma', 'g1', 'g2', 'g3'].some(s.lebt)],
    sport: ['💪', 'Bewegung', 'kr+3 ge+3', ['Du rennst einmal um die Halde. Die Halde gewinnt.', 'Turnverein. Du hängst am Reck wie ne nasse Jacke, aber stolz.', 'Schwimmen im Kanal. Du riechst nach Kanal.'], s => s.alter >= 6 && s.alter < 75],
    bande: ['🪨', 'Unfug machen', 'mu+4 gl+4 ru-1', ['Dat mit dem Frosch in der Suppe war nich deine Idee. Offiziell.', 'Ihr habt ne Bande. Et gibt ein Geheimzeichen. Keiner kann et sich merken.', 'Klingelmännchen, vierzehn Häuser. Rekord.'], s => s.alter >= 6 && s.alter < 15],
    arbeit: ['🔧', 'Reinhängen bei der Arbeit', 'lei+16 ge-1', ['Der Chef hat genickt. Zweimal.', 'Du warst als Erstes da und als Letztes weg.', 'Dein Name fällt, wenn wat klappen muss.'], s => !!s.job],
    nebenbei: ['🪙', 'Nebenbei wat verdienen', 'mk+18 ge-2', ['Du flickst Schuhe. Manchmal sogar Paare.', 'Du verkaufst Eier. Die Hühner wissen von nix.', 'Du streichst Zäune. Die ganze Straße is getz grün.'], s => s.alter >= 13 && s.alter < 80],
    liebe: ['💃', 'Unter Leute gehen', 'ch+3 gl+3 f.suche', ['Du hast dir die Haare gekämmt. Beide Seiten.', 'Du hast viel gelächelt. Dir tut dat Gesicht weh.', 'Du riechst nach Seife, von hier bis zum Bahnhof.'], s => s.alter >= 18 && !s.fig.partner],
    partner: ['❤️', 'Zeit zu zweit', 'b.partner+12 gl+5', ['Spaziergang am Kanal, ein Fischbrötchen für zwei.', 'Ihr habt den Küchentisch zur Seite geschoben und getanzt.', 'Ihr habt über nix geredet. Drei Stunden lang.'], s => !!s.fig.partner],
    kinder: ['🧸', 'Die Kinder', 'b.kinder+10 gl+4', ['Du warst heute ein Pferd, ein Schiff und ein Steiger.', 'Dreimal dieselbe Gutenachtgeschichte. Wehe, du lässt ein Wort aus.', 'Ihr habt ne Rakete gebaut. Die Milch is alle.'], s => s.kinder.some(k => k.lebt && s.jahr - k.geb < 18)],
    grosse: ['☎️', 'Die großen Kinder besuchen', 'b.kinder+9 gl+5', ['Du bringst Kuchen mit und gute Ratschläge. Den Kuchen wollen sie.', 'Du reparierst wat, dat nich kaputt war.', 'Beim Abschied kriegst du ne Tupperdose. Leer. Et is deine eigene.'], s => s.kinder.some(k => k.lebt && s.jahr - k.geb >= 18)],
    ehre: ['🤝', 'Für andere da sein', 'ru+6 gl+2', ['Du hast der Witwe nebenan Kohlen getragen. Und gestapelt. Und nochma, richtig.', 'Du sammelst für nen guten Zweck. Der Zweck is wirklich gut.', 'Einer hatte Sorgen, du hattest Ohren.'], s => s.alter >= 14],
    ruhe: ['🛋️', 'Ausruhen', 'ge+7 gl+3', ['Du hast die Beine hochgelegt. Beide.', 'Nickerchen. Dat beste vonner Woche.', 'Fenster, Kissen, Ellbogen. Perfekt.'], s => s.alter >= 14]
  };

  // ---- Figuren ----
  function figur(S, id, mann, geb, bez, extra = {}) { const ohne = Object.values(S.figs).map(f => f.name).concat(S.ich ? S.ich.name : []); return S.figs[id] = { id, name: name(mann, geb, ohne), mann, geb, bez, lebt: true, erinn: [], haar: zwischen(0, 4), ...extra }; }
  const lebt = (S, id) => !!S.figs[id] && S.figs[id].lebt && !S.figs[id].fort;
  const kinder = S => Object.values(S.figs).filter(f => f.rolle === 'kind');
  const alter = S => S.jahr - S.ich.geb;
  const werte = (a, b, streu = 14) => { const o = {}; for (const k of ['klug', 'kraft', 'charme', 'mut']) o[k] = klemm(Math.round((a[k] + b[k]) / 2 + (rnd() - .5) * 2 * streu), 8, 92); return o; };
  const zufallsWerte = () => { const o = {}; for (const k of ['klug', 'kraft', 'charme', 'mut']) o[k] = zwischen(28, 62); return o; };

  function neuesSpiel({ mann, vorname, nach, jahr = 1890 }) {
    const S = { v: 1, jahr, gen: 0, figs: {}, f: {}, fam: {}, ahnen: [], gesehen: {}, chron: [], dinge: [], ruf: 0, geld: 0, lunge: 0, lei: 0, job: null, stufe: 0, haus: 0, frisch: [], omma: 1, phase: 'jahr', reihe: [], aktiv: 0 };
    S.ich = { name: vorname || name(mann, jahr), nach: nach || aus(NACH), mann, geb: jahr, gesund: 85, gluck: 70, haar: zwischen(0, 4), ...zufallsWerte() };
    figur(S, 'vater', true, jahr - zwischen(24, 32), 60); figur(S, 'mutter', false, jahr - zwischen(20, 28), 70); figur(S, 'omma', false, jahr - zwischen(50, 56), 70);
    for (let i = 1, n = zwischen(1, 3); i <= n; i++) figur(S, 'g' + i, rnd() < .5, jahr + (i % 2 ? -1 : 1) * zwischen(1, 5), 55);
    umfeld(S);
    figur(S, 'rosenbaum', true, jahr - 34, 40, { name: 'Rosenbaum' }); figur(S, 'ruth', false, jahr, 35, { name: 'Ruth' });
    S.chron.push({ j: jahr, t: `${S.ich.name} ${S.ich.nach} kommt in Bochum zur Welt.` });
    jahrBeginnen(S, true); return S;
  }
  function umfeld(S) {
    const a = S.ich.geb;
    figur(S, 'freund', true, a, 45, S.gen ? {} : { name: 'Stani' }); figur(S, 'rivale', true, a - 1, 35, { name: S.gen ? name(true, a) + ' von Protz' : 'Friedhelm von Protz' });
    if (!lebt(S, 'nachbar')) figur(S, 'nachbar', true, S.jahr - zwischen(25, 45), 45, { name: aus(NACH.filter(n => n !== S.ich.nach)) });
    figur(S, 'lehrer', true, a - 32, 40, { name: 'Lehrer ' + aus(['Knopp', 'Wuttke', 'Pohl', 'Dressler']) });
  }

  // Blick auf den Spielstand für Bedingungen
  function sicht(S) {
    const s = {
      ich: S.ich, jahr: S.jahr, gen: S.gen, mann: S.ich.mann, alter: alter(S), job: S.job, stufe: S.stufe, lei: S.lei, geld: S.geld, lunge: S.lunge, f: S.f, ruf: S.ruf, fak: fak(S.jahr), kinder: kinder(S), get wurf() { return rnd(); },
      fig: { partner: lebt(S, 'partner') ? S.figs.partner : null }, hat: k => S.f[k] !== undefined, hatFam: k => S.fam[k] !== undefined, bez: id => S.figs[id] ? S.figs[id].bez : 0, lebt: id => lebt(S, id), ebenTot: id => S.frisch.some(t => t.id === id),
      erinnert: (id, k) => !!S.figs[id] && S.figs[id].erinn.some(e => e.k === k), kannAufsteigen: () => kannAufsteigen(S), jobAngebote: () => jobAngebote(S)
    };
    return s;
  }
  function jobOffen(S, k) {
    if (S.fam && S.fam.standhaft && S.jahr >= S.fam.standhaft && S.jahr < 1945 && ['polizei', 'amt', 'lehrer'].includes(k)) return false;
    const J = JOBS[k], a = alter(S); if (S.jahr < J.ab || S.jahr > J.bis || (J.nur === 'm' && !S.ich.mann) || (J.nur === 'f' && S.ich.mann)) return false;
    if (J.frauAb && !S.ich.mann && S.jahr < J.frauAb) return false; if (J.pause && S.jahr >= J.pause[0] && S.jahr < J.pause[1]) return false;
    return a >= (J.von || 14) && (!J.klug || S.ich.klug >= J.klug) && (!J.flag || S.f[J.flag] !== undefined);
  }
  const titel = (S, k = S.job, st = S.stufe, mann = S.ich.mann) => JOBS[k].st[st][mann ? 0 : 1];
  function einstieg(S, k) { return alter(S) >= 18 && JOBS[k].st.length > 2 && !['arzt', 'lehrer', 'politik', 'polizei', 'it', 'energie', 'opel'].includes(k) ? 1 : 0; }
  function jobAngebote(S) {
    const l = Object.keys(JOBS).filter(k => jobOffen(S, k)), w = []; while (w.length < 3 && l.length) w.push(l.splice(Math.floor(rnd() * l.length), 1)[0]);
    return w.map(k => [`${JOBS[k].em} ${titel(S, k, einstieg(S, k))}`, `Du fängst an: ${JOBS[k].n}. Am ersten Abend tut dir alles weh, sogar die Mütze.`, `job.${k} stufe+${einstieg(S, k)} gl+3`]).concat([['Den Dackel suchen', 'Du findest ihn hinterm Bahnhof. Er heißt Waldi, und et gibt Finderlohn und Kuchen.', 'mk+6 gl+6 ru+3']]);
  }
  const kannAufsteigen = S => !!S.job && S.stufe < JOBS[S.job].st.length - 1 && !(JOBS[S.job].sperre && S.stufe + 1 >= JOBS[S.job].sperre[0] && S.f[JOBS[S.job].sperre[1]] === undefined);

  // ---- Wirkungen ----
  const WERT = { kl: ['klug', 'Klug'], kr: ['kraft', 'Kraft'], ch: ['charme', 'Charme'], mu: ['mut', 'Mut'], ge: ['gesund', 'Gesundheit'], gl: ['gluck', 'Glück'] };
  const nenn = (S, id) => id === 'vater' ? 'Vatter' : id === 'mutter' ? 'Mutter' : id === 'omma' ? 'Omma' : S.figs[id] ? S.figs[id].name : '';
  function sterben(S, id) { const f = S.figs[id]; if (!f || !f.lebt) return; f.lebt = false; f.tod = S.jahr; S.chron.push({ j: S.jahr, t: `${nenn(S, id)} stirbt mit ${S.jahr - f.geb} Jahren.`, tod: 1 }); }
  const merkeJob = S => { if (S.job) S.letzterJob = titel(S); };
  function setzeJob(S, k) { merkeJob(S); S.job = k; S.stufe = 0; S.lei = 25; S.jobSeit = S.jahr; delete S.figs.chef; delete S.f.uebertage; S.chron.push({ j: S.jahr, t: `Neue Arbeit: ${JOBS[k].n}.` }); }
  function wirke(S, text) {
    const zeig = [], z = (t, gut) => zeig.push({ t, gut }), F = fak(S.jahr);
    for (let w of (text || '').split(' ').filter(Boolean)) {
      let m;
      if ((m = w.match(/^(kl|kr|ch|mu|ge|gl)([+-]\d+)$/))) { const [k, n] = WERT[m[1]], v = +m[2]; let d = v; if (v > 0 && !['gesund', 'gluck'].includes(k)) d = Math.max(1, Math.round(v * Math.min(1, (102 - S.ich[k]) / 60))); S.ich[k] = klemm(S.ich[k] + d); z(`${n} ${v > 0 ? '+' : '−'}${Math.abs(d)}`, v > 0); }
      else if ((m = w.match(/^ru([+-]\d+)$/))) { S.ruf = klemm(S.ruf + +m[1], -100, 100); z(`Ruf ${+m[1] > 0 ? '+' : '−'}${Math.abs(m[1])}`, +m[1] > 0); }
      else if ((m = w.match(/^mk([+-]\d+)$/))) { const v = Math.round(m[1] * F), alt = S.geld; S.geld += v; if (alter(S) < 18) S.geld = Math.max(0, S.geld); if (S.geld !== alt) z(`${v > 0 ? '+' : '−'}${Math.abs(S.geld - alt).toLocaleString('de-DE')} ${waehrung(S.jahr)}`, v > 0); }
      else if ((m = w.match(/^lei([+-]\d+)$/))) { if (S.job) { S.lei = klemm(S.lei + +m[1]); z(`Ansehen im Beruf ${+m[1] > 0 ? '▲' : '▼'}`, +m[1] > 0); } }
      else if ((m = w.match(/^lunge([+-]\d+)$/))) S.lunge = Math.max(0, S.lunge + +m[1]);
      else if ((m = w.match(/^stufe\+(\d)$/))) { if (S.job && +m[1]) { const vor = S.stufe; S.stufe = Math.min(JOBS[S.job].st.length - 1, S.stufe + +m[1]); S.lei = 25; if (S.stufe > vor) { z(`Neuer Posten: ${titel(S)}`, true); S.chron.push({ j: S.jahr, t: `${S.ich.name} is getz ${titel(S)}.`, gold: 1 }); } } }
      else if ((m = w.match(/^b\.(\w+?)([+-]\d+)$/))) {
        const v = +m[2], ziele = m[1] === 'kinder' ? kinder(S).filter(k => k.lebt).map(k => k.id) : [m[1] === 'kind' ? S.fokus : m[1]];
        for (const id of ziele) if (lebt(S, id)) { const f = S.figs[id]; f.bez = klemm(f.bez + v); if (ziele.length === 1) z(`${nenn(S, id)} ${v > 0 ? '▲' : '▼'}`, v > 0); }
        if (ziele.length > 1) z('Die Kinder ▲', true);
      }
      else if ((m = w.match(/^m\.(\w+):(\w+)$/))) { const id = m[1] === 'kind' ? S.fokus : m[1], f = S.figs[id]; if (f) { f.erinn.push({ k: m[2], j: S.jahr }); if (f.lebt) z(`${nenn(S, id)} merkt sich dat`, null); } }
      else if ((m = w.match(/^-f\.(\w+)$/))) delete S.f[m[1]];
      else if ((m = w.match(/^f\.(\w+)$/))) S.f[m[1]] = S.jahr;
      else if ((m = w.match(/^F\.(\w+)$/))) { S.fam[m[1]] = S.jahr; z('Dat bleibt inne Familie', null); }
      else if ((m = w.match(/^z\.(\w+)$/))) { const f = S.figs[S.fokus]; if (f) { f.z = f.z || {}; f.z[m[1]] = (f.z[m[1]] || 0) + 1; } }
      else if ((m = w.match(/^tot\.(\w+)$/))) sterben(S, m[1] === 'kind' ? S.fokus : m[1]);
      else if ((m = w.match(/^weg\.(\w+)$/))) { if (S.figs[m[1]]) S.figs[m[1]].fort = S.jahr; }
      else if ((m = w.match(/^job\.(\w+)$/))) setzeJob(S, m[1]);
      else if ((m = w.match(/^-job\.(\w+)$/))) { if (S.job === m[1]) { S.job = null; S.stufe = 0; } }
      else if (w === 'jobweg') { if (S.job) { merkeJob(S); S.job = null; S.stufe = 0; S.lei = 0; } }
      else if (w === 'liebe') { const f = S.figs.neu; if (S.figs.partner) S.figs['ex' + S.jahr] = { ...S.figs.partner, id: 'ex' + S.jahr, rolle: 'ex' }; S.figs.partner = { ...f, id: 'partner', bez: 62, erinn: [] }; delete S.figs.neu; delete S.f.verheiratet; delete S.f.suche; z(`${f.name} ♥`, true); S.chron.push({ j: S.jahr, t: `${S.ich.name} lernt ${f.name} kennen.`, gold: 1 }); }
      else if (w === 'heirat') { S.f.verheiratet = S.jahr; S.figs.partner.bez = klemm(S.figs.partner.bez + 20); z('Verheiratet!', true); S.chron.push({ j: S.jahr, t: `Hochzeit mit ${S.figs.partner.name}.`, gold: 1 }); }
      else if (w === 'trennung') { const f = S.figs.partner; if (f) { S.figs['ex' + S.jahr] = { ...f, id: 'ex' + S.jahr, rolle: 'ex', bez: 20 }; delete S.figs.partner; delete S.f.verheiratet; S.chron.push({ j: S.jahr, t: `Trennung von ${f.name}.` }); } }
      else if (w === 'kind') { const k = kindDazu(S); z(`Et is ${k.mann ? 'ein Junge' : 'ein Mädken'}: ${k.name}!`, true); }
      else if (w === 'hausweg') { if (S.haus > 0) { S.haus--; z('Dat Haus is beschädigt', false); } }
      else throw new Error('Unbekannte Wirkung: ' + w);
    }
    return zeig;
  }
  function kindDazu(S) {
    const n = Object.keys(S.figs).filter(i => /^k\d+$/.test(i)).length + 1, k = figur(S, 'k' + n, rnd() < .5, S.jahr, 75, { rolle: 'kind', z: {}, enkel: [], ...werte(S.ich, zufallsWerte()) });
    S.chron.push({ j: S.jahr, t: `${k.name} kommt zur Welt.`, gold: 1 }); return k;
  }

  // ---- Jahreswechsel ----
  const sterbe = a => a < 40 ? .001 : a < 55 ? .004 : a < 65 ? .018 : a < 75 ? .045 : a < 85 ? .085 : a < 95 ? .19 : .36, zeitF = j => j < 1950 ? 2 : j < 1980 ? 1.5 : 1.1;
  function jahrBeginnen(S, start) {
    const a0 = alter(S);
    if (!start) {
      S.jahr++; S.frisch = S.frisch.filter(t => t.neu).map(t => ({ ...t, neu: 0 }));
      const a = alter(S), I = S.ich, nichts = [];
      if (S.jahr === 1923) S.geld = 0;
      if (S.jahr === 1948) S.geld = Math.round(S.geld * .065);
      if (S.jahr === 2002) S.geld = Math.round(S.geld / 1.956);
      if (S.job && a >= 14) {
        if (S.jahr > JOBS[S.job].bis) { merkeJob(S); S.job = null; S.stufe = 0; }
        else { const klein = kinder(S).filter(k => k.lebt && S.jahr - k.geb < 16).length; S.geld += Math.round((lohn(S) * .05 - (a < 18 ? lohn(S) * .035 : 0) - klein * 7) * fak(S.jahr)); if (S.job === 'zeche' && S.f.uebertage === undefined && S.stufe < 5) S.lunge += S.jahr < 1950 ? 1 : .5; S.lei = klemm(S.lei + 3); }
      } else if (a >= 63 || S.f.rente !== undefined) S.geld += Math.round(12 * fak(S.jahr));
      else if (a >= 18) S.geld -= Math.round(10 * fak(S.jahr));
      I.gesund = klemm(I.gesund + (a < 35 ? 2 : a < 50 ? 0 : -(a - 42) / 14) - (S.lunge > 30 ? 1.5 : 0) + (S.haus > 1 ? .4 : 0));
      I.gluck = klemm(I.gluck + (52 - I.gluck) * .12 + (S.geld < 0 ? -2 : 0)); if (a < 20) for (const k of ['klug', 'kraft']) I[k] = klemm(I[k] + .6); if (a > 55) I.kraft = klemm(I.kraft - .8);
      if (a > 70 && S.dinge.length < 0) nichts.push(1);
      for (const f of Object.values(S.figs)) {
        if (!f.lebt || f.id === 'neu') continue; const fa = S.jahr - f.geb;
        if (['partner', 'freund'].includes(f.id)) f.bez = klemm(f.bez - (f.id === 'partner' ? 2.5 : 1.5)); else if (f.rolle === 'kind' && f.bez > 45) f.bez -= 1.5; else if (f.id === 'rivale') f.bez += (35 - f.bez) * .02;
        let p = sterbe(fa) * zeitF(S.jahr); if (fa < 40 || (a < 19 && ['vater', 'mutter'].includes(f.id)) || (a < 16 && f.id === 'omma') || (f.id === 'ruth' && S.jahr < 1950) || (['freund', 'rivale'].includes(f.id) && fa < 58)) p = 0;
        if (rnd() < p) { S.frisch.push({ id: f.id, name: nenn(S, f.id) }); sterben(S, f.id); if (f.id === 'partner') { S.figs['ex' + S.jahr] = { ...f, id: 'ex' + S.jahr, rolle: 'witwe' }; delete S.figs.partner; delete S.f.verheiratet; } }
      }
      if (!lebt(S, 'nachbar')) figur(S, 'nachbar', true, S.jahr - zwischen(25, 45), 45, { name: aus(NACH.filter(n => n !== S.ich.nach)) });
      if (!lebt(S, 'freund') && a > 6 && rnd() < .3) { figur(S, 'freund', true, I.geb + zwischen(-3, 3), 45); for (const k of ['verpfiffen', 'gedeckt']) delete S.f[k]; }
      for (const k of kinder(S)) kindAltern(S, k);
      if (stirbtJetzt(S)) return;
    }
    S.aktiv = 0; S.leute = 0; S.gefragt = 0; planen(S); S.phase = S.reihe.length ? 'szene' : alter(S) >= 6 ? 'zeit' : 'jahr';
    if (S.phase === 'jahr' && !start) { S.ich.gluck = klemm(S.ich.gluck + 1); jahrBeginnen(S); }
  }
  const lohn = S => S.job ? JOBS[S.job].st[S.stufe][2] : 0;
  function kindAltern(S, k) {
    if (!k.lebt) return; const a = S.jahr - k.geb; if (a < 15) { if (S.haus >= 3 || S.geld > 1500 * fak(S.jahr)) k.reich = (k.reich || 0) + 1; }
    if (a >= 18 && !k.job) { const z = k.z || {}, T = { ich: { ...k, mann: k.mann, geb: k.geb }, jahr: S.jahr, f: { gymnasium: z.schule, studiert: z.schule && k.klug > 55 ? 1 : undefined } }; if (!z.schule) delete T.f.gymnasium; let l = Object.keys(JOBS).filter(j => jobOffen(T, j)); if (z.schule) l = l.filter(j => ['lehrer', 'arzt', 'amt', 'it'].includes(j)).concat(l.includes('arzt') ? ['arzt'] : []); if (z.erbe && S.job && l.includes(S.job)) l = [S.job]; if (!l.length) l = ['laden']; k.job = aus(l); k.stufe = 0; }
    if (k.job && a > 20 && k.stufe < JOBS[k.job].st.length - 2 && rnd() < .06 + k.klug / 900) k.stufe++;
    if (k.job && S.jahr > JOBS[k.job].bis) { k.job = 'laden'; k.stufe = 1; }
    if (a >= 23 && a <= 42 && (k.enkel || (k.enkel = [])).length < 4 && rnd() < .12) { const mann = rnd() < .5; k.enkel.push({ name: name(mann, S.jahr, k.enkel.map(e => e.name)), mann, geb: S.jahr }); }
  }
  function stirbtJetzt(S, sicher) {
    const a = alter(S), g = S.ich.gesund, p = sterbe(a) * zeitF(S.jahr) * klemm(2.2 - g / 42, .35, 3) + (S.lunge > 38 ? .035 : 0);
    if (!(sicher || g <= 0 || (a >= 40 && rnd() < p))) return false;
    S.grund = a < 40 || g <= 0 ? (S.lunge > 30 ? 'Die Lunge hat nich mehr gewollt.' : 'Der Körper hat einfach nich mehr mitgemacht.') : S.lunge > 30 ? 'Am Ende war et die Staublunge.' : a > 85 ? 'Abends eingeschlafen, morgens nich mehr aufgewacht. Mit nem Lächeln.' : aus(['Dat Herz, ganz plötzlich, beim Kartoffelschälen.', 'Kurz krank, lang gelebt.', 'Mitten im Satz. Et wär ein guter Satz geworden.']);
    S.chron.push({ j: S.jahr, t: `${S.ich.name} ${S.ich.nach} stirbt mit ${a} Jahren.`, tod: 1 }); S.phase = 'tod'; S.reihe = []; return true;
  }

  // ---- Szenen auswählen ----
  function passt(S, z, s) {
    const a = s.alter; if (a < z.a[0] || a > z.a[1] || (z.j && (S.jahr < z.j[0] || S.jahr > z.j[1]))) return null;
    for (const w of z.w) if (!['neu', 'kind', 'lehrer2', 'arzt', 'chef'].includes(w) && !lebt(S, w)) return null;
    if (z.w.includes('freund') && !z.p && z.id !== 'freundgeld' && S.figs.freund.bez < 24) return null;
    if (/\{freund\}/.test(z.t) && !lebt(S, 'freund')) return null; if (/\{nachbar\}/.test(z.t) && !lebt(S, 'nachbar')) return null;
    let kind = null; const gz = z.gr || z.id, frei = key => { const g = S.gesehen[key]; return g === undefined || (z.r && !(z.k && z.p) && S.jahr - g >= z.r); };
    if (z.k) { const l = s.kinder.filter(k => k.lebt && S.jahr - k.geb >= z.k[0] && S.jahr - k.geb <= z.k[1] && (!z.sohn || k.mann) && (!z.enkel || k.enkel.length) && frei(z.p ? gz + k.id : gz)); if (!l.length) return null; kind = aus(l).id; } else if (!frei(gz)) return null;
    if (z.c && !z.c(s)) return null;
    return { id: z.id, kind };
  }
  function planen(S) {
    const s = sicht(S), a = s.alter, enge = z => Math.min(z.j ? z.j[1] - z.j[0] : 99, z.a[1] - z.a[0]) - (S.frisch.length && /tod\d?$/.test(z.id) ? 200 : 0);
    // Von Varianten bleibt nur die, die in der Familie am längsten nich dran war
    const zuletzt = id => Math.max((S.gesehen[id + '*'] || 0), (S.alt && S.alt[id + '*']) || 0), gruppen = {};
    const moegl = root.SZENEN.map(z => [z, passt(S, z, s), rnd()]).filter(x => x[1]).filter(x => { const g = x[0].gr; if (!g) return true; const b = gruppen[g]; if (b && (zuletzt(b[0].id) < zuletzt(x[0].id) || (zuletzt(b[0].id) === zuletzt(x[0].id) && b[2] < x[2]))) return false; gruppen[g] = x; return true; }).filter(x => !x[0].gr || gruppen[x[0].gr] === x);
    S.reihe = moegl.filter(x => x[0].p).sort((x, y) => enge(x[0]) - enge(y[0])).slice(0, 3).map(x => x[1]);
    // Alltagsszenen: erst Neues, wat die Familie noch nie hatte. Wat Eltern erlebt haben, kommt frühestens nach 110 Jahren wieder.
    const alt = S.alt || {}, neu = moegl.filter(x => !x[0].p && S.gesehen[x[0].id] === undefined && !(alt[x[0].id] !== undefined && S.jahr - alt[x[0].id] < 110)), gewicht = z => (z.g || 1) * (z.j ? 3 : 1) * (alt[z.id] === undefined ? 1 : .15);
    let n = a < 6 ? (S.reihe.length ? 0 : 1) : S.reihe.length ? (rnd() < .4 ? 1 : 0) : rnd() < .4 ? 2 : 1;
    while (n-- > 0 && neu.length) { const g = neu.map(x => gewicht(x[0])); let r = rnd() * g.reduce((p, q) => p + q, 0), i = 0; while ((r -= g[i]) > 0 && i < g.length - 1) i++; S.reihe.push(neu.splice(i, 1)[0][1]); }
    if (!S.reihe.length && rnd() < .12) { const w = moegl.filter(x => !x[0].p && S.gesehen[x[0].id] !== undefined && S.jahr - S.gesehen[x[0].id] > 14).sort((x, y) => S.gesehen[x[0].id] - S.gesehen[y[0].id])[0]; if (w) S.reihe.push(w[1]); }
  }
  const TEMP = { arzt: 'Doktor Brinkmann', lehrer2: 'Der Lehrer' };
  // Nächste Szene fertig machen: Figuren bereitstellen, Antworten filtern
  function szene(S) {
    while (S.reihe.length) {
      const q = S.reihe[0], z = root.SZENEN.find(x => x.id === q.id); S.fokus = q.kind;
      const fehlt = z.w.some(w => !['neu', 'kind', 'lehrer2', 'arzt', 'chef'].includes(w) && !lebt(S, w)) || (q.kind && !lebt(S, q.kind)) || (z.w.includes('neu') && lebt(S, 'partner')) || ((z.id === 'jobsuche') && S.job) || (/arbeit/.test(z.o) && z.w.includes('chef') && !S.job) || (z.antw instanceof Function === false && z.w.includes('partner') && !lebt(S, 'partner'));
      if (fehlt) { S.reihe.shift(); continue; }
      if (z.w.includes('neu') && !S.figs.neu) { figur(S, 'neu', !S.ich.mann, S.ich.geb + zwischen(-3, 4), 50); if (S.jahr - S.figs.neu.geb < 18) S.figs.neu.geb = S.jahr - 18; }
      if (z.w.includes('chef') && !lebt(S, 'chef')) figur(S, 'chef', true, S.jahr - zwischen(40, 55), 45, { name: 'Chef' });
      for (const t of ['arzt', 'lehrer2']) if (z.w.includes(t)) S.figs[t] = { id: t, name: TEMP[t], mann: true, geb: S.jahr - 50, bez: 50, lebt: true, erinn: [], haar: 4, temp: 1 };
      if (!q.antw) { const l = typeof z.antw === 'function' ? z.antw(sicht(S)) : z.antw; q.antw = typeof z.antw === 'function' ? l : null; }
      const s = sicht(S), alle = q.antw || z.antw, antw = alle.map((o, i) => { const c = o[o.length - 1]; return typeof c === 'function' && !c(s) ? null : { i, t: fuelle(S, o[0]), chance: chance(S, o) }; }).filter(Boolean);
      if (!antw.length) { S.reihe.shift(); continue; }
      return { id: z.id, ort: ortVon(S, z.o), ernst: !!z.e, wer: z.w.map(w => w === 'kind' ? q.kind : w).filter(w => S.figs[w]), text: fuelle(S, z.t), antw };
    }
    return null;
  }
  const ORT = { zeche: 'untertage', stahl: 'werk', opel: 'werk', handwerk: 'werk', energie: 'zukunft', laden: 'laden', naeh: 'laden', haushalt: 'villa', pflege: 'arzt', arzt: 'arzt', amt: 'amt', polizei: 'amt', politik: 'amt', it: 'amt', lehrer: 'schule' };
  const ortVon = (S, o) => o === 'arbeit' ? (S.job ? ORT[S.job] : 'strasse') : o;
  const mitChance = o => typeof o[1] === 'number' || (typeof o[4] === 'string');
  function chance(S, o) { if (!mitChance(o)) return null; const c = typeof o[1] === 'number' ? o[1] : klemm(.22 + S.ich[o[1]] / 118, .1, .95); return { p: c, wert: typeof o[1] === 'string' ? o[1] : null }; }
  function antworten(S, i) {
    const q = S.reihe.shift(), z = root.SZENEN.find(x => x.id === q.id), o = (q.antw || z.antw)[i]; S.fokus = q.kind;
    let folge = o[1], wirkung = o[2], gut = null; if (mitChance(o)) { gut = rnd() < chance(S, o).p; folge = gut ? o[2] : o[4]; wirkung = gut ? o[3] : o[5]; }
    const text = fuelle(S, folge), kurz = fuelle(S, o[0]).replace(/^[^\wÄÖÜ„]+/, ''); S.gesehen[(z.gr || z.id) + (z.k && z.p ? q.kind : '')] = S.jahr; S.gesehen[z.id + '*'] = S.jahr;
    if (z.p && !['jobsuche', 'befoerdert'].includes(z.gr || z.id)) S.chron.push({ j: S.jahr, t: `${kurz}${/[.!?“]$/.test(kurz) ? '' : '.'} ${text.split(/(?<=[.!?])\s/)[0]}` });
    const zeig = wirke(S, wirkung); delete S.figs.arzt; delete S.figs.lehrer2; delete S.figs.neu;
    if (S.ich.gesund <= 0) stirbtJetzt(S, true); else if (!S.reihe.length) S.phase = alter(S) >= 6 ? 'zeit' : 'jahr';
    return { text, zeig, gut };
  }
  function fuelle(S, t) {
    const k = S.figs[S.fokus], p = S.figs.neu || S.figs.partner || { mann: !S.ich.mann }, w = (m, f) => f;
    return t.replace(/\{(\w+)\}/g, (_, id) => id === 'kind' ? (k ? k.name : '') : id === 'tot' ? (S.frisch.filter(x => ['vater', 'mutter', 'partner'].includes(x.id)).pop() || { name: 'Jemand' }).name : id === 'ahn' ? (S.ahnen.length ? S.ahnen[S.ahnen.length - 1].name : S.ich.name) : id === 'vater' ? 'Vatter' : id === 'mutter' ? 'Mutter' : S.figs[id] ? S.figs[id].name : '')
      .replace(/\[([^\]|]*)\|([^\]]*)\]/g, (_, m, f) => S.ich.mann ? m : f).replace(/<([^>|]*)\|([^>]*)>/g, (_, m, f) => k && k.mann ? m : f).replace(/«([^»|]*)\|([^»]*)»/g, (_, m, f) => p.mann ? m : f);
  }

  // ---- Zeit, Leute, Kaufen ----
  const zeitListe = S => { const s = sicht(S); return Object.keys(ZEIT).filter(k => ZEIT[k][4](s)).map(k => ({ k, em: ZEIT[k][0], n: ZEIT[k][1] })); };
  function zeitNutzen(S, liste) { const aus2 = liste.map(k => { const z = ZEIT[k]; return { em: z[0], text: fuelle(S, aus(z[3])), zeig: wirke(S, z[2]) }; }); S.phase = 'jahr'; return aus2; }
  function mitPerson(S, id, was) {
    const f = S.figs[id]; if (!lebt(S, id) || S.leute >= 2) return null; S.leute++;
    if (was === 'zeit') { const d = zwischen(5, 11); f.bez = klemm(f.bez + d); S.ich.gluck = klemm(S.ich.gluck + 2); return aus([`${nenn(S, id)} hat heute zum ersten Mal seit Ewigkeiten gelacht.`, 'Ihr wart spazieren. Bis zur Bude. Und zurück. Zweimal.', `${nenn(S, id)} erzählt dir wat, dat sonst keiner weiß. Du behältst et für dich.`]); }
    if (was === 'geschenk') { const p = Math.round(8 * fak(S.jahr)); if (S.geld < p) { S.leute--; return 'Dafür reicht dat Geld nich.'; } S.geld -= p; f.bez = klemm(f.bez + zwischen(9, 15)); return aus([`${nenn(S, id)} packt et ganz langsam aus und faltet dat Papier.`, 'Et sind Socken. Aber gute Socken.', `„Dat wär doch nich nötig gewesen“, sagt ${nenn(S, id)}. Doch.`]); }
    if (was === 'aussprechen') { if (rnd() < .3 + S.ich.charme / 150) { f.bez = klemm(f.bez + zwischen(14, 24)); return `Et wird laut, dann leise, dann gut. ${nenn(S, id)} gibt dir die Hand.`; } f.bez = klemm(f.bez - 5); return `„Dafür isses zu spät“, sagt ${nenn(S, id)}. Vielleicht nächstes Jahr.`; }
  }
  const hausPreis = S => S.haus < HAEUSER.length - 1 ? Math.round((HAEUSER[S.haus + 1][1] - HAEUSER[S.haus][1] * .6) * fak(S.jahr)) : 0;
  function hausKaufen(S) { const p = hausPreis(S); if (!p || S.geld < p || alter(S) < 18) return false; S.geld -= p; S.haus++; S.ich.gluck = klemm(S.ich.gluck + 15); S.ruf = klemm(S.ruf + 6, -100, 100); S.chron.push({ j: S.jahr, t: `Umzug: ${HAEUSER[S.haus][0]}.`, gold: 1 }); return true; }
  const dingListe = S => Object.keys(DINGE).filter(k => S.jahr >= DINGE[k][3] && !S.dinge.includes(k)).map(k => ({ k, em: DINGE[k][0], n: DINGE[k][1], p: Math.round(DINGE[k][2] * fak(S.jahr)) }));
  function dingKaufen(S, k) { const p = Math.round(DINGE[k][2] * fak(S.jahr)); if (S.geld < p || S.dinge.includes(k)) return null; S.geld -= p; if (k !== 'urlaub') S.dinge.push(k); return wirke(S, DINGE[k][4]); }
  function befoerderungFragen(S) { if (S.gefragt || !kannAufsteigen(S)) return null; S.gefragt = 1; if (rnd() < (S.lei - 25) / 70) { wirke(S, 'stufe+1 gl+8'); return true; } S.lei = klemm(S.lei - 6); return false; }
  function wechseln(S, k) { if (!jobOffen(S, k) || S.gefragt) return false; S.gefragt = 1; const st = einstieg(S, k); setzeJob(S, k); S.stufe = st; return true; }
  const wechselListe = S => Object.keys(JOBS).filter(k => k !== S.job && jobOffen(S, k)).map(k => ({ k, em: JOBS[k].em, n: titel(S, k, einstieg(S, k)), lohn: Math.round(JOBS[k].st[einstieg(S, k)][2] * fak(S.jahr)) }));

  // ---- Tod und nächste Generation ----
  function nachruf(S) {
    const eigen = k => S.fam[k] !== undefined && S.fam[k] >= (S.start || 0), a = alter(S), F = S.f, m = S.ich.mann, k = kinder(S), T = [[eigen('ruth_gerettet') || eigen('ruth_geholfen'), 'Der Mensch, der die Tür aufgemacht hat'], [eigen('held'), m ? 'Der Held vom Schacht' : 'Die Heldin vom Schacht'], [S.job && S.stufe >= JOBS[S.job].st.length - 1 && JOBS[S.job].st.length > 3, 'Von ganz unten nach ganz oben'], [eigen('standhaft'), 'Hat sich nich verbogen'], [eigen('hektor') && S.ruf < 40, 'Hat dat Pferd ins Gras gebracht'], [F.museum, 'Am Förderturm festgekettet'], [F.politik && S.ruf > 45, 'Die Stimme vom Viertel'], [F.spitzel, 'Der Zettel aufem Tresen'], [k.length >= 4, 'Die halbe Straße war verwandt'], [S.haus >= 4, 'Vonner Zechenwohnung inne Villa'], [F.bude, m ? 'Der König vonner Bude' : 'Die Königin vonner Bude'], [S.ruf > 50, 'Dat ganze Viertel zog den Hut'], [S.ruf < -30, 'Man sprach nich gern drüber'], [S.ich.gluck > 72, 'Et war schön, sagen alle'], [F.tauben || S.dinge.includes('taubenschlag'), 'Die Tauben fliegen noch'], [a > 85, 'Zäh wie Grubenholz'], [a < 45, 'Viel zu früh'], [1, m ? 'Ein ehrlicher Malocher' : 'Eine ehrliche Haut']];
    const gaeste = Object.values(S.figs).filter(f => f.lebt && !f.fort && !f.temp && !['chef', 'neu', 'lehrer'].includes(f.id) && f.rolle !== 'ex' && (f.bez > 48 || f.id === 'rivale' && f.erinn.length)).sort((x, y) => y.erinn.length * 20 + y.bez - x.erinn.length * 20 - x.bez).slice(0, 5).map(f => ({ id: f.id, name: nenn(S, f.id), satz: f.erinn.length ? ERINN[f.erinn[f.erinn.length - 1].k] : aus(['„Mach et gut.“', '„Und wer erzählt getz die Witze?“', '„Et war immer Kaffee da.“', '„So [einer|eine] kommt nich wieder.“'].map(t => fuelle(S, t))) }));
    return { titel: T.find(x => x[0])[1], alter: a, grund: S.grund, gaeste };
  }
  function erben(S) {
    const l = kinder(S).filter(k => k.lebt).map(k => ({ id: k.id, name: k.name, mann: k.mann, alter: S.jahr - k.geb, art: art(k), beruf: k.job ? JOBS[k.job].st[k.stufe][k.mann ? 0 : 1] : S.jahr - k.geb < 6 ? 'Noch ganz klein' : 'Geht zur Schule' }));
    for (const k of kinder(S)) for (const [i, x] of (k.enkel || []).entries()) l.push({ id: k.id + '/' + i, name: x.name, mann: x.mann, alter: S.jahr - x.geb, art: (x.mann ? 'Enkel' : 'Enkelin') + ' von ' + k.name, beruf: S.jahr - x.geb < 6 ? 'Noch ganz klein' : S.jahr - x.geb < 15 ? 'Geht zur Schule' : 'Will ganz viel' });
    if (!l.length) { if (!S.figs.erbe) { const mann = rnd() < .5; figur(S, 'erbe', mann, S.jahr - zwischen(12, 30), 50, { rolle: 'kind', z: {}, enkel: [], ...zufallsWerte() }); kindAltern(S, S.figs.erbe); } const k = S.figs.erbe; l.push({ id: 'erbe', name: k.name, mann: k.mann, alter: S.jahr - k.geb, art: k.mann ? 'Dein Neffe' : 'Deine Nichte', beruf: k.job ? JOBS[k.job].st[k.stufe][k.mann ? 0 : 1] : 'Geht zur Schule' }); }
    return l;
  }
  function art(k) { const z = k.z || {}, m = Math.max(z.lieb || 0, z.streng || 0, z.weg || 0); return (k.reich || 0) > 7 ? 'verwöhnt' : !m ? 'unbekümmert' : m === z.lieb ? 'herzlich' : m === z.streng ? 'diszipliniert' : 'eigensinnig'; }
  // lebend: Du gibst an dein Kind weiter und bleibst als Vatter oder Mutter dabei
  function weiterAls(S, id, lebend) {
    const [kid, ei] = id.split('/'), eltern = S.figs[kid]; let k = eltern;
    if (ei !== undefined) { const x = eltern.enkel[ei]; k = { ...x, haar: zwischen(0, 4), z: {}, enkel: [], ...werte(eltern, zufallsWerte()) }; const T = { ...S, figs: { k } }; for (let j = x.geb + 18; j <= S.jahr; j++) kindAltern({ ...T, jahr: j, job: null, haus: 0, geld: 0 }, Object.assign(k, { lebt: true })); }
    const ich = S.ich, geschw = ei !== undefined ? eltern.enkel.filter((x, i) => i !== +ei).map(x => ({ ...x, haar: zwischen(0, 4), lebt: true, erinn: [], bez: 60 })) : kinder(S).filter(x => x.id !== id && x.lebt), N = { v: 1, start: S.jahr, jahr: S.jahr, gen: S.gen + 1, figs: {}, f: {}, fam: S.fam, gesehen: {}, alt: { ...S.alt, ...S.gesehen }, chron: [], dinge: S.dinge.filter(d => ['taubenschlag', 'garten', 'buecher', 'klavier'].includes(d)), ruf: Math.round(S.ruf * .4), lunge: 0, lei: 35, job: null, stufe: 0, haus: S.haus, frisch: [], omma: 1, phase: 'jahr', reihe: [], aktiv: 0 };
    const nr = nachruf(S); N.ahnen = S.ahnen.concat([{ name: ich.name, nach: ich.nach, mann: ich.mann, geb: ich.geb, tod: lebend ? null : S.jahr, titel: nr.titel, beruf: S.job ? titel(S) : S.letzterJob || '', kinder: kinder(S).length, chron: S.chron.filter(c => c.gold || c.tod).slice(-14) }]);
    N.ich = { name: k.name, nach: ich.nach, mann: k.mann, geb: k.geb, gesund: klemm(92 - Math.max(0, S.jahr - k.geb - 30) * .8), gluck: 55, haar: k.haar, klug: k.klug, kraft: k.kraft, charme: k.charme, mut: k.mut };
    const e = art(k), I = N.ich; if (e === 'herzlich') { I.charme = klemm(I.charme + 12); I.gluck += 12; } if (e === 'diszipliniert') { I.klug = klemm(I.klug + 10); N.lei += 15; I.gluck -= 8; } if (e === 'eigensinnig') I.mut = klemm(I.mut + 14); if (e === 'verwöhnt') { I.mut = klemm(I.mut - 10); I.charme = klemm(I.charme + 6); }
    N.geld = lebend && N.jahr - k.geb < 18 ? 0 : Math.round(lebend ? Math.max(0, S.geld) * .3 : S.geld > 0 ? S.geld * .92 / (geschw.length + 1) : S.geld * .3); const al = N.jahr - k.geb;
    const alsFig = (f, i, bez) => { N.figs[i] = { ...f, id: i, rolle: undefined, erinn: [], bez, lebt: true }; };
    if (ei !== undefined) { if (eltern.lebt) alsFig(eltern, eltern.mann ? 'vater' : 'mutter', 65); const w = eltern.mann ? 'mutter' : 'vater'; figur(N, w, !eltern.mann, eltern.geb + 1, 65); if (S.figs.partner && !S.figs.partner.mann) alsFig(S.figs.partner, 'omma', 60); }
    else { if (lebend) alsFig({ name: ich.name, mann: ich.mann, geb: ich.geb, haar: ich.haar }, ich.mann ? 'vater' : 'mutter', k.bez); if (lebt(S, 'mutter')) alsFig(S.figs.mutter, 'omma', 65); }
    if (S.figs.partner && ei === undefined) N.figs[S.figs.partner.mann ? 'vater' : 'mutter'] = { ...S.figs.partner, id: S.figs.partner.mann ? 'vater' : 'mutter', erinn: [], bez: 65 };
    if (S.figs.nachbar) N.figs.nachbar = S.figs.nachbar; if (S.figs.ruth && S.figs.ruth.lebt && !S.figs.ruth.fort) N.figs.ruth = { ...S.figs.ruth, bez: 50 };
    geschw.slice(0, 3).forEach((g, i) => { N.figs['g' + (i + 1)] = { ...g, id: 'g' + (i + 1), rolle: undefined, bez: 60, erinn: [] }; }); umfeld(N);
    if (k.z && k.z.schule) N.f.gymnasium = k.geb + 10; if (k.job === 'arzt') N.f.studiert = k.geb + 24;
    if (k.job) { N.job = k.job; N.stufe = k.stufe; if (k.job === 'zeche' && k.stufe >= 4) N.f.bergschule = N.jahr; }
    if ((k.enkel || []).length) { figur(N, 'partner', !k.mann, k.geb + zwischen(-3, 3), 65); N.f.verheiratet = Math.min(...k.enkel.map(x => x.geb)) - 1; k.enkel.forEach((x, i) => { N.figs['k' + (i + 1)] = { id: 'k' + (i + 1), name: x.name, mann: x.mann, geb: x.geb, bez: 68, lebt: true, erinn: [], haar: zwischen(0, 4), rolle: 'kind', z: {}, enkel: [], ...werte(k, zufallsWerte()) }; }); }
    if (al < 18 && !(k.enkel || []).length) { N.job = null; } N.eltern = lebend ? { job: S.job ? titel(S) : '' } : null;
    N.chron.push({ j: N.jahr, t: `${I.name} führt die Familie ${I.nach} weiter, mit ${al} Jahren.`, gold: 1 }); jahrBeginnen(N, true); return N;
  }
  root.REGELN = { zufall: Math.random, neuesSpiel, jahrBeginnen, szene, antworten, zeitListe, zeitNutzen, mitPerson, hausPreis, hausKaufen, dingListe, dingKaufen, befoerderungFragen, kannAufsteigen, wechseln, wechselListe, nachruf, erben, weiterAls, alter, kinder, lebt, nenn, titel, lohn, fak, waehrung, name, fuelle, NACH, JOBS, HAEUSER, DINGE, ERINN };
  if (typeof module !== 'undefined') module.exports = root.REGELN;
})(typeof window !== 'undefined' ? window : globalThis);

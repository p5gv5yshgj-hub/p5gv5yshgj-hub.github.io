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
  JOBS.selbst = { n: 'Eigener Betrieb', em: '🏪', ab: 1800, bis: 9999, nie: 1, st: [['Selbstständig', 'Selbstständig', 0]] };
  // Eigene Betriebe: [Emoji, Sorte, ab Jahr, Startgeld in Mark von 1900, Faktor, Talent, Chef, Chefin, fünf Ausbaustufen]
  const FIRMEN = {
    bude: ['🍬', 'Trinkhalle', 1880, 45, .9, 'charme', 'Budenbesitzer', 'Budenbesitzerin', ['Bretterbude', 'Trinkhalle', 'Drei Trinkhallen', 'Budenkette', 'Budenimperium']],
    kneipe: ['🍺', 'Kneipe', 1880, 90, 1, 'charme', 'Wirt', 'Wirtin', ['Hinterzimmer mit Fass', 'Eckkneipe', 'Gasthaus mit Saal', 'Vier Wirtshäuser', 'Gastro-Imperium']],
    laden: ['🧺', 'Kaufladen', 1880, 100, 1, 'klug', 'Kaufmann', 'Kauffrau', ['Marktstand', 'Kolonialwarenladen', 'Großer Kaufladen', 'Kaufhaus', 'Kaufhauskette']],
    metzger: ['🥩', 'Metzgerei', 1880, 90, 1, 'kraft', 'Metzgermeister', 'Metzgermeisterin', ['Imbisswagen', 'Metzgerei', 'Metzgerei mit Mittagstisch', 'Wurstfabrik', 'Frikadellen-Weltkonzern']],
    schneider: ['🧵', 'Schneiderei', 1880, 50, .9, 'charme', 'Schneidermeister', 'Schneidermeisterin', ['Nähmaschine im Flur', 'Änderungsschneiderei', 'Modeatelier', 'Modehaus', 'Weltmarke']],
    werkstatt: ['🔧', 'Werkstatt', 1880, 80, 1, 'kraft', 'Werkstattchef', 'Werkstattchefin', ['Schuppen mit Hammer', 'Werkstatt', 'Große Werkstatt', 'Maschinenbau', 'Industriewerk']],
    fuhr: ['🐎', 'Fuhrunternehmen', 1880, 110, 1.1, 'mut', 'Fuhrunternehmer', 'Fuhrunternehmerin', ['Ein Wagen, ein Gaul', 'Fuhrbetrieb', 'Spedition', 'Großspedition', 'Welttransport']],
    brauerei: ['🍻', 'Brauerei', 1880, 160, 1.2, 'klug', 'Braumeister', 'Braumeisterin', ['Kessel im Keller', 'Hausbrauerei', 'Brauerei', 'Großbrauerei', 'Bier für die Welt']],
    zeitung: ['📰', 'Zeitung', 1880, 120, 1, 'mut', 'Verleger', 'Verlegerin', ['Flugblatt', 'Viertelblättchen', 'Stadtzeitung', 'Ruhr-Zeitung', 'Medienhaus']],
    detektei: ['🔍', 'Detektei', 1890, 40, .9, 'klug', 'Privatdetektiv', 'Privatdetektivin', ['Lupe und Hut', 'Detektei', 'Detektei mit Hinterzimmer', 'Agentur', 'Weltweit im Schatten']],
    kino: ['🎬', 'Kino', 1906, 160, 1.15, 'charme', 'Kinobesitzer', 'Kinobesitzerin', ['Bettlaken und Projektor', 'Lichtspielhaus', 'Kinopalast', 'Kinokette', 'Filmstudio']],
    eis: ['🍦', 'Eisdiele', 1924, 60, .95, 'charme', 'Eismacher', 'Eismacherin', ['Eiswagen', 'Eisdiele', 'Eiscafé', 'Eisfabrik', 'Eis-Weltreich']],
    beratung: ['💼', 'Geldberatung', 1950, 50, 1.15, 'charme', 'Berater', 'Beraterin', ['Küchentisch mit Ordner', 'Beratungsbüro', 'Agentur mit Team', 'Geschäftsstelle', 'Beraterhaus']],
    disco: ['🪩', 'Disko', 1966, 140, 1.2, 'mut', 'Diskobesitzer', 'Diskobesitzerin', ['Partykeller', 'Disko', 'Großraumdisko', 'Klubkette', 'Nachtimperium']],
    software: ['💾', 'Softwarefirma', 1984, 70, 1.5, 'klug', 'Gründer', 'Gründerin', ['Rechner im Keller', 'Softwarebude', 'Softwarefirma', 'Techfirma', 'Techkonzern']],
    solar: ['☀️', 'Solarbetrieb', 1996, 90, 1.3, 'charme', 'Solarteur', 'Solarteurin', ['Leiter und Bulli', 'Solarbetrieb', 'Solarfirma', 'Energieunternehmen', 'Sonnenkonzern']],
    karussell: ['🎠', 'Karussell', 9999, 0, 1.05, 'mut', 'Karussellbesitzer', 'Karussellbesitzerin', ['Ein altes Karussell', 'Karussell und Losbude', 'Kleine Kirmes', 'Wanderkirmes', 'Freizeitpark']]
  };
  const FAUSBAU = [0, 180, 850, 3800, 13000], FRUF = [0, 42, 52, 62, 72], FBASIS = [55, 130, 290, 640, 1400], FFIX = [12, 42, 125, 340, 830];
  // Wie die Zeiten laufen
  const konjunktur = j => j === 1923 ? .4 : j >= 1930 && j <= 1933 ? .5 : j >= 1943 && j <= 1947 ? .4 : j >= 1914 && j <= 1918 ? .7 : j >= 1950 && j <= 1972 ? 1.35 : j === 1974 || j === 1975 || j === 2009 ? .75 : j === 2020 ? .55 : 1;
  const PLAENE = { sparen: ['Sparen', 'Mehr Gewinn, der Ruf leidet', 1.3, -2.5], solide: ['Solide', 'Alles im Gleichgewicht', 1, 1.2], gas: ['Vollgas', 'Weniger Gewinn, der Ruf wächst schnell', .65, 5] };
  const HAEUSER = [['Zechenwohnung', 0], ['Größere Wohnung', 150], ['Eigenes Häusken', 900], ['Haus mit Garten', 2000], ['Villa', 8000]];
  const DINGE = {
    fahrrad: ['🚲', 'Fahrrad', 60, 1895, 'ge+4 gl+4'], taubenschlag: ['🕊️', 'Taubenschlag', 40, 1890, 'gl+6 ru+2'], garten: ['🥕', 'Schrebergarten', 50, 1890, 'ge+5 gl+5'], buecher: ['📚', 'Bücherregal', 30, 1890, 'kl+6'],
    klavier: ['🎹', 'Klavier', 150, 1890, 'ch+6 ru+4'], radio: ['📻', 'Radio', 80, 1926, 'gl+7'], fernseher: ['📺', 'Fernseher', 120, 1953, 'gl+7 ru+3'], auto: ['🚗', 'Auto', 300, 1950, 'gl+10 ru+6'], urlaub: ['🏖️', 'Urlaub in Italien', 100, 1955, 'gl+14 b.partner+8'], computer: ['🖥️', 'Computer', 100, 1985, 'kl+5 gl+4']
  };
  const ERINN = {
    baum: 'Wir zwei, kopfüber im Baum.', hose: 'Ich bin dir auf den Kopf gefallen.', zaun: 'Dat Auge im Zaun.', groschen: 'Der Groschen. Halbe-halbe.', herbert: 'Herbert, der Frosch.', tonne: 'Die Regentonne!', sand: 'Dat ganze Viertel im Sand.', bellen: 'Du hast mit mir gebellt.', erster: 'Du hast dich danebengesetzt, als keiner wollte.', ausgelacht: 'Du hast damals mitgelacht.', raeder: 'Du hast mir Räder geschnitzt. Viereckige.', bonbon: 'Du hast ein Bonbon geklaut und ich hab geschwiegen.', geschenkt: 'Fragen is besser als klauen.', gefegt: 'Du hast unsern Laden gefegt.', pfuetze: 'Du hast mich inne Pfütze geschubst.', nase: '„Ne Nase mit Schuhen dran.“', murmeln: 'Du hast mit mir Murmeln gespielt.',
    getanzt: 'Bis vier Uhr morgens getanzt.', halbzwei: '„Wie heißt du?“ – „Halb zwei!“', papagei: 'Der Papagei mochte dich zuerst.', foto: 'Dein Foto war zehn Jahre alt.', kneipe: 'Ich hab in der Kneipe ans Glas geklopft.', beule: 'Zwei Beulen, eine Ehe.', taube2: 'Die Taube auf deinem Hut.', vordach: 'Dat Ja unterm Vordach.', scheibe2: 'Die Scheibe war dein Schuss.', hof: 'Zwei Wochen Schulhof fegen, zusammen.', flickenball: 'Mein Flickenball, 14:14.', trikot: 'Mein erstes Trikot hängt bei dir.', kassette: 'Die Kassette mit meiner Mutter drauf.', sonderzug: 'Der Sonderzug!',
    zug: 'Der Kohlenzug, weißte noch?', gewarnt: 'Du hast mich vom Zug abgehalten.', verpfiffen: 'Du hast mich verpfiffen.', gedeckt: 'Zehn Schläge für mich.', ausrede: '„Et war windig!“', pass: 'Dein Pass, mein Tor.', buch: 'Du hast dat Buch in zwei Nächten gelesen.', vorgelesen: 'Du hast mir vorgelesen und nich gelacht.', gepflegt: 'Du warst die ganze Nacht da.', geliehen: 'Ich hab et nie aufgeschrieben.', taube: 'Du hast die Kaiserin gesund gemacht.',
    gymnasium: 'Du durftest. Mach wat draus.', verboten: 'Ich hab dir dat Gymnasium verboten.', naehgeld: 'Mein Nähgeld war gut angelegt.', auge: 'Dat blaue Auge tut immer noch weh.', lohn: 'Du hast den ganzen Lohn abgegeben.', zuckerwatte: 'Zuckerwatte im Gesicht.', rose: 'Deine Rose hab ich noch.', fuesse: 'Du bist mir aufe Füße getreten.', geredet: 'Wir haben geredet, bis die Stühle oben waren.', scheibe: 'Mein Ring is ne Unterlegscheibe.', ring: 'Ein Jahr Stullen ohne Wurst, für meinen Ring.',
    schafe: 'Du hast mir dat erste Schaf gekauft.', ausgelachttraum: 'Du hast über meinen Traum gelacht.', gefoerdert: 'Du hast an mich geglaubt, als ich et selber nich tat.', gesucht: 'Du bist die ganze Nacht durch die Stadt gelaufen, um mich zu finden.', nichgesucht: 'Du hast nich nach mir gesucht.', zurueck: 'Die Tür war noch offen.', liebling: 'Du hast den andern immer lieber gehabt.', schwiegersohn: 'Du hast mein Herzblatt am Tisch willkommen geheißen.', rausgeworfen: 'Du hast mein Herzblatt rausgeworfen.', geglaubt: 'Du hast mir geglaubt.', nichgeglaubt: 'Du hast mir nich geglaubt.', gebeichtet: 'Du hast et mir selber gesagt. Dat zählt.', erwischt: 'Ich musste et von andern erfahren.', knastbesuch: 'Ich hab dich im Knast besucht. Jeden Sonntag.', gestanden: 'Du hast für mich gesessen.', verraten: 'Du hast mich verkauft.', vertragen: 'Wir ham uns vertragen. Mit Kuchen.', gericht: 'Du hast mich vor Gericht gezerrt.', polnisch: 'Du hast für mich „Pierogi“ gebrüllt.', klecks: 'Dein Klecks, mein Klecks.', zugreise: 'Einmal quer durch Europa.', schild: '„Und Kind“ steht aufem Schild.', wand: 'Die Familie anner Küchenwand.', pruegelei: '„Hast du gewonnen?“', schule: 'Du hast mir die Schule bezahlt.', frei: 'Ich durfte machen, wat ich wollte.', treppe: 'Der Abend aufe Treppe.', tisch: '„Solange du deine Füße …“', gelogen: '„Überstunden“, ja?', koffer: 'Der Koffer stand schon.', entschuldigt: 'Du hast dich entschuldigt. Spät, aber doch.', geld: 'Du hast nich gefragt, nur gegeben.', abgewiesen: 'Ich stand im Regen.', spitzel: 'Ich hab den Zettel gesehen.', bank: 'Du hast dich zu mir gesetzt.',
    gerettet: 'Vier Stunden, mit bloßen Händen.', hilfe: 'Du bist gerannt und hast Hilfe geholt.', regen: 'Durch den Regen, unterm Mantel.', katze: 'Du hast meine Katze gerettet.', erzaehlt: 'Du hast mir alles erzählt.', brot: 'Dein letztes Brot, mein letztes Brot.', streikbruch: 'Du bist eingefahren. Ich nich.', marcel: 'Du bist raus und hast ihn geholt.', gehalten: 'Du hast mich festgehalten.', gekauft: 'Du bist reingekommen. Vorne.', hintertuer: 'Du kamst durch die Hintertür.', vorbei: 'Du bist vorbeigegangen.',
    versteckt: 'Eine Nacht in deiner Küche.', mantel: 'Du hast mir den Mantel gegeben.', tuer: 'Du hast nich aufgemacht.', bahnhof: 'Du hast mich am Bahnhof festgehalten.', gegraben: 'Du hast mich ausgegraben.', wahrheit: 'Du hast die Wahrheit geschrieben.', schein: 'Du hast mir den Schein gegeben.'
  };

  // Wofür nimmst du dir Zeit? [Emoji, Name, Wirkung, Sätze, Bedingung]
  const ZEIT = {
    lernen: ['📖', 'Lernen', 'kl+3', ['Dein Kopf raucht mehr als der Schornstein.', 'Du kannst getz Prozentrechnen. Dat macht einsam.', 'Du liest alles, sogar die Rückseite vom Waschpulver.'], s => s.alter >= 6],
    freunde: ['🍻', 'Freunde', 'b.freund+9 gl+4 ch+1', ['{freund} und du, wie Pott und Deckel.', 'Ihr habt gelacht, bis einer Schluckauf hatte.', 'Ihr habt nix gemacht. Dat aber zusammen.'], s => s.alter >= 6 && s.lebt('freund')],
    familie: ['🏠', 'Eltern und Geschwister', 'b.vater+6 b.mutter+6 b.omma+6 b.g1+5 b.g2+5 b.g3+5 b.zwilling+4 gl+2', ['Sonntags Kuchen, danach Streit, danach nochma Kuchen.', 'Alle reden gleichzeitig. Keiner hört zu. Schön war et.', 'Du hast den Tisch gedeckt. Falsch, aber gedeckt.'], s => s.alter >= 6 && ['vater', 'mutter', 'omma', 'g1', 'g2', 'g3', 'zwilling'].some(s.lebt)],
    sport: ['💪', 'Bewegung', 'kr+3 ge+3', ['Du rennst einmal um die Halde. Die Halde gewinnt.', 'Turnverein. Du hängst am Reck wie ne nasse Jacke, aber stolz.', 'Schwimmen im Kanal. Du riechst nach Kanal.'], s => s.alter >= 6 && s.alter < 75],
    bande: ['🪨', 'Unfug machen', 'mu+4 gl+4 ru-1', ['Dat mit dem Frosch in der Suppe war nich deine Idee. Offiziell.', 'Ihr habt ne Bande. Et gibt ein Geheimzeichen. Keiner kann et sich merken.', 'Klingelmännchen, vierzehn Häuser. Rekord.'], s => s.alter >= 6 && s.alter < 15],
    arbeit: ['🔧', 'Reinhängen bei der Arbeit', 'lei+16 ge-1', ['Der Chef hat genickt. Zweimal.', 'Du warst als Erstes da und als Letztes weg.', 'Dein Name fällt, wenn wat klappen muss.'], s => !!s.job && s.job !== 'selbst'],
    nebenbei: ['🪙', 'Nebenbei wat verdienen', 'mk+18 ge-2', ['Du flickst Schuhe. Manchmal sogar Paare.', 'Du verkaufst Eier. Die Hühner wissen von nix.', 'Du streichst Zäune. Die ganze Straße is getz grün.'], s => s.alter >= 13 && s.alter < 80],
    liebe: ['💃', 'Unter Leute gehen', 'ch+3 gl+3 f.suche', ['Du hast dir die Haare gekämmt. Beide Seiten.', 'Du hast viel gelächelt. Dir tut dat Gesicht weh.', 'Du riechst nach Seife, von hier bis zum Bahnhof.'], s => s.alter >= 18 && !s.fig.partner],
    partner: ['❤️', 'Zeit zu zweit', 'b.partner+12 gl+5', ['Spaziergang am Kanal, ein Fischbrötchen für zwei.', 'Ihr habt den Küchentisch zur Seite geschoben und getanzt.', 'Ihr habt über nix geredet. Drei Stunden lang.'], s => !!s.fig.partner],
    kinder: ['🧸', 'Die Kinder', 'b.kinder+10 gl+4', ['Du warst heute ein Pferd, ein Schiff und ein Steiger.', 'Dreimal dieselbe Gutenachtgeschichte. Wehe, du lässt ein Wort aus.', 'Ihr habt ne Rakete gebaut. Die Milch is alle.'], s => s.kinder.some(k => k.lebt && s.jahr - k.geb < 18)],
    grosse: ['☎️', 'Die großen Kinder besuchen', 'b.kinder+9 gl+5', ['Du bringst Kuchen mit und gute Ratschläge. Den Kuchen wollen sie.', 'Du reparierst wat, dat nich kaputt war.', 'Beim Abschied kriegst du ne Tupperdose. Leer. Et is deine eigene.'], s => s.kinder.some(k => k.lebt && s.jahr - k.geb >= 18)],
    betrieb: ['🏪', 'Der eigene Betrieb', 'fi+7 ge-1', ['Du hast die Bücher gemacht. Et sind Kaffeeflecken drin, aber et stimmt.', 'Du warst als Erstes da und hast die Tür geölt. Sie quietscht getz anders.', 'Du kennst jeden Kunden beim Namen. Und beim Hund.'], s => !!s.firma],
    ehre: ['🤝', 'Für andere da sein', 'ru+6 gl+2', ['Du hast der Witwe nebenan Kohlen getragen. Und gestapelt. Und nochma, richtig.', 'Du sammelst für nen guten Zweck. Der Zweck is wirklich gut.', 'Einer hatte Sorgen, du hattest Ohren.'], s => s.alter >= 14],
    ruhe: ['🛋️', 'Ausruhen', 'ge+7 gl+3', ['Du hast die Beine hochgelegt. Beide.', 'Nickerchen. Dat beste vonner Woche.', 'Fenster, Kissen, Ellbogen. Perfekt.'], s => s.alter >= 14]
  };

  // Alltag für Kinder und Jugendliche je nach Zeit: [bis Jahr, Emoji, Name, Sätze]
  const ZEITALT = {
    lernen: [[1918, '📖', 'Schule und Schiefertafel', ['Du schreibst dat kleine e, bis der Griffel abbricht.', 'Sechzig Kinder, ein Lesebuch. Du hast Seite neun.', 'Gebete, Kaiser, Einmaleins. In der Reihenfolge.']], [1945, '📖', 'Hausaufgaben am Küchentisch', ['Beim Schein der Petroleumlampe wird aus der Sechs ne Acht.', 'Du schreibst auf der Rückseite von alten Lohnzetteln.']], [1965, '📖', 'Hausaufgaben', ['Vier Leute, ein Küchentisch, ein Radiergummi.', 'Du schreibst mit dem Füller, der Füller schreibt auf dein Hemd.']], [1989, '📖', 'Hausaufgaben', ['Im Schulbus, auf den Knien, bei Kurve drei.', 'Du hast nen Taschenrechner. Der Lehrer nennt et Untergang.']], [2012, '📖', 'Lernen', ['Ausgedruckt, abgeheftet, nie wieder angeguckt.', 'Deine Karteikarten sind schöner als deine Noten.']], [2045, '📖', 'Lernen am Tablet', ['Ein Lernvideo. Dann noch eins. Dann eins über Otter.', 'Die KI hat dir geholfen. Du hast ihr auch geholfen.']], [9999, '📖', 'Lernen mit dem Hologramm', ['Pythagoras persönlich hat dir dat erklärt. Er riecht nach nix.', 'Du hast Geschichte zu Fuß besucht.']]],
    bande: [[1918, '🪨', 'Auf der Straße spielen', ['Reifen treiben, Murmeln, weglaufen. Vor allem weglaufen.', 'Ihr habt den Pferdewagen vom Milchmann rückwärts eingeparkt.']], [1945, '🪁', 'Mit der Straßenbande los', ['Drachen aus Zeitung. Er is abgestürzt, mitten in den Sportteil.', 'Räuber und Gendarm. Der Gendarm is petzen gegangen.']], [1965, '🧱', 'Auf den Trümmern spielen', ['Ihr habt ne Badewanne gefunden. Et is getz ein Schiff.', 'Bude gebaut, mit Dach. Fast.']], [1989, '🚲', 'Draußen, bis die Laternen angehen', ['Klingelmännchen, vierzehn Häuser. Rekord.', 'Ihr habt den Bach gestaut. Der Bach war dagegen.']], [2012, '🎮', 'Zocken', ['Nur noch dat eine Level. Et sind elf geworden.', 'Du hast nen Drachen besiegt und den Müll vergessen.']], [2045, '📱', 'Online mit den andern abhängen', ['Ihr wart alle zusammen. Jeder in seinem Zimmer.', 'Fünfzig Runden, neun Freunde, einer davon in Kanada.']], [9999, '🛸', 'Drohnen ärgern', ['Du hast ner Lieferdrohne ne Schleife umgebunden.', 'Ihr spielt Verstecken gegen die Satelliten. Ihr verliert.']]],
    sport: [[1945, '🤸', 'Turnen und Toben', ['Turnverein. Du hängst am Reck wie ne nasse Jacke, aber stolz.', 'Wettlauf mit der Straßenbahn. Unentschieden.']], [1989, '⚽', 'Bolzplatz', ['17:16. Der Ball is danach auf dem Garagendach.', 'Jacken als Tor, der Dicke im Tor, alle glücklich.']], [2045, '⚽', 'Im Verein trainieren', ['Mutter fährt, Vatter brüllt am Rand, du spielst.', 'Dehnen. Zwanzig Minuten dehnen. Dann regnet et.']], [9999, '🏸', 'Schwebeball', ['Die Regeln versteht keiner, aber du hast gewonnen.']]],
    nebenbei: [[1945, '🪙', 'Botengänge und Kohlen schleppen', ['Du trägst Kohlen in den vierten Stock. Fünf Pfennig pro Eimer.', 'Du flickst Schuhe. Manchmal sogar Paare.']], [1989, '🪙', 'Zeitungen austragen', ['Vier Uhr früh, neunzig Briefkästen, elf Hunde.', 'Autos waschen, eine Mark, innen kostet extra.']], [2045, '🪙', 'Nebenjob', ['Du räumst Regale ein. Die Kunden räumen sie wieder aus.', 'Babysitten. Dat Baby hat gewonnen.']]],
    freunde: [[1945, '🤝', 'Mit den Freunden rumziehen', ['Ihr teilt euch ein Paar Rollschuhe. Jeder hat einen.', 'Ihr sitzt am Bahndamm und zählt Kohlenwagen.']], [1989, '📞', 'Mit den Freunden rumhängen', ['Mauer, Mofa, Kaugummi. Mehr braucht et nich.', 'Ihr nehmt Lieder ausm Radio auf und redet drüber.']], [2045, '💬', 'Freunde treffen', ['Ihr sitzt nebeneinander und schreibt euch.', '{freund} und du habt nen eigenen Witz. Keiner versteht ihn. Ihr auch nich mehr.']]]
  };
  const zeitArt = (S, k) => { const z = ZEIT[k], x = alter(S) < 19 && ZEITALT[k] && ZEITALT[k].find(y => S.jahr <= y[0]); return x ? [x[1], x[2], z[2], x[3], z[4]] : z; };

  // ---- Figuren ----
  function figur(S, id, mann, geb, bez, extra = {}) { const ohne = Object.values(S.figs).map(f => f.name).concat(S.ich ? S.ich.name : []); return S.figs[id] = { id, name: name(mann, geb, ohne), mann, geb, bez, lebt: true, erinn: [], haar: zwischen(0, 4), ...extra }; }
  // Figuren mit wechselnder Besetzung, zum Beispiel der Gegner im Erbstreit
  const al = (S, w) => w === 'gegner' ? (S.streit ? S.streit.id : '-') : w;
  const lebt = (S, id) => !!S.figs[id] && S.figs[id].lebt && !S.figs[id].fort;
  const kinder = S => Object.values(S.figs).filter(f => f.rolle === 'kind');
  const alter = S => S.jahr - S.ich.geb;
  const werte = (a, b, streu = 14) => { const o = {}; for (const k of ['klug', 'kraft', 'charme', 'mut']) o[k] = klemm(Math.round((a[k] + b[k]) / 2 + (rnd() - .5) * 2 * streu), 8, 92); return o; };
  const zufallsWerte = () => { const o = {}; for (const k of ['klug', 'kraft', 'charme', 'mut']) o[k] = zwischen(28, 62); return o; };

  const WESENSTART = { mutig: { mut: 16 }, schlau: { klug: 16 }, stark: { kraft: 16 }, charmant: { charme: 16 }, stur: { mut: 10, kraft: 8, charme: -5 }, schuechtern: { klug: 14, charme: -8, gluck: 5 }, witzig: { charme: 11, gluck: 6 }, vertraeumt: { klug: 8, charme: 6 } };
  function neuesSpiel({ mann, vorname, nach, jahr = 1890, geschwister, leute = {}, look, art = [] }) {
    const S = { v: 1, jahr, gen: 0, figs: {}, f: {}, fam: {}, ahnen: [], gesehen: {}, chron: [], dinge: [], ruf: 0, geld: 0, lunge: 0, lei: 0, job: null, stufe: 0, haus: 0, frisch: [], omma: 1, phase: 'jahr', reihe: [], aktiv: 0 };
    S.ich = { name: vorname || name(mann, jahr), nach: nach || aus(NACH), mann, geb: jahr, gesund: 85, gluck: 70, haar: zwischen(0, 4), ...zufallsWerte() };
    figur(S, 'vater', true, jahr - zwischen(24, 32), 60); figur(S, 'mutter', false, jahr - zwischen(20, 28), 70); figur(S, 'omma', false, jahr - zwischen(50, 56), 70);
    for (const k of art) if (WESENSTART[k]) for (const w in WESENSTART[k]) S.ich[w] = klemm(S.ich[w] + WESENSTART[k][w]); if (look) S.ich.look = look;
    for (let i = 1, n = geschwister === undefined ? zwischen(1, 3) : geschwister; i <= n; i++) figur(S, 'g' + i, rnd() < .5, jahr + (i % 2 ? -1 : 1) * zwischen(1, 5), 55);
    umfeld(S);
    for (const k of ['vater', 'mutter', 'freund']) if (leute[k]) S.figs[k].name = leute[k];
    if (jahr < 1906) { figur(S, 'rosenbaum', true, jahr - 34, 40, { name: 'Rosenbaum' }); figur(S, 'ruth', false, jahr, 35, { name: 'Ruth' }); }
    S.chron.push({ j: jahr, t: `${S.ich.name} ${S.ich.nach} kommt in Bochum zur Welt.` });
    if (root.WECHSEL) root.WECHSEL.start(S); jahrBeginnen(S, true); return S;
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
      S, ich: S.ich, jahr: S.jahr, gen: S.gen, mann: S.ich.mann, alter: alter(S), job: S.job, stufe: S.stufe, lei: S.lei, geld: S.geld, lunge: S.lunge, f: S.f, ruf: S.ruf, fak: fak(S.jahr), kinder: kinder(S), get wurf() { return rnd(); },
      fig: { partner: lebt(S, 'partner') ? S.figs.partner : null }, hat: k => S.f[k] !== undefined, hatFam: k => S.fam[k] !== undefined, bez: id => S.figs[id] ? S.figs[id].bez : 0, lebt: id => lebt(S, id), ebenTot: id => S.frisch.some(t => t.id === id),
      firma: S.firma, karte: k => !!(S.karten && S.karten[k]), karten: t => kartenZiehen(S, t), traumAngebote: () => traumAngebote(S), gruendenAngebote: () => gruendenAngebote(S),
      erinnert: (id, k) => !!S.figs[id] && S.figs[id].erinn.some(e => e.k === k), kannAufsteigen: () => kannAufsteigen(S), jobAngebote: () => jobAngebote(S)
    };
    return s;
  }
  function jobOffen(S, k) {
    if (S.knast || (S.nie && (S.nie[k] || (S.nie.sport && ['zeche', 'stahl'].includes(k)) || (S.nie.schule && ['arzt', 'lehrer'].includes(k)))) || (S.fall && S.fall.st > 2)) return false;
    if (S.fam && S.fam.standhaft && S.jahr >= S.fam.standhaft && S.jahr < 1945 && ['polizei', 'amt', 'lehrer'].includes(k)) return false;
    const J = JOBS[k], a = alter(S); if (J.nie) return false; if (S.jahr < J.ab || S.jahr > J.bis || (J.nur === 'm' && !S.ich.mann) || (J.nur === 'f' && S.ich.mann)) return false;
    if (J.frauAb && !S.ich.mann && S.jahr < J.frauAb) return false; if (J.pause && S.jahr >= J.pause[0] && S.jahr < J.pause[1]) return false;
    return a >= (J.von || 14) && (!J.klug || S.ich.klug >= J.klug) && (!J.flag || S.f[J.flag] !== undefined);
  }
  const ANDERS = [[1965, 'Tippfräulein', 'Sekretariatskraft'], [1970, 'Laufbursche', 'Azubi'], [1970, 'Lehrmädchen', 'Azubi'], [1970, 'Schreiber', 'Sachbearbeiter'], [1970, 'Schreiberin', 'Sachbearbeiterin'], [1955, 'Schutzmann', 'Polizeimeister'], [1955, 'Wachtmeister', 'Hauptwachtmeister'], [2004, 'Krankenschwester', 'Pflegefachkraft'], [1990, 'Hilfsschwester', 'Pflegehelferin'], [1990, 'Oberschwester', 'Stationsleiterin'], [1945, 'Hilfslehrer', 'Referendar'], [1945, 'Hilfslehrerin', 'Referendarin'], [1970, 'Hilfsarbeiter', 'Stahlarbeiter'], [1975, 'Verkäuferin', 'Fachverkäuferin'], [1975, 'Verkäufer', 'Fachverkäufer']];
  const zeitTitel = (t, j) => { const x = ANDERS.find(y => y[1] === t && j >= y[0]); return x ? x[2] : t; };
  const titel = (S, k = S.job, st = S.stufe, mann = S.ich.mann) => zeitTitel(titelRoh(S, k, st, mann), S.jahr);
  const titelRoh = (S, k, st, mann) => k === 'selbst' && S.firma ? FIRMEN[S.firma.art][mann ? 6 : 7] : JOBS[k].st[st][mann ? 0 : 1];
  function einstieg(S, k) { return alter(S) >= 18 && JOBS[k].st.length > 2 && !['arzt', 'lehrer', 'politik', 'polizei', 'it', 'energie', 'opel'].includes(k) ? 1 : 0; }
  function jobAngebote(S) {
    const l = Object.keys(JOBS).filter(k => jobOffen(S, k)), w = []; while (w.length < 3 && l.length) w.push(l.splice(Math.floor(rnd() * l.length), 1)[0]);
    return w.map(k => [`${JOBS[k].em} ${titel(S, k, einstieg(S, k))}`, `Du fängst an: ${JOBS[k].n}. Am ersten Abend tut dir alles weh, sogar die Mütze.`, `job.${k} stufe+${einstieg(S, k)} gl+3`]).concat([aus(NEBENHER)]);
  }
  const NEBENHER = [['Erst ma nen entlaufenen Dackel suchen', 'Du findest ihn hinterm Bahnhof. Er heißt Waldi, und et gibt Finderlohn und Kuchen.', 'mk+6 gl+6 ru+3'], ['Lieber heute ma die Fenster vonner ganzen Straße putzen', 'Et wird so hell, dat sich alle beschweren. Sie sehen getz ihren Staub.', 'mk+7 ru+4 gl+3'], ['Für nen Tag als Weihnachtsmann aushelfen', 'Et is Juli. Der Laden hatte sich vertan. Et kommen trotzdem hundert Kinder.', 'mk+7 gl+8'], ['Erst ma auf ner Beerdigung Kaffee ausschenken', 'Du kriegst zwanzig Mark und dreißig Lebensgeschichten. Zwei davon waren gelogen.', 'mk+6 ch+4 ru+2'], ['Drei Tage lang Statist im Theater', 'Du bist ein Baum. Inne Zeitung steht: „Der Baum überzeugte.“', 'mk+5 gl+8 ch+3'], ['Dich vor den Bahnhof stellen und singen', 'Eine Frau gibt dir Geld, damit du weitersingst. Ein Mann, damit du aufhörst. Dat läuft.', 'mk+9 gl+5'], ['Nem Bauern bei den Kartoffeln helfen', 'Er zahlt in Kartoffeln. Ihr esst bis Ostern nix anderes.', 'kr+4 ge+3 gl+3']];
  const kannAufsteigen = S => !!S.job && S.job !== 'selbst' && S.stufe < JOBS[S.job].st.length - 1 && !(JOBS[S.job].sperre && S.stufe + 1 >= JOBS[S.job].sperre[0] && S.f[JOBS[S.job].sperre[1]] === undefined);

  // ---- Eigener Betrieb ----
  const firmaSorten = S => Object.keys(FIRMEN).filter(k => S.jahr >= FIRMEN[k][2]);
  const firmaPreis = (S, k) => Math.round(FIRMEN[k][3] * (S.f.mietfrei !== undefined ? .5 : 1) * fak(S.jahr));
  function gruende(S, k, voll) {
    S.firma = { art: k, stufe: 0, ruf: 38, seit: S.jahr, gruender: S.ich.name, name: `${FIRMEN[k][1]} ${S.ich.nach}`, team: [], plan: 'solide', gen: 0, letzter: 0, summe: 0 };
    S.chron.push({ j: S.jahr, t: `${S.ich.name} gründet: ${S.firma.name}.`, gold: 1 }); if (voll && S.job !== 'selbst') { merkeJob(S); S.job = 'selbst'; S.stufe = 0; S.lei = 0; S.jobSeit = S.jahr; }
  }
  function firmaGruenden(S, k, voll) { const p = firmaPreis(S, k); if (S.firma || S.geld < p || alter(S) < 18 || S.jahr < FIRMEN[k][2]) return false; S.geld -= p; gruende(S, k, voll); return true; }
  function firmaVoll(S, voll) { if (!S.firma) return; if (voll) { merkeJob(S); S.job = 'selbst'; S.stufe = 0; } else if (S.job === 'selbst') S.job = null; }
  function firmaWeg(S, grund) { const F = S.firma; if (!F) return; S.chron.push({ j: S.jahr, t: `${F.name} ${grund || 'macht zu'}, nach ${Math.max(1, S.jahr - F.seit)} ${S.jahr - F.seit < 2 ? 'Jahr' : 'Jahren'}.` }); if (S.job === 'selbst') { merkeJob(S); S.job = null; } S.firma = null; }
  // Gewinn im Jahr in Mark von 1900, bei normalem Verlauf
  function firmaGewinn(S) {
    const F = S.firma, D = FIRMEN[F.art], team = F.team.filter(i => lebt(S, i)).length;
    return FBASIS[F.stufe] * D[4] * (.2 + F.ruf / 62) * (.72 + S.ich[D[5]] / 190) * konjunktur(S.jahr) * PLAENE[F.plan][2] * (1 + .09 * team) * (S.job === 'selbst' ? 1 : .55) - FFIX[F.stufe];
  }
  const ausbauPreis = S => S.firma && S.firma.stufe < 4 ? Math.round(FAUSBAU[S.firma.stufe + 1] * FIRMEN[S.firma.art][4] * fak(S.jahr)) : 0;
  const ausbauRuf = S => FRUF[S.firma.stufe + 1];
  function firmaAusbauen(S, umsonst) { const F = S.firma; if (!F || F.stufe > 3) return false; if (!umsonst) { if (S.geld < ausbauPreis(S) || F.ruf < ausbauRuf(S)) return false; S.geld -= ausbauPreis(S); F.ruf = klemm(F.ruf - 14); } F.stufe++; S.chron.push({ j: S.jahr, t: `${F.name} wächst: ${FIRMEN[F.art][8][F.stufe]}.`, gold: 1 }); return true; }
  const firmaWert = S => Math.max(20, Math.round((FAUSBAU.slice(0, S.firma.stufe + 1).reduce((a, b) => a + b, 0) * .6 + FBASIS[S.firma.stufe] * S.firma.ruf / 60) * fak(S.jahr)));
  function firmaVerkaufen(S) { const w = firmaWert(S); S.geld += w; firmaWeg(S, 'wird verkauft'); return w; }
  const teamKandidaten = S => Object.values(S.figs).filter(f => lebt(S, f.id) && (['partner', 'freund', 'g1', 'g2', 'g3', 'zwilling', 'vater', 'mutter'].includes(f.id) || f.rolle === 'kind') && S.jahr - f.geb >= 14 && S.jahr - f.geb < 78);
  function teamWechsel(S, id) { const T = S.firma.team, i = T.indexOf(id); if (i >= 0) { T.splice(i, 1); return 'raus'; } if (T.length > S.firma.stufe || !lebt(S, id)) return null; if (S.figs[id].bez < 30) return 'nein'; T.push(id); return 'rein'; }
  function firmenJahr(S) {
    const F = S.firma; F.team = F.team.filter(i => lebt(S, i)); const g = Math.round(firmaGewinn(S) * (.75 + rnd() * .5) * fak(S.jahr)); S.geld += g; F.letzter = g; F.summe = (F.summe || 0) + g;
    F.ruf = klemm(F.ruf + PLAENE[F.plan][3] - (F.ruf - 42) * .06 - F.stufe * .35 - (S.job === 'selbst' ? 0 : .6)); for (const i of F.team) S.figs[i].bez = klemm(S.figs[i].bez + 1.2);
  }
  function gruendenAngebote(S) {
    const l = firmaSorten(S).filter(k => firmaPreis(S, k) <= S.geld), w = []; while (w.length < 2 && l.length) w.push(l.splice(Math.floor(rnd() * l.length), 1)[0]); if (!w.length) return [['Weiter träumen', 'Et reicht noch nich. Aber bald.', 'gl+1']];
    return w.map((k, i) => [`${FIRMEN[k][0]} ${FIRMEN[k][1]} aufmachen, ${i ? 'erst ma nebenbei' : 'mit voller Kraft'}`, `Dat Schild hängt schief, aber et hängt. ${FIRMEN[k][1]} ${S.ich.nach}. Unter „Arbeit“ kannst du getz bestimmen, wie et läuft.`, `${i ? 'firmaneben' : 'firma'}.${k} mk-${FIRMEN[k][3]} gl+12`]).concat([['Lieber nich', 'Ein halbes Jahr später macht da einer auf. Du gehst immer schnell dran vorbei.', 'gl-4']]);
  }

  // ---- Schicksal, Träume, lange Geschichten ----
  function kartenZiehen(S, t) {
    const l = Object.keys(root.SCHICKSAL).filter(k => root.SCHICKSAL[k][t] && !(S.karten && S.karten[k]) && !(k === 'karussell' && S.firma) && !(k === 'glueck' && S.karten && S.karten.pech)), o = [];
    for (const n of ['Die linke Karte', 'Die mittlere Karte', 'Die rechte Karte']) { if (!l.length) break; const k = l.splice(Math.floor(rnd() * l.length), 1)[0], C = root.SCHICKSAL[k]; o.push([`🂠 ${n}`, `${C.em} ${C.n}. ${C.s}`, `karte.${k} ${C.w}`]); } return o;
  }
  const traumListe = () => Object.values(root.BOGEN).filter(b => b.traum);
  function traumAngebote(S) {
    const alt = Object.keys(S.fam).filter(k => /^traum_/.test(k)).map(k => k.slice(6)).filter(k => root.BOGEN[k] && root.BOGEN[k].traum && !S.fam['wahr_' + k]).slice(-1), l = traumListe().filter(b => !alt.includes(b.id) && !S.fam['wahr_' + b.id] && !(b.id === 'chefin' && S.firma)), o = [];
    if (alt.length) { const b = root.BOGEN[alt[0]]; o.push([`${b.em} ${b.n}`, `Dat war schon der Traum in deiner Familie, und keiner hat ihn zu Ende gekriegt. Vielleicht du.`, `traum.${b.id} gl+6 mu+3`]); }
    while (o.length < 4 && l.length) { const b = l.splice(Math.floor(rnd() * l.length), 1)[0]; o.push([`${b.em} ${b.n}`, b.satz, `traum.${b.id} gl+5`]); } return o;
  }
  function bogenStarten(S, id) { const z = root.SZENEN.find(x => x.bogen === id && x.kap === 0); S.bogen = S.bogen || {}; S.bogen[id] = { k: 0, ab: S.jahr + (root.BOGEN[id].traum ? zwischen(...z.nach) : 0), von: S.jahr }; }
  function bogenWeiter(S, z, zug) {
    const b = S.bogen && S.bogen[z.bogen]; if (!b) return; const k = zug === undefined ? z.kap + 1 : zug;
    if (k === 'ende' || k >= root.BOGEN[z.bogen].len) { delete S.bogen[z.bogen]; S.fertig = (S.fertig || []).concat([z.bogen]); S.gesehen['bogen_' + z.bogen] = S.jahr; return; }
    b.k = k; b.ab = S.jahr + zwischen(...root.SZENEN.find(x => x.bogen === z.bogen && x.kap === k).nach);
  }
  function geschichtBeginnen(S, s) {
    const offen = Object.keys(S.bogen || {}).filter(k => !root.BOGEN[k].traum); if (offen.length > 1 || s.alter < 6 || rnd() > (offen.length ? .1 : .3)) return;
    const l = Object.values(root.BOGEN).filter(b => !b.traum && !(S.bogen && S.bogen[b.id]) && S.gesehen['bogen_' + b.id] === undefined && !(S.alt && S.jahr - S.alt['bogen_' + b.id] < 130) && s.alter >= b.a[0] && s.alter <= b.a[1] && (!b.j || (S.jahr >= b.j[0] && S.jahr <= b.j[1])) && (!b.c || b.c(s)) && !(root.WECHSEL && root.WECHSEL.raus(S, 'bogen_' + b.id))); if (l.length) { const id = aus(l).id; bogenStarten(S, id); if (root.WECHSEL) root.WECHSEL.merken(S, 'bogen_' + id); }
  }

  // ---- Wirkungen ----
  const WERT = { kl: ['klug', 'Klug'], kr: ['kraft', 'Kraft'], ch: ['charme', 'Charme'], mu: ['mut', 'Mut'], ge: ['gesund', 'Gesundheit'], gl: ['gluck', 'Glück'] };
  const nenn = (S, id) => id === 'vater' ? 'Vatter' : id === 'mutter' ? 'Mutter' : id === 'omma' ? 'Omma' : S.figs[id] ? S.figs[id].name : '';
  function sterben(S, id) { const f = S.figs[id]; if (!f || !f.lebt) return; f.lebt = false; f.tod = S.jahr; S.chron.push({ j: S.jahr, t: `${nenn(S, id)} stirbt mit ${S.jahr - f.geb} Jahren.`, tod: 1 }); }
  const merkeJob = S => { if (S.job) S.letzterJob = titel(S); };
  function setzeJob(S, k) { merkeJob(S); S.job = k; S.stufe = 0; S.lei = 25; S.jobSeit = S.jahr; delete S.figs.chef; delete S.f.uebertage; S.chron.push({ j: S.jahr, t: `Neue Arbeit: ${JOBS[k].n}.` }); }
  function wirke(S, text) {
    S.karten = S.karten || {}; S.bogen = S.bogen || {};
    const zeig = [], z = (t, gut) => zeig.push({ t, gut }), F = fak(S.jahr);
    for (let w of (text || '').split(' ').filter(Boolean)) {
      let m;
      if ((m = w.match(/^(kl|kr|ch|mu|ge|gl)([+-]\d+)$/))) { const [k, n] = WERT[m[1]], v = +m[2]; const P = root.FOLGEN; let d = v; if (v > 0 && !['gesund', 'gluck'].includes(k)) d = Math.round(v * Math.min(.62, Math.pow(Math.max(0, 1 - S.ich[k] / 104), 1.5) * 1.5) * 10) / 10; else if (k === 'gluck') d = v > 0 ? Math.round(v * (.12 + .8 * Math.max(0, 1 - S.ich.gluck / 100)) * 10) / 10 : P && P.hat(S, 'dickfell') ? v / 2 : v; S.ich[k] = klemm(S.ich[k] + d); z(Math.abs(d) < 1 ? `${n} ▲` : `${n} ${v > 0 ? '+' : '−'}${Math.round(Math.abs(d))}`, v > 0); }
      else if ((m = w.match(/^ru([+-]\d+)$/))) { const v = +m[1]; S.ruf = klemm(S.ruf + (v > 0 ? v * Math.max(.12, 1 - Math.max(0, S.ruf) / 95) * (root.FOLGEN && root.FOLGEN.hat(S, 'name') ? 1.5 : 1) : v), -100, 100); z(`Ruf ${+m[1] > 0 ? '+' : '−'}${Math.abs(m[1])}`, +m[1] > 0); }
      else if ((m = w.match(/^mk([+-]\d+)$/))) { const v = Math.round(m[1] * F), alt = S.geld; S.geld += v; if (alter(S) < 18) S.geld = Math.max(0, S.geld); if (S.geld !== alt) z(`${v > 0 ? '+' : '−'}${Math.abs(S.geld - alt).toLocaleString('de-DE')} ${waehrung(S.jahr)}`, v > 0); }
      else if ((m = w.match(/^lei([+-]\d+)$/))) { if (S.job) { S.lei = klemm(S.lei + +m[1]); z(`Ansehen im Beruf ${+m[1] > 0 ? '▲' : '▼'}`, +m[1] > 0); } }
      else if ((m = w.match(/^lunge([+-]\d+)$/))) S.lunge = Math.max(0, S.lunge + +m[1]);
      else if ((m = w.match(/^stufe\+(\d)$/))) { if (S.job && +m[1]) { const vor = S.stufe; S.stufe = Math.min(JOBS[S.job].st.length - 1, S.stufe + +m[1]); S.lei = 25; if (S.stufe > vor) { z(`Neuer Posten: ${titel(S)}`, true); S.chron.push({ j: S.jahr, t: `${S.ich.name} is getz ${titel(S)}.`, gold: 1 }); } } }
      else if ((m = w.match(/^fi([+-]\d+)$/))) { if (S.firma) { S.firma.ruf = klemm(S.firma.ruf + +m[1]); z(`Betrieb ${+m[1] > 0 ? '▲' : '▼'}`, +m[1] > 0); } }
      else if ((m = w.match(/^firma(neben)?\.(\w+)$/))) { if (!S.firma) { gruende(S, m[2], !m[1] && m[2] !== 'karussell'); z(`Neu: ${S.firma.name}`, true); } }
      else if ((m = w.match(/^betrieb\.(\w+)$/))) { if (S.firma) { if (m[1] === 'weg') firmaWeg(S); else if (m[1] === 'stufe') { if (firmaAusbauen(S, true)) z('Dein Betrieb wächst', true); } else { delete S.firma.geerbt; firmaVoll(S, m[1] === 'voll'); } } }
      else if ((m = w.match(/^karte\.(\w+)$/))) { S.karten[m[1]] = S.jahr; S.f.karte = S.jahr; z(root.SCHICKSAL[m[1]].t, null); if (m[1] === 'zwilling' && !S.figs.zwilling) figur(S, 'zwilling', S.ich.mann, S.ich.geb, 88, { haar: S.ich.haar }); }
      else if ((m = w.match(/^-karte\.(\w+)$/))) { delete S.karten[m[1]]; z('Der Fluch is weg', true); }
      else if ((m = w.match(/^traum\.(\w+)$/))) { S.traum = { id: m[1], von: S.jahr }; S.f.traum = S.jahr; S.fam['traum_' + m[1]] = S.jahr; bogenStarten(S, m[1]); z('Neuer Lebenstraum', true); }
      else if (w === 'traum+') { if (S.traum) { S.traum.wahr = S.jahr; S.fam['wahr_' + S.traum.id] = S.jahr; S.chron.push({ j: S.jahr, t: `Lebenstraum erfüllt: ${root.BOGEN[S.traum.id].n}!`, gold: 1 }); z('TRAUM ERFÜLLT!', true); } }
      else if (w === 'traum-') { if (S.traum) { S.traum.aus = S.jahr; z('Der Traum is geplatzt', false); } }
      else if (w === 'ende') S.zug = 'ende';
      else if ((m = w.match(/^zu\.(\d)$/))) S.zug = +m[1];
      else if ((m = w.match(/^-F\.(\w+)$/))) delete S.fam[m[1]];
      else if ((m = w.match(/^b\.(\w+?)([+-]\d+)$/))) {
        const v = +m[2], ziele = m[1] === 'kinder' ? kinder(S).filter(k => k.lebt).map(k => k.id) : m[1] === 'team' ? (S.firma ? S.firma.team.slice() : []) : [m[1] === 'kind' ? S.fokus : al(S, m[1])];
        if (ziele[0] === 'freund' && root.KUMPEL) root.KUMPEL.bez(S, v);
        for (const id of ziele) if (lebt(S, id)) { const f = S.figs[id]; f.bez = klemm(f.bez + (v > 0 ? v * Math.max(.2, 1.1 - f.bez / 105) * (root.FOLGEN && root.FOLGEN.narbe(S, 'misstrau') ? .8 : 1) : v * 1.15)); if (ziele.length === 1) z(`${nenn(S, id)} ${v > 0 ? '▲' : '▼'}`, v > 0); }
        if (ziele.length > 1) z(`${m[1] === 'team' ? 'Dein Team' : 'Die Kinder'} ${v > 0 ? '▲' : '▼'}`, v > 0);
      }
      else if ((m = w.match(/^m\.(\w+):(\w+)$/))) { const id = m[1] === 'kind' ? S.fokus : al(S, m[1]), f = S.figs[id]; if (f) { f.erinn.push({ k: m[2], j: S.jahr }); if (f.lebt) z(`${nenn(S, id)} merkt sich dat`, null); } }
      else if ((m = w.match(/^-f\.(\w+)$/))) delete S.f[m[1]];
      else if ((m = w.match(/^f\.(\w+)$/))) S.f[m[1]] = S.jahr;
      else if ((m = w.match(/^F\.(\w+)$/))) { S.fam[m[1]] = S.jahr; z('Dat bleibt inne Familie', null); }
      else if ((m = w.match(/^z\.(\w+)$/))) { const f = S.figs[S.fokus]; if (f) { f.z = f.z || {}; f.z[m[1]] = (f.z[m[1]] || 0) + 1; } }
      else if ((m = w.match(/^tot\.(\w+)$/))) sterben(S, m[1] === 'kind' ? S.fokus : m[1]);
      else if ((m = w.match(/^weg\.(\w+)$/))) { const f = S.figs[m[1] === 'kind' ? S.fokus : al(S, m[1])]; if (f) { f.fort = S.jahr; z(`${f.name} is weg`, false); } }
      else if ((m = w.match(/^job\.(\w+)$/))) setzeJob(S, m[1]);
      else if ((m = w.match(/^-job\.(\w+)$/))) { if (S.job === m[1]) { S.job = null; S.stufe = 0; } }
      else if (w === 'jobweg') { if (S.job) { merkeJob(S); S.job = null; S.stufe = 0; S.lei = 0; } }
      else if (w === 'liebe') { const f = S.figs.neu; if (S.figs.partner) S.figs['ex' + S.jahr] = { ...S.figs.partner, id: 'ex' + S.jahr, rolle: 'ex' }; S.figs.partner = { ...f, id: 'partner', bez: 62, erinn: [] }; delete S.figs.neu; delete S.f.verheiratet; delete S.f.suche; z(`${f.name} ♥`, true); S.chron.push({ j: S.jahr, t: `${S.ich.name} lernt ${f.name} kennen.`, gold: 1 }); }
      else if (w === 'heirat') { S.f.verheiratet = S.jahr; S.figs.partner.bez = klemm(S.figs.partner.bez + 20); z('Verheiratet!', true); S.chron.push({ j: S.jahr, t: `Hochzeit mit ${S.figs.partner.name}.`, gold: 1 }); }
      else if (w === 'trennung') { const f = S.figs.partner; if (f) { S.figs['ex' + S.jahr] = { ...f, id: 'ex' + S.jahr, rolle: 'ex', bez: 20 }; delete S.figs.partner; delete S.f.verheiratet; S.chron.push({ j: S.jahr, t: `Trennung von ${f.name}.` }); } }
      else if (w === 'kind') { const k = kindDazu(S); S.frag = { k: 'kind', id: k.id }; z(`Et is ${k.mann ? 'ein Junge' : 'ein Mädken'}: ${k.name}!`, true); }
      else if (w === 'hausweg') { if (S.haus > 0) { S.haus--; z('Dat Haus is beschädigt', false); } }
      else if (root.KUMPEL && root.KUMPEL.wirke(S, w, z)) { /* Kumpel */ } else if (root.WECHSEL && root.WECHSEL.wirke(S, w, z)) { /* VfL */ } else if (!root.SYS || !root.SYS.wirke(S, w, z)) throw new Error('Unbekannte Wirkung: ' + w);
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
    const a0 = alter(S); if (!start && root.SAGA && root.SAGA.fertig(S)) { S.phase = 'ende'; return; }
    if (!start) {
      S.jahr++; S.frisch = S.frisch.filter(t => t.neu).map(t => ({ ...t, neu: 0 }));
      const a = alter(S), I = S.ich, nichts = [];
      if (S.jahr === 1923) S.geld = 0;
      if (S.jahr === 1948) S.geld = Math.round(S.geld * .065);
      if (S.jahr === 2002) S.geld = Math.round(S.geld / 1.956);
      if (S.firma) firmenJahr(S); if (root.SYS) root.SYS.jahr(S); if (root.KUMPEL) root.KUMPEL.jahr(S); if (root.AUFTRAG) root.AUFTRAG.jahr(S);
      if (S.bogen && S.bogen.chefin && S.firma && S.bogen.chefin.k < 2) { S.bogen.chefin.k = 2; S.bogen.chefin.ab = S.jahr + zwischen(6, 12); }
      if (S.karten && S.karten.tiere) S.ich.gluck = klemm(S.ich.gluck + 1.5); if (S.karten && S.karten.jung) S.ich.gesund = klemm(S.ich.gesund + .7);
      if (S.job === 'selbst') { const klein = kinder(S).filter(k => k.lebt && S.jahr - k.geb < 16).length; S.geld -= Math.round((14 + klein * 7) * fak(S.jahr)); }
      else if (S.knast) { /* Kost und Logis frei */ } else if (S.job && a >= 14) {
        if (S.jahr > JOBS[S.job].bis) { merkeJob(S); S.job = null; S.stufe = 0; }
        else { const klein = kinder(S).filter(k => k.lebt && S.jahr - k.geb < 16).length; S.geld += Math.round((lohn(S) * .05 - (a < 18 ? lohn(S) * .035 : 0) - klein * 7) * fak(S.jahr)); if (S.job === 'zeche' && S.f.uebertage === undefined && S.stufe < 5) S.lunge += S.jahr < 1950 ? 1 : .5; S.lei = klemm(S.lei + 3); }
      } else if (a >= 63 || S.f.rente !== undefined) S.geld += Math.round(12 * fak(S.jahr));
      else if (a >= 18) S.geld -= Math.round(10 * fak(S.jahr));
      I.gesund = klemm(I.gesund + (a < 35 ? 2 : a < 50 ? 0 : -(a - 42) / 14) - (S.lunge > 30 ? 1.5 : 0) + (S.haus > 1 ? .4 : 0));
      if (!root.FOLGEN) I.gluck = klemm(I.gluck + (52 - I.gluck) * .12); if (a < 20) for (const k of ['klug', 'kraft']) I[k] = klemm(I[k] + .6); if (a > 55) I.kraft = klemm(I.kraft - .8);
      if (a > 70 && S.dinge.length < 0) nichts.push(1);
      for (const f of Object.values(S.figs)) {
        if (!f.lebt || f.id === 'neu') continue; const fa = S.jahr - f.geb;
        if (['partner', 'freund'].includes(f.id)) f.bez = klemm(f.bez - (f.id === 'partner' ? 2.5 : 1.5)); else if (f.rolle === 'kind' && f.bez > 45) f.bez -= 1.5; else if (f.id === 'rivale') f.bez += (35 - f.bez) * .02;
        let p = sterbe(fa) * zeitF(S.jahr); if (fa < 40 || (a < 19 && ['vater', 'mutter'].includes(f.id)) || (a < 16 && f.id === 'omma') || (f.id === 'ruth' && S.jahr < 1950) || (['freund', 'rivale'].includes(f.id) && fa < 58)) p = 0;
        if (rnd() < p) { S.frisch.push({ id: f.id, name: nenn(S, f.id) }); sterben(S, f.id); if (f.id === 'partner') { S.figs['ex' + S.jahr] = { ...f, id: 'ex' + S.jahr, rolle: 'witwe' }; delete S.figs.partner; delete S.f.verheiratet; } }
      }
      if (!lebt(S, 'nachbar')) figur(S, 'nachbar', true, S.jahr - zwischen(25, 45), 45, { name: aus(NACH.filter(n => n !== S.ich.nach)) });
      if (!lebt(S, 'freund') && a > 6 && !(S.figs.freund && S.jahr - S.figs.freund.tod < 3) && a < 48 && rnd() < .16) { figur(S, 'freund', true, I.geb + zwischen(-3, 3), 45); for (const k of ['verpfiffen', 'gedeckt']) delete S.f[k]; }
      for (const k of kinder(S)) kindAltern(S, k);
      if (stirbtJetzt(S)) return;
    }
    S.aktiv = 0; S.leute = 0; S.gefragt = 0; planen(S); if (root.NAHE) root.NAHE.planen(S); if (root.ZW) root.ZW.planen(S); S.phase = S.reihe.length ? 'szene' : alter(S) >= 6 ? 'zeit' : 'jahr';
    if (S.phase === 'jahr' && !start) { S.ich.gluck = klemm(S.ich.gluck + 1); jahrBeginnen(S); }
  }
  const lohn = S => S.job === 'selbst' ? (S.firma ? firmaGewinn(S) : 0) : S.job ? JOBS[S.job].st[S.stufe][2] : 0;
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
    if (!sicher && g > 0 && S.karten && S.karten.prophet && a < 80) return false;
    S.grund = a < 40 || g <= 0 ? (S.lunge > 30 ? 'Die Lunge hat nich mehr gewollt.' : 'Der Körper hat einfach nich mehr mitgemacht.') : S.lunge > 30 ? 'Am Ende war et die Staublunge.' : a > 85 ? 'Abends eingeschlafen, morgens nich mehr aufgewacht. Mit nem Lächeln.' : aus(['Dat Herz, ganz plötzlich, beim Kartoffelschälen.', 'Kurz krank, lang gelebt.', 'Mitten im Satz. Et wär ein guter Satz geworden.']);
    S.chron.push({ j: S.jahr, t: `${S.ich.name} ${S.ich.nach} stirbt mit ${a} Jahren.`, tod: 1 }); S.phase = 'tod'; S.reihe = []; return true;
  }

  // ---- Szenen auswählen ----
  function passt(S, z, s) {
    if (z.bogen) { const b = S.bogen && S.bogen[z.bogen]; if (!b || b.k !== z.kap || S.jahr < b.ab) return null; }
    if (root.WECHSEL && root.WECHSEL.raus(S, z.gr && root.WECHSEL.LOS[z.gr] ? z.gr : z.id, z)) return null; if (!!z.kn !== !!S.knast || (root.FOLGEN && root.FOLGEN.sperrt(S, z))) return null; const a = s.alter; if (a < z.a[0] || a > z.a[1] || (z.j && (S.jahr < z.j[0] || S.jahr > z.j[1]))) return null;
    for (const w of z.w) if (!['neu', 'kind', 'lehrer2', 'arzt', 'chef'].includes(w) && !lebt(S, al(S, w))) return null;
    if (z.w.includes('freund') && !z.p && z.id !== 'freundgeld' && S.figs.freund.bez < 24) return null;
    if (/\{freund\}/.test(z.t) && !lebt(S, 'freund')) return null; if (/\{nachbar\}/.test(z.t) && !lebt(S, 'nachbar')) return null;
    if (S.job === 'selbst' && z.w.includes('chef')) return null;
    if (z.bogen) return z.c && !z.c(s) ? null : { id: z.id, kind: null };
    let kind = null; const gz = z.gr || z.id, frei = key => { const g = S.gesehen[key]; return g === undefined || (z.r && !(z.k && z.p) && S.jahr - g >= z.r); };
    if (z.k) { const l = s.kinder.filter(k => k.lebt && S.jahr - k.geb >= z.k[0] && S.jahr - k.geb <= z.k[1] && (!z.sohn || k.mann) && (!z.enkel || k.enkel.length) && !k.fort && (!z.kc || z.kc(k, s)) && frei(z.p && !z.gross ? gz + k.id : gz)); if (!l.length) return null; kind = aus(l).id; } else if (!frei(gz)) return null;
    if (z.c && !z.c(s)) return null;
    return { id: z.id, kind };
  }
  function planen(S) {
    const s = sicht(S), a = s.alter, enge = z => Math.min(z.j ? z.j[1] - z.j[0] : 99, z.a[1] - z.a[0]) - (S.frisch.length && /tod\d?$/.test(z.id) ? 200 : 0);
    geschichtBeginnen(S, s);
    // Von Varianten bleibt nur die, die in der Familie am längsten nich dran war
    const WE = root.WECHSEL, runde = id => WE ? WE.vorher(S, id) : 0, zuletzt = id => Math.max((S.gesehen[id + '*'] || 0), (S.alt && S.alt[id + '*']) || 0), gruppen = {};
    const moegl = root.SZENEN.map(z => [z, passt(S, z, s), rnd()]).filter(x => x[1]).filter(x => { const g = x[0].gr; if (!g) return true; const b = gruppen[g]; if (b) { const A = zuletzt(b[0].id), B = zuletzt(x[0].id), va = runde(b[0].id), vb = runde(x[0].id); if (A < B || (A === B && (va > vb || (va === vb && b[2] < x[2])))) return false; } gruppen[g] = x; return true; }).filter(x => !x[0].gr || gruppen[x[0].gr] === x);
    S.reihe = moegl.filter(x => x[0].p).sort((x, y) => enge(x[0]) - enge(y[0])).filter((x, i, l) => !x[0].bogen || l.findIndex(y => y[0].bogen) === i).slice(0, 3).map(x => x[1]);
    // Alltagsszenen: erst Neues, wat die Familie noch nie hatte. Wat Eltern erlebt haben, kommt frühestens nach 110 Jahren wieder.
    const alt = S.alt || {}, neu = moegl.filter(x => !x[0].p && S.gesehen[x[0].id] === undefined && !(alt[x[0].id] !== undefined && S.jahr - alt[x[0].id] < 110)), gewicht = z => (z.g || 1) * (z.j ? 3 : 1) * (alt[z.id] === undefined ? 1 : .15) * (WE ? WE.faktor(S, z.id) : 1);
    let n = a < 6 ? (S.reihe.length ? 0 : 1) : S.reihe.length ? (rnd() < (a < 19 ? .6 : .4) ? 1 : 0) : rnd() < (a < 19 ? .7 : .4) ? 2 : 1;
    while (n-- > 0 && neu.length) { const B = root.BAU && rnd() < (a < 20 ? .42 : .52) && !S.reihe.some(q => q.id === 'bau') ? root.BAU.bauen(S) : null; if (B) { S.reihe.push({ id: 'bau', kind: null, z: B }); continue; } const g = neu.map(x => gewicht(x[0])); let r = rnd() * g.reduce((p, q) => p + q, 0), i = 0; while ((r -= g[i]) > 0 && i < g.length - 1) i++; S.reihe.push(neu.splice(i, 1)[0][1]); }
    if (!S.reihe.length && rnd() < .12) { const w = moegl.filter(x => !x[0].p && S.gesehen[x[0].id] !== undefined && S.jahr - S.gesehen[x[0].id] > 14).sort((x, y) => S.gesehen[x[0].id] - S.gesehen[y[0].id])[0]; if (w) S.reihe.push(w[1]); }
  }
  const s0 = S => alter(S);
  const TEMP = { arzt: 'Doktor Brinkmann', lehrer2: 'Der Lehrer' };
  // Nächste Szene fertig machen: Figuren bereitstellen, Antworten filtern
  function szene(S) {
    while (S.reihe.length) {
      const q = S.reihe[0], z = q.z || root.SZENEN.find(x => x.id === q.id); S.fokus = q.kind;
      const fehlt = ((z.firma || z.o === 'betrieb') && !S.firma) || z.w.some(w => !['neu', 'kind', 'lehrer2', 'arzt', 'chef'].includes(w) && !lebt(S, al(S, w))) || (z.c && z.nochmal && q.r === undefined && !z.c(sicht(S))) || !!z.kn !== !!S.knast || (q.kind && !lebt(S, q.kind)) || (z.w.includes('neu') && lebt(S, 'partner')) || ((z.gr || z.id) === 'jobsuche' && S.job) || (/arbeit/.test(z.o) && z.w.includes('chef') && !S.job) || (z.antw instanceof Function === false && z.w.includes('partner') && !lebt(S, 'partner'));
      if (fehlt) { S.reihe.shift(); continue; }
      if (z.w.includes('neu') && !S.figs.neu) { figur(S, 'neu', !S.ich.mann, S.ich.geb + zwischen(-3, 4), 50); if (S.jahr - S.figs.neu.geb < 18) S.figs.neu.geb = S.jahr - 18; }
      if (z.w.includes('chef') && !lebt(S, 'chef')) figur(S, 'chef', true, S.jahr - zwischen(40, 55), 45, { name: 'Chef' });
      if (z.gast) { const g = z.gast === 'doppel' ? { name: S.ich.name, mann: S.ich.mann, alter: s0(S), haar: S.ich.haar } : z.gast === 'konk' ? { name: 'Die Konkurrenz', mann: true, alter: 41, hut: '#b98a2a' } : z.gast; S.figs.gast = { id: 'gast', name: g.name, mann: g.mann, geb: S.jahr - g.alter, hut: g.hut, bez: 50, lebt: true, erinn: [], haar: g.haar === undefined ? 1 : g.haar, temp: 1 }; }
      for (const t of ['arzt', 'lehrer2']) if (z.w.includes(t)) S.figs[t] = { id: t, name: TEMP[t], mann: true, geb: S.jahr - 50, bez: 50, lebt: true, erinn: [], haar: 4, temp: 1 };
      if (!q.antw) { const l = typeof z.antw === 'function' ? z.antw(sicht(S)) : z.antw; q.antw = typeof z.antw === 'function' ? l : null; }
      const s = sicht(S), alle = q.antw || z.antw, antw = alle.map((o, i) => { const c = o[o.length - 1]; return typeof c === 'function' && !c(s) ? null : { i, t: fuelle(S, o[0].split('¦')[0]), hin: fuelle(S, o[0].split('¦')[1] || ''), chance: chance(S, o) }; }).filter(Boolean); if (q.r === undefined) q.r = rnd(); const ord = x => (q.r * 7919 * (x.i + 3)) % 1; antw.sort((x, y) => ord(x) - ord(y)); // Antworten stehen jedes Ma woanders
      if (!antw.length) { S.reihe.shift(); continue; }
      const B = z.bogen && root.BOGEN[z.bogen];
      return { id: z.id, blitz: z.id === 'bau' ? 0 : z.blitz, ku: z.ku && S.figs.freund ? S.figs.freund.name : 0, gross: z.gross, folge: z.folge, fall: z.fall, ort: ortVon(S, z.o), ernst: !!z.e, deko: z.deko, bogen: B ? { em: B.em, n: B.n, traum: B.traum, kap: z.kap + 1 } : null, wer: z.w.concat(z.gast ? ['gast'] : []).map(w => w === 'kind' ? q.kind : al(S, w)).filter(w => S.figs[w]), text: fuelle(S, typeof z.t === 'function' ? z.t(s, S.figs[q.kind]) : z.t), antw };
    }
    return null;
  }
  const ORT = { zeche: 'untertage', stahl: 'werk', opel: 'werk', handwerk: 'werk', energie: 'zukunft', laden: 'laden', naeh: 'laden', haushalt: 'villa', pflege: 'arzt', arzt: 'arzt', amt: 'amt', polizei: 'amt', politik: 'amt', it: 'amt', lehrer: 'schule', selbst: 'betrieb' };
  const ortVon = (S, o) => o === 'arbeit' ? (S.job ? ORT[S.job] : 'strasse') : o;
  const wertVon = o => typeof o[1] === 'string' ? o[1].split(':').pop() : null, miniVon = o => mitChance(o) && typeof o[1] === 'string' && o[1].includes(':') ? o[1].split(':')[0] : null;
  const mitChance = o => typeof o[1] === 'number' || (typeof o[4] === 'string');
  function chance(S, o) { if (!mitChance(o)) return null; const K = S.karten || {}, g = (K.glueck ? .1 : 0) - (K.pech ? .08 : 0) - (K.fluch ? .12 : 0) + (root.FOLGEN ? root.FOLGEN.chancePlus(S, wertVon(o)) : 0), c = klemm((typeof o[1] === 'number' ? o[1] : .22 + S.ich[wertVon(o)] / 118) + g, .08, .95); return { p: c, wert: wertVon(o), mini: miniVon(o) }; }
  function antworten(S, i, erspielt) {
    const q = S.reihe.shift(), z = q.z || root.SZENEN.find(x => x.id === q.id), o = (q.antw || z.antw)[i]; S.fokus = q.kind;
    const kv = root.KUMPEL && lebt(S, 'freund') ? [root.KUMPEL.ku(S).konto, S.figs.freund.erinn.length] : null; let folge = o[1], wirkung = o[2], gut = null; if (mitChance(o)) { gut = typeof erspielt === 'boolean' ? erspielt : rnd() < chance(S, o).p; folge = gut ? o[2] : o[4]; wirkung = gut ? o[3] : o[5]; }
    let text = fuelle(S, folge); const kurz = fuelle(S, o[0].split('¦')[0]).replace(/^[^\wÄÖÜ„]+/, ''); if (!z.bogen && !z.blitz) S.gesehen[(z.gr || z.id) + (z.k && z.p && !z.gross ? q.kind : '')] = S.jahr; S.gesehen[z.id + '*'] = S.jahr; if (root.WECHSEL && !z.bogen) { root.WECHSEL.merken(S, z.id); if (z.gr) root.WECHSEL.merken(S, 'gr:' + z.gr); root.WECHSEL.nachSzene(S, z); }
    if (z.p && !['jobsuche', 'befoerdert'].includes(z.gr || z.id)) S.chron.push({ j: S.jahr, t: `${kurz}${/[.!?“]$/.test(kurz) ? '' : '.'} ${text.split(/(?<=[.!?])\s/)[0]}` });
    delete S.zug; const zeig = wirke(S, wirkung); if (kv) root.KUMPEL.nachSzene(S, z, kurz, kv[0], kv[1]); if (root.SYS) root.SYS.nachSzene(S, z); if (root.FOLGEN) root.FOLGEN.nachSzene(S, z, fuelle(S, o[0]), gut); if (root.NAHE) { const sagt = root.NAHE.nachAntwort(S, z, fuelle(S, o[0].split('¦')[0]), text, wirkung, gut); if (sagt) text += '\n\n' + sagt; } if (z.bogen) bogenWeiter(S, z, S.zug); delete S.zug; delete S.figs.gast; delete S.figs.arzt; delete S.figs.lehrer2; delete S.figs.neu;
    if (S.ich.gesund <= 0) stirbtJetzt(S, true); else if (!S.reihe.length) S.phase = alter(S) >= 6 ? 'zeit' : 'jahr';
    return { text, zeig, gut };
  }
  function fuelle(S, t) {
    const k = S.figs[S.fokus], p = S.figs.neu || S.figs.partner || { mann: !S.ich.mann }, w = (m, f) => f;
    return t.replace(/\{(\w+)\}/g, (_, id) => id === 'kind' ? (k ? k.name : '') : id === 'tot' ? (S.frisch.filter(x => ['vater', 'mutter', 'partner'].includes(x.id)).pop() || { name: 'Jemand' }).name : id === 'firma' ? (S.firma ? S.firma.name : 'der Betrieb') : id === 'gruender' ? (S.firma ? S.firma.gruender : '') : id === 'ahn' ? (S.ahnen.length ? S.ahnen[S.ahnen.length - 1].name : S.ich.name) : id === 'vater' ? 'Vatter' : id === 'mutter' ? 'Mutter' : S.figs[al(S, id)] ? S.figs[al(S, id)].name : root.SYS ? root.SYS.wort(S, id, k) : '')
      .replace(/\[([^\]|]*)\|([^\]]*)\]/g, (_, m, f) => S.ich.mann ? m : f).replace(/<([^>|]*)\|([^>]*)>/g, (_, m, f) => k && k.mann ? m : f).replace(/«([^»|]*)\|([^»]*)»/g, (_, m, f) => p.mann ? m : f);
  }

  // ---- Zeit, Leute, Kaufen ----
  const zeitListe = S => { const s = sicht(S); return Object.keys(ZEIT).filter(k => S.knast ? ['lernen', 'sport', 'ruhe'].includes(k) : ZEIT[k][4](s)).map(k => { const z = zeitArt(S, k); return { k, em: z[0], n: z[1] }; }); };
  function zeitNutzen(S, liste) { const aus2 = liste.map(k => { const z = zeitArt(S, k); return { em: z[0], text: fuelle(S, aus(z[3])), zeig: wirke(S, z[2]) }; }); S.phase = 'jahr'; return aus2; }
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
    const eigen = k => S.fam[k] !== undefined && S.fam[k] >= (S.start || 0), a = alter(S), F = S.f, m = S.ich.mann, k = kinder(S), T = [[eigen('ruth_gerettet') || eigen('ruth_geholfen'), 'Der Mensch, der die Tür aufgemacht hat'], ...(root.FOLGEN ? root.FOLGEN.nachruf(S) : []), ...(root.SYS ? root.SYS.nachruf(S) : []), [eigen('held'), m ? 'Der Held vom Schacht' : 'Die Heldin vom Schacht'], [S.job && S.stufe >= JOBS[S.job].st.length - 1 && JOBS[S.job].st.length > 3, 'Von ganz unten nach ganz oben'], [eigen('standhaft'), 'Hat sich nich verbogen'], [eigen('hektor') && S.ruf < 40, 'Hat dat Pferd ins Gras gebracht'], [F.museum, 'Am Förderturm festgekettet'], [S.traum && S.traum.wahr, S.traum && root.BOGEN[S.traum.id].titel], [S.firma && S.firma.stufe >= 3, 'Hat ein Lebenswerk hinterlassen'], [F.vfl !== undefined && (S.vflz || 0) > 7 && (S.vflz + S.ich.geb) % 2 === 0, 'Blau-weiß bis zum Schluss'], [F.politik && S.ruf > 45, 'Die Stimme vom Viertel'], [F.spitzel, 'Der Zettel aufem Tresen'], [k.length >= 4, 'Die halbe Straße war verwandt'], [S.haus >= 4, 'Vonner Zechenwohnung inne Villa'], [S.firma && S.firma.art === 'bude', m ? 'Der König vonner Bude' : 'Die Königin vonner Bude'], [S.ruf > 50, 'Dat ganze Viertel zog den Hut'], [S.ruf < -30, 'Man sprach nich gern drüber'], [S.ich.gluck > 72, 'Et war schön, sagen alle'], [F.tauben || S.dinge.includes('taubenschlag'), 'Die Tauben fliegen noch'], [a > 85, 'Zäh wie Grubenholz'], [a < 45, 'Viel zu früh'], [1, m ? 'Ein ehrlicher Malocher' : 'Eine ehrliche Haut']];
    const gaeste = Object.values(S.figs).filter(f => f.lebt && !f.fort && !f.temp && !['chef', 'neu', 'lehrer'].includes(f.id) && f.rolle !== 'ex' && (f.bez > 48 || f.id === 'rivale' && f.erinn.length)).sort((x, y) => y.erinn.length * 20 + y.bez - x.erinn.length * 20 - x.bez).slice(0, 5).map(f => ({ id: f.id, name: nenn(S, f.id), satz: f.erinn.length ? ERINN[f.erinn[f.erinn.length - 1].k] : aus(['„Mach et gut.“', '„Und wer erzählt getz die Witze?“', '„Et war immer Kaffee da.“', '„So [einer|eine] kommt nich wieder.“'].map(t => fuelle(S, t))) }));
    return { titel: T.find(x => x[0])[1], alter: a, grund: S.grund, gaeste };
  }
  function erben(S) {
    const l = kinder(S).filter(k => k.lebt && !k.fort).map(k => ({ id: k.id, name: k.name, mann: k.mann, alter: S.jahr - k.geb, art: art(k), beruf: k.job ? JOBS[k.job].st[k.stufe][k.mann ? 0 : 1] : S.jahr - k.geb < 6 ? 'Noch ganz klein' : 'Geht zur Schule' }));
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
    geschw.slice(0, 3).forEach((g, i) => { N.figs['g' + (i + 1)] = { ...g, id: 'g' + (i + 1), rolle: undefined, bez: 60, erinn: [], fort: undefined }; }); umfeld(N);
    if (k.z && k.z.schule) N.f.gymnasium = k.geb + 10; if (k.job === 'arzt') N.f.studiert = k.geb + 24;
    if (k.job) { N.job = k.job; N.stufe = k.stufe; if (k.job === 'zeche' && k.stufe >= 4) N.f.bergschule = N.jahr; }
    if ((k.enkel || []).length) { figur(N, 'partner', !k.mann, k.geb + zwischen(-3, 3), 65); N.f.verheiratet = Math.min(...k.enkel.map(x => x.geb)) - 1; k.enkel.forEach((x, i) => { N.figs['k' + (i + 1)] = { id: 'k' + (i + 1), name: x.name, mann: x.mann, geb: x.geb, bez: 68, lebt: true, erinn: [], haar: zwischen(0, 4), rolle: 'kind', z: {}, enkel: [], ...werte(k, zufallsWerte()) }; }); }
    if (al < 18 && !(k.enkel || []).length) { N.job = null; } N.eltern = lebend ? { job: S.job ? titel(S) : '' } : null;
    N.karten = {}; N.bogen = {}; for (const b in S.bogen || {}) if (root.BOGEN[b].erb) N.bogen[b] = { ...S.bogen[b], ab: Math.max(S.bogen[b].ab, N.jahr + 1) };
    if (S.firma) { N.firma = { ...S.firma, team: [], gen: S.firma.gen + 1, geerbt: 1, summe: 0 }; }
    if (root.WECHSEL) root.WECHSEL.erbe(S, N, k); if (root.KUMPEL) root.KUMPEL.erbe(S, N, k); if (root.AUFTRAG) root.AUFTRAG.erbe(S, N, lebend); if (root.SYS) root.SYS.erbe(S, N, id, lebend, geschw); if (root.ZW) root.ZW.erbe(S, N); if (root.NAHE) root.NAHE.erbe(S, N); if (root.FOLGEN) root.FOLGEN.erbe(S, N);
    N.chron.push({ j: N.jahr, t: `${I.name} führt die Familie ${I.nach} weiter, mit ${al} Jahren.`, gold: 1 }); jahrBeginnen(N, true); return N;
  }
  root.REGELN = { zufall: Math.random, intern: { klemm, zwischen, aus, figur, wirke, sterben, sicht, merkeJob, setzeJob, firmaWeg, werte, zufallsWerte, konjunktur }, chanceVon: chance, FIRMEN, PLAENE, firmaSorten, firmaPreis, firmaGruenden, firmaVoll, firmaGewinn, ausbauPreis, ausbauRuf, firmaAusbauen, firmaWert, firmaVerkaufen, teamKandidaten, teamWechsel, neuesSpiel, jahrBeginnen, szene, antworten, zeitListe, zeitNutzen, mitPerson, hausPreis, hausKaufen, dingListe, dingKaufen, befoerderungFragen, kannAufsteigen, wechseln, wechselListe, nachruf, erben, weiterAls, alter, kinder, lebt, nenn, titel, lohn, fak, waehrung, name, fuelle, NACH, JOBS, HAEUSER, DINGE, ERINN };
  if (typeof module !== 'undefined') module.exports = root.REGELN;
})(typeof window !== 'undefined' ? window : globalThis);

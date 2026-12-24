// Autos, Strecken, Karriere. Werte: 60–99
export const WERTE = [['tempo', 'Tempo', 'lange Geraden'], ['beschl', 'Beschleunigung', 'Start, Kurvenausgang und Berge'], ['handling', 'Handling', 'Kurven, enge Ecken und Bremsen']];
export const KEYS = WERTE.map(w => w[0]);
export const STUFEN = [{ n: 'Serie', f: '#9aa7b4' }, { n: 'Sport', f: '#3fa7ff' }, { n: 'Selten', f: '#c77dff' }, { n: 'Legende', f: '#ffb13d' }];
export const ANTRIEB = { Front: 'Frontantrieb: ruhig bei Regen, kommt aber etwas schlechter vom Fleck.', Heck: 'Heckantrieb: stark bei trockener Straße, rutscht bei Regen und auf Schotter.', Allrad: 'Allradantrieb: beste Traktion bei Regen, auf Schotter und am Berg, dafür etwas weniger Tempo.' };
export const REIFEN = { 'Straße': 'Straßenreifen: überall solide.', 'Semi-Slick': 'Semi-Slicks: mehr Grip im Trockenen, schwach bei Regen und Schotter.', 'Gelände': 'Geländereifen: stark auf Schotter, etwas weniger Grip auf Asphalt.' };
// Tempo und Beschleunigung kommen per Formel aus Werksangaben (km/h und 0–100 in s), Handling ist geschätzt nach Bauart und Gewicht
const ausTempo = v => Math.round(60 + 39 * (v - 137) / 213), ausSprint = s => Math.round(60 + 39 * Math.log(19 / s) / Math.log(19 / 2.8));
const A = (id, marke, name, bj, stufe, antrieb, reifen, [ps, sprint, vmax], handling, sp) => ({ id, marke, name, bj, stufe, antrieb, reifen, ps, sprint, vmax, w: { tempo: ausTempo(vmax), beschl: ausSprint(sprint), handling }, sp });
const E = (id, marke, name, bj, stufe, antrieb, reifen, w, sp) => ({ id, marke, name, bj, stufe, antrieb, reifen, w: Object.fromEntries(KEYS.map((k, i) => [k, w[i]])), sp }); // Eigenbau ohne Werksdaten
// Spezial: [Name, Text, Wert, Bonus, Bedingung]
export const AUTOS = [
  A('kolibri', 'Turin', 'Kleiner Espresso', 2015, 0, 'Front', 'Straße', [69, 12.9, 160], 78),
  A('kombi', 'Böhmen', 'Papas Raumwunder', 2013, 0, 'Front', 'Straße', [150, 8.6, 216], 70),
  A('elk', 'Toljatti', 'Wolga-Dickkopf', 2010, 0, 'Allrad', 'Gelände', [83, 19, 137], 62),
  A('strada', 'München', 'Bayerischer Traum', 1992, 0, 'Heck', 'Straße', [192, 8, 233], 72),
  A('kasten', 'Hannover', 'Eilige Baustelle', 2020, 0, 'Front', 'Straße', [150, 11.1, 183], 60),
  A('mistral', 'Wolfsburg', 'Gesellschaftswagen', 2018, 0, 'Front', 'Straße', [95, 10.8, 187], 77),
  A('limo', 'Stuttgart', 'Das ewige Taxi', 2009, 0, 'Heck', 'Straße', [170, 8.8, 227], 69),
  A('pritsche', 'Japan', 'Der Unkaputtbare', 2020, 0, 'Allrad', 'Gelände', [204, 10.7, 175], 61),
  A('kolibri_rs', 'Turin', 'Giftzwerg 180', 2016, 1, 'Front', 'Semi-Slick', [180, 6.7, 225], 84, ['Eckenbeißer', '+5 Handling in engen Ecken', 'handling', 5, 'ecke']),
  A('vento', 'Hiroshima', 'Kleiner Samurai', 2018, 1, 'Heck', 'Straße', [184, 6.5, 219], 88, ['Kurvengefühl', '+4 Handling bei trockener Straße', 'handling', 4, 'trocken']),
  A('dakota', 'Detroit', 'Wildes Pony V8', 2018, 1, 'Heck', 'Straße', [450, 4.8, 250], 75, ['Vollgas-Start', '+8 Beschleunigung in Runde 1', 'beschl', 8, 'erste']),
  A('rallye', 'Japan', 'Rallye-Zwerg', 2020, 1, 'Allrad', 'Gelände', [261, 5.5, 230], 86, ['Schotterkönig', '+5 Handling auf Schotter', 'handling', 5, 'schotter']),
  A('autobahn', 'München', 'Eiliger Vorstand', 2011, 1, 'Heck', 'Straße', [560, 4.4, 250], 80, ['Ohne Sperre', '+8 Tempo ab der Hälfte', 'tempo', 8, 'spaet']),
  A('titan', 'Graz', 'Schrankwand V8', 2018, 1, 'Allrad', 'Gelände', [585, 4.5, 220], 67, ['Unaufhaltsam', '+8 Tempo auf Schotter', 'tempo', 8, 'schotter']),
  A('volta', 'Ingolstadt', 'Elektro-GT', 2021, 2, 'Allrad', 'Straße', [598, 3.3, 250], 85, ['Sofortschub', '+3 Beschleunigung bergauf', 'beschl', 3, 'berg']),
  A('corsa', 'Maranello', 'Italienisches Pferd', 2015, 2, 'Heck', 'Semi-Slick', [670, 3, 330], 93, ['Rennblut', '+4 Handling in der letzten Runde', 'handling', 4, 'letzte']),
  A('touge', 'Yokohama', 'Tokio-Express', 2016, 2, 'Allrad', 'Semi-Slick', [570, 2.8, 315], 91, ['Spätbremser', '+5 Handling in der letzten Runde', 'handling', 5, 'letzte']),
  A('lumiere', 'England', 'Geheimagent', 2016, 2, 'Heck', 'Straße', [608, 3.9, 322], 85, ['Reisewagen', '+5 Handling ab der Hälfte', 'handling', 5, 'spaet']),
  A('furia', "Sant’Agata", 'Der wilde Stier', 2018, 3, 'Allrad', 'Semi-Slick', [770, 2.8, 350], 96, ['Abtrieb', '+3 Handling bei trockener Straße', 'handling', 3, 'trocken']),
  E('wolfram71', 'Theos Werkstatt', 'Der 71er', 1971, 3, 'Heck', 'Straße', [94, 95, 97], ['Onkels Handschrift', '+2 Handling, wenn es regnet', 'handling', 2, 'regen'])];
export const AUTO = Object.fromEntries(AUTOS.map(a => [a.id, a]));

// Strecken: Eckpunkte [x, y, Radius] auf 1000×1000, m = Meter pro Einheit, st = [von, bis, Steigung], sch = Schotterabschnitte, typ = Hinweis fürs Deck
export const STRECKEN = [
  { id: 'gewerbe', n: 'Gewerbepark Süd', o: 'Industriegebiet', m: .75, r: 3, typ: 'eng', start: .06, st: [], sch: [], p: [[170, 180, 40], [560, 180, 34], [560, 430, 30], [840, 430, 40], [840, 810, 44], [430, 810, 34], [430, 600, 30], [170, 600, 40]] },
  { id: 'zubringer', n: 'Zubringer 7', o: 'Schnellstraße', m: 2.1, r: 3, typ: 'schnell', start: .1, st: [], sch: [], p: [[100, 330, 95], [900, 240, 100], [900, 650, 150], [100, 730, 150]] },
  { id: 'waldring', n: 'Waldring', o: 'Mischwald', m: 1.35, r: 3, typ: 'kurve', start: .02, st: [[.1, .3, .03], [.6, .8, -.03]], sch: [], p: [[120, 250, 105], [410, 120, 125], [630, 330, 125], [880, 190, 105], [880, 610, 130], [640, 560, 90], [520, 870, 120], [140, 800, 150]] },
  { id: 'altstadt', n: 'Altstadtkurs', o: 'Kleinstadt', m: .62, r: 2, typ: 'eng', start: .03, st: [], sch: [], p: [[140, 140, 34], [390, 140, 24], [390, 260, 24], [570, 260, 24], [570, 140, 24], [860, 140, 34], [860, 420, 26], [690, 420, 22], [690, 560, 22], [860, 560, 26], [860, 860, 34], [530, 860, 26], [530, 700, 22], [340, 700, 22], [340, 860, 26], [140, 860, 34], [140, 570, 24], [270, 570, 20], [270, 410, 20], [140, 410, 24]] },
  { id: 'steinbruch', n: 'Steinbruch Hollfeld', o: 'Schotterpiste', m: 1.0, r: 3, typ: 'stein', start: .03, st: [[.05, .3, .07], [.45, .7, -.07]], sch: [[0, 1]], p: [[190, 150, 70], [510, 230, 60], [810, 130, 75], [860, 410, 75], [620, 490, 42], [830, 700, 60], [610, 880, 65], [440, 660, 50], [180, 840, 75], [120, 500, 60], [340, 400, 42]] },
  { id: 'talsperre', n: 'Talsperre', o: 'Seeufer', m: 1.3, r: 3, typ: 'kurve', start: .02, st: [[.1, .35, .05], [.5, .75, -.05]], sch: [], p: [[120, 310, 70], [290, 120, 75], [480, 230, 65], [650, 110, 75], [880, 220, 90], [790, 420, 55], [900, 610, 70], [770, 870, 90], [570, 760, 60], [370, 890, 75], [120, 770, 90], [230, 540, 60]] },
  { id: 'flugplatz', n: 'Alter Flugplatz', o: 'Landebahn', m: 2.3, r: 2, typ: 'schnell', start: .08, st: [], sch: [], p: [[100, 160, 28], [900, 160, 26], [900, 290, 26], [240, 330, 26], [240, 460, 26], [900, 500, 28], [900, 850, 30], [100, 850, 30]] },
  { id: 'weinberg', n: 'Weinberg-Serpentinen', o: 'Steilhang', m: .95, r: 2, typ: 'berg', start: .03, st: [[.02, .5, .15], [.52, .98, -.15]], sch: [], p: [[100, 890, 45], [120, 130, 60], [260, 150, 60], [270, 700, 62], [420, 720, 62], [400, 140, 65], [560, 150, 65], [570, 720, 62], [720, 700, 62], [700, 130, 70], [890, 140, 60], [880, 890, 55]] }];
export const STRECKE = Object.fromEntries(STRECKEN.map(s => [s.id, s]));
export const WETTER = { trocken: { n: 'Trocken', i: 'sonne', nass: 0 }, niesel: { n: 'Nieselregen', i: 'niesel', nass: .5 }, regen: { n: 'Starkregen', i: 'regen', nass: 1 } };

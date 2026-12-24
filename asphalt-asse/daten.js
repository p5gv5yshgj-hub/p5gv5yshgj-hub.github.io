// Autos, Strecken, Karriere. Werte: 60–99
export const WERTE = [['tempo', 'Tempo', 'lange Geraden'], ['beschl', 'Beschleunigung', 'Start, Kurvenausgang und Berge'], ['handling', 'Handling', 'Kurven, enge Ecken und Bremsen']];
export const KEYS = WERTE.map(w => w[0]);
export const STUFEN = [{ n: 'Serie', f: '#9aa7b4' }, { n: 'Sport', f: '#3fa7ff' }, { n: 'Selten', f: '#c77dff' }, { n: 'Legende', f: '#ffb13d' }];
export const ANTRIEB = { Front: 'Frontantrieb: ruhig bei Regen, kommt aber etwas schlechter vom Fleck.', Heck: 'Heckantrieb: stark bei trockener Straße, rutscht bei Regen und auf Schotter.', Allrad: 'Allradantrieb: beste Traktion bei Regen, auf Schotter und am Berg, dafür etwas weniger Tempo.' };
export const REIFEN = { 'Straße': 'Straßenreifen: überall solide.', 'Semi-Slick': 'Semi-Slicks: mehr Grip im Trockenen, schwach bei Regen und Schotter.', 'Gelände': 'Geländereifen: stark auf Schotter, etwas weniger Grip auf Asphalt.' };
const A = (id, marke, name, bj, stufe, antrieb, reifen, w, sp) => ({ id, marke, name, bj, stufe, antrieb, reifen, w: Object.fromEntries(KEYS.map((k, i) => [k, w[i]])), sp });
// Spezial: [Name, Text, Wert, Bonus, Bedingung]
export const AUTOS = [
  A('kolibri', 'Brandt', 'Kolibri', 2009, 0, 'Front', 'Straße', [61, 66, 78]),
  A('kombi', 'Halden', 'Familia 2.0', 2006, 0, 'Front', 'Straße', [71, 66, 69]),
  A('elk', 'Nordvik', 'Elk', 1998, 0, 'Allrad', 'Gelände', [63, 66, 66]),
  A('strada', 'Korvex', 'Strada', 1994, 0, 'Heck', 'Straße', [79, 72, 64]),
  A('kasten', 'Brandt', 'Lastesel', 2012, 0, 'Front', 'Straße', [74, 74, 61]),
  A('mistral', 'Ardenne', 'Mistral', 2015, 0, 'Front', 'Straße', [67, 70, 75]),
  A('limo', 'Wolfram', 'Kanzler', 2011, 0, 'Heck', 'Straße', [76, 70, 69]),
  A('pritsche', 'Halden', 'Pritsche', 2003, 0, 'Allrad', 'Gelände', [66, 80, 62]),
  A('kolibri_rs', 'Brandt', 'Kolibri RS', 2019, 1, 'Front', 'Semi-Slick', [72, 78, 87], ['Eckenbeißer', '+5 Handling in engen Ecken', 'handling', 5, 'ecke']),
  A('vento', 'Korvex', 'Vento', 2004, 1, 'Heck', 'Straße', [77, 79, 84], ['Kurvengefühl', '+4 Handling bei trockener Straße', 'handling', 4, 'trocken']),
  A('dakota', 'Dakota', 'Brute V8', 1970, 1, 'Heck', 'Straße', [91, 86, 66], ['Vollgas-Start', '+8 Beschleunigung in Runde 1', 'beschl', 8, 'erste']),
  A('rallye', 'Nordvik', 'Fjord Rallye', 2017, 1, 'Allrad', 'Gelände', [74, 81, 80], ['Schotterkönig', '+5 Handling auf Schotter', 'handling', 5, 'schotter']),
  A('autobahn', 'Wolfram', 'Autobahn GT', 2020, 1, 'Heck', 'Straße', [88, 79, 76], ['Langstrecke', '+5 Tempo ab der Hälfte', 'tempo', 5, 'spaet']),
  A('volta', 'Volta', 'E1', 2025, 1, 'Allrad', 'Straße', [74, 92, 75], ['Sofortschub', '+6 Beschleunigung bergauf', 'beschl', 6, 'berg']),
  A('corsa', 'Tessaro', 'Corsa Rossa', 2018, 2, 'Heck', 'Semi-Slick', [91, 90, 89], ['Rennblut', '+6 Beschleunigung in der letzten Runde', 'beschl', 6, 'letzte']),
  A('touge', 'Kaido', 'Touge R', 2002, 2, 'Allrad', 'Semi-Slick', [82, 87, 93], ['Spätbremser', '+5 Handling in der letzten Runde', 'handling', 5, 'letzte']),
  A('titan', 'Halden', 'Titan', 2021, 2, 'Allrad', 'Gelände', [82, 90, 80], ['Unaufhaltsam', '+8 Tempo auf Schotter', 'tempo', 8, 'schotter']),
  A('lumiere', 'Ardenne', 'Lumière GT', 2022, 2, 'Heck', 'Straße', [96, 84, 84], ['Reisewagen', '+5 Handling ab der Hälfte', 'handling', 5, 'spaet']),
  A('furia', 'Tessaro', 'Furia X', 2026, 3, 'Allrad', 'Semi-Slick', [99, 97, 92], ['Abtrieb', '+4 Handling bei trockener Straße', 'handling', 4, 'trocken']),
  A('wolfram71', 'Wolfram', '71 „Theo“', 1971, 3, 'Heck', 'Straße', [94, 95, 97], ['Onkels Handschrift', '+2 auf Handling, wenn es regnet', 'handling', 2, 'regen'])];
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

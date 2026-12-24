export const START = ['kolibri', 'kombi', 'strada', 'pritsche', 'kasten'];
export const KAPITEL = [
  { n: 'Deutschland', t: 'Die Werkstatt', x: 50, y: 34 }, { n: 'England', t: 'Regen und Rivalen', x: 45, y: 30 }, { n: 'Alpen', t: 'Haarnadeln', x: 51, y: 38 },
  { n: 'Finnland und Marokko', t: 'Schnee und Sand', x: 55, y: 22 }, { n: 'Japan und USA', t: 'Nacht und Highway', x: 86, y: 40 }, { n: 'Monaco', t: 'Das Finale', x: 50, y: 41 }];
export const INTRO = [
  ['', 'Dein Onkel Theo hat dir seine Werkstatt vererbt. Auf dem Konto liegen 600 €, auf dem Hof stehen fünf gebrauchte Autos.'],
  ['Ilse', 'Ich hab dreißig Jahre für Theo geschraubt. Die Bank will den Laden bis zum Sommer. Außer, du fährst wieder Rennen.'],
  ['Ilse', 'Hier, der hing noch an seinem Haken. Der Schlüssel zum 71er. Den Wagen hat Theo selbst gebaut.'],
  ['Du', 'Und wo steht der?'],
  ['Ilse', 'Weg. Bei einem Rennen verloren, das er nie hätte verlieren dürfen. Mehr weiß ich nicht. Aber einer von denen, die dabei waren, fährt noch hier in der Gegend.']];
const c = (id, n, geg, deck, lv, skill, rennen, geld, pack, vor, nach) => ({ id, n, geg, deck, lv, skill, rennen, geld, pack, vor, nach });
export const CUPS = [
  c('hof', 'Hinterhof-Cup', 'Lieferfahrer Ole', ['kasten', 'elk', 'kolibri', 'strada', 'mistral'], 1, .25, [['gewerbe', 'trocken'], ['zubringer', 'trocken'], ['steinbruch', 'trocken'], ['altstadt', 'trocken'], ['flugplatz', 'trocken']], 500, '',
    [['Ilse', 'Fünf Rennen, fünf Autos, jedes fährt genau einmal. Lange Geraden brauchen Tempo, Kurven brauchen Handling. Am Berg und aus engen Ecken raus zählt Beschleunigung.'], ['Ilse', 'Der Bayer läuft auf der Geraden. In der Altstadt würd ich ihn nicht mal parken.']],
    [['Ole', 'Verloren gegen eine Pritsche. Das erzähl ich keinem.'], ['Ilse', 'Für den Sieg bekommst du ein Kartenpack. Mehr davon kriegst du nur, wenn du Rennen gewinnst.']]),
  c('regen', 'Pfützenpokal', 'Fahrlehrerin Bärbel', ['kombi', 'mistral', 'limo', 'elk', 'pritsche'], 1, .45, [['waldring', 'regen'], ['gewerbe', 'niesel'], ['talsperre', 'regen'], ['altstadt', 'trocken'], ['weinberg', 'niesel']], 650, '',
    [['Bärbel', 'Schulterblick, Spiegel, Vollgas. In genau der Reihenfolge.'], ['Ilse', 'Es regnet auf vier von fünf Strecken. Allrad und Frontantrieb sind da Gold wert, Heckschleudern lässt du stehen.']],
    [['Bärbel', 'Bestanden. Theo hat übrigens genauso spät gebremst wie du.']]),
  c('mia', 'Zubringer-Nacht', 'Mia Falk', ['mistral', 'strada', 'limo', 'kolibri_rs', 'kombi'], 1, .45, [['zubringer', 'trocken'], ['flugplatz', 'trocken'], ['gewerbe', 'trocken'], ['waldring', 'trocken'], ['talsperre', 'niesel']], 800, '',
    [['Mia', 'Du bist also Theos Neffe. Mein Vater ist damals gegen ihn gefahren.'], ['Mia', 'Er sagt bis heute, an dem Abend war was faul. Zeig mal, ob du wenigstens fahren kannst.']],
    [['Mia', 'Okay, kannst du. Frag mal auf dem Schrottplatz nach dem Rennen. Aber sag nicht, dass du das von mir hast.']]),
  c('berg', 'Winzertrophäe', 'Winzer Alois', ['pritsche', 'elk', 'strada', 'kombi', 'mistral'], 1, .6, [['weinberg', 'trocken'], ['talsperre', 'trocken'], ['weinberg', 'regen'], ['steinbruch', 'niesel'], ['altstadt', 'trocken']], 950, '',
    [['Alois', 'Zweimal den Berg hoch. Wer da keine Kraft hat, darf unten Trauben zählen.']],
    [['Alois', 'Theo hat bei mir immer zwei Kisten Riesling gekauft. Eine für sich, eine für einen Kerl namens Kranz.'], ['Ilse', 'Rolf Kranz. Dem gehört der Schrottplatz.']]),
  c('schotter', 'Staub und Steine', 'Die Zwillinge', ['rallye', 'elk', 'pritsche', 'vento', 'limo'], 1, .6, [['steinbruch', 'trocken'], ['steinbruch', 'regen'], ['waldring', 'niesel'], ['zubringer', 'trocken'], ['gewerbe', 'regen']], 1100, '',
    [['Tim', 'Wir fahren abwechselnd.'], ['Tom', 'Du merkst eh nicht, wer gerade dran ist.']],
    [['Tom', 'Kranz schickt uns. Wir sollten rausfinden, ob du gefährlich bist.'], ['Tim', 'Bist du. Er wartet am Flugplatz auf dich.']]),
  c('quali', 'Flugplatz-Qualifikation', 'Mia Falk', ['kolibri_rs', 'autobahn', 'vento', 'limo', 'mistral'], 1, .7, [['flugplatz', 'trocken'], ['altstadt', 'niesel'], ['talsperre', 'trocken'], ['weinberg', 'trocken'], ['zubringer', 'regen']], 1300, '',
    [['Mia', 'Nur einer von uns darf gegen Kranz antreten. Ich würd ihn gern selbst fragen, was er damals gemacht hat.'], ['Du', 'Dann musst du mich schlagen.']],
    [['Mia', 'Na gut, du fährst. Aber was er sagt, erzählst du mir. Alles.']]),
  { ...c('boss', 'Kranz am Schrottplatz', 'Rolf Kranz', ['dakota', 'autobahn', 'strada', 'rallye', 'pritsche'], 1, .75, [['zubringer', 'trocken'], ['steinbruch', 'trocken'], ['flugplatz', 'niesel'], ['weinberg', 'trocken'], ['waldring', 'trocken']], 2500, '',
    [['Kranz', 'Theos Neffe, mit Theos Werkstatt und Theos dummem Blick.'], ['Kranz', 'Ich fahr nur eins: geradeaus und schneller als du. Gewinnst du, kriegst du meinen V8 und eine Antwort.']],
    [['Kranz', 'Nimm den Schlüssel. Der V8 säuft, aber er springt immer an.'], ['Du', 'Und die Antwort?'], ['Kranz', 'Theos Bremsen. Ich hab die Leitung angeritzt, für zehntausend in bar. Der Auftrag kam aus England, unterschrieben mit einem S.'], ['Kranz', 'Theo hat den Wagen trotzdem ins Ziel gebracht. Als Zweiter. Den 71er haben sie noch in der Nacht verschifft.'], ['Ilse', 'Dann packen wir. Ich hoffe, du magst Regen.']]), boss: 'dakota' }];
// Packs gibt es nur für Siege. Welche Stufe, hängt vom Fortschritt in der Karriere ab. Chancen: Serie, Sport, Selten, Legende
export const PACKS = [
  { n: 'Hinterhof-Pack', zahl: 2, chance: [.96, .04, 0, 0], ab: 0, wo: 'von Beginn an' },
  { n: 'Stadtliga-Pack', zahl: 2, chance: [.76, .24, 0, 0], ab: 3, wo: 'nach dem Sieg gegen Mia' },
  { n: 'Rennsport-Pack', zahl: 2, chance: [.55, .40, .05, 0], ab: 5, wo: 'nach „Staub und Steine“' },
  { n: 'Profi-Pack', zahl: 2, chance: [.40, .44, .155, .005], ab: 7, wo: 'nach dem Boss' }];
export const SIEGE_PRO_PACK = 5;
export const packStufe = cups => { const n = CUPS.filter(c => cups[c.id]).length; let l = 0; PACKS.forEach((p, i) => { if (n >= p.ab) l = i; }); return l; };
// Jeder Cup-Sieg macht den nächsten Anlauf schwerer: bessere Autos, höhere Stufe, klügerer Gegner
const STARK = [['kolibri_rs', 'dakota', 'rallye', 'autobahn', 'vento'], ['autobahn', 'rallye', 'volta', 'lumiere', 'vento'], ['corsa', 'rallye', 'volta', 'lumiere', 'autobahn'], ['touge', 'titan', 'corsa', 'lumiere', 'volta']];
export function gegner(c, siege = 0) {
  if (!siege) return { ...c, stufe: 1 };
  const n = Math.min(4, siege), neu = STARK[n - 1], deck = n === 1 ? [...new Set([...neu.slice(0, 3), ...c.deck])].slice(0, 5) : neu;
  return { ...c, deck, lv: Math.min(5, c.lv + (n > 1 ? 1 : 0)), skill: Math.min(1, .75 + n * .08), geld: Math.round(c.geld * (.4 + .2 * n)), stufe: n + 1 };
}

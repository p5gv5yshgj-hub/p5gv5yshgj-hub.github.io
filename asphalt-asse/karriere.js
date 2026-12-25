import { AUTOS, AUTO, STRECKE, STRECKEN, WETTER } from './daten.js';
import { gesamt, zeit } from './rennen.js';
import { CUPS2 } from './kapitel.js';
import { deckBauen, deckPunkte } from './regeln.js';
export { KAPITEL, REGELN, ARTEN, AUFGABEN } from './kapitel.js';
export const START = ['kolibri', 'kombi', 'twingo', 'pritsche', 'kasten'];
export const INTRO = [
  ['', 'Dein Onkel Theo hat dir seine Werkstatt vererbt. In der Kasse liegen 300 Münzen, auf dem Hof stehen fünf gebrauchte Autos.'],
  ['Ilse', 'Ich hab dreißig Jahre für Theo geschraubt. Die Bank will den Laden bis zum Sommer. Außer, du fährst wieder Rennen.'],
  ['Ilse', 'Hier, der hing noch an seinem Haken. Der Schlüssel zum 71er. Den Wagen hat Theo selbst gebaut.'],
  ['Du', 'Und wo steht der?'],
  ['Ilse', 'Weg. Bei einem Rennen verloren, das er nie hätte verlieren dürfen. Mehr weiß ich nicht. Aber einer von denen, die dabei waren, fährt noch hier in der Gegend.']];
const c = (id, n, geg, deck, lv, skill, rennen, geld, pack, vor, nach) => ({ k: 1, id, n, geg, deck, lv, skill, rennen, geld, pack, vor, nach });
export const CUPS = [
  c('hof', 'Hinterhof-Cup', 'Lieferfahrer Ole', ['kasten', 'elk', 'smart', 'sandero', 'up'], 1, .25, [['gewerbe', 'trocken'], ['zubringer', 'trocken'], ['steinbruch', 'trocken'], ['altstadt', 'trocken'], ['flugplatz', 'trocken']], 500, '',
    [['Ilse', 'Fünf Rennen, fünf Autos, jedes fährt genau einmal. Lange Geraden brauchen Tempo, Kurven brauchen Handling. Am Berg und aus engen Ecken raus zählt Beschleunigung.'], ['Ilse', 'Papas Raumwunder läuft auf der Geraden. In der Altstadt würd ich ihn nicht mal parken.']],
    [['Ole', 'Verloren gegen eine Pritsche. Das erzähl ich keinem.'], ['Ilse', 'Da sind ein paar Münzen in der Kasse. Kauf dir ein Pack oder schau beim Händler vorbei, mit fünf Autos kommst du nicht weit.']]),
  c('regen', 'Pfützenpokal', 'Fahrlehrerin Bärbel', ['corsaf', 'passat', 'panda', 'duster', 'clio'], 1, .4, [['waldring', 'regen'], ['gewerbe', 'niesel'], ['talsperre', 'regen'], ['altstadt', 'trocken'], ['weinberg', 'niesel']], 650, '',
    [['Bärbel', 'Schulterblick, Spiegel, Vollgas. In genau der Reihenfolge.'], ['Ilse', 'Es regnet auf vier von fünf Strecken. Allrad und Frontantrieb sind da Gold wert, Heckschleudern lässt du stehen.']],
    [['Bärbel', 'Bestanden. Theo hat übrigens genauso spät gebremst wie du.']]),
  c('mia', 'Zubringer-Nacht', 'Mia Falk', ['mistral', 'strada', 'manta', 'fiesta', 'corolla'], 1, .3, [['zubringer', 'trocken'], ['flugplatz', 'trocken'], ['gewerbe', 'trocken'], ['waldring', 'trocken'], ['talsperre', 'niesel']], 800, '',
    [['Mia', 'Du bist also Theos Neffe. Mein Vater ist damals gegen ihn gefahren.'], ['Mia', 'Er sagt bis heute, an dem Abend war was faul. Zeig mal, ob du wenigstens fahren kannst.']],
    [['Mia', 'Okay, kannst du. Frag mal auf dem Schrottplatz nach dem Rennen. Aber sag nicht, dass du das von mir hast.']]),
  c('berg', 'Winzertrophäe', 'Winzer Alois', ['jimny', 'tiguan', 'limo', 'manta', 'mini'], 1, .55, [['weinberg', 'trocken'], ['talsperre', 'trocken'], ['weinberg', 'regen'], ['steinbruch', 'niesel'], ['altstadt', 'trocken']], 950, '',
    [['Alois', 'Zweimal den Berg hoch. Wer da keine Kraft hat, darf unten Trauben zählen.']],
    [['Alois', 'Theo hat bei mir immer zwei Kisten Riesling gekauft. Eine für sich, eine für einen Kerl namens Kranz.'], ['Ilse', 'Rolf Kranz. Dem gehört der Schrottplatz.']]),
  c('schotter', 'Staub und Steine', 'Die Zwillinge', ['rallye', 'duster', 'tiguan', 'leon', 'strada'], 1, .6, [['steinbruch', 'trocken'], ['steinbruch', 'regen'], ['waldring', 'niesel'], ['zubringer', 'trocken'], ['gewerbe', 'regen']], 1100, '',
    [['Tim', 'Wir fahren abwechselnd.'], ['Tom', 'Du merkst eh nicht, wer gerade dran ist.']],
    [['Tom', 'Kranz schickt uns. Wir sollten rausfinden, ob du gefährlich bist.'], ['Tim', 'Bist du. Er wartet am Flugplatz auf dich.']]),
  c('quali', 'Flugplatz-Qualifikation', 'Mia Falk', ['kolibri_rs', 'octars', 'b3', 'leon', 'mini'], 1, .6, [['flugplatz', 'trocken'], ['altstadt', 'niesel'], ['talsperre', 'trocken'], ['weinberg', 'trocken'], ['zubringer', 'regen']], 1300, '',
    [['Mia', 'Nur einer von uns darf gegen Kranz antreten. Ich würd ihn gern selbst fragen, was er damals gemacht hat.'], ['Du', 'Dann musst du mich schlagen.']],
    [['Mia', 'Na gut, du fährst. Aber was er sagt, erzählst du mir. Alles.']]),
  { ...c('boss', 'Kranz am Schrottplatz', 'Rolf Kranz', ['dakota', 'camaro', 'c63', 'strada', 'octars'], 1, .7, [['zubringer', 'trocken'], ['steinbruch', 'trocken'], ['flugplatz', 'niesel'], ['weinberg', 'trocken'], ['waldring', 'trocken']], 2500, '',
    [['Kranz', 'Theos Neffe, mit Theos Werkstatt und Theos dummem Blick.'], ['Kranz', 'Ich fahr nur eins: geradeaus und schneller als du. Gewinnst du, kriegst du meinen V8 und eine Antwort.']],
    [['Kranz', 'Nimm den Schlüssel. Der V8 säuft, aber er springt immer an.'], ['Du', 'Und die Antwort?'], ['Kranz', 'Theos Bremsen. Ich hab die Leitung angeritzt, für zehntausend in bar. Der Auftrag kam aus England, unterschrieben mit einem S.'], ['Kranz', 'Theo hat den Wagen trotzdem ins Ziel gebracht. Als Zweiter. Den 71er haben sie noch in der Nacht verschifft.'], ['Ilse', 'Dann packen wir. Ich hoffe, du magst Regen.']]), boss: 'dakota' }, ...CUPS2];
// Packs kosten Münzen. Welche Stufen offen sind, hängt von allen Cup-Siegen ab. Chancen: Serie, Sport, Selten, Legende. bis = höchster Gesamtwert im Pack
export const PACKS = [
  { n: 'Hinterhof-Pack', zahl: 2, preis: 400, chance: [1, 0, 0, 0], bis: 73, ab: 0 },
  { n: 'Stadtliga-Pack', zahl: 2, preis: 750, chance: [.72, .28, 0, 0], bis: 82, ab: 3 },
  { n: 'Rennsport-Pack', zahl: 2, preis: 1400, chance: [.42, .52, .06, 0], bis: 88, ab: 6 },
  { n: 'Profi-Pack', zahl: 2, preis: 2600, chance: [.15, .60, .25, 0], bis: 93, ab: 14 },
  { n: 'Legenden-Pack', zahl: 2, preis: 4800, chance: [0, .42, .48, .10], bis: 99, ab: 26 }];
// Level: Karten sammeln, dann für Münzen aufwerten. Zeilen: Serie, Sport, Selten, Legende
export const LEVEL_MAX = 9;
const KARTEN = [[2, 4, 8, 15, 25, 40, 60, 80], [2, 3, 6, 10, 15, 22, 32, 40], [1, 2, 4, 6, 9, 12, 16, 20], [1, 1, 2, 2, 3, 4, 5, 6]], GELD = [60, 120, 200, 320, 480, 700, 1000, 1500];
export const brauch = (a, l) => KARTEN[a.stufe][l - 1], kosten = (a, l) => Math.round(GELD[l - 1] * (1 + a.stufe * .4) / 10) * 10, kartenWert = a => [5, 15, 45, 150][a.stufe];
const MENGE = [[5, 0, 0, 0], [9, 4, 0, 0], [16, 8, 3, 0], [28, 14, 5, 1], [45, 24, 9, 2]];
const stapel = (k, a, f, zuf) => Math.max(1, Math.round((MENGE[k][a.stufe] || 1) * f * (.7 + zuf() * .6)));
export const GARANTIE = 3; // nach so vielen Packs ohne neues Auto ist das nächste sicher neu
export const cupSiege = cups => Object.values(cups).reduce((a, b) => a + b, 0);
export const packStufe = cups => { const n = cupSiege(cups); let l = 0; PACKS.forEach((p, i) => { if (n >= p.ab) l = i; }); return l; };
export const packAutos = (k, st) => AUTOS.filter(a => a.id !== 'wolfram71' && gesamt(a) <= PACKS[k].bis && PACKS[k].chance[a.stufe] > 0 && (st === undefined || a.stufe === st));
export function ziehe(k, hat, sicher, mein = [], zuf = Math.random) {
  const p = PACKS[k], z = [], frei = packAutos(k).filter(a => !hat(a.id)); if (sicher && frei.length) z.push(frei[Math.floor(zuf() * frei.length)].id);
  const ab = hat ? id => ({ id, n: stapel(k, AUTO[id], 1, zuf) }) : 0;
  while (z.length < p.zahl) { let r = zuf(), st = 0; while (st < 3 && r >= p.chance[st]) r -= p.chance[st++]; const l = packAutos(k, st).filter(a => !z.includes(a.id)); if (l.length) z.push(l[Math.floor(zuf() * l.length)].id); }
  const l = z.sort((a, b) => gesamt(AUTO[a]) - gesamt(AUTO[b])).map(ab), m = mein.filter(i => i !== 'wolfram71' && !z.includes(i)); // dazu ein größerer Stapel für ein Auto, das du schon hast
  if (m.length) { const i = m[Math.floor(zuf() * m.length)]; l.unshift({ id: i, n: stapel(k, AUTO[i], 1.6, zuf) }); } return l;
}
// Händler: drei bestimmte Autos am Tag, das erste mit Rabatt
export const autoPreis = a => Math.round([420, 1500, 4800, 14000][a.stufe] * (1 + (gesamt(a) - [70, 84, 92, 96][a.stufe]) * .05) / 10) * 10;
export function angebot(tag, cups, hat, mein = []) {
  const zuf = wuerfel('h' + tag), k = packStufe(cups), l = AUTOS.filter(a => a.id !== 'wolfram71' && !hat(a.id) && gesamt(a) <= PACKS[k].bis + 2 && gesamt(a) >= PACKS[k].bis - 16), z = [];
  while (l.length && z.length < 3) z.push(l.splice(Math.floor(zuf() * l.length), 1)[0]); const r = z.map((a, i) => ({ id: a.id, preis: Math.round(autoPreis(a) * (i ? 1 : .75) / 10) * 10, rabatt: !i, weg: 0 }));
  const m = mein.filter(i => i !== 'wolfram71'); if (m.length) { const a = AUTO[m[Math.floor(zuf() * m.length)]], n = stapel(k, a, 2, zuf); r.unshift({ id: a.id, n, preis: Math.max(80, Math.round(n * kartenWert(a) * 2.4 / 10) * 10), weg: 0 }); } return r;
}
export const SAMMLUNGEN = [
  { id: 'wob', n: 'Wolfsburger Runde', g: 600, a: ['golf1', 'golf', 'mistral', 'up', 'kaefer'] }, { id: 'rhein', n: 'Rhein und Ruhr', g: 400, a: ['manta', 'capri', 'fiesta'] }, { id: 'fr', n: 'Vive la France', g: 900, a: ['clio', 'twingo', 'p208', 'zoe', 'megane', 'a110'] },
  { id: 'gel', n: 'Matsch und Berge', g: 600, a: ['elk', 'pritsche', 'panda', 'jimny', 'duster'] }, { id: 'kof', n: 'Kofferraum-Club', g: 1500, a: ['kombi', 'passat', 'a4', 'octars', 'v60p', 'rs6'] }, { id: 'jp', n: 'Japan bei Nacht', g: 2000, a: ['evo', 'wrx', 'supra', 'z370', 'touge', 'nsx'] },
  { id: 'str', n: 'Unter Strom', g: 2000, a: ['id3', 'zoe', 'i3', 'volta', 'taycan', 'plaid'] }, { id: 'alt', n: 'Alte Schätze', g: 2500, a: ['kaefer', 'golf1', 'manta', 'capri', 'm3e30', 'f40'] }, { id: 'it', n: 'Bella Italia', g: 4000, a: ['kolibri', 'panda', 'giulia', 'corsa', 'roma', 'huracan', 'furia'] },
  { id: 'leg', n: 'Unbezahlbar', g: 10000, a: ['chiron', 'f40', 'cgt', 's918', 'f1', 'nevera', 'furia'] }];
export const LOHN = { sieg: 60, dabei: 25, trost: 40, trostMax: 200 };
export function wuerfel(t) { let h = 2166136261; for (const c of String(t)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h = Math.imul(h ^ h >>> 15, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); h ^= h >>> 16; return (h >>> 0) / 4294967296; }; }
// Jeder Cup-Sieg macht den nächsten Anlauf schwerer, bis Stufe 10: Der Gegner kauft passend zu den Strecken ein
export const STUFEN_MAX = 10;
const gc = {};
export function gegner(c, siege = 0) {
  if (c.frei) return { ...c, stufe: 1 }; const n = Math.min(STUFEN_MAX - 1, siege), key = c.id + n; if (gc[key]) return gc[key]; if (!n && c.k === 1) return gc[key] = { ...c, stufe: 1, sternlimit: deckPunkte(c.deck) + 8 };
  if (c.k > 1) { // neue Kapitel: Limit, Güte und Level steigen mit jeder Stufe
    const z = wuerfel(key), limit = Math.round(Math.min(c.regel === 'serie' || c.regel === 'ps' ? 70 : 140, c.limit * (1 + n * .06))), q = Math.min(.97, c.q + n * .05), g = { ...c, limit, q, lv: Math.min(9, c.lv + Math.round(n * .6)), skill: Math.min(1, .45 + q * .55), geld: Math.round(c.geld * (n ? .5 + .1 * n : 1) / 10) * 10, stufe: n + 1, sternlimit: limit };
    if (c.riv) g.decks = c.riv.map((_, i) => deckBauen(c, limit, Math.max(.05, q - i * .12), z)); g.deck = c.riv ? g.decks[0] : deckBauen(c, limit, q, z); return gc[key] = g;
  }
  const zuf = wuerfel(key), basis = c.deck.reduce((a, i) => a + gesamt(AUTO[i]), 0) / 5, ziel = [0, 80, 83.5, 86.5, 88.5, 90, 91.5, 92.5, 93.5, 94.5][n] + (basis - 72) * .12, deck = [], lv = [1, 1, 1, 2, 2, 3, 3, 4, 4, 5][n];
  for (const [s, w] of c.rennen) { const l = AUTOS.filter(a => a.id !== 'wolfram71' && !deck.includes(a.id) && Math.abs(gesamt(a) - ziel) <= 3.2).map(a => [zeit(a, 1, STRECKE[s], WETTER[w].nass), a.id]).sort((a, b) => a[0] - b[0]); deck.push(l[Math.floor(zuf() * zuf() * l.length * .7)][1]); }
  return gc[key] = { ...c, deck, lv, skill: Math.min(1, .72 + n * .04), geld: Math.round(c.geld * (.45 + .16 * n) / 10) * 10, stufe: n + 1, sternlimit: deckPunkte(deck) + 8 };
}
// Straßenrennen: ein einzelnes Rennen gegen jemanden auf Augenhöhe, geht immer
const NAMEN = ['Pizzabote Enzo', 'Rentnerin Hilde', 'Azubi Kevin', 'Taxi-Toni', 'Doktor Schnell', 'Jule vom Kiosk', 'Bäcker Bernd', 'Nachtschicht-Nina', 'Hausmeister Horst', 'Schrauber-Susi', 'DJ Auspuff', 'Förster Franz'];
export function strassenrennen(ids, lv, zuf = Math.random) {
  const st = ids.map(i => gesamt(AUTO[i], lv(i))).sort((a, b) => b - a).slice(0, 6), ziel = st.reduce((a, b) => a + b, 0) / st.length - 1 + zuf() * 4, l = AUTOS.filter(a => a.id !== 'wolfram71').sort((a, b) => Math.abs(gesamt(a) - ziel) - Math.abs(gesamt(b) - ziel)).slice(0, 9), a = l[Math.floor(zuf() * l.length)], s = STRECKEN[Math.floor(zuf() * STRECKEN.length)], w = ['trocken', 'trocken', 'niesel', 'regen'][Math.floor(zuf() * 4)];
  return { id: 'frei', frei: 1, n: 'Straßenrennen', geg: NAMEN[Math.floor(zuf() * NAMEN.length)], deck: [a.id], lv: 1, skill: 1, rennen: [[s.id, w]], geld: Math.round((90 + Math.max(0, gesamt(a) - 68) * 9) / 10) * 10, vor: [], nach: [] };
}

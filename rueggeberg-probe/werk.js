// Handwerk: Rezepte, Stationen, neue Sachen (nur Daten)
import { ITEMS, FURN } from './data.js';
const W = '#c98f5a', W2 = '#a86f42', teller = [['c', '#fff8e6', [0, .06, 0], [.36, .06, .36]], ['c', '#e6ecf0', [0, .1, 0], [.28, .03, .28]]], topf = c => [['c', '#5d6b78', [0, .2, 0], [.3, .3, .3]], ['c', c, [0, .35, 0], [.26, .03, .26]], ...[-1, 1].map(q => ['b', '#4b5661', [q * .34, .28, 0], [.12, .06, .14, .02]])];
Object.assign(ITEMS, {
  brett: { n: 'Brett', p: 12, m: [['b', W, [0, .1, 0], [.8, .1, .3, .03]], ['b', '#d9a066', [.04, .22, .03], [.8, .1, .3, .03], [0, .25, 0]], ['b', W, [-.02, .34, 0], [.8, .1, .3, .03], [0, -.15, 0]]] },
  ziegel: { n: 'Ziegel', p: 18, m: [['b', '#d9694a', [-.2, .11, 0], [.38, .2, .24, .03]], ['b', '#c95a3e', [.22, .11, 0], [.38, .2, .24, .03]], ['b', '#e07a58', [0, .33, 0], [.38, .2, .24, .03]]] },
  barren: { n: 'Eisenbarren', p: 80, m: [['b', '#aeb9c6', [0, .13, 0], [.6, .22, .3, .06]], ['b', '#d5dde6', [0, .24, 0], [.5, .06, .22, .03]]] },
  glas: { n: 'Glas', p: 60, m: [['b', '#a8e4f5', [0, .32, 0], [.52, .6, .07, .03]], ['b', '#e8faff', [-.1, .36, .04], [.07, .4, .02, .01], [0, 0, -.35]]] },
  kompott: { n: 'Apfelkompott', p: 70, m: [['c', '#d5eef5', [0, .22, 0], [.24, .42, .24]], ['c', '#f0a04a', [0, .2, 0], [.25, .3, .25]], ['c', '#ff6f59', [0, .46, 0], [.26, .09, .26]], ['s', '#ff5a4d', [0, .54, 0], [.08, .08, .08]]] },
  bratfisch: { n: 'Bratfisch', p: 80, m: [...teller, ['S', '#c98440', [0, .17, 0], [.25, .08, .11]], ['k4', '#b87435', [-.28, .17, 0], [.11, .12, .04], [0, 0, -1.57]], ['s', '#ffe14d', [.18, .16, .17], [.08, .04, .08]], ['s', '#54b45c', [-.08, .15, .18], [.09, .03, .05]]] },
  salat: { n: 'Tomatensalat', p: 170, m: [['h', '#fff8e6', [0, .28, 0], [.36, .26, .36], [3.14, 0, 0]], ['s', '#6cc862', [0, .3, 0], [.3, .1, .3]], ...[0, 1, 2, 3].map(i => ['s', '#f0483c', [Math.cos(i * 1.6) * .16, .38, Math.sin(i * 1.6) * .16], [.09, .07, .09]])] },
  eintopf: { n: 'Fischeintopf', p: 220, m: [...topf('#e8a85a'), ['s', '#ff8a3c', [.1, .38, .08], [.06, .04, .06]], ['S', '#9fb7c9', [-.07, .4, -.02], [.15, .05, .07]]] },
  kuerbissuppe: { n: 'Kürbissuppe', p: 260, m: [...topf('#ff9a2e'), ['s', '#fff8e6', [0, .37, 0], [.1, .02, .1]], ['s', '#54b45c', [.02, .39, .02], [.05, .02, .03]]] },
});
export const MATERIAL = ['holz', 'stein', 'eisen', 'brett', 'ziegel', 'barren', 'glas'], ESSEN = ['kompott', 'bratfisch', 'salat', 'eintopf', 'kuerbissuppe'], LIEB_ESSEN = { ottilie: ['bratfisch', 'eintopf'], bruno: ['kompott', 'kuerbissuppe'] };
// Stationen: Aussehen je Stufe
const bank = l => [['b', l > 2 ? '#8a5a3a' : W, [0, .72, 0], [1.5, .14, .8, .04]], ...[[-.6, -.27], [.6, -.27], [-.6, .27], [.6, .27]].map(([x, z]) => ['b', W2, [x, .34, z], [.13, .68, .13, .03]]), ['b', W2, [0, .2, 0], [1.2, .08, .5, .03]], ['c', '#a86f42', [-.3, .84, .1], [.03, .4, .03], [0, .4, 1.57]], ['b', '#8f9bab', [-.5, .86, .02], [.13, .13, .22, .03], [0, .4, 0]], ...(l > 1 ? [['b', W2, [0, 1.3, -.36], [1.5, 1, .08, .03]], ['b', '#c4cdd8', [-.45, 1.4, -.29], [.4, .16, .04, .01]], ['b', W, [-.2, 1.4, -.28], [.16, .1, .05, .02]], ['c', '#ff6f59', [.15, 1.35, -.28], [.03, .5, .03]], ['c', '#ffd23f', [.4, 1.35, -.28], [.03, .5, .03]]] : []), ...(l > 2 ? [['b', '#5d6b78', [.45, .9, .1], [.36, .22, .24, .04]], ['b', '#aeb9c6', [.45, 1.04, .1], [.5, .07, .2, .02]], ['s', '#ffe27a', [0, 1.95, -.3], [.13, .13, .13]]] : [])];
const ofen = l => [['b', '#b9a58c', [0, .5, 0], [1.1, 1, .9, .12]], ['h', '#cfc3ae', [0, .98, 0], [.52, .42, .43]], ['b', '#3a2e2a', [0, .46, .4], [.6, .5, .16, .1]], ['k', '#ff8a3c', [0, .42, .47], [.18, .4, .06]], ['k', '#ffe14d', [.02, .36, .5], [.1, .24, .05]], ['c', '#a39a8a', [0, 1.6, -.1], [.15, .8, .15]], ...(l > 1 ? [['b', '#d9694a', [-.66, .2, .1], [.3, .4, .5, .04]], ['b', '#aeb9c6', [0, .98, .4], [.8, .09, .14, .03]], ['c', '#d9694a', [0, 2, -.1], [.21, .14, .21]]] : [])];
const herd = l => [['b', '#6fb7e0', [0, .46, 0], [1.2, .92, .8, .08]], ['b', '#fff8e6', [0, .95, 0], [1.28, .08, .88, .03]], ['b', '#2f4a5c', [0, .42, .38], [.72, .44, .08, .04]], ['b', '#ffd23f', [0, .7, .43], [.6, .05, .05, .02]], ...[-.28, .28].map(x => ['c', '#4b5661', [x, 1, 0], [.2, .04, .2]]), ['c', '#e0483c', [-.28, 1.15, 0], [.2, .24, .2]], ['s', '#ffd23f', [-.28, 1.3, 0], [.05, .05, .05]], ...(l > 1 ? [['b', '#4aa8d8', [0, 1.9, -.3], [1.2, .2, .3, .05]], ['c', '#c98f5a', [-.35, 2.12, -.3], [.09, .24, .09]], ['c', '#57b894', [0, 2.12, -.3], [.09, .24, .09]], ['c', '#ff8fa0', [.35, 2.12, -.3], [.09, .24, .09]], ['c', '#aeb9c6', [.28, 1.13, 0], [.19, .2, .19]]] : [])];
export const STATION = { werkbank: { n: 'Werkbank', m: bank, max: 3, r: .75 }, ofen: { n: 'Ofen', m: ofen, max: 2, r: .6 }, herd: { n: 'Herd', m: herd, max: 2, r: .65 } };
for (const k in STATION) FURN['st_' + k] = { n: STATION[k].n, p: 0, r: STATION[k].r, m: STATION[k].m(1), st: k };
// Rezepte: an = Station, l = nötige Stufe, c = Kosten, i = Gegenstand [id, Anzahl], sonst: werkzeug, station, stufe, deko
// von: woher man es kennt (nichts = von Anfang an) – ['laden', Preis, Ladenstufe] | [Nachbar, Herzen] | 'fund'
export const REZ = {
  brett: { an: 'werkbank', l: 1, c: { holz: 4 }, i: ['brett', 2], t: 'Für fast alle größeren Ausbauten.' },
  axt2: { an: 'werkbank', l: 1, c: { brett: 3, stein: 6 }, w: ['axt', 2], n: 'Gute Axt', t: 'Bäume fallen nach zwei Schlägen statt drei.' },
  hacke2: { an: 'werkbank', l: 1, c: { brett: 3, stein: 6 }, w: ['hacke', 2], n: 'Gute Spitzhacke', t: 'Felsen brechen nach zwei Schlägen statt drei.' },
  ofen: { an: 'werkbank', l: 1, c: { stein: 10, brett: 2 }, s: 'ofen', haus: 1, t: 'Macht Ziegel, Eisenbarren und Glas.' },
  werkbank2: { an: 'werkbank', l: 1, c: { brett: 6, ziegel: 3 }, u: ['werkbank', 2], n: 'Werkbank Stufe 2', t: 'Neue Rezepte, zum Beispiel Herd und gute Angel.' },
  netz2: { an: 'werkbank', l: 2, c: { brett: 2, glas: 1 }, w: ['netz', 2], n: 'Großer Kescher', von: ['ottilie', 1], t: 'Nimmt alles mit, was in der Nähe liegt, krabbelt oder flattert.' },
  angel2: { an: 'werkbank', l: 2, c: { brett: 4, barren: 1 }, w: ['angel', 2], n: 'Gute Angel', von: ['ottilie', 2], t: 'Fische beißen schneller, und seltene öfter.' },
  herd: { an: 'werkbank', l: 2, c: { ziegel: 5, barren: 1 }, s: 'herd', haus: 2, t: 'Zum Kochen. Braucht Platz, also mindestens das Gemütliche Haus.' },
  ofen2: { an: 'werkbank', l: 2, c: { ziegel: 6, stein: 10 }, u: ['ofen', 2], n: 'Ofen Stufe 2', t: 'Jeder Brand bringt doppelt so viel.' },
  werkbank3: { an: 'werkbank', l: 2, c: { brett: 10, barren: 2 }, u: ['werkbank', 3], n: 'Werkbank Stufe 3', haus: 2, t: 'Für Meisterwerkzeug. Außerdem gibt es drei statt zwei Bretter.' },
  axt3: { an: 'werkbank', l: 3, c: { brett: 6, barren: 3 }, w: ['axt', 3], n: 'Meisteraxt', von: ['bruno', 2], t: 'Ein Schlag, ein Baum.' },
  hacke3: { an: 'werkbank', l: 3, c: { brett: 6, barren: 3 }, w: ['hacke', 3], n: 'Meisterhacke', von: ['bruno', 3], t: 'Ein Schlag, ein Felsen.' },
  herd2: { an: 'werkbank', l: 3, c: { ziegel: 8, barren: 2 }, u: ['herd', 2], n: 'Herd Stufe 2', t: 'Für Eintopf und Suppe.' },
  ziegel: { an: 'ofen', l: 1, c: { stein: 3 }, i: ['ziegel', 1], t: 'Für feste Häuser.' },
  barren: { an: 'ofen', l: 1, c: { eisen: 2 }, i: ['barren', 1], t: 'Für Werkzeug und Meisterstücke.' },
  glas: { an: 'ofen', l: 1, c: { muschel: 4 }, i: ['glas', 1], t: 'Aus Muscheln vom Strand.' },
  kompott: { an: 'herd', l: 1, c: { apfel: 3 }, i: ['kompott', 1], t: 'Bruno wird schwach.' },
  bratfisch: { an: 'herd', l: 1, c: { fisch: 1, holz: 1 }, i: ['bratfisch', 1], t: 'Ottilie riecht das bis zum Teich.' },
  salat: { an: 'herd', l: 1, c: { tomate: 2, gaense: 1 }, i: ['salat', 1], von: 'fund', t: 'Frisch aus dem Garten.' },
  eintopf: { an: 'herd', l: 2, c: { fisch: 2, karotte: 2 }, i: ['eintopf', 1], von: ['ottilie', 3], t: 'Ottilies Familienrezept.' },
  kuerbissuppe: { an: 'herd', l: 2, c: { kuerbis: 1, karotte: 1 }, i: ['kuerbissuppe', 1], von: 'fund', t: 'Bruno sagt dazu zwei ganze Sätze.' },
};
const DEKO = { stuhl: { brett: 2 }, zaun: { brett: 1 }, bank: { brett: 4 }, topf: { ziegel: 1, gaense: 1 }, teppich: { gaense: 3, mohn: 2 }, kuebel: { brett: 2, gaense: 2 }, tisch: { brett: 4 }, lampe: { glas: 1, mohn: 1 }, regal: { brett: 6 }, laterne2: { barren: 1, glas: 1 }, sofa: { brett: 4, gaense: 5 }, kamin: { ziegel: 8 }, truhe: { brett: 5, barren: 1 }, aqua: { glas: 4, rotauge: 1 }, gramm: { brett: 2, barren: 2 }, vogel: { brett: 3 }, brunnen2: { ziegel: 8, barren: 1 } };
const STUFE = { topf: 0, teppich: 0, kuebel: 0, tisch: 1, lampe: 1, regal: 1, laterne2: 1, sofa: 2, kamin: 2, truhe: 2, aqua: 2, gramm: 2, vogel: 2, brunnen2: 2 };
for (const k in DEKO) REZ['d_' + k] = { an: 'werkbank', l: 1, c: DEKO[k], d: [k, k === 'zaun' ? 2 : 1], ...(k in STUFE ? { von: ['laden', FURN[k].p, STUFE[k]] } : {}) };
export const LEHRE = { netz2: 'Ich hab beim Aufräumen eine Zeichnung gefunden. Von einem Kescher. Einem RIESIGEN! Wenn der nicht zu dir passt, weiß ich auch nicht.', angel2: 'Komm mal her. So bindet man einen Otterknoten. Mit der Schnur beißt alles. Meine Mutter hat damit mal einen Stiefel gefangen. Einen schönen!', eintopf: 'Ich verrat dir jetzt was, das weiß sonst keiner: unser Familienrezept. Fischeintopf. Man muss dabei singen. Falsch singen geht auch.', axt3: 'Hm. Du schlägst sauber. Zeit für die Meisteraxt. Hab dir aufgezeichnet, wie man sie baut.', hacke3: 'Hier. Die Zeichnung für die Meisterhacke. Von meinem Großvater. Kaffeefleck ist auch von ihm.' };
export const SCHMECKT = { ottilie: { bratfisch: 'BRATFISCH! Ist der für mich? Ganz? Auch die Flosse? Du bist der beste Mensch, den ich kenne. Und ich kenne vier.', eintopf: 'Das schmeckt wie bei meiner Mutter. Genau so. … Entschuldige, mir ist was ins Auge gesprungen. Eine Karotte.', sonst: 'Oh, du hast gekocht! Es ist kein Fisch drin. Aber Liebe. Das zählt fast genauso.' }, bruno: { kompott: '… Kompott. … Das hat mir das letzte Mal jemand gemacht, da war ich so groß wie ein Hocker.', kuerbissuppe: 'Das ist gut. Das ist wirklich gut. … Das waren zwei Sätze. Merk dir den Tag.', sonst: 'Hm. Warm. Danke.' } };

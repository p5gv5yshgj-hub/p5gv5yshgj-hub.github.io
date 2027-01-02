// Besondere Gebäude aus Kisten. w = Wirkung, solange es in der Stadt steht, je Ausbaustufe des Bauplans.
export const SELTEN = ['Gewöhnlich', 'Selten', 'Episch', 'Legendär'], FARBE = ['#5f7d8c', '#1f6fc4', '#8a3fc0', '#d98e04'];
const p = (n, g, r, w, v, t) => ({ n, g, plan: r, k: 0, u: 0, w, v, t });
export const PLAENE = {
  spielplatz: p('Spielplatz', 1, 0, 'laune', 1, 'Rutsche, Schaukel, Sandkasten.'), brunnen: p('Stadtbrunnen', 1, 0, 'laune', 1, 'Hier trifft sich die Stadt.'), eiscafe: p('Eiscafé', 1, 0, 'geld', 2, 'Im Sommer reicht die Schlange bis zur Straße.'),
  imbiss: p('Imbissbude', 1, 0, 'geld', 2, 'Currywurst geht immer.'), kapelle: p('Kapelle', 1, 0, 'xp', 4, 'Klein, alt und gut besucht.'), minigolf: p('Minigolf', 1, 0, 'bau', 1, 'Loch 9 schafft keiner.'),
  markt: p('Marktplatz', 2, 1, 'geld', 4, 'Jeden Samstag voll.'), kino: p('Kino', 2, 1, 'laune', 2, 'Drei Säle, ein roter Teppich.'), freibad: p('Freibad', 2, 1, 'laune', 2, 'Mit Zehnmeterturm.'), kirche: p('Kirche', 2, 1, 'xp', 8, 'Man sieht den Turm von überall.'), muehle: p('Windmühle', 1, 1, 'bau', 2, 'Mahlt noch echtes Mehl.'),
  riesenrad: p('Riesenrad', 2, 2, 'geld', 7, 'Die beste Aussicht der Stadt.'), zoo: p('Zoo', 3, 2, 'laune', 4, 'Mit Giraffen.'), schloss: p('Schloss', 3, 2, 'bau', 4, 'Niemand weiß, wem es gehörte.'),
  fernsehturm: p('Fernsehturm', 2, 3, 'geld', 12, 'Dreht sich oben einmal pro Stunde.'), achterbahn: p('Achterbahn', 3, 3, 'laune', 7, 'Drei Loopings, keine Ausreden.'),
};
export const WIRKUNG = { laune: v => `+${v} Zufriedenheit`, geld: v => `+${v} % Einnahmen`, xp: v => `+${v} % Sterne für Stufen`, bau: v => `Bauen ${v} % günstiger` };
export const KISTE = { holz: { n: 'Holzkiste', k: 1, c: [80, 18, 2, 0], g: 2 }, silber: { n: 'Silberkiste', k: 2, c: [55, 35, 9, 1], g: 4 }, gold: { n: 'Goldkiste', k: 3, c: [25, 45, 24, 6], g: 8 } };
// Doppelte Karten bauen den Plan aus: so viele braucht man für Stufe 2, 3, 4 und 5
export const DOPPELT = [0, 2, 3, 5, 8];
export const welt = () => ({ v: 1, aktiv: 'fluss', plan: {}, kisten: [], orte: {}, auf: 0, satz: [] });
export const STADT = { fluss: { n: 'Flussstadt', ab: 0, vor: 'Lindenfurt', t: 'Hier hat alles angefangen.' }, kueste: { n: 'Küstenstadt', ab: 15, nach: 'fluss', vor: 'Seebrück', t: 'Viertel am Strand haben Meerblick.' }, berge: { n: 'Bergstadt', ab: 15, nach: 'kueste', vor: 'Hochfelden', t: 'Wenig Platz, dafür Bergblick.' } };
export function oeffne(G, art, geldBasis) {
  const K = KISTE[art], L = []; for (let i = 0; i < K.k; i++) { let w = Math.random() * 100, r = 0; while (r < 3 && w >= K.c[r]) w -= K.c[r++]; if (i === K.k - 1 && K.k > 1 && !L.some(l => l.r > 0) && r === 0) r = 1; let P = Object.keys(PLAENE).filter(t => PLAENE[t].plan === r); const neu = P.filter(t => !G.plan[t]); if (neu.length && Math.random() < .55) P = neu; let t = P[Math.random() * P.length | 0]; if (!G.auf && !i) t = 'spielplatz';
    const c = G.plan[t] ||= { s: 0, n: 0 }; let auf = 0; if (!c.s) { c.s = 1; auf = 1; } else if (c.s < 5) { c.n++; if (c.n >= DOPPELT[c.s]) { c.n = 0; c.s++; auf = 2; } } L.push({ t, r: PLAENE[t].plan, auf, s: c.s, n: c.n, voll: c.s >= 5 && !auf }); }
  G.auf++; return { karten: L, geld: geldBasis * K.g };
}

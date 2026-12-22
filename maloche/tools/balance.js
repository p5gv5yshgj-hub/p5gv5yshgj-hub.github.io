// Rechnet die Kapitelgrößen aus: node tools/balance.js [--schreiben]
// Simuliert einen Spieler, der sinnvoll kauft und ab und zu tippt.
const fs = require('fs'), p = __dirname + '/../js/logik.js', L = require(p);
const MIN = [10, 18, 30, 50, 80, 130, 180, 300, 480, 720];   // Wunschdauer je Kapitel in Minuten
const schreiben = process.argv.includes('--schreiben');
function schritt(S, aktiv) {
  L.gewinn(S, L.proSek(S) * aktiv + (S.c === 0 ? 2 * L.tipp(S) : 0));
  for (let k = 0; k < 50; k++) {
    let best = null;
    for (const w of [[0], [1], [2], [0, 2], [1, 2]]) {
      const n = S.n.slice(); let kosten = 0;
      for (const i of w) { kosten += L.preis(S, i); n[i]++; }
      const g = (L.proSek(S, n) - L.proSek(S)) / kosten;
      if (g > 0 && (!best || g > best.g)) best = { g, w };
    }
    if (!best) best = { w: [2] };
    const i = best.w.find(i => L.kannKaufen(S, i));
    if (i === undefined) break;
    L.kaufen(S, i);
  }
}
function lauf(gen, kalibrieren) {
  const S = L.neu(); S.gen = gen; let ges = 0;
  for (let c = 0; c < MIN.length; c++) {
    if (kalibrieren) L.STUFEN[c] = { s: c ? +(L.proSek(S) * 1.5).toPrecision(2) : 1, ziel: Infinity };
    if (kalibrieren && c) { S.erbe = L.proSek({ ...S, c: c - 1 }); S.c = c; S.n = [1, 0, 1]; S.verdient = 0; }
    let t = 0; const st = [];
    while (kalibrieren ? t < MIN[c] * 60 : !L.bereit(S)) { schritt(S, 1.2); t++; if (c < 2 && t % 120 === 0) st.push(S.n[0] + S.n[1] + S.n[2]); }
    if (st.length) console.log('  Stufen gesamt alle 2 min:', st.join(' '));
    if (kalibrieren) L.STUFEN[c].ziel = +(S.verdient / L.STUFEN[c].s).toPrecision(2);
    ges += t;
    console.log(`Gen ${gen + 1} Kap ${c + 1}: ${(t / 60).toFixed(1)} min, Stufen ${S.n}, ${L.proSek(S).toExponential(1)}/s`);
    if (!kalibrieren && c < MIN.length - 1) L.befoerdern(S);
  }
  console.log('gesamt', (ges / 3600).toFixed(1), 'h');
}
if (schreiben) {
  lauf(0, true);
  fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/\/\*STUFEN\*\/.*?\/\*ENDE\*\//s, '/*STUFEN*/' + JSON.stringify(L.STUFEN) + '/*ENDE*/'));
} else { lauf(0); lauf(1); lauf(2); }

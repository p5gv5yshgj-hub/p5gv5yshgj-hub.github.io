// Rechnet die Kapitelgrößen aus: node tools/balance.js [--schreiben]
// Simuliert einen Spieler, der sinnvoll kauft, Strecken einrichtet, Vorarbeiter verteilt und ab und zu tippt.
// Mit --faul richtet er nie etwas ein (alles bleibt Abbau, keine Vorarbeiter).
const fs = require('fs'), p = __dirname + '/../js/logik.js', L = require(p);
const MIN = [10, 18, 30, 50, 80, 130, 180, 300, 480, 720];   // Wunschdauer je Kapitel in Minuten
const schreiben = process.argv.includes('--schreiben'), faul = process.argv.includes('--faul');
let saat = 42; L.zufall = () => (saat = saat * 16807 % 2147483647) / 2147483647;
function einrichten(S) {
  if (faul) return;
  for (let runde = 0; runde < 3; runde++) {
    let besser = false;
    for (let i = 0; i < S.raeume.length; i++) {
      for (const t of Object.keys(L.AB)) if (L.AB[t] <= L.hoechstes(S) && L.proSek(L.probe(S, i, { t })) > L.proSek(S) * 1.03) { L.einrichten(S, i, t); S.raeume[i].b = 0; L.neuRechnen(S); besser = true; }
      for (const v of Object.keys(S.va)) if (L.proSek(L.probe(S, i, { v })) > L.proSek(S) * 1.001) { L.einsetzen(S, i, v); besser = true; }
    }
    if (!besser) break;
  }
}
function schritt(S, t) {
  L.gewinn(S, L.proSek(S) * 1.2 + (S.c === 0 ? 2 * L.tipp(S) : 0));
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
  let neu = t % 300 === 0;
  if (L.raumOeffnen(S)) neu = true;
  if (L.vaBereit(S)) { S.vf = S.c; L.finden(S); neu = true; }
  if (neu) einrichten(S);
}
function lauf(gen, kalibrieren, va = {}) {
  const S = L.neu(); S.gen = gen; S.va = va; let ges = 0;
  for (let c = 0; c < MIN.length; c++) {
    if (kalibrieren) L.STUFEN[c] = { s: c ? +(L.proSek(S) * 1.5).toPrecision(2) : 1, ziel: 1e99 };
    if (c) { S.c = c - 1; S.verdient = 1e300; L.befoerdern(S); while (S.offen > 0) { L.angebot(S); L.waehlen(S, S.wahl[Math.floor(L.zufall() * 3)]); } }
    let t = 0; const st = [];
    while (kalibrieren ? t < MIN[c] * 60 : !L.bereit(S)) { schritt(S, t); t++; if (c < 2 && t % 120 === 0) st.push(S.n[0] + S.n[1] + S.n[2]); }
    if (kalibrieren) L.STUFEN[c].ziel = +(S.verdient / L.STUFEN[c].s).toPrecision(2);
    ges += t; const w = L.W(S);
    if (st.length && !gen) console.log('  Stufen gesamt alle 2 min:', st.join(' '));
    console.log(`Gen ${gen + 1} Kap ${c + 1}: ${(t / 60).toFixed(1)} min, Stufen ${S.n}, ${L.proSek(S).toExponential(1)}/s, Abbau ×${w.prod.toFixed(1)} Trans ×${w.trans.toFixed(1)} Alles ×${w.alles.toFixed(1)} | ${S.raeume.map(r => r.t.slice(0, 3) + (r.v ? '+' + r.v : '')).join(' ')}`);
  }
  console.log('gesamt', (ges / 3600).toFixed(1), 'h'); return S.va;
}
if (schreiben) {
  lauf(0, true);
  fs.writeFileSync(p, fs.readFileSync(p, 'utf8').replace(/\/\*STUFEN\*\/.*?\/\*ENDE\*\//s, '/*STUFEN*/' + JSON.stringify(L.STUFEN) + '/*ENDE*/'));
} else { const va = lauf(0); lauf(1, false, va); }

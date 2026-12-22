// Spielregeln von „Maloche“ – reine Rechnung, keine Anzeige.
(function (root) {
  const WACHSTUM = 1.15;                         // jeder Kauf 15 % teurer
  const MEILEN = [25, 50, 100, 150, 200, 250, 300, 400, 500];
  const BASIS = [8, 20, 15];                     // Startpreise: Leute, Werkzeug, Transport
  // Pro Kapitel: s = Größenordnung, ziel = nötiger Verdienst (in s). Berechnet mit tools/balance.js
  const STUFEN = /*STUFEN*/[{"s":1,"ziel":53000},{"s":450,"ziel":1300000},{"s":3300000,"ziel":9700000},{"s":86000000000,"ziel":34000000},{"s":2800000000000000,"ziel":78000000},{"s":100000000000000000000,"ziel":170000000},{"s":4.2e+24,"ziel":260000000},{"s":1.9e+29,"ziel":520000000},{"s":9.4e+33,"ziel":970000000},{"s":5.1e+38,"ziel":1700000000}]/*ENDE*/;

  // Werte aus v1, damit alte Spielstände nach dem Umrechnen gleich weit sind
  const ALT = [{"s":1,"ziel":570000},{"s":18000,"ziel":77000},{"s":29000000,"ziel":3000000},{"s":620000000000,"ziel":27000000},{"s":21000000000000000,"ziel":73000000},{"s":870000000000000000000,"ziel":200000000},{"s":4.3e+25,"ziel":350000000},{"s":2.3e+30,"ziel":700000000},{"s":1.7e+35,"ziel":1600000000},{"s":2.2e+40,"ziel":4500000000}];
  function umrechnen(S) {
    if (S.bal === 2) return S;
    const a = ALT[S.c], n = STUFEN[S.c];
    S.geld *= n.s / a.s; S.erbe *= n.s / a.s; S.verdient *= n.s * n.ziel / (a.s * a.ziel); S.bal = 2;
    return S;
  }

  const neu = () => ({ v: 1, bal: 2, c: 0, gen: 0, geld: 0, verdient: 0, n: [0, 0, 1], lager: 0, erbe: 0, gesamt: 0, zeit: Date.now(), intro: 0 });
  const meilen = n => MEILEN.filter(m => n >= m).length;
  const naechste = n => MEILEN.find(m => m > n);
  const leute = n => n * 2 ** meilen(n);
  const werkzeug = n => (1 + n / 4) * 2 ** meilen(n);
  const transport = n => 1.4 * n * (1 + n / 4) * 4 ** meilen(n);
  const bonus = S => 2 ** S.gen;
  const abbau = (S, n = S.n) => leute(n[0]) * werkzeug(n[1]);
  const engpass = (S, n = S.n) => abbau(S, n) > transport(n[2]);
  const proSek = (S, n = S.n) => Math.min(abbau(S, n), transport(n[2])) * STUFEN[S.c].s * bonus(S) + S.erbe;
  const ziel = S => STUFEN[S.c].s * STUFEN[S.c].ziel;
  const lagerMax = S => Math.min(40, 20 * S.gen + 2 * (S.c + 1));
  const stunden = S => 2 + S.lager / 2;
  const TEUER = [8, 6, 7, 8, 9, 10, 11, 12, 12, 12];   // höher = weniger, dafür spürbarere Käufe
  const preis = (S, i) => i === 0 && S.c === 0 && S.n[0] === 0 ? 15 : i < 3
    ? STUFEN[S.c].s * BASIS[i] * TEUER[S.c] * WACHSTUM ** (S.n[i] - (i === 2 || (i === 0 && S.c > 0) ? 1 : 0))
    : ziel(S) * (lagerMax(S) - S.lager > 1 ? 0.03 : 0.08);
  const tipp = S => STUFEN[S.c].s * bonus(S) * (S.c ? 0.3 : 1) + 0.15 * proSek(S);
  const kannKaufen = (S, i) => S.geld >= preis(S, i) && (i < 3 || S.lager < lagerMax(S));
  function kaufen(S, i) {
    if (!kannKaufen(S, i)) return false;
    S.geld -= preis(S, i);
    if (i < 3) S.n[i]++; else S.lager++;
    return true;
  }
  function gewinn(S, x) { S.geld += x; S.verdient += x; S.gesamt += x; }
  // Mehrverdienst durch den nächsten Kauf
  function plus(S, i) { const n = S.n.slice(); n[i]++; return proSek(S, n) - proSek(S); }
  const bereit = S => S.verdient >= ziel(S);
  function befoerdern(S) {
    if (!bereit(S)) return false;
    if (S.c < STUFEN.length - 1) { S.erbe = proSek(S); S.c++; S.n = [1, 0, 1]; S.verdient = 0; }
    else { const g = S.gen + 1, l = S.lager, ges = S.gesamt; Object.assign(S, neu(), { gen: g, lager: l, gesamt: ges, intro: 1 }); }
    return true;
  }
  root.LOGIK = { STUFEN, umrechnen, MEILEN, neu, meilen, naechste, proSek, ziel, lagerMax, stunden, preis, tipp, kannKaufen, kaufen, gewinn, plus, bereit, befoerdern, engpass, bonus };
  if (typeof module !== 'undefined') module.exports = root.LOGIK;
})(typeof window !== 'undefined' ? window : globalThis);

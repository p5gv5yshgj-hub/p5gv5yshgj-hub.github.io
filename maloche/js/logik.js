// Spielregeln von „Maloche“ – reine Rechnung, keine Anzeige.
(function (root) {
  const WACHSTUM = 1.15;                         // jeder Kauf 15 % teurer
  const MEILEN = [25, 50, 100, 150, 200, 250, 300, 400, 500];
  const BASIS = [8, 20, 15];                     // Startpreise: Leute, Werkzeug, Transport
  const TEUER = [10, 13, 17, 21, 25, 28, 30, 30, 30, 30];   // höher = weniger, dafür spürbarere Käufe
  const UMBAU = 120;                             // Sekunden, bis eine neue Aufgabe wirkt
  // Pro Kapitel: s = Größenordnung, ziel = nötiger Verdienst (in s). Berechnet mit tools/balance.js
  const STUFEN = /*STUFEN*/[{"s":1,"ziel":280000},{"s":3400,"ziel":29000000},{"s":340000000,"ziel":200000000},{"s":87000000000000,"ziel":1300000000},{"s":65000000000000000000,"ziel":2300000000},{"s":5.2e+25,"ziel":6500000000},{"s":8.5e+31,"ziel":31000000000},{"s":6.8e+38,"ziel":130000000000},{"s":8.7e+45,"ziel":240000000000},{"s":1.2e+53,"ziel":410000000000}]/*ENDE*/;
  // Größen früherer Versionen, damit alte Spielstände gleich weit bleiben
  const ALT = {
    1: [{"s":1,"ziel":570000},{"s":18000,"ziel":77000},{"s":29000000,"ziel":3000000},{"s":620000000000,"ziel":27000000},{"s":21000000000000000,"ziel":73000000},{"s":870000000000000000000,"ziel":200000000},{"s":4.3e+25,"ziel":350000000},{"s":2.3e+30,"ziel":700000000},{"s":1.7e+35,"ziel":1600000000},{"s":2.2e+40,"ziel":4500000000}],
    2: [{"s":1,"ziel":53000},{"s":450,"ziel":1300000},{"s":3300000,"ziel":9700000},{"s":86000000000,"ziel":34000000},{"s":2800000000000000,"ziel":78000000},{"s":100000000000000000000,"ziel":170000000},{"s":4.2e+24,"ziel":260000000},{"s":1.9e+29,"ziel":520000000},{"s":9.4e+33,"ziel":970000000},{"s":5.1e+38,"ziel":1700000000}]
  };

  // Strecken: 0 links oben, 1 rechts oben, 2 links darunter … Offen ab [Kapitel, Zahl der Leute]
  const OFFEN = [[0, 0], [0, 0], [0, 12], [1, 10], [2, 10], [3, 15], [4, 20], [5, 20]];
  const AB = { abbau: 0, werkstatt: 0, kantine: 1, bahnhof: 1, buero: 2, nacht: 3, taube: 4 };
  const VORARBEITER = ['kalle', 'jupp', 'hilde', 'erna', 'norbert', 'willi', 'gisela', 'murat', 'siggi', 'traudel', 'egon', 'renate'];
  const WEGE = ['arme', 'loren', 'kueche', 'meister', 'floez', 'nacht', 'tauben', 'zocker', 'finger', 'netz', 'frueh', 'vitamin', 'lager', 'spar'];
  const VA_AB = 15;                              // so viele Leute, dann taucht im Kapitel ein Vorarbeiter auf

  const raum = () => ({ t: 'abbau', b: 0, v: null });
  const neu = () => ({ v: 1, bal: 3, c: 0, gen: 0, geld: 0, verdient: 0, n: [0, 0, 1], lager: 0, erbe: 0, gesamt: 0, zeit: Date.now(), intro: 0,
    raeume: [raum(), raum()], va: {}, wege: {}, offen: 0, wahl: null, vf: -1, erklaert: 0 });
  const wuerfel = a => a[Math.floor(root.LOGIK.zufall() * a.length)];

  function umrechnen(S) {
    if (S.bal === 3) return S;
    const a = ALT[S.bal || 1][S.c], n = STUFEN[S.c];
    S.geld *= n.s / a.s; S.erbe *= n.s / a.s; S.verdient *= n.s * n.ziel / (a.s * a.ziel);
    Object.assign(S, { bal: 3, raeume: [raum(), raum()], va: {}, wege: {}, offen: S.c, wahl: null, vf: S.c - 1, erklaert: 0 });
    while (naechsterRaum(S) && raumBereit(S)) S.raeume.push(raum());
    for (let i = 0; i < Math.min(12, S.c + 9 * S.gen); i++) finden(S);
    return S;
  }

  // ---- Wirkung von Strecken, Vorarbeitern und Wegen ----
  const nachbarn = (S, i) => [i ^ 1, i - 2, i + 2].filter(j => j >= 0 && j < S.raeume.length);
  const speicher = new WeakMap();
  const neuRechnen = S => speicher.delete(S);
  function W(S) {
    let w = speicher.get(S); if (w) return w;
    const R = S.raeume, p = k => S.wege[k] || 0, ist = (i, t) => R[i].t === t && !(R[i].b > 0);
    const kraft = i => (1 + (S.va[R[i].v] - 1) / 2) * (1 + p('netz') / 2) * (1 + nachbarn(S, i).filter(j => ist(j, 'buero')).length);
    const hat = (i, v) => R[i].v === v ? kraft(i) : 0;
    const summe = (a, f) => a.reduce((x, i) => x + f(i), 0), alle = R.map((_, i) => i);
    const kant = i => ist(i, 'kantine') ? .5 * (1 + p('kueche') / 2) * (1 + hat(i, 'hilde')) : 0;
    const essen = i => 1 + summe(nachbarn(S, i), kant);
    const werk = i => ist(i, 'werkstatt') ? .5 * (1 + p('meister') / 2) * (1 + hat(i, 'jupp')) * essen(i) : 0;
    const abb = i => ist(i, 'abbau') ? .5 * (1 + p('floez') / 2) * (1 + hat(i, 'kalle')) * essen(i) * (1 + summe(nachbarn(S, i), werk)) : 0;
    const bahn = i => ist(i, 'bahnhof') ? .8 * (1 + hat(i, 'erna')) * essen(i) : 0;
    const neben = i => nachbarn(S, i).filter(j => R[j].v).length;
    w = {
      raum: alle.map(i => ({ abbau: abb, werkstatt: werk, kantine: kant, bahnhof: bahn, buero: () => 1, nacht: () => .5, taube: () => .6 })[R[i].t](i)),
      prod: 1 + summe(alle, abb), trans: (1 + summe(alle, bahn)) * 2 ** p('loren'),
      alles: 1 + .4 * p('arme') + summe(alle, i => hat(i, 'traudel') * .15 * ((i >> 1) + 1) + (neben(i) ? 0 : hat(i, 'egon') * .6) + hat(i, 'renate') * .2 * neben(i)),
      nacht: summe(alle, i => hat(i, 'norbert')) * .5,
      tipp: (1 + 2 * summe(alle, i => hat(i, 'murat'))) * 3 ** p('finger'),
      offline: 1 + .5 * alle.filter(i => ist(i, 'nacht')).length + .75 * p('nacht'),
      taubeOft: 1 + .6 * alle.filter(i => ist(i, 'taube')).length + .4 * p('tauben'), taubeMal: 2 + p('tauben'), taubeZeit: 30 + 15 * summe(alle, i => hat(i, 'willi')),
      chance: Math.min(.8, .5 + .1 * summe(alle, i => hat(i, 'gisela'))), risiko: 1 + p('zocker'),
      preis: .7 ** p('spar') / (1 + .4 * summe(alle, i => hat(i, 'siggi')))
    };
    speicher.set(S, w); return w;
  }
  // Wie viel mehr oder weniger käme rein, wenn Strecke i so eingerichtet wäre? (fertig umgebaut)
  function probe(S, i, was) {
    const T = { ...S, raeume: S.raeume.map(r => ({ ...r })) };
    if (was.t) { T.raeume[i].t = was.t; T.raeume[i].b = 0; }
    if ('v' in was) { T.raeume.forEach(r => { if (r.v === was.v) r.v = null; }); T.raeume[i].v = was.v; }
    return T;
  }
  function einrichten(S, i, t) { const r = S.raeume[i]; if (!r || r.t === t || AB[t] > hoechstes(S)) return false; r.t = t; r.b = UMBAU; neuRechnen(S); return true; }
  function einsetzen(S, i, v) { const war = S.raeume[i].v; S.raeume.forEach(r => { if (r.v === v) r.v = null; }); S.raeume[i].v = war === v ? null : v; neuRechnen(S); }
  function zeitLaeuft(S, sek) { for (const r of S.raeume) if (r.b > 0) { r.b -= sek; if (r.b <= 0) { r.b = 0; neuRechnen(S); } } }
  const hoechstes = S => S.gen ? STUFEN.length : S.c;
  const naechsterRaum = S => OFFEN[S.raeume.length];
  const raumBereit = S => { const o = naechsterRaum(S); return !!o && (S.c > o[0] || (S.c === o[0] && S.n[0] >= o[1])); };
  function raumOeffnen(S) { if (!raumBereit(S)) return false; S.raeume.push(raum()); neuRechnen(S); return true; }
  // Neuer Vorarbeiter oder eine Stufe mehr für einen bekannten
  function finden(S) {
    const fehlt = VORARBEITER.filter(v => !S.va[v]), da = VORARBEITER.filter(v => S.va[v] && S.va[v] < 10);
    let v; if (fehlt.length > 8) v = fehlt[0]; else if (fehlt.length && (root.LOGIK.zufall() < .75 || !da.length)) v = wuerfel(fehlt); else if (da.length) v = wuerfel(da); else return null;
    S.va[v] = (S.va[v] || 0) + 1; neuRechnen(S); return v;
  }
  const vaBereit = S => S.vf < S.c && S.n[0] >= VA_AB;
  function angebot(S) {
    if (S.wahl || !(S.offen > 0)) return S.wahl;
    const topf = WEGE.filter(k => (S.wege[k] || 0) < 2); S.wahl = [];
    while (S.wahl.length < 3) S.wahl.push(topf.splice(Math.floor(root.LOGIK.zufall() * topf.length), 1)[0]);
    return S.wahl;
  }
  function waehlen(S, k) { if (!S.wahl || !S.wahl.includes(k)) return false; S.wege[k] = (S.wege[k] || 0) + 1; S.wahl = null; S.offen--; neuRechnen(S); return true; }

  // ---- Geld ----
  const meilen = n => MEILEN.filter(m => n >= m).length;
  const naechste = n => MEILEN.find(m => m > n);
  const leute = n => n * 2 ** meilen(n);
  const werkzeug = n => (1 + n / 4) * 2 ** meilen(n);
  const transport = n => 1.4 * n * (1 + n / 4) * 4 ** meilen(n);
  const bonus = S => 2 ** S.gen;
  const abbau = (S, n) => leute(n[0]) * werkzeug(n[1]) * W(S).prod;
  const tragen = (S, n) => transport(n[2]) * W(S).trans;
  const engpass = (S, n = S.n) => abbau(S, n) > tragen(S, n);
  const proSek = (S, n = S.n, nacht = 0) => Math.min(abbau(S, n), tragen(S, n)) * STUFEN[S.c].s * bonus(S) * (W(S).alles + nacht * W(S).nacht) + S.erbe;
  const ziel = S => STUFEN[S.c].s * STUFEN[S.c].ziel;
  const lagerMax = S => Math.min(40, 20 * S.gen + 2 * (S.c + 1));
  const stunden = S => 2 + S.lager / 2 + 3 * (S.wege.lager || 0);
  const preis = (S, i) => i === 0 && S.c === 0 && S.n[0] === 0 ? 15 : i < 3
    ? STUFEN[S.c].s * BASIS[i] * TEUER[S.c] * W(S).preis * WACHSTUM ** (S.n[i] - (i === 2 || (i === 0 && S.c > 0) ? 1 : 0))
    : ziel(S) * (lagerMax(S) - S.lager > 1 ? 0.03 : 0.08);
  const tipp = (S, nacht) => (STUFEN[S.c].s * bonus(S) * (S.c ? 0.3 : 1) + 0.15 * proSek(S, S.n, nacht)) * W(S).tipp;
  const kannKaufen = (S, i) => S.geld >= preis(S, i) && (i < 3 || S.lager < lagerMax(S));
  function kaufen(S, i) {
    if (!kannKaufen(S, i)) return false;
    S.geld -= preis(S, i);
    if (i < 3) S.n[i]++; else S.lager++;
    return true;
  }
  function gewinn(S, x) { S.geld += x; S.verdient += x; S.gesamt += x; }
  // Mehrverdienst durch den nächsten Kauf
  function plus(S, i, nacht) { const n = S.n.slice(); n[i]++; return proSek(S, n, nacht) - proSek(S, S.n, nacht); }
  const bereit = S => S.verdient >= ziel(S);
  function befoerdern(S, nacht) {
    if (!bereit(S)) return false;
    if (S.c < STUFEN.length - 1) {
      const f = S.wege.frueh || 0; S.erbe = proSek(S, S.n, nacht); S.c++; S.n = [1 + 9 * f, 5 * f, 1 + 7 * f]; S.verdient = 0; S.offen++;
    } else {
      const { gen, lager, gesamt, va } = S; Object.assign(S, neu(), { gen: gen + 1, lager, gesamt, va, intro: 1, erklaert: 1 });
    }
    neuRechnen(S); return true;
  }
  root.LOGIK = { zufall: Math.random, STUFEN, MEILEN, OFFEN, AB, VORARBEITER, WEGE, UMBAU, W, neu, umrechnen, nachbarn, neuRechnen, probe, einrichten, einsetzen, zeitLaeuft, hoechstes, naechsterRaum, raumBereit, raumOeffnen, finden, vaBereit, angebot, waehlen,
    meilen, naechste, proSek, ziel, lagerMax, stunden, preis, tipp, kannKaufen, kaufen, gewinn, plus, bereit, befoerdern, engpass, bonus };
  if (typeof module !== 'undefined') module.exports = root.LOGIK;
})(typeof window !== 'undefined' ? window : globalThis);

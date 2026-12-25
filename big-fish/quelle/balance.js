const K = require('./kern.js'); const { Match, WERTE, STUFEN } = K;
const UP = JSON.parse(process.argv[3] || '{}'), N = +process.argv[2] || 6, out = [];
for (let c = 0; c < N; c++) {
  const G = K.neueKarriere({ name: 'Test', sn: 'x', ort: 'x', look: {}, staerken: ['t20', 'top', 'dru', 'grp', 'weg'], liga: 9 }, UP); const zeile = [];
  while (G.alter < 45) {
    for (let w = 0; w < 28; w++) {
      if (G.energie >= 75) K.trainieren(G, 1); else if (G.energie > 60) K.trainieren(G, 0);
      if (G.bez.familie < 45 && G.energie > 55) { G.energie -= 10; G.bez.familie += 12; }
      for (const a of K.AUSR) if (G.ausr[a.id] < 10 && G.geld > K.ausrPreis(G.ausr[a.id]) * 1.2) { G.geld -= K.ausrPreis(G.ausr[a.id]); G.ausr[a.id]++; }
      for (const t of K.TRAIN) if (G.tr[t.id] < 10 && G.geld > t.pr(G.tr[t.id]) * 1.4 && (!t.lohn || t.lohn(G.tr[t.id] + 1) < G.team.lohn * .4)) { G.geld -= t.pr(G.tr[t.id]); G.tr[t.id]++; }
      for (; ;) { const b = WERTE.filter(w => G.k[w.id] < 99).sort((a, b) => G.k[a.id] - G.k[b.id])[0]; if (!b || !K.steigern(G, b.id)) break; }
      for (; ;) { const S = K.naechstesSpiel(G); if (S.art === 'frei') { G.freiW = (G.freiW || 0) + 1; break; } const M = new Match(K.meinSpieler(G), K.alsSpieler(S.g), S.o); while (!M.aus) M.aufnahme(); const R = K.nachSpiel(G, S, M); if (R.fertig) break; }
      while (G.angebote.length && G.spons.length < 3) { const a = G.angebote.pop(); G.spons.push(a); }
      K.wocheWeiter(G);
    }
    const st = K.staerke(G), E = K.saisonEnde(G); zeile.push(`${G.alter - 1}:L${E.alt}#${E.platz} ${Math.round(st)} ${G.sst.si}/${G.sst.sp} ø${G.sst.avg.toFixed(0)} R${Math.round(G.ruf)} ${Math.round(G.geld / 1000)}k ${G.sst.titel.join(',')}`);
    K.teamWahl(G, E.angebote.sort((a, b) => b.t - a.t || b.lohn - a.lohn)[0]);
  }
  if (0) console.log(zeile.join('\n') + '\n', JSON.stringify(G.stat), Object.keys(G.med).length, 'Fans', G.fans);
  out.push(G);
}
const f = (g, t) => { const h = g.hist.find(h => h.t >= t); return h ? h.a : '-'; };
console.log('Alter bei Liga 2-7, erster WM-Titel, WM-Titel:'); for (const g of out) console.log([2, 3, 4, 5, 6, 7].map(t => f(g, t)).join(' '), g.hist.find(h => h.titel.includes('Weltmeisterschaft'))?.a || '-', g.stat.titel.wm || 0, 'Medaillen', Object.keys(g.med).length, 'bester Avg', K.besterAvg(g), 'PL', g.stat.titel.pl || 0, 'Duelle', JSON.stringify(g.duell), 'EM', g.stat.titel.em || 0, 'Karte verloren', g.hist.filter((h, i) => h.t === 7 && g.hist[i + 1]?.t === 6).length);

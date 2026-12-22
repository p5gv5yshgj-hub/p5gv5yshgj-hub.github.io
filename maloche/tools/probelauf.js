// Spielt viele Familien automatisch durch und meldet Fehler: node tools/probelauf.js [Anzahl]
global.window = global; for (const f of ['szenen-kindheit', 'szenen-leben', 'szenen-geschichte', 'szenen-beruf', 'szenen-neu', 'regeln']) require('../js/' + f + '.js');
const R = REGELN, N = +process.argv[2] || 300; let leben = 0, alterSum = 0, szenen = 0, jahre = 0, wdh = 0, g0 = 0; const zahl = {}, tode = {}, jobs = {}, alterG0 = [], leer = [];
for (let i = 0; i < N; i++) {
  let S = R.neuesSpiel({ mann: i % 2 === 0 }), vor = {}, schutz = 0;
  while (S.jahr < 2100 && schutz++ < 5000) {
    if (S.phase === 'szene') {
      const z = R.szene(S); if (!z) { S.phase = 'zeit'; continue; }
      if (/[{}\[\]<>«»|]|undefined|NaN/.test(z.text + z.antw.map(a => a.t).join())) throw Error('Platzhalter: ' + z.id + ' ' + z.text);
      zahl[z.id] = (zahl[z.id] || 0) + 1; szenen++; if (!S.gen) { g0++; if (vor[z.id]) wdh++; } vor[z.id] = 1;
      const r = R.antworten(S, z.antw[Math.floor(Math.random() * z.antw.length)].i); if (/[{}\[\]<>«»|]|undefined|NaN/.test(r.text + r.zeig.map(x => x.t).join())) throw Error('Platzhalter: ' + z.id + ' ' + r.text);
    } else if (S.phase === 'zeit') {
      const l = R.zeitListe(S).map(x => x.k).sort(() => Math.random() - .5).slice(0, 2); if (l.length < 2 && R.alter(S) >= 6) leer.push(S.jahr); R.zeitNutzen(S, l).forEach(x => { if (/[{}]/.test(x.text)) throw Error(x.text); });
      if (Math.random() < .2) R.hausKaufen(S); if (Math.random() < .1) R.befoerderungFragen(S); jahre++;
    } else if (S.phase === 'jahr') R.jahrBeginnen(S);
    else if (S.phase === 'tod') {
      leben++; const a = R.alter(S); alterSum += a; if (!S.gen) alterG0.push(a); const n = R.nachruf(S); tode[n.titel] = (tode[n.titel] || 0) + 1; jobs[S.job || '-'] = (jobs[S.job || '-'] || 0) + 1;
      const e = R.erben(S); S = R.weiterAls(S, e[Math.floor(Math.random() * e.length)].id); vor = {};
    }
    if (S.phase === 'zeit' && Math.random() < .004) { const k = R.kinder(S).filter(k => k.lebt && S.jahr - k.geb >= 6); if (k.length) { S = R.weiterAls(S, k[0].id, true); vor = {}; } }
    S = JSON.parse(JSON.stringify(S)); if (!Number.isFinite(S.geld) || Object.values(S.ich).some(v => typeof v === 'number' && !Number.isFinite(v))) throw Error('Zahl kaputt');
  }
  if (schutz >= 5000) throw Error('hängt in ' + S.jahr + ' ' + S.phase);
}
alterG0.sort((a, b) => a - b); const q = p => alterG0[Math.floor(alterG0.length * p)];
console.log(`${N} Familien, ${leben} Leben, Schnitt ${(alterSum / leben).toFixed(0)} Jahre; Gen 1: 10% ${q(.1)}, Mitte ${q(.5)}, 90% ${q(.9)}`);
console.log(`Szenen pro Jahr ab 6: ${(szenen / jahre).toFixed(2)}, pro Leben ${(szenen / leben).toFixed(0)}, Generation 1: ${(g0 / N).toFixed(0)} pro Leben, davon wiederholt ${(wdh / g0 * 100).toFixed(0)} %`);
console.log('Nie gesehen:', SZENEN.filter(z => !zahl[z.id]).map(z => z.id).join(' ') || '–'); console.log('Selten:', Object.entries(zahl).filter(x => x[1] < N * .04).map(x => x.join(':')).join(' ')); console.log(tode); console.log(jobs);

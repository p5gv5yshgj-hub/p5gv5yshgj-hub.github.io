// Spielt viele Familien automatisch durch und meldet Fehler: node tools/probelauf.js [Anzahl]
global.window = global; for (const f of ['szenen-kindheit', 'szenen-leben', 'szenen-geschichte', 'szenen-beruf', 'szenen-neu', 'szenen-bogen', 'szenen-betrieb', 'szenen-zeit', 'szenen-familie', 'szenen-haeuser', 'szenen-unterwelt', 'szenen-ruhm', 'szenen-mehr', 'szenen-weichen', 'kurz', 'regeln', 'systeme', 'zwischenzeit', 'nahe', 'folgen', 'saga']) require('../js/' + f + '.js');
// Benutzt die Zusatzsysteme zufällig, aber plausibel, und sammelt Zahlen dazu
const Z = { streit: {}, streitN: 0, erbfaelle: 0, u: { leise: [0, 0, 0], laut: [0, 0, 0] }, rang: {}, knast: 0, haeuser: {}, geheim: {}, ruhm: {}, fort: 0, heim: 0, miete: 0, mieteN: 0 };
function systeme(S) {
  const r = Math.random, P = S.politik || (S.politik = r() < .5 ? 'leise' : 'laut'); if (S.knast) { Z.knast++; return; }
  if (r() < .25) { const l = SYS.markt(S); if (l.length && S.geld > SYS.immoWert(S, l[0]) * 1.5) SYS.immoKaufen(S, 0); } (S.immo || []).forEach((h, i) => { if (h.z < 45 && r() < .5) SYS.immoRenovieren(S, i); h.m = 'fair'; if (r() < .01) SYS.mieterWechsel(S, i); }); if (S.immo && S.immo.length) { Z.miete += (S.mieten || 0) / R.fak(S.jahr); Z.mieteN += S.immo.length; if (r() < .01) SYS.immoVerkaufen(S, 0); }
  if (!S.testament && R.alter(S) > 50 && r() < .1) { const k = R.kinder(S).filter(k => k.lebt && !k.fort); if (k.length > 1) SYS.testament(S, ['gleich', 'lieb', 'firma', 'tier'][Math.floor(r() * 4)], k[0].id); }
  for (const g of (S.geh || []).slice()) if (r() < .05) (r() < .5 ? SYS.beichten : SYS.vertuschen)(S, g.k); if (S.ruhm && r() < .7) SYS.ruhmTun(S, ['auftritt', 'presse', 'skandal', 'fans'][Math.floor(r() * 4)]);
  const U = S.unter; if (U && !U.ruht) { U.art = P === 'leise' ? 'leise' : 'gross'; SYS.crewDazu(S); for (const k of ['stollen', 'amt', 'tuer', 'tarn', 'spaeh', 'halle']) if (r() < (P === 'leise' ? .4 : .1) && S.geld > SYS.bauPreis(S, k) * 1.2) SYS.bauen(S, k); for (const k in SYS.GESCHAEFT) { const G = SYS.GESCHAEFT[k]; if (S.jahr >= G[3] && S.jahr <= G[4] && U.rang >= G[5] && r() < .2 && S.geld > SYS.geschPreis(S, k) * 1.3) SYS.geschaeft(S, k); } const n = P === 'leise' ? (U.h < 16 && r() < .5 ? 1 : 0) : 2; for (let i = 0; i < n; i++) { const d = SYS.dingListe(S); if (d.length) SYS.ding(S, d[0].i); } }
}
function bilanz(S) { const U = S.unter; if (S.f.ganove !== undefined) { const q = Z.u[S.politik] || Z.u.leise; q[0]++; if (S.f.gesessen === undefined) q[1]++; q[2] += Math.max(0, U && !U.ruht ? U.rang : 0); } if (S.ruhm) { const b = SYS.bekannt({ ruhm: { wert: S.ruhm.hoch } }); Z.ruhm[b] = (Z.ruhm[b] || 0) + 1; } Z.haeuser[(S.immo || []).length] = (Z.haeuser[(S.immo || []).length] || 0) + 1; for (const k of R.kinder(S)) if (k.weggelaufen) { Z.fort++; if (!k.fort) Z.heim++; } }
const R = REGELN, N = +process.argv[2] || 300; const fz = { jahre: 0, max: 0, st: {}, gen: 0, minus: 0 }, tr = { n: 0, wahr: 0, aus: 0 }, bog = {}; let leben = 0, alterSum = 0, szenen = 0, jahre = 0, wdh = 0, g0 = 0; const zahl = {}, tode = {}, jobs = {}, alterG0 = [], leer = [];
for (let i = 0; i < N; i++) {
  let S = R.neuesSpiel({ mann: i % 2 === 0, jahr: i % 4 ? 1890 : 1890 + Math.floor(Math.random() * 136), geschwister: i % 5 ? undefined : 0, art: ['stur', 'witzig'] }), vor = {}, schutz = 0;
  while (S.jahr < 2100 && schutz++ < 5000) {
    if (S.phase === 'szene') {
      const z = R.szene(S); if (!z) { S.phase = 'zeit'; continue; }
      if (/[{}\[\]<>«»|]|undefined|NaN/.test(z.text + z.antw.map(a => a.t).join())) throw Error('Platzhalter: ' + z.id + ' ' + z.text);
      zahl[z.id] = (zahl[z.id] || 0) + 1; if (z.blitz) Z.blitz = (Z.blitz || 0) + 1; for (const x of S.neu || []) { if (/[{}‹›|]|undefined/.test(x.t)) throw Error('Zwischenzeit: ' + x.t); if (x.j === S.jahr && !x.gz) { Z.neu = (Z.neu || 0) + 1; x.gz = 1; } } szenen++; if (!S.gen) { g0++; if (vor[z.id]) wdh++; } vor[z.id] = 1;
      if (z.id.startsWith('ende_') || z.id.startsWith('auf_')) { const o = z.id.startsWith('ende_') ? Z.streit : Z.geheim, k = z.id.split('_')[1].replace(/\d/, ''); o[k] = (o[k] || 0) + 1; } const r = R.antworten(S, z.antw[Math.floor(Math.random() * z.antw.length)].i); if (/[{}\[\]<>«»|]|undefined|NaN/.test(r.text + r.zeig.map(x => x.t).join())) throw Error('Platzhalter: ' + z.id + ' ' + r.text);
    } else if (S.phase === 'zeit') {
      const l = R.zeitListe(S).map(x => x.k).sort(() => Math.random() - .5).slice(0, 2); if (l.length < 2 && R.alter(S) >= 6) leer.push(S.jahr); R.zeitNutzen(S, l).forEach(x => { if (/[{}]/.test(x.text)) throw Error(x.text); });
      if (Math.random() < .2) R.hausKaufen(S); if (S.firma) { const F = S.firma; F.plan = F.ruf > 55 ? 'solide' : 'gas'; R.firmaAusbauen(S); if (Math.random() < .3) { const t = R.teamKandidaten(S); if (t.length) R.teamWechsel(S, t[0].id); } fz.jahre++; fz.max = Math.max(fz.max, F.stufe); fz.st[F.stufe] = (fz.st[F.stufe] || 0) + 1; fz.gen = Math.max(fz.gen, F.gen); if (F.letzter < 0) fz.minus++; } else if (R.alter(S) > 20 && Math.random() < .04) { const k = R.firmaSorten(S); R.firmaGruenden(S, k[Math.floor(Math.random() * k.length)], Math.random() < .6); } if (Math.random() < .1) R.befoerderungFragen(S); jahre++; systeme(S);
    } else if (S.phase === 'ende') { SAGA.auswerten(S); S.frei = 1; S.phase = 'jahr'; } else if (S.phase === 'jahr') { if (S.kapKarte) FOLGEN.kapitelWaehlen(S, S.kapKarte.ziele[0], S.kapKarte.alt && S.kapKarte.alt.lohn && S.kapKarte.alt.lohn[0]); R.jahrBeginnen(S); }
    else if (S.phase === 'tod') {
      leben++; const a = R.alter(S); alterSum += a; if (!S.gen) alterG0.push(a); const n = R.nachruf(S); tode[n.titel] = (tode[n.titel] || 0) + 1; jobs[S.job || '-'] = (jobs[S.job || '-'] || 0) + 1;
      if (S.traum) { tr.n++; if (S.traum.wahr) tr.wahr++; if (S.traum.aus) tr.aus++; } (S.fertig || []).forEach(b => bog[b] = (bog[b] || 0) + 1);
      bilanz(S); const gs = R.kinder(S).filter(k => k.lebt).length > 1; const e = R.erben(S); S = R.weiterAls(S, e[Math.floor(Math.random() * e.length)].id); vor = {}; if (gs) Z.erbfaelle++; if (S.streit) Z.streitN++;
    }
    if (S.phase === 'zeit' && Math.random() < .004) { const k = R.kinder(S).filter(k => k.lebt && S.jahr - k.geb >= 6); if (k.length) { S = R.weiterAls(S, k[0].id, true); vor = {}; } }
    if (S.frag) { Z.worte = (Z.worte || 0) + 1; NAHE.wortSetzen(S, Math.random() < .5 ? 'Karl {x} <b>' : ''); } if (S.innen) { Z.denk = (Z.denk || 0) + 1; if (/[{}|]|undefined/.test(S.innen)) throw Error(S.innen); } S = JSON.parse(JSON.stringify(S)); if (!Number.isFinite(S.geld) || Object.values(S.ich).some(v => typeof v === 'number' && !Number.isFinite(v))) throw Error('Zahl kaputt');
  }
  if (schutz >= 5000) throw Error('hängt in ' + S.jahr + ' ' + S.phase);
}
alterG0.sort((a, b) => a - b); const q = p => alterG0[Math.floor(alterG0.length * p)];
console.log(`${N} Familien, ${leben} Leben, Schnitt ${(alterSum / leben).toFixed(0)} Jahre; Gen 1: 10% ${q(.1)}, Mitte ${q(.5)}, 90% ${q(.9)}`);
console.log(`Szenen pro Jahr ab 6: ${(szenen / jahre).toFixed(2)}, pro Leben ${(szenen / leben).toFixed(0)}, Generation 1: ${(g0 / N).toFixed(0)} pro Leben, davon wiederholt ${(wdh / g0 * 100).toFixed(0)} %`);
console.log('Nie gesehen:', SZENEN.filter(z => !zahl[z.id]).map(z => z.id).join(' ') || '–'); console.log('Selten:', Object.entries(zahl).filter(x => x[1] < N * .04).map(x => x.join(':')).join(' ')); console.log(tode); console.log(jobs);

console.log('Betriebe', fz); console.log('Träume', tr); console.log('Beendete Geschichten', bog);

console.log('Erbfälle mit Geschwistern', Z.erbfaelle, 'davon Streit', Z.streitN, Z.streit); for (const k in Z.u) { const q = Z.u[k]; console.log(`Ganoven ${k}: ${q[0]}, nie im Knast ${Math.round(q[1] / q[0] * 100)} %, Rang am Ende ${(q[2] / q[0]).toFixed(1)}`); } console.log('Knastjahre', Z.knast, 'Häuser am Ende', Z.haeuser, 'Miete je Haus und Jahr (Mark 1900)', (Z.miete / Z.mieteN).toFixed(0)); console.log('Aufgeflogen', Z.geheim, 'Ruhm', Z.ruhm, 'Weggelaufen', Z.fort, 'davon zurück', Z.heim);
console.log('Meldungen pro Leben', (Z.neu / leben).toFixed(0), 'kurze Momente pro Leben', (Z.blitz / leben).toFixed(1));
console.log('Eigene Worte pro Leben', (Z.worte / leben).toFixed(1), 'Gedanken pro Leben', (Z.denk / leben / 2).toFixed(0), 'Rückblicke pro Leben', ((zahl.rueck || 0) / leben).toFixed(1));

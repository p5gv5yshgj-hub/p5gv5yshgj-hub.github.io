// Spielt automatisch wie ein normaler Spieler: Aufträge und Wunschblasen folgen, sonst Häuser und Viertel bauen.
import * as Y from '../sim.js'; const { N, NN, I, BAU } = Y;
export function spiele(seed, monate, laut, jeMonat = 1) {
  const S = Y.neu('Probe', seed), log = []; let st = 1;
  const setz = (t, nah) => { if (!Y.frei(S, t) || S.geld < Y.kosten(S, t)) return 0; if (BAU[t].zone) { let b = -1, w = -1e9; for (let k = 0; k < NN; k++) if (Y.freiesFeld(S, k)) { const x = k % N, z = k / N | 0; let s = -Math.hypot(x - 29, z - 23); if (t === 'fabrik') { s = x * .6 - Math.abs(z - 24) * .2; } if (t === 'haus') s -= S._.poll[k] * 40; if (s > w) { w = s; b = k; } } return b >= 0 ? Y.baue(S, t, b % N, b / N | 0).ok : erweitere() || ausbau(BAU[t].zone); } const p = Y.besterPlatz(S, t, nah); return p ? Y.baue(S, t, ...p).ok : erweitere(); };
  const erweitere = () => { const L = Y.viertel(S).sort((a, b) => b.land - a.land || Math.hypot(a.x - 27, a.z - 21) - Math.hypot(b.x - 27, b.z - 21)); return L.length && Y.neuesViertel(S, L[0].a, L[0].b); };
  const ausbau = z0 => { for (const l of [1, 2]) for (let k = 0; k < NN; k++) if (S.lvl[k] === l && (!z0 || S.zone[k] === z0)) { let L = Y.ausbauListe(S, k, true); if (S.geld < Y.ausbauPreis(S, L) * 1.5) L = Y.ausbauListe(S, k, false); if (L.length && S.geld > Y.ausbauPreis(S, L) * 1.5) return Y.baueAus(S, L); } return 0; };
  for (let m = 1; m <= monate; m++) {
    Y.monat(S); const A = S._; for (let n = 0; n < S.auf.length; n++) if (Y.abholen(S, n)) n = -1; Y.nachlegen(S); for (const k of [...S.muenzen]) if (m % 2) Y.sammle(S, k); if (S.brand) Y.loesche(S);
    if (S.akte) { const o = Y.optionen(S); Y.entscheide(S, o[0].laune > o[1].laune && S.geld + o[0].geld > 100 ? o[0] : o[1]); } if (S.wahl) { const w = Y.waehle(S); log.push(`m${m} Wahl ${w.p}`); }
    for (let q = 0; q < jeMonat; q++) { const w = Y.wuensche(S)[0]; let ok = 0; if (w?.t === 'stau') ok = Y.verbreitere(S, Y.strassenZug(S, w.k)); else if (w) ok = setz(w.t, w.k); if (w && !ok && w.s > 4) break; if (!ok) { const u = Y.auftrag(S.auf[0]); ok = BAU[u.tun] && !Y.stand(S, S.auf[0]).ok && setz(u.tun); } if (!ok) { let f = 0; for (let k = 0; k < NN; k++) f += Y.freiesFeld(S, k); ok = f < 3 ? erweitere() || ausbau() : S.stufe > 4 && q % 2 ? ausbau() : A.leer > .1 ? setz('haus') : A.alq > 0 ? setz(Y.frei(S, 'fabrik') && m % 2 ? 'fabrik' : 'laden') : setz('haus'); } if (!ok) break; }
    while (st < S.stufe) log.push(`m${m} St${++st}`); S._stufen = null;
    if (laut && (m % 100 === 0 || m === 50 || m === 15 || m === 30)) console.log(`s${seed} m${m} (${(m * 4 / 60).toFixed(0)} min) St ${S.stufe} einw ${S.einw | 0} geld ${S.geld | 0} saldo ${A.saldo | 0} zust ${A.zust | 0} stau ${A.stau.toFixed(2)} alq ${A.alq.toFixed(2)} leer ${A.leer.toFixed(2)} strom ${A.strom}/${A.stromB.toFixed(1)} viertel ${S.z.viertel || 0} Auftrag „${Y.auftrag(S.auf[0]).t}“ Wunsch ${Y.wuensche(S).map(w => w.t)}`);
  }
  if (laut) console.log(log.join(' | ')); return S;
}
if (globalThis.process?.argv[1]?.endsWith('probe.mjs')) for (const s of [1, 7]) { const t = performance.now(), S = spiele(s, 1000, 1); console.log('ms je Monat', ((performance.now() - t) / 1000).toFixed(1)); Y.auspacken(Y.packen(S)); }

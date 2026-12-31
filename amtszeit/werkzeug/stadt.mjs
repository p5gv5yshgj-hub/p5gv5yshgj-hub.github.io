// Baut eine geplante Stadt mit viel Geld auf, um Obergrenzen, Verkehr und Optik zu prüfen.
import * as Y from '../sim.js'; const { N, I } = Y;
export function stadt(seed = 7, monate = 150, laut) {
  const S = Y.neu('Lindenfurt', seed); S.geld = 1e6; const linie = (a, ...s) => { for (const [X, Z] of Y.weg(...s)) Y.macheLinie(S, a, [[X, Z]]); };
  const bau = (t, x0, z0) => { let b = null; for (let z = 0; z < N; z++) for (let x = 0; x < N; x++) { const d = Math.hypot(x - x0, z - z0); if (b && d >= b[0]) continue; const p = Y.pruefeBau(S, t, x, z); if (p.ok && !p.w) b = [d, x, z]; } if (b) Y.baue(S, t, b[1], b[2]); else if (laut) console.log('kein Platz', t); };
  for (const x of [21, 26, 31, 36, 41, 46]) linie('s1', x, 3, x, 45); for (const z of [4, 9, 14, 19, 29, 34, 39, 44]) linie('s1', 18, z, 47, z); for (const x of [31, 41]) linie('s2', x, 3, x, 45); for (const z of [14, 34]) linie('s2', 8, z, 47, z); linie('s1', 8, 14, 8, 34); linie('s1', 4, 10, 4, 38); linie('s1', 4, 14, 8, 14); linie('s1', 4, 34, 8, 34);
  for (const z of [6, 40, 20]) { bau('wasser', 14, z); bau('wasser', 14, z + 3); } bau('gas', 44, 2); bau('gas', 4, 30); bau('gas', 4, 34); bau('solar', 45, 42); bau('wind', 47, 6);
  for (const [x, z] of [[24, 11], [34, 17], [38, 36], [28, 31], [40, 7], [24, 41]]) { bau('grund', x, z); bau('arzt', x + 2, z + 1); } for (const [x, z] of [[29, 12], [33, 37]]) { bau('gesamt', x, z); bau('polizei', x + 4, z); bau('feuer', x - 4, z + 2); bau('bus', x, z + 5); bau('stadtpark', x + 6, z + 2); } bau('klinik', 38, 30); bau('theater', 33, 21); bau('sport', 28, 41); bau('sport', 38, 11); 
  for (const x of [23, 28, 33, 38, 43]) for (const z of [6, 11, 16, 21, 27, 32, 36, 41]) bau('park', x, z);
  bau('stadion', 43, 21);
  Y.macheLinie(S, 'z2', Y.flaeche(24, 20, 38, 28)); Y.macheLinie(S, 'z3', Y.flaeche(0, 8, 9, 40)); Y.macheLinie(S, 'z1', Y.flaeche(17, 2, 47, 46));
  const R = []; for (let m = 0; m < monate; m++) { S.geld = 1e6; const ms = performance.now(); Y.monat(S); for (const a of [...S.akten]) Y.entscheide(S, a.id, 0); if (laut && m % 25 === 24) { const A = S._, l = [0, 0, 0, 0]; S.lvl.forEach(v => l[v]++); console.log(`m${S.monat} einw ${S.einw | 0} jobs ${A.jobs | 0} saldo ${A.saldo | 0} zust ${A.zust | 0} zuf ${A.zufM | 0} stau ${A.stau.toFixed(2)} alq ${A.alq.toFixed(2)} max ${Math.max(...A.last) | 0} n ${[A.nR, A.nG, A.nI].map(v => v.toFixed(1))} lvl ${l} strom ${A.strom}/${A.stromB | 0} wasser ${A.wasser}/${A.wasserB | 0} ${(performance.now() - ms).toFixed(0)}ms`, Object.entries(A.gr).map(([k, v]) => k + (v | 0)).join(' '), Object.entries(A.haus).map(([k, v]) => k + (v | 0)).join(' ')); } }
  return S;
}
if (globalThis.process?.argv[1]?.endsWith('stadt.mjs')) stadt(7, 200, 1);

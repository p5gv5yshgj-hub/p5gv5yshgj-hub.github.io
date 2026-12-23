// Abwechslung über alle Runden: merkt sich (unabhängig vom Spielstand), welche Szene in welcher Runde dran war, und lost pro Leben aus, wat überhaupt kommen darf.
(function (root) {
  const R = root.REGELN, meta = () => root.SAGA.meta(), rnd = () => R.zufall();
  // Früher feste Punkte. Zahl = Chance pro Leben. Wat hier nich steht, kommt wie gehabt.
  const LOS = {
    kartenlegen: .45, ziege: .3, zeitbild: .4, bonbon: .6, protz: .65, n_wunsch: .45, ommageheimnis: .55, aepfel: .45, fensterschuss: .45, zeitkapsel: .45, n_brief: .45, la_hund: .4, schicksalspaet: .6, n_motto: .5, n_enkel: .55, vfl_start: 1, traumwahl: 1, u_rein1: 1, v_baum: .8, v_schrebergarten: .8, v_bad: .8, v_kino: .8, v_denkmal: .8, v_siedlung: .85,
    protzangebot: .5, protzangebot2: .5, protzalt: .55, gruenden: .6, w_schluessel: .5, schutzgeld: .7, testament2: .65, la_baustelle: .55, m_nobelpreis: .5, persilschein: .65, schwarzmarkt: .6, truemmerladen: .65,
    radbod: .55, streik1905: .75, revolution: .7, inflation: .75, steckrueben: .75, waehrung: .6, wm54: .6, gastarbeiter: .55, opel: .5, uni: .4, mondlandung: .5, strukturwandel: .6, letztezeche: .7, oelkrise: .5, tschernobyl: .5, mauerfall: .65, smog: .4, internet: .5, euro: .5, sommermaerchen: .55, prosper: .6, opelende: .6, corona: .75, kriegsende: .8, bomben: .85, zwangsarbeiter: .8,
    zukunft1: .55, zukunft2: .55, vh_fusion: .8, vh_finale68: .65, vh_stadion79: .6, vh_finale88: .6, vh_abstieg93: .7, vh_uefa: .7, vh_luettich: .5, vh_abstieg10: .6, vh_abstieg25: .75,
    bogen_rothut: .45, bogen_taube: .45, bogen_stollending: .45, bogen_republik: .55, bogen_tresor: .6, bogen_briefe: .6, bogen_doppel: .6, bogen_fehde: .55
  };
  // Vor wie vielen Runden war dat zuletzt dran? 99 = noch nie
  function vorher(S, id) { const r = (meta().sehn || {})[id]; if (r === undefined || S.lauf === undefined || r >= S.lauf) return 99; return S.lauf - r; }
  const faktor = (S, id) => [1, .1, .3, .6][vorher(S, id)] || 1;
  // z: Szene, damit der Zeitpunkt auch mal später liegt (höchstens acht Jahre)
  function raus(S, id, z) {
    const p = LOS[id]; if (p === undefined) return false; const L = S.los || (S.los = {});
    if (L[id] === undefined) L[id] = rnd() < p * (p < 1 && [1, .5, .8][Math.min(vorher(S, id), vorher(S, 'gr:' + id))] || 1) ? 1 + rnd() : 0; if (!L[id]) return true;
    if (!z || !z.a || (z.j && z.j[1] - z.j[0] < 9)) return false; return S.jahr - S.ich.geb < Math.floor(z.a[0] + (L[id] - 1) * Math.min(9, (z.a[1] - z.a[0]) * .6));
  }
  function merken(S, id) { const m = meta(); (m.sehn = m.sehn || {})[id] = S.lauf || 0; root.SAGA.merken(); }
  function start(S) { const m = meta(); S.lauf = m.lauf = (m.lauf || 0) + 1; root.SAGA.merken(); }
  // Alter Spielstand: wat die Familie schon erlebt hat, zählt als gesehen
  function altbestand(S) { if (!S || S.lauf !== undefined) return; const m = meta(); S.lauf = m.lauf = (m.lauf || 0) + 1; m.sehn = m.sehn || {}; for (const k of Object.keys({ ...S.alt, ...S.gesehen })) if (k.endsWith('*')) m.sehn[k.slice(0, -1)] = S.lauf; else if (/^bogen_/.test(k)) m.sehn[k] = S.lauf; root.SAGA.merken(); }

  // ---- VfL ----
  const TICKER = [[1948, 2026, 'Der VfL hat gewonnen. Du grüßt heute Leute, die du gar nich leiden kannst.'], [1948, 2026, 'Der VfL hat verloren. Dat Essen schmeckt nach Pappe. Et war auch vorher schon Pappe.'], [1948, 2026, '0:0 bei Regen. Du erzählst drei Tage lang davon.'], [1955, 2026, 'Du hast im Schlaf „Abseits!“ gebrüllt. Dat halbe Haus hat widersprochen.'], [1965, 2026, 'Der VfL schießt in der Nachspielzeit dat 1:0. Die Nachbarn ham die Polizei gerufen. Die Polizei hat mitgejubelt.'], [1971, 2026, 'Rechenschieber raus: Wenn die einen verlieren und die andern Unentschieden spielen, bleibt der VfL drin. Du kannst dat im Schlaf.'], [1950, 2026, 'Neue Saison, neue Hoffnung. Sie hält bis September.'], [1979, 2026, 'Dein Sitz im Ruhrstadion quietscht. Du hast ihm nen Namen gegeben. Er heißt Uwe.'], [1948, 2026, 'Du hast den Dackel vom Nachbarn blau-weiß gestrichen. Er geht getz aufrechter.'], [1985, 2026, 'Du hast dein Horoskop gelesen und dann dat vom VfL. Beide müssen kämpfen.']];
  function vflJahr(S, neu) { if (S.f.vfl === undefined || S.knast || rnd() > .13) return; const g = S.vflt || (S.vflt = {}), l = TICKER.map((x, i) => i).filter(i => S.jahr >= TICKER[i][0] && S.jahr <= TICKER[i][1] && !(g[i] > S.jahr - 40)); if (!l.length) return; const i = l[Math.floor(rnd() * l.length)]; g[i] = S.jahr; neu.push(['💙', TICKER[i][2]]); }
  function wirke(S, w, z) {
    const m = w.match(/^vfl\.(\w+)$/); if (!m) return false; const k = S.figs[S.fokus];
    if (m[1] === 'ja') { delete S.f.schalke; S.f.vfl = S.jahr; if (S.fam.vfl === undefined) S.fam.vfl = S.jahr; S.chron.push({ j: S.jahr, t: `${S.ich.name} wird blau-weiß. Für immer.`, gold: 1 }); z('💙 Dein Verein, ein Leben lang', true); }
    else if (m[1] === 'schalkich') { S.f.schalke = S.jahr; z('Königsblau. In Bochum', false); }
    else if (k) { if (m[1] === 'kind') { k.vfl = S.jahr; z(`💙 ${k.name} is dabei`, true); } else if (m[1] === 'schalke') { k.vfl = 's04'; z(`${k.name} is getz Schalker`, false); } else k.vfl = 'nix'; }
    return true;
  }
  const nachSzene = (S, z) => { if (/^v[fh]_/.test(z.id)) S.vflz = (S.vflz || 0) + 1; };
  function erbe(S, N, k) { for (const x of ['lauf', 'vflz', 'vflt', 'bau', 'bauP']) if (S[x] !== undefined) N[x] = S[x]; if (typeof k.vfl === 'number') N.f.vfl = k.vfl; else if (k.vfl === 's04') N.f.schalke = N.jahr; }
  root.WECHSEL = { LOS, vorher, faktor, raus, merken, start, altbestand, wirke, vflJahr, nachSzene, erbe };
})(typeof window !== 'undefined' ? window : globalThis);

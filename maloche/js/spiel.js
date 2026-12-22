// Verbindet Regeln, Texte und Bild. ?turbo in der Adresse = 60-faches Tempo mit eigenem Spielstand (zum Testen).
(function () {
  const L = LOGIK, T = TEXTE, Z = SZENE, $ = s => document.querySelector(s);
  const TURBO = /[?&]turbo/.test(location.search), TEMPO = TURBO ? 60 : 1;
  const KEY = TURBO ? 'maloche_turbo_v1' : 'maloche_save_v1';
  const gueltig = d => d && d.v === 1 && Array.isArray(d.n) && d.n.length === 3 && [d.c, d.gen, d.geld, d.verdient, d.lager, d.erbe, d.zeit, ...d.n].every(Number.isFinite) && d.c >= 0 && d.c < L.STUFEN.length;
  const lesen = k => { try { const d = JSON.parse(localStorage.getItem(k)); return gueltig(d) ? L.umrechnen(d) : null; } catch (e) { return null; } };
  let S = Object.assign(L.neu(), lesen(KEY) || lesen(KEY + '_bak') || {});
  const sichern = () => { S.zeit = Date.now(); try { const alt = localStorage.getItem(KEY); if (alt) localStorage.setItem(KEY + '_bak', alt); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

  const EIN = ['Mio', 'Mrd', 'Bio', 'Brd', 'Trio', 'Trd', 'Quadrio', 'Quadrd', 'Quintio', 'Quintrd', 'Sextio', 'Sextrd', 'Septio', 'Septrd', 'Oktio', 'Oktrd', 'Nonio', 'Nonrd'];
  function zahl(v) {
    if (v < 1e6) return v < 10 && v % 1 > .05 ? v.toFixed(1).replace('.', ',') : Math.floor(v + 1e-9).toLocaleString('de-DE');
    let e = Math.floor(Math.log10(v) / 3 + 1e-9); if (e - 2 >= EIN.length) return v.toExponential(2).replace('.', ',').replace('e+', ' · 10^');
    const m = v / 1000 ** e, st = m >= 100 ? 0 : m >= 10 ? 1 : 2, f = 10 ** st;
    return (Math.floor(m * f + 1e-6) / f).toFixed(st).replace('.', ',') + ' ' + EIN[e - 2];
  }
  const dauer = s => s < 90 ? Math.ceil(s) + ' Sek.' : s < 5400 ? Math.round(s / 60) + ' Min.' : s < 172800 ? (s / 3600).toFixed(1).replace('.', ',') + ' Std.' : Math.round(s / 86400) + ' Tage';
  const wahl = a => a[Math.floor(Math.random() * a.length)];
  const name = g => T.namen[g % T.namen.length];
  const kap = () => T.kapitel[S.c];
  const text = (el, t) => { if (el.textContent !== t) el.textContent = t; };

  let doppelt = 0, kaputt = 0, naechsteTaube = 35, naechstesEreignis = 100, naechsterSpruch = 6, blaseZeit = 0, meldung = 0, oben = 0;
  const faktor = () => (doppelt > 0 ? 2 : 1) * (kaputt > 0 ? .5 : 1);
  const einkommen = () => L.proSek(S) * faktor();
  const minBonus = () => L.STUFEN[S.c].s * L.bonus(S) * 15;

  // Karte (Start, Beförderung, Rückkehr)
  let weiter = null;
  function karte(klein, titel, inhalt, knopf, dann, k = S.c) {
    const c = $('#karte canvas'), x = c.getContext('2d'), f = Z.K[k];
    const g = x.createLinearGradient(0, 0, 0, 240); g.addColorStop(0, f.h[0]); g.addColorStop(1, f.h[1]); x.fillStyle = g; x.fillRect(0, 0, 280, 240);
    x.fillStyle = 'rgba(255,255,255,.13)'; for (let i = 0; i < 12; i++) { const w = i * Math.PI / 6; x.beginPath(); x.moveTo(140, 130); x.arc(140, 130, 240, w, w + .26); x.fill(); }
    x.fillStyle = f.e; x.fillRect(0, 184, 280, 60); Z.kumpel(x, 132, 188, 2.9, 1, 1.2, k, false);
    text($('#karte small'), klein); text($('#karte h1'), titel); text($('#karte button'), knopf);
    const p = $('#karte p'); p.textContent = ''; inhalt.split('**').forEach((t, i) => { const e = document.createElement(i % 2 ? 'strong' : 'span'); e.textContent = t; p.append(e); });
    weiter = dann || (() => {}); $('#karte').hidden = false; $('#karte button').focus({ preventScroll: true });
  }
  $('#karte button').onclick = () => { $('#karte').hidden = true; const w = weiter; weiter = null; w && w(); sichern(); };
  const offen = () => !$('#karte').hidden;

  function begruessen() {
    const t = S.gen ? T.erbe : T.start, w = { name: name(S.gen), alt: name(S.gen + 9), bonus: zahl(L.bonus(S)) };
    const f = s => s.replace(/\{(\w+)\}/g, (_, k) => w[k]);
    karte(S.gen ? `Generation ${S.gen + 1}` : 'Maloche', f(t[0]), f(t[1]), t[2], () => { S.intro = 2; });
  }

  // Abwesenheit
  function nachholen() {
    const weg = Math.max(0, (Date.now() - S.zeit) / 1000) * TEMPO, max = L.stunden(S) * 3600, zeit = Math.min(weg, max);
    S.zeit = Date.now();
    const plus = L.proSek(S) * zeit;
    if (!(plus > 0)) return;
    L.gewinn(S, plus);
    if (weg >= 60 * TEMPO && !offen()) karte('Du warst ' + dauer(weg) + ' weg', '+' + zahl(plus) + ' Kohle',
      weg > max ? `Deine Leute ham ${dauer(max)} malocht, dann war dat Lager voll. Bau „${kap().knopf[3][1]}“ aus, dann geht da mehr.` : 'Deine Leute ham einfach weitermalocht. Stark, oder?', 'Einsacken');
  }

  // Knöpfe
  const nav = $('#knoepfe'), K = [];
  for (let i = 0; i < 4; i++) {
    const b = document.createElement('button'); b.className = 'k'; b.innerHTML = '<u></u><b></b><span></span><em></em><i></i>'; nav.append(b);
    K.push({ b, u: b.children[0], n: b.children[1], s: b.children[2], p: b.children[3], m: b.children[4] });
    let halt = 0;
    const kauf = () => {
      if (offen()) return false;
      const vor = i < 3 ? L.meilen(S.n[i]) : 0; if (!L.kaufen(S, i)) return false;
      if (i < 3 && L.meilen(S.n[i]) > vor) melden(`Stufe ${S.n[i]}: ${kap().knopf[i][1]} ×${i === 2 ? 4 : 2}!`);
      zeigen(); return true;
    };
    const stopp = () => { clearTimeout(halt); halt = 0; };
    const serie = () => { halt = kauf() ? setTimeout(serie, 85) : 0; };
    b.addEventListener('pointerdown', e => { if (e.button) return; stopp(); if (kauf()) halt = setTimeout(serie, 380); });
    for (const e of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(e, stopp);
    b.addEventListener('click', e => { if (e.detail === 0) kauf(); });
  }
  addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('gesturestart', e => e.preventDefault());

  function melden(t, mies) { const l = $('#lage'); l.className = mies ? 'mies' : ''; l.textContent = t; l.hidden = false; meldung = 2.4; }

  $('#hoch').onclick = () => {
    if (offen()) return;
    if (!L.bereit(S)) { sagen('Erst ma malochen, dann befördern!'); return; }
    ereignisWeg(); doppelt = kaputt = 0;
    if (S.c === L.STUFEN.length - 1) {
      const f = s => s.replace('{name}', name(S.gen)).replace('{neu}', name(S.gen + 1));
      karte('Et is geschafft', f(T.rente[0]), f(T.rente[1]), T.rente[2], () => { L.befoerdern(S); Z.stellen(S.c, 0); begruessen(); });
      return;
    }
    L.befoerdern(S); Z.stellen(S.c, S.n[0]); zeigen(); sichern();
    const k = kap(); karte('Befördert: ' + k.rang, k.titel, k.text, 'Glück auf!');
  };

  // Tippen auf den Schacht
  $('#szene').addEventListener('pointerdown', e => {
    if (offen()) return;
    const r = e.currentTarget.getBoundingClientRect(), a = e.clientX - r.left, b = e.clientY - r.top;
    if (Z.taubeTreffer(a, b)) { doppelt = 30; melden('Brieftaube! 30 Sek. doppelte Kohle'); return; }
    const g = L.tipp(S) * faktor(); L.gewinn(S, g); Z.ruck(); Z.splitter(a, b, 5); Z.zahl(a, b - 12, '+' + zahl(g));
  });

  // Ereignisse
  let er = null;
  function ereignis() { er = wahl(kap().ereignis); const e = $('#ereignis'); text(e.querySelector('p'), er[0]); text($('#mutig b'), er[1]); text($('#sicher b'), er[2]); $('#blase').hidden = true; e.hidden = false; }
  function ereignisWeg() { er = null; $('#ereignis').hidden = true; naechstesEreignis = 130 + Math.random() * 60; }
  function bonus(sek, spruch) { const g = Math.max(minBonus(), L.proSek(S) * sek); L.gewinn(S, g); melden(`${spruch} +${zahl(g)}`); Z.splitter(innerWidth / 2, 120, 20); }
  $('#sicher').onclick = () => { if (!er) return; ereignisWeg(); bonus(45, wahl(T.sicher)); };
  $('#mutig').onclick = () => { if (!er) return; ereignisWeg(); if (Math.random() < .5) bonus(180, wahl(T.gut)); else { kaputt = 45; melden(wahl(T.schlecht), true); } };

  let zuletzt = [];
  function spruch() { const f = [...kap().sprueche, ...T.pott].filter(t => !zuletzt.includes(t)), t = Math.random() < .4 ? wahl(f.filter(t => kap().sprueche.includes(t)).concat(f.slice(0, 1))) : wahl(f); zuletzt = [t, ...zuletzt].slice(0, 25); return t; }
  function sagen(t) { const b = $('#blase'); b.className = Math.random() < .5 ? 'l' : 'r'; b.textContent = t; b.hidden = false; blaseZeit = 3.4; }

  function zeigen() {
    const k = kap(), e = einkommen(), stau = L.engpass(S);
    text($('#geld'), zahl(S.geld)); text($('#sek'), e > 0 ? `Kohle · +${zahl(e)} pro Sek.` : 'Kohle');
    text($('#rang'), k.rang); text($('#wer'), name(S.gen) + (S.gen ? ` · ×${zahl(L.bonus(S))}` : ''));
    const h = $('#hoch'), z = L.ziel(S), los = L.bereit(S), letzt = S.c === L.STUFEN.length - 1;
    h.classList.toggle('los', los); h.firstChild.style.transform = `scaleX(${Math.min(1, S.verdient / z)})`;
    text(h.children[1], los ? (letzt ? 'Ab inne Rente!' : 'Befördern!') : letzt ? 'Bis zur Rente' : 'Nächster Rang: ' + T.kapitel[S.c + 1].rang);
    text(h.children[2], los ? 'Hier tippen' : `${Math.floor(S.verdient / z * 100)} %` + (e > 0 ? ` · ${dauer((z - S.verdient) / e)}` : ''));
    K.forEach((q, i) => {
      const [em, n] = k.knopf[i]; text(q.u, em); text(q.n, n);
      const ja = L.kannKaufen(S, i); q.b.classList.toggle('ja', ja);
      if (i < 3) {
        const st = S.n[i], ne = L.naechste(st), v = [0, ...L.MEILEN].filter(m => m <= st).pop(), pl = L.plus(S, i) * faktor();
        text(q.s, `Stufe ${st} · ` + (pl > 0 ? `+${zahl(pl)}/s` : i === 2 ? 'schafft mehr weg' : S.n[0] ? 'Stau!' : 'braucht Leute'));
        text(q.p, zahl(Math.ceil(L.preis(S, i)))); q.m.style.width = (ne ? (st - v) / (ne - v) * 100 : 100) + '%';
        q.b.classList.toggle('eng', i === 2 && stau);
      } else {
        const voll = S.lager >= L.lagerMax(S), st = x => x.toFixed(1).replace('.', ',').replace(',0', '');
        text(q.s, `Offline ${st(L.stunden(S))}` + (voll ? '' : ` → ${st(L.stunden(S) + .5)}`) + ' Std.'); text(q.p, voll ? 'Voll ausgebaut' : zahl(Math.ceil(L.preis(S, i)))); q.m.style.width = '0';
      }
    });
    if (stau && S.n[2] < 3 && !blaseZeit) sagen(`Hier staut sich dat! Bau ma „${k.knopf[2][1]}“ aus!`);
  }

  let letzte = performance.now(), ui = 0, speichern = 0;
  function takt(jetzt) {
    requestAnimationFrame(takt);
    if (document.hidden) return;
    const dt = Math.min(1, (jetzt - letzte) / 1000); letzte = jetzt; if (dt <= 0) return;
    if (!offen()) {
      const t = dt * TEMPO;
      L.gewinn(S, einkommen() * t);
      if (doppelt > 0) doppelt -= dt; if (kaputt > 0) kaputt -= dt;
      if (S.n[0] > 0) {
        if ((naechsteTaube -= dt) < 0) { Z.taubeLos(); naechsteTaube = 70 + Math.random() * 50; }
        if (!er && (naechstesEreignis -= dt) < 0) ereignis();
      }
      if (!er && (naechsterSpruch -= dt) < 0) { if (!blaseZeit) sagen(S.n[0] ? spruch() : 'Tipp auf den Schacht, Junge!'.replace('Junge', name(S.gen))); naechsterSpruch = 10 + Math.random() * 9; }
    }
    if (blaseZeit && (blaseZeit -= dt) <= 0) { blaseZeit = 0; $('#blase').hidden = true; }
    if (meldung > 0) { if ((meldung -= dt) <= 0) $('#lage').hidden = true; }
    else if (kaputt > 0) { melden(`Störung! Halbe Kohle: ${Math.ceil(kaputt)} Sek.`, true); meldung = .3; }
    else if (doppelt > 0) { melden(`Doppelte Kohle: ${Math.ceil(doppelt)} Sek.`); meldung = .3; }
    Z.stellen(S.c, S.n[0]); oben = Math.min(8, oben + dt);
    Z.bild(Math.min(dt, .05), { leute: S.n[0], aktiv: S.n[0] > 0, stau: L.engpass(S), doppelt: doppelt > 0, kaputt: kaputt > 0, oben(a, b) { Z.zahl(a, b, '+' + zahl(einkommen() * oben * TEMPO), true); oben = 0; } });
    if ((ui -= dt) <= 0) { ui = .1; zeigen(); }
    if ((speichern -= dt) <= 0) { speichern = 5; if (S.intro === 2) sichern(); }
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden) sichern(); else { nachholen(); letzte = performance.now(); } });
  addEventListener('pagehide', () => { if (!document.hidden) sichern(); });
  new ResizeObserver(() => Z.groesse()).observe($('#szene'));

  Z.groesse(); Z.stellen(S.c, S.n[0]); zeigen();
  if (S.intro !== 2) begruessen(); else nachholen();
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  if (TURBO) window.MALOCHE = { get S() { return S; }, ereignis, taube: Z.taubeLos };
  requestAnimationFrame(takt);
})();

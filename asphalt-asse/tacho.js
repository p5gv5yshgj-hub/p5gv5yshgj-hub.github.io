// Rundinstrument im Rennen: außen Drehzahl, innen Tempo und Gang. Der Gang ergibt sich aus Tempo und Übersetzung des Autos.
const STROM = ['volta', 'id3', 'zoe', 'i3', 'taycan', 'plaid', 'nevera'];
const ROT = { gt3: 9, s918: 9, huracan: 8.5, r8: 8.5, furia: 8.5, cgt: 8.4, mc720: 8.2, corsa: 8, m3e46: 8, f40: 7.75, f1: 7.5, roma: 7.5, nsx: 7.5, cayman: 7.5, p911: 7.5, evo: 7.5, z370: 7.5, gt86: 7.4, kolibri_rs: 7.2, m4csl: 7.2, m2: 7.2, a45: 7.2, wolfram71: 7.2, civicr: 7, m3e30: 7, rs3: 7, touge: 7, rallye: 7, lumiere: 7, dakota: 6.5, camaro: 6.5, capri: 5.8, kaefer: 4.5, limo: 4.8, kasten: 4.8, pritsche: 4.6 };
const A0 = Math.PI * .75, AB = Math.PI * 1.5, klemm = (x, a, b) => Math.max(a, Math.min(b, x));
export function getriebe(a) { // liefert je Bild Drehzahl, Gang und ob gerade geschaltet wurde
  const e = STROM.includes(a.id), rot = e ? 16 : ROT[a.id] || 6.5, voll = e ? 18 : Math.ceil(rot + .6), schritt = e ? 3 : 1, vm = (a.vmax || 330) * (e ? 1.2 : 1.24), n = e ? 1 : a.bj < 1985 ? 4 : a.bj < 2005 ? 5 : a.ps > 400 ? 7 : 6, v1 = 36 + (a.vmax || 330) * .11;
  const oben = Array.from({ length: n }, (_, i) => n === 1 ? vm : v1 * (vm / v1) ** (i / (n - 1))), leer = e ? 0 : .85; let gang = 0, u = leer, warte = 0;
  const lauf = (kmh, dt, los) => { // los: Sekunden der Startampel, danach zählt nur das Tempo
    warte -= dt; let soll, schalt = 0;
    if (kmh < 1) { gang = 0; soll = e ? 0 : los > 2.5 && los < 3.3 ? rot * (.56 + .07 * Math.sin(los * 17)) : leer; }
    else { if (warte <= 0) { if (gang < n - 1 && kmh > oben[gang] * .97) { gang++; warte = .2; schalt = 1; } else if (gang && kmh < oben[gang - 1] * .78) { gang--; warte = .14; schalt = -1; } } soll = Math.max(leer, Math.min(rot * 1.01, kmh / oben[gang] * rot)); if (!gang && !e) soll = Math.max(soll, rot * .45); }
    u += (soll - u) * (1 - Math.exp(-dt * 16)); return { u, gang: gang + 1, rot, schalt, warte };
  };
  return { e, rot, voll, schritt, lauf };
}
export function tacho(c, a) {
  const G = 320, M = G / 2, x = c.getContext('2d'), { e, rot, voll, schritt, lauf } = getriebe(a), w = r => A0 + AB * klemm(r / voll, 0, 1);
  c.width = c.height = G; const Z = document.createElement('canvas'); Z.width = Z.height = G;
  const blatt = () => { // Zifferblatt, wird nur einmal gezeichnet
    const z = Z.getContext('2d'); z.clearRect(0, 0, G, G); let g = z.createRadialGradient(M, M * .8, 20, M, M, M); g.addColorStop(0, '#1d2329ee'); g.addColorStop(.75, '#0b0e12ee'); g.addColorStop(1, '#050608f2'); z.fillStyle = g; z.beginPath(); z.arc(M, M, M - 5, 0, 7); z.fill();
    g = z.createLinearGradient(0, 0, 0, G); g.addColorStop(0, '#d5dbe1'); g.addColorStop(.35, '#59626b'); g.addColorStop(.7, '#2a3037'); g.addColorStop(1, '#8a939c'); z.strokeStyle = g; z.lineWidth = 5; z.beginPath(); z.arc(M, M, M - 4, 0, 7); z.stroke();
    z.strokeStyle = '#ffffff1c'; z.lineWidth = 9; z.beginPath(); z.arc(M, M, 137, A0, A0 + AB); z.stroke(); z.strokeStyle = '#e8231c'; z.beginPath(); z.arc(M, M, 137, w(rot), A0 + AB); z.stroke();
    z.textAlign = 'center'; z.textBaseline = 'middle'; for (let r = 0; r <= voll + .001; r += schritt / 2) { const gz = Math.abs(r / schritt % 1) < .01, k = w(r), q = r >= rot - .01, C = Math.cos(k), S = Math.sin(k); z.strokeStyle = q ? '#ff5148' : gz ? '#fff' : '#ffffff80'; z.lineWidth = gz ? 5 : 2.5; z.beginPath(); z.moveTo(M + C * 141, M + S * 141); z.lineTo(M + C * (gz ? 123 : 130), M + S * (gz ? 123 : 130)); z.stroke(); if (gz) { z.fillStyle = q ? '#ff6a61' : '#e6ebf0'; z.font = 'italic 800 25px BC'; z.fillText(Math.round(r), M + C * 105, M + S * 105); } }
    z.fillStyle = '#9aa4ae'; z.font = '600 17px BC'; z.fillText('1000/min', M, 288);
  }; blatt(); document.fonts?.ready.then(blatt);
  return (kmh, dt, los) => {
    const z = lauf(kmh, dt, los), { u, gang } = z; const k = w(u + (u > rot * .3 && !e ? Math.sin(performance.now() / 23) * .02 : 0)), heiss = u > rot * .93;
    x.clearRect(0, 0, G, G); x.drawImage(Z, 0, 0); x.strokeStyle = heiss ? '#ff3b30' : '#ff8a2a'; x.lineWidth = 9; x.beginPath(); x.arc(M, M, 137, A0, k); x.stroke();
    const C = Math.cos(k), S = Math.sin(k); x.save(); x.shadowColor = '#000'; x.shadowBlur = 7; x.shadowOffsetY = 3; x.fillStyle = '#ff4a1c'; x.beginPath(); x.moveTo(M + C * 143, M + S * 143); x.lineTo(M + C * 76 - S * 5.5, M + S * 76 + C * 5.5); x.lineTo(M + C * 76 + S * 5.5, M + S * 76 - C * 5.5); x.fill(); x.restore();
    x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff'; x.font = 'italic 800 74px BC'; x.fillText(Math.round(kmh), M - 3, M - 3); x.fillStyle = '#b4bdc6'; x.font = '600 23px BC'; x.fillText('km/h', M, M + 46);
    x.fillStyle = heiss ? '#ff5148' : '#fff'; x.font = 'italic 800 42px BC'; x.fillText(kmh < 1 ? (e ? 'P' : 'N') : e ? 'D' : gang, M - 1, M + 91); return z;
  };
}

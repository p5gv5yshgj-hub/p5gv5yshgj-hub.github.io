// Rennen von oben: Kamera folgt den Autos über das Luftbild
import { pfad } from './rennen.js';
export function rennansicht(app, o, fertig) {
  const { s, A, B, nass } = o, P = pfad(s), N = P.length, R = document.createElement('div'); R.className = 'renn';
  const karte = (a, n) => `<div class="ka" style="--sf:${['#9aa7b4', '#3fa7ff', '#c77dff', '#ffb13d'][a.stufe]}"><span class="bild" style="background-image:url(bilder/${a.id}.webp)"></span><h3><span>${a.name}</span><span class="t2">${n}</span></h3></div>`;
  R.innerHTML = `<canvas></canvas><div class="hud"><div class="fa"><div><i style="background:#ff5a1f"></i><b>${o.ich.name}</b><span id="g1"></span></div><div><i style="background:#5cc8ff"></i><b>${o.er.name}</b><span id="g2"></span></div></div><div class="ru"><b id="ru"></b>Runde</div></div><div class="un"><canvas width="312" height="312"></canvas><button id="sch">3×</button><button id="skip">Ergebnis</button></div><div class="vs">${karte(o.ich, 'Du')}${karte(o.er, o.geg)}</div>`;
  app.append(R);
  const cv = R.querySelector('canvas'), c = cv.getContext('2d'), mk = R.querySelector('.un canvas'), m = mk.getContext('2d'), dpr = Math.min(3, devicePixelRatio || 1); let W, H;
  const mass = () => { W = R.clientWidth; H = R.clientHeight; cv.width = W * dpr; cv.height = H * dpr; }; mass(); addEventListener('resize', mass);
  const lade = u => { const i = new Image(); i.src = u; return i; }, bg = lade(o.luft), ia = lade(`bilder/t_${o.ich.id}.webp`), ib = lade(`bilder/t_${o.er.id}.webp`);
  const langs = Math.max(A.ges, B.ges), kurz = Math.min(A.ges, B.ges), dauer = Math.max(16, Math.min(28, P.L * s.r / 290)), F = kurz / dauer;
  const idx = (Q, t) => { if (t <= 0) return 0; if (t >= Q.ges) return Q.T + (t - Q.ges) / 0.6; let a = 0, b = Q.T; while (b - a > 1) { const k = (a + b) >> 1; if (Q.t[k] <= t) a = k; else b = k; } return a + (t - Q.t[a]) / (Q.t[a + 1] - Q.t[a]); };
  const ort = (i, sp) => { const q = ((i % N) + N) % N, a = Math.floor(q), f = q - a, p = P[a], n = P[(a + 1) % N], v = P[(a + N - 3) % N], h = P[(a + 4) % N], w = Math.atan2(h.y - v.y, h.x - v.x); return { x: p.x + (n.x - p.x) * f - Math.sin(w) * sp, y: p.y + (n.y - p.y) * f + Math.cos(w) * sp, w }; };
  const staub = [], tropf = Array.from({ length: Math.round(90 * nass) }, () => [Math.random(), Math.random(), .6 + Math.random() * .6]);
  let cam = null, t = 0, tempo = 1, alt = 0, los = 0, weg = 0, lauf = true;
  R.querySelector('#sch').onclick = e => { tempo = tempo === 1 ? 3 : 1; e.target.textContent = tempo === 1 ? '3×' : '1×'; };
  R.querySelector('.vs').onclick = () => { los = Math.max(los, 1.9); };
  const ende = () => { if (!lauf) return; lauf = false; removeEventListener('resize', mass); R.remove(); fertig(); }; R.querySelector('#skip').onclick = ende;
  // Minikarte vorzeichnen
  const mini = document.createElement('canvas'); mini.width = mini.height = 312; const mc = mini.getContext('2d'); mc.scale(.312, .312); mc.strokeStyle = '#fff'; mc.lineWidth = 22; mc.lineJoin = 'round'; mc.beginPath(); P.forEach((p, i) => mc[i ? 'lineTo' : 'moveTo'](p.x, p.y)); mc.closePath(); mc.stroke();
  const auto = (img, p, z) => { c.save(); c.translate(p.x, p.y); c.save(); c.translate(1.6, 1.6); c.rotate(p.w); c.fillStyle = '#0007'; c.beginPath(); c.roundRect(-12.5, -5.6, 25, 11.2, 3.5); c.fill(); c.restore(); c.rotate(p.w); if (img.naturalWidth) c.drawImage(img, -15, -8, 30, 16); c.restore(); };
  function bildlauf(jetzt) {
    if (!lauf) return; if (!R.isConnected) { lauf = false; return; }
    const dt = Math.min(.05, (jetzt - (alt || jetzt)) / 1000); alt = jetzt; los += dt;
    if (los > 1.9 && !weg && (bg.complete || los > 8)) { weg = 1; const v = R.querySelector('.vs'); v.style.opacity = 0; setTimeout(() => v.remove(), 350); }
    if (los > 2.7 && weg) t += dt * F * tempo;
    const i1 = idx(A, t), i2 = idx(B, t), a = ort(i1, 4.6), b = ort(i2, -4.6), d = Math.hypot(a.x - b.x, a.y - b.y), sicht = 290;
    const ziel = d < sicht * .62 ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 } : { x: a.x, y: a.y }; if (!cam) cam = ziel; const g = 1 - Math.exp(-dt * 5 * Math.sqrt(tempo)); cam = { x: cam.x + (ziel.x - cam.x) * g, y: cam.y + (ziel.y - cam.y) * g };
    const z = W / sicht, hh = H / z / 2; let cx = Math.max(sicht / 2, Math.min(1000 - sicht / 2, cam.x)), cy = hh > 500 ? 500 : Math.max(hh, Math.min(1000 - hh, cam.y));
    c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#0a0c0e'; c.fillRect(0, 0, cv.width, cv.height); c.setTransform(z * dpr, 0, 0, z * dpr, (W / 2 - cx * z) * dpr, (H / 2 - cy * z) * dpr); c.imageSmoothingQuality = 'high';
    if (bg.naturalWidth) c.drawImage(bg, 0, 0, 1000, 1000);
    if (nass) { c.fillStyle = `rgba(12,24,44,${.2 + .22 * nass})`; c.fillRect(0, 0, 1000, 1000); }
    const sand = s.sch.length > 0; if ((sand || nass) && t > 0 && t < langs) for (const p of [a, b]) if (Math.random() < .8) staub.push({ x: p.x - Math.cos(p.w) * 12, y: p.y - Math.sin(p.w) * 12, l: 1 });
    for (let k = staub.length - 1; k >= 0; k--) { const q = staub[k]; q.l -= dt * 1.6; if (q.l <= 0) { staub.splice(k, 1); continue; } c.fillStyle = nass ? `rgba(210,225,240,${q.l * .16})` : `rgba(214,184,140,${q.l * .30})`; c.beginPath(); c.arc(q.x, q.y, 3 + (1 - q.l) * 9, 0, 7); c.fill(); }
    auto(ib, b); auto(ia, a);
    for (const [p, f] of [[b, '#5cc8ff'], [a, '#ff5a1f']]) { c.fillStyle = f; c.strokeStyle = '#000a'; c.lineWidth = 1; c.beginPath(); c.moveTo(p.x, p.y - 13); c.lineTo(p.x - 4.5, p.y - 20); c.lineTo(p.x + 4.5, p.y - 20); c.closePath(); c.fill(); c.stroke(); }
    c.setTransform(dpr, 0, 0, dpr, 0, 0); if (nass) { c.strokeStyle = 'rgba(215,230,245,.32)'; c.lineWidth = 1; c.beginPath(); for (const q of tropf) { q[1] += dt * q[2] * 1.9; if (q[1] > 1) { q[1] = -.05; q[0] = Math.random(); } const x = q[0] * W, y = q[1] * H; c.moveTo(x, y); c.lineTo(x - 3, y + 20 * q[2]); } c.stroke(); }
    m.clearRect(0, 0, 312, 312); m.drawImage(mini, 0, 0); for (const [p, f] of [[b, '#5cc8ff'], [a, '#ff5a1f']]) { m.fillStyle = f; m.beginPath(); m.arc(p.x * .312, p.y * .312, 13, 0, 7); m.fill(); }
    // Abstand in Sekunden an der gleichen Stelle
    const h = Math.min(i1, i2, A.T), tA = A.t[Math.floor(h)], tB = B.t[Math.floor(h)], ab = Math.abs(tA - tB).toFixed(1).replace('.', ','), v = tA <= tB; R.querySelector('#g1').textContent = v ? 'vorn' : '+' + ab; R.querySelector('#g2').textContent = v ? '+' + ab : 'vorn';
    R.querySelector('#ru').textContent = Math.min(s.r, Math.floor(Math.max(i1, i2) / N) + 1) + '/' + s.r;
    if (t > langs + F * .5 || t > kurz + F * 3) return ende(); requestAnimationFrame(bildlauf);
  }
  requestAnimationFrame(bildlauf);
}

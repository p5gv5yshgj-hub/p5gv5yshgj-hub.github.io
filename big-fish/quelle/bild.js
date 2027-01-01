// ---------- Gemalte Bilder ----------
const BC = 'bigfish-bilder-1', bUrl = n => `bilder/${n.includes('.') ? n : n + '.webp'}?${BL[n] || 0}`;
const bild = (n, art = '', alt = '') => BL[n] ? `<img class="bild ${art}" src="${bUrl(n)}" alt="${alt}" decoding="async" onerror="this.style.visibility='hidden'">` : '';
const altersKopf = a => a < 22 ? 1 : a < 30 ? 2 : a < 38 ? 3 : a < 47 ? 4 : 5; // so wird er älter
const GROSS = ['em', 'wm', 'pl', ...Object.values(MAJOR).map(m => m.id)];
const ortNr = N => N?.T?.wm ? 9 : G.stufe < TOUR ? G.stufe : GROSS.some(k => G.stat.titel[k]) ? 8 : 7;
const ORTE = ['', 'Die Stammkneipe, kurz vor dem Einsturz', 'Die Stammkneipe', 'Die Kneipe, frisch renoviert', 'Das neue Wirtshaus', 'Trainingsraum in der Zechenhalle', 'Trainingszentrum', 'Dein eigenes Studio', 'Deine eigene Halle', 'Die Bühne der Weltmeisterschaft'];
const LAMPEN = [, [[16.2, 19.5, 9]], [[15.3, 18, 9], [25.2, 21.5, 8]], [[15.5, 18, 9], [25.4, 21.5, 8]], [[15.3, 18, 9], [25.2, 21.5, 8]], [], [[25.8, 14, 9]], [[19, 28, 9]], [[10, 15, 8], [17, 21.5, 8]], [[3, 33, 7], [14, 31, 6]]]; // x, y, Größe in Prozent
const leben = o => LAMPEN[o].map(([x, y, g], i) => `<i class="glut" style="left:${x}%;top:${y}%;width:${g * 2}%;animation-delay:${-i * 1.7}s"></i>`).join('')
  + (o === 1 ? '<i class="tropf"></i><i class="ring"></i>' : '') + (o >= 5 && o < 8 ? Array.from({ length: 7 }, (_, i) => `<i class="staub" style="left:${8 + i * 9}%;top:${30 + i * 23 % 45}%;animation-delay:${-i * 1.9}s"></i>`).join('') : '')
  + (o === 9 ? Array.from({ length: 16 }, (_, i) => `<i class="schnipsel" style="left:${(i * 37) % 60}%;background:${['#d9a21f', '#a83a2c', '#ecdcb8'][i % 3]};animation-delay:${-(i * 13 % 60) / 10}s;animation-duration:${5 + i % 4}s"></i>`).join('') : '');
const ortBild = (o, alter, lebt, vorher) => `<div class="ort">${bild('ort' + o, '', ORTE[o])}${lebt ? leben(o) : ''}${vorher ? bild('ort' + vorher, 'weg') : ''}<img class="alt" src="${bUrl('kopf' + altersKopf(alter))}" alt=""></div>`;
const zeileB = (n, h) => `<div class="mitB">${bild(n, 'klein')}<div>${h}</div></div>`; // kleines Bild links, Text rechts
// Titel eines Turniers -> Bild
const TITELB = { Weltmeisterschaft: 't_wm', Europameisterschaft: 't_em', 'Premier League': 't_pl', ...Object.fromEntries(Object.values(MAJOR).map(m => [m.n, 't_' + m.id])) };
const titelBild = n => TITELB[n] || (/liga|Meister der/.test(n) ? 't_liga' : 't_pokal');
const titelId = k => BL['t_' + k] ? 't_' + k : k.startsWith('liga') ? 't_liga' : k === 'nr1' ? 't_finale' : 't_pokal';
// Alle Bilder nach dem Start leise laden, damit sie sofort und auch ohne Netz da sind
async function bilderLaden() {
  try {
    if (!window.caches || navigator.connection?.saveData) return; for (let i = 0, g; i < 20 && navigator.serviceWorker && (g = await navigator.serviceWorker.getRegistration()) && (i < 3 || g.installing || g.waiting); i++) await new Promise(r => setTimeout(r, 500)); const C = await caches.open(BC), soll = new Map(Object.keys(BL).map(n => [new URL(bUrl(n), location.href).href, n])), da = new Set((await C.keys()).map(r => r.url));
    for (const u of da) if (!soll.has(u)) C.delete(u);
    const rang = n => /^(ort|kopf)/.test(n) ? 0 : n[0] === 'm' ? 1 : n[0] === 'v' || n.startsWith('ton/') ? 3 : 2, L = [...soll].filter(([u]) => !da.has(u)).sort((a, b) => rang(a[1]) - rang(b[1])).map(x => x[0]);
    const hol = async () => { while (L.length) { const u = L.shift(); if (M) await new Promise(r => setTimeout(r, 4000)); try { const r = await fetch(u); if (r.ok) { const b = await r.blob(); await C.put(u, new Response(b, { headers: { 'content-type': b.type } })); } } catch (e) { return; } } }; await Promise.all([hol(), hol(), hol()]);
  } catch (e) { }
}
// Kurze Filmszenen: stumm, laufen einmal durch und bleiben stehen. Fehlt der Film, bleibt das gemalte Bild.
async function filmStart(L) {
  if (FARBK[L[0]]) konfetti(FARBK[L[0]]);
  const box = document.querySelector('#buehne .film'); if (!box || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  for (const n of L) { const v = n + '.mp4'; if (!BL[v]) { if (n === L[0]) return; const t = document.createElement('div'); t.className = 'weich'; t.dataset.v = n; t.innerHTML = bild(n, 'voll'); box.append(t); setTimeout(() => t.classList.add('an'), 60); return; } let q; try { const u = bUrl(v), r = (window.caches && await caches.match(new URL(u, location.href).href)) || await fetch(u); if (!r.ok) return; q = URL.createObjectURL(await r.blob()); } catch (e) { return; }
    if (!box.isConnected) return; const f = document.createElement('video'); f.muted = true; f.playsInline = true; f.setAttribute('playsinline', ''); f.setAttribute('muted', ''); f.src = q; f.className = 'bild';
    const ok = await new Promise(j => { f.onplaying = () => { f.classList.add('an'); }; f.onended = () => j(true); f.onerror = () => j(false); box.append(f); f.play().catch(() => j(false)); setTimeout(() => j(f.currentTime > 0), 12000); }); if (!ok) f.remove(); if (!box.isConnected) { URL.revokeObjectURL(q); return; } }
}
// Konfetti: Papierschnipsel in Pinselfarben, fallen vor dem Film, fern hinter nah. Hört auf, sobald die Bühne zu ist.
const FARBK = { v2: ['#d9a21f', '#a83a2c', '#ecdcb8'], v3: ['#d9a21f', '#a83a2c', '#ecdcb8'], v4: ['#2f5f9e', '#d9a21f', '#e8e2d0'], v7: ['#d9a21f', '#b98412', '#ecdcb8'] };
function konfetti(farben) {
  const box = document.querySelector('#buehne .film'); if (!box || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const c = document.createElement('canvas'), x = c.getContext('2d'), d = Math.min(2, devicePixelRatio || 1); c.className = 'konf'; box.append(c); c.style.opacity = 0; setTimeout(() => c.style.opacity = 1, 250);
  const B = c.width = box.clientWidth * d, H = c.height = box.clientHeight * d, Z = Math.random;
  const S = Array.from({ length: 90 }, (_, i) => { const n = .45 + .55 * (i / 90); return { n, x: Z() * B, y: H * (.35 - 1.35 * Z()), v: (105 + 75 * Z()) * n * d, g: (5 + 5 * Z()) * n * d, w: Z() * 7, dw: (Z() - .5) * 5, k: Z() * 7, dk: 3 + Z() * 5, s: Z() * 7, f: farben[i % farben.length] }; });
  let t0 = 0; const mal = t => { if (!c.isConnected) return; const z = t0 ? Math.min(.05, (t - t0) / 1000) : 0; t0 = t; x.clearRect(0, 0, B, H);
    for (const p of S) { p.y += p.v * z; p.s += z * 1.6; p.w += p.dw * z; p.k += p.dk * z; if (p.y > H + 20) { p.y = -20; p.x = Z() * B; }
      const q = Math.cos(p.k), h = p.g * 1.5 * Math.max(.12, Math.abs(q)); x.save(); x.translate(p.x + Math.sin(p.s) * 14 * p.n * d, p.y); x.rotate(p.w); x.globalAlpha = .55 + .45 * p.n; x.fillStyle = p.f; x.fillRect(-p.g / 2, -h / 2, p.g, h); if (q < 0) { x.fillStyle = '#0003'; x.fillRect(-p.g / 2, -h / 2, p.g, h); } x.lineWidth = .8 * d * p.n; x.strokeStyle = '#1a1614aa'; x.strokeRect(-p.g / 2, -h / 2, p.g, h); x.restore(); }
    requestAnimationFrame(mal); }; requestAnimationFrame(mal);
}

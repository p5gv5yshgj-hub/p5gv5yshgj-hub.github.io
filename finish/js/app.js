import {
  API_URL, OOM_URL, IMG_URL, parseTournament, buildBracket, nextInfo, playerSlots, realFixtures, sessionKey, sessionLabel,
  fmtTime, fmtDay, fmtDayDate, berlinDay, flag, countryName, scoreLine, TZ,
} from './core.js';

/* ================= Hilfen ================= */
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = {
  get(k, d) { try { const v = localStorage.getItem('finish.' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('finish.' + k, JSON.stringify(v)); } catch {} },
};
const isStandalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

const I = {
  today: '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="5.5" width="20" height="18" rx="4.5"/><path d="M4 11h20M9.5 3.5v4M18.5 3.5v4"/><circle cx="14" cy="17" r="2" fill="currentColor" stroke="none"/></svg>',
  trophy: '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 4.5h11v7a5.5 5.5 0 0 1-11 0v-7Z"/><path d="M8.5 7H5.5a3 3 0 0 0 3.2 4.6M19.5 7h3a3 3 0 0 1-3.2 4.6M14 17v3.5M9.5 23.5h9M11 23.5l.6-3h4.8l.6 3"/></svg>',
  people: '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="9.5" r="4"/><path d="M3.5 22.5c.6-4 3.6-6.5 7.5-6.5s6.9 2.5 7.5 6.5"/><circle cx="19.5" cy="10.5" r="3.2"/><path d="M20.5 16.2c2.4.4 4 2.3 4.4 5.3"/></svg>',
  stories: '<svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="4.5" width="19" height="19" rx="5"/><path d="M9 10h10M9 14h10M9 18h6"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="M10.3 2h3.4l.5 2.6c.6.2 1.2.5 1.7.9l2.5-.9 1.7 2.9-2 1.7c.1.6.1 1.3 0 1.9l2 1.7-1.7 2.9-2.5-.9c-.5.4-1.1.7-1.7.9l-.5 2.6h-3.4l-.5-2.6c-.6-.2-1.2-.5-1.7-.9l-2.5.9-1.7-2.9 2-1.7a6 6 0 0 1 0-1.9l-2-1.7 1.7-2.9 2.5.9c.5-.4 1.1-.7 1.7-.9ZM12 8.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Z" transform="translate(0 0.5)"/></svg>',
  back: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12.5 3.5 6 10l6.5 6.5"/></svg>',
  chev: '<svg class="chev" viewBox="0 0 8 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m1.5 1.5 5 5.5-5 5.5"/></svg>',
  search: '<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="7.5" cy="7.5" r="5.5"/><path d="m12 12 4.5 4.5"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>',
  starO: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22Zm7-6V11a7 7 0 0 0-5.5-6.84V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-2 2v1h18v-1Z"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 14.6A8.5 8.5 0 0 1 9.4 3.5a8.5 8.5 0 1 0 11.1 11.1Z"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-6h2Zm0-8h-2V7h2Z"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 1H6a2 2 0 0 0-2 2v12h2V3h10Zm3 4H10a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Z"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 7.5 6.5l1.4 1.4L11 5.8V15h2V5.8l2.1 2.1 1.4-1.4ZM5 10v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V10h-2v10H7V10Z"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2Zm-2 7h14v11H5Z"/></svg>',
  sparkles: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10 2l1.8 5.2L17 9l-5.2 1.8L10 16l-1.8-5.2L3 9l5.2-1.8ZM18 13l.9 2.6 2.6.9-2.6.9L18 20l-.9-2.6-2.6-.9 2.6-.9Z"/></svg>',
  bolt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 2 4 14h7l-1 8 9-12h-7Z"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2s5 4.6 5 10a5 5 0 0 1-10 0c0-2.3 1.2-4 2-5 .2 2 1.4 3 1.4 3S12 6.5 12 2Z"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/></svg>',
  person: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4"/><path d="M4 21c.7-4.4 4-7 8-7s7.3 2.6 8 7Z"/></svg>',
  globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z"/></svg>',
  cake: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c1 1.2 1.5 2.2 1.5 3a1.5 1.5 0 0 1-3 0c0-.8.5-1.8 1.5-3Zm-1 5h2v3h5a3 3 0 0 1 3 3v8H3v-8a3 3 0 0 1 3-3h5Z"/></svg>',
  money: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 6h18v12H3Zm9 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 20h16v2H4ZM5 11h3v7H5Zm5.5-5h3v12h-3ZM16 8h3v10h-3Z"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 10.4 3.6 2.1-1 1.7L11 13.5V6h2Z"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13 5l7 7-7 7-1.4-1.4L16.2 13H4v-2h12.2l-4.6-4.6Z"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 5h2v2H4Zm4 0h12v2H8Zm-4 6h2v2H4Zm4 0h12v2H8Zm-4 6h2v2H4Zm4 0h12v2H8Z"/></svg>',
};
const icon = (name, color) => `<span class="ico" style="background:${color}">${I[name] || ''}</span>`;
const HUES = [211, 145, 28, 0, 265, 190, 330, 48, 230, 100];
const hue = (p) => { let h = 0; for (const ch of String(p && p.id || '')) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return HUES[h % HUES.length]; };
const initials = (p) => p ? ((p.first[0] || '') + (p.last[0] || '')).toUpperCase() : '?';
const avatar = (p, size = 300, extra = '') => p && p.img
  ? `<div class="avatar face ${extra}" style="background-image:url('${IMG_URL(p.img, size)}')"></div>`
  : `<div class="avatar ini ${extra}" style="--h:${hue(p)}">${esc(initials(p))}</div>`;
// Kleines Porträt (Gesicht) mit Flaggen-Plakette – für Listen
const mini = (p, cls = '') => {
  if (!p) return `<span class="mav ${cls}"><span class="mface empty"></span></span>`;
  const img = p.img ? ` style="background-image:url('${IMG_URL(p.img, 300)}')"` : '';
  return `<span class="mav ${cls}"><span class="mface${p.img ? ' face' : ' ini'}"${img || ` style="--h:${hue(p)}"`}>${p.img ? '' : esc(initials(p))}</span><span class="mflag">${flag(p.cc)}</span></span>`;
};

/* ================= Zustand ================= */
const S = {
  t: null, bracket: null, draw: null, stories: [], config: {},
  error: null, loading: true,
  oom: new Map(), oomAt: 0,
  favs: new Set(store.get('favs', [])),
  tab: 'heute',
  stacks: { heute: ['heute'], turnier: ['turnier'], spieler: ['spieler'], storys: ['storys'] },
  day: null, round: null, query: '',
  scroll: {},
};
const TABS = [
  { id: 'heute', label: 'Heute', icon: 'today' },
  { id: 'turnier', label: 'Turnier', icon: 'trophy' },
  { id: 'spieler', label: 'Spieler', icon: 'people' },
  { id: 'storys', label: 'Storys', icon: 'stories' },
];

function applyTheme() {
  const th = store.get('theme', 'system');
  if (th === 'system') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme', th);
}
applyTheme();

/* ================= Daten ================= */
async function loadStatic() {
  const [draw, stories, config] = await Promise.all([
    fetch('data/draw.json', { cache: 'no-cache' }).then(r => r.json()),
    fetch('data/stories.json', { cache: 'no-cache' }).then(r => r.json()).catch(() => []),
    fetch('data/config.json', { cache: 'no-cache' }).then(r => r.json()).catch(() => ({})),
  ]);
  S.draw = draw; S.stories = stories.sort((a, b) => (b.date + b.id).localeCompare(a.date + a.id)); S.config = config;
}

function ingest(json) {
  S.t = parseTournament(json);
  S.bracket = buildBracket(S.t, S.draw);
  if (S.bracket.unresolved.length) console.warn('Nicht zugeordnet:', S.bracket.unresolved);
}

async function loadLive({ quiet } = {}) {
  try {
    const r = await fetch(API_URL, { cache: 'no-store' });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const json = await r.json();
    try { localStorage.setItem('finish.cache', JSON.stringify(json)); } catch {}
    ingest(json);
    S.error = null;
  } catch (e) {
    S.error = e.message;
    if (!S.t && !quiet) {
      try { const c = localStorage.getItem('finish.cache'); if (c) ingest(JSON.parse(c)); } catch {}
    }
  }
  S.loading = false;
}

// Offizielle Weltrangliste (Order of Merit, Preisgeld der letzten zwei Jahre)
async function loadOom() {
  if (Date.now() - S.oomAt < 30 * 60e3 && S.oom.size) return;
  try {
    const j = await fetch(OOM_URL, { cache: 'no-store' }).then(r => r.json());
    S.oom = new Map(j.data.attributes.positions.map(x => [String(x.participant.participantID), { pos: x.position, value: Number(x.value) }]));
    S.oomAt = Date.now();
  } catch {}
}

let timer;
function schedule() {
  clearTimeout(timer);
  const live = S.t && realFixtures(S.t).some(f => f.live);
  const soon = S.t && realFixtures(S.t).some(f => !f.done && Math.abs(f.start - Date.now()) < 3 * 3600e3);
  timer = setTimeout(async () => {
    if (document.visibilityState === 'visible') { await loadLive({ quiet: true }); refresh(); }
    schedule();
  }, live ? 20000 : soon ? 45000 : 180000);
}
document.addEventListener('visibilitychange', async () => {
  if (document.visibilityState === 'visible') { await Promise.all([loadLive({ quiet: true }), loadOom()]); refresh(); schedule(); }
});

/* ================= Abgeleitete Daten ================= */
const fixturesById = () => new Map(realFixtures(S.t).map(f => [f.id, f]));

function playerStatus(p) {
  const path = playerSlots(S.bracket, p.id);
  const last = path[path.length - 1];
  if (!last) return { out: false, text: '' };
  const f = last.fixture;
  if (f && f.done && f.winner !== p.id) {
    const me1 = f.p1.id === p.id;
    const opp = me1 ? f.p2 : f.p1;
    return { out: true, round: last.r, text: `Raus in ${S.t.rounds[last.r].name} · ${me1 ? f.s1 : f.s2}:${me1 ? f.s2 : f.s1} gegen ${opp.last}` };
  }
  if (f && f.done && f.winner === p.id && last.r === S.t.rounds.length - 1) return { out: false, champion: true, text: 'Weltmeister 🏆' };
  if (f && f.live) return { out: false, live: true, text: `Live · ${S.t.rounds[last.r].name}` };
  const nx = nextInfo(S.t, S.bracket, p.id);
  return { out: false, round: last.r, text: nx ? `${nx.round} · ${nx.oppText === 'noch offen' ? 'Gegner offen' : 'vs ' + nx.oppText}` : '' };
}

function berlinDays() {
  const set = new Set(realFixtures(S.t).map(f => berlinDay(f.start)));
  return [...set].sort();
}
function defaultDay(days) {
  const today = berlinDay(new Date());
  if (days.includes(today)) return today;
  return days.find(d => d > today) || days[days.length - 1];
}

const wmName = () => { const m = S.t && S.t.name.match(/\d{4}\/\d{2}/); return m ? `PDC-WM ${m[0]}` : 'PDC-WM'; };

/* ================= Bausteine ================= */
function plLine(p, score, cls) {
  if (!p) return `<div class="pl tbd">${mini(null)}<span class="n">${esc(cls || 'offen')}</span><span class="s"></span></div>`;
  const fav = S.favs.has(p.id) ? ' fav' : '';
  return `<div class="pl ${cls || ''}${fav}">${mini(p)}<span class="n">${esc(p.name)}${p.rank && p.rank <= 32 ? `<small>(${p.rank})</small>` : ''}</span><span class="s">${score ?? ''}</span></div>`;
}

function matchRow(f, { showDate } = {}) {
  const c1 = f.done ? (f.winner === f.p1.id ? 'won' : 'lost') : '';
  const c2 = f.done ? (f.winner === f.p2.id ? 'won' : 'lost') : '';
  const showScore = f.done || (f.live && f.hasScore);
  const when = f.live ? '<span class="live">LÄUFT</span>'
    : f.done ? (showDate ? fmtDayShort(f.start) : 'Ende')
    : (showDate ? `${fmtDayShort(f.start)}<br>${fmtTime(f.start)}` : fmtTime(f.start));
  return `<a class="row mrow match" href="#/match/${f.id}">
    <div class="when">${when}</div>
    <div class="players">${plLine(f.p1, showScore ? f.s1 : '', c1)}${plLine(f.p2, showScore ? f.s2 : '', c2)}</div>
  </a>`;
}
const fmtDayShort = (d) => d.toLocaleDateString('de-DE', { timeZone: TZ, day: '2-digit', month: '2-digit' });

function slotRow(s) {
  const f = s.fixture && s.fixture.p1 && s.fixture.p2 ? s.fixture : null;
  if (f && s.a && s.b) return matchRow(f, { showDate: true });
  const pending = (c) => {
    if (!c) return 'offen';
    if (c.a && c.b) return `Sieger ${c.a.last} / ${c.b.last}`;
    return 'Sieger aus Vorrunde';
  };
  const round = S.t.rounds[s.r];
  return `<div class="row mrow match">
    <div class="when">${round.firstDate ? fmtDayDate(round.firstDate).replace(/^[A-Za-z]+\.?,?\s*/, '') : ''}</div>
    <div class="players">${s.a ? plLine(s.a, '') : plLine(null, '', pending(s.c1))}${s.b ? plLine(s.b, '') : plLine(null, '', pending(s.c2))}</div>
  </div>`;
}

function hero(f, label) {
  const live = f.live;
  const w1 = f.done && f.winner === f.p1.id, w2 = f.done && f.winner === f.p2.id;
  const center = (f.done || (live && f.hasScore))
    ? `<div class="score">${f.s1 ?? 0}<span class="dash">:</span>${f.s2 ?? 0}</div>`
    : live ? `<div class="score time" style="font-size:24px">läuft</div>`
    : `<div class="score time">${fmtTime(f.start)}</div>`;
  const round = S.t.rounds[f.round];
  const meta = live ? `${round.name} · Best of ${round.sets} Sätze`
    : f.done ? `${round.name} · Endstand`
    : `${fmtDay(f.start)} · ${round.name} · Best of ${round.sets}`;
  return `<a class="hero${live ? ' is-live' : ''}" href="#/match/${f.id}" style="display:block">
    <div class="top"><span class="pill${live ? ' live' : ''}">${esc(label)}</span><span class="pill">${esc(S.t.venue ? S.t.venue.split(',')[0] : '')}</span></div>
    <div class="vs">
      <div class="side${f.done && !w1 ? ' lost' : ''}">${avatar(f.p1)}<div class="nm">${flag(f.p1.cc)} ${esc(f.p1.last)}<small>${esc(f.p1.nick || f.p1.first)}</small></div></div>
      ${center}
      <div class="side${f.done && !w2 ? ' lost' : ''}">${avatar(f.p2)}<div class="nm">${flag(f.p2.cc)} ${esc(f.p2.last)}<small>${esc(f.p2.nick || f.p2.first)}</small></div></div>
    </div>
    <div class="meta">${esc(meta)}</div>
  </a>`;
}

const nav = ({ title, back, right = '', alwaysTitle = false }) => `
  <div class="nav">
    <div class="nav-left">${back ? `<button class="glass-btn back" data-back>${I.back}<span>${esc(back)}</span></button>` : ''}</div>
    <div class="nav-title${alwaysTitle ? ' always' : ''}">${esc(title || '')}</div>
    <div class="nav-right">${right}</div>
  </div>`;
const largeTitle = (t, sub) => `<div class="large-title"><h1>${esc(t)}</h1>${sub ? `<div class="sub">${sub}</div>` : ''}</div>`;
const gearBtn = `<button class="glass-btn icon" data-go="einstellungen" aria-label="Einstellungen">${I.gear}</button>`;

/* ================= Seiten ================= */
const pages = {};

pages.heute = () => {
  if (!S.t) return nav({ title: 'Heute', right: gearBtn }) + largeTitle('Heute') + loadingOrError();
  const days = berlinDays();
  if (!S.day || !days.includes(S.day)) S.day = defaultDay(days);
  const all = realFixtures(S.t);
  const list = all.filter(f => berlinDay(f.start) === S.day).sort((a, b) => a.start - b.start);
  const liveAny = all.filter(f => f.live);
  const today = berlinDay(new Date());
  const liveDays = new Set(liveAny.map(f => berlinDay(f.start)));

  let heroF = list.find(f => f.live) || list.find(f => !f.done) || list[list.length - 1];
  let heroLabel = heroF ? (heroF.live ? 'Läuft gerade' : heroF.done ? 'Zuletzt beendet' : 'Als Nächstes') : '';
  const favNext = list.find(f => !f.done && !f.live && (S.favs.has(f.p1.id) || S.favs.has(f.p2.id)));
  if (heroF && !heroF.live && favNext) { heroF = favNext; heroLabel = 'Dein Favorit'; }

  const chips = days.map(d => {
    const dd = new Date(d + 'T12:00:00Z');
    const lab = d === today ? 'Heute' : dd.toLocaleDateString('de-DE', { timeZone: TZ, weekday: 'short', day: 'numeric', month: 'numeric' });
    return `<button class="chip${d === S.day ? ' on' : ''}" data-day="${d}">${esc(lab)}${liveDays.has(d) ? '<span class="dot"></span>' : ''}</button>`;
  }).join('');

  const sessions = new Map();
  list.forEach(f => { const k = sessionKey(f); if (!sessions.has(k)) sessions.set(k, []); sessions.get(k).push(f); });
  const groups = [...sessions].map(([k, fs]) => {
    const done = fs.filter(f => f.done).length;
    return `<div class="section"><div class="section-h"><span>${sessionLabel(k)} · ab ${fmtTime(fs[0].start)}</span><span>${done}/${fs.length}</span></div>
      <div class="group">${fs.map(f => matchRow(f)).join('')}</div></div>`;
  }).join('');

  const story = S.stories.find(s => s.date === S.day);
  const dayLabel = new Date(S.day + 'T12:00:00Z').toLocaleDateString('de-DE', { timeZone: TZ, weekday: 'long', day: 'numeric', month: 'long' });
  const roundsToday = [...new Set(list.map(f => S.t.rounds[f.round].name))].join(', ');

  return nav({ title: 'Heute', right: gearBtn })
    + largeTitle(S.day === today ? 'Heute' : dayLabel.split(',')[0], `${esc(S.day === today ? dayLabel : dayLabel.split(', ')[1] || '')} · ${esc(roundsToday || 'WM 2026/27')}`)
    + `<div class="chips" id="chips">${chips}</div>`
    + (heroF ? hero(heroF, heroLabel) : '')
    + (story ? `<div class="section" style="margin-bottom:0"><div class="section-h big"><span>Zusammenfassung</span></div></div>${storyCard(story)}<div style="height:10px"></div>` : '')
    + (groups || `<div class="empty">An diesem Tag sind keine Spiele angesetzt.</div>`)
    + updatedLine();
};

pages.turnier = () => {
  if (!S.t) return nav({ title: 'Turnier', right: gearBtn }) + largeTitle('Turnier') + loadingOrError();
  const R = S.t.rounds;
  if (S.round == null) {
    const cur = R.findIndex(r => r.fixtures.some(f => f.p1 && f.p2 && !f.done));
    S.round = cur >= 0 ? cur : R.findIndex(r => r.fixtures.some(f => !f.done));
    if (S.round < 0) S.round = R.length - 1;
  }
  const r = R[S.round];
  const slots = S.bracket.slots[S.round] || [];
  const segs = R.map((x, i) => `<button data-round="${i}">${x.short}</button>`).join('');
  const done = r.fixtures.filter(f => f.done).length;
  let body = '';
  if (slots.length >= 8) {
    const per = slots.length / 4;
    for (let q = 0; q < 4; q++) {
      const part = slots.slice(q * per, (q + 1) * per);
      body += `<div class="section"><div class="section-h"><span>Viertel ${q + 1}</span></div><div class="group">${part.map(slotRow).join('')}</div></div>`;
    }
  } else {
    body = `<div class="section"><div class="group">${slots.map(slotRow).join('')}</div></div>`;
  }
  const dates = r.fixtures.map(f => f.date).filter(Boolean).sort();
  const span = dates.length ? (dates[0] === dates[dates.length - 1] ? fmtDayDate(dates[0]) : `${fmtDayDate(dates[0])} – ${fmtDayDate(dates[dates.length - 1])}`) : '';
  return nav({ title: 'Turnier', right: gearBtn })
    + largeTitle('Turnier', esc(`${wmName()} · ${S.t.venue || ''}`))
    + `<div class="seg" id="seg"><div class="thumb"></div>${segs}</div>`
    + `<div class="section"><div class="section-h big"><span>${esc(r.name)}</span></div><div class="section-f" style="padding:0 4px 12px;margin-top:-6px">Best of ${r.sets} Sätze · ${esc(span)} · ${done}/${r.fixtures.length} gespielt</div></div>`
    + body + updatedLine();
};

pages.spieler = () => {
  if (!S.t) return nav({ title: 'Spieler', right: gearBtn }) + largeTitle('Spieler') + loadingOrError();
  return nav({ title: 'Spieler', right: gearBtn }) + largeTitle('Spieler', 'Sortiert nach Order of Merit')
    + `<label class="search">${I.search}<input id="q" type="search" placeholder="Suchen" value="${esc(S.query)}" autocomplete="off" autocorrect="off" spellcheck="false"></label>`
    + `<div id="plist">${playerList()}</div>`;
};

function playerList() {
  const q = S.query.trim().toLowerCase();
  const ps = [...S.t.players.values()].filter(p => !q || p.name.toLowerCase().includes(q) || (p.nick || '').toLowerCase().includes(q) || countryName(p.cc).toLowerCase().includes(q));
  const withSt = ps.map(p => ({ p, st: playerStatus(p) }));
  const byRank = (a, b) => (a.p.rank ?? 999) - (b.p.rank ?? 999) || a.p.last.localeCompare(b.p.last);
  const inn = withSt.filter(x => !x.st.out).sort(byRank);
  const out = withSt.filter(x => x.st.out).sort((a, b) => (b.st.round ?? 0) - (a.st.round ?? 0) || byRank(a, b));
  const favs = withSt.filter(x => S.favs.has(x.p.id)).sort(byRank);
  const row = ({ p, st }) => `<a class="row has-flag tap${st.out ? ' dim' : ''}" href="#/spieler/${p.id}">
      <span class="rank">${p.rank ?? '–'}</span>${mini(p, 'big')}
      <div class="main"><div class="title">${esc(p.name)}</div><div class="subtitle">${st.live ? '<span style="color:var(--red)">● </span>' : ''}${esc(st.text || '')}</div>${p.nick ? `<div class="subtitle nick">„${esc(p.nick)}“ · ${esc(countryName(p.cc))}</div>` : `<div class="subtitle nick">${esc(countryName(p.cc))}</div>`}</div>
      ${S.favs.has(p.id) ? `<span class="star">${I.star}</span>` : ''}${I.chev}</a>`;
  let html = '';
  if (favs.length && !q) html += `<div class="section"><div class="section-h"><span>Favoriten</span></div><div class="group">${favs.map(row).join('')}</div></div>`;
  html += `<div class="section"><div class="section-h"><span>Noch dabei · ${inn.length}</span></div><div class="group">${inn.map(row).join('') || '<div class="row"><div class="main"><div class="subtitle">Keine Treffer</div></div></div>'}</div></div>`;
  if (out.length) html += `<div class="section"><div class="section-h"><span>Ausgeschieden · ${out.length}</span></div><div class="group">${out.map(row).join('')}</div></div>`;
  return html;
}

pages.player = (id) => {
  const p = S.t && S.t.players.get(id);
  if (!p) return nav({ title: '', back: 'Zurück' }) + loadingOrError();
  const st = playerStatus(p);
  const fav = S.favs.has(p.id);
  const path = playerSlots(S.bracket, p.id).filter(s => s.fixture && s.fixture.p1 && s.fixture.p2 && (s.fixture.done || s.fixture.live));
  const nx = !st.out && !st.champion ? nextInfo(S.t, S.bracket, p.id) : null;
  const age = p.dob ? Math.floor((Date.now() - new Date(p.dob)) / 31557600000) : null;
  const badge = st.champion ? '<span class="badge in">Weltmeister</span>' : st.live ? '<span class="badge live">● Live</span>' : st.out ? '<span class="badge out">Ausgeschieden</span>' : '<span class="badge in">Noch im Turnier</span>';
  const info = [
    ['chart', '#5856d6', 'Order of Merit', S.oom.get(p.id) ? `#${S.oom.get(p.id).pos}` : (p.rank ? `#${p.rank}` : 'ohne Platz')],
    ['globe', '#30b0c7', 'Nation', `${flag(p.cc)} ${countryName(p.cc)}`],
    age ? ['cake', '#ff9500', 'Alter', `${age} Jahre`] : null,
    S.oom.get(p.id) ? ['money', '#34c759', 'Preisgeld (2 Jahre)', `£${S.oom.get(p.id).value.toLocaleString('de-DE')}`] : null,
  ].filter(Boolean);
  const nextBlock = nx && !nx.out ? `<div class="section"><div class="section-h"><span>Nächstes Spiel</span></div><div class="group">
      ${nx.slot.fixture && nx.opponent && nx.slot.fixture.p1 && nx.slot.fixture.p2 ? matchRow(nx.slot.fixture, { showDate: true }) : `<div class="row has-icon">${icon('arrow', '#007aff')}<div class="main"><div class="title">${esc(nx.oppText)}</div><div class="subtitle">${esc(nx.round)}${nx.when ? ' · ' + esc(nx.when) : ''}</div></div></div>`}
    </div></div>` : '';
  return nav({ title: p.name, back: backLabel(), right: `<button class="glass-btn icon" data-fav="${p.id}" aria-label="Favorit" style="color:${fav ? 'var(--yellow)' : 'var(--label)'}">${fav ? I.star : I.starO}</button>` })
    + `<div class="phead">${avatar(p, 400, 'portrait')}<h1>${esc(p.name)}</h1><div class="sub">${esc(p.nick ? `„${p.nick}“` : '')}</div>${badge}</div>`
    + nextBlock
    + (path.length ? `<div class="section"><div class="section-h"><span>Turnierweg</span></div><div class="group">${path.map(s => matchRow(s.fixture, { showDate: true })).join('')}</div></div>` : '')
    + `<div class="section"><div class="section-h"><span>Profil</span></div><div class="group">${info.map(([ic, c, l, v]) => `<div class="row has-icon">${icon(ic, c)}<div class="main"><div class="title">${esc(l)}</div></div><div class="value">${v}</div></div>`).join('')}</div><div class="section-f">Order of Merit = offizielle PDC-Weltrangliste, berechnet aus dem Preisgeld der Ranglistenturniere der letzten zwei Jahre.</div></div>`
    + `<div class="section"><div class="group"><button class="row btn-row" data-fav="${p.id}"><div class="main"><div class="title" style="color:var(--tint)">${fav ? 'Aus Favoriten entfernen' : 'Zu Favoriten hinzufügen'}</div></div></button></div><div class="section-f">Favoriten werden in „Heute“ und in der Spielerliste hervorgehoben.</div></div>`;
};

pages.match = (id) => {
  const f = S.t && fixturesById().get(id);
  if (!f) return nav({ title: '', back: 'Zurück' }) + loadingOrError();
  const round = S.t.rounds[f.round];
  const label = f.live ? 'Live' : f.done ? 'Beendet' : fmtDay(f.start);
  const nx = f.done ? nextInfo(S.t, S.bracket, f.winner) : null;
  const rows = [
    ['trophy', '#ff9500', 'Runde', round.name],
    ['target', '#ff3b30', 'Modus', `Best of ${round.sets} Sätze`],
    ['clock', '#007aff', 'Beginn', `${fmtDay(f.start)}, ${fmtTime(f.start)} Uhr`],
    ['globe', '#30b0c7', 'Ort', S.t.venue || ''],
  ];
  const prow = (p) => `<a class="row has-flag tap" href="#/spieler/${p.id}"><span class="rank">${p.rank ?? '–'}</span>${mini(p, 'big')}<div class="main"><div class="title">${esc(p.name)}</div><div class="subtitle">${esc(p.nick ? `„${p.nick}“ · ${countryName(p.cc)}` : countryName(p.cc))}</div></div>${I.chev}</a>`;
  return nav({ title: `${f.p1.last} – ${f.p2.last}`, back: backLabel(), alwaysTitle: false })
    + `<div style="height:6px"></div>` + hero(f, label)
    + (nx && !nx.out ? `<div class="section"><div class="section-h"><span>Wie geht's weiter für ${esc(f.win.last)}?</span></div><div class="group"><div class="row has-icon">${icon(nx.champion ? 'trophy' : 'arrow', nx.champion ? '#ff9500' : '#34c759')}<div class="main"><div class="title">${esc(nx.champion ? 'Weltmeister!' : nx.oppText)}</div><div class="subtitle">${esc(nx.champion ? S.t.name : `${nx.round}${nx.when ? ' · ' + nx.when : ''}`)}</div></div></div></div></div>` : '')
    + `<div class="section"><div class="section-h"><span>Spiel</span></div><div class="group">${rows.map(([ic, c, l, v]) => `<div class="row has-icon">${icon(ic, c)}<div class="main"><div class="title">${esc(l)}</div></div><div class="value">${esc(v)}</div></div>`).join('')}</div></div>`
    + `<div class="section"><div class="section-h"><span>Spieler</span></div><div class="group">${prow(f.p1)}${prow(f.p2)}</div></div>`;
};

function storyCard(s) {
  return `<a class="story-card" href="#/story/${esc(s.id)}"><div class="art k-${esc(s.kind || 'Tag')}"><span class="pill">${esc(s.kind || 'Tageszusammenfassung')}</span></div>
    <div class="txt"><div class="k">${esc(fmtDayDate(s.date))}</div><h3>${esc(s.title)}</h3><p>${esc(s.teaser || '')}</p></div></a>`;
}

pages.storys = () => nav({ title: 'Storys', right: gearBtn }) + largeTitle('Storys', 'Zusammenfassungen und besondere Momente')
  + (S.stories.length ? S.stories.map(storyCard).join('') : `<div class="empty">${I.stories}Nach jedem WM-Tag erscheint hier die Zusammenfassung mit den Highlights.</div>`);

pages.story = (id) => {
  const s = S.stories.find(x => x.id === id);
  if (!s) return nav({ title: '', back: 'Storys' }) + `<div class="empty">Story nicht gefunden.</div>`;
  const hl = (s.highlights || []).map(h => `<div class="hl">${icon(h.icon || 'sparkles', ({ trophy: '#ff9500', calendar: '#ff3b30', sparkles: '#5856d6', bolt: '#ffcc00', flame: '#ff3b30', target: '#34c759', person: '#007aff' })[h.icon] || '#5856d6')}<div><div class="t">${esc(h.title)}</div><div class="d">${esc(h.text)}</div></div></div>`).join('');
  const results = (s.results || []).length ? `<div class="section"><div class="section-h"><span>Ergebnisse</span></div><div class="group">${s.results.map(r => `<div class="row"><div class="main"><div class="title tabular">${esc(r)}</div></div></div>`).join('')}</div></div>` : '';
  return nav({ title: s.title, back: backLabel() })
    + `<div class="large-title"><div class="sub" style="text-transform:uppercase;font-size:13px">${esc(s.kind || 'Tageszusammenfassung')} · ${esc(fmtDayDate(s.date))}</div><h1 style="margin-top:4px">${esc(s.title)}</h1></div>`
    + (s.teaser ? `<div class="prose" style="color:var(--label2);margin-top:6px">${esc(s.teaser)}</div>` : '')
    + (hl ? `<div class="section"><div class="section-h"><span>Highlights</span></div><div class="group">${hl}</div></div>` : '')
    + `<div class="prose">${(s.body || []).map(p => `<p>${esc(p)}</p>`).join('')}</div>`
    + results;
};

pages.einstellungen = () => {
  const perm = 'Notification' in window ? Notification.permission : 'unsupported';
  const sub = store.get('sub', null);
  const th = store.get('theme', 'system');
  let pushRows;
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
    pushRows = `<div class="row has-icon">${icon('bell', '#ff3b30')}<div class="main"><div class="title">Mitteilungen</div><div class="subtitle">${isStandalone() ? 'Auf diesem Gerät nicht verfügbar' : 'Erst zum Home-Bildschirm hinzufügen'}</div></div></div>`;
  } else if (sub && perm === 'granted') {
    pushRows = `<div class="row has-icon">${icon('bell', '#ff3b30')}<div class="main"><div class="title">Mitteilungen</div><div class="subtitle">Aktiv auf diesem Gerät</div></div><span class="switch on"></span></div>
      <button class="row has-icon" data-act="copy">${icon('copy', '#8e8e93')}<div class="main"><div class="title">Geräte-Code kopieren</div><div class="subtitle">Einmalig an Claude schicken</div></div>${I.chev}</button>
      <button class="row has-icon" data-act="test">${icon('bolt', '#ff9500')}<div class="main"><div class="title">Test-Mitteilung</div><div class="subtitle">Zeigt sofort eine Mitteilung an</div></div>${I.chev}</button>`;
  } else {
    pushRows = `<button class="row has-icon" data-act="push">${icon('bell', '#ff3b30')}<div class="main"><div class="title">Mitteilungen</div><div class="subtitle">${perm === 'denied' ? 'In iOS-Einstellungen blockiert' : 'Bei jedem Spielende benachrichtigen'}</div></div><span class="switch"></span></button>`;
  }
  const themeSeg = ['system', 'light', 'dark'].map(v => `<button data-theme-set="${v}">${{ system: 'Automatisch', light: 'Hell', dark: 'Dunkel' }[v]}</button>`).join('');
  return nav({ title: 'Einstellungen', back: backLabel() }) + largeTitle('Einstellungen')
    + `<div class="section"><div class="group">${pushRows}</div><div class="section-f">Du bekommst eine Mitteilung nach jedem Spiel mit Endstand und nächstem Gegner, nach jeder Session eine Kurzübersicht und abends die Tageszusammenfassung.${!isStandalone() ? ' Auf dem iPhone funktioniert das nur, wenn Finish über „Teilen → Zum Home-Bildschirm“ installiert ist.' : ''}</div></div>`
    + `<div class="section"><div class="section-h"><span>Darstellung</span></div></div><div class="seg" id="themeSeg" data-val="${th}"><div class="thumb"></div>${themeSeg}</div>`
    + `<div class="section"><div class="section-h"><span>Favoriten</span></div><div class="group">
        <a class="row has-icon" href="#/spieler">${icon('star', '#ffcc00')}<div class="main"><div class="title">Favoriten</div></div><div class="value">${S.favs.size}</div>${I.chev}</a></div>
        <div class="section-f">Favoriten setzt du über den Stern auf der Seite eines Spielers.</div></div>`
    + `<div class="section"><div class="section-h"><span>Info</span></div><div class="group">
        <div class="row has-icon">${icon('trophy', '#ff9500')}<div class="main"><div class="title">Turnier</div></div><div class="value">${esc(S.t ? wmName() : '–')}</div></div>
        <div class="row has-icon">${icon('globe', '#007aff')}<div class="main"><div class="title">Datenquelle</div></div><div class="value">PDC (offiziell)</div></div>
        <div class="row has-icon">${icon('clock', '#34c759')}<div class="main"><div class="title">Aktualisiert</div></div><div class="value">${S.t ? fmtTime(S.t.fetchedAt) + ' Uhr' : '–'}</div></div>
        <div class="row has-icon">${icon('info', '#8e8e93')}<div class="main"><div class="title">Version</div></div><div class="value">${esc(S.config.version || '1.0')}</div></div>
      </div><div class="section-f">Finish zeigt die Daten so, wie PDC sie veröffentlicht. Keine Werbung, kein Tracking.</div></div>`;
};

function loadingOrError() {
  if (S.loading) return '<div class="spinner"></div>';
  return `<div class="empty">${I.info}Die Ergebnisse konnten gerade nicht geladen werden.<br>${esc(S.error || '')}<br><br><button class="glass-btn" data-act="reload">Erneut versuchen</button></div>`;
}
function updatedLine() {
  if (!S.t) return '';
  return `<div class="updated">${S.error ? 'Offline · ' : ''}Stand ${fmtTime(S.t.fetchedAt)} Uhr · Daten: PDC</div>`;
}

/* ================= Router / Navigation ================= */
function parse(route) {
  const [name, arg] = route.split('/');
  const map = { heute: 'heute', turnier: 'turnier', spieler: arg ? 'player' : 'spieler', storys: 'storys', story: 'story', match: 'match', einstellungen: 'einstellungen' };
  return { page: map[name] || 'heute', arg };
}
const TAB_OF = { heute: 'heute', turnier: 'turnier', spieler: 'spieler', storys: 'storys' };
function backLabel() {
  const st = S.stacks[S.tab];
  const prev = st[st.length - 2];
  if (!prev) return 'Zurück';
  const p = parse(prev);
  return ({ heute: 'Heute', turnier: 'Turnier', spieler: 'Spieler', storys: 'Storys', player: 'Spieler', match: 'Spiel', story: 'Story', einstellungen: 'Einstellungen' })[p.page] || 'Zurück';
}

const app = document.getElementById('app');
let current = null;

function renderPage(route) {
  const { page, arg } = parse(route);
  const el = document.createElement('div');
  el.className = 'page' + (['player', 'match', 'story', 'einstellungen'].includes(page) ? ' detail' : '');
  el.dataset.route = route;
  el.innerHTML = (pages[page] || pages.heute)(arg);
  el.addEventListener('scroll', () => { el.classList.toggle('scrolled', el.scrollTop > 30); S.scroll[route] = el.scrollTop; }, { passive: true });
  return el;
}

function after(el) {
  const seg = $('#seg', el);
  if (seg) placeThumb(seg, seg.querySelector(`[data-round="${S.round}"]`));
  const ts = $('#themeSeg', el);
  if (ts) placeThumb(ts, ts.querySelector(`[data-theme-set="${store.get('theme', 'system')}"]`));
  const chips = $('#chips', el);
  if (chips) { const on = chips.querySelector('.on'); if (on) chips.scrollLeft = on.offsetLeft - chips.clientWidth / 2 + on.clientWidth / 2; }
  const q = $('#q', el);
  if (q) q.addEventListener('input', () => { S.query = q.value; $('#plist', el).innerHTML = playerList(); });
}
function placeThumb(seg, btn) {
  const th = seg.querySelector('.thumb');
  if (!btn || !th) return;
  th.style.left = btn.offsetLeft + 'px';
  th.style.width = btn.offsetWidth + 'px';
  seg.querySelectorAll('button').forEach(b => b.style.fontWeight = b === btn ? '600' : '500');
}

function show(route, anim) {
  const el = renderPage(route);
  const old = current;
  app.appendChild(el);
  after(el);
  if (S.scroll[route] && anim !== 'push') el.scrollTop = S.scroll[route];
  el.classList.toggle('scrolled', el.scrollTop > 30);
  if (old) {
    if (anim === 'push') { el.classList.add('push-in'); old.classList.add('under-out'); }
    else if (anim === 'pop') { app.insertBefore(el, old); el.classList.add('under-in'); old.classList.add('push-out'); }
    else el.classList.add('fade-in');
    const o = old;
    setTimeout(() => o.remove(), anim ? 430 : 0);
  }
  current = el;
  const hash = '#/' + route;
  if (location.hash !== hash) history.replaceState(null, '', hash);
  updateTabbar();
}

function refresh() {
  if (!current) return;
  const route = current.dataset.route;
  const top = current.scrollTop;
  const el = renderPage(route);
  app.replaceChild(el, current);
  current = el;
  after(el);
  el.scrollTop = top;
  el.classList.toggle('scrolled', top > 30);
}

function go(route) {
  const tab = TAB_OF[route.split('/')[0]];
  if (tab && route === tab) { switchTab(tab); return; }
  S.stacks[S.tab].push(route);
  show(route, 'push');
}
function back() {
  const st = S.stacks[S.tab];
  if (st.length < 2) return;
  const leaving = st.pop();
  delete S.scroll[leaving];
  show(st[st.length - 1], 'pop');
}
function switchTab(tab) {
  if (tab === S.tab) {
    const st = S.stacks[tab];
    if (st.length > 1) { S.stacks[tab] = [st[0]]; show(st[0], 'pop'); }
    else if (current) current.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  S.tab = tab;
  const st = S.stacks[tab];
  show(st[st.length - 1], null);
}

/* Tab-Leiste */
const tabbar = document.createElement('nav');
tabbar.className = 'tabbar';
tabbar.innerHTML = '<div class="lens"></div>' + TABS.map(t => `<button data-tab="${t.id}">${I[t.icon]}<span>${t.label}</span></button>`).join('');
document.body.appendChild(tabbar);
function updateTabbar() {
  tabbar.querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.tab === S.tab));
  const on = tabbar.querySelector('.on'), lens = tabbar.querySelector('.lens');
  if (on) { lens.style.left = on.offsetLeft + 'px'; lens.style.width = on.offsetWidth + 'px'; }
}
window.addEventListener('resize', updateTabbar);

/* Klicks */
document.addEventListener('click', async (e) => {
  const a = e.target.closest('a[href^="#/"]');
  if (a) { e.preventDefault(); go(a.getAttribute('href').slice(2)); return; }
  const t = e.target.closest('[data-tab],[data-back],[data-go],[data-day],[data-round],[data-fav],[data-act],[data-theme-set]');
  if (!t) return;
  if (t.dataset.tab) switchTab(t.dataset.tab);
  else if (t.hasAttribute('data-back')) back();
  else if (t.dataset.go) go(t.dataset.go);
  else if (t.dataset.day) { S.day = t.dataset.day; refresh(); }
  else if (t.dataset.round) { S.round = +t.dataset.round; refresh(); }
  else if (t.dataset.fav) {
    const id = t.dataset.fav;
    S.favs.has(id) ? S.favs.delete(id) : S.favs.add(id);
    store.set('favs', [...S.favs]);
    toast(S.favs.has(id) ? 'Zu Favoriten hinzugefügt' : 'Aus Favoriten entfernt');
    refresh();
  }
  else if (t.dataset.themeSet) { store.set('theme', t.dataset.themeSet); applyTheme(); refresh(); }
  else if (t.dataset.act === 'reload') { S.loading = true; refresh(); await loadLive(); refresh(); }
  else if (t.dataset.act === 'push') enablePush();
  else if (t.dataset.act === 'copy') copyCode();
  else if (t.dataset.act === 'test') testNotification();
});

/* Wischgeste zurück (vom linken Rand) */
let sx = null, sy = null;
document.addEventListener('touchstart', (e) => { const x = e.touches[0].clientX; if (x < 24 && S.stacks[S.tab].length > 1) { sx = x; sy = e.touches[0].clientY; } }, { passive: true });
document.addEventListener('touchend', (e) => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx, dy = Math.abs(e.changedTouches[0].clientY - sy); if (dx > 70 && dy < 60) back(); sx = null; }, { passive: true });

let toastEl;
function toast(msg) {
  if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; document.body.appendChild(toastEl); }
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastEl._t);
  toastEl._t = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

/* ================= Push ================= */
function urlB64ToUint8Array(b64) {
  const pad = '='.repeat((4 - b64.length % 4) % 4);
  const raw = atob((b64 + pad).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from([...raw].map(c => c.charCodeAt(0)));
}
async function enablePush() {
  if (!isStandalone() && /iPhone|iPad/.test(navigator.userAgent)) { toast('Erst über Teilen → „Zum Home-Bildschirm“ installieren'); return; }
  try {
    const perm = await Notification.requestPermission();
    if (perm !== 'granted') { toast('Mitteilungen wurden nicht erlaubt'); refresh(); return; }
    const reg = await navigator.serviceWorker.ready;
    let sub = await reg.pushManager.getSubscription();
    if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlB64ToUint8Array(S.config.vapidPublicKey) });
    store.set('sub', sub.toJSON());
    toast('Mitteilungen aktiviert');
    refresh();
    setTimeout(copyCode, 400);
  } catch (e) { toast('Fehler: ' + e.message); }
}
function deviceCode() {
  const sub = store.get('sub', null);
  if (!sub) return '';
  return 'FINISH:' + btoa(unescape(encodeURIComponent(JSON.stringify({ subscription: sub, device: (navigator.userAgent.match(/iPhone|iPad|Mac|Android/) || ['Gerät'])[0], created: new Date().toISOString() }))));
}
async function copyCode() {
  const code = deviceCode();
  if (!code) return;
  try { await navigator.clipboard.writeText(code); toast('Code kopiert – schick ihn Claude im Chat'); }
  catch {
    if (navigator.share) { try { await navigator.share({ text: code }); } catch {} }
    else prompt('Geräte-Code', code);
  }
}
async function testNotification() {
  const reg = await navigator.serviceWorker.ready;
  reg.showNotification('Littler 3:1 Kist', { body: 'Nächster Gegner: Kuivenhoven oder Sevada', icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'test' });
}

/* ================= Start ================= */
async function start() {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js', { scope: './' }).catch(() => {});
  const r = (location.hash || '').replace(/^#\/?/, '') || 'heute';
  await loadStatic();
  const { page } = parse(r);
  const tab = TAB_OF[r.split('/')[0]] || 'heute';
  S.tab = tab;
  if (['player', 'match', 'story', 'einstellungen'].includes(page)) S.stacks[tab] = [tab, r];
  // Sofort mit Cache anzeigen, dann live laden
  try { const c = localStorage.getItem('finish.cache'); if (c) { ingest(JSON.parse(c)); S.loading = false; } } catch {}
  show(S.stacks[S.tab][S.stacks[S.tab].length - 1], null);
  await Promise.all([loadLive(), loadOom()]);
  refresh();
  schedule();
}
window.addEventListener('hashchange', () => {
  const r = location.hash.replace(/^#\/?/, '');
  if (current && r && r !== current.dataset.route) go(r);
});
navigator.serviceWorker && navigator.serviceWorker.addEventListener('message', (e) => {
  if (e.data && e.data.type === 'open' && e.data.route) go(e.data.route);
});
start();

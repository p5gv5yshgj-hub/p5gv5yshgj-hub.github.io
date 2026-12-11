// Finish – gemeinsame Logik für App (Browser) und Push-Job (Node).
// Keine DOM-Abhängigkeiten.

export const TOURNAMENT_ID = '10873';
export const API_URL = `https://tournaments.darts.web.gc.pdcservices.co.uk/v2/${TOURNAMENT_ID}`;
export const OOM_URL = 'https://rankings.darts.web.gc.pdcservices.co.uk/v2/2YEAR?page.size=400';
export const IMG_URL = (img, size = 300) => img ? `https://images.gc.pdcservices.co.uk/fit-in/${size}x${size}/${img}` : '';
export const TZ = 'Europe/Berlin';

const ROUND_NAMES = ['Runde 1', 'Runde 2', 'Runde 3', 'Achtelfinale', 'Viertelfinale', 'Halbfinale', 'Finale'];
const ROUND_SHORT = ['R1', 'R2', 'R3', 'AF', 'VF', 'HF', 'F'];

export const norm = (s) => (s || '')
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/[^a-z]/g, '');

const fullName = (p) => p ? `${p.firstName || ''} ${p.lastName || ''}`.trim() : '';

function player(p) {
  if (!p) return null;
  return {
    id: String(p.participantID),
    first: p.firstName || '',
    last: p.lastName || '',
    name: fullName(p),
    nick: p.nickname || '',
    cc: p.countryCode || '',
    rank: p.ranking ?? null,
    dob: p.dob || null,
    prize: p.prizeMoney ?? null,
    img: (p.media && p.media.find(m => m.type === 'profile') || (p.media || [])[0] || {}).image || '',
  };
}

// Startzeit der API ist UTC.
export function toDate(date, time) {
  if (!date) return null;
  const t = (time || '00:00:00').slice(0, 8);
  const d = new Date(`${date}T${t}Z`);
  return isNaN(d) ? null : d;
}

/** Rohdaten der PDC-Schnittstelle in ein einfaches Modell umwandeln. */
export function parseTournament(json) {
  const a = json.data.attributes;
  const stages = [...a.stages].sort((x, y) => (y.numberOfFixtures || 0) - (x.numberOfFixtures || 0));
  const players = new Map();
  const rounds = stages.map((s, i) => {
    const fixtures = (s.fixtures || []).map(f => {
      const p1 = player(f.participant1), p2 = player(f.participant2);
      [p1, p2].forEach(p => { if (p && !players.has(p.id)) players.set(p.id, p); });
      const s1 = f.participant1Score, s2 = f.participant2Score;
      const winner = f.winnerParticipantID != null ? String(f.winnerParticipantID) : null;
      const started = (s1 || 0) + (s2 || 0) > 0;
      const st = (f.status || '').toLowerCase();
      // PDC liefert während des Spiels keine Zwischenstände (Status bleibt "Fixture", 0:0).
      // Deshalb gilt ein Spiel als laufend, sobald die Anstoßzeit erreicht ist und noch kein Sieger feststeht.
      const startD = toDate(f.startDate, f.startTime);
      const sinceStart = startD ? Date.now() - startD.getTime() : -1;
      const live = !winner && !!(f.participant1 && f.participant2) && (started || (st && st !== 'fixture' && st !== 'result') || (sinceStart >= 0 && sinceStart < 3 * 3600e3));
      return {
        id: String(f.fixtureID),
        round: i,
        status: f.status,
        start: toDate(f.startDate, f.startTime),
        date: f.startDate,
        p1, p2, s1, s2, winner, hasScore: started,
        done: !!winner,
        live,
        loser: winner ? (p1 && p1.id === winner ? p2 : p1) : null,
        win: winner ? (p1 && p1.id === winner ? p1 : p2) : null,
      };
    });
    return {
      index: i,
      name: ROUND_NAMES[i] || (s.stage && s.stage.name) || `Runde ${i + 1}`,
      short: ROUND_SHORT[i] || '',
      apiName: s.stage && s.stage.name,
      sets: s.numberOfSets,
      fixtures,
      firstDate: fixtures.map(f => f.date).filter(Boolean).sort()[0] || null,
    };
  });
  return {
    id: a.tournamentID,
    name: a.name,
    venue: a.venue,
    startDate: a.startDate,
    endDate: a.endDate,
    rounds,
    players,
    fetchedAt: new Date(),
  };
}

/**
 * Turnierbaum aus der Auslosung (draw.json) und den PDC-Spielen aufbauen.
 * slots[r][j] = { a, b, fixture } – a/b sind Spieler oder null (noch offen).
 */
export function buildBracket(t, draw) {
  const byName = new Map();
  t.players.forEach(p => byName.set(norm(p.name), p));
  const r1 = draw.quarters.flat();
  const R = t.rounds.length;
  const slots = [];
  const unresolved = [];

  const findFixture = (r, a, b) => {
    const list = (t.rounds[r] || {}).fixtures || [];
    if (a && b) return list.find(f => f.p1 && f.p2 && ((f.p1.id === a.id && f.p2.id === b.id) || (f.p1.id === b.id && f.p2.id === a.id))) || null;
    const one = a || b;
    if (!one) return null;
    return list.find(f => (f.p1 && f.p1.id === one.id) || (f.p2 && f.p2.id === one.id)) || null;
  };

  slots[0] = r1.map(([n1, n2], j) => {
    const a = byName.get(norm(n1)) || null, b = byName.get(norm(n2)) || null;
    if (!a) unresolved.push(n1);
    if (!b) unresolved.push(n2);
    return { r: 0, j, a, b, fixture: findFixture(0, a, b) };
  });

  for (let r = 1; r < R; r++) {
    const prev = slots[r - 1];
    slots[r] = [];
    for (let j = 0; j < prev.length / 2; j++) {
      const c1 = prev[2 * j], c2 = prev[2 * j + 1];
      let a = c1.fixture && c1.fixture.win || null;
      let b = c2.fixture && c2.fixture.win || null;
      const fixture = findFixture(r, a, b);
      // PDC trägt Spieler manchmal schon vorab ein – fehlende Seite aus dem PDC-Spiel übernehmen.
      if (fixture && (a || b) && !(a && b)) {
        const known = a || b;
        const other = fixture.p1 && fixture.p1.id !== known.id ? fixture.p1 : (fixture.p2 && fixture.p2.id !== known.id ? fixture.p2 : null);
        if (other) { if (a) b = other; else a = other; }
      }
      slots[r].push({ r, j, a, b, fixture, c1, c2 });
    }
  }
  return { slots, unresolved };
}

/** Pfad eines Spielers durch den Baum: alle Slots, in denen er steht. */
export function playerSlots(bracket, id) {
  const out = [];
  bracket.slots.forEach(round => round.forEach(s => {
    if ((s.a && s.a.id === id) || (s.b && s.b.id === id)) out.push(s);
  }));
  return out;
}

const fmtDay = (d) => d ? d.toLocaleDateString('de-DE', { timeZone: TZ, weekday: 'short', day: '2-digit', month: '2-digit' }) : '';
const fmtDayDate = (iso) => iso ? new Date(iso + 'T12:00:00Z').toLocaleDateString('de-DE', { timeZone: TZ, weekday: 'short', day: '2-digit', month: '2-digit' }) : '';
export const fmtTime = (d) => d ? d.toLocaleTimeString('de-DE', { timeZone: TZ, hour: '2-digit', minute: '2-digit' }) : '';
export { fmtDay, fmtDayDate };

/** Beschreibung des nächsten Spiels für einen Spieler, der gerade gewonnen hat. */
export function nextInfo(t, bracket, playerId) {
  const path = playerSlots(bracket, playerId);
  if (!path.length) return null;
  const cur = path[path.length - 1];
  if (cur.fixture && cur.fixture.done) {
    if (cur.fixture.winner === playerId && cur.r === t.rounds.length - 1) return { champion: true, text: 'Weltmeister 🏆' };
    if (cur.fixture.winner !== playerId) return { out: true, text: 'Ausgeschieden' };
  }
  // cur ist das nächste (oder laufende) Spiel des Spielers
  const opp = cur.a && cur.a.id === playerId ? cur.b : cur.a;
  const sibling = cur.a && cur.a.id === playerId ? cur.c2 : cur.c1;
  const round = t.rounds[cur.r];
  let when = '';
  if (cur.fixture && cur.fixture.start && opp) when = `${fmtDay(cur.fixture.start)}, ${fmtTime(cur.fixture.start)} Uhr`;
  else if (round && round.firstDate) when = `ab ${fmtDayDate(round.firstDate)}`;
  let oppText;
  if (opp) oppText = opp.name;
  else if (sibling) {
    const names = sibling.r === 0
      ? [sibling.a, sibling.b].map(p => p ? p.last : '?')
      : [sibling.a, sibling.b].map(p => p ? p.last : 'offen');
    oppText = sibling.a || sibling.b ? `${names[0]} oder ${names[1]}` : 'noch offen';
  } else oppText = 'noch offen';
  return { round: round ? round.name : '', opponent: opp, oppText, when, slot: cur, text: `${round ? round.name : ''}: ${oppText}${when ? ` (${when})` : ''}` };
}

/** Spiele nach Session (Nachmittag/Abend) gruppieren – Grenze 17:00 UTC. */
export function sessionKey(f) {
  if (!f.start) return null;
  const iso = f.start.toISOString();
  const day = iso.slice(0, 10);
  return `${day}-${f.start.getUTCHours() < 17 ? 'A' : 'E'}`;
}
export const sessionLabel = (key) => key && key.endsWith('A') ? 'Nachmittag' : 'Abend';

export function allFixtures(t) {
  return t.rounds.flatMap(r => r.fixtures);
}

/** Echte (angesetzte) Spiele mit beiden Spielern. */
export function realFixtures(t) {
  return allFixtures(t).filter(f => f.p1 && f.p2 && f.start);
}

export function berlinDay(d) {
  return d.toLocaleDateString('sv-SE', { timeZone: TZ }); // YYYY-MM-DD
}

export function scoreLine(f) {
  if (!f.p1 || !f.p2) return '';
  const w = f.win, l = f.loser;
  if (f.done) {
    const ws = w.id === f.p1.id ? f.s1 : f.s2, ls = w.id === f.p1.id ? f.s2 : f.s1;
    return `${w.last} ${ws}:${ls} ${l.last}`;
  }
  return `${f.p1.last} ${f.s1 ?? 0}:${f.s2 ?? 0} ${f.p2.last}`;
}

const SUB = { 'GB-ENG': '🏴\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}', 'GB-SCT': '🏴\u{E0067}\u{E0062}\u{E0073}\u{E0063}\u{E0074}\u{E007F}', 'GB-WLS': '🏴\u{E0067}\u{E0062}\u{E0077}\u{E006C}\u{E0073}\u{E007F}', 'GB-NIR': '🇬🇧' };
export function flag(cc) {
  if (!cc) return '🏳️';
  if (SUB[cc]) return SUB[cc];
  const c = cc.slice(0, 2).toUpperCase();
  if (!/^[A-Z]{2}$/.test(c)) return '🏳️';
  return String.fromCodePoint(...[...c].map(ch => 0x1F1E6 + ch.charCodeAt(0) - 65));
}

const COUNTRY = { 'GB-ENG': 'England', 'GB-SCT': 'Schottland', 'GB-WLS': 'Wales', 'GB-NIR': 'Nordirland' };
export function countryName(cc) {
  if (!cc) return '';
  if (COUNTRY[cc]) return COUNTRY[cc];
  try { return new Intl.DisplayNames(['de'], { type: 'region' }).of(cc.slice(0, 2).toUpperCase()); } catch { return cc; }
}

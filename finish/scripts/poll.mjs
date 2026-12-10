// Finish – Push-Job. Läuft in GitHub Actions.
// Fragt die PDC-Schnittstelle jede Minute ab, solange Spiele laufen oder bald beginnen,
// und schickt Web-Push-Nachrichten: Spielende, Session-Ende, Tageszusammenfassung.

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import webpush from 'web-push';
import {
  API_URL, parseTournament, buildBracket, nextInfo, realFixtures, sessionKey, sessionLabel,
  scoreLine, fmtTime, fmtDayDate, berlinDay,
} from '../js/core.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');                     // finish/
const STATE_DIR = process.env.STATE_DIR || path.resolve(ROOT, '..', 'state');
const STATE_FILE = path.join(STATE_DIR, 'state.json');
const SUBS_FILE = path.join(STATE_DIR, 'subscriptions.json');
const DRAW = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'draw.json'), 'utf8'));
const STORIES_FILE = path.join(ROOT, 'data', 'stories.json');
const CONFIG = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'config.json'), 'utf8'));

const MODE = process.env.MODE || 'schedule';               // schedule | workflow_dispatch | push
const TEST = process.env.TEST === 'true';
const DRY = process.env.DRY === 'true';
const MAX_MS = 5 * 60 * 60 * 1000 + 20 * 60 * 1000;          // 5h20
const POLL_MS = 60 * 1000;
const LEAD_MS = 30 * 60 * 1000;                              // 30 min vor Spielbeginn starten
const t0 = Date.now();

const log = (...a) => console.log(new Date().toISOString(), ...a);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const readJSON = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return d; } };

let state = readJSON(STATE_FILE, {});
state = { initialized: false, matches: {}, sessions: {}, stories: {}, health: {}, ...state };
let subs = readJSON(SUBS_FILE, []);

const VAPID_PRIVATE = process.env.VAPID_PRIVATE;
if (VAPID_PRIVATE) webpush.setVapidDetails(CONFIG.vapidSubject, CONFIG.vapidPublicKey, VAPID_PRIVATE);
else log('WARNUNG: Secret FINISH_VAPID_PRIVATE fehlt – es werden keine Push-Nachrichten verschickt.');

function saveState(msg) {
  state.health.lastSave = new Date().toISOString();
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
  fs.writeFileSync(SUBS_FILE, JSON.stringify(subs, null, 2));
  if (DRY) return;
  try {
    execSync('git add -A', { cwd: STATE_DIR });
    execSync(`git -c user.name="finish-bot" -c user.email="finish-bot@users.noreply.github.com" commit -q -m "${msg}" || true`, { cwd: STATE_DIR, shell: '/bin/bash' });
    execSync('git push -q origin HEAD:finish-state', { cwd: STATE_DIR });
  } catch (e) { log('State-Push fehlgeschlagen:', e.message); }
}

async function send(payload) {
  log('PUSH', JSON.stringify(payload));
  if (DRY || !VAPID_PRIVATE) return;
  const alive = [];
  for (const s of subs) {
    try {
      await webpush.sendNotification(s.subscription || s, JSON.stringify(payload), { TTL: 6 * 3600, urgency: 'high' });
      alive.push(s);
    } catch (e) {
      if (e.statusCode === 404 || e.statusCode === 410) log('Abo abgelaufen, wird entfernt');
      else { log('Push-Fehler', e.statusCode, e.body || e.message); alive.push(s); }
    }
  }
  subs = alive;
}

async function fetchTournament() {
  if (process.env.MOCK_FILE) return parseTournament(JSON.parse(fs.readFileSync(process.env.MOCK_FILE, 'utf8')));
  const r = await fetch(API_URL, { headers: { 'accept': 'application/json', 'user-agent': 'Mozilla/5.0 (Finish-App; private use)' } });
  if (!r.ok) throw new Error(`PDC HTTP ${r.status}`);
  return parseTournament(await r.json());
}

function matchPayload(t, bracket, f) {
  const nx = nextInfo(t, bracket, f.win.id);
  let body = t.rounds[f.round].name;
  if (nx && nx.champion) body += ' · Weltmeister! 🏆';
  else if (nx && !nx.out) body += ` · Nächster Gegner: ${nx.oppText}${nx.when ? ` (${nx.when})` : ''}`;
  return { title: scoreLine(f), body, tag: `m-${f.id}`, url: `./#/match/${f.id}` };
}

function sessionPayload(key, list, all) {
  const day = key.slice(0, 10);
  const lines = list.sort((a, b) => a.start - b.start).map(scoreLine);
  const upcoming = all.filter(f => !f.done && f.start > new Date()).sort((a, b) => a.start - b.start)[0];
  let body = lines.join(' · ');
  if (upcoming) body += `\nWeiter geht's ${fmtDayDate(berlinDay(upcoming.start))} um ${fmtTime(upcoming.start)} Uhr.`;
  return { title: `${sessionLabel(key)}session beendet · ${fmtDayDate(day)}`, body, tag: `s-${key}`, url: './#/heute' };
}

async function checkStories() {
  const stories = readJSON(STORIES_FILE, []);
  for (const s of stories) {
    if (state.stories[s.id]) continue;
    if (!state.initialized) { state.stories[s.id] = 'skip'; continue; }
    if (s.push === false) { state.stories[s.id] = 'nopush'; continue; }
    await send({ title: s.pushTitle || `Tageszusammenfassung · ${fmtDayDate(s.date)}`, body: s.teaser || s.title, tag: `story-${s.id}`, url: `./#/story/${s.id}` });
    state.stories[s.id] = new Date().toISOString();
    saveState(`Story-Push ${s.id}`);
  }
}

async function tick() {
  const t = await fetchTournament();
  state.health.lastFetchOk = new Date().toISOString();
  state.health.lastError = null;
  const bracket = buildBracket(t, DRAW);
  if (bracket.unresolved.length) state.health.unresolved = bracket.unresolved;
  const all = realFixtures(t);
  let changed = false;

  for (const f of all.filter(f => f.done)) {
    if (state.matches[f.id]) continue;
    if (state.initialized) await send(matchPayload(t, bracket, f));
    state.matches[f.id] = new Date().toISOString();
    changed = true;
  }

  const bySession = new Map();
  for (const f of all) { const k = sessionKey(f); if (!k) continue; if (!bySession.has(k)) bySession.set(k, []); bySession.get(k).push(f); }
  for (const [k, list] of bySession) {
    if (state.sessions[k] || !list.every(f => f.done)) continue;
    if (state.initialized) await send(sessionPayload(k, list, all));
    state.sessions[k] = new Date().toISOString();
    changed = true;
  }

  if (!state.initialized) { state.initialized = true; changed = true; log('Erststart: bestehende Ergebnisse übernommen, keine Pushes.'); }
  if (changed || !fs.existsSync(path.join(STATE_DIR, 'results.json'))) {
    // Kompakte Ergebnisliste für die Tageszusammenfassung (Zeiten in deutscher Zeit)
    const results = all.map(f => ({
      id: f.id, round: t.rounds[f.round].name, dayBerlin: berlinDay(f.start), timeBerlin: fmtTime(f.start),
      p1: f.p1.name, p1Rank: f.p1.rank, p1Country: f.p1.cc, s1: f.s1,
      p2: f.p2.name, p2Rank: f.p2.rank, p2Country: f.p2.cc, s2: f.s2,
      done: f.done, winner: f.win ? f.win.name : null,
      next: f.done ? (nextInfo(t, bracket, f.win.id) || {}).text || null : null,
    })).sort((a, b) => (a.dayBerlin + a.timeBerlin).localeCompare(b.dayBerlin + b.timeBerlin));
    fs.writeFileSync(path.join(STATE_DIR, 'results.json'), JSON.stringify({ updated: new Date().toISOString(), results }, null, 1));
    saveState('Ergebnisse aktualisiert');
  }

  const now = Date.now();
  const active = all.some(f => f.live || (!f.done && f.start.getTime() - now < LEAD_MS && now - f.start.getTime() < 8 * 3600 * 1000));
  return { active, t };
}

async function main() {
  log(`Start (Modus ${MODE}${TEST ? ', Test' : ''}${DRY ? ', Trockenlauf' : ''}), ${subs.length} Abo(s)`);
  state.health.lastRun = new Date().toISOString();
  if (TEST) {
    await send({ title: 'Finish · Testnachricht', body: 'Push funktioniert. Du bekommst ab jetzt jedes Ergebnis direkt aufs iPhone.', tag: 'test', url: './' });
  }
  let errors = 0;
  for (;;) {
    let active = true;
    try {
      await checkStories();
      ({ active } = await tick());
      errors = 0;
    } catch (e) {
      errors++;
      log('FEHLER', e.message);
      state.health.lastError = `${new Date().toISOString()} ${e.message}`;
      if (errors >= 5) { saveState('Fehler protokolliert'); process.exitCode = 1; return; }
    }
    if (!active) { log('Gerade keine laufenden oder anstehenden Spiele – Ende.'); break; }
    if (Date.now() - t0 > MAX_MS) { log('Maximale Laufzeit erreicht – der nächste geplante Lauf übernimmt.'); break; }
    await sleep(POLL_MS);
  }
  saveState('Lauf beendet');
}

main();

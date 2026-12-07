"use strict";
// ================= Türme mit 3 Pfaden × 5 Stufen (Regel: ein Pfad bis 5, ein zweiter bis 2) =================
// Effekte: dmg×, rate× (kleiner = schneller), range×, pierce+, splash+, slow+, stun s, burn (Anteil/s), detect, ap (ignoriert Panzer),
// multi+ (Geschosse), knock+ px, crit+, income+, boss× , buffRate, buffRange, buffDmg, buffDetect, global
const U = (n, d, c, e) => ({ n, d, c, e });
const TOWERS = {
  kumpel: { n: 'Kumpel', cost: 45, range: 80, dmg: 5, rate: .45, unlock: 1, col: '#f2a531', kind: 'single', d: 'Schnelle Hiebe auf ein Ziel', paths: [
    [U('Scharfe Hacke', '+1 Ziel pro Hieb', 40, { pierce: 1 }), U('Doppelhacke', '+1 Ziel, +20 % Schaden', 90, { pierce: 1, dmg: 1.2 }), U('Presslufthammer', 'Durchschlägt Panzer, +2 Ziele', 260, { pierce: 2, ap: 1 }), U('Abbauhammer', '×2 Schaden, +3 Ziele', 900, { dmg: 2, pierce: 3 }), U('Kohlenhauer-Legende', '×3 Schaden, trifft 10 Ziele', 3400, { dmg: 3, pierce: 5 })],
    [U('Schnelle Schicht', 'Hiebe 20 % schneller', 60, { rate: .8 }), U('Akkord', 'Hiebe 25 % schneller', 140, { rate: .75 }), U('Zwei Kumpel', 'Doppelter Hieb', 380, { multi: 1 }), U('Kumpel-Kolonne', '×2 Tempo', 1200, { rate: .5 }), U('Ganze Schicht', '×2 Tempo, ×1,5 Schaden', 4200, { rate: .5, dmg: 1.5 })],
    [U('Grubenlampe am Helm', 'Sieht getarnte Gegner', 50, { detect: 1 }), U('Erfahrener Hauer', '+25 % Reichweite', 110, { range: 1.25 }), U('Wurfhacke', '+40 % Reichweite, +1 Ziel', 300, { range: 1.4, pierce: 1 }), U('Steinschlag', 'Jeder 4. Hieb betäubt 0,6 s', 1000, { stun: .6 }), U('Bergwerksdirektor', '×4 Schaden gegen Bosse', 3800, { boss: 4, dmg: 1.5 })]] },
  lampe: { n: 'Grubenlampe', cost: 50, range: 82, dmg: 3, rate: .5, slow: .38, unlock: 1, col: '#ffd84a', kind: 'aura', d: 'Bremst alle im Lichtkegel', paths: [
    [U('Hellere Birne', '+8 % Bremse', 50, { slow: .08 }), U('Halogen', '+8 % Bremse, +15 % Reichweite', 120, { slow: .08, range: 1.15 }), U('Flutlicht', 'Gegner im Licht nehmen +25 % Schaden', 420, { mark: 1 }), U('Stadionlicht', '+10 % Bremse, ×2 Schaden', 1300, { slow: .1, dmg: 2 }), U('Ewiges Licht', 'Betäubt alle 5 s kurz', 3900, { pulseStun: 1 })],
    [U('Flackern', '+50 % Schaden', 60, { dmg: 1.5 }), U('Hitzestrahl', '×2 Schaden', 160, { dmg: 2 }), U('Brennglas', 'Setzt Gegner in Brand', 480, { burn: .5 }), U('Laserlampe', '×2,5 Schaden', 1500, { dmg: 2.5 }), U('Sonne über Bochum', '×3 Schaden, Brand', 4500, { dmg: 3, burn: 1 })],
    [U('Infrarot', 'Sieht getarnte Gegner', 70, { detect: 1 }), U('Weitwinkel', '+25 % Reichweite', 110, { range: 1.25 }), U('Scheinwerfer', 'Verbündete in Reichweite sehen Getarnte', 350, { buffDetect: 1 }), U('Leuchtturm', '+40 % Reichweite', 900, { range: 1.4 }), U('Polarlicht', 'Alle Gegner auf der Karte −15 % Tempo', 3300, { globalSlow: .15 })]] },
  lore: { n: 'Lore-Kanone', cost: 70, range: 100, dmg: 11, rate: 1.4, splash: 36, unlock: 2, col: '#b4744a', kind: 'splash', d: 'Kohlebrocken mit Flächenschaden', paths: [
    [U('Größere Brocken', '+8 Radius', 70, { splash: 8 }), U('Briketts', '+12 Radius, +20 % Schaden', 170, { splash: 12, dmg: 1.2 }), U('Streubrocken', '3 kleine Zusatzbrocken', 500, { cluster: 1 }), U('Kohlenschauer', '×2 Schaden, mehr Brocken', 1600, { dmg: 2, cluster: 1 }), U('Halden-Lawine', '×3 Schaden, riesiger Radius', 5200, { dmg: 3, splash: 25 })],
    [U('Schnelle Lore', 'Feuert 20 % schneller', 80, { rate: .8 }), U('Doppelgleis', '25 % schneller', 200, { rate: .75 }), U('Schwere Lore', '×2 Schaden gegen Bosse', 560, { boss: 2 }), U('Kohlenzug', '×2 Schaden, betäubt 0,4 s', 1800, { dmg: 2, stun: .4 }), U('Güterzug', '×4 gegen Bosse, +50 % Tempo', 5600, { boss: 4, rate: .67 })],
    [U('Weiter Wurf', '+20 % Reichweite', 60, { range: 1.2 }), U('Glutbrocken', 'Brand-Schaden', 180, { burn: .4 }), U('Brandsatz', 'Stärkerer Brand', 420, { burn: .6 }), U('Koksfeuer', 'Hinterlässt Glutfeld', 1300, { glut: 1 }), U('Hochofen-Kanone', '×2,5 Schaden, Riesenglut', 4800, { dmg: 2.5, glut: 1, burn: .6 })]] },
  tauben: { n: 'Taubenschlag', cost: 85, range: 150, dmg: 9, rate: 1.1, unlock: 4, col: '#8fb6d9', kind: 'homing', d: 'Brieftauben, große Reichweite, doppelt gegen Flieger', paths: [
    [U('Mehr Tauben', '+1 Taube pro Start', 90, { multi: 1 }), U('Großer Schlag', '+1 Taube', 220, { multi: 1 }), U('Taubenschwarm', '+2 Tauben', 650, { multi: 2 }), U('Brieftauben-Staffel', '+3 Tauben, ×1,5 Schaden', 1900, { multi: 3, dmg: 1.5 }), U('Taubenkönig', '+5 Tauben, ×2 Schaden', 5800, { multi: 5, dmg: 2 })],
    [U('Trainierte Tauben', '+30 % Schaden', 80, { dmg: 1.3 }), U('Rennpferde der Lüfte', 'Startet 25 % schneller', 200, { rate: .75 }), U('Falkenblick', 'Sieht getarnte Gegner', 380, { detect: 1 }), U('Sturzflug', '×2,5 Schaden', 1500, { dmg: 2.5 }), U('Wanderfalke', '×3 Schaden, Panzer egal', 4900, { dmg: 3, ap: 1 })],
    [U('Weiter Flug', '+20 % Reichweite', 70, { range: 1.2 }), U('Taubendreck', 'Bremst getroffene Gegner', 190, { hitSlow: .3 }), U('Gurr-Alarm', 'Betäubt 0,3 s', 520, { stun: .3 }), U('Taubenwolke', 'Trifft im Umkreis', 1600, { splash: 30 }), U('Taubenzüchter-Meister', 'Reichweite über die ganze Karte', 4500, { global: 1 })]] },
  bagger: { n: 'Schaufelradbagger', cost: 110, range: 95, dmg: 22, rate: 1.6, unlock: 7, col: '#ffc21a', kind: 'line', d: 'Trifft alles in einer Linie', paths: [
    [U('Größeres Rad', '+20 % Schaden', 110, { dmg: 1.2 }), U('Mehr Schaufeln', '+30 % Schaden', 260, { dmg: 1.3 }), U('Stahlschaufeln', 'Panzer egal', 700, { ap: 1 }), U('Riesenbagger', '×2,5 Schaden', 2200, { dmg: 2.5 }), U('Bagger 288', '×4 Schaden, breiter Streifen', 7000, { dmg: 4, wide: 1 })],
    [U('Schneller Antrieb', '20 % schneller', 100, { rate: .8 }), U('Doppelrad', '25 % schneller', 240, { rate: .75 }), U('Zwei Ausleger', 'Zweite Linie', 700, { multi: 1 }), U('Dauerbetrieb', '×2 Tempo', 2100, { rate: .5 }), U('Tagebau-Maschine', '×2 Tempo, ×1,5 Schaden', 6500, { rate: .5, dmg: 1.5 })],
    [U('Planierschild', 'Schiebt Gegner 15 px zurück', 90, { knock: 15 }), U('Schwerer Schild', '+15 px zurück', 220, { knock: 15 }), U('Langer Ausleger', '+30 % Reichweite', 520, { range: 1.3 }), U('Erdrutsch', 'Betäubt 0,5 s', 1700, { stun: .5 }), U('Abraumhalde', '+40 px zurück, ×2 gegen Bosse', 5600, { knock: 40, boss: 2 })]] },
  budchen: { n: 'Trinkhalle', cost: 90, range: 70, dmg: 0, rate: 99, unlock: 3, col: '#e8457f', kind: 'income', income: 22, d: 'Das Büdchen bringt Kohle nach jeder Welle', paths: [
    [U('Mehr Sortiment', '+12 Kohle pro Welle', 120, { income: 12 }), U('Lange Öffnungszeiten', '+20 Kohle', 300, { income: 20 }), U('Kiosk-Kette', '+45 Kohle', 900, { income: 45 }), U('Großhandel', '+100 Kohle', 2600, { income: 100 }), U('Büdchen-Imperium', '+250 Kohle', 7500, { income: 250 })],
    [U('Pommes rot-weiß', '+1 Leben pro Welle', 150, { heal: 1 }), U('Currywurst', '+1 Leben pro Welle', 380, { heal: 1 }), U('Pommes Schranke', 'Türme in der Nähe +15 % Tempo', 900, { buffRate: .85 }), U('Imbiss-Meile', 'Türme in der Nähe +20 % Schaden', 2400, { buffDmg: 1.2 }), U('Bochumer Kult-Imbiss', '+3 Leben pro Welle, starke Buffs', 6500, { heal: 3, buffRate: .8, buffDmg: 1.25 })],
    [U('Lotto-Annahme', 'Chance auf Bonuskohle', 110, { lotto: 1 }), U('Rubbellose', 'Höhere Chance', 260, { lotto: 1 }), U('Sammelbilder', 'Zinsen: +5 % deiner Kohle', 700, { interest: .05 }), U('Sportwetten-Ecke', '+8 % Zinsen', 2000, { interest: .03 }), U('Jackpot', 'Zinsen +10 %, großer Lotto-Gewinn', 6000, { interest: .02, lotto: 3 })]] },
  kapelle: { n: 'Bergmannskapelle', cost: 120, range: 85, dmg: 0, rate: 99, unlock: 5, col: '#7a5aa6', kind: 'support', buffRate: .9, d: 'Musik: Türme in der Nähe feuern schneller', paths: [
    [U('Lauter spielen', '+15 % Reichweite', 110, { range: 1.15 }), U('Steigerlied', 'Türme +10 % schneller', 280, { buffRate: .9 }), U('Großes Orchester', '+25 % Reichweite', 800, { range: 1.25 }), U('Glück-Auf-Marsch', 'Türme +20 % schneller', 2300, { buffRate: .8 }), U('Ruhrpott-Symphonie', 'Türme ×1,4 Tempo, ×1,2 Schaden', 7000, { buffRate: .72, buffDmg: 1.2 })],
    [U('Notenständer', 'Türme +10 % Reichweite', 100, { buffRange: 1.1 }), U('Dirigent', 'Türme +10 % Schaden', 260, { buffDmg: 1.1 }), U('Spürnase', 'Türme sehen Getarnte', 650, { buffDetect: 1 }), U('Panzerbrecher-Takt', 'Türme ignorieren Panzer', 2000, { buffAp: 1 }), U('Bochumer Symphoniker', 'Türme ×1,35 Schaden', 6800, { buffDmg: 1.35 })],
    [U('Pauke', 'Lässt Gegner kurz stolpern', 120, { pulseStun: 1 }), U('Tuba', 'Bremst Gegner in Reichweite 15 %', 300, { slow: .15 }), U('Trommelwirbel', 'Fähigkeiten laden 10 % schneller', 750, { cdBuff: .9 }), U('Fanfare', 'Fähigkeiten 15 % schneller', 2100, { cdBuff: .85 }), U('Zapfenstreich', 'Gegner nehmen +20 % Schaden', 6000, { mark: 1 })]] },
  kokerei: { n: 'Kokerei', cost: 95, range: 75, dmg: 4, rate: .3, unlock: 6, col: '#ff6a1f', kind: 'flame', d: 'Feuerstrahl, setzt Gegner in Brand', paths: [
    [U('Heißere Glut', '+30 % Schaden', 90, { dmg: 1.3 }), U('Koksofen', '+40 % Schaden', 230, { dmg: 1.4 }), U('Stichflamme', 'Breiterer Strahl', 650, { splash: 20 }), U('Hochtemperatur', '×2 Schaden', 2000, { dmg: 2 }), U('Kokerei Zollverein-Klasse', '×3 Schaden, Panzer egal', 6500, { dmg: 3, ap: 1 })],
    [U('Lange Glut', 'Stärkerer Brand', 100, { burn: .5 }), U('Schwelbrand', 'Noch stärkerer Brand', 250, { burn: .5 }), U('Rußwolke', 'Bremst um 20 %', 600, { hitSlow: .2 }), U('Flächenbrand', 'Glutfeld am Ziel', 1800, { glut: 1 }), U('Feuersturm', '×2 Brand, großes Glutfeld', 5800, { burn: 1.5, glut: 1 })],
    [U('Längeres Rohr', '+20 % Reichweite', 80, { range: 1.2 }), U('Gebläse', '+25 % Tempo', 220, { rate: .8 }), U('Wärmebild', 'Sieht Getarnte', 450, { detect: 1 }), U('Doppelbrenner', 'Zweiter Strahl', 1500, { multi: 1 }), U('Drachenfeuer', '×2 gegen Bosse, ×2 Tempo', 5200, { boss: 2, rate: .5 })]] },
  hammer: { n: 'Dampfhammer', cost: 100, range: 60, dmg: 8, rate: 1.8, unlock: 8, col: '#6b6f7a', kind: 'slam', stun: .25, d: 'Stampft alles im Umkreis, betäubt kurz', paths: [
    [U('Schwerer Kopf', '+40 % Schaden', 100, { dmg: 1.4 }), U('Gussstahl', '+50 % Schaden', 260, { dmg: 1.5 }), U('Schmiede', 'Panzer egal', 700, { ap: 1 }), U('Krupp-Hammer', '×2,5 Schaden', 2200, { dmg: 2.5 }), U('Fritz', '×4 Schaden, riesiger Stampfer', 7200, { dmg: 4, range: 1.3 })],
    [U('Mehr Dampf', '20 % schneller', 100, { rate: .8 }), U('Hochdruck', '25 % schneller', 250, { rate: .75 }), U('Doppelschlag', 'Schlägt zweimal', 700, { multi: 1 }), U('Dampfmaschine', '×2 Tempo', 2100, { rate: .5 }), U('Industriezeitalter', '×2 Tempo, ×1,5 Schaden', 6600, { rate: .5, dmg: 1.5 })],
    [U('Erschütterung', 'Betäubt +0,2 s', 110, { stun: .2 }), U('Beben', '+15 % Reichweite', 260, { range: 1.15 }), U('Bergschaden', 'Betäubt +0,3 s', 750, { stun: .3 }), U('Erdbeben', 'Trifft auch Flieger, +0,3 s', 2100, { stun: .3, hitAir: 1 }), U('Tektonik', 'Betäubt sogar Bosse kurz', 6000, { stun: .4, stunBoss: 1 })]] },
  steiger: { n: 'Steiger mit Fernglas', cost: 130, range: 9999, dmg: 18, rate: 1.9, unlock: 9, col: '#3d5a9e', kind: 'sniper', d: 'Trifft überall auf der Karte', paths: [
    [U('Gutes Fernglas', '+40 % Schaden', 120, { dmg: 1.4 }), U('Nachtsicht', 'Sieht Getarnte', 300, { detect: 1 }), U('Präzision', '×2 Schaden, Panzer egal', 900, { dmg: 2, ap: 1 }), U('Grubenwehr-Meister', '×2,5 Schaden', 2800, { dmg: 2.5 }), U('Oberbergrat', '×4 gegen Bosse, ×2 Schaden', 8000, { boss: 4, dmg: 2 })],
    [U('Ruhige Hand', '20 % schneller', 110, { rate: .8 }), U('Routine', '25 % schneller', 270, { rate: .75 }), U('Halbautomatisch', '×2 Tempo', 900, { rate: .5 }), U('Dauerfeuer', '×2 Tempo', 2800, { rate: .5 }), U('Schicht-Elite', '×2 Tempo, ×1,5 Schaden', 8200, { rate: .5, dmg: 1.5 })],
    [U('Splitter', 'Trifft 2 Ziele', 100, { pierce: 1 }), U('Querschläger', 'Trifft 3 Ziele', 260, { pierce: 1 }), U('Funkgerät', 'Fähigkeiten 10 % schneller', 650, { cdBuff: .9 }), U('Seilbahn-Nachschub', '+25 Kohle pro Welle', 2000, { income: 25 }), U('Leitstand', 'Alle Türme +15 % Schaden', 6400, { globalDmg: 1.15 })]] }
};
const TORDER = ['kumpel', 'lampe', 'lore', 'budchen', 'tauben', 'kapelle', 'kokerei', 'bagger', 'hammer', 'steiger'];
function canUpgrade(tiers, p) {
  const t = tiers.slice(); t[p]++;
  if (t[p] > 5) return false;
  const used = t.filter(x => x > 0).length, high = t.filter(x => x > 2).length;
  return used <= 2 && high <= 1;
}

// ================= Knappen-Wissen (Skillbaum) =================
const SKILLS = [
  { b: 'Werkzeug', ico: '⛏️', nodes: [['sw1', 'Scharfe Werkzeuge', 'Kumpel treffen +1 Ziel', 1], ['sw2', 'Leichte Loren', 'Lore-Kanone 10 % billiger', 1], ['sw3', 'Starke Birnen', 'Grubenlampe +8 % Bremse', 2], ['sw4', 'Grundausbildung', 'Stufe-1-Upgrades 50 % billiger', 2], ['sw5', 'Panzerknacker', 'Lore-Kanone ignoriert Panzer', 3]] },
  { b: 'Kohle', ico: '💰', nodes: [['ec1', 'Startkapital', '+50 Kohle zu Beginn', 1], ['ec2', 'Büdchen-Bonus', 'Trinkhalle +10 Kohle pro Welle', 1], ['ec3', 'Sparbuch', '+2 % Zinsen auf Kohle nach jeder Welle', 2], ['ec4', 'Verhandlungsgeschick', 'Upgrades 5 % billiger', 2], ['ec5', 'Rücklagen', 'Verkaufen bringt 80 % statt 70 %', 3]] },
  { b: 'Sprengmeister', ico: '💥', nodes: [['ab1', 'Mehr Dynamit', 'Sprengladung +25 % Schaden', 1], ['ab2', 'Gasmaske', 'Grubengas +2 s', 1], ['ab3', 'Zusatzschicht', 'Schichtwechsel +2 Kumpel', 2], ['ab4', 'Doppelte Portion', 'Currywurst +2 s', 2], ['ab5', 'Schnellzünder', 'Alle Abklingzeiten −10 %', 3]] },
  { b: 'Kapelle', ico: '🎺', nodes: [['su1', 'Notenblätter', 'Bergmannskapelle +10 % Reichweite', 1], ['su2', 'Spürnasen', 'Kumpel sehen Getarnte', 1], ['su3', 'Weitblick', 'Alle Türme +5 % Reichweite', 2], ['su4', 'Stahlträger', '+5 Leben für die Basis', 2], ['su5', 'Revier-Taktik', 'Alle Türme +8 % Schaden', 3]] },
  { b: 'Erfahrung', ico: '⭐', nodes: [['hx1', 'Mehr Auswahl', '4 statt 3 Upgrade-Karten', 1], ['hx2', 'Glücksbringer', 'Türme +5 % Krit-Chance', 1], ['hx3', 'Frühschicht', 'Erste Welle mit voller Kohle-Rücklage (+30)', 2], ['hx4', 'Meisterwerkstatt', 'Stufe-5-Upgrades 10 % billiger', 2], ['hx5', 'Glück Auf!', '+15 % Kohle pro Gegner', 3]] }
];
const SKILL_BY_ID = {}; SKILLS.forEach(b => b.nodes.forEach((n, i) => SKILL_BY_ID[n[0]] = { id: n[0], n: n[1], d: n[2], cost: n[3], branch: b.b, i, prev: i ? b.nodes[i - 1][0] : null }));
const sk = id => !!(SAVE && SAVE.skills && SAVE.skills[id]);
function skillPoints() { const spent = Object.keys(SAVE.skills || {}).reduce((a, id) => a + (SKILL_BY_ID[id] ? SKILL_BY_ID[id].cost : 0), 0); return Math.max(0, (SAVE.lvl - 1) + Math.floor((SAVE.maxLevel || 0) / 25) - spent); }

// ================= Modi & Aufgaben =================
const MODES = [
  { id: 'std', n: 'Standard', d: 'Normale Schicht', bit: 0 },
  { id: 'hard', n: 'Schwer', d: 'Gegner +50 % Leben, 10 % schneller', bit: 1 },
  { id: 'half', n: 'Kohle halbiert', d: 'Nur halbe Kohle pro Gegner', bit: 2 },
  { id: 'primary', n: 'Nur Grundtürme', d: 'Nur Kumpel, Lampe, Lore-Kanone, Dampfhammer', bit: 4 },
  { id: 'chimps', n: 'Schicht im Schacht', d: '1 Leben, kein Verkaufen, keine Fähigkeiten, keine Karten, kein Büdchen-Einkommen', bit: 8 }
];
const CHALLENGES = [
  { id: 'max5', n: 'Höchstens 5 Türme', test: g => g.maxTowers <= 5 },
  { id: 'noloss', n: 'Kein Leben verlieren', test: g => g.base.hp >= g.base.max },
  { id: 'noabil', n: 'Keine Fähigkeiten benutzen', test: g => !g.usedAbil },
  { id: 'two', n: 'Höchstens 2 Turmarten', test: g => g.types.size <= 2 },
  { id: 'nosell', n: 'Nichts verkaufen', test: g => !g.sold },
  { id: 'cheap', n: 'Keine Stufe-4/5-Upgrades', test: g => !g.highTier }
];
function levelChallenge(n) { return CHALLENGES[(n * 7 + 3) % CHALLENGES.length]; }

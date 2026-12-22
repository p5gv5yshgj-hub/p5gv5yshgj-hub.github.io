# Pottblut

Lebenssimulator aus dem Ruhrpott: eine Familie ab 1890, beliebig viele Generationen. Läuft im Ordner `maloche/`, damit Link und Home-Bildschirm-Icon gleich bleiben.

- Spielen: https://p5gv5yshgj-hub.github.io/maloche/
- Altes Idle-Game „Maloche“: https://p5gv5yshgj-hub.github.io/maloche/idle/

## Systeme

- **Alltag:** zwei Schwerpunkte, gelten bis zur nächsten großen Änderung.
- **Betriebe:** 17 Sorten, fünf Ausbaustufen, Plan, Team, Erbe (`FIRMEN` in `js/regeln.js`, Szenen in `js/szenen-betrieb.js`).
- **Träume und lange Geschichten:** Kapitel über Jahre, `G(…)` in `js/szenen-bogen.js`. Geschichten mit `erb: 1` gehen in der nächsten Generation weiter.
- **Schicksalskarten:** `SCHICKSAL` in `js/szenen-bogen.js`.

| Datei | Inhalt |
|---|---|
| `js/szenen-*.js` | Alle Szenen mit Antworten und Folgen, Varianten mit `V(…)` in `szenen-neu.js` (Schreibweise oben in `szenen-kindheit.js`) |
| `js/regeln.js` | Leben, Figuren, Erinnerungen, Berufe, Geld, Tod, Erbe |
| `js/bild.js` | Zeichnet Orte und Menschen |
| `js/spiel.js` | Bedienung und Speichern |
| `tools/probelauf.js` | Spielt Hunderte Familien durch und meldet Fehler: `node tools/probelauf.js 400` |

Neue Szenen einfach mit `S('name', {…}, 'Text', [Antworten])` ergänzen, danach den Probelauf starten. Bei Updates `C` in `sw.js` hochzählen. Spielstand: `pottblut_v1` (nicht umbenennen).

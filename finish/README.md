# Finish

Web-App für die PDC-Darts-WM 2026/27: Ergebnisse, Turnierbaum, Spieler und Tageszusammenfassungen, ohne Werbung.
Design im Stil der iOS-Einstellungen mit Liquid Glass.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `index.html`, `styles.css`, `js/app.js` | Die App |
| `js/core.js` | Gemeinsame Logik (App und Push-Job): PDC-Daten einlesen, Turnierbaum, nächster Gegner |
| `sw.js` | Service Worker: Offline-Hülle und Push-Mitteilungen |
| `data/draw.json` | Offizielle Auslosung in Baum-Reihenfolge (für „nächster Gegner“) |
| `data/stories.json` | Tageszusammenfassungen (schreibt Claude jeden Abend) |
| `data/config.json` | Turnier-ID, öffentlicher Push-Schlüssel, Version |
| `scripts/poll.mjs` | Push-Job (läuft in GitHub Actions) |

## Datenquelle

Offizielle PDC-Schnittstelle: `https://tournaments.darts.web.gc.pdcservices.co.uk/v2/10873`.
Die App lädt sie direkt im Browser. Zeiten in der Schnittstelle sind UTC.

## Push-Mitteilungen

`.github/workflows/finish-push.yml` läuft im Dezember/Januar alle 15 Minuten zwischen 11 und 23 Uhr UTC.
Laufen Spiele oder beginnen sie in den nächsten 30 Minuten, bleibt der Job an und fragt jede Minute nach. Er schickt:

1. nach jedem Spiel den Endstand und den nächsten Gegner,
2. nach jeder Session (Nachmittag/Abend) eine Kurzübersicht,
3. bei einer neuen Story in `data/stories.json` die Tageszusammenfassung.

Benötigt das Repository-Secret `FINISH_VAPID_PRIVATE`. Push-Abos und gesendete Mitteilungen stehen auf dem Branch `finish-state` (`subscriptions.json`, `state.json`).
Ein Testlauf lässt sich unter *Actions → finish-push → Run workflow* starten (Häkchen „Testnachricht“).

# Marlons Web-Apps

Alle Apps laufen über GitHub Pages unter **https://p5gv5yshgj-hub.github.io/**.

| App | Ordner | Link | Automatik |
|---|---|---|---|
| Kick Manager (Fußball-Manager) | `/` (Hauptordner) | https://p5gv5yshgj-hub.github.io/ | – |
| Glück Auf! (Zechen-Defense) | `zechen-defense/` | https://p5gv5yshgj-hub.github.io/zechen-defense/ | – |
| Pottblut (Lebenssimulator) | `maloche/` | https://p5gv5yshgj-hub.github.io/maloche/ | – |
| Maloche (altes Idle-Game) | `maloche/idle/` | https://p5gv5yshgj-hub.github.io/maloche/idle/ | – |
| Asphalt-Asse (Auto-Kartenspiel) | `asphalt-asse/` | https://p5gv5yshgj-hub.github.io/asphalt-asse/ | – |
| PV-Haustür | `pv-haustuer/` | https://p5gv5yshgj-hub.github.io/pv-haustuer/ | `pv-haustuer-daten.yml` → Branch `pv-haustuer-state` |

## Ordnung im Repository

- Jede neue App bekommt **einen eigenen Ordner** mit kleingeschriebenem Namen (z. B. `zechen-defense/`). Darin liegt alles, was zur App gehört: `index.html`, Icons, Daten, Skripte, eigene `README.md`.
- Kick Manager bleibt im Hauptordner, damit das Icon auf dem Home-Bildschirm weiter funktioniert.
- Automatische Jobs liegen in `.github/workflows/` und beginnen immer mit dem App-Namen (z. B. `<app>-push.yml`).
- Daten, die ein Job selbst schreibt, liegen auf einem eigenen Branch `<app>-state`, damit der Hauptbranch sauber bleibt.

## Offline spielen

Jedes Spiel hat einen eigenen `sw.js` und bindet `/offline.js` ein. Der Lader holt alle Dateien aus der `offline.json` des Spiels und meldet „✓ Komplett offline spielbar“. **Nach neuen oder geänderten Dateien `python3 offline.py` ausführen** und das Ergebnis mit veröffentlichen. Ein `sw.js` darf beim Aufräumen nur Speicher mit dem eigenen Namen löschen, weil sich alle Apps den Speicher teilen.
Die Statusanzeige im Menü ist ein leeres `<div data-offline></div>`; `/offline.js` füllt es mit dem geprüften Stand (grün, gelb, rot).

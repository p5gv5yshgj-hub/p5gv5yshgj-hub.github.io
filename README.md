# Marlons Web-Apps

Alle Apps laufen über GitHub Pages unter **https://p5gv5yshgj-hub.github.io/**.

| App | Ordner | Link | Automatik |
|---|---|---|---|
| Kick Manager (Fußball-Manager) | `/` (Hauptordner) | https://p5gv5yshgj-hub.github.io/ | – |
| Glück Auf! (Zechen-Defense) | `zechen-defense/` | https://p5gv5yshgj-hub.github.io/zechen-defense/ | – |
| Pottblut (Lebenssimulator) | `maloche/` | https://p5gv5yshgj-hub.github.io/maloche/ | – |
| Maloche (altes Idle-Game) | `maloche/idle/` | https://p5gv5yshgj-hub.github.io/maloche/idle/ | – |
| Asphalt-Asse (Auto-Kartenspiel) | `asphalt-asse/` | https://p5gv5yshgj-hub.github.io/asphalt-asse/ | – |
| Krawall auf Sohle 7 (Auto-Battler) | `sohle7/` | https://p5gv5yshgj-hub.github.io/sohle7/ | – |
| Dombrowski ermittelt (Detektivspiel) | `dombrowski/` | https://p5gv5yshgj-hub.github.io/dombrowski/ | – |
| Attacke, Pott! (Truppen-Schlachten) | `attacke-pott/` | https://p5gv5yshgj-hub.github.io/attacke-pott/ | – |
| Amtszeit (Städtebau) | `amtszeit/` | https://p5gv5yshgj-hub.github.io/amtszeit/ | – |
| PV-Haustür | `pv-haustuer/` | https://p5gv5yshgj-hub.github.io/pv-haustuer/ | `pv-haustuer-daten.yml` → Branch `pv-haustuer-state` |

## Ordnung im Repository

- Jede neue App bekommt **einen eigenen Ordner** mit kleingeschriebenem Namen (z. B. `zechen-defense/`). Darin liegt alles, was zur App gehört: `index.html`, Icons, Daten, Skripte, eigene `README.md`.
- Kick Manager bleibt im Hauptordner, damit das Icon auf dem Home-Bildschirm weiter funktioniert.
- Automatische Jobs liegen in `.github/workflows/` und beginnen immer mit dem App-Namen (z. B. `<app>-push.yml`).
- Daten, die ein Job selbst schreibt, liegen auf einem eigenen Branch `<app>-state`, damit der Hauptbranch sauber bleibt.

## Offline spielen

- Jedes Spiel hat einen eigenen `sw.js`: oben Fassung `C` und Dateiliste `D`, darunter der gemeinsame Teil (Vorlage `offline-sw-teil.js`).
- **Bei jedem Update:** `C` hochzählen, neue Dateien in `D` eintragen, dann `python3 offline.py` ausführen und alles zusammen veröffentlichen. Das Skript setzt den gemeinsamen Teil und eine Prüfsumme ein, schreibt `offline.json` und meldet Dateien, die nicht offline abgelegt würden.
- Gespielt wird immer die letzte **vollständige** Fassung aus dem Speicher. Ein Update lädt im Hintergrund und gilt ab dem nächsten Öffnen.
- Große Dateien (Bilder, Modelle, Filme) liegen in einem eigenen Speicher (`LAGER`), den `/offline.js` füllt. Es zeigt auch den Stand in jedem leeren `<div data-offline></div>` im Menü.

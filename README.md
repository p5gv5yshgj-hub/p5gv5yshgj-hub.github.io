# Marlons Web-Apps

Alle Apps laufen über GitHub Pages unter **https://p5gv5yshgj-hub.github.io/**.

| App | Ordner | Link | Automatik |
|---|---|---|---|
| Kick Manager (Fußball-Manager) | `/` (Hauptordner) | https://p5gv5yshgj-hub.github.io/ | – |
| Glück Auf! (Zechen-Defense) | `zechen-defense/` | https://p5gv5yshgj-hub.github.io/zechen-defense/ | – |
| Finish (Darts-WM-Ergebnisse) | `finish/` | https://p5gv5yshgj-hub.github.io/finish/ | `.github/workflows/finish-push.yml`, Branch `finish-state` |

## Ordnung im Repository

- Jede neue App bekommt **einen eigenen Ordner** mit kleingeschriebenem Namen (z. B. `finish/`). Darin liegt alles, was zur App gehört: `index.html`, Icons, Daten, Skripte, eigene `README.md`.
- Kick Manager bleibt im Hauptordner, damit das Icon auf dem Home-Bildschirm weiter funktioniert.
- Automatische Jobs liegen in `.github/workflows/` und beginnen immer mit dem App-Namen (z. B. `finish-push.yml`).
- Daten, die ein Job selbst schreibt, liegen auf einem eigenen Branch `<app>-state`, damit der Hauptbranch sauber bleibt.

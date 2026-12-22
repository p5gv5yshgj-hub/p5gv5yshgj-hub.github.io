# Maloche

Idle-Game aus dem Ruhrpott: vom Lehrling anne Schaufel bis zum Mondkumpel. Ein Bildschirm, 4 Knöpfe, 10 Kapitel.

- Spielen: https://p5gv5yshgj-hub.github.io/maloche/idle/
- Schnelltest: `…/maloche/idle/?turbo` läuft 60-mal so schnell und hat einen eigenen Spielstand.

## Spielprinzip

- **Strecken:** 8 Räume, jeder mit einer Aufgabe. Nachbarn (gegenüber, drüber, drunter) verstärken sich. Umbau dauert 2 Minuten.
- **Vorarbeiter:** 12 Leute, einer pro Strecke, doppelt gefundene steigen eine Stufe. Bleiben über Generationen.
- **Beförderung:** einer von drei Dauerboni, gilt bis zur Rente.

| Datei | Inhalt |
|---|---|
| `js/logik.js` | Regeln, Preise, Kapitelgrößen |
| `js/texte.js` | Story, Sprüche, Namen der Knöpfe, Ereignisse |
| `js/szene.js` | Zeichnung und Animation |
| `js/spiel.js` | Bedienung, Speichern, Ablauf |
| `tools/balance.js` | Spieltempo prüfen (`node tools/balance.js`) oder neu berechnen (`--schreiben`) |

Bei Updates `C` in `sw.js` hochzählen. Der Spielstand liegt im Gerät unter `maloche_save_v1`; diesen Schlüssel nicht ändern. Ändern sich die Kapitelgrößen, die alten Werte in `ALT` (`js/logik.js`) aufheben und `bal` hochzählen.

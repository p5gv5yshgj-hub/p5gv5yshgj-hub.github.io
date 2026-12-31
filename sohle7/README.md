# Krawall auf Sohle 7

Auto-Battler im Ruhrpott um 1900, ohne Server, läuft komplett im Browser.

- `sim.js`: Figuren, Trupps, Duos, Partie, Kampf, Computergegner (ohne Grafik, läuft auch in Node)
- `art.js`: Zeichnungen und Hintergründe, `bilder.js` + `bilder/`: gemalte Figuren und Sohlen
- `ui.js`: Oberfläche, Fortschritt, Kampfdarstellung
- `quelle/`: Freistellen der Bilder, Icon/Service Worker, Balance-Tests, Zeichenvorlagen

Spielstand: localStorage `sohle7.v2` (Fortschritt) und `sohle7.v2.partie` (laufende Partie). Muss Updates überleben.
Bei Updates: `VERSION` in `ui.js` und `C` in `sw.js` hochzählen, danach `python3 offline.py` im Hauptordner.

## Reihenfolge der Neuerungen (ab 5.0)
Jede Sohle schaltet genau eine Mechanik frei (`NEUES` in `ui.js`): Sammeln, Fähigkeiten (80 Pokale), Bosse (200), Trupps (320), Duos (460), zweiter Boss (640). Seltene Kumpel kommen bei 130, legendäre bei 390. Sonderregeln pro Partie gibt es nicht mehr.

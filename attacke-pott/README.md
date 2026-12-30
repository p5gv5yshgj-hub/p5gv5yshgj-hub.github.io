# Attacke, Pott!

Truppen-Schlachtspiel im Ruhrpott-Stil (Vorbild: We Are Warriors!). Läuft unter https://p5gv5yshgj-hub.github.io/attacke-pott/

- `engine.js`: Spielregeln und Balance, ohne Oberfläche
- `art.js`: alle Zeichnungen als SVG
- `index.html`: Oberfläche und Schlachtfeld, Versionsnummer in `VERSION`
- `werkzeug/simulation.js`: prüft das Spieltempo (`node werkzeug/simulation.js`)
- `werkzeug/kurve.js`: berechnet die Schwierigkeitskurve neu und schreibt sie in `engine.js` (dauert einige Minuten)
- Spielstand: localStorage `attackepott`, muss Updates überleben
- Update: `C` in `sw.js` hochzählen, dann im Hauptordner `python3 offline.py`

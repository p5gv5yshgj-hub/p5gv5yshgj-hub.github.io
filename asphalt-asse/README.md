# Asphalt-Asse

Auto-Kartenspiel: 5 Autos ins Deck, Strecke lesen, pro Rennen eine Karte setzen. Link: https://p5gv5yshgj-hub.github.io/asphalt-asse/

- `daten.js`: Autos (Tempo, Beschleunigung, Handling 60–99, Antrieb, Reifen, Spezial), Strecken, Wetter
- `rennen.js`: Rennberechnung ohne Zufall
- `ansicht.js`: Rennansicht in 3D (three.js, schräge Kamera, Fahrdynamik)
- `modelle/`: Automodelle und Streckendeko, gzip-gepackt (`ex_car.py`, `boden.py`)
- `kapitel.js`: Kapitel 2 bis 6 (Cups, Regeln, Geschichte), Tagesaufgaben
- `regeln.js`: Ablauf eines Cups (Reifen, Abstimmung, Wetter, Wertung), ohne Oberfläche
- `arena.js`: Trophäen, Gegnersuche, Trophäenpfad, EP und Fahrerlevel (Simulation: `werkzeug/simulation_arena.mjs`)
- `karriere.js`: Cups, Geschichte, Münzen, Packs, Händler, Sammlungen, Straßenrennen
- `spiel.js`: Oberfläche und Spielstand (`localStorage`, Schlüssel `asphalt-asse`)
- `werkzeug/`: Blender-Skripte für Autos und Luftbilder (`pip install bpy numpy pillow`)

Bei jedem Update `VERSION` in `spiel.js` und die Nummer in `sw.js` hochzählen. Spielstände müssen erhalten bleiben.

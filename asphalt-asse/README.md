# Asphalt-Asse

Auto-Kartenspiel: 5 Autos ins Deck, Strecke von oben lesen, pro Rennen eine Karte setzen. Link: https://p5gv5yshgj-hub.github.io/asphalt-asse/

- `daten.js`: Autos (Tempo, Beschleunigung, Handling 60–99, Antrieb, Reifen, Spezial), Strecken, Wetter
- `rennen.js`: Rennberechnung ohne Zufall
- `ansicht.js`: Rennansicht von oben
- `karriere.js`: Cups, Geschichte, Packs
- `spiel.js`: Oberfläche und Spielstand (`localStorage`, Schlüssel `asphalt-asse`)
- `werkzeug/`: Blender-Skripte für Autos und Luftbilder (`pip install bpy numpy pillow`)

Bei jedem Update `VERSION` in `spiel.js` und die Nummer in `sw.js` hochzählen. Spielstände müssen erhalten bleiben.

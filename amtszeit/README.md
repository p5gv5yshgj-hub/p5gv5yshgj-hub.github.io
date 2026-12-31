# Amtszeit

Städtebau fürs Handy mit Bürgermeister-Ebene. Prototyp 0.2.

Bedienung: Ein Finger bewegt immer nur die Karte. Antippen setzt Start und Ziel, nochmal aufs Ziel tippen oder der Knopf baut. Fällt dabei ein Haus weg, geht es nur über den Knopf.

- `sim.js` Simulation (Karte, Gebiete, Verkehr, Haushalt, Wahl), läuft ohne Grafik auch in Node
- `faelle.js` Akten mit Entscheidungen und Folgen
- `modelle.js` alle Gebäude, `welt.js` 3D-Darstellung, `spiel.js` Bedienung und Speichern
- `werkzeug/stadt.mjs` baut eine Großstadt zum Prüfen, `werkzeug/probe.mjs` spielt automatisch von null

Der Spielstand liegt im Browser unter `amtszeit-stand` und muss bei Updates lesbar bleiben.

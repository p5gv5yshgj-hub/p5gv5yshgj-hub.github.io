# Amtszeit

Städtebau als Handyspiel mit Bürgermeister-Ebene. Version 1.0.

Ablauf: Viertel dazunehmen (Straßen kommen von allein), Häuser auf helle Felder tippen, Wunschblasen erfüllen, Aufträge abholen, Stufen aufsteigen, im Rathaus entscheiden. Alle 5 Stufen ist Wahl.

- `sim.js` Spielregeln (Viertel, Stufen, Wünsche, Aufträge, Geld, Verkehr), läuft ohne Grafik auch in Node
- `faelle.js` Akten, im Spiel werden je zwei Möglichkeiten gezeigt
- `modelle.js` Gebäude, `welt.js` 3D-Darstellung, `spiel.js` Bedienung, Ton und Speichern
- `werkzeug/probe.mjs` spielt automatisch und zeigt den Verlauf

Spielstand im Browser unter `amtszeit-stand`. Städte aus 0.x werden übernommen (`uebernehmen` in `sim.js`), die alte Fassung bleibt unter `amtszeit-stand-v1` liegen.

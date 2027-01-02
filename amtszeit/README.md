# Amtszeit

Städtebau als Handyspiel mit Bürgermeister-Ebene. Version 3.0.

Ablauf: Viertel dazunehmen (Straßen kommen von allein), Häuser auf helle Felder tippen, Wunschblasen erfüllen, Aufträge abholen, Stufen aufsteigen, im Rathaus entscheiden. Alle 5 Stufen ist Wahl.

Puzzle: Jedes Haus, jeder Laden und jede Fabrik hat drei Wünsche an die Nachbarfelder (`WILL` in `sim.js`). Volle Viertel bekommen 1 bis 3 Sterne (`STERN`) und dafür Kisten. Album und Kisten liegen unter `amtszeit-welt` und gelten für alle Städte, jede weitere Stadt hat einen eigenen Spielstand (`amtszeit-stand-kueste`, `amtszeit-stand-berge`).

Verschmelzen: drei gleiche Nachbarn werden gratis ein größeres Gebäude (`kette`), Stufe 4 ist golden. Baurausch: gute Züge füllen `S.rausch`, dann 20 Sekunden halbe Preise, doppelte Sterne und doppelte Einnahmen. Weiter oder kassieren: Auftragslohn bis zu viermal verdoppeln (`S.topf`, `S.wette`).

- `sim.js` Spielregeln (Viertel, Stufen, Wünsche, Aufträge, Geld, Verkehr), läuft ohne Grafik auch in Node
- `plaene.js` besondere Gebäude, Kisten, Album und die drei Städte
- `faelle.js` Akten, im Spiel werden je zwei Möglichkeiten gezeigt
- `modelle.js` Gebäude, `welt.js` 3D-Darstellung, `spiel.js` Bedienung, Ton und Speichern
- `werkzeug/probe.mjs` spielt automatisch und zeigt den Verlauf

Spielstand im Browser unter `amtszeit-stand`. Städte aus 0.x werden übernommen (`uebernehmen` in `sim.js`), die alte Fassung bleibt unter `amtszeit-stand-v1` liegen.

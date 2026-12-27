// Kurze Kommentare im Match. {i} = ich, {g} = Gegner, {w} = wer gerade geworfen hat
const KOMM = {
  m180: ['Drei Pfeile, ein Feld. Die Halle springt auf.', 'Mehr geht mit drei Pfeilen nicht.', 'Da passt keine Briefmarke mehr dazwischen.', '{w} schaut kurz hoch, als wäre nichts gewesen.'],
  g180: ['Da kannst du nur nicken.', '{g} hat heute Zielwasser getrunken.', 'Unangenehm. Sehr unangenehm.'],
  hoch: ['Das war ein Finish fürs Poesiealbum.', 'Damit hat hier niemand gerechnet. {w} vielleicht auch nicht.', 'So eins erzählt man noch am Montag im Büro.', 'Die Leute drehen sich um und fragen: Hast du das gesehen?'],
  bust: ['Überworfen. Kopfrechnen unter Druck ist eine eigene Sportart.', 'Da wollte einer zu viel.', 'Zurück auf Anfang. Also fast.', 'Ein Raunen geht durch die Reihen.'],
  gdoppel: ['{g} lässt drei Doppel liegen. Danke schön.', 'Der Draht ist heute dein bester Freund.', 'Dreimal daneben. Jetzt bist du dran.'],
  idoppel: ['Drei Pfeile aufs Doppel, keiner sitzt. Die Halle stöhnt.', 'Das Doppel ist heute kleiner als sonst.', 'Kurz durchatmen. Die nächste Chance kommt.', 'Papa hält sich in Reihe eins die Augen zu.'],
  match: ['Matchdarts vergeben. Das tut weh.', 'So nah dran. Nochmal sammeln.'],
  gmatch: ['{g} vergibt den Matchdart. Du lebst noch!', 'Eigentlich war es schon vorbei. Eigentlich.'],
  klau: ['{g} stand schon auf dem Doppel. Leg geklaut!', 'Wer zuletzt lacht, trifft am besten.', 'Das Leg hatte {g} im Kopf schon abgehakt.'],
  gklau: ['Das Leg war fast deins. Fast.', '{g} bedankt sich und nimmt das Leg mit.'],
  mies: ['Diese Aufnahme behalten wir für uns.', 'Das Board hing auch schon mal näher.', 'Kurz mal die Umgebung der Zwanzig erkundet.', 'Selbst der Schreiber zögert.'],
  gmies: ['Bei {g} wackelt gerade etwas.', 'Das war nichts. Jetzt dranbleiben.', '{g} schüttelt den Kopf.'],
  schnell: ['Das ging schnell. Der Schreiber sucht noch die Kreide.', 'Kaum angefangen, schon vorbei.', 'Ein Leg wie aus einem Guss.'],
  lang: ['Dieses Leg hat bald Geburtstag.', 'Jemand holt sich noch schnell eine Bratwurst.', 'Beide suchen das Doppel. Es versteckt sich gut.'],
  gleich: ['Ausgeglichener geht es kaum.', 'Keiner lässt den anderen weg.'],
  fuehrt: ['Du hast das Match gerade im Griff.', '{g} braucht jetzt eine Idee.', 'Es läuft. Bloß nicht drüber nachdenken.'],
  hinten: ['Noch ist nichts verloren.', 'Jetzt zählt jedes Leg.', 'Aufstehen, Schultern locker, weiter.'],
  muede: ['Der Arm wird langsam schwer.', 'Man sieht dir das letzte Training an.'],
  luft: ['Zweite Luft! Auf einmal ist der Arm wieder leicht.'],
  kneipe: ['Die Wirtin poliert seit drei Legs dasselbe Glas.', 'Am Tresen wird schon über das nächste Leg gewettet. Einsatz: eine Frikadelle.', 'Ein Hund läuft durchs Bild. Niemand wundert sich.', 'Hinten fällt ein Stuhl um. Du zuckst nicht mal.'],
  halle: ['Reihe vier hat ein Schild gemalt. Man kann es nicht lesen.', 'Irgendwo singt jemand. Sehr laut, sehr falsch.', 'Ein Kind in Reihe zwei zählt lauter mit als der Schreiber.', 'Die Kamera sucht dich. Du suchst die Zwanzig.']
};

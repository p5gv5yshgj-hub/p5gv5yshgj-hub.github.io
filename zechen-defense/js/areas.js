"use strict";
// ================= 100 Bochumer Orte =================
// A(name, beschreibung, thema, wahrzeichen, gebietsgegner[], boss[])
// Gegner: [Name, Farbe, Kopf, Extra, Fähigkeit, Sprüche]
// Boss:   [Name, Form, Farbe, Kopf, Extra, Fähigkeiten, Sprüche]
const AREAS = [];
function A(n, s, th, lm, e, b) { AREAS.push({ id: AREAS.length, n, s, th, lm, e: { n: e[0], col: e[1], hat: e[2], acc: e[3], ab: e[4], q: e[5] }, b: { n: b[0], shape: b[1], col: b[2], hat: b[3], acc: b[4], ab: b[5], q: b[6] } }); }

A('Bergbau-Museum', 'Das große Fördergerüst über der Stadt', 'zeche', 'foerder',
  ['Museums-Tourist', '#4aa3df', 'cap', 'camera', 'none', ['Wo is der Ausgang?', 'Ein Foto noch!', 'Hömma, wie hoch is dat?']],
  ['Der Rostfresser', 'chibi', '#b5562b', 'hard', 'wrench', ['tank'], ['Alles Schrott hier!', 'Ich fress dat Gerüst!']]);
A('Hauptbahnhof', 'Bahnhof von 1957 mit dem geschwungenen Vordach', 'city', 'station',
  ['Pendler im Stress', '#6c7a91', 'hair', 'briefcase', 'fast', ['Zug verpasst!', 'Mach ma hinne!', 'Gleis 5 oder 6?']],
  ['Der Verspätungs-Express', 'train', '#d7263d', '', '', ['tank', 'summon'], ['+ 20 Minuten!', 'Bitte zurücktreten!']]);
A('Neues Gymnasium', 'Zwei runde Ringe mit Membrandach, fertig 2012', 'campus', 'school',
  ['Schwänzer', '#ff8a3d', 'cap', 'bag', 'fast', ['Hab Freistunde!', 'Mathe? Nee!', 'Wer hat Hausaufgaben?']],
  ['Die Oberstufen-Klausur', 'chibi', '#3d5a9e', 'grad', 'book', ['shield', 'tank'], ['Abgabe in 5 Minuten!', 'Alles prüfungsrelevant!']]);
A('Bermuda3eck', 'Kneipenviertel mitten in der Innenstadt', 'night', 'bar',
  ['Partygänger', '#e8457f', 'party', 'cup', 'dash', ['Noch eine Runde!', 'Hömma, wo is die Party?', 'Ich kenn den Türsteher!']],
  ['Der Türsteher', 'chibi', '#1c1c24', 'bald', 'sign', ['tank', 'stun'], ['Du kommst hier nich rein!', 'Heute nur mit Liste!']]);
A('Stadtpark', 'Bochums alter Park mit Teich und Wiesen', 'park', 'parkpond',
  ['Jogger', '#3fc24a', 'headphones', 'none', 'fast', ['Bestzeit!', 'Links vorbei!', 'Noch drei Runden!']],
  ['Die Entenmama', 'chibi', '#f2e6c8', 'none', 'flowers', ['summon'], ['Quak! Kinder, hinterher!', 'Brot her!']]);
A('Altenbochum', 'Bochumer Stadtteil', 'city', 'lf_alten',
  ['Gartenzwerg-Sammler', '#c74b3a', 'beanie', 'shovel', 'tank', ['Mein Vorgarten!', 'Rasen betreten verboten!']],
  ['Der Hecken-Hannes', 'chibi', '#4f9a3c', 'bucket', 'broom', ['regen'], ['Die Hecke muss gerade sein!', 'Ich schneid dich zurecht!']]);
A('Rathaus & Glocke', 'Rathaus mit der großen Gussstahlglocke davor', 'city', 'townhall',
  ['Amtsschimmel', '#9aa3b5', 'hair', 'briefcase', 'shield', ['Ziehen Se ne Nummer!', 'Antrag abgelehnt!']],
  ['Der Bürgerbüro-Boss', 'chibi', '#5d6475', 'tophat', 'sign', ['shield', 'summon'], ['Termin erst in 6 Wochen!', 'Formular B-27!']]);
A('Kortumstraße', 'Die Fußgängerzone der Innenstadt', 'city', 'shops',
  ['Schnäppchenjäger', '#ffc21a', 'hair', 'bag', 'dash', ['Sale! Sale!', 'Ich war zuerst da!', 'Alles muss raus!']],
  ['Die Rabattschlacht', 'chibi', '#e04848', 'crown', 'bag', ['dash', 'summon'], ['70 Prozent auf alles!', 'Nur heute!']]);
A('Wiemelhausen', 'Stadtteil mit dem Malakowturm Julius Philipp', 'zeche', 'malakow',
  ['Hausmeister', '#5b6b8a', 'cap', 'wrench', 'tank', ['Wer war dat?', 'Hier wird nich gerannt!']],
  ['Der Turmgeist', 'chibi', '#d9e1ea', 'none', 'lantern', ['hide', 'regen'], ['Huuuh, Glück Auf!', 'Ich spuk seit 1875!']]);
A('Schauspielhaus', 'Bochums berühmtes Theater', 'city', 'theater',
  ['Statist', '#8e5bd6', 'hair', 'none', 'hide', ['Ich hab nur einen Satz!', 'Sein oder nicht sein?']],
  ['Der Intendant', 'chibi', '#2c2c36', 'tophat', 'book', ['stun', 'shield'], ['Noch mal von vorn!', 'Vorhang auf!']]);
A('Hamme', 'Stadtteil mit der Zeche Carolinenglück', 'zeche', 'autobahnkirche',
  ['Taubenvatter', '#7b8794', 'cap', 'none', 'fly', ['Meine Tauben!', 'Die fliegen bis Hamme!']],
  ['Der Brieftauben-Baron', 'chibi', '#4a5a6b', 'tophat', 'flag', ['fly', 'summon'], ['Gurr gurr, Angriff!', 'Ausflug für alle!']]);
A('Musikforum', 'Konzerthaus in der Innenstadt', 'city', 'concert',
  ['Geiger', '#a8553a', 'hair', 'guitar', 'stun', ['Fortissimo!', 'Psst, Konzert!']],
  ['Der Dirigent', 'chibi', '#1c1c24', 'hair', 'baton', ['stun', 'dash'], ['Takt halten!', 'Und Einsatz!']]);
A('Kortumpark', 'Ehemaliger Friedhof, heute ein Park', 'park', 'cemetery',
  ['Spukgestalt', '#d6dde5', 'none', 'lantern', 'hide', ['Buh!', 'Is dat kalt hier!']],
  ['Der Graf von Kortum', 'chibi', '#3a2a4a', 'tophat', 'lantern', ['hide', 'regen'], ['Ruhe in Frieden? Nö!', 'Mitternacht!']]);
A('Ehrenfeld', 'Stadtteil rund ums Schauspielhaus', 'city', 'altbau',
  ['Lastenrad-Fahrer', '#4fd1c5', 'helmet2', 'box', 'fast', ['Platz da, Lastenrad!', 'Is nachhaltig!']],
  ['Die Anwohner-Initiative', 'chibi', '#7a5aa6', 'beanie', 'sign', ['shield', 'summon'], ['Wir sind dagegen!', 'Unterschreiben Se hier!']]);
A('Christuskirche', 'Alter Turm, moderner Kirchenbau von 1959', 'city', 'christus',
  ['Glöckner', '#7a5230', 'none', 'bell', 'stun', ['Ding! Dong!', 'Zu laut? Nee!']],
  ['Der Glockenturm', 'chibi', '#9a7b4a', 'none', 'bell', ['stun', 'tank'], ['BONG!', 'Jetzt schlägt\'s dreizehn!']]);
A('Grumme', 'Bochumer Stadtteil', 'park', 'tvtower',
  ['Kleingärtner', '#6aa84f', 'bucket', 'shovel', 'regen', ['Meine Tomaten!', 'Tor zu, Hund raus!']],
  ['Der Vereinsvorsitzende', 'chibi', '#3f6b2e', 'cap', 'sign', ['shield', 'regen'], ['Satzung Paragraf 4!', 'Hecke zu hoch!']]);
A('Kunstmuseum', 'Moderne Kunst am Stadtpark', 'park', 'museum',
  ['Kunststudent', '#ff6a4d', 'beanie', 'brush', 'split', ['Dat is Kunst!', 'Fühl die Farbe!']],
  ['Die Installation', 'chibi', '#ff3ea5', 'party', 'brush', ['split', 'hide'], ['Interpretier mich!', 'Ich bin abstrakt!']]);
A('Stadtpark-Tierpark', 'Tierpark mit Fossilium im Stadtpark', 'park', 'zoo',
  ['Ausgebüxter Esel', '#9a8a7a', 'ears', 'none', 'dash', ['I-Ah!', 'Gatter war offen!']],
  ['Das Erdmännchen-Rudel', 'chibi', '#c99a62', 'ears', 'none', ['summon', 'fast'], ['Alle Mann Wache!', 'Wir sind viele!']]);
A('Bismarckturm', 'Aussichtsturm im Stadtpark', 'park', 'stonetower',
  ['Wanderer', '#7a6a4a', 'bucket', 'map', 'tank', ['Nur noch 100 Stufen!', 'Schöne Aussicht!']],
  ['Der Turmwächter', 'chibi', '#6b6f7a', 'helmet3', 'key', ['tank', 'shield'], ['Turm geschlossen!', 'Nur mit Ticket!']]);
A('Hofstede', 'Bochumer Stadtteil', 'city', 'hofstede',
  ['Laubbläser', '#e09a00', 'headphones', 'leafblower', 'stun', ['BRRRRRR!', 'Sonntag? Egal!']],
  ['Der Hausverwalter', 'chibi', '#5d6475', 'hair', 'clipboard', ['shield', 'stun'], ['Mieterhöhung!', 'Kehrwoche!']]);
A('Zeiss Planetarium', 'Kuppelbau von 1964 an der Castroper Straße', 'night', 'dome',
  ['Sternengucker', '#3a4a9a', 'none', 'telescope', 'hide', ['Da, ein Komet!', 'Licht aus!']],
  ['Das Ufo', 'ufo', '#8fd3ff', '', '', ['fly', 'stun', 'summon'], ['Nehmt uns zu eurem Kumpel!', 'Wir kommen in Frieden. Nicht.']]);
A('Riemke', 'Stadtteil im Bochumer Norden', 'city', 'franziskus',
  ['Paketbote', '#ffcc00', 'cap', 'box', 'fast', ['Bei Nachbarn abgegeben!', 'Klingel kaputt?']],
  ['Der Paketberg', 'chibi', '#b5874a', 'cap', 'box', ['tank', 'split'], ['Sendung zugestellt!', 'Unterschrift hier!']]);
A('Tippelsberg', 'Höchster Hügel im Bochumer Norden', 'dusk', 'hill',
  ['Drachensteiger', '#ff7a3d', 'cap', 'kite', 'fly', ['Der Wind is gut!', 'Hoch hinaus!']],
  ['Der Riese Tippel', 'chibi', '#7a5a3a', 'hair', 'club', ['tank', 'stun'], ['Ich klopf mir die Stiefel ab!', 'BUMM!']]);
A('Hiltrop', 'Bochumer Stadtteil', 'park', 'hiltrop',
  ['Hobbyimker', '#ffd400', 'beekeeper', 'none', 'fly', ['Summ summ!', 'Honig gefällig?']],
  ['Die Bienenkönigin', 'chibi', '#ffb703', 'crown', 'none', ['fly', 'summon'], ['Schwärmt aus!', 'Summmm!']]);
A('Zeche Lothringen', 'Alte Zeche in Gerthe', 'zeche', 'foerder',
  ['Grubenpony', '#8a6a4a', 'ears', 'none', 'tank', ['Wieher!', 'Ich will Möhren!']],
  ['Der Steiger von Lothringen', 'chibi', '#2c2c36', 'helmet', 'lantern', ['shield', 'tank'], ['Glück Auf, aber nich für dich!', 'Schicht im Schacht!']]);
A('Gerthe', 'Stadtteil im Bochumer Norden', 'city', 'halde_lothringen',
  ['Rasenmäher-Rentner', '#c9a77c', 'bucket', 'mower', 'noslow', ['Samstag is Mähtag!', 'Hömma, Ruhe!']],
  ['Der Aufsitzmäher', 'dozer', '#3fc24a', '', '', ['tank', 'noslow'], ['RATTATATA!', 'Englischer Rasen!']]);
A('Ruhr-Universität', 'Eine der größten Unis Deutschlands', 'campus', 'uni',
  ['Erstsemester', '#3d8ae0', 'beanie', 'laptop', 'split', ['Wo is Hörsaal HZO?', 'Ich hab mich verlaufen!']],
  ['Die Prüfungskommission', 'chibi', '#2c4a7a', 'grad', 'book', ['shield', 'summon'], ['Durchgefallen!', 'Zweitversuch!']]);
A('Audimax', 'Der große Hörsaal der Ruhr-Uni', 'campus', 'audimax',
  ['Dauerstudent', '#8a7a6a', 'hair', 'cup', 'regen', ['Semester 27!', 'Erstmal Kaffee!']],
  ['Der Professor', 'chibi', '#6b4a2a', 'grad', 'book', ['stun', 'regen'], ['Das kommt in der Klausur!', 'Fragen? Keine? Gut.']]);
A('Mensa der Ruhr-Uni', 'Mittagessen für tausende Studis', 'campus', 'mensa',
  ['Hungriger Studi', '#ff9a3c', 'beanie', 'tray', 'fast', ['Currywurst ist aus!', 'Schlange bis draußen!']],
  ['Die Essensausgabe', 'chibi', '#f2f2f2', 'chef', 'ladle', ['heal', 'summon'], ['Nachschlag für alle!', 'Heute: Pommes!']]);
A('Botanischer Garten', 'Garten der Ruhr-Uni mit Chinesischem Garten', 'park', 'pagoda',
  ['Kaktus-Fan', '#2a9a36', 'bucket', 'flowers', 'armor', ['Nich anfassen!', 'Stachelig!']],
  ['Die Riesenpflanze', 'chibi', '#2f8a3a', 'leaf', 'flowers', ['regen', 'armor'], ['Ich wachse!', 'Fotosynthese!']]);
A('Querenburg', 'Stadtteil mit Ruhr-Uni und Hustadt', 'campus', 'highrise',
  ['WG-Bewohner', '#e8457f', 'beanie', 'cup', 'dash', ['Wer hat abgespült?', 'Party bei uns!']],
  ['Der WG-Putzplan', 'chibi', '#4fd1c5', 'bucket', 'broom', ['shield', 'stun'], ['Du bist dran!', 'Bad putzen!']]);
A('U35', 'Die U-Bahn zur Ruhr-Uni', 'rails', 'subway',
  ['Schwarzfahrer', '#4a4a5a', 'cap', 'none', 'hide', ['Ticket? Welches Ticket?', 'Nächster Halt!']],
  ['Der Kontrolleur', 'chibi', '#1d4fc9', 'cap', 'scanner', ['stun', 'dash'], ['Fahrscheine bitte!', '60 Euro!']]);
A('Lottental', 'Grünes Tal unterhalb der Ruhr-Uni', 'park', 'forest',
  ['Pilzsammler', '#8a5a3a', 'bucket', 'basket', 'hide', ['Steinpilz!', 'Is der giftig?']],
  ['Der Waldschrat', 'chibi', '#4a6a2a', 'leaf', 'club', ['regen', 'hide'], ['Mein Wald!', 'Raus hier!']]);
A('Zeche Klosterbusch', 'Altes Bergwerk am Bergbauwanderweg', 'zeche', 'malakow',
  ['Hobby-Geologe', '#a8783a', 'helmet', 'hammer', 'armor', ['Ein Fossil!', 'Karbon, eindeutig!']],
  ['Der Stollengräber', 'dozer', '#6b4a2a', '', '', ['armor', 'tank'], ['Ich grab mich durch!', 'Erst Kohle, dann du!']]);
A('Kemnader See', 'Der jüngste Ruhrstausee', 'lake', 'lake',
  ['Stand-up-Paddler', '#4fc3f7', 'cap', 'paddle', 'fast', ['Balance!', 'Platsch!']],
  ['Das Tretboot-Geschwader', 'boat', '#ff6a4d', '', '', ['summon', 'tank'], ['Volle Kraft voraus!', 'Treten, treten!']]);
A('Zeche Gibraltar', 'Alte Zechengebäude, heute Bootshallen am See', 'lake', 'boathouse',
  ['Ruderer', '#1d6ad0', 'cap', 'paddle', 'dash', ['Schlag! Schlag!', 'Im Takt!']],
  ['Der Achter', 'boat', '#1d4fc9', '', '', ['dash', 'summon'], ['Acht Mann, ein Ziel!', 'Ziehen!']]);
A('Haus Kemnade', 'Wasserburg an der Ruhr, im Besitz der Stadt Bochum', 'lake', 'castle',
  ['Burgfräulein', '#d96aa8', 'crown', 'flowers', 'heal', ['Wo is mein Ritter?', 'Hüte dich!']],
  ['Der Burgherr', 'chibi', '#6b4a8a', 'crown', 'sword', ['armor', 'shield'], ['Zugbrücke hoch!', 'Mein Lehen!']]);
A('Stiepel', 'Kloster und Dorfkirche im Süden', 'park', 'monastery',
  ['Pilger', '#a89070', 'hood', 'staff', 'regen', ['Nur noch ein Stück!', 'Pause im Kloster!']],
  ['Der Klosterbruder', 'chibi', '#5a4030', 'hood', 'bell', ['heal', 'regen'], ['Stille!', 'Gebet zur Mittagszeit!']]);
A('Zeltfestival Ruhr', 'Festival-Zelte am Kemnader See', 'lake', 'tents',
  ['Festivalbesucher', '#ff3ea5', 'party', 'cup', 'dash', ['Zugabe!', 'Wo is mein Zelt?']],
  ['Der Headliner', 'chibi', '#2c2c36', 'hair', 'guitar', ['stun', 'summon'], ['Seid ihr gut drauf?', 'Ruhrgebieeeet!']]);
A('Sternwarte', 'Die weiße Radom-Kugel in Sundern', 'night', 'observatory',
  ['Satelliten-Funker', '#5a7aa6', 'headphones', 'antenna', 'stun', ['Piep piep!', 'Signal empfangen!']],
  ['Der Satellit', 'ufo', '#c8ccd3', '', '', ['fly', 'shield'], ['Umlaufbahn erreicht!', 'Funkkontakt!']]);
A('Weitmar', 'Schlosspark mit Situation Kunst', 'park', 'ruinkunst',
  ['Schlossgespenst', '#e6e8ec', 'none', 'none', 'hide', ['Huhu!', 'Mein Schloss!']],
  ['Die Skulptur', 'chibi', '#9aa3ad', 'none', 'none', ['armor', 'tank'], ['Ich bin Kunst!', 'Nich berühren!']]);
A('Linden', 'Stadtteil im Bochumer Südwesten', 'city', 'lf_linden',
  ['Rentnerin mit Hackenporsche', '#c96a8a', 'hair', 'cart', 'tank', ['Junger Mann!', 'Ich war zuerst dran!']],
  ['Die Kaffeeklatsch-Runde', 'chibi', '#d98aa8', 'hair', 'cup', ['heal', 'summon'], ['Noch ein Stück Kuchen!', 'Habt ihr schon gehört?']]);
A('Eisenbahnmuseum', 'Dampfloks in Dahlhausen an der Ruhr', 'rails', 'train',
  ['Lokführer', '#2c2c36', 'cap', 'lantern', 'tank', ['Volldampf!', 'Tuut tuut!']],
  ['Die Dampflok', 'train', '#2c2c36', '', '', ['tank', 'noslow'], ['TSCHU-TSCHU!', 'Nich zu bremsen!']]);
A('Dahlhausen', 'Stadtteil an der Ruhr', 'lake', 'bridge',
  ['Angler', '#5a8a5a', 'bucket', 'rod', 'regen', ['Der beißt nich!', 'Pssst!']],
  ['Der Riesenwels', 'boat', '#5a6b4a', '', '', ['tank', 'regen'], ['Blubb!', 'Ich bin der König der Ruhr!']]);
A('Ruhrstadion', 'Heimat des VfL Bochum', 'city', 'stadium',
  ['Gästefan', '#2f6fe8', 'cap', 'flag', 'dash', ['Auswärtssieg!', 'Wir sind die Größten!']],
  ['Der Derby-Bus', 'bus', '#2f6fe8', '', '', ['tank', 'summon'], ['Alle aussteigen!', 'Derby-Zeit!']]);
A('Bochum-Werne', 'Stadtteil mit der Zeche Robert Müser', 'zeche', 'foerder',
  ['Schrebergärtner', '#6aa84f', 'bucket', 'shovel', 'regen', ['Meine Zucchini!', 'Gieß ma!']],
  ['Der Schrottsammler', 'dozer', '#8a6a4a', '', '', ['armor', 'summon'], ['Alteisen!', 'Ich nehm alles mit!']]);
A('Langendreer', 'Stadtteil mit dem Kulturbahnhof', 'rails', 'oldstation',
  ['Konzertgänger', '#7a5aa6', 'beanie', 'cup', 'dash', ['Vorband war besser!', 'Erste Reihe!']],
  ['Die Bahnhofs-Band', 'chibi', '#2c2c36', 'hair', 'guitar', ['stun', 'heal'], ['Ein, zwei, drei, vier!', 'Lauter!']]);
A('Kokerei Neu-Iserlohn', 'Ehemalige Kokerei in Langendreer', 'dusk', 'coke',
  ['Rußbold', '#3a3a40', 'none', 'none', 'hide', ['Hust hust!', 'Schwarz wie Kohle!']],
  ['Der Koksofen', 'chibi', '#6b3a2a', 'none', 'fire', ['armor', 'regen'], ['Ich glüh!', '1000 Grad!']]);
A('Laer', 'Stadtteil mit dem Gelände Mark 51°7', 'tagebau', 'factory',
  ['Bauarbeiter', '#ff8a1f', 'hard', 'shovel', 'armor', ['Baustelle!', 'Frühstückspause!']],
  ['Der Baukran', 'crane', '#ffc21a', '', '', ['tank', 'stun'], ['Achtung, Last!', 'Höher, höher!']]);
A('Mark 51°7', 'Neues Quartier auf dem alten Opel-Gelände', 'campus', 'factory',
  ['Start-up-Gründer', '#4fd1c5', 'hair', 'laptop', 'dash', ['Disruption!', 'Wir pivotieren!']],
  ['Der Investoren-Pitch', 'chibi', '#2c2c36', 'tophat', 'briefcase', ['shield', 'summon'], ['10 Millionen!', 'Skalierbar!']]);
A('Ölbachtal', 'Grünzug im Bochumer Osten', 'park', 'forest',
  ['Mountainbiker', '#e04848', 'helmet2', 'none', 'fast', ['Trail frei!', 'Wurzel!']],
  ['Der Biber', 'chibi', '#7a5230', 'ears', 'none', ['tank', 'regen'], ['Ich bau nen Damm!', 'Nag nag!']]);
A('Ruhrpark', 'Großes Einkaufszentrum in Harpen', 'city', 'mall',
  ['Shopping-Queen', '#ff6ab0', 'hair', 'bag', 'fast', ['Nur kurz gucken!', 'Parkplatz voll!']],
  ['Der Black-Friday-Mob', 'chibi', '#1c1c24', 'cap', 'bag', ['summon', 'dash'], ['Alles muss raus!', 'Meins!']]);
A('Harpen', 'Stadtteil mit der Vinzentiuskirche', 'city', 'vinzentius',
  ['Nachbar mit Grill', '#c74b3a', 'chef', 'tongs', 'heal', ['Würstchen sind fertig!', 'Bier is kalt!']],
  ['Der Grillmeister', 'chibi', '#a83a2a', 'chef', 'tongs', ['heal', 'tank'], ['Fleisch is mein Gemüse!', 'Nich wenden!']]);
A('Kornharpen', 'Bochumer Stadtteil', 'tagebau', 'halde',
  ['Treckerfahrer', '#3fc24a', 'cap', 'none', 'tank', ['Ernte!', 'Feldweg!']],
  ['Der Mähdrescher', 'dozer', '#2a9a36', '', '', ['tank', 'noslow'], ['Ich mäh alles!', 'Ernte-Zeit!']]);
A('Rosenberg', 'Bochumer Stadtteil', 'park', 'rosen',
  ['Rosenzüchterin', '#e8457f', 'hair', 'flowers', 'armor', ['Dornen!', 'Meine Prachtrosen!']],
  ['Die Dornenhecke', 'chibi', '#2f6b28', 'leaf', 'flowers', ['armor', 'regen'], ['Stech!', 'Pieks!']]);
A('Jahrhunderthalle', 'Einstige Gaskraftzentrale im Westpark', 'dusk', 'hall',
  ['Konzertroadie', '#2c2c36', 'cap', 'box', 'tank', ['Kabel im Weg!', 'Soundcheck!']],
  ['Der Bühnenbauer', 'crane', '#6b6f7a', '', '', ['armor', 'summon'], ['Aufbau läuft!', 'Traverse runter!']]);
A('Westpark', 'Park mit der Erzbahnschwinge an der Jahrhunderthalle', 'park', 'erzbahn',
  ['Skater', '#ff8a1f', 'cap', 'board', 'fast', ['Kickflip!', 'Weg da!']],
  ['Die Skater-Crew', 'chibi', '#4a3a6b', 'cap', 'board', ['dash', 'summon'], ['Ollie!', 'Rampe frei!']]);
A('Bochumer Verein', 'Altes Stahlwerk, Geburtsort der Gussstahlglocke', 'dusk', 'bell',
  ['Stahlkocher', '#ff6a1f', 'hard', 'tongs', 'armor', ['Heiß!', 'Glühend!']],
  ['Der Hochofen', 'chibi', '#a83a1a', 'none', 'fire', ['armor', 'tank'], ['Abstich!', 'Funken fliegen!']]);
A('Starlight-Express-Theater', 'Rollschuh-Musical seit 1988', 'night', 'rollerhall',
  ['Rollschuh-Raser', '#ff3ea5', 'helmet2', 'skates', 'fast', ['Schneller!', 'Kurve!']],
  ['Die Lok-Diva', 'train', '#ff3ea5', '', '', ['dash', 'fast'], ['Ich bin die Schnellste!', 'Applaus!']]);
A('Exzenterhaus', 'Bochums höchstes Haus, gebaut auf einem Bunker', 'city', 'exzenter',
  ['Fensterputzer', '#4fc3f7', 'cap', 'bucket2', 'fly', ['Durchblick!', 'Ganz oben!']],
  ['Der Bunker-Koloss', 'chibi', '#6b6f7a', 'helmet3', 'none', ['armor', 'tank'], ['Ich bin Beton!', 'Unzerstörbar!']]);
A('Propsteikirche', 'Kirche in der Bochumer Altstadt', 'city', 'propstei',
  ['Messdiener', '#e6e8ec', 'hair', 'candle', 'heal', ['Halleluja!', 'Kerze aus!']],
  ['Der Kirchenchor', 'chibi', '#7a1f2a', 'hair', 'book', ['heal', 'stun'], ['Laaaa!', 'Alle Strophen!']]);
A('Husemannplatz', 'Platz in der Innenstadt', 'city', 'fountain',
  ['Straßenmusiker', '#a8553a', 'hat2', 'guitar', 'stun', ['Wonderwall!', 'Eine Münze bitte!']],
  ['Die Taubenwolke', 'chibi', '#9aa3ad', 'none', 'none', ['fly', 'summon'], ['Gurr!', 'Futter!']]);
A('Dr.-Ruer-Platz', 'Platz in der Bochumer City', 'city', 'shops',
  ['Flyer-Verteiler', '#ffc21a', 'cap', 'paper', 'split', ['Nur ne Minute!', 'Haben Sie kurz Zeit?']],
  ['Der Stadtfest-Umzug', 'bus', '#e8457f', '', '', ['summon', 'tank'], ['Kamelle!', 'Musik!']]);
A('Rotunde', 'Kulturort im alten Bahnhofsbau', 'night', 'rotunda',
  ['DJ-Lehrling', '#7a5aa6', 'headphones', 'record', 'dash', ['Drop!', 'Bass!']],
  ['Der DJ', 'chibi', '#2c2c36', 'headphones', 'record', ['stun', 'summon'], ['Hände hoch!', 'Lauter!']]);
A('Hochschule Bochum', 'Fachhochschule in Querenburg', 'campus', 'uni',
  ['Ingenieurs-Azubi', '#5a7aa6', 'hard', 'laptop', 'armor', ['Dat rechnet sich!', 'Toleranz 0,1!']],
  ['Der Roboter', 'chibi', '#c8ccd3', 'antenna', 'none', ['armor', 'regen'], ['BEEP BOOP!', 'Fehler 404!']]);
A('Gesundheitscampus', 'Campus für Gesundheitsberufe', 'campus', 'hospital',
  ['Pflegeschüler', '#4fd1c5', 'cap', 'syringe', 'heal', ['Blutdruck messen!', 'Ruhig atmen!']],
  ['Der Oberarzt', 'chibi', '#f2f2f2', 'hair', 'syringe', ['heal', 'shield'], ['Visite!', 'Bettruhe!']]);
A('Ruhr Congress', 'Veranstaltungszentrum am Stadion', 'city', 'hall',
  ['Messe-Hostess', '#e8457f', 'hair', 'paper', 'fast', ['Willkommen!', 'Namensschild bitte!']],
  ['Der Keynote-Speaker', 'chibi', '#2c2c36', 'hair', 'mic', ['stun', 'shield'], ['Next Slide!', 'Synergie!']]);
A('Hauptfriedhof', 'Großer Friedhof am Freigrafendamm', 'night', 'cemetery',
  ['Irrlicht', '#8fd3ff', 'none', 'none', 'hide', ['Folge mir!', 'Flacker!']],
  ['Der Nebelgeist', 'ufo', '#d6dde5', '', '', ['hide', 'fly', 'regen'], ['Huuuuh!', 'Nebel zieht auf!']]);
A('Eppendorf', 'Bochumer Stadtteil', 'city', 'kotten',
  ['Pommesbuden-Chef', '#ffc21a', 'chef', 'fries', 'heal', ['Rot-weiß?', 'Mayo extra!']],
  ['Die Currywurst-Bude', 'bus', '#ffc21a', '', '', ['heal', 'tank'], ['Pommes Schranke!', 'Mit Darm oder ohne?']]);
A('Höntrop', 'Stadtteil im Bochumer Westen', 'city', 'werkhoentrop',
  ['Fahrschüler', '#4fd1c5', 'hair', 'none', 'dash', ['Kupplung!', 'Wo is die Bremse?']],
  ['Der Fahrlehrer', 'chibi', '#5d6475', 'hair', 'clipboard', ['stun', 'shield'], ['Durchgefallen!', 'Schulterblick!']]);
A('Wattenscheid', 'Alter Markt und Propsteikirche St. Gertrud', 'city', 'gertrud',
  ['Marktfrau', '#e04848', 'hair', 'basket', 'heal', ['Frische Erdbeeren!', 'Drei Kilo für fünf!']],
  ['Der Markthändler', 'chibi', '#2a9a36', 'cap', 'basket', ['heal', 'summon'], ['Alles frisch!', 'Ein Kilo extra!']]);
A('Lohrheidestadion', 'Stadion in Wattenscheid', 'city', 'lohrheide',
  ['Platzwart', '#3fc24a', 'cap', 'mower', 'noslow', ['Rasen nich betreten!', 'Kreidelinien!']],
  ['Der Schiedsrichter', 'chibi', '#1c1c24', 'none', 'whistle', ['stun', 'dash'], ['Rote Karte!', 'Abseits!']]);
A('Freilichtbühne', 'Theater unter freiem Himmel in Wattenscheid', 'park', 'stage',
  ['Souffleuse', '#8e5bd6', 'hair', 'book', 'hide', ['Psst, dein Text!', 'Zweiter Akt!']],
  ['Der Drache aus dem Stück', 'chibi', '#2a9a36', 'horns', 'fire', ['tank', 'fly'], ['Fauch!', 'Ich spiel die Hauptrolle!']]);
A('Zeche Holland', 'Zeche in Wattenscheid mit erhaltenem Fördergerüst', 'zeche', 'holland',
  ['Kumpel-Rentner', '#5b6b8a', 'cap', 'cup', 'tank', ['Damals unter Tage...', 'Glück Auf, Jung!']],
  ['Der Förderkorb', 'crane', '#c4482f', '', '', ['tank', 'summon'], ['Seilfahrt!', 'Abwärts!']]);
A('Günnigfeld', 'Stadtteil in Wattenscheid', 'park', 'guennigfeld',
  ['Fußballmama', '#ff8a1f', 'hair', 'ball', 'dash', ['Schieß doch!', 'Mein Junge!']],
  ['Die E-Jugend', 'chibi', '#e04848', 'hair', 'ball', ['summon', 'fast'], ['Toooor!', 'Alle auf den Ball!']]);
A('Leithe', 'Stadtteil in Wattenscheid', 'city', 'leithe',
  ['Taxifahrer', '#ffd400', 'cap', 'none', 'fast', ['Wo soll et hingehn?', 'Kenn ne Abkürzung!']],
  ['Das Großraumtaxi', 'bus', '#ffd400', '', '', ['dash', 'summon'], ['Alle einsteigen!', 'Taxameter läuft!']]);
A('Westenfeld', 'Stadtteil in Wattenscheid', 'city', 'westenfeld',
  ['Hundebesitzer', '#a8783a', 'cap', 'leash', 'dash', ['Der will nur spielen!', 'Bello, aus!']],
  ['Der Riesenhund', 'chibi', '#c99a62', 'ears', 'none', ['dash', 'tank'], ['WUFF!', 'Leckerli!']]);
A('Sevinghausen', 'Ländlicher Stadtteil in Wattenscheid', 'tagebau', 'helfshof',
  ['Hofhuhn', '#f2f2f2', 'comb', 'none', 'fast', ['Gack gack!', 'Ein Ei!']],
  ['Der Bauer mit Trecker', 'dozer', '#e04848', '', '', ['tank', 'summon'], ['Raus aus meinem Feld!', 'Mistgabel!']]);
A('Hordel', 'Stadtteil mit der Zeche Hannover', 'zeche', 'siedlung',
  ['Industrie-Fotograf', '#4a4a5a', 'beanie', 'camera', 'stun', ['Blitz!', 'Nochmal lächeln!']],
  ['Die Dampfmaschine', 'train', '#6b3a2a', '', '', ['armor', 'tank'], ['Zisch!', 'Kolben voraus!']]);
A('Zeche Hannover', 'Malakowturm und Maschinenhaus', 'zeche', 'malakow',
  ['Museumsführer', '#7a5230', 'cap', 'flag', 'shield', ['Bitte zusammenbleiben!', 'Links sehen Sie...']],
  ['Der Malakow-Wächter', 'chibi', '#6b2f24', 'helmet3', 'key', ['armor', 'shield'], ['Mauern aus Stein!', 'Kein Durchkommen!']]);
A('Zeche Prinz Regent', 'Alte Zeche in Weitmar', 'zeche', 'foerder',
  ['Theaterbesucher', '#8e5bd6', 'tophat', 'none', 'shield', ['Bravo!', 'Pause, Sekt!']],
  ['Der Prinzregent', 'chibi', '#7a1f2a', 'crown', 'sword', ['shield', 'summon'], ['Untertanen, angreifen!', 'Ich regiere!']]);
A('Zeche Pfingstblume', 'Kleine alte Zeche in Stiepel', 'park', 'forest',
  ['Bergbau-Wanderer', '#5a8a5a', 'bucket', 'map', 'regen', ['Noch ein Stollenmundloch!', 'Glück Auf!']],
  ['Der Pfingstochse', 'chibi', '#8a6a4a', 'horns', 'flowers', ['tank', 'dash'], ['Muuuh!', 'Ich bin geschmückt!']]);
A('Zeche Robert Müser', 'Zeche in Werne', 'zeche', 'foerder',
  ['Grubenwehrmann', '#ff6a1f', 'helmet', 'mask', 'armor', ['Wetter prüfen!', 'Atemschutz!']],
  ['Das Schlagwetter', 'ufo', '#ff9a3c', '', '', ['fly', 'split'], ['KAWUMM!', 'Gas!']]);
A('Bergen', 'Bochumer Stadtteil im Norden', 'park', 'bergen',
  ['Schützenbruder', '#2a6a3a', 'feather', 'flag', 'shield', ['Schützenfest!', 'Ich werd König!']],
  ['Der Schützenkönig', 'chibi', '#2a6a3a', 'crown', 'flag', ['shield', 'summon'], ['Hoch soll er leben!', 'Antreten!']]);
A('Brenschede', 'Bochumer Stadtteil im Süden', 'park', 'schreber',
  ['Golfer', '#e6e8ec', 'cap', 'club2', 'dash', ['Fore!', 'Loch in eins!']],
  ['Der Golfcart', 'bus', '#f2f2f2', '', '', ['dash', 'tank'], ['Grün frei!', 'Abschlag!']]);
A('Uni-Center', 'Einkaufszentrum an der Ruhr-Uni', 'campus', 'mall',
  ['Pfandflaschen-Sammler', '#8a7a6a', 'beanie', 'bag', 'split', ['25 Cent!', 'Klirr!']],
  ['Der Leergutautomat', 'chibi', '#c8ccd3', 'none', 'none', ['armor', 'summon'], ['Bon wird gedruckt!', 'Flasche nicht erkannt!']]);
A('Hustadt', 'Großwohnsiedlung in Querenburg', 'campus', 'highrise',
  ['Hausmeister-Azubi', '#5b6b8a', 'cap', 'wrench', 'tank', ['Aufzug kaputt!', 'Ich komm gleich!']],
  ['Der Aufzug', 'chibi', '#9aa3ad', 'none', 'none', ['armor', 'hide'], ['Pling!', 'Außer Betrieb!']]);
A('Kalwes', 'Waldgebiet in Querenburg', 'park', 'forest',
  ['Waldkauz', '#8a6a4a', 'ears', 'none', 'fly', ['Schuhu!', 'Nachtschicht!']],
  ['Der Keiler', 'chibi', '#4a3a2a', 'tusks', 'none', ['dash', 'tank'], ['GRUNZ!', 'Platz da!']]);
A('Weihnachtsmarkt', 'Der Bochumer Weihnachtsmarkt in der City', 'winter', 'market',
  ['Glühwein-Tourist', '#c74b3a', 'santa', 'cup', 'dash', ['Mit Schuss!', 'Noch ne Tasse!']],
  ['Der Weihnachtsmann im Stress', 'chibi', '#d7263d', 'santa', 'bag', ['summon', 'fast'], ['Ho ho hömma!', 'Geschenke verteilen!']]);
A('Gleisdreieck', 'Die Bochumer Innenstadt im Gleisdreieck', 'rails', 'gleise',
  ['Ampelfußgänger', '#3fc24a', 'hair', 'none', 'fast', ['Is doch grün!', 'Bei Rot? Egal!']],
  ['Die Straßenbahn', 'train', '#ffc21a', '', '', ['tank', 'noslow'], ['Bimmel bimmel!', 'Linie 308!']]);
A('Bochumer Glocke', 'Die Gussstahlglocke am Rathaus', 'city', 'bell',
  ['Touristengruppe', '#4aa3df', 'cap', 'flag', 'summon', ['Foto mit der Glocke!', 'Alle zusammen!']],
  ['Der Glockenschlag', 'chibi', '#9a7b4a', 'none', 'bell', ['stun', 'armor'], ['DONNNG!', 'Jetzt is Schicht!']]);
A('Stahlwerke Bochum', 'Das Stahlwerk im Westen der Stadt', 'dusk', 'factory',
  ['Gabelstapler-Fahrer', '#ffc21a', 'hard', 'none', 'tank', ['Achtung, rückwärts!', 'Palette!']],
  ['Die Stahlbramme', 'dozer', '#ff6a1f', '', '', ['armor', 'tank'], ['Glühend!', 'Tonnenschwer!']]);
A('Bahnhof Langendreer', 'Kulturzentrum im alten Bahnhof', 'rails', 'oldstation',
  ['Kleinkunst-Star', '#e8457f', 'hat2', 'mic', 'stun', ['Kennse den?', 'Badumm-tss!']],
  ['Der Comedy-Abend', 'chibi', '#7a5aa6', 'hair', 'mic', ['stun', 'summon'], ['Und dann sacht der...', 'Lachen!']]);
A('Unter Tage', 'Das Anschauungsbergwerk im Bergbau-Museum', 'dusk', 'mine',
  ['Kohlenstaub-Geist', '#2a2a30', 'helmet', 'lantern', 'hide', ['Glück Auf von unten!', 'Dunkel hier!']],
  ['Der Hobel', 'dozer', '#6b6f7a', '', '', ['armor', 'tank', 'noslow'], ['Ich hobel dat Flöz!', 'Kohle her!']]);
A('Ruhrstadion – Ostkurve', 'Wenn das Stadion bebt', 'night', 'stadium',
  ['Pyro-Chaot', '#ff3a1f', 'hood', 'flare', 'split', ['Bengalo!', 'Rauch!']],
  ['Die Gästekurve', 'chibi', '#2f6fe8', 'cap', 'flag', ['summon', 'shield', 'dash'], ['Wir sind überall!', 'Auswärts-Macht!']]);
A('Bermuda3eck bei Nacht', 'Wenn die Kneipen voll sind', 'night', 'bar',
  ['Junggesellenabschied', '#ff6ab0', 'party', 'sign', 'summon', ['Wir heiraten!', 'Bauchladen!']],
  ['Der Partybus', 'bus', '#ff3ea5', '', '', ['summon', 'dash', 'tank'], ['Hupe!', 'Nächste Kneipe!']]);
A('Ruhr-Uni bei Nacht', 'Prüfungsphase im Betonlabyrinth', 'night', 'uni',
  ['Nachtschwärmer-Studi', '#5a4a8a', 'hood', 'cup', 'regen', ['Energy-Drink Nummer 5!', 'Noch ein Kapitel!']],
  ['Der Bibliotheks-Drache', 'chibi', '#3a2a6a', 'horns', 'book', ['fly', 'shield', 'regen'], ['RUHE IN DER BIBLIOTHEK!', 'Leihfrist abgelaufen!']]);
A('Planetarium – Galaxie', 'Eine Reise durchs All unter der Kuppel', 'night', 'dome',
  ['Astronaut', '#e6e8ec', 'helmet3', 'flag', 'fly', ['Houston?', 'Schwerelos!']],
  ['Das Schwarze Loch', 'ufo', '#1c1c24', '', '', ['fly', 'summon', 'armor'], ['Alles wird angezogen!', 'Ereignishorizont!']]);
A('Hauptbahnhof – Endstation', 'Alle Züge fallen aus', 'rails', 'station',
  ['Ersatzverkehr-Fahrgast', '#6c7a91', 'hair', 'briefcase', 'summon', ['Wo fährt der Bus?', 'Schon wieder!']],
  ['Der Schienenersatzverkehr', 'bus', '#d7263d', '', '', ['tank', 'summon', 'noslow'], ['Umsteigen!', 'Bitte warten!']]);
A('Bergbau-Museum – Die letzte Schicht', 'Das Finale am großen Fördergerüst', 'zeche', 'foerder',
  ['Abrissbagger-Fahrer', '#ffc21a', 'hard', 'none', 'armor', ['Weg mit dem Gerüst!', 'Abriss!']],
  ['Der Abriss-Konzern', 'dozer', '#2c2c36', '', '', ['armor', 'tank', 'summon', 'shield'], ['Alles wird Parkplatz!', 'Das Ende der Zeche!']]);
// Auffüllen falls nötig (Sicherheitsnetz)
while (AREAS.length < 100) A('Bochumer Stadtteil ' + (AREAS.length + 1), 'Bochumer Stadtteil', 'city', 'houses', ['Nachbar', '#7a8a9a', 'cap', 'none', 'none', ['Hömma!']], ['Der Blockwart', 'chibi', '#5d6475', 'hair', 'clipboard', ['shield'], ['Ruhe!']]);
defineAreaEnemies();

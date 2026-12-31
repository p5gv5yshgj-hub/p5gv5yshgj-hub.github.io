// Akten auf dem Schreibtisch. geld in Tausend Euro bei 1.500 Einwohnern (wächst mit der Stadt), fam/jun/sen/unt = Laune der Gruppen,
// mod: [Wert, Stärke, Monate], dann: [Folgeakte, Monate später, Wahrscheinlichkeit]. aus = was passiert, wenn die Frist abläuft.
const ri = (S, A) => S.einw;
export const FAELLE = {
  discounter: { t: 'Discounter am Ortsrand', von: 'Wirtschaftsförderung', x: 'Eine Kette will bauen und zahlt gut fürs Grundstück. Die Läden im Zentrum fürchten um ihre Kunden.', o: [
    { l: 'Genehmigen', e: { geld: 420, fam: 3, unt: -5, mod: [['nG', -.18, 24]] }, n: 'Discounter kommt, Einzelhändler enttäuscht' },
    { l: 'Nur kleinere Fläche erlauben', e: { geld: 160, fam: 1, unt: -1 }, n: 'Discounter baut kleiner als geplant' },
    { l: 'Ablehnen', e: { unt: 4, fam: -3 }, n: 'Rathaus schützt die Innenstadt' }] },
  logistik: { t: 'Logistiker sucht Standort', von: 'Wirtschaftsförderung', wenn: ri => ri.einw > 500, x: 'Das Unternehmen bringt Arbeitsplätze und Gewerbesteuer, aber auch Lkw rund um die Uhr. Es verlangt einen Zuschuss.', o: [
    { l: 'Zuschuss zahlen', e: { geld: -350, unt: 6, jun: 3, sen: -4, mod: [['nI', .35, 30], ['auto', .12, 30]] }, n: 'Logistiker kommt mit Zuschuss der Stadt', },
    { l: 'Willkommen, aber ohne Zuschuss', e: { unt: 1, mod: [['nI', .12, 18]] }, n: 'Logistiker prüft Standort ohne Fördergeld' },
    { l: 'Kein Interesse', e: { sen: 3, unt: -4 }, n: 'Stadt lehnt Logistikzentrum ab' }] },
  windstreit: { t: 'Streit um Windräder', von: 'Bürgerinitiative', wenn: S => S.bauten.some(b => b.t === 'wind'), x: 'Anwohner beschweren sich über Schattenwurf und Geräusche. Die Initiative hat 300 Unterschriften gesammelt.', o: [
    { l: 'Nachts abschalten', e: { sen: 5, fam: 3, mod: [['geld', -8, 24]] }, n: 'Windräder stehen nachts still' },
    { l: 'Bürger am Gewinn beteiligen', e: { geld: -120, sen: 2, fam: 3, jun: 4 }, n: 'Anwohner verdienen künftig am Wind mit' },
    { l: 'Betrieb bleibt, wie er ist', e: { sen: -6, fam: -3, unt: 2 }, n: 'Rathaus weist Beschwerde zurück' }] },
  kita: { t: 'Erzieherinnen fehlen', von: 'Jugendamt', wenn: S => S.einw > 400, x: 'Zwei Gruppen stehen vor der Schließung. Mit einer Zulage ließen sich Fachkräfte halten.', o: [
    { l: 'Zulage zahlen', e: { fam: 7, mod: [['geld', -14, 36]] }, n: 'Stadt zahlt Erzieherinnen mehr' },
    { l: 'Gruppen vergrößern', e: { fam: -4 }, n: 'Größere Kita-Gruppen, Eltern verärgert' },
    { l: 'Öffnungszeiten kürzen', e: { fam: -7, unt: -3, geld: 60 }, n: 'Kitas schließen künftig um 14 Uhr' }] },
  jugend: { t: 'Jugendliche ohne Treffpunkt', von: 'Jugendrat', wenn: S => S.einw > 300, x: 'Abends sitzen Gruppen am Busbahnhof, Anwohner rufen die Polizei. Der Jugendrat will einen eigenen Treff.', o: [
    { l: 'Treff einrichten', e: { geld: -180, jun: 8, sen: 2, mod: [['geld', -4, 48]] }, n: 'Jugendtreff eröffnet im alten Lagerhaus' },
    { l: 'Mehr Ordnungsamt', e: { sen: 5, jun: -6, mod: [['geld', -5, 24]] }, n: 'Ordnungsamt läuft abends Streife' },
    { l: 'Abwarten', e: { jun: -3, sen: -3 }, n: 'Kein Treff für Jugendliche in Sicht' }] },
  deich: { t: 'Gutachten zum Hochwasser', von: 'Tiefbauamt', wenn: S => S.einw > 350, pause: 999, x: 'Der Fluss hat zu wenig Platz. Ein Deich ist teuer. Ohne ihn hält das Gutachten eine Überflutung in den nächsten Jahren für wahrscheinlich.', o: [
    { l: 'Deich bauen', e: { geld: -900, sen: 4, fam: 3, dann: ['hochwasserOk', 20, .6] }, n: 'Stadt baut Deich am Fluss' },
    { l: 'Nur Sandsäcke und Pumpen', e: { geld: -150, dann: ['hochwasser', 18, .6] }, n: 'Feuerwehr bekommt neue Pumpen' },
    { l: 'Gutachten zu den Akten', e: { unt: 1, dann: ['hochwasser', 14, .8] }, n: 'Hochwasserschutz verschoben' }] },
  hochwasser: { folge: 1, t: 'Hochwasser in der Stadt', von: 'Krisenstab', x: 'Keller und Straßen am Fluss stehen unter Wasser. Betroffene erwarten schnelle Hilfe, und alle erinnern sich an das Gutachten.', o: [
    { l: 'Soforthilfe für alle', e: { geld: -1100, fam: 2, sen: 2 }, n: 'Stadt zahlt Flutopfern Soforthilfe' },
    { l: 'Hilfe nur für Härtefälle', e: { geld: -480, fam: -5, sen: -6 }, n: 'Flut: Viele Betroffene gehen leer aus' },
    { l: 'Auf die Versicherungen verweisen', e: { geld: -200, fam: -11, sen: -11, unt: -7 }, n: 'Flutopfer fühlen sich im Stich gelassen' }] },
  hochwasserOk: { folge: 1, t: 'Der Deich hat gehalten', von: 'Krisenstab', x: 'Der höchste Pegel seit Jahrzehnten, und die Stadt ist trocken geblieben. Die Feuerwehr war drei Nächte im Einsatz.', o: [
    { l: 'Helferfest ausrichten', e: { geld: -40, fam: 6, sen: 6, jun: 4 }, n: 'Stadt feiert ihre Fluthelfer' },
    { l: 'Kurz danken', e: { fam: 3, sen: 4 }, n: 'Deich schützt Stadt vor Rekordpegel' }] },
  werk: { t: 'Werk droht mit Wegzug', von: 'Geschäftsführung', wenn: (S, A) => A.iJ > 250, x: 'Der größte Betrieb hat ein Angebot aus der Nachbarstadt. Er verlangt, dass die Stadt eine neue Halle mitbezahlt.', o: [
    { l: 'Neue Halle mitfinanzieren', e: { geld: -700, unt: 7, jun: 3, sen: -2, dann: ['werkDank', 26, .6] }, n: 'Stadt hält Werk mit Millionenhilfe' },
    { l: 'Hart bleiben', e: { unt: -4, dann: ['werkWeg', 8, .5] }, n: 'Bürgermeister lässt sich nicht erpressen' },
    { l: 'Verhandeln, kleine Lösung', e: { geld: -260, unt: 2, dann: ['werkWeg', 14, .2] }, n: 'Kompromiss mit dem Werk gefunden' }] },
  werkWeg: { folge: 1, t: 'Werksschließung', von: 'Betriebsrat', x: 'Der Betrieb geht. Die Beschäftigten fragen, was die Stadt jetzt für sie tut.', o: [
    { l: 'Umschulungen bezahlen', e: { geld: -380, jun: 2, fam: 1, mod: [['nI', -.3, 14], ['geld', -20, 14]] }, n: 'Stadt finanziert Umschulungen nach Werksaus' },
    { l: 'Gründer auf das Gelände holen', e: { geld: -200, jun: 4, unt: 3, fam: -4, mod: [['nI', -.35, 16], ['nG', .25, 30]] }, n: 'Altes Werk wird Gründerzentrum' },
    { l: 'Auf den Markt vertrauen', e: { jun: -8, fam: -8, mod: [['nI', -.35, 20], ['geld', -20, 20]] }, n: 'Werk weg, Beschäftigte ratlos' }] },
  werkDank: { folge: 1, t: 'Werk will erweitern', von: 'Geschäftsführung', x: 'Die Halle ist ausgelastet. Der Betrieb plant eine zweite Schicht und bietet an, den Ausbau der Zufahrt mitzuzahlen.', o: [
    { l: 'Zustimmen', e: { geld: 300, unt: 6, jun: 4, sen: -4, mod: [['nI', .3, 36], ['auto', .06, 36]] }, n: 'Werk stellt ein: zweite Schicht genehmigt' },
    { l: 'Nur tagsüber', e: { geld: 100, sen: 3, unt: 1, mod: [['nI', .12, 24]] }, n: 'Werk darf wachsen, aber nicht nachts' }] },
  radweg: { t: 'Radwege statt Parkplätze', von: 'Verkehrsausschuss', wenn: S => S.einw > 700, x: 'Entlang der Hauptstraße könnten sichere Radwege entstehen. Dafür fallen 80 Parkplätze weg.', o: [
    { l: 'Radwege bauen', e: { geld: -280, jun: 7, fam: 2, unt: -5, mod: [['auto', -.1, 72]] }, n: 'Hauptstraße bekommt Radwege' },
    { l: 'Nur Streifen aufmalen', e: { geld: -50, jun: 1, unt: -1, mod: [['auto', -.03, 48]] }, n: 'Radstreifen: Verkehrsclub spricht von Farbe ohne Wirkung' },
    { l: 'Parkplätze behalten', e: { unt: 5, sen: 2, jun: -6 }, n: 'Keine Radwege an der Hauptstraße' }] },
  schlagloch: { t: 'Straßen in schlechtem Zustand', von: 'Tiefbauamt', wenn: S => S.monat > 20, x: 'Der Winter hat Löcher hinterlassen. Wer jetzt flickt, zahlt in zwei Jahren wieder. Eine Sanierung hält zehn.', o: [
    { l: 'Richtig sanieren', e: { geld: -480, unt: 4, sen: 4, fam: 2 }, n: 'Großer Sanierungsplan für die Straßen' },
    { l: 'Nur flicken', e: { geld: -110, dann: ['schlagloch', 24, 1] }, n: 'Schlaglöcher werden notdürftig geflickt' },
    { l: 'Warnschilder aufstellen', e: { geld: -10, unt: -6, sen: -6, fam: -3, mod: [['auto', .08, 18]] }, n: 'Schilder statt Asphalt: Spott für das Rathaus' }] },
  stadtfest: { t: 'Stadtfest vor dem Aus', von: 'Kulturamt', x: 'Die Kosten für Sicherheit sind stark gestiegen. Der Verein kann das Fest allein nicht mehr stemmen.', o: [
    { l: 'Kosten übernehmen', e: { geld: -130, fam: 5, jun: 5, sen: 3, unt: 2 }, n: 'Stadtfest gerettet' },
    { l: 'Eintritt verlangen', e: { fam: -2, jun: -2, unt: 1 }, n: 'Stadtfest kostet erstmals Eintritt' },
    { l: 'Absagen', e: { fam: -5, jun: -6, sen: -3 }, n: 'Kein Stadtfest in diesem Jahr' }] },
  spende: { t: 'Eine großzügige Einladung', von: 'Büro des Bürgermeisters', wenn: S => S.einw > 800, x: 'Ein Bauunternehmer lädt zum Wochenende auf seine Yacht ein. Nächsten Monat vergibt die Stadt einen großen Auftrag, auf den er sich bewirbt.', aus: 0, o: [
    { l: 'Absagen und melden', e: { sen: 3, fam: 2, unt: -1 }, n: 'Bürgermeister lehnt Einladung von Bauunternehmer ab' },
    { l: 'Hinfahren, ist ja privat', e: { unt: 4, geld: 260, dann: ['skandal', 9, .6] }, n: 'Großauftrag geht an örtliches Bauunternehmen' }] },
  skandal: { folge: 1, t: 'Die Presse hat Fotos', von: 'Pressestelle', x: 'Der Lokalzeitung liegen Bilder von der Yacht vor. Morgen erscheint der Artikel, bis heute Abend will die Redaktion eine Stellungnahme.', aus: 1, o: [
    { l: 'Alles offenlegen, entschuldigen', e: { geld: -150, fam: -5, sen: -6, jun: -5, unt: -2 }, n: 'Yacht-Affäre: Bürgermeister entschuldigt sich' },
    { l: 'Kein Kommentar', e: { fam: -9, sen: -11, jun: -10, unt: -4, mod: [['laune', -3, 12]] }, n: 'Yacht-Affäre: Rathaus schweigt' }] },
  baugebiet: { t: 'Naturschutz gegen Neubau', von: 'Umweltamt', wenn: (S, A) => A.nR > .3 && S.einw > 500, x: 'Auf einer Wiese am Stadtrand brüten seltene Vögel. Dort wollte ein Bauträger 60 Wohnungen errichten.', o: [
    { l: 'Wiese schützen', e: { jun: 5, sen: 4, unt: -4, mod: [['nR', -.08, 18]] }, n: 'Wiese bleibt: Vögel vor Wohnungen' },
    { l: 'Bauen mit Ausgleichsfläche', e: { geld: -140, fam: 3, unt: 1, mod: [['nR', .08, 18]] }, n: 'Neubau genehmigt, Ersatzwiese entsteht' },
    { l: 'Bauen lassen', e: { geld: 220, fam: 2, unt: 4, jun: -7, sen: -3 }, n: 'Bagger rollen über Vogelwiese' }] },
  miete: { t: 'Mieten steigen stark', von: 'Mieterverein', wenn: (S, A) => S.einw > 2500 && A.nR > .25, x: 'Junge Leute und Rentner finden kaum noch Bezahlbares. Der Mieterverein fordert, dass die Stadt selbst baut.', o: [
    { l: 'Sozialwohnungen fördern', e: { geld: -520, jun: 8, sen: 5, fam: 3, unt: -2 }, n: 'Stadt fördert bezahlbare Wohnungen' },
    { l: 'Quote für Neubauten', e: { jun: 4, sen: 2, unt: -5, mod: [['nR', -.1, 24]] }, n: 'Investoren müssen günstige Wohnungen einplanen' },
    { l: 'Der Markt regelt das', e: { unt: 4, jun: -8, sen: -5 }, n: 'Keine Hilfe gegen steigende Mieten' }] },
  tarif: { t: 'Warnstreik der Stadtwerke', von: 'Personalrat', wenn: S => S.einw > 1200, x: 'Müllabfuhr und Bauhof stehen still. Die Beschäftigten fordern mehr Lohn, die Säcke stapeln sich an der Straße.', o: [
    { l: 'Forderung erfüllen', e: { fam: 3, jun: 3, sen: 2, mod: [['unterhalt', .07, 60]] }, n: 'Tarifstreit beendet: Stadt zahlt mehr' },
    { l: 'Einmalzahlung anbieten', e: { geld: -240, fam: 1 }, n: 'Einmalzahlung beendet Warnstreik' },
    { l: 'Aussitzen', e: { fam: -7, sen: -7, unt: -4, jun: -4 }, n: 'Müll türmt sich in den Straßen' }] },
  blitzer: { t: 'Blitzer vor der Schule', von: 'Polizei', wenn: S => S.bauten.some(b => b.t === 'grund'), x: 'Jeder vierte Wagen fährt vor der Grundschule zu schnell. Die Polizei empfiehlt feste Blitzer.', o: [
    { l: 'Blitzer aufstellen', e: { geld: -60, fam: 6, sen: 2, unt: -3, mod: [['geld', 7, 48]] }, n: 'Feste Blitzer vor der Grundschule' },
    { l: 'Schülerlotsen einsetzen', e: { geld: -10, fam: 3, sen: 2 }, n: 'Eltern werden Schülerlotsen' },
    { l: 'Kein Handlungsbedarf', e: { fam: -7, unt: 1 }, n: 'Eltern wütend: Kein Tempolimit vor Schule' }] },
  einbruch: { t: 'Einbrüche häufen sich', von: 'Polizei', wenn: (S, A) => S.einw > 1500 && A.mit.polizei < .6, x: 'Elf Einbrüche in vier Wochen. Die Wache bittet um Unterstützung für eine Schwerpunktaktion.', o: [
    { l: 'Aktion finanzieren', e: { geld: -160, sen: 7, fam: 4 }, n: 'Schwerpunktaktion: Polizei fasst Einbrecherbande' },
    { l: 'Beratung für Hausbesitzer', e: { geld: -30, sen: 2 }, n: 'Stadt berät zu sicheren Türen und Fenstern' },
    { l: 'Das ist Sache des Landes', e: { sen: -7, fam: -4 }, n: 'Einbrüche: Rathaus sieht sich nicht zuständig' }] },
  hitze: { t: 'Hitzewelle', von: 'Gesundheitsamt', wenn: S => S.monat % 12 > 4 && S.monat % 12 < 8 && S.einw > 300, x: 'Seit zehn Tagen über 35 Grad. Vor allem Ältere leiden, auf den Plätzen fehlt Schatten.', o: [
    { l: 'Trinkbrunnen und Bäume', e: { geld: -210, sen: 6, fam: 4, jun: 3 }, n: 'Neue Bäume und Brunnen gegen die Hitze' },
    { l: 'Kühle Räume öffnen', e: { geld: -40, sen: 4 }, n: 'Rathaus und Kirchen öffnen als kühle Räume' },
    { l: 'Es ist eben Sommer', e: { sen: -8, fam: -3 }, n: 'Hitze: Kritik an untätigem Rathaus' }] },
  foerder: { t: 'Fördergeld mit Haken', von: 'Kämmerei', wenn: S => S.einw > 600, x: 'Das Land gibt Geld für ein Bürgerhaus. Die Stadt müsste einen Eigenanteil zahlen und den Betrieb danach allein tragen.', o: [
    { l: 'Antrag stellen', e: { geld: -220, fam: 4, sen: 6, jun: 3, mod: [['geld', -6, 60]] }, n: 'Bürgerhaus kommt mit Hilfe des Landes' },
    { l: 'Verzichten', e: { sen: -2, unt: 2 }, n: 'Stadt lässt Fördergeld liegen' }] },
  digital: { t: 'Glasfaser für alle', von: 'Stadtwerke', wenn: S => S.einw > 900, pause: 999, x: 'Ein Anbieter baut nur, wo es sich lohnt. Die Stadtwerke könnten den Rest übernehmen, das kostet aber.', o: [
    { l: 'Stadtwerke bauen aus', e: { geld: -600, jun: 7, unt: 8, fam: 3, mod: [['nG', .2, 72]] }, n: 'Schnelles Netz für die ganze Stadt' },
    { l: 'Dem Anbieter überlassen', e: { jun: -2, unt: 1 }, n: 'Glasfaser nur in Teilen der Stadt' }] },
  verein: { t: 'Aufstieg des Fußballvereins', von: 'Sportamt', wenn: S => S.einw > 1500 && S.bauten.some(b => b.t === 'sport'), x: 'Die erste Mannschaft steigt auf. Der Verband verlangt Flutlicht und eine Tribüne, sonst gibt es keine Lizenz.', o: [
    { l: 'Platz ausbauen', e: { geld: -340, jun: 7, fam: 5, sen: 2 }, n: 'Flutlicht und Tribüne für den Aufsteiger' },
    { l: 'Bürgschaft geben', e: { jun: 4, fam: 2, dann: ['pleite', 20, .4] }, n: 'Stadt bürgt für den Fußballverein' },
    { l: 'Der Verein muss selbst zahlen', e: { jun: -6, fam: -3 }, n: 'Verein verliert Aufstieg am grünen Tisch' }] },
  pleite: { folge: 1, t: 'Fußballverein ist pleite', von: 'Kämmerei', x: 'Der Verein kann seinen Kredit nicht bedienen, die Stadt hat gebürgt. Die Bank wartet auf das Geld.', o: [
    { l: 'Bürgschaft zahlen', e: { geld: -450, jun: 2, sen: -4, unt: -3 }, n: 'Stadt zahlt Schulden des Fußballvereins' },
    { l: 'In Raten, Verein steigt ab', e: { geld: -150, jun: -6, fam: -4, mod: [['geld', -12, 24]] }, n: 'Fußballverein muss in die Kreisliga' }] },
  datencenter: { t: 'Rechenzentrum fragt an', von: 'Wirtschaftsförderung', wenn: S => S.einw > 4000, x: 'Hohe Gewerbesteuer, wenige Arbeitsplätze, enormer Stromverbrauch. Die Abwärme könnte Wohnungen heizen.', o: [
    { l: 'Nur mit Nutzung der Abwärme', e: { geld: -200, unt: 3, jun: 4, mod: [['geld', 26, 96], ['strom', .16, 96]] }, n: 'Rechenzentrum heizt künftig Wohnungen' },
    { l: 'Ohne Auflagen genehmigen', e: { geld: 500, unt: 5, jun: -4, mod: [['geld', 34, 96], ['strom', .26, 96]] }, n: 'Rechenzentrum kommt, Netzbetreiber warnt' },
    { l: 'Ablehnen', e: { unt: -5, jun: 1 }, n: 'Kein Rechenzentrum in der Stadt' }] },
  einkauf: { t: 'Einkaufszentrum geplant', von: 'Investorengruppe', wenn: S => S.einw > 3500, pause: 999, x: 'Rund 400 Arbeitsplätze und ein Parkhaus. In anderen Städten standen danach die Läden im Zentrum leer.', o: [
    { l: 'Bauen lassen', e: { geld: 700, jun: 5, fam: 4, unt: -5, mod: [['nG', -.12, 60], ['auto', .1, 60], ['geld', 14, 60]] }, n: 'Einkaufszentrum genehmigt' },
    { l: 'Nur mitten im Zentrum', e: { geld: 200, jun: 3, sen: 4, unt: 3, mod: [['auto', .05, 48], ['nG', .1, 48]] }, n: 'Investor baut in der Innenstadt' },
    { l: 'Ablehnen', e: { unt: 2, jun: -4 }, n: 'Absage an Einkaufszentrum' }] },
};

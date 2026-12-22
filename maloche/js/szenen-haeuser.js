// Häuser zum Vermieten und dat Viertel. {immo} = Adresse, {mieter} = Mieter vom zuletzt gekauften Haus
const HS = (id, b, t, o) => S(id, { a: [18, 99], o: 'strasse', w: [], g: 4, r: 30, nochmal: 1, ...b, c: s => (s.S.immo || []).length > 0 && (!b.c || b.c(s)) }, t, o);
S('ersteshaus', { a: [24, 60], o: 'strasse', w: ['nachbar'], g: 2.5, c: s => !(s.S.immo || []).length && s.geld > 260 * s.fak }, '{nachbar} will sein altes Haus loswerden. „Dach undicht, Keller nass, Mieter bekloppt“, sagt er. „Aber et steht seit hundert Jahren, und et hat noch nie wat gesagt.“', [
  ['Handschlag, gekauft', 'Ihr spuckt beide in die Hand. Er kriegt dat Geld, du kriegst neununddreißig Schlüssel. Keiner passt. Unter „Viertel“ kannst du dich drum kümmern.', 'mk-210 immo+ gl+13 b.nachbar+8'],
  ['Lieber dat Geld behalten', 'Et liegt da, dat Geld. Et sagt auch nie wat.', 'gl+1'],
  ['Verhandeln', 'charme', 'Du kriegst et für die Hälfte und nen Dackel. Der Dackel is ein bisschen undicht.', 'mk-110 immo+ gl+15 ch+3', 'Er verkauft an wen anders. Der baut ne Rutsche ins Treppenhaus. Dat ärgert dich am meisten.', 'gl-5']]);
HS('bergschaden', { g: 5 }, 'Rumms. {immo} hat sich gesetzt. Zehn Zentimeter nach links. Unten drunter is alles hohl, dat ganze Ruhrgebiet is ein Käse. Seit heute rollen in dem Haus alle Murmeln in dieselbe Ecke.', [
  ['Abstützen und reparieren', 'Drei Balken, neun Männer, ein Schnaps. Et steht wieder grade. Fast. Die Murmeln suchen noch.', 'mk-45 im+22 ru+4'],
  ['„Is getz Kunst.“', 'charme', 'Leute kommen von weit her und stellen sich schief davor. Du nimmst Eintritt.', 'mk+30 ch+4 gl+8 im-6', 'Die Mieter legen Bretter unter die Betten und dir ne Rechnung hin.', 'mk-18 im-16 ru-5'],
  ['Der Zeche schreiben', .45, 'Sie zahlen! Nach nur vier Jahren und einundsechzig Briefen.', 'mk+55 im+15 kl+3', 'Sie schreiben zurück, dat Haus wär schon immer schief gewesen. Und du auch.', 'gl-5 im-10']]);
HS('mieterfest', {}, 'In {immo} is Hoffest. {mieter} hat eingeladen, und alle ham gekocht. Et gibt siebzehn Sorten Kartoffelsalat. Man reicht dir einen Teller und guckt. Alle warten, welchen du nimmst.', [
  ['Von jedem einen Löffel', 'Ne Stunde später liegst du auf der Bank und bist der beliebteste Vermieter vonner Stadt.', 'ru+8 gl+12 ge-1'],
  ['Selber einen mitbringen', 'Achtzehn. Deiner is als Erstes leer. Du erzählst dat noch Weihnachten.', 'gl+13 ru+5 ch+2'],
  ['Kontrollieren, wer nen Grill aufem Balkon hat', 'Alle. Alle ham nen Grill aufem Balkon. Et wird sehr still.', 'ru-9 gl-4']]);
HS('mietpreller', {}, 'Ein Mieter in {immo} zahlt seit fünf Monaten nich. Als du klingelst, macht er im Bademantel auf und sagt: „Endlich! Ich wart schon den ganzen Tag. Können Sie ma eben mit anfassen?“ Er baut ein Boot. Im Wohnzimmer.', [
  ['Mit anfassen', 'Zwei Jahre später passt et nich durch die Tür. Ihr nehmt die Wand raus. Dat Boot heißt wie du. Die Miete zahlt er in Aal.', 'im-9 gl+15 ru+3'],
  ['Rauswerfen', 'Er geht, mit dem halben Boot unterm Arm. Dat Zimmer riecht noch Jahre nach Teer und Träumen.', 'mk+9 ru-6 gl-4'],
  ['Die Miete stunden, bis et schwimmt', 'charme', 'Et schwimmt! Er macht Hafenrundfahrten und zahlt alles auf einmal, in Münzen.', 'mk+38 gl+9 ru+5', 'Et schwimmt nich.', 'mk-8 gl+4']]);
HS('spuk', { r: 60 }, 'In {immo} spukt et. Jede Nacht um drei klopft et im Keller. Dreimal, dann Pause, dann dreimal. Die Mieter sind blass. {mieter} klopft inzwischen zurück.', [
  ['Nachts runtergehen', 'mut', 'Hinter der Wand: ein alter Stollen, und drin ein Klopfzeichen-Apparat aus der Zechenzeit, der immer noch läuft. Du sagst ihm „Schicht aus“. Er hört auf.', 'mu+7 gl+9 kl+3', 'Et klopft. Direkt neben deinem Ohr. Du bist in zwei Sekunden im vierten Stock. Dat Haus hat nur drei.', 'gl+5 mu-1'],
  ['Mit „Echtem Geisterkeller“ werben', 'Die Zimmer sind auf Jahre ausgebucht. Der Geist kriegt an Heiligabend nen Teller hingestellt. Er is jedes Mal leer.', 'mk+40 gl+8'],
  ['Den Pastor holen', 'Er geht runter, bleibt zwei Stunden und kommt lachend wieder hoch. „Netter Kerl“, sagt er.', 'gl+7 ru+2']]);
HS('raeumung', { j: [1934, 1939], e: 1, g: 9 }, 'Ein Mann mit Abzeichen steht vor {immo} und liest von ner Liste vor. Im zweiten Stock wohnt Familie Katz, seit neunzehn Jahren. „So wat vermietet man nich mehr“, sagt er. „Sie unterschreiben hier.“ Oben steht dat Fenster offen.', [
  ['Nich unterschreiben', 'Er schreibt deinen Namen auf ne andere Liste. Familie Katz bleibt noch elf Monate. Et waren elf Monate, in denen sie Papiere besorgt ham. Et hat gereicht.', 'mu+10 ru-6 mk-25 gl+4 F.katz'],
  ['Unterschreiben, aber sie hinten raus in den Keller lassen', 'Offiziell steht der zweite Stock leer. Du kaufst Brot für vier Leute mehr und sagst, du hättst grad so nen Hunger.', 'mu+11 gl-3 mk-12 F.katz'],
  ['Unterschreiben', 'Frau Katz gibt dir den Schlüssel. Sie hat vorher noch die Treppe geputzt.', 'gl-22 ru+2']]);
HS('ausgebombt', { j: [1943, 1948], e: 1, g: 9 }, 'Vierzehn Leute stehen vor deiner Tür. Zwei Koffer, ein Kanarienvogel. Ihr Haus is weg. „Man hat gesagt, Sie ham vielleicht wat frei“, sagt einer. Du hast nix frei. Du hast nen Flur.', [
  ['Alle in den Flur. Und in den Keller. Und in dein Bett', 'Et wird eng und laut und warm. Der Kanarienvogel singt bei Alarm. Danach redet hier nie wieder einer schlecht über dich.', 'ru+16 gl+8 ge-3'],
  ['Die Hälfte nehmen', 'Du musst aussuchen. Dat vergisst du nich, und die andern sieben auch nich.', 'ru+3 gl-11'],
  ['Selber mit anpacken und ne Ruine dicht machen', 'kraft', 'Türen als Dach, Säcke als Fenster. Zu Weihnachten hängt ein Kranz an ner Wand, die keine mehr is.', 'kr+5 ru+13 gl+9 im+10', 'Dat Dach hält bis zum ersten Regen. Danach haltet ihr dat Dach.', 'kr+3 ru+8 ge-3']]);
HS('hausbesetzer', { j: [1978, 1994] }, 'Vor {immo} hängt ein Laken aus dem Fenster: „DIESES HAUS IS BESETZT“. Drin sitzen neun junge Leute, zwei Gitarren und ein Hund mit Halstuch. Sie ham dat Dach repariert. Dat wolltest du seit sechs Jahren.', [
  ['Nen Mietvertrag machen, für ne Mark', 'Der Hund unterschreibt auch. Sie bauen dir ne Bühne in den Keller und nen Kindergarten ins Erdgeschoss.', 'im+30 ru+10 gl+9'],
  ['Räumen lassen', 'Et geht schnell. Am nächsten Tag regnet et wieder rein. Auf der Wand steht dein Name, falsch geschrieben.', 'ru-12 im-12 gl-6'],
  ['Mitmachen', 'Du besetzt dein eigenes Haus. Die Polizei is sehr verwirrt.', 'gl+16 ru+6 mu+4 im+14']]);
HS('loft', { j: [1990, 2045] }, 'Ein Mann mit Schal steht vor {immo}. „Wahnsinn“, flüstert er. „So ROH.“ Er zeigt auf die Stelle, wo der Putz abfällt. „Wat wollen Sie dafür? Fürs Ganze? Mit dem Schimmel?“', [
  ['Als Loft vermieten, an den Schal', 'Er zahlt dat Dreifache und fragt, ob du den Rost ma nachrosten kannst.', 'mk+70 ru-7 im+5'],
  ['„Hier wohnt Frau Kaczmarek.“', 'Seit 51 Jahren. Sie macht ihm nen Kaffee. Er lässt den Schal bei ihr. Sie macht Topflappen draus.', 'ru+10 gl+10'],
  ['Ihm den Schimmel einzeln verkaufen', 'charme', 'In nem Rahmen. Titel: „Feuchte Zeit III“.', 'mk+55 gl+13 ch+3', 'Er hat dann doch gemerkt, dat et ein Käse war.', 'gl+7']]);
HS('mietnot', { j: [2014, 2060] }, 'Sechzig Leute stehen Schlange für eine Wohnung in {immo}. Einer hat ne Mappe mit Foto vom Hund dabei, einer nen Kuchen, eine singt. Du kannst genau einem die Hand geben.', [
  ['Der Familie, die ganz hinten steht', 'Sie sind so überrascht, dat sie erst ma stehen bleiben. Der Kleine fragt, ob dat Zimmer wirklich ne Tür hat.', 'ru+11 gl+13'],
  ['Dem mit dem meisten Geld', 'Er zahlt pünktlich. Er is nie da. Dat Fenster bleibt immer dunkel.', 'mk+42 ru-9 gl-3'],
  ['Dem mit dem Kuchen', 'Et war ein sehr guter Kuchen. Et war der letzte. Er konnte nur den einen.', 'gl+9 ru+1']]);
HS('mieterstreit', {}, 'In {immo} is Krieg. Erdgeschoss gegen ersten Stock. Et ging los mit nem Kinderwagen im Flur. Inzwischen gibt et Fahnen. {mieter} hat sich für neutral erklärt und verkauft beiden Seiten Tomaten.', [
  ['Friedensgipfel in der Waschküche', 'charme', 'Nach fünf Stunden wird unterschrieben. Der Kinderwagen steht getz auf der Grenze. Er hat ne eigene Flagge.', 'ru+8 ch+4 gl+7', 'Et wird mit Waschlappen geworfen. Nassen.', 'gl+4 im-6'],
  ['Den Kinderwagen wegnehmen', 'Getz sind sie sich einig. Gegen dich.', 'ru-7 gl+2'],
  ['Tomaten kaufen', 'Du setzt dich ins Treppenhaus und guckst zu. Manchmal muss man den Menschen einfach zugucken.', 'gl+9 mk-2']]);

// Wat im Viertel bleibt: F.v_… taucht auf dem Bild von deiner Straße auf, für alle Zeiten
const VT = (id, b, t, o) => S(id, { a: [16, 95], o: 'strasse', w: [], g: 5, ...b }, t, o);
VT('v_siedlung', { j: [1968, 1984], w: ['nachbar'], p: 1 }, 'Die Bagger stehen am Ende der Straße. Die ganze Siedlung soll weg, für ein Hochhaus mit Tiefgarage. „Fortschritt“, sagt der Mann mit dem Plan. {nachbar} hat sich nen Küchenstuhl auf die Kreuzung gestellt und sitzt da einfach.', [
  ['Dich danebensetzen', 'Am Abend stehen da vierhundert Stühle. Omma bringt Kuchen für den Baggerfahrer. Er steigt ab und setzt sich auch. Die Häuser stehen heute noch.', 'mu+6 ru+13 gl+15 F.v_siedlung b.nachbar+16'],
  ['Unterschriften sammeln', 'charme', 'Elftausend. Einer hat mit „Der Dackel von Nr. 9“ unterschrieben. Et reicht trotzdem.', 'ch+4 ru+10 gl+11 F.v_siedlung', 'Dreihundert zu wenig. Et wird ein Hochhaus. Von oben sieht man, wo eure Küche war.', 'gl-12 ru+4'],
  ['Die Abfindung nehmen', 'Et is viel Geld. Der Bagger fängt bei der Bank an, auf der ihr abends gesessen habt.', 'mk+90 gl-13 ru-6']]);
VT('v_kino', { j: [1965, 1998] }, 'Dat alte Kino macht zu. Ein Parkhaus soll hin. In der letzten Vorstellung sitzen neun Leute. Einer davon is der Vorführer. Der Film reißt, genau beim Kuss.', [
  ['Et zusammen mit den Nachbarn kaufen', 'Jeder kauft einen Sitz. Deiner is Reihe sieben, mit Feder. Der Film wird geklebt. Sie küssen sich dann doch noch.', 'mk-45 ru+10 gl+15 F.v_kino', s => s.geld > 45 * s.fak],
  ['Den Vorführer überreden, einfach weiterzumachen', 'mut', 'Er schließt von innen ab. Getz gibt et Kino, jeden Abend, offiziell gar nich. Nach nem Jahr gibt die Stadt auf.', 'mu+4 gl+13 ru+7 F.v_kino', 'Er weint, gibt dir die letzte Rolle und dreht dat Licht aus.', 'gl-7'],
  ['Einen Sitz mitnehmen', 'Er steht getz bei dir im Flur. Er klappt immer hoch, wenn einer lügt.', 'gl+5']]);
VT('v_baum', { j: [1900, 1995] }, 'An der Ecke soll die alte Kastanie weg. Sie steht im Weg, heißt et. Sie steht da seit zweihundert Jahren. Die Straße steht erst seit fünfzig im Weg.', [
  ['Raufklettern und oben bleiben', 'kraft', 'Vier Tage. Man schickt dir Stullen im Eimer hoch. Am Ende macht die Straße nen Bogen. Dat is getz dat Schönste an der Straße.', 'kr+3 mu+5 ru+10 gl+13 F.v_baum', 'Du hängst am untersten Ast. Dat reicht ihnen: „Wir ham Mitleid“, sagt der Mann vonner Stadt.', 'gl+9 ru+4 F.v_baum'],
  ['Ein Schild dranhängen: „Hier küsste Goethe“', 'klug', 'Hat er nich. Aber getz kommen Busse.', 'kl+3 gl+12 ru+3 F.v_baum', '„Goethe war nie in Bochum“, sagt der Beamte. Man hört die Säge.', 'gl-6'],
  ['Ne Kastanie aufheben', 'Du steckst sie in nen Topf. In zweihundert Jahren reden wir nochma.', 'gl+4 F.kastanie']]);
VT('v_bad', { j: [1975, 2035] }, 'Dat Freibad soll zu. Zu teuer, zu alt, zu nass. Am letzten Tag stehen alle am Beckenrand, vom Baby bis zum Bademeister. Keiner will als Erstes rausgehen.', [
  ['Drinbleiben', 'Alle bleiben drin. Bis Mittwoch. Ganz Deutschland guckt zu, wie ihr schrumpelt. Dat Bad gehört getz euch.', 'gl+17 ru+11 mu+3 F.v_bad ge-1'],
  ['Nen Verein gründen', 'Neunzehn Vorsitzende, ein Mitglied. Nach nem Jahr läuft et. Du machst dienstags die Pommes.', 'ru+9 gl+10 ch+2 F.v_bad'],
  ['Ein letztes Mal vom Zehner', 'mut', 'Du fliegst über die ganze Stadt. Dann Platsch. Dann isset vorbei.', 'gl+9 mu+4', 'Du gehst die Treppe wieder runter, langsam, und zählst die Stufen. Neunundsechzig.', 'gl+3']]);
VT('v_denkmal', { j: [1955, 2060], a: [30, 95], c: s => s.ruf > 55 }, 'Die Stadt will dir ein Denkmal hinstellen. Wirklich. Dir. Der Bildhauer fragt: „Wie möchten Sie gucken?“', [
  ['„Freundlich.“', 'Et guckt, als hätt et Zahnschmerzen. Alle Kinder reiben ihm die Nase, dat bringt Glück. Sie glänzt.', 'gl+15 ru+8 F.v_denkmal'],
  ['„Nehmt lieber den Dackel.“', 'Der Dackel steht getz auf dem Marktplatz, in Bronze. Auf dem Schild steht dein Name. Beide seid ihr zufrieden.', 'gl+18 ru+10 F.v_dackel'],
  ['„Macht lieber ne Bank hin.“', 'Et is die meistbesessene Bank vonner Stadt. Auf der Lehne steht: „Setz dich.“', 'gl+16 ru+13 F.v_bank']]);
VT('v_schrebergarten', { j: [1910, 1965], a: [20, 80] }, 'Hinter der Zeche liegt ein Streifen Dreck, den keiner will. Zwischen Gleisen und Halde. „Da wächst nix“, sagen alle. Du hast ne Tüte Bohnen inner Tasche.', [
  ['Bohnen rein', 'Et wächst. Erst Bohnen, dann Kürbisse, dann neun Nachbarn, dann ein Zaun, dann ein Verein. Der Streit um den Zaun hält bis heute.', 'gl+14 ge+5 ru+7 F.v_garten'],
  ['Die Bohnen essen', 'Lecker. Aber irgendwie schade.', 'gl+2 ge+1'],
  ['Alle zusammentrommeln und ein richtiges Fest draus machen', 'charme', 'Et wird umgegraben, gesungen und getrunken. Am nächsten Tag weiß keiner, wo wat gepflanzt is. Et wächst trotzdem.', 'ch+4 ru+10 gl+15 F.v_garten', 'Et regnet. Ihr steht zu dritt im Matsch und lacht.', 'gl+8 F.v_garten']]);

// Szenen: einzelne Berufe und mehr Alltag
const B = (job, id, b, t, o) => S(id, { a: [16, 66], o: 'arbeit', w: ['chef'], g: 3, ...b, c: s => s.job === job && (!b.c || b.c(s)) }, t, o);
B('zeche', 'hektor', { a: [14, 24], j: [1890, 1935], w: [] }, 'Hektor, dat Grubenpferd, bleibt stehen. Mitten im Stollen. Er war seit sechs Jahren nich mehr oben. Er geht keinen Schritt weiter, egal wie du ziehst.', [
  ['Auf ihn hören', 'Drei Minuten später kracht zwanzig Meter weiter vorn die Decke runter. Hektor frisst seelenruhig deine Mütze.', 'gl+10 kl+3 ru+5 f.hektor'],
  ['Ihm wat ins Ohr flüstern', 'Du erzählst ihm von der Wiese hinterm Haus. Er schnaubt. Ihr wartet zusammen. Und dann kracht et, da, wo ihr gewesen wärt.', 'gl+10 ch+4 f.hektor'],
  ['Weiterziehen', 'kraft', 'Du ziehst, er bockt, ihr fallt beide hin. Dahinter kracht der Berg. Danke, Hektor.', 'gl+6 kr+2 f.hektor', 'Er tritt. Du liegst. Der Berg kracht, wo du grad noch hinwolltest. Aua und danke.', 'ge-6 f.hektor']]);
B('zeche', 'hektorraus', { a: [16, 40], j: [1892, 1945], w: ['chef'], p: 1, c: s => s.hat('hektor') }, 'Hektor is alt. „Kommt zum Abdecker“, sagt der Chef. Er kaut dabei auf ner Stulle. Hektor guckt dich an, mit Augen, die nix sehen.', [
  ['Ihn freikaufen', 'Er steht auf der Wiese hinterm Haus. Er riecht Gras. Er wälzt sich, der alte Gaul, wie ein Fohlen. Die ganze Kolonie guckt zu und keiner sagt wat.', 'mk-25 gl+22 ru+10 F.hektor'],
  ['Ihn nachts „entlaufen“ lassen', 'mut', '„Wat für ein Pferd?“, fragst du am Morgen. Aus deinem Ziegenstall kommt ein sehr tiefes Meckern.', 'mu+6 gl+20 F.hektor', 'Der Wächter erwischt euch. Er macht dat Tor auf und guckt weg. Er war auch ma Pferdejunge.', 'gl+20 ru+4 F.hektor'],
  ['Nix sagen', 'Du bringst ihm noch nen Apfel. Er teilt ihn mit dir. Fast.', 'gl-14']]);
B('zeche', 'schlagwetter', { w: ['chef'], e: 1, r: 18, c: s => s.jahr < 1990 }, 'Die Flamme inne Lampe wird blau und lang. Grubengas. Der Chef sagt: „Dat Soll is noch nich voll.“ Hinter dir stehen acht Mann.', [
  ['„Alle raus. Sofort.“', 'Der Chef tobt bis zum Schacht. Zwei Stunden später knallt et, weit hinten, wo keiner mehr is. Keiner spricht dich drauf an. Alle geben dir die Hand.', 'ru+16 mu+6 lei+8 gl+4'],
  ['Weitermachen', .6, 'Et geht gut. Diesmal. Dein Hemd is trotzdem durchgeschwitzt.', 'lei+10 gl-6 lunge+1', 'Ein Knall, dann Hitze, dann Dunkel. Du kommst raus. Nich alle kommen raus.', 'ge-28 gl-28 ru-8 lunge+4']]);
B('stahl', 'abstich', {}, 'Abstich am Hochofen! Der Stahl läuft wie flüssige Sonne. Der Neue steht im Weg und träumt.', [
  ['Ihn wegreißen', 'kraft', 'Er hat danach keine Augenbrauen mehr, aber beide Beine. Er nennt seinen ersten Sohn nach dir.', 'ru+14 mu+5 lei+12', 'Ihr landet beide im Sandhaufen. Dein Arm hat nen Brandfleck, der aussieht wie Sauerland.', 'ge-9 ru+12 lei+8'],
  ['Brüllen, so laut du kannst', 'Er springt. Dein Schrei wird noch in Wattenscheid diskutiert.', 'lei+8 ch+2'],
  ['Den ganzen Ablauf neu ordnen', 'klug', 'Gelbe Linie auf den Boden, fertig. Drei Jahre kein Unfall. Die Linie heißt getz wie du.', 'lei+22 ru+8 kl+3', 'Alle laufen im Kreis. Aber in nem sehr ordentlichen.', 'lei-4 kl+2']]);
B('stahl', 'glocke', {}, 'Bochum gießt Glocken aus Stahl, die hört man bis nach Übersee. Heute is deine Schicht dran. Der Meister fragt: „Soll wat drauf?“', [
  ['Ommas Spruch', '„Nich lang schnacken, zupacken.“ Hängt getz in nem Kirchturm in Brasilien. Keiner da versteht et.', 'gl+12 ru+4 lei+6'],
  ['Alle Namen von eurer Schicht, ganz klein innen', 'Kein Mensch wird sie je lesen. Aber sie klingen mit, jede Stunde.', 'gl+14 b.freund+6'],
  ['„Nix. Hauptsache, sie klingt.“', 'Sie klingt. Der Meister nimmt die Mütze ab.', 'lei+12']]);
B('laden', 'anschreiben', { r: 14 }, 'Frau Kaczmarek kauft Brot, Milch und Kartoffeln. Dann guckt sie in ihr Portemonnaie. Dann guckt sie auf den Boden. Hinter ihr stehen fünf Leute.', [
  ['„Dat ham Sie doch letzte Woche schon bezahlt.“', 'Sie weiß, dat dat nich stimmt. Du weißt et auch. Zu Weihnachten liegt ein selbstgestrickter Schal vor der Tür.', 'ru+12 gl+8 mk-3'],
  ['Anschreiben', 'Et steht im Buch. Sie zahlt jede Woche einen Groschen ab. Neunzehn Wochen lang.', 'ru+5 lei+4'],
  ['„Ohne Geld keine Ware.“', 'Regeln sind Regeln. Der Laden is danach sehr leise.', 'ru-12 lei+6 gl-5']]);
B('laden', 'waage', {}, 'Der Chef zeigt dir nen Trick: Daumen auf die Waage. „Merkt keiner, bringt am Tag zwei Mark.“', [
  ['Daumen weglassen', 'Er merkt et am Umsatz. Die Kunden merken et auch. Bald is die Schlange bei dir doppelt so lang.', 'ru+12 lei+4'],
  ['Mitmachen', 'charme', 'Zwei Mark am Tag. Dein Daumen wird der bestbezahlte Daumen Bochums.', 'mk+45 gl-5', 'Ausgerechnet beim Pastor. Ausgerechnet beim Braten.', 'ru-20 lei-12'],
  ['Den Daumen unter die Waage halten', 'Alle kriegen mehr als bezahlt. Der Chef sucht wochenlang den Fehler.', 'ru+14 lei-10 gl+6 ch+2']]);
B('amt', 'formular', { r: 16 }, 'Ein alter Mann braucht Formular 7b. Dafür braucht er Formular 7a. Dafür braucht er Formular 7b. Er is heute zum vierten Mal da.', [
  ['Formular 7c erfinden', 'klug', 'Du malst et selber. Mit Stempel. Et wird später offiziell eingeführt und gilt bis heute.', 'ru+10 lei+12 kl+3', 'Der Amtsleiter fragt, wat 7c is. Du sagst: „Streng geheim.“ Er glaubt dir drei Tage.', 'lei-10 ru+8 ch+2'],
  ['Ihm nen Kaffee machen und selber rumlaufen', 'Zwei Stunden, vier Etagen, ein Stempel. Er bringt dir danach jeden Herbst Pflaumen.', 'ru+10 gl+7'],
  ['„Da kann ich nix machen.“', 'Der Satz kommt ganz leicht raus. Dat macht dir ein bisschen Angst.', 'lei+6 gl-7']]);
B('amt', 'umschlag', { w: ['rivale'] }, '{rivale} braucht ne Baugenehmigung. Auf dem Antrag liegt „versehentlich“ ein dicker Umschlag.', [
  ['Umschlag zurückgeben, Antrag ablehnen', '„Sie haben da wat vergessen.“ Er wird rot bis innen Kragen.', 'mu+6 ru+8 b.rivale-15 gl+5'],
  ['Einstecken', .7, 'Der Umschlag is dick, der Schlaf wird dünn.', 'mk+120 gl-10 b.rivale+10', 'Die Revision findet ihn. In deiner Butterbrotdose.', 'jobweg ru-25 gl-15'],
  ['Den Umschlag dem Waisenhaus schicken, mit Dankeskarte von {rivale}', 'Er steht als Wohltäter inne Zeitung und kann nix sagen. Et is der schönste Tag deiner Laufbahn.', 'gl+16 ch+4 ru+5 b.rivale-5']]);
B('polizei', 'razzia', { w: ['freund'] }, 'Razzia in ner Hinterhofkneipe, verbotenes Glücksspiel. Du trittst die Tür ein. Am Tisch, mit vier Assen: {freund}.', [
  ['„Alle raus! Du da, mitkommen!“ und ihn laufen lassen', '{freund} rennt. Du brüllst sehr laut in die falsche Richtung.', 'b.freund+20 gl+4 lei-4'],
  ['Alle mitnehmen, auch {freund}', '„Schwarz oder mit Zucker?“, fragst du ihn auf der Wache. Er redet nen Monat nich mit dir.', 'lei+14 b.freund-20 mu+3'],
  ['Die Tür wieder zumachen', '„Hier is keiner“, meldest du. Drinnen niest jemand.', 'b.freund+12 lei-8 gl+5']]);
B('polizei', 'uniform33', { j: [1933, 1936], p: 1, e: 1, w: ['chef'] }, 'Neue Befehle. Du sollst nen Mann abholen, der bloß Flugblätter verteilt hat. Du kennst ihn. Er hat deinen Kindern oder denen vom Nachbarn dat Radfahren beigebracht.', [
  ['Ihn vorher warnen', 'mut', 'Als ihr kommt, is die Wohnung leer. Der Ofen is noch warm. Du schreibst ins Protokoll: „Unbekannt verzogen.“', 'mu+12 gl+6 F.standhaft', 'Er is weg. Aber einer hat dich gesehen. Du verlierst Uniform und Pension und kommst mit nem blauen Auge davon.', 'jobweg mu+12 ge-14 F.standhaft'],
  ['Befehl is Befehl', 'Er sagt nur deinen Vornamen. Sonst nix.', 'gl-28 ru-10 F.mitlaeufer'],
  ['Die Uniform ausziehen', 'Du faltest sie sauber und legst sie auf den Tisch. Draußen is et kalt, aber du atmest.', 'jobweg mu+14 gl+4 ru+6 F.standhaft']]);
B('polizei', 'katzebaum', { r: 20 }, 'Einsatz: Katze im Baum. Drei Kinder heulen, elf Erwachsene geben Tipps. Die Katze heißt Lucifer.', [
  ['Hochklettern', 'kraft', 'Lucifer springt dir auf den Kopf und bleibt da. So kommst du unten an. Applaus.', 'ru+10 gl+8 lei+4', 'Getz sitzen zwei im Baum. Die Feuerwehr holt erst die Katze.', 'ru+4 ch+3'],
  ['Ne Dose Sardinen aufmachen', 'Lucifer steht nach vier Sekunden unten. Plus sieben andere Katzen. Sie folgen dir bis zur Wache.', 'kl+3 ru+8 gl+6']]);
B('pflege', 'nachtwache', { r: 14, e: 1 }, 'Nachtwache. In Bett neun liegt ein alter Kumpel. Er weiß, dat et die letzte Nacht is. „Ham Se nen Schnaps?“, fragt er.', [
  ['Einen holen. Und zwei Gläser', 'Er erzählt dir von seiner ersten Einfahrt. Beim Morgengrauen is er still. Dat Glas is leer.', 'gl+4 ch+4 ru+5'],
  ['Seine Hand halten', 'Sie is wie Baumrinde. Er sagt: „Sie ham warme Hände.“ Dat behältst du.', 'gl+3 ch+5'],
  ['„Dat is gegen die Vorschrift.“', '„Dat Sterben auch“, sagt er und lacht. Du musst mitlachen. Dann holst du doch Tee.', 'lei+5 gl-3']]);
B('pflege', 'zwillinge', {}, 'Eine Geburt, mitten im Schneesturm, der Arzt steckt fest. „Et sind zwei!“, rufst du. „Zwei WAS?“, ruft der Vater vom Flur.', [
  ['Ruhig bleiben und machen', 'klug', 'Zwei gesunde Schreihälse. Der Vater liegt ohnmächtig im Flur. Du legst ihm ne Decke drüber.', 'lei+20 ru+12 gl+14', 'Du zitterst, aber deine Hände nich. Alles geht gut. Hinterher weinst du inne Wäschekammer.', 'lei+14 ru+10 gl+8'],
  ['Die Nachbarin dazuholen, elf Kinder, Erfahrung', '„Platz da, Kindchen.“ In zehn Minuten is alles erledigt. Du lernst mehr als in zwei Jahren Schule.', 'kl+6 lei+8 gl+8']]);
B('lehrer', 'untermtisch', { r: 16, w: [] }, 'Ein Kind schläft jeden Morgen auf der Bank ein. Et trägt vor der Schule Zeitungen aus, seit vier Uhr früh.', [
  ['Et schlafen lassen und nachmittags üben', 'Zwanzig Jahre später schickt dir ne Ärztin ne Postkarte. „Danke fürs Schlafenlassen.“', 'ru+10 gl+12 lei-3'],
  ['Mit den Eltern reden', 'charme', 'Et stellt sich raus: Sie wussten nich, dat dat Kind klug is. Keiner hatte et ihnen gesagt.', 'ru+9 gl+8', 'Der Vater macht die Tür zu. Am nächsten Tag steht da aber ein ausgeschlafenes Kind.', 'ru+5 gl+5'],
  ['Streng sein, für alle gilt dat Gleiche', 'Et kommt pünktlich, sitzt gerade und lernt nix.', 'lei+7 gl-5']]);
B('lehrer', 'inspektion', {}, 'Der Schulrat kommt zur Prüfung. Er fragt die Klasse: „Wer hat Amerika entdeckt?“ Ein Junge steht auf: „Ich war dat nich!“', [
  ['Loslachen', 'Der Schulrat lacht auch. Ihr geht danach ein Bier trinken. Er wollte nie Schulrat werden.', 'lei+14 gl+9'],
  ['„Er is sehr ehrlich, Herr Schulrat.“', 'charme', 'Bestnote. Für den Jungen gibt et ne Tüte Bonbons.', 'lei+18 ch+3', '„Humor steht nich im Lehrplan.“ Du schlägst nach. Stimmt leider.', 'lei-6 gl+2']]);
B('naeh', 'hochzeitskleid', {}, 'Die Tochter vom Direktor braucht bis morgen ein Hochzeitskleid. Du nähst die ganze Nacht. Um fünf Uhr früh schläft die Katze drauf ein. Schwarze Katze, weißer Stoff.', [
  ['Die Haare als „Pelzbesatz“ verkaufen', 'charme', '„Wie apart!“ Im nächsten Winter tragen et alle. Du hast ne Mode erfunden. Die Katze kriegt Fisch.', 'mk+70 ru+8 gl+12 lei+12', '„Is dat … Katze?“ Du zupfst drei Stunden, während sie schon läuten.', 'lei-4 gl-2 ch+2'],
  ['Alles einzeln absammeln', 'Zweitausend Haare. Dat Kleid is perfekt. Du schläfst inne Kirche ein und fällst vonner Bank.', 'lei+14 ge-3 mk+30']]);
B('haushalt', 'silber', { j: [1890, 1950] }, 'Beim Putzen findest du dat verschwundene Familiensilber. Et liegt im Schrank vom jungen Herrn, zusammen mit Wettscheinen. Beschuldigt wird aber grad die Köchin.', [
  ['Et vor allen auf den Tisch stellen', 'mut', 'Die Suppe wird kalt, der junge Herr wird weiß. Die Köchin küsst dich auf beide Backen.', 'mu+8 ru+12 lei+4', '„Dat wird sie selber dahin gelegt haben!“ Ihr fliegt beide raus. Und macht zusammen ne Suppenküche auf, die läuft.', 'jobweg ru+10 mk+20 mu+5'],
  ['Dem jungen Herrn ein Angebot machen', 'Er „findet“ dat Silber wieder. Du kriegst getz jeden Sonntag frei. Jeden.', 'kl+5 gl+9 lei+6'],
  ['Nix gesehen haben', 'Die Köchin muss gehen. Beim Abschied gibt sie dir ihr Rezeptbuch. Ausgerechnet dir.', 'gl-14 lei+5']]);
B('handwerk', 'schiefewand', {}, 'Der Kunde will ne Wand, genau da, wo keine hingehört. „Ich bezahl, also hab ich recht.“', [
  ['Bauen, wie er sagt, und nen Zettel einmauern', '„Ich hab et ihm gesagt. Gezeichnet, der Handwerker.“ Vierzig Jahre später findet ihn jemand und lacht Tränen.', 'gl+9 mk+30'],
  ['Et ihm ausreden', 'charme', 'Er behauptet überall, dat wär seine Idee gewesen. Hauptsache, dat Dach bleibt oben.', 'lei+16 ru+6', 'Er nimmt nen andern. Drei Wochen später ruft er an. Man hört im Hintergrund wat bröckeln.', 'lei+8 gl+4']]);
B('politik', 'rede', { r: 12, w: [] }, 'Vor dir stehen fünfhundert Leute. Dein Zettel mit der Rede is weg. Du hast nur nen Einkaufszettel: Mehl, Eier, Schuhcreme.', [
  ['Vom Einkaufszettel vorlesen', 'charme', '„Mehl! Wat kostet dat? Zu viel! Eier! Wer hat die? Die da oben!“ Sie tragen dich auf den Schultern raus.', 'ru+16 lei+18 gl+10', 'Bei „Schuhcreme“ verlierst du den Faden.', 'ru-3 ch+3'],
  ['Ehrlich sagen, wat du denkst', 'Keine schönen Worte. Aber danach is et so still, dat man die Tauben hört.', 'ru+12 lei+10 mu+3']]);
B('arzt', 'letztegroschen', { r: 14, w: [] }, 'Ne Frau legt dir für die Behandlung ihren Ehering auf den Tisch. „Mehr hab ich nich.“', [
  ['Ring zurück, Rechnung zerreißen', 'Am nächsten Morgen stehen acht Leute im Wartezimmer und keiner hat Geld. Du ziehst den Kittel an.', 'ru+18 gl+10 mk-15'],
  ['„Dann kochen Sie mir ma wat.“', 'Königsberger Klopse. Du behandelst seitdem die halbe Straße gegen Mittagessen.', 'ru+10 gl+8 ge-2']]);
B('opel', 'montagsauto', {}, 'Ein Kollege hat in den Kofferraum von nem Neuwagen seine Stulle eingeschweißt. Aus Versehen. Der Wagen steht schon aufem Zug.', [
  ['Hinterherfahren', 'Bis Kassel. Mit dem Fahrrad bis Witten, dann per Anhalter. Die Stulle war mit Mett. Ihr habt Leben gerettet.', 'b.freund+8 gl+9 ru+5'],
  ['Schweigen', 'Irgendwo inne Eifel fährt ein Kadett, der im Sommer keiner mehr will.', 'gl+5']]);
B('it', 'neustart', { r: 12, w: [] }, 'Dat ganze System steht. Vierhundert Leute gucken dich an. Du weißt nich, warum et nich geht. Du weißt aber auch nich, warum et vorher ging.', [
  ['Aus- und wieder einschalten', 'Et läuft. Jubel. Du nickst, als hättest du dat geplant.', 'lei+12 gl+6'],
  ['Wirklich verstehen, woran et lag', 'klug', 'Elf Stunden. Et war ein Komma. EIN KOMMA.', 'lei+20 kl+4', 'Elf Stunden. Et war der Stecker.', 'lei+4 gl-2']]);
// --- Mehr Alltag ---
S('hochzeitfreund', { a: [22, 36], o: 'kirche', w: ['freund'] }, '{freund} heiratet! Du bist Trauzeuge. Du hast die Ringe. Du HATTEST die Ringe.', [
  ['Zwei Gardinenringe nehmen', 'charme', 'Keiner merkt et. Bis zur Goldenen Hochzeit. Dann wird gelacht.', 'b.freund+15 gl+10 ch+3', 'Der von der Braut passt um den ganzen Arm. Alle lachen, sogar der Pastor.', 'b.freund+8 gl+7'],
  ['Alles absuchen', 'Sie waren in deiner Tasche. Der andern. Da, wo du dreimal geguckt hast.', 'b.freund+10 gl+6']]);
S('sauerland', { a: [20, 70], o: 'park', w: [], r: 25 }, 'Ausflug ins Sauerland! Frische Luft! Nach zehn Minuten kriegst du Kopfschmerzen. Dat is der Sauerstoff.', [
  ['Durchhalten und wandern', 'kraft', 'Oben am Gipfel siehst du, wie grün die Welt sein kann. Und hinten, ganz klein, eure Schornsteine. Heimweh.', 'ge+8 gl+10', 'Ihr verlauft euch und schlaft bei nem Bauern im Heu. Er redet drei Sätze. Im ganzen Leben.', 'gl+8 ge+3'],
  ['In der ersten Wirtschaft sitzen bleiben', 'Schönster Wandertag aller Zeiten.', 'gl+9 mk-4 ch+1']]);
S('schwester', { a: [20, 55], o: 'kueche', w: ['g1'], r: 18 }, '{g1} steht mit nem Koffer vor deiner Tür. „Nur für zwei, drei Tage.“ Der Koffer is sehr groß.', [
  ['„Komm rein.“', 'Et werden elf Monate. Die Suppe is dünner, die Abende sind länger. Du vermisst dat später.', 'b.g1+22 gl+5 mk-15'],
  ['Zwei Tage. Genau zwei', 'Am dritten steht der Koffer im Flur. {g1} nimmt ihn, ohne wat zu sagen.', 'b.g1-15 gl-5'],
  ['Beim Suchen helfen', 'Ihr findet ne Bude mit schiefem Boden. Wenn man wat verliert, liegt et immer am Fenster.', 'b.g1+14 mk-8 ch+1']]);
S('traum', { a: [30, 60], o: 'nacht', w: [], r: 60 }, 'Du liegst wach. Halb drei. Dat halbe Leben is rum oder et fängt erst an, je nachdem, wie man guckt. Wat hast du eigentlich immer gewollt?', [
  ['Den Leuten helfen', 'Am Morgen gehst du zur Versammlung und hebst die Hand. Dat war gar nich schwer.', 'ru+8 mu+3 f.politik'],
  ['Meinen Leuten soll et besser gehen als mir', 'Du legst dir ne Dose an. „Für die Kinder“ steht drauf. Oder für wen auch immer da noch kommt.', 'mk+15 gl+5 b.kinder+4'],
  ['Einmal dat Meer sehen', 'Drei Monate später stehst du an der Nordsee. Et is Ebbe. Du lachst, bis du weinst.', 'gl+16 mk-20'],
  ['Schlafen', 'Auch ein Ziel.', 'ge+4']]);
S('musik', { a: [16, 80], o: 'kneipe', w: [], r: 22 }, 'Im Eck steht ein altes Akkordeon. Der Wirt sagt: „Wer dat spielen kann, trinkt umsonst.“', [
  ['Einfach drauflos', 'charme', 'Du kannst zwei Lieder. Die aber richtig. Um Mitternacht kann der ganze Laden zwei Lieder.', 'ch+6 ru+7 gl+10', 'Der Hund vom Wirt jault mit. Er hat die bessere Stimme. Ihr werdet ein Duo.', 'gl+7 ch+2'],
  ['Lieber zuhören', 'Ein Alter setzt sich hin und spielt wat von früher. Zwei Leute wischen sich die Augen.', 'gl+7']]);
S('hund', { a: [8, 80], o: 'strasse', w: [], r: 30 }, 'Ein nasser, dreckiger Köter läuft dir nach. Er hat ein Ohr. Er guckt, als wärt ihr verabredet gewesen.', [
  ['„Na komm.“', 'Er heißt ab getz „Halbes Ohr“. Er schläft auf deinen Füßen und klaut die Wurst. Dreizehn Jahre lang.', 'gl+16 ge+4 f.hund'],
  ['Wurst geben, weitergehen', 'Er sitzt am nächsten Tag wieder da. Und am übernächsten. Am dritten Tag gehört er dir.', 'gl+13 f.hund'],
  ['„Hau ab!“', 'Er geht. Er dreht sich an der Ecke noch ma um. Verdammt.', 'gl-7']]);
S('dieb', { a: [18, 80], o: 'nacht', w: [], r: 30 }, 'Geräusche inne Küche. Du nimmst den Schürhaken. Am Tisch sitzt ein dürrer Junge und isst eure kalten Kartoffeln.', [
  ['Ihm Speck dazu braten', 'Er isst drei Teller und redet kein Wort. Zehn Jahre später kommt ein Mann mit Hut und stellt dir nen Sack Kartoffeln hin. „Für damals.“', 'gl+14 ru+6 mk+5'],
  ['Die Polizei holen', 'Sie nehmen ihn mit. Auf dem Tisch liegt noch die halbe Kartoffel.', 'gl-9'],
  ['Laut buh machen', 'Er springt aus dem Fenster. Mit der Schüssel. Die Schüssel steht am nächsten Morgen gespült vor der Tür.', 'gl+7']]);
S('zeitung', { a: [20, 90], o: 'bude', w: ['nachbar'], r: 25 }, 'Du stehst inne Zeitung! Mit Bild! Leider haben sie deinen Namen mit dem vom Taubenzüchter vertauscht, der tot umgefallen is.', [
  ['Zur eigenen Trauerfeier gehen', 'Du hörst dir an, wat für ein feiner Mensch du warst. Beim Kaffee setzt du dich dazu. Zwei fallen in Ohnmacht.', 'gl+16 ch+4 ru+6'],
  ['Berichtigung verlangen', 'Am nächsten Tag steht da: „Lebt doch.“ Mehr nich.', 'gl+5'],
  ['Den Tag frei nehmen', 'Tote müssen nich arbeiten.', 'ge+5 gl+8 lei-4']]);
S('wette', { a: [18, 60], o: 'kneipe', w: ['nachbar'], r: 25 }, '{nachbar} behauptet, du schaffst keine zwölf Frikadellen. Die ganze Kneipe legt Geld auf den Tisch.', [
  ['„Dreizehn.“', 'kraft', 'Bei elf wird et neblig. Bei dreizehn steht der Wirt auf nem Stuhl und salutiert.', 'mk+18 ru+8 gl+8 ge-3', 'Neun. Dann redest du mit der zehnten. Sie antwortet.', 'mk-6 ge-5 gl+2'],
  ['{nachbar} selber essen lassen', 'Er schafft vierzehn und wettet gegen sich selbst.', 'b.nachbar+8 gl+6']]);
S('klassentreffen', { a: [38, 72], o: 'kneipe', w: ['rivale', 'freund'], r: 60 }, 'Klassentreffen. {freund} hat keine Haare mehr, {rivale} neue Zähne. Alle erzählen, wat aus ihnen geworden is. Getz bist du dran.', [
  ['Die Wahrheit', '„Et war nich immer schön, aber et war meins.“ {rivale} hebt als Erster dat Glas.', 'b.rivale+10 b.freund+6 gl+8'],
  ['Kräftig übertreiben', 'charme', 'Nach zehn Minuten hast du nen Tiger besiegt. Keiner glaubt et, alle wollen mehr.', 'ch+4 gl+9 ru+3', '„Welcher Tiger?“, fragt {freund}. „Du warst doch bei mir im Garten.“', 'gl+4 b.freund+3']]);
S('altefreundin', { a: [55, 90], o: 'park', w: ['freund'], r: 60 }, 'Du und {freund}, zwei Alte auf ner Bank. Kinder spielen Fußball, mit Jacken als Tor. Der Ball rollt euch vor die Füße.', [
  ['Aufstehen und mitspielen', 'mut', 'Du triffst. Du TRIFFST! {freund} trägt dich auf den Schultern. Also symbolisch.', 'gl+18 b.freund+10 ge-2', 'Du triffst die Bank. Hexenschuss. Drei Tage. Hat sich gelohnt.', 'gl+12 ge-5 b.freund+8'],
  ['Den Ball zurückwerfen', '„Danke, Oppa!“, ruft ein Kind. Ihr guckt euch an. Welcher Oppa?', 'gl+7 b.freund+5']]);
S('fernwehkind', { a: [38, 90], o: 'bahnhof', w: ['kind'], k: [19, 30], r: 25 }, '{kind} will weg. Nach Süden, da scheint die Sonne. Der Zug geht in zehn Minuten. „Komm doch mit“, sagt {kind} und meint et halb ernst.', [
  ['Winken, bis der Zug weg is', 'Und dann noch ein bisschen länger. {kind} kommt nach drei Jahren wieder. „Da gibt et keine Buden.“', 'gl-4 b.kind+14'],
  ['Stullen mitgeben. Zwölf Stück', '{kind} teilt sie mit dem halben Waggon. Einer davon is heute dein Schwiegerkind.', 'b.kind+15 gl+6'],
  ['„Dann geh doch!“', 'Der Zug fährt. Du hast dat Winken vergessen. Du träumst Jahre davon.', 'b.kind-16 gl-12']]);

// Berühmt werden: entdeckt, gefeiert, gejagt, vergessen, wieder da
const RS = (id, b, t, o) => S(id, { a: [15, 99], o: 'buehne', w: [], g: 5, r: 30, nochmal: 1, ...b, c: s => !!s.S.ruhm && (!b.min || s.S.ruhm.wert >= b.min) && (!b.art || b.art.includes(s.S.ruhm.art)) && (!b.c || b.c(s)) }, t, o);
const TALENT = { name: 'Herr mit Notizbuch', mann: true, alter: 49, hut: '#5a4a6a' }, PRESSE = { name: 'Reporterin', mann: false, alter: 33, hut: '#a83a3a' };
const ohne = s => !s.S.ruhm && !s.S.knast;
S('r_fuss', { a: [15, 23], j: [1904, 2200], o: 'stadion', w: ['freund'], gast: TALENT, g: 1.8, c: s => ohne(s) && s.ich.kraft > 48 && (s.mann || s.jahr >= 1970) }, 'Am Rand vom Bolzplatz steht ein Mann mit Notizbuch und Hut. Seit drei Wochen. Heute winkt er dich ran. „Schieß ma“, sagt er. „Einmal. Et zählt aber.“', [
  ['Schießen', 'elfmeter:kraft', 'Der Ball geht rein, durchs Netz, über die Straße, durchs Wohnzimmer von Frau Schulte. „Montag, erste Mannschaft“, sagt der Mann. Unter „Arbeit“ kannst du dich um deinen Ruhm kümmern.', 'ruhm.fussball kr+4 gl+18', 'Drüber. Der Ball kommt nach vier Minuten wieder runter. Der Mann klappt dat Buch zu.', 'gl-7 kr+2'],
  ['{freund} den Ball geben', '{freund} trifft. {freund} wird genommen. Er schickt dir von jedem Spiel ne Karte, für immer.', 'b.freund+28 gl+8 m.freund:trikot'],
  ['„Ich muss zur Schicht.“', 'Der Mann nickt und schreibt: „Schade.“ Dat Notizbuch liegt heute im Museum, aufgeschlagen auf deiner Seite.', 'gl-4 kr+1']]);
S('r_buehne', { a: [16, 45], o: 'kneipe', w: ['freund'], g: 1, c: s => ohne(s) && s.ich.charme > 52 }, 'Der Sänger is krank, der Saal is voll, der Wirt is grün im Gesicht. „Kann hier irgendeiner IRGENDWAT?“ {freund} zeigt auf dich. Du bist noch nie so verraten worden.', [
  ['Hoch da', 'charme', 'Du erzählst einfach, wat dir heute passiert is. Nach zehn Minuten fallen die Ersten vom Stuhl. „Nächsten Samstag wieder?“, fragt der Wirt. Unter „Arbeit“ kannst du dich um deinen Ruhm kümmern.', 'ruhm.buehne gl+19 ch+4 mk+9', 'Du singst. Der Hund vom Wirt singt mit. Der Hund kriegt den Vertrag.', 'gl+5 ch+2'],
  ['{freund} mit hochziehen', 'Ihr streitet euch auf der Bühne, wie immer. Die Leute denken, dat is einstudiert.', 'ruhm.buehne b.freund+16 gl+17'],
  ['Schnell aufs Klo', 'Et dauert, bis alle weg sind. Du hättst wat Gutes gehabt. Et fällt dir auf dem Heimweg ein.', 'gl-5']]);
S('r_maler', { a: [18, 60], o: 'siedlung', w: [], gast: { name: 'Frau aus Düsseldorf', mann: false, alter: 46 }, g: .9, c: s => ohne(s) && s.ich.klug > 50 }, 'Du hast den Schuppen angestrichen. Die Farbe hat nich gereicht, da haste halt drei verschiedene genommen. Vor dem Schuppen steht seit einer Stunde ne Frau aus Düsseldorf und weint. „Dieser ZORN“, sagt sie.', [
  ['„Ja. Der Zorn.“', 'Sie kauft den Schuppen. Ihr müsst dat Fahrrad rausholen. Zwei Wochen später hängt die Tür in Paris. Unter „Arbeit“ kannst du dich um deinen Ruhm kümmern.', 'ruhm.malerei mk+45 gl+15'],
  ['„Dat is ein Schuppen.“', '„GENIAL!“, ruft sie. Du kommst da nich mehr raus.', 'ruhm.malerei mk+30 gl+17 ch+2'],
  ['Den Schuppen grau streichen', 'Sie schreit, als hättst du ne Katze getreten. Dat Fahrrad steht wieder trocken.', 'gl+4']]);
S('r_netz', { a: [16, 40], j: [2008, 2065], o: 'kueche', w: ['omma'], g: 2, c: ohne }, 'Du hast Omma beim Frikadellenmachen gefilmt. Sie hat dabei die Weltlage erklärt. Vier Minuten. Et haben neun Millionen Leute geguckt. „Wer sind die alle?“, fragt Omma. „Ham die gegessen?“', [
  ['Weitermachen, mit Omma', 'Jeden Mittwoch. Omma sagt Sachen, da steht am nächsten Tag die Regierung in der Zeitung. Unter „Arbeit“ kannst du dich um deinen Ruhm kümmern.', 'ruhm.netz b.omma+20 gl+17'],
  ['Et löschen', 'Zu spät. Et gibt schon T-Shirts.', 'gl+3 b.omma+4 mk+8'],
  ['Alle zum Essen einladen', 'charme', 'Et kommen vierhundert. Omma hat für fünfhundert gekocht. Sie wusste et.', 'ruhm.netz gl+20 ru+9 mk-18', 'Et kommen elf. Alle Vegetarier.', 'gl+7']]);
S('r_volk', { a: [22, 60], j: [1919, 2200], o: 'strasse', w: [], g: .9, c: s => ohne(s) && s.ich.mut > 55 && !(s.jahr > 1932 && s.jahr < 1946) }, 'Auf dem Marktplatz redet einer seit zwei Stunden und sagt nix. Du rufst: „Und wat kostet dat Brot?“ Er weiß et nich. Alle drehen sich um. Zu dir. Einer schiebt dir ne Kiste hin.', [
  ['Rauf auf die Kiste', 'Du sagst vier Sätze. Der vierte steht am nächsten Tag an allen Wänden. Unter „Arbeit“ kannst du dich um deinen Ruhm kümmern.', 'ruhm.volk mu+5 ru+8 gl+12'],
  ['Den Preis sagen und weitergehen', 'Er schreibt ihn sich auf. Immerhin.', 'gl+5 ru+3'],
  ['Die Kiste mitnehmen', 'War ne gute Kiste.', 'gl+4 mk+1']]);
RS('r_fanpost', { o: 'kueche' }, 'Der Postbote kommt mit der Schubkarre. Fanpost. Einer will deine Socken, eine will dich heiraten, und einer schreibt nur: „Du schuldest mir noch 5 Mark. Heinz.“', [
  ['Alle beantworten', 'Et dauert bis März. Dein Handgelenk hat getz nen eigenen Arzt. Einer von den Briefen rettet jemandem die Woche. Du erfährst nie, welcher.', 'rw+6 ru+7 gl+9 ge-1'],
  ['Heinz die 5 Mark schicken', 'Heinz erzählt et der Zeitung. „ANSTÄNDIG“ steht auf Seite eins.', 'rw+9 ru+9 mk-1 gl+8'],
  ['Die Socken schicken', 'Sie hängen getz in nem Museum in Belgien. Ungewaschen.', 'rw+7 gl+10']]);
RS('r_doppel', { gast: { name: 'Dein Doppelgänger', mann: true, alter: 40 }, o: 'strasse', min: 30 }, 'In Herne tritt jemand auf, der aussieht wie du. Er macht alles, wat du machst. Nur besser. Und er kriegt mehr Applaus. Und er is netter zu deiner Mutter.', [
  ['Hinfahren und mitmachen, als dein eigener Doppelgänger', 'Du wirst Dritter in nem Wettbewerb um den besten von dir. Die Jury sagt, dir fehlt dat gewisse Etwas.', 'gl+17 rw+7'],
  ['Ihn anstellen', 'Er geht zu den langweiligen Terminen. Deine Familie merkt et nach vier Wochen. Sie sagen aber erst nach sechs wat.', 'mk-20 gl+11 rw+8 b.partner-5'],
  ['Verklagen', 'Der Richter fragt, wer von euch der Echte is. Lange Pause. Zu lange.', 'mk-25 gl-6 rw+4']]);
RS('r_reporter', { gast: PRESSE, o: 'siedlung', min: 25, c: s => (s.S.geh || []).length > 0 || s.S.unter }, 'Ne Reporterin sitzt seit neun Tagen in deinem Fliederbusch. Sie hat nen Notizblock voll. „Ich weiß wat“, sagt sie und pflückt sich ne Blüte aus den Haaren. „Ich weiß nur noch nich, wat ich damit mach.“', [
  ['Ihr ne bessere Geschichte geben', 'charme', 'Du erzählst ihr die vom Protz und der Ziege. Sie vergisst alles andere. Titelseite, vier Tage lang.', 'gr-22 hi-9 rw+8 ch+3', '„Nett“, sagt sie. „Aber die andere is besser.“', 'gr+20 rw+9 ru-7'],
  ['Et selber sagen, bevor sie et druckt', 'mut', 'Du rufst alle zusammen und sagst: „Ja. Stimmt.“ Et is erst sehr still. Dann ruft einer: „WIR AUCH!“', 'ru+7 rw+12 mu+5 gl+8 gr-12', 'Du sagst et. Dat war mehr, als sie wusste.', 'ru-13 rw+6 gl-9 gr+15'],
  ['Ihr nen Stuhl in den Busch stellen', 'Sie bleibt noch drei Tage. Ihr redet über alles Mögliche. Sie schreibt am Ende über deinen Flieder. Et is ein schöner Text.', 'gl+12 gr-9']]);
RS('r_absturz', { min: 35, e: 1, o: 'nacht' }, 'Dreitausend Leute ham heute deinen Namen gebrüllt. Getz sitzt du im Hotel, et is drei Uhr, und im ganzen Zimmer is keiner, der weiß, wie du deinen Kaffee trinkst. In der Minibar steht noch wat. Da steht immer noch wat.', [
  ['Zu Hause anrufen', 'Et klingelt lange. „Wat is passiert?“ – „Nix“, sagst du. „Ich wollt nur ma hören, wie et da klingt.“ Man hält dir den Hörer in die Küche. Die Uhr tickt.', 'b.partner+11 b.mutter+9 gl+13'],
  ['Die Minibar', 'Am nächsten Tag spielst du mit Sonnenbrille. Am übernächsten auch. Im Frühjahr merkst du, dat du die Brille gar nich mehr absetzt.', 'ge-15 gl-12 rw-7 ru-5'],
  ['Rausgehen und mit dem Nachtportier Skat spielen', 'Er weiß nich, wer du bist. Et is der schönste Abend vonner ganzen Tour.', 'gl+14 mk-1']]);
RS('r_skandal', { min: 32, r: 20, o: 'strasse', gast: PRESSE }, 'Dein Foto is auf allen Titelseiten: du, um vier Uhr früh, auf nem Denkmal, mit nem Schwan im Arm. „SCHWANEN-SKANDAL!“ Du weißt noch, wie et dazu kam. Et war eigentlich Naturschutz.', [
  ['Den Schwan mit auf die Pressekonferenz nehmen', 'Der Schwan beißt den Chefredakteur. Danach seid ihr beide unantastbar.', 'rw+17 gl+15 ru+3'],
  ['Dich entschuldigen', 'charme', 'Bei dem Schwan. Auf Knien. Dat Land weint.', 'rw+9 ru+7 gl+6', 'Du nennst ihn aus Versehen „Gans“. Et wird schlimmer.', 'rw-9 ru-8 gl-5'],
  ['Untertauchen', 'Du wohnst drei Wochen in nem Schrebergarten und lernst wat über Kohlrabi. Als du wiederkommst, geht et um nen anderen Schwan.', 'rw-8 ge+6 gl+6']]);
RS('r_ende', { art: ['fussball'], a: [33, 42], p: 1, r: undefined, o: 'stadion' }, 'Dein Knie macht getz Geräusche wie ne alte Seilfahrt. Der Trainer is jünger als du. „Letztes Spiel“, sagt er, und guckt dabei auf seine Schuhe. Dat ganze Stadion hat Schals dabei. Im August.', [
  ['Noch einmal schießen', 'elfmeter:kraft', 'Neunzigste. Elfmeter. Du legst dir den Ball hin, wie damals aufem Bolzplatz. Drin. Du gehst einmal rum und gibst JEDEM die Hand. Et dauert bis Mitternacht.', 'rw+25 gl+26 ru+8', 'Drüber. Der Ball kommt nich wieder runter. Sechzigtausend Leute klatschen trotzdem, bis die Hände rot sind. Dat war sogar besser.', 'rw+14 gl+20 ru+8'],
  ['Trainer werden, bei den ganz Kleinen', 'Sie rennen alle immer zum Ball. Alle zweiundzwanzig. Auch der Torwart. Du änderst da nix dran.', 'gl+21 ru+12 rw-6'],
  ['Einfach in die Kabine gehen', 'Du sitzt da, bis dat Licht ausgeht. Der Zeugwart setzt sich dazu und sagt nix. Dann schnürt er dir die Schuhe auf.', 'gl+6 rw-4 kl+2']]);
RS('r_comeback', { r: 18, a: [38, 95], g: 9, o: 'buehne', c: s => s.S.ruhm.hoch > 45 && s.S.ruhm.wert < 24 }, 'Keiner dreht sich mehr um. An der Kasse fragt dich einer: „Kenn ich Sie nich?“ – „Nee“, sagst du. Dann klingelt dat Telefon. „Wir ham da noch nen Platz frei“, sagt ne junge Stimme. „Also, eigentlich is einer krank.“', [
  ['Noch ma raus', 'charme', 'Erst klatschen drei. Dann erkennt dich einer. Dann singen Leute mit, die noch gar nich geboren waren. Du stehst da oben und musst dich am Mikro festhalten.', 'rw+34 gl+26 ru+6', 'Et sind neun Leute da. Du spielst für die neun, als wärn et neuntausend. Einer davon erzählt et sein Leben lang.', 'rw+5 gl+11'],
  ['„Nee, danke. Ich hab Kartoffeln auf.“', 'Du legst auf. Die Kartoffeln sind genau richtig. Du merkst, dat du schon länger glücklich bist, ohne et gemeldet zu ham.', 'gl+17'],
  ['Eins von den jungen Talenten hinschicken', 'Du stehst hinten im Dunkeln. „Dat hab ich dem beigebracht“, sagst du zum Feuerwehrmann. Der nickt.', 'gl+16 ru+8 rw+5']]);
RS('r_bruecke', { min: 55, r: undefined, o: 'strasse' }, 'Die Stadt hat wat nach dir benannt. Der Oberbürgermeister zieht dat Tuch weg. Et is … ein Kreisverkehr.', [
  ['Einmal rumfahren', 'Und noch einmal. Und noch einmal. Du kommst da ne ganze Weile nich raus. Alle winken jedes Mal.', 'gl+17 rw+5 F.v_kreisel'],
  ['Ne Rede halten: „Et geht immer im Kreis.“', 'charme', 'Der Satz steht getz auf nem Stein in der Mitte. Philosophen halten da an.', 'gl+13 ch+3 rw+8 F.v_kreisel', 'Man hört nix wegen dem Verkehr.', 'gl+8 F.v_kreisel'],
  ['„Ich hätt lieber ne Schaukel.“', 'Am nächsten Tag hängt ne Schaukel in der Mitte vom Kreisel. Et kommt nur keiner hin.', 'gl+15 F.v_kreisel']]);
RS('r_kindschatten', { k: [14, 40], w: ['kind'], min: 40, e: 1, o: 'kueche', r: 50 }, '{kind} hat ein Zeugnis inner Hand. Ein sehr gutes. „Weißte, wat der Lehrer gesagt hat?“, fragt {kind}. „Er hat gefragt, ob er ein Autogramm haben kann. Von dir.“', [
  ['Dat Zeugnis nehmen und vorlesen. Laut. Jede Zeile', 'Bei „Musik: gut“ wird {kind} rot. Du hängst et über deinen größten Pokal. Der Pokal is getz weg, man sieht nur dat Zeugnis.', 'b.kind+22 gl+12 gro-16 m.kind:gefoerdert'],
  ['Et Autogramm geben', '{kind} nimmt et und nickt. In dem Nicken steckt ne ganze Kindheit.', 'b.kind-17 gl-6 gro+15'],
  ['Ne Woche alles absagen, für {kind}', '42.000 Leute sind enttäuscht. Einer nich. Ihr fahrt zelten. Et regnet durch. Perfekt.', 'b.kind+25 rw-7 mk-15 gl+17 gro-18']]);
S('r_promikind', { a: [12, 45], o: 'schule', w: ['rivale'], g: 5, c: s => s.hat('promikind') }, '„Bist du nich dat Kind von …?“ Ja. Bist du. Immer. {rivale} grinst: „Und wat kannst DU?“', [
  ['Zeigen, wat du kannst', 'mut', 'Du kannst mit den Ohren wackeln, alle Straßenbahnlinien rückwärts und nen Handstand. Ab dem Tag heißt et: „Dat sind doch die Eltern von …“', 'mu+5 gl+15 ru+7 ch+3', 'Et fällt dir grad nix ein. Aber abends. Abends fallen dir vierzig Sachen ein.', 'gl-7 kl+2'],
  ['Den Namen ausnutzen', 'Freikarten, Vortritt, zwei Kugeln extra. Schmeckt gut. Ein bisschen nach wem anders.', 'mk+20 gl+6 ru-5'],
  ['„Frag mich in zwanzig Jahren nochma.“', '{rivale} lacht. Du schreibst dir dat Datum auf.', 'mu+6 kl+3 gl+4']]);

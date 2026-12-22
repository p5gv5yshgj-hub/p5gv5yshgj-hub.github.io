// Szenen: Zeitgeschichte. Ernste Zeiten werden ernst erzählt (e:1).
S('streik1905', { j: [1905, 1905], a: [13, 90], o: 'zeche', w: ['freund', 'vater'], p: 1 }, 'Januar 1905. Auf Zeche Bruchstraße in Langendreer hat et angefangen, getz steht dat ganze Revier still. Über zweihunderttausend Kumpel streiken. Et is eiskalt, und zu Hause gibt et Steckrübensuppe ohne Steckrüben.', [
  ['Mitstreiken, bis zum Ende', 'Wochenlang Hunger, aber alle zusammen. Am Ende gibt et wenigstens ein paar neue Regeln. {freund} teilt sein letztes Brot mit dir.', 'ru+14 mu+5 ge-5 mk-20 b.freund+12 f.gewerkschaft m.freund:brot'],
  ['Heimlich arbeiten gehen', 'Durch dat Hintertor, Mütze tief im Gesicht. Dat Geld is gut. Der Blick von {freund} nich.', 'mk+40 ru-20 b.freund-18 gl-8 F.streikbrecher_bekannt m.freund:streikbruch', s => !!s.job],
  ['Suppenküche für die Streikenden', 'Du rührst in Töpfen, in die du selber reinpasst. Keiner geht ohne Teller nach Hause.', 'ru+16 ch+5 mk-5 gl+5']]);
S('radbod', { j: [1908, 1908], a: [12, 90], o: 'zeche', w: ['vater'], p: 1, e: 1 }, 'November 1908. Auf Zeche Radbod bei Hamm is die Grube explodiert. Rund 350 Männer kommen nich mehr hoch. Überall im Revier läuten die Glocken. Am Tor sammelt jemand für die Witwen.', [
  ['Geben, wat du hast', 'Et is nich viel. Et is bei keinem viel. Die Dose wird trotzdem voll.', 'mk-10 ru+6 gl-3'],
  ['Fragen, wer daran schuld is', 'Der Aufseher sagt: „Der Berg.“ Du sagst: „Der Berg hat keine Lampen gespart.“', 'mu+5 kl+3 ru+5 f.gewerkschaft'],
  ['Still mit den andern dastehen', 'Niemand redet. Dann stimmt einer dat Steigerlied an, ganz leise.', 'gl-5 b.vater+5']]);
S('krieg1914', { j: [1914, 1914], a: [18, 42], o: 'strasse', w: ['freund'], p: 1, e: 1, c: s => s.mann }, 'August 1914. Musik, Fahnen, Blumen am Gewehr. „Weihnachten sind wir wieder zu Hause!“, rufen alle. {freund} hat sich schon gemeldet. Mutter steht am Fenster und sagt nix.', [
  ['Dich mit {freund} melden', 'Ihr steigt zusammen in den Zug. Jemand hat „Ausflug nach Paris“ auf den Waggon geschrieben. Et is dat letzte Mal, dat einer lacht.', 'f.front b.freund+10 mu+3'],
  ['Bleiben, Kohle wird auch gebraucht', 'Du wirst freigestellt. Auf der Straße steckt dir jemand wat Gemeines zu. Aber du lebst.', 'ru-8 gl-4 lei+10 f.daheim', s => !!s.job],
  ['Warten, bis sie dich holen', 'Sie holen dich im Frühjahr.', 'f.front gl-6']]);
S('krieg1914f', { j: [1914, 1914], a: [16, 60], o: 'strasse', w: ['mutter'], p: 1, e: 1, c: s => !s.mann }, 'August 1914. Musik, Fahnen, Blumen. Die Männer steigen in die Züge und winken. Danach is die Straße leer, und die Arbeit is noch da.', [
  ['Männerarbeit übernehmen', 'Über Tage, am Band, zwölf Stunden. „Dat is nix für Frauen“, hieß et immer. Et geht. Natürlich geht et.', 'kr+7 mu+6 mk+25 ge-6 f.kriegsarbeit ru+6'],
  ['Im Lazarett helfen', 'Du lernst Verbände, Morphium und wie man eine Hand hält. Die Hand is dat Schwerste.', 'kl+4 ch+5 gl-10 ru+10 f.lazarett'],
  ['Die Familie durchbringen', 'Du machst aus nix Suppe und aus Vorhängen Mäntel.', 'kl+4 gl-4 ge-3 b.mutter+8']]);
S('front', { j: [1916, 1916], a: [18, 45], o: 'front', w: ['freund'], p: 1, e: 1, c: s => s.hat('front') }, 'Verdun. Seit Tagen Regen und Feuer. {freund} liegt neben dir im Schlamm. Zwischen den Linien ruft jemand um Hilfe. Auf Französisch.', [
  ['Rauskriechen und ihn holen', 'mut', 'Er heißt Marcel und is Bergmann aus Lens. Er zeigt dir ein Foto von seinem Kind. Du zeigst ihm deine Hände. Dieselben Narben.', 'mu+10 gl+4 f.marcel m.freund:marcel b.freund+10', 'Ein Splitter trifft dich an der Schulter. Dat Rufen hört irgendwann auf.', 'ge-22 gl-15 f.verwundet'],
  ['{freund} festhalten, damit er nich geht', '{freund} will raus, du hältst ihn mit beiden Armen. Er schreit dich an. Er lebt.', 'b.freund+8 gl-12 m.freund:gehalten'],
  ['Die Ohren zuhalten', 'Du hörst et trotzdem. Noch vierzig Jahre später.', 'gl-18']]);
S('frontende', { j: [1918, 1918], a: [18, 50], o: 'strasse', w: ['mutter'], p: 1, e: 1, c: s => s.hat('front') }, 'November 1918. Der Krieg is aus. Du läufst die alte Straße runter. Du bist dünn, dein Mantel is zu groß. Die Leute erkennen dich erst nich. Dann lässt eine Frau die Einkäufe fallen.', [
  ['Hinrennen', 'Keiner sagt wat. Et gibt auch kein Wort dafür.', 'gl+15 b.mutter+15 b.partner+15'],
  ['Stehen bleiben, du kannst nich mehr', 'Sie kommt zu dir. So geht et auch.', 'gl+10 ge+4']]);
S('steckrueben', { j: [1916, 1917], a: [4, 80], o: 'kueche', w: ['mutter'], p: 1, c: s => !s.hat('front') }, 'Der Steckrübenwinter. Et gibt Steckrübensuppe, Steckrübenbrot, Steckrübenkaffee. Omma hätt gesagt: „Fehlt nur noch Steckrübe mit Steckrübenfüllung.“ Der Magen lacht trotzdem nich mit.', [
  ['Aufs Land fahren und hamstern', 'charme', 'Ein Bauer gibt dir Speck für dat gute Tischtuch. Du trägst ihn heim wie nen Schatz.', 'ge+5 ch+3 mk-6', 'Der Bauer hat schon vierzig Tischtücher. Du läufst mit leerem Rucksack zurück.', 'ge-6 gl-4'],
  ['Deine Ration den Kleinen geben', 'Du sagst, du hättest schon gegessen. Alle wissen, dat dat nich stimmt.', 'ge-9 ru+4 gl+3 b.g1+8'],
  ['Steckrübenrezepte erfinden', '„Steckrübe Bochumer Art“ wird im ganzen Haus nachgekocht. Et schmeckt furchtbar.', 'ch+4 gl+4 ge-3']]);
S('revolution', { j: [1918, 1919], a: [16, 80], o: 'strasse', w: ['nachbar'], p: 1 }, 'Der Kaiser is weg! Einfach weg, nach Holland. Auf dem Rathaus weht ne andere Fahne. Und Anfang 1919 dürfen auch die Frauen wählen. Dat ganze Haus streitet, wat getz kommt.', [
  ['Wählen gehen, als [Erster|Erste] inne Schlange', 'Du stehst da wie vor der Kirche. Nur dat diesmal deine Stimme zählt.', 'ru+5 gl+6 mu+2'],
  ['Ne Rede im Hof halten', 'charme', 'Am Anfang hören drei zu, am Ende der ganze Block. Jemand schreibt sogar mit.', 'ch+7 ru+12 f.politik', 'Ein Hund bellt an der wichtigsten Stelle. Er kriegt mehr Applaus.', 'ch+3 gl+2'],
  ['Kaffee trinken und abwarten', '„Die da oben, wir hier unten“, sagt {nachbar}. Ihr nickt. Ihr nickt lange.', 'gl+2 b.nachbar+5']]);
S('inflation', { j: [1923, 1923], a: [10, 95], o: 'laden', w: ['nachbar'], p: 1 }, '1923. Französische Soldaten stehen in der Stadt, und dat Geld is nix mehr wert. Ein Brot kostet Milliarden. Du bringst deinen Lohn im Wäschekorb zum Bäcker. Jemand klaut den Korb und lässt dat Geld liegen.', [
  ['Alles sofort in Ware tauschen', 'klug', 'Du kaufst Kohle, Schuhe und zwei Hühner. Die Hühner heißen „Milliarde“ und „Billion“. Sie legen besser als die Reichsbank.', 'kl+5 mk+15 f.huehner gl+4', 'Du kaufst neun Nachttöpfe. Mehr gab et nich. Et is dein Kapital.', 'gl+2 ch+2'],
  ['Nachts Kohle an den Soldaten vorbeischmuggeln', 'mut', 'Unter nem Kinderwagen. Dat Kind is ein Brikett mit Mützchen.', 'mu+6 mk+35 ru+7 gl+5', 'Sie erwischen dich. Drei Nächte Zelle, Verhör auf Französisch. Du sagst dauernd „Merci“.', 'ge-6 mu+3 ru+5'],
  ['Mit den Nachbarn alles teilen', 'Einer hat Kartoffeln, einer Öfen, einer ne Ziehharmonika. Et wird der schönste schlimme Winter.', 'ru+9 b.nachbar+15 gl+7']]);
S('wirtschaftskrise', { j: [1930, 1932], a: [18, 64], o: 'strasse', w: ['chef'], p: 1, c: s => !!s.job && s.wurf < .55 }, 'Weltwirtschaftskrise. Am Tor hängt ne Liste. Alle suchen ihren Namen und hoffen, dat er nich draufsteht. Deiner steht drauf.', [
  ['Beim Chef kämpfen', 'charme', '„Zwei Tage die Woche“, sagt er. „Mehr hab ich selber nich.“ Du behältst die Arbeit.', 'mk-20 lei+5 ch+3', 'Er zuckt mit den Schultern. Er steht selber auf ner Liste.', 'jobweg gl-15 mk-20'],
  ['Jede Arbeit nehmen, die et gibt', 'Schnee schippen, Möbel schleppen, Klaviere stimmen. Du kannst keine Klaviere stimmen. Et merkt keiner.', 'jobweg mk+5 ch+4 ge-5 kr+3'],
  ['Zusammen mit den andern demonstrieren', 'Et bringt keine Arbeit. Aber du merkst, dat du nich allein bist.', 'jobweg ru+8 mu+4 f.politik gl-6']]);
S('machtuebernahme', { j: [1933, 1933], a: [16, 90], o: 'strasse', w: ['ruth', 'rosenbaum'], p: 1, e: 1, c: s => s.lebt('ruth') }, 'April 1933. Vor dem Laden von Rosenbaums stehen Männer in Uniform. „Kauft nicht bei Juden“ steht auf dem Schild. {ruth} steht hinter der Scheibe und sieht dich. Du warst hier tausendmal.', [
  ['Reingehen und einkaufen', 'Sie schreiben deinen Namen auf. {ruth} packt dir Himbeerbonbons ein, wie früher. Ihre Hände zittern. Deine auch.', 'mu+10 b.ruth+30 ru-6 f.notiert m.ruth:gekauft F.ruth_treu'],
  ['Abends durch die Hintertür', '„Ich konnt vorhin nich“, sagst du. {ruth} nickt. „Ich hab dich gesehen“, sagt sie.', 'b.ruth+8 gl-6 m.ruth:hintertuer'],
  ['Vorbeigehen', 'Et sind nur zwölf Schritte bis zur Ecke. Du zählst sie.', 'b.ruth-25 gl-10 m.ruth:vorbei']]);
S('gleichschaltung', { j: [1933, 1936], a: [21, 64], o: 'arbeit', w: ['rivale', 'chef'], p: 1, e: 1, c: s => !!s.job }, 'Die Gewerkschaften sind zerschlagen, die Häuser besetzt. {rivale} trägt getz ein Abzeichen am Revers und legt dir ein Formular hin. „Eintreten. Oder die Stelle is weg. So einfach.“', [
  ['Nicht unterschreiben', 'Du schiebst dat Papier zurück. Am nächsten Morgen passt dein Schlüssel nich mehr.', 'jobweg mu+12 b.rivale-20 f.standhaft F.standhaft gl-8 f.notiert'],
  ['Unterschreiben, für die Familie', 'Der Stift is leicht. Alles andere nich. Zu Hause legst du dat Abzeichen inne Schublade und machst sie schnell zu.', 'f.mitlaeufer F.mitlaeufer gl-14 b.rivale+5'],
  ['Krankmelden, wegducken, vergessen lassen', 'klug', 'Dat Formular geht „verloren“. Zweimal. Dann fragt keiner mehr.', 'kl+4 gl-5 lei-10', '{rivale} vergisst nix. Du wirst versetzt, dahin, wo et am dreckigsten is.', 'lei-25 ge-6 b.rivale-8']]);
S('pogrom', { j: [1938, 1938], a: [16, 95], o: 'nacht', w: ['ruth'], p: 1, e: 1, c: s => s.lebt('ruth') }, 'In der Nacht auf den 10. November 1938 brennt in Bochum die Synagoge. Die Feuerwehr steht daneben und schützt nur die Nachbarhäuser. Et klopft an deiner Hintertür. {ruth}, ohne Mantel, Blut an der Stirn. „Bitte.“', [
  ['Reinholen und Licht aus', 'Ihr sitzt die ganze Nacht im Dunkeln in der Küche. Draußen Glas unter Stiefeln. Am Morgen sagt sie: „Dat vergess ich dir nich.“', 'mu+15 b.ruth+50 m.ruth:versteckt F.ruth_geholfen gl-6'],
  ['Ihr Geld und Mantel geben, aber sie muss weiter', 'Sie versteht et. Dat is dat Schlimmste daran.', 'mk-20 b.ruth+8 gl-15 m.ruth:mantel'],
  ['Nich aufmachen', 'Du hältst den Atem an, bis die Schritte weg sind. Du hältst ihn irgendwie dein Leben lang an.', 'gl-28 b.ruth-60 F.ruth_verraten m.ruth:tuer']]);
S('ausreise', { j: [1939, 1939], a: [16, 95], o: 'bahnhof', w: ['ruth'], p: 1, e: 1, c: s => s.lebt('ruth') && s.hatFam('ruth_geholfen') }, '{ruth} hat Papiere für England. Fast. Et fehlt Geld für die Fahrkarte und jemand, der sie zum Bahnhof bringt. Morgen is die Grenze vielleicht zu.', [
  ['Alles geben und mitgehen', 'Der Zug fährt an. Sie wirft dir wat aus dem Fenster zu. Et is ein leeres Bonbonglas.', 'mk-80 mu+8 gl+8 weg.ruth F.ruth_gerettet m.ruth:zug'],
  ['Geld geben, aber zu Hause bleiben', 'Ein Nachbar von dir bringt sie. Er sagt, sie hat bis zuletzt nach dir geguckt.', 'mk-80 weg.ruth F.ruth_gerettet gl-4']]);
S('ruthfort', { j: [1942, 1942], a: [16, 95], o: 'strasse', w: [], p: 1, e: 1, c: s => s.lebt('ruth') && !s.hatFam('ruth_gerettet') }, '1942. Dat Haus der Rosenbaums is leer. Ein Siegel klebt an der Tür. „Die sind verreist“, sagt einer auf der Straße. Alle wissen, dat dat nich stimmt. Auf den Stufen liegt ein einzelner Kinderschuh.', [
  ['Den Schuh aufheben und behalten', 'Er steht bis zu deinem Tod in deinem Schrank. Wenn jemand fragt, erzählst du, wem er gehörte.', 'tot.ruth tot.rosenbaum gl-20 F.schuh'],
  ['Fragen, wo sie hingebracht wurden', 'Der Beamte sieht dich lange an. „Fragen Sie dat nich noch ma.“ Dein Name kommt auf ne Liste.', 'tot.ruth tot.rosenbaum gl-18 mu+6 f.notiert'],
  ['Schnell weitergehen', 'Niemand hält dich auf. Du dich auch nich.', 'tot.ruth tot.rosenbaum gl-22']]);
S('zwangsarbeiter', { j: [1942, 1944], a: [14, 90], o: 'zeche', w: [], p: 1, e: 1 }, 'Jeden Morgen treiben sie Zwangsarbeiter durch die Straße zur Zeche. Einer, kaum achtzehn, guckt auf dat Brot in deiner Hand. Auf Hilfe steht Strafe. Der Posten dreht sich grad um.', [
  ['Dat Brot fallen lassen', 'mut', 'Er tritt drauf, bückt sich, steckt et ein. Kein Wort. Von da an fällt dir jeden Dienstag dat Brot runter.', 'mu+8 gl+6 F.brot', 'Der Posten sieht et. Zwei Tage Verhör. Du sagst: „Ich bin eben ungeschickt.“', 'mu+8 ge-10 f.notiert F.brot'],
  ['Weggucken', 'Dat Brot schmeckt an dem Tag nach nix.', 'gl-12']]);
S('kindkrieg', { j: [1940, 1944], a: [30, 90], o: 'bahnhof', w: ['kind'], k: [18, 38], p: 1, e: 1, c: s => s.kinder.some(k => k.lebt && k.mann && s.jahr - k.geb >= 18 && s.jahr - k.geb <= 38) }, 'Der Einberufungsbefehl liegt auf dem Küchentisch. {kind} hat ihn dreimal gelesen. Du erinnerst dich, wie dat damals war, mit den Fahnen und den Blumen. Diesmal sind keine da.', [
  ['Am Bahnhof fest umarmen', .72, 'Jahre später steht {kind} wieder vor der Tür. Dünn und still. Aber da.', 'b.kind+20 gl-8 m.kind:bahnhof', 'Et kommt ein Brief mit fremder Handschrift. Du legst ihn ungeöffnet auf den Tisch. Du weißt et auch so.', 'tot.kind gl-40'],
  ['Versuchen, ihn auf Zeche zu behalten', 'charme', '„Kriegswichtig“, stempelt der Betriebsführer und guckt dich dabei nich an. {kind} darf bleiben.', 'b.kind+15 gl+5 lei-5', 'Der Antrag kommt zurück. Abgelehnt. Nach dem Krieg kommt {kind} auf Krücken heim.', 'b.kind+10 gl-15']]);
SZENEN[SZENEN.length - 1].sohn = 1;
S('bomben', { j: [1944, 1944], a: [0, 100], o: 'truemmer', w: ['nachbar'], p: 1, e: 1 }, '4. November 1944. Sirenen, dann Einschläge, dann nur noch Dröhnen. Ihr sitzt dicht an dicht im Bunker. Als ihr rauskommt, is von Bochums Innenstadt kaum noch wat da. Auch in eurer Straße klafft ne Lücke.', [
  ['Sofort graben, da sind noch welche drunter', 'kraft', 'Bis zum Morgen holt ihr sieben Menschen raus. Einer davon is {nachbar}.', 'ru+15 mu+6 ge-7 b.nachbar+40 m.nachbar:gegraben hausweg', 'Ihr grabt bis zum Morgen. Et kommt keine Antwort mehr.', 'gl-20 ge-7 hausweg tot.nachbar'],
  ['Die Familie zusammenhalten', 'Du zählst durch. Einmal, zweimal, dreimal. Alle da.', 'gl-8 b.partner+10 b.kind+10 hausweg']]);
S('kriegsende', { j: [1945, 1945], a: [6, 100], o: 'truemmer', w: ['nachbar'], p: 1 }, 'April 1945. Die Amerikaner rollen in die Stadt. Aus den Fenstern hängen Betttücher. Ein Soldat kaut wat und kaut und kaut und schluckt et nie runter. Er gibt dir auch wat davon.', [
  ['Kauen', 'Et is Kaugummi. Du kaust ihn vier Tage. Nachts klebt er am Bettpfosten.', 'gl+12'],
  ['Weinen', 'Vor Freude, vor Wut, vor Müdigkeit. Der Soldat setzt sich einfach neben dich auf die Steine.', 'gl+9'],
  ['Den ersten Stein aufheben und stapeln', 'Dann den zweiten. Irgendwer muss ja anfangen.', 'mu+4 ru+8 kr+3 gl+6 f.wiederaufbau']]);
S('persilschein', { j: [1946, 1947], a: [21, 100], o: 'strasse', w: ['rivale'], p: 1, e: 1, c: s => s.lebt('rivale') }, '{rivale} steht vor dir, ohne Abzeichen und ohne Lackschuhe. „Du musst mir schreiben, dat ich immer anständig war. Für die Behörde. Du weißt doch, wie dat war.“ Ja. Du weißt, wie dat war.', [
  ['Aufschreiben, wat wirklich war', 'Zwei Seiten, sauberste Schrift. {rivale} liest et und wird blass. Du schläfst gut in der Nacht.', 'mu+7 gl+7 b.rivale-30 ru+6 m.rivale:wahrheit'],
  ['Ihm den Schein geben', 'Er drückt dir ein Pfund Butter in die Hand. Ein ganzes Pfund, dafür. Et schmeckt ranzig.', 'mk+30 gl-12 b.rivale+20 m.rivale:schein'],
  ['„Frag Rosenbaums.“', 'Er guckt auf den Boden. Er bleibt noch lange stehen, als du schon weg bist.', 'mu+5 gl+3 b.rivale-15']]);
S('schwarzmarkt', { j: [1945, 1947], a: [12, 90], o: 'strasse', w: ['freund'], p: 1 }, 'Schwarzmarkt hinterm Bahnhof. Ne Zigarette is mehr wert als dein Monatslohn. Einer bietet dir ein Klavier für nen Schinken. Du hast weder Schinken noch Platz.', [
  ['Handeln wie ein Weltmeister', 'charme', 'Aus Strümpfen werden Eier, aus Eiern Schuhe, aus Schuhen ein Ofen. Am Abend hast du nen Ofen, zwei Hühner und nen Spitznamen.', 'mk+60 ch+6 gl+6', 'Du tauschst Vatters Uhr gegen Butter. Unter der Butter is Lehm.', 'mk-10 gl-6 kl+3'],
  ['Razzia! Weglaufen!', 'kraft', 'Über zwei Mauern und durch nen Hühnerstall. Du hast zwei Federn im Haar und alles noch dabei.', 'mk+25 kr+3 gl+7', 'Sie nehmen dir alles ab. Sogar die Schnürsenkel.', 'mk-15 gl-5'],
  ['Nur gucken', 'Dat Klavier geht für nen halben Schinken weg. An nen Metzger. Er kann nich spielen, übt aber.', 'gl+3']]);
S('waehrung', { j: [1948, 1948], a: [12, 100], o: 'laden', w: ['nachbar'], p: 1 }, '20. Juni 1948: Neues Geld! Jeder kriegt vierzig Mark auf die Hand. Und am nächsten Morgen sind die Schaufenster voll. Alles da! „Wo ham die dat gestern versteckt?“, fragt {nachbar}.', [
  ['Zuerst wat richtig Gutes essen', 'Bohnenkaffee. Echter. Ihr sitzt drum rum wie um ein Lagerfeuer.', 'gl+14 mk-4'],
  ['In Werkzeug investieren', 'klug', 'In nem Jahr gibt et keinen Zaun inner Straße, den du nich repariert hast.', 'mk+60 kl+3', 'Dat Werkzeug is erste Sahne. Du haust dir trotzdem zuerst auf den Daumen.', 'mk-10 ge-1 gl+2'],
  ['Alles unter die Matratze', 'Du schläfst auf vierzig Mark. Unbequem, aber beruhigend.', 'mk+10']]);
S('ruthbrief', { j: [1947, 1965], a: [16, 100], o: 'kueche', w: [], p: 1, c: s => s.hatFam('ruth_gerettet') }, 'Ein Brief aus England, blaue Marken. „Ich lebe. Ich habe zwei Kinder und einen kleinen Laden. Im Schaufenster steht ein Bonbonglas. Ich erzähle jedem, warum. Deine Ruth.“', [
  ['Sofort zurückschreiben', 'Du brauchst sechs Anläufe. Am Ende schickst du alle sechs.', 'gl+22 F.ruth_brief'],
  ['Dat leere Glas aus dem Schrank holen', 'Et is noch heil. Nach allem. Du füllst et mit Himbeerbonbons und stellst et ans Fenster.', 'gl+22 F.ruth_brief']]);
S('wm54', { j: [1954, 1954], a: [6, 100], o: 'kneipe', w: ['freund', 'nachbar'], p: 1 }, '4. Juli 1954. Achtzig Mann, eine Kneipe, ein einziger Fernseher, so groß wie ein Toastbrot. Deutschland gegen Ungarn. 2:2. Et regnet. {freund} beißt in seine Mütze.', [
  ['„Schieß doch endlich!“', '3:2! Der Tisch bricht zusammen, der Wirt weint, {nachbar} küsst den Pastor.', 'gl+20 b.freund+8 b.nachbar+5'],
  ['Mitten im Tor aufs Klo müssen', 'Du hörst den Jubel durch die Wand. Dein Leben lang erzählst du, du hättest et gesehen.', 'gl+8 ch+3']]);
S('gastarbeiter', { j: [1961, 1973], a: [18, 80], o: 'siedlung', w: ['nachbar'], p: 1 }, 'Gegenüber zieht ne Familie aus der Türkei ein. Koffer, Teppich, drei Kinder. {nachbar} murmelt wat von „die Fremden“. Du erinnerst dich: Dat haben sie früher über die Leute aus Polen auch gesagt.', [
  ['Mit Frikadellen rübergehen', 'Rind, zum Glück. Du kommst mit nem vollen Teller zurück und kannst zwei Wochen von nix anderem reden.', 'ru+6 ch+5 gl+10 f.nachbarschaft'],
  ['Den Kindern die Straße zeigen', 'Abends spielen vierzehn Kinder auf eurem Hof. Acht Sprachen, ein Ball.', 'gl+8 ru+5 ch+3'],
  ['Erst ma abwarten', 'Zwei Jahre später reparieren sie dein Dach. Einfach so. Du schämst dich ein bisschen.', 'gl-2 kl+2']]);
S('zechensterben', { j: [1958, 1972], a: [18, 64], o: 'zeche', w: ['freund', 'chef'], p: 1, c: s => s.job === 'zeche' && (s.jahr > 1970 || s.wurf < .15) }, 'Auf dem Zechenplatz hängen schwarze Fahnen. „Wird stillgelegt“, sagt der Betriebsführer ins Mikrofon, und dann geht dat Mikrofon aus. Als hätt et auch genug.', [
  ['Umschulen', 'klug', 'Mit lauter jungen Leuten in ner Schulbank. Du passt kaum rein. Aber du kannst getz wat Neues.', 'jobweg kl+7 f.umgeschult gl+3 job.opel', 'Du bestehst nich, aber der Lehrer kennt jemanden. Im Pott kennt immer einer einen.', 'jobweg kl+3 job.opel', s => s.jahr >= 1962],
  ['Mit den andern durch die Stadt ziehen', 'Tausende, alle inne Kluft, still. Selbst die Autos halten an.', 'jobweg ru+12 gl-10 mk+50'],
  ['Abfindung nehmen und wat Eigenes machen', 'Ne Bude, vier Quadratmeter Freiheit. Dat erste Bier geht aufs Haus.', 'jobweg mk+80 job.laden stufe+2 f.bude f.selbst gl+4']]);
S('opel', { j: [1962, 1964], a: [18, 55], o: 'zeche', w: ['nachbar'], p: 1 }, 'Wo früher ne Zeche stand, baut getz Opel Autos. Zwanzigtausend Leute sollen da arbeiten. „Tageslicht!“, sagt {nachbar} andächtig. „Bei der Arbeit!“', [
  ['Bewerben', 'Du schraubst Türen an. Hunderte am Tag. Nachts im Traum auch.', 'jobweg job.opel gl+6'],
  ['Da bleiben, wo du bist', 'Man weiß, wat man hat. Meistens.', 'lei+5'],
  ['Selber nen Opel kaufen', 'Ein Kadett. Die ganze Straße will ma sitzen. Nur sitzen.', 'mk-150 gl+16 ru+6 f.auto', s => s.geld >= 150 * s.fak]]);
S('uni', { j: [1965, 1967], a: [10, 80], o: 'schule', w: ['nachbar'], p: 1 }, 'Bochum hat getz ne Universität! Mitten auf dem Acker, alles Beton. {nachbar} steht davor: „Dat sieht aus wie ein Parkhaus mit Abitur.“', [
  ['Dich reinschleichen und zuhören', 'Du sitzt in ner Vorlesung über Sterne. Keiner fragt, wat du da machst. Du kommst jeden Donnerstag wieder.', 'kl+8 gl+8'],
  ['Den Studenten Zimmer vermieten', 'Drei Studenten, ein Klo. Du lernst viel über Philosophie und Abflüsse.', 'mk+60 ch+3']]);
S('letztezeche', { j: [1973, 1973], a: [10, 100], o: 'zeche', w: ['freund'], p: 1, e: 1 }, '1973. Die Zeche Hannover macht zu, die letzte in Bochum. Der letzte Korb kommt hoch. Die Männer geben sich die Hand, einer nach dem andern. Dann is et still. So still war et hier seit über hundert Jahren nich.', [
  ['Ein Stück Kohle mitnehmen', 'Et liegt auf deiner Fensterbank. Wenn die Sonne drauf fällt, glänzt et.', 'gl-4 F.kohle'],
  ['Dat Steigerlied anstimmen', 'Erst singst du allein. Dann singen alle. Sogar die, die nich singen können. Vor allem die.', 'ru+10 gl+4 mu+3']]);
S('strukturwandel', { j: [1975, 1995], a: [18, 80], o: 'zeche', w: ['nachbar'], p: 1 }, 'Die alte Zeche steht leer. Die Stadt will sie abreißen. {nachbar} hat gehört, dat man aus sowat auch wat machen kann. „Wat denn?“ – „Kultur.“ – „Is dat ansteckend?“', [
  ['Um den Erhalt kämpfen', 'charme', 'Du kettest dich an den Förderturm. Mit dem Fahrradschloss. Heute is dat ein Museum, und an der Wand hängt ein Foto von dir.', 'ru+16 ch+4 gl+8 f.museum', 'Sie wird abgerissen. Du behältst nen Ziegelstein.', 'gl-6 ru+5'],
  ['Ne Disko draus machen', 'mut', 'Punk im Maschinenhaus! Oma Kowalski steht anner Kasse und lässt keinen ohne Ausweis rein.', 'mk+150 ru+8 gl+10', 'Nach drei Wochen kommt der Lärmschutz. Er tanzt erst mit und macht dann zu.', 'mk-40 gl+3'],
  ['Mit den Schultern zucken', 'Da steht getz ein Supermarkt. Der Käse is im Angebot.', 'gl-2']]);
S('mauerfall', { j: [1989, 1989], a: [8, 100], o: 'kneipe', w: ['nachbar'], p: 1 }, 'November 1989. Im Fernsehen tanzen Leute auf der Mauer. Dat ganze Lokal is still. Dann sagt {nachbar}: „Wer fährt?“', [
  ['„Ich!“', 'Sechs Leute, ein Auto, achteinhalb Stunden. Du bringst nen Brocken Mauer mit und ne Erkältung.', 'gl+16 mk-15 ge-2'],
  ['Zugucken und anstoßen', 'Um zwei Uhr nachts singt ihr Lieder, die keiner von euch kann.', 'gl+11']]);
S('euro', { j: [2002, 2002], a: [10, 100], o: 'bude', w: ['nachbar'], p: 1 }, 'Der Euro is da. {nachbar} rechnet alles um und wird dabei immer blasser. „Vier Mark für ne Currywurst!“', [
  ['Auch alles umrechnen', 'Du machst dat noch bis 2019.', 'kl+2 gl-2'],
  ['Nen Starterkit aufheben', 'In der Schublade, neben dem Kaugummi vom Amerikaner.', 'mk+5 gl+3']]);
S('internet', { j: [1998, 2008], a: [12, 80], o: 'kueche', w: ['nachbar'], p: 1 }, 'Du hast Internet! Et piept, et knarzt, und keiner darf telefonieren. {nachbar} fragt, ob man da auch Tauben kaufen kann.', [
  ['Ne eigene Firma gründen', 'klug', 'Taubenbedarf im Versand. Du hast Kunden in Belgien! BELGIEN!', 'mk+300 kl+4 ru+6 gl+8', 'Du bestellst aus Versehen vierhundert Taubenringe. Hast du Tauben? Nein.', 'mk-30 gl+2'],
  ['Alte Schulfreunde suchen', 'Der Dicke is getz dünn und der Dünne Bürgermeister.', 'gl+7']]);
S('opelende', { j: [2014, 2014], a: [16, 100], o: 'zeche', w: ['freund'], p: 1 }, 'Dezember 2014. Bei Opel läuft der letzte Wagen vom Band. {freund} steht am Tor. „Erst die Kohle, dann dat Auto. Wat nehmen se uns als Nächstes? Die Currywurst?“', [
  ['„Dann machen wir wat Neues. Wie immer.“', 'Auf dem Gelände entstehen Labore und Büros. {freund} fragt, ob die auch ne Kantine haben.', 'gl+4 mu+3 -job.opel b.freund+5'],
  ['Noch einmal durchs Werk gehen', 'Jemand hat „Danke“ an die Wand geschrieben. Du schreibst „Bitte“ drunter.', 'gl-5 -job.opel ru+4']]);
S('prosper', { j: [2018, 2018], a: [6, 100], o: 'zeche', w: ['nachbar'], p: 1 }, '21. Dezember 2018. In Bottrop holen sie dat letzte Stück Kohle aus dem Ruhrgebiet hoch. Im ganzen Pott läuten die Glocken. In deiner Familie hat alles damit angefangen.', [
  ['Die alte Grubenlampe anzünden', 'Sie brennt noch. Natürlich brennt sie noch.', 'gl+8 F.lampe'],
  ['Den Kindern erzählen, wer {ahn} war', 'Sie legen ihre Handys weg. Alle. Gleichzeitig.', 'gl+12 b.kind+8', s => s.gen > 0]]);
S('corona', { j: [2020, 2020], a: [6, 100], o: 'kueche', w: ['nachbar'], p: 1 }, '2020. Alle sollen zu Hause bleiben. Dat Klopapier is alle. {nachbar} ruft vom Balkon: „Wir ham den Steckrübenwinter überstanden!“ – „Du bist 1961 geboren, {nachbar}!“', [
  ['Balkonkonzert', 'Du spielst Mundharmonika, {nachbar} den Kochtopf. Nach drei Wochen bittet die Straße um Gnade.', 'gl+9 ru+5'],
  ['Für die Alten einkaufen', 'Du kennst getz jede Klingel im Haus und jede Lieblingswurst.', 'ru+10 gl+6']]);
// --- Zukunft, frei erfunden ---
S('zukunft1', { j: [2030, 2045], a: [10, 100], o: 'zukunft', w: ['nachbar'], p: 1 }, 'Die Stadt pumpt warmes Wasser aus den alten Stollen und heizt damit halb Bochum. „Jetzt wärmt uns die Zeche schon wieder“, sagt {nachbar}. „Ganz ohne Kohle.“', [
  ['Da mitarbeiten', 'Du fährst ein. Wie früher in der Familie. Nur dat der Aufzug getz spricht. Auf Ruhrdeutsch, gegen Aufpreis.', 'jobweg job.energie gl+12'],
  ['Alte Grubenkarten aus der Familienkiste spenden', 'Auf Karte sieben is ein Stollen, den keiner mehr kannte. Er kriegt euren Namen.', 'ru+14 gl+10']]);
S('zukunft2', { j: [2046, 2070], a: [10, 100], o: 'zukunft', w: ['nachbar'], p: 1 }, 'Der neue Pflegeroboter heißt „Omma 3000“. Er kocht Suppe, sagt „Kind, iss wat!“ und erzählt ne Geschichte mit nem Zirkusbär. Woher weiß der dat?', [
  ['Nachforschen', 'klug', 'Jemand hat alte Familienbriefe eingelesen. Deine. Irgendwo da drin is noch wat von ihr.', 'gl+16 kl+3', 'Er sagt: „Dat bleibt mein Geheimnis.“ Genau wie dat Original.', 'gl+9'],
  ['Mitessen', 'Et fehlt eine Zutat. Du weißt, welche.', 'gl+10']]);
S('zukunft3', { j: [2071, 2200], a: [14, 100], o: 'zukunft', w: ['nachbar'], r: 25 }, 'Auf dem Mond wird gebohrt, und die suchen Leute. In der Anzeige steht: „Erfahrung im Bergbau erwünscht.“ In deiner Familie sind dat fast zweihundert Jahre.', [
  ['Bewerben', 'mut', '„Glück auf“, funkst du aus der Kapsel. „Glück auf“, funkt Bochum zurück.', 'jobweg job.energie mu+8 ru+20 gl+18 mk+300', 'Höhenangst. Ausgerechnet. In der Familie sind alle nur runter gefahren.', 'gl-2 ch+2'],
  ['Hierbleiben und hochgucken', 'Der Mond hat getz ein kleines Licht. Von hier unten sieht et aus wie ne Grubenlampe.', 'gl+8']]);

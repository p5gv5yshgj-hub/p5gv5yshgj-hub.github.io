// Szenen: Liebe, Familie, Freunde, Arbeit, Alltag, Alter
// --- Liebe ---
S('kirmes', { a: [18, 34], o: 'kirmes', w: ['neu'], p: 1, r: 2, c: s => !s.fig.partner }, 'Kirmes! Zwischen Bratwurst und Kettenkarussell steht {neu}, lacht über irgendwat und hat Zuckerwatte im Gesicht. Und getz guckt «er|sie» dich an.', [
  ['„Du hast da wat. Überall.“', 'charme', '{neu} lacht, bis die Zuckerwatte runterfällt. Ihr fahrt siebenmal Karussell. Dir is schlecht und du bist verliebt.', 'liebe gl+14 ch+3 m.partner:zuckerwatte', '„Danke, Sherlock.“ Und weg is «er|sie». Du kaufst dir selber Zuckerwatte.', 'gl-5 ch+2'],
  ['Am Schießstand ne Rose schießen', 'kraft', 'Drei Schuss, eine Rose. {neu} steckt sie sich an. „Und getz?“ Und getz weißt du auch nich, aber et wird schön.', 'liebe gl+12 mu+2 m.partner:rose', 'Du triffst den Budenbesitzer. Er wirkt nich amüsiert. {neu} schon, aber geht trotzdem weiter.', 'gl-3 mk-3'],
  ['Weitergehen', 'Du drehst dich noch dreimal um. Beim dritten Mal is «er|sie» weg.', 'gl-4']]);
S('tanzen', { a: [19, 45], o: 'kneipe', w: ['neu'], r: 3, g: 2, c: s => !s.fig.partner }, 'Tanzabend im Saal. Die Kapelle spielt schief, aber laut. {neu} sitzt allein am Rand und wippt mit dem Fuß.', [
  ['Auffordern', 'charme', 'Du trittst «ihm|ihr» viermal aufe Füße. „Dat war schrecklich“, sagt {neu}. „Nochma?“', 'liebe gl+12 m.partner:fuesse', '„Ich hab Holzbein“, sagt {neu}. Und tanzt fünf Minuten später mit nem andern.', 'gl-5'],
  ['Zwei Bier holen und danebensetzen', 'Ihr redet, bis der Wirt die Stühle hochstellt. Einfach so.', 'liebe gl+9 mk-2 m.partner:geredet'],
  ['Selber sitzen bleiben', 'Du wippst auch. Drei Meter weiter. Et bleibt beim Wippen.', 'gl-3']]);
S('verlobung', { a: [19, 60], o: 'garten', w: ['partner'], p: 1, r: 2, c: s => s.fig.partner && !s.hat('verheiratet') && s.bez('partner') > 40 }, '{partner} und du sitzt auf ner Bank und guckt auf die Halde. Der Himmel glüht rot vom Hochofen. Romantischer wird et hier nich.', [
  ['Nen Antrag machen', 'Du hast keinen Ring, nur ne Unterlegscheibe. {partner} trägt sie fünfzig Jahre lang. „Ja, du Döskopp!“', 'heirat gl+18 m.partner:scheibe'],
  ['Erst sparen, dann richtig fragen', 'Ein ganzes Jahr Stullen statt Wurst. Der Ring is klein, aber echt.', 'heirat gl+14 mk-40 m.partner:ring', s => s.geld >= 40 * s.fak],
  ['Noch warten', '„Worauf denn?“, fragt {partner}. Gute Frage.', 'b.partner-12']]);
S('kindkommt', { a: [20, 44], o: 'kueche', w: ['partner'], p: 1, r: 2, g: 3, c: s => s.hat('verheiratet') && s.fig.partner && s.kinder.length < 5 && s.wurf < [0.75, 0.6, 0.4, 0.22, 0.1][s.kinder.length] }, '{partner} stellt dir die Suppe hin, setzt sich und grinst komisch. „Wir brauchen bald nen Teller mehr.“', [
  ['Vor Freude durche ganze Straße rennen', 'Barfuß. Im Regen. Die Nachbarn wissen et vor der Schwiegermutter.', 'kind gl+16 b.partner+12'],
  ['Sofort anfangen, ne Wiege zu bauen', 'Sie wackelt. Dat soll sie ja auch, sagst du.', 'kind gl+12 b.partner+10 kr+2'],
  ['Rechnen, ob dat Geld reicht', 'Et reicht nich. Et hat noch nie gereicht. Et wird trotzdem gehen.', 'kind gl+4 kl+2 b.partner-3']]);
S('erziehung1', { k: [3, 7], a: [20, 70], o: 'kueche', w: ['kind'], r: 4, g: 2 }, '{kind} hat mit Kohle die ganze Küchenwand bemalt. Et soll wohl dich darstellen. Du hast darauf drei Beine.', [
  ['Lachen und danebenmalen', 'Jetzt hat die Wand ne ganze Familie. Ihr streicht sie nie wieder über.', 'b.kind+15 gl+7 z.lieb m.kind:wand'],
  ['Schrubben lassen', '{kind} schrubbt und schmollt. Die Wand is sauber. Irgendwie schade.', 'b.kind-6 z.streng'],
  ['„Frag deine Mutter|frag deinen Vatter.“', 'Du gehst zur Schicht. {kind} wartet noch ne Weile anner Tür.', 'b.kind-8 z.weg']]);
SZENEN[SZENEN.length - 1].antw[2][0] = '„Klär dat mit {partner}, ich muss los.“';
S('erziehung2', { k: [8, 12], a: [25, 75], o: 'schule', w: ['kind', 'lehrer2'], r: 4, g: 2 }, 'Du musst inne Schule. {kind} hat sich geprügelt. „Der hat gesagt, wir wärn arme Schlucker!“', [
  ['„Hast du gewonnen?“', '{kind} grinst mit Zahnlücke. Der Lehrer hustet. Zu Hause gibt et trotzdem Abwasch.', 'b.kind+12 z.lieb m.kind:pruegelei'],
  ['Eine Woche Stubenarrest', '„Wir hauen nich. Wir sind besser als dat.“ {kind} versteht et. In ungefähr zwanzig Jahren.', 'b.kind-6 z.streng kl+1'],
  ['Beide Kinder zum Eis einladen', 'charme', 'Nach zwei Kugeln sind die beiden beste Freunde. Der Lehrer will wissen, wie du dat machst.', 'b.kind+14 ru+4 z.lieb mk-2', 'Sie prügeln sich ums Eis.', 'gl+2 mk-2 z.lieb']]);
S('kindberuf', { k: [14, 15], a: [28, 85], o: 'kueche', w: ['kind'], p: 1, r: 1 }, '{kind} is fertig mit der Schule und guckt dich an. So wie du damals deinen Vatter angeguckt hast. „Wat soll ich denn getz machen?“', [
  ['„Mach weiter Schule. Ich zahl dat.“', '{kind} kriegt den Mund nich zu. Du auch nich, als du die Rechnung siehst.', 'z.schule b.kind+15 mk-60 gl+5 m.kind:schule', s => s.geld >= 60 * s.fak],
  ['„Dat, wat ich auch gemacht hab.“', '{kind} nickt. Du weißt nich, ob dat Freude is oder Gehorsam.', 'z.erbe b.kind+3'],
  ['„Dat, worauf du Lust hast.“', '{kind} umarmt dich. Einfach so. In dem Alter!', 'z.frei b.kind+18 gl+8 m.kind:frei'],
  ['„Hauptsache, et bringt Geld.“', '„Du klingst wie Oppa“, sagt {kind}.', 'z.geld b.kind-4']]);
S('kindstreit', { k: [16, 24], a: [30, 90], o: 'kueche', w: ['kind'], r: 5 }, '{kind} knallt die Tür. „Du verstehst mich überhaupt nich!“ Dat Bild vonner Omma fällt vonner Wand.', [
  ['Hinterhergehen und zuhören', 'Ihr sitzt bis Mitternacht aufe Treppe. Du sagst kaum wat. Genau dat war et.', 'b.kind+18 gl+5 m.kind:treppe'],
  ['„Solange du deine Füße unter meinen Tisch stellst!“', 'Du hörst dich reden und erschrickst. Dat war Wort für Wort dein Vatter.', 'b.kind-15 m.kind:tisch'],
  ['Schweigend dat Bild wieder aufhängen', 'Am Morgen liegt n Zettel daneben: „’tschuldigung.“ Du hebst ihn auf, bis du alt bist.', 'b.kind+6 gl+3']]);
S('ehekrach', { a: [24, 80], o: 'kueche', w: ['partner'], r: 5, c: s => s.hat('verheiratet') }, '{partner} hat gekocht, du kommst zwei Stunden zu spät. Die Suppe is kalt. Die Stimmung auch.', [
  ['Ehrlich sagen, wo du warst', 'Inne Kneipe, mit den Kollegen. {partner} schweigt. Dann: „Nächstes Mal nimmste mich mit.“', 'b.partner+6'],
  ['„Überstunden!“', 'charme', '„Du armer Schatz.“ Du isst die kalte Suppe und fühlst dich schäbig.', 'gl-4', '„Komisch. Dein Kollege war grad hier und hat dich gesucht.“ Au Backe.', 'b.partner-18 m.partner:gelogen'],
  ['Kalte Suppe loben und spülen', '{partner} beobachtet dich misstrauisch. Dann grinsen.', 'b.partner+12 gl+3']]);
S('trennung', { a: [25, 75], o: 'kueche', w: ['partner'], p: 1, r: 4, e: 1, c: s => s.fig.partner && s.bez('partner') < 22 }, '{partner} hat den Koffer gepackt. Er steht einfach da, mitten inne Küche. „So geht dat nich mehr.“', [
  ['„Bleib. Ich änder dat.“', 'charme', 'Der Koffer kommt wieder aufen Schrank. Für den Anfang. Getz musst du liefern.', 'b.partner+30 gl+3 m.partner:koffer', '„Dat hast du schon ma gesagt.“ Die Tür geht leise zu. Leise is schlimmer.', 'trennung gl-22'],
  ['Gehen lassen', 'Du trägst sogar den Koffer. Zum Abschied gebt ihr euch die Hand. Verrückt, eigentlich.', 'trennung gl-15 ch+2']]);
S('silberhochzeit', { a: [44, 90], o: 'kneipe', w: ['partner'], p: 1, c: s => s.fig.partner && s.hat('verheiratet') && s.jahr - s.f.verheiratet >= 25 }, '25 Jahre verheiratet! Der ganze Saal klopft auf die Tische: „Rede! Rede!“', [
  ['Die Wahrheit sagen', '„Schön war et. Schwer war et. Und nochma würd ich et genauso machen.“ {partner} muss sich setzen.', 'b.partner+20 gl+12 ru+4'],
  ['Nen Witz machen', '„Für Mord kriegste weniger.“ Der Saal grölt. {partner} auch. Zum Glück.', 'ch+4 gl+8 b.partner+5'],
  ['Nur anstoßen und {partner} zum Tanz holen', 'Du trittst immer noch aufe Füße. Alles wie früher.', 'b.partner+15 gl+12']]);
S('partnertod', { a: [20, 100], o: 'friedhof', w: [], e: 1, p: 1, r: 1, c: s => s.ebenTot('partner') }, '{tot} is nich mehr da. Die zweite Tasse steht noch auf dem Tisch. Du kriegst et nich hin, sie wegzuräumen.', [
  ['Die Tasse stehen lassen', 'Sie steht da noch viele Jahre. Keiner darf sie anfassen.', 'gl-20'],
  ['Die Familie zusammenrufen', 'Alle kommen. Et is eng, et is laut, et tut weh und et hilft.', 'gl-12 ch+2'],
  ['Weitermachen, Schicht is Schicht', 'Die Arbeit hört nich auf. Abends im Dunkeln schon.', 'gl-18 lei+8']]);
S('enkel', { a: [40, 100], o: 'kueche', w: ['kind'], p: 1, r: 9, k: [20, 45], enkel: 1 }, '{kind} legt dir ein kleines Bündel in den Arm. Et guckt dich an. Genau der Blick, den Omma immer beschrieben hat.', [
  ['„Wat für ein Dickkopf. Ganz die Familie.“', 'Dat Baby packt deinen Finger und lässt nich los.', 'gl+18 b.kind+10'],
  ['Die Geschichte vom Zirkusbär erzählen', 'Et versteht kein Wort. Et hört trotzdem zu.', 'gl+16 b.kind+8'],
  ['Heimlich weinen', 'Du sagst, dat is der Kohlenstaub. Et liegt hier seit Jahren kein Kohlenstaub.', 'gl+20']]);
// --- Freunde und Feinde ---
S('kneipe1', { a: [18, 85], o: 'kneipe', w: ['freund'], r: 6 }, 'Feierabend. {freund} schiebt dir ein Pils rüber und guckt ins Glas. „Sach ma ehrlich: Hättest du gedacht, dat wir so werden?“', [
  ['„Nee. Schlimmer.“', 'Ihr lacht, bis der Wirt euch rausschmeißt. Um halb drei.', 'b.freund+10 gl+8 ge-1'],
  ['„Ich wollt immer mehr.“', '{freund} nickt lange. „Dann hol et dir. Ich halt dir die Leiter.“', 'mu+4 b.freund+6'],
  ['Alte Geschichten erzählen', 'Die mit den Äpfeln. Immer die mit den Äpfeln.', 'b.freund+8 gl+5']]);
S('freundsteiger', { a: [28, 50], o: 'arbeit', w: ['freund'], p: 1, c: s => s.hat('verpfiffen') && !!s.job }, 'Der neue Vorgesetzte stellt sich vor. Du kennst den Gang. Du kennst den Blick. Et is {freund}. „Na“, sagt {freund} leise. „Isst du immer noch gern Äpfel?“', [
  ['Dich nach all den Jahren entschuldigen', '„Zehn Schläge waren dat“, sagt {freund}. „Ich hab jeden gezählt.“ Lange Pause. „Is gut. Komm, an die Arbeit.“', 'b.freund+35 m.freund:entschuldigt gl+5 -f.verpfiffen'],
  ['So tun, als wär nix', 'Du kriegst die Schicht, die keiner will. Monatelang.', 'b.freund-10 lei-15 gl-8'],
  ['Zurückfragen: „Und du? Klaust du immer noch?“', 'charme', '{freund} versucht, ernst zu bleiben. Et klappt nich.', 'b.freund+25 ch+3 -f.verpfiffen', '{freund} schreibt wat in ein kleines Buch. Dein Name steht da jetzt drin.', 'b.freund-12 lei-20']]);
S('freundhilft', { a: [26, 60], o: 'arbeit', w: ['freund'], p: 1, c: s => s.hat('gedeckt') && !!s.job }, '{freund} nimmt dich zur Seite. „Die suchen einen für nen besseren Posten. Ich hab deinen Namen gesagt.“ Und dann: „Zehn Schläge haste ma für mich kassiert. Ich vergess sowat nich.“', [
  ['Annehmen', 'Am Montag hast du neue Verantwortung und nen besseren Haken inne Kaue.', 'stufe+1 b.freund+10 gl+10'],
  ['„Nimm du den Posten.“', '{freund} wird rot. „Du bist echt nich ganz dicht.“ Aber {freund} nimmt ihn, und du hast nen Freund ganz oben.', 'b.freund+25 lei+20 ru+6']]);
S('freundgeld', { a: [25, 65], o: 'kueche', w: ['freund'], r: 12 }, '{freund} steht nachts vor der Tür. Die Mütze inne Hand. „Ich brauch Geld. Frag nich.“', [
  ['Geben, ohne zu fragen', '{freund} drückt dich so fest, dat wat knackt.', 'mk-40 b.freund+22 m.freund:geld', s => s.geld >= 40 * s.fak],
  ['Fragen', 'Karten. Et waren Karten. Ihr geht zusammen zum Wirt und regelt dat. Er spielt nie wieder.', 'b.freund+12 ch+4 mk-10'],
  ['„Ich hab selber nix.“', '{freund} nickt und geht in den Regen. Et dauert lange, bis er wieder klopft.', 'b.freund-18 m.freund:abgewiesen']]);
S('protzangebot', { a: [28, 52], o: 'villa', w: ['rivale'], p: 1 }, 'Einladung in die Villa von {rivale}. Teppiche, so dick, dat du deine Schuhe suchst. „Ich brauche jemanden, der mir erzählt, wat die Leute so reden. Diskret. Gut bezahlt.“', [
  ['Annehmen', 'Der Umschlag is dick. Du kaufst ne neue Jacke. In der Kneipe wird et leise, wenn du reinkommst.', 'mk+150 ru-22 f.spitzel b.rivale+15 gl-6 F.spitzel'],
  ['Ablehnen', '„Ich bin keine Nummer am Haken.“ Du findest sogar allein raus aus der Villa. Nach dem dritten Versuch.', 'mu+6 ru+8 b.rivale-10'],
  ['Annehmen und Quatsch erzählen', 'klug', 'Laut deinen Berichten redet die Belegschaft nur über Tauben. {rivale} lässt nen Taubenexperten kommen.', 'mk+80 ch+5 gl+8 f.quatsch', 'Er merkt et nach drei Wochen. „Tauben, ja?“ Dat gibt Ärger auf der Arbeit.', 'mk+20 lei-20 b.rivale-20']]);
S('spitzelraus', { a: [30, 65], o: 'kneipe', w: ['freund'], p: 1, c: s => s.hat('spitzel') && s.wurf < .4 }, 'Die Kneipentür geht auf, und alle drehen sich um. Auf dem Tresen liegt ein Zettel. Deine Handschrift. {freund} schiebt ihn dir rüber. „Sag mir, dat dat nich wahr is.“', [
  ['Alles zugeben', 'Keiner sagt wat. {freund} legt Geld für dein Bier hin und geht. Dat Bier bleibt stehen.', 'ru-25 b.freund-30 gl-15 mu+4 m.freund:spitzel'],
  ['„Dat is gefälscht!“', 'charme', 'Sie glauben dir. Die meisten. {freund} guckt weg.', 'b.freund-15 gl-8', 'Der Wirt hängt den Zettel über den Tresen. Er hängt da noch, wenn du tot bist.', 'ru-40 b.freund-40 F.spitzel_bekannt m.freund:spitzel']]);
S('protzalt', { a: [60, 90], o: 'park', w: ['rivale'], p: 1, c: s => s.gen === 0 }, 'Auf der Bank im Park sitzt {rivale}. Alt, allein, die Lackschuhe rissig. Früher hättest du gelacht. Er rückt ein Stück.', [
  ['Dich dazusetzen', 'Ihr schweigt ne halbe Stunde. „Dat mit der Nummer am Haken“, sagt er dann. „Dat war gemein.“ Sechzig Jahre hat er dafür gebraucht.', 'b.rivale+40 gl+12 m.rivale:bank'],
  ['Murmeln aus der Tasche holen', 'Er weint und spielt und schummelt. Alles wie früher.', 'b.rivale+50 gl+16', s => s.erinnert('rivale', 'murmeln')],
  ['„Is da nass?“ Und weitergehen', 'Befriedigend. Drei Schritte lang.', 'gl-2 b.rivale-10']]);
// --- Arbeit ---
S('unfall', { a: [16, 60], o: 'untertage', w: ['freund'], e: 1, r: 14, p: 1, c: s => s.job === 'zeche' && s.jahr < 2018 && s.wurf < .13 }, 'Dat Geräusch kennt jeder unter Tage: erst Knistern, dann nix. Dann kommt der Berg runter. Als der Staub sich legt, ruft jemand. Et is {freund}. Hinter dir is der Weg nach draußen noch offen.', [
  ['Zurück und graben', 'kraft', 'Du gräbst mit bloßen Händen. Vier Stunden. Als ihr zusammen aus dem Korb steigt, nimmt der ganze Hof die Mützen ab.', 'mu+12 ru+25 b.freund+45 ge-10 lunge+4 m.freund:gerettet F.held', 'Der Berg is schneller. Dich ziehen sie raus. {freund} nich.', 'tot.freund ge-25 gl-30 mu+8 ru+12 lunge+5'],
  ['Hilfe holen', .6, 'Du rennst, wie du nie gerannt bist. Die Grubenwehr kommt rechtzeitig. Gerade so.', 'b.freund+15 kl+3 ge-4 m.freund:hilfe', 'Die Grubenwehr kommt eine Stunde zu spät. Diese Stunde trägst du mit dir rum.', 'tot.freund gl-30']]);
S('erfindung', { a: [22, 60], o: 'arbeit', w: ['chef'], c: s => !!s.job }, 'Du hast ne Idee, wie dat auf der Arbeit alles schneller und sicherer geht. Du hast sie auf ne Butterbrottüte gezeichnet.', [
  ['Dem Chef zeigen', 'klug', '„Donnerwetter“, sagt er. Drei Monate später machen et alle so. Auf dem Schild steht sein Name. Aber auf deinem Lohnzettel steht mehr.', 'lei+30 mk+40 kl+3 ru+4', '„Und wo is die Stulle?“ Er hat die Tüte falsch rum gehalten.', 'lei+4 gl-3'],
  ['Et selber anmelden', 'klug', 'Der Beamte stempelt. Du hast ein Patent! Auf ne Butterbrottüte. Et bringt jahrelang wat ein.', 'mk+200 ru+8 gl+10', 'Hat einer aus Essen schon 1887 angemeldet. Typisch Essen.', 'mk-10 gl-3'],
  ['Einfach machen und keinem sagen', 'Deine Truppe is jeden Tag ne halbe Stunde eher fertig. Ihr spielt Skat.', 'gl+6 b.freund+4']]);
S('chefungerecht', { a: [18, 62], o: 'arbeit', w: ['chef'], r: 8, c: s => !!s.job }, 'Der Chef kürzt deinem jüngsten Kollegen den Lohn. Für nen Fehler, den er selber gemacht hat. Alle gucken auf ihre Schuhe.', [
  ['Den Mund aufmachen', 'mut', '„Dat waren Sie, Chef.“ Stille. Er räuspert sich und nimmt et zurück. Der Kleine guckt dich an, als wärst du zwei Meter groß.', 'ru+12 mu+5 lei-5 f.kollegen', 'Getz kürzt er euch beiden den Lohn. Der Kleine bringt dir am nächsten Tag Kuchen.', 'ru+9 mu+3 lei-12 mk-10'],
  ['Heimlich für den Kleinen sammeln', 'Die Mütze geht rum. Am Ende hat er mehr als vorher.', 'ru+8 ch+4 mk-5'],
  ['Schuhe angucken', 'Et sind gute Schuhe. Du siehst sie dir heute sehr genau an.', 'gl-7 lei+4']]);
S('neuerkollege', { a: [30, 64], o: 'arbeit', w: ['chef'], r: 12, c: s => !!s.job }, 'Der Neue is siebzehn, zittert und hat sein Butterbrot vergessen. Du warst auch ma so.', [
  ['Deine Stulle teilen', '„Leberwurst. Dat Wichtigste im Beruf.“ Er lernt schnell. Jahre später grüßt er dich als Erster.', 'ru+6 gl+5 lei+6'],
  ['Ihn dat „Augenmaß“ holen schicken', 'Er sucht drei Stunden. Dann bringt er dir nen Eimer. „Hier. Selbst vermessen.“ Aus dem wird wat.', 'gl+7 ch+2'],
  ['Hart rannehmen', '„Hier wird nich gezittert.“ Er zittert nich mehr. Er redet auch nich mehr mit dir.', 'lei+8 ru-3']]);
S('bergschule', { j: [1890, 1975], a: [22, 38], o: 'zeche', w: ['chef'], p: 1, c: s => s.job === 'zeche' && s.mann && !s.hat('bergschule') && s.ich.klug >= 48 }, 'Der Betriebsführer winkt dich ran. „Sie können lesen, rechnen und den Mund halten. Ham Se ma an die Bergschule gedacht? Zwei Jahre, abends, nach der Schicht.“', [
  ['Machen!', 'klug', 'Zwei Jahre Formeln im Halbschlaf. Dann hältst du den Schein inne Hand. Steiger kannst du getz werden, kein Mensch kann dir dat mehr nehmen.', 'f.bergschule kl+8 gl+8 ge-4 ru+6', 'Du schläfst über der Prüfung ein. Wörtlich. Auf dem Papier is ein Abdruck von deiner Nase.', 'kl+4 gl-8 ge-3'],
  ['„Ich bleib bei meinen Leuten.“', 'Die Kumpel klopfen dir auf die Schulter. Abends guckst du trotzdem länger anne Decke.', 'ru+8 b.freund+6 gl-2']]);
S('eigenerladen', { a: [26, 55], o: 'laden', w: ['partner'], p: 1, c: s => s.job === 'laden' && s.stufe >= 1 && !s.hat('selbst') }, 'Anner Ecke steht ein Ladenlokal leer. Du stehst davor und siehst schon dein Schild hängen. {partner} sagt: „Wenn nich getz, wann dann?“', [
  ['Alles auf eine Karte setzen', 'mut', 'Am ersten Tag kommen drei Leute. Am zweiten dreißig. Omma hätt gesagt: „Hab ich doch gewusst.“', 'mk-120 stufe+2 f.selbst gl+14 mu+5', 'Nach einem Jahr is Schluss. Du hast viel gelernt und wenig übrig.', 'mk-150 gl-14 kl+5', s => s.geld >= 120 * s.fak],
  ['Klein anfangen, vom Fenster aus', 'Ne Trinkhalle! Bier, Bonbons, Zeitung, Neuigkeiten. Vor allem Neuigkeiten.', 'mk-30 stufe+1 f.selbst f.bude ch+5 ru+8'],
  ['Zu riskant', 'Ein halbes Jahr später macht da einer auf. Mit deiner Idee. Er is getz dick.', 'gl-7']]);
SZENEN[SZENEN.length - 1].t = 'Anner Ecke steht ein Ladenlokal leer. Du stehst davor und siehst schon dein Schild hängen. „Wenn nich getz, wann dann?“, denkst du.';
SZENEN[SZENEN.length - 1].w = ['chef'];
S('lunge', { a: [38, 75], o: 'arzt', w: ['arzt'], e: 1, p: 1, c: s => s.lunge > 26 && !s.hat('silikose') }, 'Der Knappschaftsarzt hört lange zu. Nich dir, deiner Lunge. „Staublunge“, sagt er dann. „Wenn Sie so weitermachen, ham Se noch zehn Jahre. Vielleicht.“', [
  ['Aufhören und wat anderes suchen', 'Du gibst deinen Haken ab. Vierzig Jahre hing da deine Kluft. Der Haken pendelt noch.', 'f.silikose lunge-8 jobweg gl-12 ge+6 mk+60'],
  ['Weitermachen, die Familie braucht dat Geld', 'Du sagst zu Hause, der Arzt wär zufrieden gewesen.', 'f.silikose gl-8 F.staublunge'],
  ['Nur noch über Tage arbeiten', 'Weniger Geld, mehr Himmel. Du merkst, wie viel Himmel et gibt.', 'f.silikose f.uebertage lunge-5 gl+2 lei-10']]);
S('rente', { a: [63, 67], o: 'arbeit', w: ['chef', 'freund'], p: 1, c: s => !!s.job && s.jahr >= 1916 }, 'Letzter Arbeitstag. Et gibt nen Präsentkorb, ne Rede und nen Händedruck. In deinem Kopf hörst du schon morgen früh um vier den Wecker, den du nich mehr brauchst.', [
  ['Ne Runde für alle', 'Um elf Uhr morgens. Et war dat beste Bier deines Lebens.', 'jobweg f.rente gl+14 ru+6 mk-10'],
  ['Allein noch ma durch alles durchgehen', 'Du streichst mit der Hand über die alte Bank. „Mach et gut“, sagst du. Keiner hat et gehört.', 'jobweg f.rente gl+4'],
  ['Noch zwei Jahre dranhängen', '„Sie sind ja verrückt!“, sagt der Chef. Ja. Aber pünktlich.', 'lei+10 ge-6 mk+40']]);
S('rentealltag', { a: [64, 100], o: 'garten', w: ['partner'], r: 5, c: s => !s.job }, 'Rente. Du hast den Zaun gestrichen. Zweimal. Du hast den Nachbarn erklärt, wie man richtig parkt. {partner} sagt: „Such dir ne Aufgabe. Bitte.“', [
  ['Schrebergarten', 'Deine Tomaten sind die dicksten der Anlage. Du misst jeden Morgen nach.', 'gl+10 ge+5 mk-8'],
  ['Den Kindern vonner Straße Skat beibringen', 'Nach einem Monat verlierst du gegen ne Achtjährige. Du warst nie stolzer.', 'gl+9 ru+6 ch+2'],
  ['Am Fenster sitzen, Kissen drunter', 'Du weißt alles. Von jedem. Die Polizei fragt erst dich.', 'gl+5 ru+3 kl+2']]);
// --- Alltag, wiederholbar ---
S('fund', { a: [12, 90], o: 'strasse', w: [], r: 15 }, 'Auf der Straße liegt ne Geldbörse. Dick. Kein Mensch weit und breit. Nur ne Taube, und die guckt.', [
  ['Zurückbringen', 'Sie gehört der Witwe vonner Ecke. Dat war ihr Geld für den ganzen Monat. Ab getz kriegst du jeden Sonntag Kuchen.', 'ru+8 gl+6'],
  ['Behalten', 'Et is viel Geld. Am Sonntag siehst du die Witwe vonner Ecke in alle Gullys gucken.', 'mk+35 gl-8'],
  ['Zurückbringen und Finderlohn verhandeln', 'charme', '„Frech!“, sagt die Witwe. Und gibt dir wat, weil sie lachen muss.', 'mk+8 ru+3 ch+3', 'Sie erzählt et rum. Der Bäcker nennt dich „Finderlohn“.', 'mk+4 ru-5']]);
S('lotterie', { a: [18, 95], o: 'bude', w: [], r: 10 }, 'Anner Bude hängt ein Zettel: „Heute Glückstag! Lose!“ Der Budenbesitzer zwinkert. Er zwinkert immer. Er hat wat am Auge.', [
  ['Eins kaufen', .12, 'GEWONNEN! Du liest den Zettel elfmal. Der Budenbesitzer zwinkert mit beiden Augen.', 'mk+250 gl+18', 'Niete. Aber mit Bild drauf.', 'mk-3 gl-1'],
  ['Fünf kaufen', .3, 'Viermal nix, einmal ein ordentlicher Batzen!', 'mk+90 gl+12', 'Fünf Nieten. Du tapezierst damit dat Klo.', 'mk-15 gl-3'],
  ['Lieber ne gemischte Tüte', 'Saure Gurken, Lakritz, Brausepulver. Dat is der wahre Hauptgewinn.', 'mk-1 gl+4']]);
S('nachbarstreit', { a: [25, 95], o: 'siedlung', w: ['nachbar'], r: 9 }, 'Nachbar {nachbar} hat seine Hecke geschnitten. Auf deiner Seite. Schief. „Dat is Kunst“, sagt er.', [
  ['Nachts seine Seite schief schneiden', 'Dat geht drei Jahre so. Am Ende sieht die Hecke aus wie ein Kamel. Leute kommen extra gucken.', 'gl+7 b.nachbar+4 ch+2'],
  ['Mit Bier rübergehen', 'Nach dem dritten Pils findest du et auch Kunst.', 'b.nachbar+14 gl+5'],
  ['Zum Schiedsmann', 'Du gewinnst. Vier Zentimeter Hecke. Gegrüßt wird nich mehr.', 'b.nachbar-20 mk-6 gl-2']]);
S('taubenrennen', { j: [1900, 2015], a: [18, 85], o: 'garten', w: ['freund'], r: 7, g: 1 }, 'Preisflug! Alle starren in den Himmel, die Stoppuhr inne Hand. Deine Taube is die Erste am Horizont. Dann setzt sie sich aufs Nachbardach. Und putzt sich.', [
  ['Mit Erbsen klappern', .5, 'Sie guckt. Sie überlegt. Sie fliegt! Erster Platz, eine halbe Sekunde vor {freund}.', 'mk+20 ru+6 gl+10 b.freund-2', 'Sie guckt. Sie überlegt. Sie schläft ein.', 'gl-3 ch+1'],
  ['Selber gurren', 'Die ganze Straße sieht dich gurren. Die Taube kommt. Vor Scham, vermutlich.', 'ch+4 ru+3 gl+7'],
  ['Aufs Dach klettern', 'mut', 'Du holst sie runter wie ein Kätzchen. Disqualifiziert, aber Legende.', 'mu+3 ru+7', 'Du rutschst. Der Misthaufen rettet dich. Schon wieder ein Misthaufen.', 'ge-6 gl+2']]);
S('arztcheck', { a: [35, 95], o: 'arzt', w: ['arzt'], r: 8, c: s => s.ich.gesund < 60 }, 'Du bist die Treppe hoch und musstest zweimal anhalten. Dabei hat die Treppe nur sieben Stufen.', [
  ['Zum Arzt gehen', '„Weniger Speck, mehr Schritte.“ Du hältst dich dran. Meistens. Et hilft trotzdem.', 'ge+14 mk-8'],
  ['Auf Ommas Hausmittel setzen', .5, 'Zwiebelsaft, Klosterfrau und drei Tage Bett. Du bist wie neu. Du riechst nur komisch.', 'ge+9', 'Dir is getz zusätzlich schlecht.', 'ge-4'],
  ['Die Treppe is schuld', 'Du beschwerst dich beim Hauswirt über die Treppe.', 'ge-7 gl+1']]);
S('skat', { a: [20, 95], o: 'kneipe', w: ['freund', 'nachbar'], r: 8 }, 'Skatabend. Du hast vier Buben auf der Hand. Vier! {nachbar} reizt trotzdem weiter. {freund} schwitzt.', [
  ['Grand ansagen, eiskalt', .8, 'Du legst die Karten hin wie ein König. {nachbar} muss dat Bier zahlen. Den ganzen Winter.', 'gl+9 ru+4 mk+8', 'Du vergisst zu drücken. Vier Buben, und du verlierst. Dat erzählen sie auf deiner Beerdigung.', 'gl-6 ru-2'],
  ['{freund} gewinnen lassen', '{freund} merkt et. Sagt nix. Zahlt dir die nächste Runde.', 'b.freund+10 gl+3']]);
S('kind_krank', { k: [1, 10], a: [20, 60], o: 'nacht', w: ['kind'], r: 9, e: 1 }, '{kind} hat hohes Fieber und fantasiert. Et is drei Uhr nachts, und der Regen peitscht gegen dat Fenster.', [
  ['Durch den Regen zum Arzt tragen', 'Zwei Kilometer, {kind} unterm Mantel. Der Arzt sagt: „Eine Stunde später …“ Er sagt den Satz nich zu Ende.', 'b.kind+18 ge-4 mk-15 m.kind:regen'],
  ['Am Bett wachen', .85, 'Um sechs is die Stirn wieder kühl. {kind} will Pfannkuchen.', 'b.kind+14 gl+4', 'Et wird nich besser, sondern schlimmer. {kind} überlebt, hört aber seitdem auf einem Ohr schlecht.', 'b.kind+8 gl-10']]);
S('hausbrand', { a: [20, 90], o: 'siedlung', w: ['nachbar'], r: 30, e: 1 }, 'Feuer! Bei Nachbar {nachbar} brennt der Dachstuhl. Er steht im Hemd auf der Straße und schreit: „Die Katze! Die Katze is noch drin!“', [
  ['Rein da', 'mut', 'Du kommst mit angesengten Haaren raus. Und mit ner Katze, die dir nie verzeihen wird.', 'ru+18 mu+8 b.nachbar+40 ge-6 m.nachbar:katze', 'Der Rauch is zu dicht. Du schaffst et gerade so raus. Die Katze saß die ganze Zeit im Apfelbaum.', 'ge-14 ru+12 b.nachbar+25'],
  ['Eimerkette organisieren', 'Du brüllst, alle laufen, dat Haus steht noch. Die Katze kommt um sieben zum Frühstück.', 'ru+14 ch+4 b.nachbar+20'],
  ['Erst ma dat eigene Dach nass machen', 'Vernünftig. {nachbar} hat trotzdem gesehen, wo dein erster Eimer hinging.', 'b.nachbar-15 ru-5']]);
S('verein', { a: [20, 80], o: 'kneipe', w: ['nachbar'], r: 40 }, 'Der Verein sucht nen neuen Vorsitzenden. Alle treten nen Schritt zurück. Du hast geträumt und stehst getz vorne.', [
  ['„Na gut!“', 'Du leitest den Verein mit harter Hand und weichen Brötchen. Nach fünf Jahren habt ihr sogar ne Fahne.', 'ru+14 ch+5 gl+5 f.verein'],
  ['Auch nen Schritt zurücktreten', 'Dabei fällst du über nen Stuhl. Sie wählen dich trotzdem zum Kassenwart.', 'ru+5 kl+2 gl+2'],
  ['{nachbar} vorschlagen', '{nachbar} is ein furchtbarer Vorsitzender. Aber er strahlt.', 'b.nachbar+12 ch+2']]);
S('altwerden', { a: [70, 110], o: 'kueche', w: ['kind'], k: [18, 80], r: 7 }, '{kind} sitzt bei dir inne Küche und spült, obwohl du gesagt hast, du machst dat selber. „Erzähl ma. Wie war dat früher?“', [
  ['Alles erzählen, auch dat Schwere', '{kind} hört auf zu spülen. Dat Wasser wird kalt. Keiner merkt et.', 'b.kind+18 gl+10 m.kind:erzaehlt F.erzaehlt'],
  ['Nur die lustigen Sachen', 'Ihr lacht Tränen. {kind} fragt nich weiter, merkt sich aber die Pause dazwischen.', 'b.kind+10 gl+8'],
  ['„Früher war mehr Staub.“', 'Dat is alles, wat du sagst. Für dich is damit alles gesagt.', 'gl+2 b.kind-2']]);
S('testament', { a: [66, 110], o: 'kueche', w: ['kind'], k: [16, 90], p: 1 }, 'Du sitzt am Küchentisch und schreibst auf, wer wat kriegt. Und ob du dat Geheimnis von Oppa mit reinschreibst. 1889. Der Streik.', [
  ['Die Wahrheit aufschreiben', 'Du schreibst drei Seiten. Und unten drunter: „Er hat et für uns getan.“', 'gl+10 F.wahrheit'],
  ['Et mit ins Grab nehmen', 'Du verbrennst den alten Zettel im Ofen. Er brennt lange für so ein kleines Stück Papier.', 'gl-3 F.verschwiegen']]);
SZENEN[SZENEN.length - 1].c = s => s.hatFam('streikbrecher_geheim') && !s.hatFam('wahrheit') && !s.hatFam('verschwiegen');
S('oppabrief', { a: [20, 90], o: 'kueche', w: ['nachbar'], p: 1, c: s => s.gen > 0 && s.hatFam('verschwiegen') }, 'Beim Aufräumen fällt ne alte Lohntüte aus dem Schrank. Datum: 1889, mitten im großen Streik. Der Name drauf is der von eurem Oppa. Eingefahren, als alle andern gestreikt haben.', [
  ['Weitergraben', 'klug', 'Du findest dat Rezept vom Doktor, gleiches Datum. Fieber, ein Kind. Getz verstehst du et. Schade, dat dir dat nie einer erzählt hat.', 'kl+5 gl+4 F.wahrheit', 'Du findest nix mehr. Nur die Frage bleibt.', 'gl-5'],
  ['Die Tüte wegwerfen', 'Manche Sachen will man nich wissen. Du denkst trotzdem jede Woche dran.', 'gl-4']]);
S('enkelstreik', { a: [16, 60], o: 'kneipe', w: ['nachbar'], p: 1, c: s => s.gen > 0 && (s.hatFam('streikbrecher_bekannt') || s.hatFam('spitzel_bekannt')) }, 'In der Kneipe dreht sich einer um. „Ach, du bist dat. Deine Familie kennt man ja. Verräter, alle miteinander.“', [
  ['„Ich bin ich.“', 'mut', 'Du sagst et so ruhig, dat er sein Bier hinstellt. „Hast recht. Komm, ich geb einen aus.“', 'ru+14 mu+5', 'Er lacht. Alle lachen. Du gehst früh nach Hause.', 'ru-4 gl-8'],
  ['Die ganze Geschichte erzählen', 'Von Fieber, Hunger und zu wenig Geld. Am Ende sagt keiner mehr wat Dummes.', 'ch+5 ru+10'],
  ['Bier ins Gesicht', 'Lecker war dat Bier eh nich.', 'mu+3 ru-3 gl+3']]);
S('heldenkel', { a: [16, 60], o: 'arbeit', w: ['chef'], p: 1, c: s => s.gen > 0 && s.hatFam('held') && !!s.job }, 'Der Alte am Tor hält deine Papiere fest. „Den Namen kenn ich. {ahn} hat ma vier Stunden mit bloßen Händen gegraben.“ Er nimmt die Mütze ab. Vor dir.', [
  ['„Dat vergess ich nie.“', 'An dem Tag gehst du drei Zentimeter größer durchs Tor.', 'ru+10 lei+15 gl+8'],
  ['„Ich mach meinen eigenen Namen.“', '„Genau dat hätt {ahn} auch gesagt.“', 'mu+5 lei+10']]);

// --- Arbeit suchen und aufsteigen (Antworten kommen aus den Regeln) ---
S('jobsuche', { a: [15, 62], o: 'strasse', w: [], p: 1, r: 1, c: s => !s.job && !s.hat('rente') && !(s.alter < 18 && s.hat('gymnasium')) && !s.hat('front2') }, 'Du brauchst Arbeit. An der Litfaßsäule hängen drei Zettel, einer davon sucht nen entlaufenen Dackel. Bleiben die andern.', s => s.jobAngebote());
S('befoerdert', { a: [16, 62], o: 'arbeit', w: ['chef'], p: 1, r: 2, c: s => !!s.job && s.lei >= 75 && s.kannAufsteigen() }, 'Der Chef räuspert sich. Dat macht er sonst nur bei Beerdigungen. „Sie machen dat gut hier. Ich hätt da wat für Sie. Mehr Geld, mehr Ärger.“', [
  ['Annehmen', 'Neues Schild anner Tür, neuer Kaffeepott. Die alten Kollegen salutieren zum Spaß.', 'stufe+1 gl+10 ru+4'],
  ['Mehr Geld raushandeln', 'charme', '„Sie sind ja frech.“ Er schreibt ne höhere Zahl auf.', 'stufe+1 mk+60 gl+12 ch+2', '„Dann eben nich.“ Autsch. Nächstes Mal erst Ja sagen.', 'lei-30 gl-8'],
  ['Ablehnen, du bleibst bei deinen Leuten', 'Er versteht dat nich. Deine Leute schon.', 'ru+10 b.freund+6 lei-25']]);

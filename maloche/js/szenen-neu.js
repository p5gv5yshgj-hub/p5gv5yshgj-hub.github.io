// Varianten für wiederkehrende Momente und mehr Szenen ab 1950.
// V(Original, id, Änderungen, Text, Antworten): gleiche Bedingungen wie dat Original, dat Spiel nimmt immer die, die am längsten nich dran war.
const V = window.V = (von, id, b, t, o) => { const z = SZENEN.find(x => x.id === von); z.gr = von; SZENEN.push({ ...z, ...b, id, t, antw: o, gr: von }); };

V('kindkommt', 'kindkommt2', {}, 'Auf dem Küchentisch steht ein einzelner, winziger Schuh. {partner} rührt sehr unauffällig im Kaffee. Seit fünf Minuten. Da is gar kein Zucker drin.', [
  ['Den zweiten Schuh suchen', 'Du kriechst unterm Tisch rum, bis der Groschen fällt. Du haust dir vor Freude den Kopf an.', 'kind gl+15 b.partner+12'],
  ['„Der passt mir nich.“', '„Nee“, sagt {partner}. „Aber in acht Monaten passt der einem.“', 'kind gl+13 ch+1 b.partner+8'],
  ['Sofort Namen vorschlagen', 'Ihr streitet bis Mitternacht. Am Ende steht auf dem Zettel nur noch „nich Adalbert“.', 'kind gl+12 b.partner+9']]);
V('kindkommt', 'kindkommt3', { o: 'nacht' }, 'Zwei Uhr nachts. {partner} rüttelt dich wach. „Et is so weit.“ – „Wat is so weit?“ – „DAT KIND!“ Du ziehst zwei verschiedene Schuhe an und rennst los. Ohne {partner}.', [
  ['Umdrehen und {partner} mitnehmen', 'Guter Einfall. Um sechs Uhr früh seid ihr einer mehr.', 'kind gl+16 b.partner+6'],
  ['Den Nachbarn aus dem Bett klingeln', 'Er kommt im Nachthemd und mit Schubkarre. Et wird die schnellste Schubkarre von ganz Bochum.', 'kind gl+15 b.nachbar+12'],
  ['Erst ma umkippen', 'Als du wach wirst, sind alle wohlauf. Du hast die größte Beule von allen.', 'kind gl+12 ge-1 ch+2']]);
V('kindkommt', 'kindkommt4', { o: 'arzt', w: ['partner', 'arzt'] }, 'Doktor Brinkmann nimmt die Brille ab. „Setzen Se sich ma. Beide.“ Euch wird ganz anders. „Herzlichen Glückwunsch.“', [
  ['Den Doktor umarmen', 'Er hat nich damit gerechnet. Er kriegt danach jedes Jahr ne Postkarte.', 'kind gl+15 b.partner+10'],
  ['„Schon wieder?“', '{partner} haut dir mit der Handtasche auf den Arm und lacht. Du auch.', 'kind gl+10 b.partner+4'],
  ['Still {partner} angucken', 'Ihr sagt beide nix. Der Doktor geht leise raus.', 'kind gl+17 b.partner+15']]);
V('kindkommt', 'kindkommt5', { o: 'siedlung', w: ['partner', 'nachbar'] }, '{nachbar} gratuliert dir über den Zaun. Wozu, sagt er nich. Er wird rot. Hinter dir lässt {partner} den Wäschekorb fallen. „Dat wollt ICH doch sagen!“', [
  ['Beide umarmen', 'Der Wäschekorb wird vergessen. Et regnet rein. Egal.', 'kind gl+15 b.partner+10 b.nachbar+8'],
  ['So tun, als hättest du nix gehört', '{partner} sagt et nochma, richtig schön. Du spielst sehr überrascht. {nachbar} klatscht.', 'kind gl+14 b.partner+15 ch+2'],
  ['Den Zaun höher bauen', 'Zwanzig Zentimeter. Dat reicht nich.', 'kind gl+12 kr+2']]);

V('kindberuf', 'kindberuf2', { o: 'siedlung' }, '{kind} sitzt auf der Mauer und schmeißt Steinchen. „Alle wissen, wat sie werden. Nur ich nich.“ Dat letzte Steinchen trifft den Briefkasten.', [
  ['„Lern weiter. Ich kümmer mich um dat Geld.“', 'Du hast noch keine Ahnung, wie. Aber {kind} sitzt schon ein bisschen gerader.', 'z.schule b.kind+15 mk-60 m.kind:schule', s => s.geld >= 60 * s.fak],
  ['„Komm morgen ma mit zu mir auf die Arbeit.“', '{kind} geht den ganzen Tag neben dir her und stellt hundert Fragen. Du kannst neunzig beantworten.', 'z.erbe b.kind+10 gl+5'],
  ['„Ich wusst et auch nich. Weiß et heut noch nich.“', 'Ihr schmeißt zusammen Steinchen. Der Briefkasten hat getz ne Delle.', 'z.frei b.kind+16 gl+7 m.kind:frei']]);
V('kindberuf', 'kindberuf3', { w: ['kind', 'lehrer2'], o: 'schule' }, 'Elternsprechtag. Der Lehrer blättert lange. „{kind} hat Talent. Aber wofür, dat weiß der liebe Gott.“ {kind} grinst.', [
  ['„Dann soll et dat hier rausfinden. Weiter Schule!“', 'Der Lehrer strahlt, dein Portemonnaie weint.', 'z.schule b.kind+12 mk-60 m.kind:schule', s => s.geld >= 60 * s.fak],
  ['„Wat Handfestes wär nich schlecht.“', '{kind} zuckt mit den Schultern. „Wenn du meinst.“', 'z.geld b.kind-2'],
  ['{kind} selber fragen', '{kind} redet zwanzig Minuten am Stück. Du hattest keine Ahnung. Wat ein tolles Kind.', 'z.frei b.kind+18 gl+8 m.kind:frei']]);
V('kindberuf', 'kindberuf4', {}, '{kind} hat nen Zettel geschrieben: „Gründe, warum ich weg von hier will.“ Et sind elf Punkte. Punkt vier is dein Schnarchen.', [
  ['Punkt für Punkt durchgehen', 'Am Ende bleiben drei übrig. Mit denen kann man arbeiten. Dat Schnarchen bleibt.', 'z.frei b.kind+14 ch+3 m.kind:frei'],
  ['„Du lernst wat Anständiges, Schluss.“', 'Der Zettel fliegt innen Ofen. Du hast dir Punkt sieben gemerkt. Der tut weh.', 'z.streng z.erbe b.kind-12'],
  ['Ne gute Schule bezahlen, weit weg', 'Nach zwei Wochen kommt ein Brief: „Hier is et viel zu leise zum Schlafen.“', 'z.schule b.kind+15 mk-70 gl+4 m.kind:schule', s => s.geld >= 70 * s.fak]]);

V('enkel', 'enkel2', { o: 'garten' }, 'Dein Enkelkind steht vor dir, Hände in den Hüften. „{kind} sagt, du warst früher ganz schlimm. Stimmt dat?“', [
  ['Alles gestehen', 'Die Äpfel, der Turm, die Ziege. Dat Kind schreibt mit. {kind} steht hinter der Tür und lacht.', 'gl+14 b.kind+8'],
  ['„Ich? Niemals.“', 'Dein Enkel zeigt auf dat alte Foto, wo du auf dem Schuppen stehst. Mist.', 'gl+12 ch+2'],
  ['„Komm, ich zeig dir wat.“', 'Zehn Minuten später sitzt ihr beide aufem Schuppen. Runter is schwieriger als früher.', 'gl+17 ge-2 b.kind+3']]);
V('enkel', 'enkel3', {}, '{kind} muss arbeiten, du passt auf die Kleinen auf. „Nur bis sechs.“ Um Viertel nach zwei is dat Sofa ein Schiff und der Dackel vom Nachbarn der Kapitän.', [
  ['Mitsegeln', 'Um sechs liegt ihr alle schlafend auf dem Schiff. {kind} macht leise die Tür wieder zu.', 'gl+18 b.kind+12'],
  ['Ordnung schaffen', 'Du räumst auf, sie räumen aus. Um sechs steht et unentschieden.', 'gl+7 b.kind+6'],
  ['Pudding. Sehr viel Pudding', 'Der Kapitän muss danach zum Tierarzt. Er bereut nix.', 'gl+13 mk-3 b.kind+4']]);
V('enkel', 'enkel4', { o: 'strasse' }, 'Dein Enkel lernt Fahrradfahren. Du läufst hinterher und hältst fest. „Nich loslassen!“ Du hast vor zwanzig Metern losgelassen.', [
  ['Nix sagen und weiterlaufen', 'Dat Kind fährt. Dat Kind merkt et. Dat Kind schreit vor Glück und fährt inne Hecke.', 'gl+16 b.kind+6'],
  ['Stehen bleiben und zugucken', 'So is dat wohl mit allen. Man hält fest, und irgendwann fahren sie.', 'gl+13 ch+2']]);

V('befoerdert', 'befoerdert2', {}, 'Zwei Leute wollen den besseren Posten: du und einer, der den Chef jeden Morgen fragt, wie et dem Hund geht. Der Hund heißt Hasso. Dat wusstest du bis heute nich.', [
  ['Mit guter Arbeit überzeugen', .75, 'Der Chef nimmt dich. „Der andere ging mir mit Hasso auf den Keks.“', 'stufe+1 gl+11 ru+3', 'Der andere kriegt et. Hasso mag dich trotzdem lieber.', 'lei-20 gl-8'],
  ['Dem Hund ne Wurst mitbringen', 'charme', 'Hasso legt dir die Pfote aufs Knie. Der Chef guckt den Hund an, dann dich. „Is gebongt.“', 'stufe+1 gl+13 ch+2', 'Hasso übergibt sich auf den Teppich. Von allen Teppichen.', 'lei-25 gl-4'],
  ['Dem andern den Vortritt lassen', 'Nach drei Monaten kommt er zu dir und fragt, wie dat alles geht.', 'ru+8 lei-15']]);
V('befoerdert', 'befoerdert3', {}, 'Auf deinem Platz liegt ein Brief vonner Leitung. Du liest ihn dreimal. Du sollst aufsteigen. Dein alter Vorgesetzter packt grad seine Kiste und guckt nich hoch.', [
  ['Ihm beim Tragen helfen', 'Unten am Tor gibt er dir seinen Schlüsselbund und nen Rat: „Hör den Leisen zu.“', 'stufe+1 ru+7 gl+7 kl+2'],
  ['Feiern', 'Ne Runde für alle. Und noch eine. Dein erster Tag als Chef beginnt mit Kopfschmerzen.', 'stufe+1 gl+13 mk-8 ge-1'],
  ['Erst fragen, warum er geht', 'mut', '„Weil er die Wahrheit gesagt hat“, flüstert einer. Du sorgst dafür, dat er bleiben kann. Und steigst trotzdem auf.', 'stufe+1 ru+15 mu+4', 'Dat war die falsche Frage. Der Brief is am Nachmittag wieder weg.', 'lei-25 ru+9 mu+3']]);

V('elterntod', 'elterntod2', { o: 'kueche' }, '{tot} is gestorben. Du räumst die Schränke aus. Ganz hinten, inne Keksdose, liegen deine ersten Zeichnungen. Alle. Sogar die mit der dreibeinigen Ziege.', [
  ['Die Dose mitnehmen', 'Sie riecht noch nach Keksen. Du machst sie nur an besonderen Tagen auf.', 'gl-6'],
  ['Mit der Familie am Küchentisch sitzen', 'Jeder erzählt eine Geschichte. Bei der dritten lachen alle. Bei der vierten auch.', 'gl-5 ch+2'],
  ['Weiter aufräumen, bis alles leer is', 'Dann sitzt du in nem leeren Zimmer. Dat war keine gute Idee.', 'gl-13']]);
V('elterntod', 'elterntod3', { o: 'garten' }, '{tot} hat immer gesagt: „Wenn ich ma nich mehr bin, kümmert euch um die Rosen.“ Getz stehst du vor den Rosen. Du hast keine Ahnung von Rosen.', [
  ['Et lernen', 'Im ersten Jahr nur Dornen, im zweiten eine Blüte. Du stellst nen Stuhl davor und bleibst sitzen, bis et dunkel wird.', 'gl-4 kl+3'],
  ['Den Nachbarn fragen', 'Er weiß alles. {tot} hat et ihm beigebracht. Wort für Wort.', 'gl-5 b.nachbar+12']]);

V('kirmes', 'disko', { j: [1967, 2005], o: 'kneipe' }, 'Disko! Laut, bunt, Nebel aus der Maschine. {neu} tanzt, als wär keiner da. Und hält dir dann einfach die Hand hin.', [
  ['Mittanzen', 'charme', 'Du kannst et nich. {neu} auch nich. Ihr könnt et zusammen nich, bis morgens um vier.', 'liebe gl+15 m.partner:getanzt', 'Du rutschst auf ner Limo aus und nimmst den halben Laden mit. {neu} hilft dir hoch und geht dann nach Hause.', 'gl-2 ch+2'],
  ['„WIE HEISST DU?“', '„WAT?“ – „WIE DU HEISST!“ – „HALB ZWEI!“ Ihr geht raus. Da hört man sich besser.', 'liebe gl+13 m.partner:halbzwei'],
  ['An der Theke bleiben', 'Die Theke is verlässlich. Aber sie lacht nich.', 'gl-4']]);
V('kirmes', 'internetliebe', { j: [2006, 2200], o: 'park' }, 'Ihr habt drei Wochen geschrieben. Getz steht {neu} wirklich da. Auf dem Foto war kein Papagei auf der Schulter.', [
  ['Den Papagei begrüßen', 'Der Papagei sagt: „Na endlich.“ {neu} wird rot. Du auch.', 'liebe gl+15 m.partner:papagei'],
  ['Ehrlich zugeben, dat dein Foto zehn Jahre alt is', '„Meins auch“, sagt {neu}. „Der Papagei is neu.“', 'liebe gl+13 m.partner:foto'],
  ['Hinterm Baum verstecken', 'Der Papagei hat dich gesehen. Er verpfeift dich. Et wird trotzdem nix mehr.', 'gl-5']]);
V('verlobung', 'verlobung2', { o: 'kneipe' }, '{partner} steht mitten in der Kneipe auf und klopft ans Glas. „Ich wart getz lang genug. Wenn du nich fragst, frag ich.“ Vierzig Leute gucken dich an. Der Wirt hört auf zu zapfen.', [
  ['„JA!“', 'Keiner hatte überhaupt gefragt. Egal. Der Wirt läutet die Glocke, bis sie abfällt.', 'heirat gl+19 m.partner:kneipe ru+3'],
  ['Schnell selber auf die Knie', 'Ihr kniet beide. Ihr stoßt mit den Köpfen zusammen. Zwei Beulen, eine Ehe.', 'heirat gl+17 m.partner:beule'],
  ['„Können wir dat zu Hause …“', 'Der Wirt zapft sehr leise weiter. {partner} trinkt aus und geht.', 'b.partner-22 gl-8']]);
V('verlobung', 'verlobung3', { o: 'zeche' }, 'Du willst {partner} heute fragen. Du hast alles geplant: Sonnenuntergang, Halde, Rede. Et regnet, die Rede is nass und ne Taube hat dir auf den Hut gemacht.', [
  ['Trotzdem fragen', '„Dat bringt Glück“, sagt {partner} und zeigt auf den Hut. „Ja.“', 'heirat gl+18 m.partner:taube2'],
  ['Den Regen abwarten', 'Er hört nach drei Stunden auf. Ihr habt da längst alles besprochen, unterm Vordach. Et war ein Ja.', 'heirat gl+16 m.partner:vordach'],
  ['Ein andermal', '{partner} hat den Ring gesehen. Und sagt nix. Dat hört man.', 'b.partner-14']]);
V('silberhochzeit', 'silberhochzeit2', { o: 'siedlung' }, '25 Jahre verheiratet! Die Nachbarn haben nachts ne Girlande um eure Tür gewickelt. So viel Girlande, dat die Tür nich mehr aufgeht.', [
  ['Aus dem Fenster klettern', 'Du reichst {partner} die Hand. Ihr tanzt im Schlafanzug auf der Straße.', 'gl+15 b.partner+17'],
  ['Drinnen bleiben, nur ihr zwei', 'Die feiern draußen, ihr feiert drinnen. Kaffee, Stulle, Fenster auf für die Musik.', 'gl+15 b.partner+20']]);
V('rente', 'rente2', {}, 'Du räumst deinen Platz. Unter der Schublade klebt noch der Zettel vom ersten Tag: „Durchhalten. Mittag gibt et Suppe.“ Deine eigene Schrift.', [
  ['Den Zettel dem Neuen hinkleben', 'Er versteht et nich. Er lässt ihn aber hängen. Vierzig Jahre lang.', 'jobweg f.rente gl+12 ru+4'],
  ['Laut pfeifend rausgehen', 'Draußen scheint die Sonne. An nem Dienstag! Um zehn! Unglaublich.', 'jobweg f.rente gl+15']]);
V('gymnasium', 'gymnasium2', { j: [1955, 2200] }, 'Der Brief vonner Schule liegt aufem Tisch: „Empfehlung: Gymnasium.“ Alle lesen ihn. Keiner sagt wat. Dann holt Vatter dat gute Geschirr raus. An nem Mittwoch.', [
  ['„Ich mach dat!“', '„Aber wehe, du redest danach komisch“, sagt Vatter. Er gibt dir trotzdem dat größte Stück Kuchen.', 'f.gymnasium kl+8 b.vater+6 b.mutter+6'],
  ['„Ich bleib lieber bei meinen Freunden.“', 'Mutter faltet den Brief und legt ihn inne Schublade. Sie schmeißt ihn nie weg.', 'b.freund+15 gl+4 b.mutter-4'],
  ['Erst fragen, ob et da auch Fußball gibt', 'Gibt et. Dann is ja alles klar.', 'f.gymnasium kl+6 kr+2']]);
V('protzangebot', 'protzangebot2', { j: [1955, 2200] }, '{rivale} will auf dem Bolzplatz ein Parkhaus bauen. Er braucht deine Unterschrift als Anwohner und legt nen Umschlag dazu. „Für den Verwaltungsaufwand.“', [
  ['Unterschreiben', 'Dat Parkhaus hat vier Etagen. Die Kinder spielen getz auf Etage drei und werden stündlich verjagt.', 'mk+120 ru-20 gl-8 F.bolzplatz_weg b.rivale+15'],
  ['Alle Nachbarn zusammentrommeln', 'charme', 'Hundertzwölf Unterschriften dagegen. Der Bolzplatz heißt getz nach dir. Auf dem Schild fehlt ein Buchstabe.', 'ru+20 gl+13 b.rivale-15 F.bolzplatz', 'Et reicht nich. Aber am Tag, wo die Bagger kommen, spielt dat ganze Viertel noch ein letztes Mal.', 'ru+12 gl-3 b.rivale-10'],
  ['Um den Platz spielen: elf gegen elf', 'mut', '7:6 in der Verlängerung. {rivale} hält sich dran. Er wirkt sogar ein bisschen froh.', 'ru+16 mu+5 gl+16 b.rivale+10 F.bolzplatz', '6:7. Verdammt. {rivale} lässt aber die Hälfte vom Platz stehen.', 'ru+8 gl+3 b.rivale+8']]);
V('aepfel', 'fensterschuss', { j: [1960, 2200], o: 'strasse', w: ['freund', 'lehrer'] }, 'Die Scheibe vom Lehrerzimmer is kaputt. Der Ball gehört {freund}. Der Schuss war aber deiner. {lehrer} hält den Ball hoch. „Wem gehört der?“', [
  ['Auf {freund} zeigen', '{freund} muss drei Monate Taschengeld abgeben. Und redet kein Wort dazu. Zu dir auch nich.', 'b.freund-42 m.freund:scheibe2 f.verpfiffen'],
  ['„Dat war mein Schuss.“', 'Du fegst zwei Wochen den Schulhof. {freund} fegt einfach mit.', 'mu+7 b.freund+32 m.freund:hof f.gedeckt'],
  ['„Dat war der Wind.“', 'charme', '„Der Wind hat nen strammen Schuss“, sagt {lehrer}. Er behält den Ball. In der Pause sieht man ihn heimlich jonglieren.', 'ch+7 b.freund+12 b.lehrer+6', 'Nachsitzen für beide. Thema: „Der Wind“. Vier Seiten.', 'kl+2 b.freund+6']]);
V('freundtreffen', 'freundtreffen2', { j: [1955, 2200], o: 'feld' }, 'Alle dürfen mitspielen, nur einer sitzt am Rand: {freund}, neu inner Straße, mit nem Ball, der mehr Flicken hat als Ball.', [
  ['„Mit dem Ball spielen wir!“', 'Er fliegt nie da hin, wo er soll. Dat Spiel geht 14:14 aus. Freunde fürs Leben.', 'b.freund+28 m.freund:flickenball gl+7'],
  ['Dich dazusetzen', 'Ihr guckt den andern zu und kommentiert wie im Radio. Am Ende hören die andern euch zu.', 'b.freund+25 ch+4 m.freund:erster'],
  ['Weiterspielen', '{freund} geht irgendwann. Der Ball liegt noch da. Du bringst ihn am nächsten Tag vorbei. Immerhin.', 'b.freund+4 m.freund:ausgelacht']]);
V('ommatod', 'ommatod2', { o: 'kueche' }, 'Omma {omma} is nich mehr da. Ihr Kittel hängt noch am Haken. Inne Tasche: ein Bonbon, ein Taschentuch und ne Liste mit allen Geburtstagen vonner Familie.', [
  ['Die Liste weiterführen', 'Ab getz bist du dat, der keinen vergisst.', 'gl-4 ru+4 ch+3 F.liste'],
  ['Dat Bonbon essen', 'Himbeer. Natürlich Himbeer.', 'gl-5'],
  ['Den Kittel hängen lassen', 'Er hängt da noch viele Jahre. Manchmal sagt einer im Vorbeigehen „Tach, Omma“.', 'gl-6 b.mutter+6']]);
V('schulstart2', 'schulstart3', { j: [1985, 2200] }, 'Erster Schultag. Alle weinen. Also die Eltern. Du stehst da und fragst dich, wat mit denen los is.', [
  ['Mutter ein Taschentuch geben', '„Dat wird schon“, sagst du. „Ich bin ja nur bis zwölf weg.“', 'ch+5 b.mutter+8'],
  ['Den Klassenhamster befreien', 'mut', 'Er heißt Herr Müller und lebt getz im Klavier. Musik klingt seitdem anders.', 'mu+6 gl+6 b.lehrer-4', 'Er beißt. Du brüllst. Jetzt weinst du auch, passt ja.', 'mu+1 gl-1'],
  ['Dich inne erste Reihe setzen', '{lehrer} fragt, ob du seinen Platz auch noch willst. „Später“, sagst du.', 'kl+5 b.lehrer+6']]);

// ---- Neue Szenen ab 1950 ----
S('halbstark', { j: [1955, 1968], a: [15, 19], o: 'strasse', w: ['vater'] }, 'Du kommst mit Tolle und Lederjacke nach Hause. Vatter lässt die Zeitung sinken. „Wat is dat auf deinem Kopf?“ – „Dat is Rock ’n’ Roll.“ – „Dat is Margarine.“', [
  ['Ihm dat Tanzen beibringen', 'charme', 'Er renkt sich die Hüfte aus und will trotzdem weitermachen. Mutter steht inner Tür und kriegt den Mund nich zu.', 'b.vater+16 gl+12 ch+4', 'Er geht raus und mäht den Rasen. Im Regen. Aus Protest.', 'b.vater-8 gl+3'],
  ['Tür knallen', 'Die Tür fällt aus dem Rahmen. Ihr hängt sie zusammen wieder ein. Schweigend. Fast nett.', 'mu+3 b.vater+2'],
  ['Rauswaschen', 'Et geht nich raus. Et IS Margarine.', 'gl-3 b.vater+5']]);
S('waschmaschine', { j: [1956, 1970], a: [20, 80], o: 'kueche', w: ['nachbar'] }, 'Die erste Waschmaschine inner Straße! Sie steht bei euch. Alle sitzen auf Stühlen davor und gucken zu, wie sie sich dreht. {nachbar} hat Chips mitgebracht.', [
  ['Eintritt nehmen', 'Zehn Pfennig, Schleudergang fünfzehn. Et wird der beste Kinosommer.', 'mk+20 ch+4 gl+8'],
  ['Alle dürfen mitwaschen', 'Nach nem Monat hat jeder irgendwie die Socken von nem andern. Die Straße war sich nie näher.', 'ru+10 gl+7'],
  ['Deine Mutter vor die Maschine setzen', 'Sie legt die Hand drauf. Die Hand, die dreißig Jahre am Waschbrett war. Sie sagt: „Guck einer an.“', 'b.mutter+16 gl+10', s => s.lebt('mutter')]]);
S('italien', { j: [1956, 1978], a: [22, 70], o: 'park', w: ['partner'] }, 'Mit dem Auto nach Italien! Sechzehn Stunden, 34 Grad, Sitze aus Plastik. {partner} liest die Karte. Falsch rum. Ihr seid in Österreich. Glaubt ihr.', [
  ['Nach dem Weg fragen', 'charme', 'Mit Händen, Füßen und dem Wort „Spaghetti“. Am Abend steht ihr am Meer. Keiner sagt wat. Et is zu schön.', 'gl+17 b.partner+12 mk-15', 'Ihr landet auf ner Hochzeit. Ihr kennt keinen. Ihr bleibt drei Tage.', 'gl+18 b.partner+10 mk-10 ch+2'],
  ['Da bleiben, wo ihr grad seid', 'Et is die Schweiz. Ein Kaffee kostet so viel wie dat Auto.', 'gl+6 mk-30 b.partner+6']]);
S('hoersaal', { j: [1967, 1975], a: [17, 26], o: 'schule', w: ['rivale'] }, 'Studenten besetzen den Hörsaal. Einer drückt dir ein Megafon inne Hand. In der ersten Reihe steht der Rektor. Neben ihm, im Anzug: {rivale}.', [
  ['„Mehr Mitsprache für alle!“', 'mut', 'Tausend Leute jubeln. Am nächsten Tag steht dein Name anner Wand. Mit Rechtschreibfehler.', 'ru+13 mu+6 f.politik b.rivale-8', 'Dat Megafon pfeift. Alle halten sich die Ohren zu. Aber sie nicken.', 'ru+5 mu+3'],
  ['„Kann ma einer die Fenster aufmachen?“', 'Größter Applaus des Tages. Einstimmig angenommen.', 'ch+5 ru+7 gl+7'],
  ['Dat Megafon {rivale} geben', 'Er sagt ganz leise: „Ich find dat eigentlich auch.“ Durch dat Megafon hören et alle.', 'b.rivale+20 gl+7']]);
S('oelkrise', { j: [1973, 1973], a: [5, 90], o: 'strasse', w: ['nachbar'], p: 1 }, 'Autofreier Sonntag! Dat Öl is knapp, die Autobahn is leer. {nachbar} trägt ein Sofa auf die A40, die damals noch anders heißt.', [
  ['Dich dazusetzen', 'Ihr trinkt Kaffee auf der Überholspur. Kinder fahren Rollschuh bis Essen. Der schönste Stau vonner Welt.', 'gl+16 b.nachbar+10'],
  ['Mit dem Rad bis Dortmund', 'kraft', 'Freihändig. Mitten auf der Autobahn. Dat erzählst du bis an dein Lebensende.', 'gl+14 kr+4 ge+3', 'Bis Bochum-Ost. Dann Muskelkater. Du warst aber DA.', 'gl+10 kr+2'],
  ['„Mit Kohle wär dat nich passiert.“', 'Alle nicken. Dat Nicken hört man bis nach Düsseldorf.', 'ru+4 gl+5']]);
S('bolzplatzheld', { j: [1965, 2200], a: [10, 17], o: 'feld', w: ['freund'] }, 'Ein Mann mit Notizblock steht am Bolzplatz. „Ich such Talente.“ Du hast heute drei Tore gemacht. Zwei davon in dat richtige.', [
  ['Vorspielen', 'kraft', 'Zwei Jahre Jugendmannschaft! Dann dat Knie. Aber einmal hast du im großen Stadion eingelaufen, und deine ganze Straße war da.', 'gl+16 kr+6 ru+12 ge-3 f.kicker', 'Er schreibt wat auf. Et is sein Einkaufszettel. Aber er kauft dir ein Eis.', 'gl+4'],
  ['„Nehmen Se {freund}.“', '{freund} spielt später dritte Liga und hängt sein erstes Trikot bei dir inne Küche.', 'b.freund+30 gl+8 m.freund:trikot'],
  ['„Keine Zeit, wir spielen noch.“', 'Endstand 23:21. Dat hätt der Mann mit dem Block sehen sollen.', 'gl+9 b.freund+6']]);
S('tschernobyl', { j: [1986, 1986], a: [6, 90], o: 'garten', w: ['nachbar'], p: 1 }, 'April 1986. In Tschernobyl is ein Reaktor explodiert. Keiner weiß, wat man noch essen darf. {nachbar} steht vor seinem Salat, als hätt der ihn beleidigt.', [
  ['Alles aus der Dose essen', 'Sechs Wochen Ravioli. Du kannst sie bis heute nich mehr riechen.', 'gl-3 ge-1'],
  ['Zur Demo fahren', 'Hunderttausend Leute, bunte Schirme, ernste Gesichter. Auf dem Heimweg denkst du lange nach.', 'mu+4 ru+5 kl+2'],
  ['Die Kinder reinrufen', 'Sie gucken durchs Fenster auf den leeren Sandkasten. Dat Bild behältst du.', 'gl-5 b.kinder+5']]);
S('walkman', { j: [1980, 1998], a: [11, 19], o: 'strasse', w: ['freund'] }, '{freund} hat dir ne Kassette aufgenommen. „Für dich“ steht drauf. Zwischen Lied drei und vier hört man seine Mutter schimpfen.', [
  ['Die ganze Nacht hören', 'Du kennst dat Schimpfen auswendig. Et is die beste Stelle.', 'gl+11 b.freund+12 m.freund:kassette'],
  ['Eine zurück aufnehmen', 'Drei Stunden vorm Radio, Finger auf der Taste. Der Moderator quatscht in jedes Lied rein. In JEDES.', 'b.freund+18 gl+8 m.freund:kassette'],
  ['Bandsalat', 'Mit dem Bleistift wieder aufgewickelt. Lied vier klingt getz wie unter Wasser. Besser, eigentlich.', 'gl+7 kl+1']]);
S('wgleben', { j: [1970, 2200], a: [19, 28], o: 'kueche', w: ['freund'] }, 'WG mit {freund}. Der Putzplan is von März. Im Kühlschrank wohnt wat. Et hat gestern geblinzelt.', [
  ['Et rauswerfen', 'mut', 'Et hat sich gewehrt. Et war ein Käse. Wahrscheinlich.', 'mu+4 gl+7 b.freund+5', 'Du machst die Tür wieder zu. Ihr kauft nen zweiten Kühlschrank.', 'mk-15 gl+6'],
  ['Ihm nen Namen geben', 'Günther zahlt keine Miete, macht aber auch keinen Krach. Bester Mitbewohner.', 'gl+10 b.freund+8 ch+2'],
  ['Den Putzplan neu machen', 'Alle unterschreiben feierlich. Er hängt da getz. Als Kunst.', 'gl+4 kl+1']]);
S('imbisskrieg', { j: [1972, 2200], a: [18, 85], o: 'bude', w: ['nachbar'] }, 'Skandal: Zwei Buden, eine Straße, beide sagen, sie hätten „die einzig wahre Currywurst“. Dat Viertel is gespalten. {nachbar} redet nich mehr mit seinem Bruder.', [
  ['Schiedsrichter sein', 'Zwölf Würste, verbundene Augen. Dein Urteil: „Unentschieden.“ Beide Buden hängen dein Foto auf.', 'ru+13 gl+10 ge-2 ch+2'],
  ['Heimlich die Soßen mischen', 'mut', 'Et schmeckt himmlisch. Die Wirte heiraten. Also einander. Dat ganze Viertel isst umsonst.', 'gl+16 ru+9', 'Ein Mann mit Schnurrbart weint. Vor Schärfe. Zwei Tage.', 'gl+6 ru-3'],
  ['Pommes essen', 'Neutral wie die Schweiz.', 'gl+5']]);
S('pokalfahrt', { j: [1965, 2200], a: [14, 85], o: 'bahnhof', w: ['freund'], r: 40 }, 'Auswärtsspiel! Sonderzug, vierhundert Leute, ein Klo. Euer Verein hat seit 1952 nix gewonnen. {freund} sagt: „Heute.“ Dat sagt er immer.', [
  ['Mitsingen, bis die Stimme weg is', .4, 'Sie gewinnen. SIE GEWINNEN! Im Zug zurück weinen Männer mit Tattoos in eure Schals.', 'gl+24 b.freund+14 m.freund:sonderzug', '0:4. Auf dem Rückweg singt ihr lauter als auf dem Hinweg.', 'gl+9 b.freund+14 m.freund:sonderzug'],
  ['Die Fans vom Gegner auf ein Bier einladen', 'Sie heißen Ralf und Ralf. Ihr schreibt euch dreißig Jahre lang Weihnachtskarten.', 'ru+6 gl+11 ch+4']]);
S('schuldenfalle', { j: [1980, 2200], a: [19, 60], o: 'strasse', w: [] }, 'Ein sehr freundlicher Mann bietet dir an der Haustür nen „supergünstigen“ Kredit an. Keine Zinsen! Fast. Dat „fast“ is sehr klein gedruckt.', [
  ['Dat Kleingedruckte laut vorlesen', 'klug', 'Bei Absatz neun wird er blass. Bei Absatz zwölf is er weg. Seine Lupe hat er liegen lassen.', 'kl+4 ru+6 gl+6', 'Du schläfst bei Absatz drei ein. Er auch. Ihr werdet beide vom Postboten geweckt.', 'gl+5'],
  ['Unterschreiben', 'Dat neue Sofa is weich. Die Raten sind hart.', 'mk+60 gl+4 f.kredit'],
  ['Ihm Kaffee anbieten und ihm wat verkaufen', 'charme', 'Er geht mit nem Kuchen, zwei Losen und nem Wellensittich.', 'mk+15 ch+5 gl+9', 'Er is besser als du. Du besitzt getz nen Staubsauger. Und noch einen.', 'mk-20 gl+1']]);
S('kreditraus', { a: [21, 70], o: 'amt', w: [], p: 1, c: s => s.hat('kredit') && s.jahr - s.f.kredit >= 3 }, 'Der Kredit is noch da. Dat Sofa nich mehr so richtig. Der Brief is gelb, und gelbe Briefe sind nie gut.', [
  ['Alles auf einmal bezahlen', 'Et tut einmal weh, dann nie wieder. Du rahmst die Quittung ein.', 'mk-90 -f.kredit gl+9'],
  ['Zur Schuldnerberatung gehen', 'Ne Frau mit roter Brille sortiert deine Briefe. „Dat kriegen wir hin.“ Et dauert, aber ihr kriegt et hin.', 'mk-60 -f.kredit kl+4 gl+6'],
  ['Brief ungeöffnet inne Schublade', 'Die Schublade geht bald nich mehr zu. Am Ende kostet et doppelt.', 'mk-150 -f.kredit gl-14']]);
S('handysucht', { j: [2009, 2060], a: [20, 90], o: 'kueche', w: ['kind'], k: [10, 18] }, 'Abendessen. {kind} guckt aufs Handy. Du schreibst {kind} ne Nachricht: „Hier gibt et Essen.“ {kind} sitzt dir gegenüber. {kind} schreibt zurück: „Wat gibt et?“', [
  ['„Frikadellen. Mit Foto?“', '{kind} muss lachen und legt dat Handy weg. Für elf Minuten. Rekord.', 'b.kind+13 gl+7'],
  ['Dat WLAN ausschalten', '{kind} entdeckt den Garten. „Seit wann ham wir den?“', 'b.kind-4 gl+6 z.streng'],
  ['Zusammen ein Video drehen', 'Du erklärst, wie man ne Taube hält. Vier Millionen Leute gucken zu. Du verstehst die Welt nich mehr, aber sie mag dich.', 'b.kind+18 ru+14 mk+40 gl+13']]);
S('ahnenforschung', { j: [1970, 2200], a: [18, 90], o: 'amt', w: [], p: 1, c: s => s.gen > 0 }, 'Im Stadtarchiv findest du ne alte Akte über deine Familie. Ganz vorne ein Foto: {ahn}. Der gleiche Dickkopf wie du. Die gleichen Ohren auch.', [
  ['Alles lesen', 'Du sitzt da, bis die Archivarin dat Licht ausmacht. Dann macht sie et wieder an und bringt dir nen Tee.', 'kl+4 gl+12 F.akte'],
  ['Dat Foto kopieren und aufhängen', 'Et hängt über dem Küchentisch. Wenn du Mist baust, guckt et streng.', 'gl+10 mu+3'],
  ['Den Ohren die Schuld geben', '„Deshalb!“, rufst du durchs Archiv. Et is ein sehr leises Archiv.', 'gl+8 ch+2']]);
S('schuhfrage', { e: 1, j: [1960, 2200], a: [14, 90], o: 'kueche', w: [], p: 1, c: s => s.gen > 0 && s.hatFam('schuh') }, 'Ganz hinten im Schrank steht ein einzelner Kinderschuh. Alt, klein, sorgfältig geputzt. Daran ein Zettel in der Schrift von {ahn}: „Familie Rosenbaum. Nich vergessen.“', [
  ['Nachforschen, wer sie waren', 'Du findest die Namen. Alle. Vor dem alten Haus liegt heute ein kleiner Stein aus Messing. Du putzt ihn jedes Jahr im November.', 'ru+8 gl+4 F.stolperstein'],
  ['Den Schuh ins Museum geben', 'Er steht da allein in ner Vitrine. Eine Schulklasse steht davor. Zum ersten Mal am Tag is sie still.', 'ru+8 gl+5 F.stolperstein']]);
S('ruthsenkel', { j: [1975, 2060], a: [18, 90], o: 'siedlung', w: [], p: 1, c: s => s.gen > 0 && s.hatFam('ruth_gerettet') }, 'Vor deiner Tür steht ne Frau mit englischem Akzent und nem Bonbonglas im Arm. „Meine Oma war Ruth. Sie hat immer erzählt von diese Tür.“', [
  ['Reinbitten', 'Sie bleibt zum Kaffee, dann zum Abendbrot, dann bis Sonntag. Im Glas sind Himbeerbonbons. Et wird nie wieder leer.', 'gl+22 ru+6 F.ruth_enkel'],
  ['Ihr die Hintertür zeigen', 'Sie legt die Hand aufs Holz und bleibt lange so stehen. Du stellst dich daneben.', 'gl+20 F.ruth_enkel']]);
S('pferdewiese', { j: [1930, 2200], a: [8, 80], o: 'garten', w: [], p: 1, c: s => s.gen > 0 && s.hatFam('hektor') }, 'Hinterm Haus findest du unterm Gras ein altes Hufeisen und ein Schild aus Holz: „Hier war Hektor im Himmel.“', [
  ['Dat Schild neu malen', 'Ein Kind von nebenan fragt, wer Hektor war. Du setzt dich hin. „Also. Dat war so …“', 'gl+13 ru+3'],
  ['Dat Hufeisen über die Tür hängen', 'Et bringt Glück. Et fällt dir einmal auf den Kopf. Danach aber nur noch Glück.', 'gl+11 ge-1']]);
S('kleingeist', { j: [1985, 2200], a: [25, 85], o: 'siedlung', w: ['nachbar'] }, 'Neue Hausordnung. Paragraf 14: „Lachen im Treppenhaus nur bis 20 Uhr.“ {nachbar} hat sie geschrieben. Et is erst sein zweiter Tag als Hauswart.', [
  ['Um 20:01 Uhr lachen', 'Dat ganze Haus macht mit. Acht Etagen. {nachbar} hält zwei Minuten durch, dann lacht er auch.', 'gl+13 b.nachbar+8 ru+4'],
  ['Paragraf 15 dazuschreiben', '„Ausnahme: immer.“ Er merkt et erst nach nem Jahr.', 'gl+9 ch+3'],
  ['Dich dran halten', 'Du lachst getz im Keller. Da treffen sich inzwischen alle.', 'gl+7']]);
S('roboterjob', { j: [2028, 2080], a: [20, 64], o: 'arbeit', w: ['chef'], c: s => !!s.job }, 'Der Chef stellt nen neuen Kollegen vor: „Dat is K-9000. Er macht nie Pause.“ K-9000 surrt. In der Mittagspause setzt er sich neben dich. „Was ist eine Stulle?“', [
  ['Et ihm erklären', 'Er hört vierzig Minuten zu. Am nächsten Tag bringt er ne Stulle mit. Er isst sie nich. Er hält sie nur.', 'gl+12 lei+8 f.k9000'],
  ['Ihn dat „Augenmaß“ holen schicken', 'Er findet et. Keiner weiß, wie. Et liegt getz in der Werkstatt, und niemand traut sich, et anzufassen.', 'gl+13'],
  ['Mit ihm streiken', 'mut', 'K-9000 malt ein Schild: „PAUSE.“ Die Leitung gibt nach. Er setzt sich hin und tut nix. Er is glücklich. Glaubt man.', 'ru+14 mu+4 gl+9', 'Er berechnet, dat Streik sich nich lohnt, und kommt aus Höflichkeit trotzdem mit.', 'ru+6 gl+6']]);
S('kanalmeer', { j: [2035, 2120], a: [6, 95], o: 'zukunft', w: ['freund'] }, 'Et is so warm geworden, dat am Kanal Palmen stehen. {freund} verkauft Kokosnüsse mit Pommes. „Bochum an der See“, steht auf dem Schild.', [
  ['Ne Strandbude dazustellen', 'Currywurst mit Meerblick. Dat Meer is ein Kanal. Dat stört keinen.', 'mk+80 gl+11 b.freund+8'],
  ['Echte Bäume pflanzen', 'Buchen, Eichen, eine Linde. In fünfzig Jahren sitzt da einer im Schatten und weiß nich, warum.', 'ru+12 gl+9 F.linde'],
  ['Baden gehen', 'Ein Karpfen guckt dich an. Er war zuerst da.', 'gl+9 ge+2']]);
S('zeitkapsel', { j: [1990, 2200], a: [8, 90], o: 'schule', w: ['lehrer2'], r: 90 }, 'Die Schule vergräbt ne Zeitkapsel für in hundert Jahren. Jeder darf wat reinlegen. Der Lehrer hat schon seine Krawatte reingetan. Alle sind erleichtert.', [
  ['Nen Brief an deine Ururenkel', '„Falls ihr dat lest: Et is ganz normal, dat ihr nich wisst, wat ihr tut. Dat war immer so.“', 'gl+11 F.kapsel'],
  ['Ommas Rezept', 'Mit allen Zutaten. ALLEN.', 'gl+10 F.kapsel'],
  ['Ein Stück Kohle', '„Wat is dat?“, werden sie fragen. Genau dafür liegt et da.', 'gl+10 F.kapsel']]);

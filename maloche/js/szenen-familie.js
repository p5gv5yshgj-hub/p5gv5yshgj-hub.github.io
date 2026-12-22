// Kinder mit eigenem Kopf, Geheimnisse, Testament und Erbstreit.
// KS: Szene mit Kind, das zu nem Charakter (ch) oder Traum (wu) passt. {wunsch} = der Traum vom Kind
const KS = (id, k, b, t, o) => S(id, { a: [20, 95], k, o: 'kueche', w: ['kind'], g: 2.5, ...b, kc: (x, s) => (!b.ch || b.ch.includes(x.char)) && (!b.wu || b.wu.includes(x.wunsch)) && (!b.kc || b.kc(x, s)) }, t, o);

KS('kwunsch', [9, 13], { p: 1, gr: 'kwunsch' }, '{kind} steht aufem Küchenstuhl wie auf ner Bühne. „Ich weiß getz, wat ich will!“ Alle legen die Gabeln hin. „Ich will {wunsch}!“ Omma verschluckt sich an ner Erbse.', [
  ['„Dann machen wir dat.“', '{kind} guckt, als hättest du grad den Mond angeknipst. Am Abend hängt ein Plan am Schrank. Mit Zeichnung.', 'b.kind+14 m.kind:gefoerdert z.frei gl+6 mk-3'],
  ['„Iss erst ma auf.“', '{kind} isst auf. Und sagt et am nächsten Tag nochma. Und am übernächsten.', 'b.kind-3 z.streng gro+5'],
  ['Lachen', 'Et is dir rausgerutscht. Der ganze Tisch lacht mit. {kind} steigt vom Stuhl und sagt den ganzen Abend nix mehr.', 'b.kind-16 m.kind:ausgelachttraum gro+16']]);
KS('kcharwild', [7, 14], { ch: ['wild'], o: 'siedlung' }, '{kind} hat sich aus nem Bollerwagen, zwei Regenschirmen und Ommas Nachthemd ein Fluggerät gebaut. Et steht auf dem Schuppendach. Et winkt.', [
  ['„STOPP!“', 'Zu spät. Die Landung is im Misthaufen. {kind} brüllt: „NOCHMA!“', 'b.kind+4 gl+4'],
  ['Unten ne Matratze hinlegen', 'Neun Meter! Neun Meter weit! Danach fliegt die halbe Straße. Du auch.', 'b.kind+15 gl+11 z.frei gro-8'],
  ['Den Schuppen abreißen', 'Dann nimmt et halt dat Hausdach.', 'b.kind-6 z.streng gro+6']]);
KS('kcharstill', [8, 15], { ch: ['still'], o: 'nacht' }, 'Unter dem Bett von {kind} liegt ein Heft. „NICH LESEN“ steht drauf. {kind} hat seit drei Wochen kaum wat gesagt, und du machst dir Sorgen.', [
  ['Lesen', 'Da steht: „Ich hab Mama und Papa lieb, aber die sind so laut.“ Du setzt dich aufs Bett. {kind} steht inner Tür und hat alles gesehen.', 'b.kind-12 gl-4 gro+8'],
  ['Zurücklegen und nen Zettel dazu: „Ich bin da“', 'Drei Tage nix. Dann liegt ein Zettel auf deinem Kissen: „Weiß ich.“', 'b.kind+18 gl+9 z.lieb'],
  ['Einfach daneben hinsetzen, ohne Reden', 'Ne Stunde Stille. Dann sagt {kind}: „Dat war schön, dat Gespräch.“', 'b.kind+14 gl+6 z.lieb']]);
KS('kcharstolz', [11, 17], { ch: ['stolz'], o: 'schule' }, '{kind} hat in der Schule erzählt, ihr hättet ein Schloss. Mit Pferd. Morgen kommen elf Kinder zu Besuch, um dat Pferd zu sehen.', [
  ['Et zugeben lassen', '{kind} steht vor der ganzen Klasse und wird erst rot, dann wütend. Auf dich.', 'b.kind-12 z.streng gro+10 kl+1'],
  ['Den Gaul vom Milchmann ausleihen', 'charme', '„Dat Schloss wird grad renoviert“, sagst du. Dat Pferd frisst eure Gardine. Alle finden et sehr vornehm.', 'b.kind+16 gl+9 ch+3', 'Dat Pferd is ein Esel. Aber mit Krone.', 'b.kind+9 gl+8'],
  ['„Wir ham wat Besseres als ein Schloss.“', 'Elf Kinder, ein Kuchen, ein Küchentisch. Keiner fragt nach dem Pferd. {kind} guckt sich um, als säh et dat Zimmer zum ersten Mal.', 'b.kind+11 ch+4 gl+7 z.lieb']]);
KS('kcharschlau', [8, 15], { ch: ['schlau'], o: 'bude' }, '{kind} verkauft vor der Bude „original Mondstaub“, fünf Pfennig die Tüte. Et is Mehl. Die Schlange geht um die Ecke. Ganz vorne steht der Pastor.', [
  ['Geld zurückgeben, allen, einzeln', '43 Entschuldigungen. Bei der dreißigsten wird {kind} richtig gut darin.', 'b.kind-4 z.streng ru+5'],
  ['Mitmachen', 'Ihr nehmt noch „Marsluft im Glas“ dazu. Der Pastor kauft drei.', 'b.kind+13 mk+9 gl+8 ru-3 z.frei'],
  ['„Und wat machst du, wenn et rauskommt?“', '{kind} denkt nach. Am nächsten Tag steht auf dem Schild: „Mehl vom Mond, bitte Backpulver mitbringen.“ Et verkauft sich noch besser.', 'b.kind+8 kl+3 mk+5']]);
KS('kcharherz', [6, 14], { ch: ['herz'], o: 'kueche' }, '{kind} hat seine Winterjacke verschenkt. Et is Januar. „Der andere hatte gar keine“, sagt {kind} und klappert mit den Zähnen.', [
  ['Die eigene Jacke umhängen', 'Sie geht bis zum Boden. Ihr geht zusammen ne neue holen. {kind} sucht eine aus, die man teilen kann.', 'b.kind+14 gl+9 mk-3 z.lieb'],
  ['Die Jacke zurückholen', 'Der andere Junge gibt sie dir sofort. Er hat sie zusammengefaltet. Du nimmst sie nich mehr mit.', 'b.kind+5 gl-2 ru+4'],
  ['„So geht dat nich!“', '{kind} nickt. Eine Woche später fehlen die Handschuhe.', 'b.kind-6 z.streng']]);
KS('kcharstur', [7, 16], { ch: ['stur'], o: 'kueche' }, '{kind} sitzt seit gestern Mittag vor nem Teller Rosenkohl. „Ich ess dat nich.“ – „Du bleibst sitzen, bis du et isst.“ Et is getz Mittwoch.', [
  ['Durchhalten', 'Donnerstag. Der Rosenkohl hat inzwischen nen Namen. Du gibst auf. {kind} nickt dir zu, wie ein General nem andern.', 'b.kind-4 gl-3 mu+3 z.streng gro+4'],
  ['Den Rosenkohl selber essen', 'Er schmeckt wirklich furchtbar. Ihr lacht beide.', 'b.kind+13 gl+6 ge+1 z.lieb'],
  ['Verhandeln: ein halber gegen ne Geschichte', 'charme', 'Ihr unterschreibt nen Vertrag, mit Stempel. {kind} is seitdem unbestechlich, aber gesprächsbereit.', 'b.kind+11 ch+3', 'Et wollte zwei Geschichten. Und ein Pferd.', 'b.kind+4 gl+3']]);
KS('kunmoeglich', [18, 34], { r: 14, o: 'kueche', kc: x => !(x.enkel || []).length }, (s, k) => `{kind} bringt jemanden mit zum Sonntagsessen. Mit Schlange. Echter Schlange, um den Hals. „Dat is ${s.jahr % 2 ? 'Ingo' : 'Ramona'}“, sagt {kind}. „Wir ziehen zusammen. Heute.“ Die Schlange guckt die Frikadellen an.`, [
  ['„Setzt euch. Alle drei.“', 'Et wird der lustigste Sonntag seit Jahren. Die Schlange heißt Gisela und mag Omma.', 'b.kind+18 gl+9 m.kind:schwiegersohn gro-14'],
  ['„Kommt nich in Frage.“', '{kind} steht auf, nimmt die Schlange, den Menschen und die Frikadellen und geht. Die Tür knallt so, dat dat Kreuz vonner Wand fällt.', 'b.kind-26 gl-8 m.kind:rausgeworfen gro+22'],
  ['Unterm Tisch {partner} treten und lächeln', 'charme', 'Nach zwei Stunden merkst du: Du magst den Menschen. Du magst sogar Gisela.', 'b.kind+10 ch+3 gl+4', 'Du hast nich {partner} getreten. Du hast Gisela getreten.', 'b.kind-4 ge-3 gl+2', s => !!s.fig.partner],
  ['Still weiteressen', 'Keiner sagt wat. {kind} geht früh. Et hat genau gemerkt, wat du denkst.', 'b.kind-9 gro+8']]);
KS('kbetriebneu', [18, 45], { o: 'betrieb', kc: (x, s) => !!s.firma }, '{kind} hat ne Idee für {firma}. Also: ALLES anders. Neuer Name, neue Farbe, nur noch dat, wat gut läuft, und du „könntest dich ja ma zurücknehmen“.', [
  ['„Mach. Ich guck zu.“', .6, 'Et klappt. Et klappt RICHTIG. Du stehst im eigenen Laden und kennst dich nich mehr aus, vor Stolz.', 'fi+18 b.kind+16 gl+8 m.kind:frei gro-12', 'Nach nem halben Jahr is die Kasse leer und die Farbe blättert. {kind} steht mit hängenden Schultern da. „Weitermachen“, sagst du.', 'fi-14 mk-40 b.kind+10 m.kind:frei'],
  ['„Solange ich lebe, bleibt dat Schild hängen!“', '{kind} geht raus. Dat Schild hängt. Du guckst et lange an.', 'fi+2 b.kind-18 m.kind:tisch gro+16'],
  ['Halbe-halbe: ne Ecke für {kind}', 'Zwei Farben, zwei Kassen, ein Klo. Die Kunden finden et großartig.', 'fi+9 b.kind+9 gl+4']]);
KS('kkonkurrenz', [22, 45], { o: 'strasse', ch: ['stolz', 'stur', 'schlau'], kc: (x, s) => !!s.firma && x.bez < 50 }, 'Gegenüber hängt ein neues Schild. Selber Laden wie deiner. Nur billiger. Und inner Tür steht {kind} und winkt nich.', [
  ['Rübergehen und wat kaufen', 'Du legst dat Geld aufen Tresen. „Schön haste et“, sagst du. {kind} gibt dir zu viel Wechselgeld raus. Absichtlich.', 'b.kind+20 fi-4 gl+4 gro-18'],
  ['Preise runter!', 'Ihr unterbietet euch, bis ihr beide wat verschenkt. Die Straße is sehr satt und sehr glücklich.', 'mk-60 fi+6 b.kind-12 gro+12'],
  ['Zusammenlegen, mit Schild in der Mitte', 'charme', 'Ein Brett von deiner Tür zu seiner, quer über die Straße. Drauf steht nur euer Nachname.', 'fi+20 b.kind+18 gl+10', '„Nur, wenn mein Name größer is“, sagt {kind}. Dat dauert noch.', 'b.kind+4']]);
KS('kvorwurf', [20, 55], { kc: x => x.erinn.some(e => ['ausgelachttraum', 'verboten', 'tisch', 'rausgeworfen', 'abgewiesen', 'liebling'].includes(e.k)), e: 1 }, (s, k) => { const e = k.erinn.filter(x => ['ausgelachttraum', 'verboten', 'tisch', 'rausgeworfen', 'abgewiesen', 'liebling'].includes(x.k)).pop(); return `Et is spät, die andern schlafen. {kind} dreht dat Glas inner Hand. „Weißte noch, ${e ? e.j : 'damals'}?“ Du weißt et nich mehr. „${e ? REGELN.ERINN[e.k] : ''}“, sagt {kind}. „Ich weiß et noch jeden Tag.“`; }, [
  ['„Et tut mir leid.“', 'Mehr sagst du nich. Et reicht. {kind} stellt dat Glas weg und lehnt sich an dich, wie früher.', 'b.kind+24 gl+7 m.kind:entschuldigt gro-35'],
  ['Erklären, wie et damals war', 'charme', 'Du erzählst von der Angst, die du hattest. {kind} hat dat nich gewusst. „Warum haste dat nie gesagt?“', 'b.kind+16 m.kind:entschuldigt gro-20', 'Et klingt wie ne Ausrede. Et is auch eine.', 'b.kind-6 gro+4'],
  ['„So wat ham wir früher weggesteckt.“', '{kind} nickt. „Ja“, sagt {kind}. „Ich auch.“ Und geht schlafen.', 'b.kind-14 gl-5 gro+14']]);
KS('kliebling', [8, 17], { kc: (x, s) => s.kinder.filter(k => k.lebt).length > 1 }, '„Du hast {kind} lieber als mich!“, brüllt dat eine Kind. „Nee, DICH!“, brüllt {kind}. Beide gucken dich an. Et is sehr still für ein Haus mit Kindern.', [
  ['„Ich hab euch beide gleich lieb.“', '„Dat sagen alle!“, brüllen sie. Zusammen. Damit ham se sich wieder vertragen.', 'b.kinder+4 gl+4'],
  ['Jedem wat sagen, dat nur für den stimmt', 'Et dauert ne Stunde. Beide gehen ein Stück größer ins Bett.', 'b.kinder+11 gl+7 ch+2 gro-8'],
  ['Heimlich {kind} zuzwinkern', '{kind} platzt vor Glück. Dat andere hat et gesehen.', 'b.kinder-9 b.kind+18 m.kind:liebling gro+4']]);
KS('kkaputt', [12, 18], { o: 'strasse', ch: ['wild', 'schlau', 'stur'] }, 'Die Polizei steht vor der Tür. Mit {kind}. Und nem Verkehrsschild. Und ner Ente. „Gehört dat zu Ihnen?“, fragt der Wachtmeister. Er meint alles drei.', [
  ['„Ja. Alles drei.“', 'Er schreibt et auf. Als er weg is, sagst du nix. {kind} sagt von sich aus: „Dat mit der Ente erklär ich dir morgen.“', 'b.kind+12 ru-3 gl+4 m.kind:gedeckt'],
  ['„Die Ente nich.“', 'Die Ente guckt so, dat du sie dann doch nimmst.', 'b.kind+6 gl+8'],
  ['„Dat Kind kenn ich nich.“', 'Der Wachtmeister lacht. {kind} nich.', 'b.kind-15 gro+12']]);
KS('kglaubmir', [10, 17], { o: 'schule', e: 1 }, 'Der Lehrer sagt, {kind} hat Geld aus der Klassenkasse genommen. {kind} sagt: „Ich war dat nich.“ Beide gucken dich an. Du hast genau eine Sekunde.', [
  ['„Dann war et wer anders.“', 'Zwei Wochen später findet sich dat Geld. Unter dem Lehrerpult. {kind} hat nie wieder ne Sekunde an dir gezweifelt.', 'b.kind+22 m.kind:geglaubt gl+6 gro-15'],
  ['„Sag die Wahrheit.“', '„Hab ich doch.“ Zwei Wochen später findet sich dat Geld unterm Pult. Du kaufst ein Eis. Et schmilzt.', 'b.kind-20 m.kind:nichgeglaubt gl-8 gro+18'],
  ['Den Betrag einfach bezahlen', 'Der Lehrer is zufrieden. {kind} fragt auf dem Heimweg: „Denkste etwa, ich war dat?“', 'mk-3 b.kind-7 gro+6']]);
KS('kauszug', [17, 24], { o: 'bahnhof' }, '{kind} zieht aus. Zwei Koffer, eine Lampe und dat gute Kissen. „Is ja nur zwei Straßen weiter“, sagt {kind}. Du trägst die Lampe, als wär sie aus Glas. Is sie auch.', [
  ['Helfen und dann schnell gehen', 'Du gehst, bevor et peinlich wird. An der Ecke wird et dann peinlich.', 'b.kind+12 gl-2 z.frei'],
  ['Jeden Tag Suppe vorbeibringen', 'Am elften Tag sagt {kind}: „Ich hab dich lieb, aber ich KANN keine Suppe mehr sehen.“', 'b.kind+5 gl+5'],
  ['Dat Zimmer sofort vermieten', 'Der Neue spielt Tuba. {kind} kommt am Sonntag und guckt, wat du getan hast.', 'mk+12 b.kind-8 gl+1']]);
KS('kspaetstolz', [30, 60], { kc: x => x.erg === 'wahr', o: 'garten' }, '{kind} hat et geschafft, dat mit dem Traum. Heute sitzt ihr im Garten. „Ich wollt dich wat fragen“, sagt {kind}. „Warst du eigentlich auch ma jung und wolltest wat?“', [
  ['Alles erzählen', 'Et wird dunkel, dann kalt, dann wieder hell. {kind} hat sich dat alles aufgeschrieben.', 'b.kind+16 gl+14 m.kind:erzaehlt'],
  ['„Dich.“', 'Dat war kitschig. Et war aber auch wahr. Ihr wischt euch beide wat aus dem Auge. Pollen.', 'b.kind+18 gl+15'],
  ['„Schafe.“', '{kind} lacht. Am Geburtstag steht ein Schaf im Garten.', 'gl+17 b.kind+10']]);
KS('kschafe', [10, 40], { wu: ['schafe'], o: 'garten' }, '{kind} spart seit nem Jahr auf ein Schaf. Et fehlt nur noch wenig. Auf dem Markt steht heute eins, dat guckt, als hätt et euch schon erwartet.', [
  ['Den Rest dazulegen', 'Dat Schaf heißt Hannelore. Et geht getz jeden Morgen vor euch in die Küche.', 'mk-6 b.kind+18 m.kind:schafe gl+9'],
  ['„Wo soll dat denn schlafen?“', '„In meinem Bett“, sagt {kind}. Dat hast du dir schon gedacht.', 'b.kind-4 gl+3'],
  ['Zwei nehmen, damit et nich allein is', 'Nach einem Jahr sind et elf. Keiner kann dat erklären.', 'mk-12 b.kind+22 m.kind:schafe gl+13 ru-2']]);
KS('kgeldnot', [20, 50], { r: 16, wu: ['reich', 'zocken', 'laden', 'buehne'], o: 'kueche' }, '{kind} steht im Flur und zählt die Fliesen. „Ich brauch Geld“, kommt dann. „Viel. Und frag bitte nich, wofür.“', [
  ['Geben, nich fragen', '„Danke“, sagt {kind}. Ganz leise. Ob du et je wiedersiehst, weiß keiner. Dat Geld.', 'mk-55 b.kind+19 m.kind:geld gro-12', s => s.geld > 55 * s.fak],
  ['Fragen, wofür', '„Siehste“, sagt {kind} und is schon anner Tür. Du hörst et drei Tage später vom Nachbarn: Et ging um ne Wette mit ner Ziege.', 'b.kind-9 kl+1'],
  ['„Geld nich. Aber komm wieder nach Hause.“', 'Dat alte Zimmer, dat alte Bett. {kind} bleibt sieben Wochen und geht dann mit geradem Rücken.', 'b.kind+13 gl+5 m.kind:zurueck'],
  ['„Nee.“', '{kind} nickt. Et hatte nix anderes erwartet. Dat is dat Schlimme.', 'b.kind-17 m.kind:abgewiesen gro+15']]);

// Kind haut ab: S.verschwunden zeigt auf dat Kind
S('kweg', { a: [28, 95], o: 'nacht', w: [], p: 1, r: 1, e: 1, c: s => !!s.S.verschwunden && !!s.S.figs[s.S.verschwunden] }, 'Dat Bett is gemacht. Dat is dat Erste, wat dir auffällt. {weg} macht nie dat Bett. Auf dem Kissen liegt ein Zettel: „Sucht mich nich.“', [
  ['Suchen. Die ganze Nacht', 'mut', 'Um vier Uhr früh, letzter Bahnsteig, letzte Bank. {weg} hat dat Kinn auf den Knien. Du setzt dich daneben. Keiner sagt wat, bis die erste Bahn kommt. Ihr nehmt die in die andere Richtung.', 'heimkehr gl+4 mu+3', 'Du fragst an jeder Bude, an jedem Bahnhof. Keiner hat wat gesehen. Dat Bett bleibt gemacht.', 'gl-16 fortbleibt'],
  ['Die Lampe im Fenster brennen lassen', 'Jede Nacht. Die Nachbarn fragen nich. Irgendwann stellen sie auch eine hin.', 'gl-9 fortbleibt ru+3'],
  ['„Reisende soll man nich aufhalten.“', 'Du sagst dat sehr laut. Abends deckst du aus Versehen einen Teller zu viel.', 'gl-13 fortbleibt']]);
KS('kheim', [16, 70], { p: 1, r: 1, gr: 'heimkehrer', kc: x => !!x.zurueck, o: 'kueche', a: [28, 99] }, 'Et klopft. Et regnet. Vor der Tür steht {kind}, dünner als früher, mit nem Rucksack und einem Blumenstrauß, der ma schön war. „Is noch wat Suppe da?“', [
  ['Aufmachen. Suppe', 'Drei Teller. Erst beim vierten fängt {kind} an zu erzählen. Du hörst zu, bis et hell wird.', 'b.kind+26 gl+18 m.kind:zurueck gro-30'],
  ['„Wo WARST du?“', 'Ihr brüllt beide. Dann weint ihr beide. Dann brennt die Suppe an.', 'b.kind+12 gl+10 gro-10'],
  ['Durch die Tür: „Wir geben nix.“', 'Lange Stille. Der Blumenstrauß liegt am nächsten Morgen noch auf der Stufe.', 'b.kind-35 gl-20 weg.kind m.kind:abgewiesen']]);

// ================= GEHEIMNISSE =================
S('aff1', { a: [26, 58], o: 'kneipe', w: [], gast: { name: 'Jemand', mann: false, alter: 34 }, g: 3, r: 25, c: s => !!s.fig.partner && s.hat('verheiratet') && !s.lebt('geliebt') && s.fig.partner.bez < 82 }, 'Beim Tanztee vom Kegelverein. Jemand lacht über deinen Witz. Den mit dem Pferd. Über den lacht seit elf Jahren keiner mehr. „Erzähl noch einen“, sagt die Stimme und rückt nen Stuhl näher.', [
  ['Noch einen erzählen', 'Aus einem Witz werden vier Stunden. Aus vier Stunden wird Donnerstag. Jeden Donnerstag. Du sagst zu Hause „Kegeln“. Du hasst Kegeln.', 'geliebt g.affaere gl+13 mu+2'],
  ['„Ich muss nach Hause.“', 'Zu Hause erzählst du den Witz nochma. {partner} guckt hoch. „Der Teil mit dem Hut is neu“, sagt {partner} und lächelt ein kleines bisschen.', 'b.partner+13 gl+5'],
  ['Den Stuhl wieder wegrücken und {partner} holen', 'Ihr tanzt, bis die Musik aufhört. Und dann noch ein Stück weiter.', 'b.partner+19 gl+10 ch+2']]);
S('aff2', { a: [26, 62], o: 'nacht', w: ['geliebt'], g: 9, r: 9, c: s => SYS.hatGeheim(s.S, 'affaere') }, 'Donnerstag, {geliebt}s Wohnung. Schlüssel im Schloss. „Mein Bruder!“, flüstert {geliebt}. Du stehst in Socken da. Zur Auswahl: Schrank, Balkon, Teppich.', [
  ['Schrank', 'klug', 'Da steht schon einer. Er macht Platz. Ihr nickt euch zu und redet nie wieder darüber.', 'gl+7 gr+4', 'Da is ne Mausefalle drin. Man hört dich bis Herne.', 'ge-3 gr+20'],
  ['Balkon', 'kraft', 'Du hängst zwanzig Minuten an nem Blumenkasten. Unten geht dein Nachbar vorbei, guckt hoch und grüßt.', 'kr+3 gr+12', 'Du landest im Komposthaufen. Zu Hause sagst du: „War ein guter Wurf.“', 'ge-5 gr+9'],
  ['„Guten Tag, ich bin der Klempner.“', 'charme', 'Du reparierst wirklich den Hahn. Der Bruder empfiehlt dich weiter. Du hast getz sechs Kunden.', 'mk+14 gl+8', 'Der Bruder IS Klempner.', 'gr+22 gl-3']]);
S('aff3', { a: [26, 58], o: 'park', w: ['geliebt'], g: 9, e: 1, c: s => SYS.hatGeheim(s.S, 'affaere') }, '{geliebt} sagt et ganz ruhig: „So geht dat nich weiter. Entweder du sagst et zu Hause, oder dat hier war der letzte Donnerstag.“ Auf dem Teich streiten sich zwei Enten.', [
  ['Dich für {geliebt} entscheiden', 'Du sagst et {partner} am Küchentisch. Der Kaffee wird kalt, dann der Tisch, dann dat Haus. Am Abend stehst du mit zwei Koffern bei {geliebt} im Flur.', 'trennung mitgeliebt b.kinder-22 gl-4 ru-6'],
  ['Schluss machen', '{geliebt} nickt, gibt dir deinen Schal zurück und geht. Du sitzt noch lange da. Die Enten ham sich vertragen.', '-geliebt gl-9 b.partner+4'],
  ['Noch ma vertrösten', '„Nächsten Monat, ganz bestimmt.“ Du glaubst et dir fast selber.', 'gr+18 gl-5']]);
S('aff4', { a: [27, 55], o: 'park', w: ['geliebt'], g: 12, e: 1, c: s => SYS.hatGeheim(s.S, 'affaere') && s.jahr % 2 === 0 }, 'Ein Kinderwagen. {geliebt} schiebt ihn und bleibt vor dir stehen. „Dat hier hat deine Ohren“, sagt {geliebt}. Dat Kleine guckt dich an und lacht. Du kennst dat Lachen. Et is deins.', [
  ['Heimlich jeden Monat Geld schicken', 'Ohne Absender. Auf jeden Umschlag malst du nen kleinen Dackel. Daran erkennt man dich später.', 'g.halbkind mk-35 gl-4'],
  ['Et zu Hause sagen', 'Alles. {partner} hört zu und fragt am Ende nur: „Wie heißt et?“ Dat wird lang, dat wird schwer. Aber et wird.', 'b.partner-36 b.kinder-6 gl+3 mu+8 -g.affaere F.halbkind_bekannt'],
  ['Weggehen', 'Du drehst dich nich um. Du hörst dat Lachen noch bis zum Bahnhof. Und danach.', 'g.halbkind gl-18']]);
S('auf_affaere', { a: [20, 99], o: 'kueche', w: [], p: 1, r: 1, e: 1, c: s => s.S.auf === 'affaere' }, 'Auf dem Küchentisch liegt ein Knopf. Er is nich von dir. Er is nich von {partner}. {partner} sitzt daneben und guckt den Knopf an, dann dich. „Du hasst Kegeln“, sagt {partner}. „Dat hätt mir auffallen müssen.“', [
  ['Alles zugeben', .55, '{partner} schläft zwei Monate bei der Schwester. Dann steht der Koffer wieder im Flur. „Ein Versuch“, sagt {partner}. „Einer.“', 'b.partner-34 b.kinder-8 gl-8 m.partner:erwischt -geliebt', '„Danke für die Wahrheit“, sagt {partner}. „Sie kommt drei Jahre zu spät.“ Die Tür geht leise zu. Leise is schlimmer.', 'trennung b.kinder-16 gl-20 -geliebt', s => !!s.fig.partner],
  ['„Dat is vom Bowling.“', '{partner} steht auf, zieht den Mantel an und nimmt den Knopf mit. Den Rest von dir nich.', 'trennung b.kinder-22 gl-18 ru-9 -geliebt', s => !!s.fig.partner],
  ['Sich hinsetzen', 'Et weiß getz sowieso die ganze Straße. Komischerweise is et leichter als vorher.', 'ru-6 gl-3 -geliebt', s => !s.fig.partner]]);
S('auf_halbkind', { a: [20, 99], o: 'siedlung', w: [], gast: { name: 'Fremdes Kind', mann: true, alter: 19 }, p: 1, r: 1, e: 1, c: s => s.S.auf === 'halbkind' }, 'Et schellt. Vor der Tür steht jemand Junges mit nem Schuhkarton voller Briefumschläge. Auf jedem is ein kleiner Dackel gemalt. „Ich glaub“, sagt die Stimme, „die sind von Ihnen.“ Hinter dir wird et sehr still am Tisch.', [
  ['„Komm rein.“', 'Ein Stuhl wird dazugestellt. Keiner weiß, wat man sagt. Dann fragt eins von den Kindern: „Kannste Skat?“ Kann et. Sehr gut sogar. Woher bloß.', 'b.partner-20 b.kinder-4 gl+12 ru-4 F.halbkind_bekannt'],
  ['„Da ham Sie sich geirrt.“', 'Der Karton bleibt auf der Stufe stehen. Am Tisch isst keiner weiter. Alle ham die Ohren gesehen.', 'b.partner-26 b.kinder-18 gl-20 ru-12'],
  ['Rausgehen und die Tür hinter dir zumachen', 'Ihr geht dreimal um den Block. Beim dritten Mal hakt et sich bei dir ein. Du musst et trotzdem drinnen erklären.', 'b.partner-22 b.kinder-6 gl+5 F.halbkind_bekannt']]);
S('auf_unterwelt', { a: [16, 99], o: 'kueche', w: [], p: 1, r: 1, c: s => s.S.auf === 'unterwelt' }, 'Dat Essen steht auf dem Tisch. Daneben: elf Taschenuhren, ne falsche Nase und ein Zettel mit „Donnerstag, Tunnel 3, Stulle bringt Stullen“. Deine Familie guckt dich an. „Willst du uns wat sagen?“', [
  ['Die Wahrheit', 'Lange Stille. Dann fragt Omma: „Und wat verdient man da so?“', 'b.partner-14 b.kinder-4 gl+6 mu+3 m.partner:gebeichtet'],
  ['„Ich bin im Karnevalsverein.“', 'charme', 'Alle wollen getz zum Umzug kommen. Ihr müsst einen veranstalten. Finger-Paule geht als Biene.', 'gl+9 re+5 mk-12 ch+3', '„Et is August.“', 'b.partner-22 gl-4 m.partner:erwischt'],
  ['„Je weniger ihr wisst, desto besser.“', 'Dat war der falsche Satz. {partner} räumt den Tisch ab. Mit dir drauf, fast.', 'b.partner-26 b.kinder-9 gl-7', s => !!s.fig.partner],
  ['Aufhören. Versprochen', 'Du sagst et, und du meinst et. Am nächsten Tag bringst du die Uhren zurück. Alle elf. Eine geht seitdem richtig.', 'U.weg b.partner+16 b.kinder+9 gl+8 mk-30']]);
S('auf_buecher', { a: [20, 99], o: 'amt', w: [], gast: { name: 'Herr vom Finanzamt', mann: true, alter: 55 }, p: 1, r: 1, c: s => s.S.auf === 'buecher' }, 'Der Herr vom Finanzamt hat zwei Bücher vor sich liegen. Beide sind deine. In dem einen geht et dir schlecht. In dem andern geht et dir hervorragend. „Welches“, fragt er, „is denn dat lustige?“', [
  ['Nachzahlen, alles', 'Du blätterst dat Geld auf den Tisch. Er zählt et zweimal. „Dat war dat Erfreulichste diese Woche“, sagt er.', 'mk-90 gl+3 fi-4'],
  ['„Dat is ein Roman.“', 'charme', 'Er liest bis Mitternacht. „Spannend“, sagt er. „Aber dat Ende is unglaubwürdig.“ Er lässt et bei der Hälfte.', 'mk-45 ch+4 gl+6', 'Er mag keine Romane.', 'mk-120 ru-10 fi-10 gl-8'],
  ['Et drauf ankommen lassen', .4, 'Der Richter findet den Fehler im Formular. Sein eigener. Ihr geht beide wortlos raus.', 'gl+9 mu+3', 'Et wird teuer. Und et wird vergittert.', 'mk-70 knast+1 ru-14 gl-12']]);
S('auf_spiel', { a: [18, 99], o: 'kneipe', w: [], gast: { name: 'Zwei-Meter-Inge', mann: false, alter: 44 }, p: 1, r: 1, c: s => s.S.auf === 'spiel' }, 'Du kommst nach Hause, und auf deinem Sessel sitzt ne sehr große Frau und isst deinen Kuchen. „Du schuldest dem Klub noch wat“, sagt sie freundlich. „Guter Kuchen.“', [
  ['Bezahlen', 'Et tut weh. Sie gibt dir ne Quittung und dat Rezept für nen besseren Kuchen.', 'mk-80 gl-3'],
  ['Um alles spielen, eine Runde', 'skat:klug', 'Sie legt die Karten hin und lacht, dat die Gläser klirren. „Quitt“, sagt sie. Und nimmt den Kuchen mit.', 'gl+16 ch+2', 'Et wird dat Doppelte. Und der Sessel is auch weg.', 'mk-160 gl-14 b.partner-14'],
  ['Et {partner} sagen, sofort', '{partner} guckt Zwei-Meter-Inge an. Zwei-Meter-Inge guckt {partner} an. Et wird halbiert. Keiner weiß, wie.', 'mk-40 b.partner-10 gl+2', s => !!s.fig.partner]]);
S('auf_name', { a: [20, 99], o: 'amt', w: [], p: 1, r: 1, c: s => s.S.auf === 'name' }, '„Hier stimmt wat nich“, sagt der Mann vom Amt. „Ihre Familie heißt erst seit damals so. Davor gibt et Sie gar nich.“ Du hast et all die Jahre gewusst.', [
  ['Die Geschichte erzählen', 'Von dem Schiff, dem Feuer und dem Mann, der seinen Namen verschenkt hat. Der Beamte klappt die Akte zu. „Dann heißen Sie eben so“, sagt er.', 'gl+12 ru+5 F.name_geklaert'],
  ['„Tippfehler.“', 'charme', '„Kommt vor“, sagt er. Bei ihm auch. Er hieß ma Schmidt.', 'gl+6 ch+2', 'Et steht am Samstag inner Zeitung. Die Leute grüßen dich getz mit zwei Namen.', 'ru-7 gl-5']]);
S('auf_bild', { a: [20, 99], o: 'kueche', w: [], gast: { name: 'Eine Dame', mann: false, alter: 62 }, p: 1, r: 1, e: 1, c: s => s.S.auf === 'bild' }, 'Ne alte Dame sitzt in deiner Küche und legt ein Foto auf den Tisch. Drauf: ihr Elternhaus. An der Wand: dat Bild, dat bei dir im Keller steht. „Ich will nix Böses“, sagt sie. „Ich will et nur noch ma sehen.“', [
  ['Et ihr geben', 'Sie hält et im Arm wie ein Kind. Zu Weihnachten kommt ein Päckchen. Jedes Jahr.', 'gl+16 ru+9 F.bild_zurueck'],
  ['Et ihr zeigen, aber behalten', 'Sie guckt lange. „Danke“, sagt sie. Du hättest dich lieber anschreien lassen.', 'gl-14 ru-5'],
  ['„Dat Bild gibt et nich mehr.“', 'Sie nickt, trinkt den Kaffee aus und spült die Tasse. Du kannst nie wieder in den Keller, ohne dat et guckt.', 'gl-18 ru-9']]);
S('auf_brief', { a: [20, 99], o: 'siedlung', w: ['freund'], p: 1, r: 1, e: 1, c: s => s.S.auf === 'brief' }, '{freund} hat beim Schrankrücken den Brief gefunden. Den, den du vor Jahren abgeben solltest. Er war für {freund}. Er is noch zu.', [
  ['„Ich hatte Angst, dat du gehst.“', '{freund} liest, sitzt lange da und sagt: „Ich wär auch gegangen.“ Und nach ner Pause: „Gut, dat ich noch hier bin. Trotzdem Mistkerl.“', 'b.freund-14 gl+4 mu+4'],
  ['„Welcher Brief?“', '{freund} hält ihn hoch. Dein Daumenabdruck is drauf. Aus Marmelade.', 'b.freund-40 gl-12'],
  ['Zusammen lesen', 'Et war ne Stelle in Amerika. Und ne Frau namens Mabel. Ihr schreibt ihr. Sie schreibt zurück. Sie hat elf Enkel.', 'b.freund-4 gl+9 ch+2']]);
S('briefgeheim', { a: [18, 45], o: 'siedlung', w: ['freund'], g: 1.3, c: s => s.bez('freund') > 55 }, 'Der Postbote drückt dir nen Brief für {freund} in die Hand. Aus Amerika. Du hältst ihn gegen dat Licht: „… Stelle … sofort … Überfahrt bezahlt …“ {freund} is der beste Freund, den du hast.', [
  ['Sofort rüberbringen', '{freund} liest ihn, faltet ihn und sagt: „Und wer passt dann auf dich auf?“ Er bleibt.', 'b.freund+20 gl+9 mu+2'],
  ['In die Schublade', 'Nur bis morgen, denkst du. Dann is et übermorgen. Dann is et zu spät, um et zu erklären.', 'g.brief gl-7'],
  ['Selber hinschreiben und fragen, ob zwei Plätze frei sind', 'Is nich. „But nice letter“, steht drauf. Den hängt ihr euch beide auf.', 'b.freund+12 kl+2 gl+6']]);
S('namegeheim', { a: [15, 45], o: 'nacht', w: ['vater'], g: 1.6, c: s => !s.hatFam('name_geklaert') && !SYS.hatGeheim(s.S, 'name') }, 'Vatter hat ein Glas zu viel und macht die Tür zu. „Wir heißen gar nich so, wie wir heißen“, sagt er. „Mein Oppa hat sich den Namen ausgeliehen. Von einem, der ihn nich mehr gebraucht hat. Dat weiß keiner. Getz weißt du et.“', [
  ['Et für dich behalten', 'Beim Unterschreiben zögerst du seitdem immer ne Sekunde.', 'g.name b.vater+9 kl+2'],
  ['„Wie hießen wir denn?“', 'Er sagt et. Et klingt schön. Ihr sagt et beide ein paarmal leise vor euch hin, wie wat Verbotenes.', 'g.name b.vater+14 gl+7'],
  ['Am Montag zum Amt und et richtigstellen', 'Et dauert neun Monate und vier Beamte. Am Ende bleibt alles, wie et is, nur mit Stempel.', 'mu+4 b.vater-7 kl+3 F.name_geklaert']]);
S('bilderkeller', { j: [1945, 1951], a: [18, 60], o: 'truemmer', w: [], g: 2 }, 'Im Schutt findest du ein Bild. Öl, goldener Rahmen, kein Kratzer. Hinten steht ein Name. Von den Leuten hat seit Jahren keiner wat gehört. Et is niemand da außer dir.', [
  ['Mitnehmen und verstecken', 'Et steht getz im Keller, mit nem Laken drüber. Du redest dir ein, dat du nur drauf aufpasst.', 'g.bild gl-3'],
  ['Beim Amt abgeben', 'Der Beamte schreibt sehr lange und sehr ordentlich. „Dat bringt sonst keiner her“, sagt er.', 'ru+8 gl+7'],
  ['Den Namen auf der Rückseite suchen', 'klug', 'Elf Briefe in vier Länder. Der zwölfte kommt zurück, aus Haifa. Ne Schwester lebt. Dat Bild reist im Kartoffelsack.', 'gl+17 ru+10 kl+3 F.bild_zurueck', 'Elf Briefe, elfmal „unbekannt verzogen“. Du gibst et ins Museum, mit dem Namen drunter.', 'gl+5 ru+6']]);
S('zweitesbuch', { a: [22, 65], o: 'betrieb', w: [], firma: 1, g: 3, c: s => !!s.firma && !SYS.hatGeheim(s.S, 'buecher') }, 'Et is Abend, der Laden is zu, und du starrst auf die Steuer. Dein Bleistift schwebt über ner Zahl. Wenn man die Acht oben zumacht, isset … auch ne Acht. Aber ne Null weniger würde keiner merken.', [
  ['Ein zweites Buch anlegen', 'Dat eine für dat Amt, dat andere für dich. Du schläfst schlecht, aber auf mehr Geld.', 'g.buecher mk+75 gl-3'],
  ['Ehrlich bleiben', 'Et tut weh. Dann machst du dat Licht aus und schläfst wie ein Stein.', 'gl+6 ru+3 fi+3'],
  ['Den Steuerberater fragen', 'Er findet drei Sachen, die ganz legal sind. Eine davon is dein Dackel.', 'mk+22 kl+3']]);
S('spielkasse', { a: [20, 60], o: 'kneipe', w: ['freund'], g: 1.5, c: s => !SYS.hatGeheim(s.S, 'spiel') }, 'Hinterzimmer. Et wird um richtiges Geld gespielt. Du hast grad dreimal gewonnen, und alle sind auf einmal sehr nett. {freund} zupft an deinem Ärmel.', [
  ['Aufstehen, solang et gut is', 'Alle maulen. Draußen zählt ihr nach und kauft vom Gewinn ne riesige Wurst.', 'mk+20 gl+8 b.freund+5'],
  ['Noch eine Runde', 'skat:klug', 'Du räumst ab. Der Wirt schließt hinter dir ab und trinkt nen Schnaps auf dich.', 'mk+85 gl+13 ru+2', 'Weg. Alles weg. Und noch wat, wat du gar nich hattest. „Kannste ja abzahlen“, sagt einer freundlich.', 'mk-30 g.spiel gl-13'],
  ['{freund} für dich spielen lassen', '{freund} gewinnt ein Huhn. Keiner hatte ein Huhn gesetzt.', 'gl+9 b.freund+6']]);
S('verdacht', { a: [28, 68], o: 'kueche', w: ['partner'], g: 2.5, c: s => s.hat('verheiratet') && !SYS.hatGeheim(s.S, 'affaere') }, '{partner} kommt seit drei Wochen zu spät, riecht nach nem fremden Parfüm und lügt. Schlecht. „Ich war beim Zahnarzt.“ – „Nachts?“ – „Et war dringend.“', [
  ['Nachgehen', .6, 'Du schleichst hinterher, bis in nen Keller. Licht an. Vierzig Leute brüllen „ÜBERRASCHUNG!“ Du hattest dein eigenes Jubiläum vergessen.', 'gl+17 b.partner+14 ru+3', 'Da steht {partner}, Hand in Hand, unter ner Laterne. Et is kein Zahnarzt.', 'gl-22 b.partner-38'],
  ['Offen fragen', '{partner} wird rot. „Ich lern tanzen“, sagt {partner}. „Für dich. Du trittst mir seit zwanzig Jahren auf die Füße, da wollt wenigstens EINER et können.“', 'b.partner+16 gl+10'],
  ['Nix sagen und schlecht schlafen', 'Et klärt sich nie. Dat is auch ne Antwort. Aber keine schöne.', 'gl-9 b.partner-9']]);

// Wat die Ahnen mit ins Grab genommen haben
const NL = (k, o, t, a, x = {}) => S('nach_' + k, { a: [8, 90], o, w: [], p: 1, r: 1, ...x, c: s => (s.S.nachlass || []).some(n => n.k === k && s.jahr >= n.ab) }, t, a);
NL('halbkind', 'siedlung', 'Ein Brief vom Amt: Du hast ein Geschwister. Oder ne Tante. Dat Amt is sich nich sicher. {nachlass} hat jahrelang Umschläge mit kleinen Dackeln verschickt und kein Wort gesagt. Getz steht da jemand mit nem Kuchen und deinen Ohren.', [
  ['Umarmen', 'Ihr redet neun Stunden. Ihr lacht an denselben Stellen. Zu Weihnachten braucht ihr nen längeren Tisch.', '-n.halbkind gl+17 F.halbkind_bekannt ru+3'],
  ['Erst ma Kaffee', 'Vorsichtig, mit Untertasse. Nach dem zweiten Stück Kuchen fragt ihr euch gleichzeitig: „Hat er bei dir auch so komisch geniest?“', '-n.halbkind gl+11 F.halbkind_bekannt'],
  ['Tür zu', 'Der Kuchen steht noch drei Tage auf der Stufe. Dann isst ihn ne Taube.', '-n.halbkind gl-13']], { gast: { name: 'Jemand mit deinen Ohren', mann: true, alter: 40 } });
NL('affaere', 'kueche', 'Beim Ausräumen fällt ein Bündel Briefe aus {nachlass}s Mantel. Mit Schleife. „Mein lieber Donnerstag“, fängt jeder an. Et sind über hundert.', [
  ['Lesen', 'Et is schön geschrieben. Dat is dat Schlimme. Du hast nen fremden Menschen kennengelernt, den du dein Leben lang kanntest.', '-n.affaere gl-4 kl+3 ch+2'],
  ['Verbrennen, ungelesen', 'Einer fliegt aus dem Ofen, dem Schornstein raus und über die Straße. Den fängt der Postbote.', '-n.affaere gl+3 ru-3'],
  ['Den Absender besuchen', 'Ne winzige Wohnung, zwei Tassen auf dem Tisch. „Ich deck immer noch für zwei“, sagt die Stimme. „Donnerstags.“ Ihr trinkt Kaffee.', '-n.affaere gl+10 ch+3']]);
NL('buecher', 'amt', '{nachlass} hat zwei Bücher hinterlassen. In einem steht, wat dat Amt wissen darf. In dem andern steht: „Falls du dat findest, der Rest liegt unter der dritten Diele.“', [
  ['Unter die dritte Diele gucken', 'Ein Einmachglas, voll. Und ein Zettel: „Kauf wat Unvernünftiges.“', '-n.buecher mk+130 gl+13'],
  ['Alles dem Amt sagen', 'Der Beamte is so gerührt, dat er dir die Hälfte lässt. „Is ja schon verjährt“, murmelt er.', '-n.buecher mk+50 ru+9 gl+5']]);
NL('name', 'nacht', 'Hinten in der Familienbibel klebt ne Seite. Du löst sie vorsichtig ab. Da steht ein ganz anderer Name. Und drunter, in {nachlass}s Schrift: „Dat war ma unserer. Frag nich. Oder frag doch.“', [
  ['Fragen, in allen Archiven', 'klug', 'Ein Dorf, ein Schiff, ein Feuer. Zwei Männer, die Namen getauscht ham, damit einer weiterleben konnte. Der andere wart ihr.', '-n.name kl+6 gl+14 F.name_geklaert', 'Dat Archiv is ma abgebrannt. Übrig is ein Foto: Leute auf nem Kai, alle winken. Einer hat deine Haltung.', '-n.name kl+3 gl+7'],
  ['Die Seite wieder zukleben', 'Du legst nen eigenen Zettel dazu, für den Nächsten.', '-n.name gl+5 F.name_offen']]);
NL('bild', 'kueche', 'Unter nem Laken im Keller: ein Ölbild im goldenen Rahmen. Hinten steht ein fremder Name. {nachlass} hat nie wat gesagt. Du guckst dir die Daten an und weißt auf einmal, warum.', [
  ['Die Familie suchen', 'Drei Jahre, neun Länder, ein Anruf: „Dat hing über Ommas Klavier.“ Am Telefon weinen zwei Leute, die sich nich kennen.', '-n.bild gl+19 ru+12 F.bild_zurueck'],
  ['Verkaufen', 'Et bringt viel. Du kaufst dir wat davon, und jedes Mal, wenn du et anguckst, guckt et zurück.', '-n.bild mk+260 gl-14 ru-6'],
  ['Laken drüber', 'Du machst dat Licht aus. Dat hat {nachlass} auch immer so gemacht.', '-n.bild g.bild gl-9']], { e: 1 });
NL('brief', 'kueche', 'In {nachlass}s Schublade liegt ein zugeklebter Brief, an jemand ganz anderen. Uralt. Den hätte jemand ma abgeben sollen.', [
  ['Ihn abgeben. Getz noch', 'Die Enkelin macht auf. Sie liest ihn vor, im Hausflur, laut. Danach is et ne Minute still, und dann lädt sie dich zum Essen ein.', '-n.brief gl+13 ch+3 ru+4'],
  ['Aufmachen', 'Et is ein Kochrezept. Für nen Moment bist du sehr enttäuscht. Dann kochst du et.', '-n.brief gl+9 ge+2']]);

// ================= TESTAMENT UND ERBSTREIT =================
S('testament2', { a: [58, 90], o: 'amt', w: [], p: 1, c: s => !s.S.testament && s.kinder.filter(k => k.lebt).length > 1 }, 'Der Notar schiebt dir ein leeres Blatt hin. „Sie haben mehrere Kinder“, sagt er. „Ich hatte ma nen Fall, da ging et um ne Suppenkelle. Die reden seit vierzig Jahren nich.“ Draußen warten alle und tun so, als hätten se nich gehorcht.', [
  ['Alle kriegen dat Gleiche', 'Du schreibst et groß und unterstreichst et zweimal. Unter „Familie“ kannst du et jederzeit ändern.', 'T.gleich gl+6'],
  ['Dat Lieblingskind kriegt dat meiste', 'Du schreibst nen Namen. Deine Hand zittert ein bisschen. Unter „Familie“ kannst du et jederzeit ändern.', 'T.lieb gl-2'],
  ['„Dat solln die unter sich ausmachen.“', 'Der Notar seufzt und bestellt sich schon ma nen größeren Aktenschrank.', 'gl+3']]);
S('testamentraus', { a: [60, 95], o: 'kueche', w: ['kind'], k: [18, 75], kc: (x, s) => s.S.testament && s.S.testament.art === 'lieb' && s.S.testament.id !== x.id, g: 8 }, '{kind} hat dat Testament gelesen. Et lag offen. „Da steht mein Name nur einmal“, sagt {kind}. „Bei den Suppentellern.“', [
  ['Et zerreißen und neu schreiben', 'Ihr schreibt et zusammen. Mit den Suppentellern fangt ihr an.', 'T.gleich b.kind+18 gro-20 gl+6'],
  ['Erklären, warum', 'charme', '„Weil du et ohne schaffst“, sagst du. {kind} schluckt. Dat hat {kind} noch nie von dir gehört.', 'b.kind+9 gro-8', 'Et gibt keine guten Worte dafür. Du findest jedenfalls keine.', 'b.kind-14 gro+20'],
  ['„Dat sind GUTE Teller!“', '{kind} geht. Einer von den Tellern fehlt danach.', 'b.kind-20 gro+26']]);

const STR = (id, t, a, x = {}) => S('streit_' + id, { a: [14, 99], o: 'kueche', w: ['gegner'], p: 1, r: 1, nochmal: 1, gr: 'streit', ...x, c: s => { const X = s.S.streit; return !!X && X.stand === 'offen' && s.jahr >= X.ab && (x.du || !(X.seite === 'du' && !X.runde)) && (!x.c || x.c(s, X)); } }, t, a);
STR('teller', 'Der erste Sonntag nach der Beerdigung. {gegner} klebt kleine Zettel auf die Möbel. Mit Namen. Auf allen steht derselbe. „Ich nehm nur, wat mir zusteht“, sagt {gegner} und klebt einen auf den Kuchen.', [
  ['Selber Zettel kleben', 'Nach zwei Stunden sieht man die Möbel nich mehr. Ihr streitet um ne Gießkanne. Keiner von euch hat Blumen.', 'st+13 gl-6'],
  ['„Nimm. Et sind nur Möbel.“', '{gegner} hat mit Widerstand gerechnet und steht getz da, mit ner Anrichte im Arm. „So war dat nich gemeint“, kommt dann. Leise.', 'st-14 ru+2 gl+2'],
  ['Den Kuchen aufteilen, wie früher: einer schneidet, der andere sucht aus', 'charme', 'Ihr guckt beide dat Messer an und müsst lachen. Der Zettel klebt auf {gegner}s Stück. {gegner} isst ihn mit.', 'st-20 gl+8', '{gegner} sucht sich dat größere Stück aus. Und sagt, du hättst schief geschnitten.', 'st+5']]);
STR('uhr', 'Et geht um die Taschenuhr. Nich um dat Haus, nich um dat Geld. Um die Uhr. Sie geht seit dreißig Jahren falsch. „Die hat er MIR versprochen“, sagt {gegner}. Dir auch.', [
  ['Hergeben', '{gegner} nimmt sie und kann nich „danke“ sagen. Aber zu Ostern liegt ne Postkarte da. Ohne Text. Mit Hase.', 'st-12 gl-3'],
  ['Abwechselnd, jedes Jahr einer', 'Ihr macht nen Vertrag. Bei der Übergabe seht ihr euch wenigstens einmal im Jahr.', 'st-15 gl+4 kl+1'],
  ['Behalten', 'Sie tickt nachts so laut, dat du sie innen Schrank legst. Unter drei Pullover. Du hörst sie trotzdem.', 'st+14 gl-5']]);
STR('anwalt', 'Post vom Anwalt. {gegner} klagt. Auf vier Seiten steht, wat du alles nich verdient hast. Seite drei stimmt sogar.', [
  ['Auch nen Anwalt nehmen', .5, 'Du gewinnst. Der Richter liest den Namen auf der einen Seite und dann auf der andern. „Derselbe“, sagt er. „Schade.“', 'mk+45 st+22 gl-8 m.gegner:gericht', 'Du verlierst. {gegner} guckt dich nich an beim Rausgehen. Gewonnen sieht anders aus.', 'mk-80 st+14 gl-12 m.gegner:gericht'],
  ['Hingehen, ohne Anwalt, mit Kuchen', 'mut', 'Du klingelst. {gegner} macht auf, sieht den Kuchen und macht dir Platz. Die Klage dient dem Tisch getz als Unterlage, der wackelt.', 'st-24 mu+4 gl+7', 'Die Tür bleibt zu. Du stellst den Kuchen hin. Oben bewegt sich die Gardine.', 'st-4 gl-5'],
  ['Zahlen, damit Ruhe is', 'Et is Ruhe. Et is ne ganz andere Ruhe als die, die du wolltest.', 'mk-70 st-7 gl-4']], { o: 'amt', e: 1 });
STR('beerdigung', 'Auf nem Familienfest. Ihr sitzt an verschiedenen Enden vom Tisch, und zwischen euch sitzt ne Tante, die alles laut wiederholt. „{gegner} sagt, du sollst dich schämen!“, ruft sie dir ins Ohr.', [
  ['„Sag {gegner}, selber!“', 'Dat geht vierzig Minuten so. Die Tante is am Ende heiser und glücklich.', 'st+11 gl+2'],
  ['Aufstehen und den Platz mit der Tante tauschen', 'mut', 'Ihr sitzt nebeneinander und guckt geradeaus. Dann schiebt {gegner} dir wortlos dat letzte Schnitzel rüber.', 'st-19 mu+3 gl+7', '{gegner} steht auch auf und tauscht mit dem Pastor.', 'st+4'],
  ['Ein Lied von früher anstimmen', 'charme', 'Erst singt keiner. Dann {gegner}, zweite Stimme, wie immer zu tief. Am Ende singt der ganze Saal.', 'st-22 gl+12', 'Et war dat falsche Lied. Et war dat Lied vonner Beerdigung.', 'st+6 gl-4']], { o: 'kneipe' });
STR('geruecht', '{gegner} erzählt im Viertel rum, du hättst am Sterbebett die Unterschrift geführt. An der Bude wird et still, wenn du kommst.', [
  ['Hingehen und vor allen fragen: „Glaubst du dat wirklich?“', 'mut', '{gegner} guckt auf die Schuhe. „Nee“, sagt {gegner}. Vor allen. Dat war schwer, und du hast et gesehen.', 'st-17 ru+7 mu+3', '„Ja“, sagt {gegner}. Vor allen.', 'st+15 ru-7 gl-10'],
  ['Wat Schlimmeres über {gegner} erzählen', 'Et stimmt sogar. Getz reden sie über euch beide. Der Name war ma wat wert.', 'st+21 ru-10 gl-6'],
  ['Schweigen', 'Nach ein paar Monaten reden se über wat anderes. Du hast dir jedes Gesicht gemerkt.', 'st+3 ru-3 gl-4']], { o: 'bude', e: 1 });
STR('konkurrenz', '{gegner} macht nen eigenen Laden auf. Genau gegenüber. Mit fast demselben Namen, nur in Gold. Eröffnungsangebot: „Alles, wat drüben, nur ehrlich.“', [
  ['Kampf!', 'Du hängst ein größeres Schild auf. {gegner} auch. Man sieht eure Schilder inzwischen aus dem Zug.', 'streit.konk st+16 fi+4 mk-30'],
  ['Zur Eröffnung nen Blumentopf bringen', '{gegner} weiß nich, wohin damit. Er steht seitdem im Schaufenster. Ganz vorne.', 'st-15 gl+4 fi-2'],
  ['{gegner} dat Geschäft teilen anbieten', 'charme', 'Ihr sitzt bis Mitternacht über den Büchern. Zwei Läden, eine Familie. Die Straße atmet auf.', 'st-25 fi+12 gl+9', '„Zu spät“, sagt {gegner} und poliert dat goldene Schild.', 'streit.konk st+5']], { o: 'betrieb', c: s => !!s.firma });
STR('krank', '{gegner} liegt im Krankenhaus. Nix Schlimmes, heißt et. Du stehst seit zehn Minuten vor der Tür mit ner Tüte Trauben. Du hast schon die Hälfte gegessen.', [
  ['Reingehen', '„Ach“, sagt {gegner}. „Du.“ Und dann: „Setz dich, du stehst im Licht.“ Ihr esst den Rest der Trauben. Über dat Erbe redet keiner.', 'st-21 gl+8'],
  ['Die Tüte der Schwester geben', '„Von wem soll ich sagen?“ – „Von keinem.“ {gegner} erkennt et am Knoten.', 'st-9 gl+1'],
  ['Wieder gehen', 'Du erzählst zu Hause, et wär keine Besuchszeit gewesen.', 'st+10 gl-9']], { o: 'arzt', e: 1 });
STR('kinder', 'Deine Kinder und die von {gegner} spielen zusammen im Hof. Sie wissen von nix. „Komm da weg!“, ruft {gegner} aus dem Fenster. Du hattest auch grad den Mund aufgemacht. Für denselben Satz.', [
  ['Den Mund wieder zumachen', '{gegner} guckt runter, du guckst hoch. Beide hören die Kinder lachen. Dat Fenster bleibt offen, aber et kommt nix mehr raus.', 'st-13 gl+4'],
  ['Mitspielen', 'Nach ner Viertelstunde steht {gegner} im Tor. „Ich spiel nich gegen dich“, sagt {gegner}, „ich spiel gegen DIE.“', 'st-19 gl+11 b.kinder+6'],
  ['„Rein mit euch!“', 'Zwei Türen knallen gleichzeitig. Im Hof liegt noch der Ball.', 'st+14 gl-7 b.kinder-6']], { o: 'siedlung', c: s => s.kinder.some(k => k.lebt && s.jahr - k.geb > 3 && s.jahr - k.geb < 14) });
STR('du', 'Im Testament steht alles für {gegner}. Bei dir steht: „die Gartenzwerge“. Et sind vier. Einer hat keinen Kopf. {gegner} sagt: „Ich kann da auch nix für.“', [
  ['Klagen', .5, 'Du kriegst deinen Teil. {gegner} überweist et mit dem Betreff „Bitte sehr“.', 'mk+120 st+20 gl-3 m.gegner:gericht', 'Dat Testament gilt. Du hast getz vier Zwerge und nen Anwalt zu bezahlen.', 'mk-50 st+13 gl-12 m.gegner:gericht'],
  ['Die Zwerge nehmen und lachen', '{gegner} guckt dich lange an. Am Abend steht {gegner} vor deiner Tür, mit nem Umschlag. „Die Hälfte. Er war immer schon ein Dickkopf.“', 'st-26 mk+90 gl+12 ch+2', s => !s.S.streit || !s.S.streit.fest],
  ['Die Zwerge nehmen und nie wieder anrufen', 'Du stellst sie so auf, dat sie alle in {gegner}s Richtung gucken. Auch der ohne Kopf.', 'st+12 gl-7']], { du: 1, c: (s, X) => X.seite === 'du' && !X.runde });
STR('foto', 'Du findest ein Foto: {gegner} und du, sechs und acht, in derselben zu großen Hose. Jeder in einem Bein. Ihr seid damit wirklich einmal um den Block.', [
  ['Et {gegner} schicken', 'Zurück kommt dasselbe Foto. Auf der Rückseite steht: „Du hast mich damals gezogen.“', 'st-17 gl+7'],
  ['Et zerreißen', 'Genau in der Mitte. Dat war eigentlich dat Schöne an der Hose.', 'st+9 gl-12'],
  ['Die Hose suchen', 'Sie is noch da. Du ziehst ein Bein an und klingelst. {gegner} guckt runter, guckt hoch. Und steigt ein.', 'st-28 gl+16 ch+2', s => s.S.streit && !s.S.streit.fest]], { o: 'nacht' });
const STE = (id, st, t, a, x = {}) => S('ende_' + id, { a: [14, 99], o: 'kueche', w: st === 'tot' ? [] : ['gegner'], p: 1, r: 1, nochmal: 1, gr: 'ende_' + st, ...x, c: s => { const X = s.S.streit; return !!X && X.stand === st && (!x.c || x.c(X)); } }, t, a);
STE('gut1', 'gut', '{gegner} steht vor der Tür. Unterm Arm: die Anrichte. Also ein Teil davon. „Die passt bei mir nich“, sagt {gegner}. „Die hat nur bei uns gepasst.“', [
  ['Zusammen reintragen', 'Sie is schwer. Ihr flucht wie damals. In der einen Schublade liegt noch der Zettel mit dem Namen drauf. {gegner} isst ihn auf.', 'streit.gut m.gegner:vertragen gl+19'],
  ['„Dat hat ja gedauert.“', '„Selber“, sagt {gegner}. Mehr braucht et bei euch nich.', 'streit.gut m.gegner:vertragen gl+16']]);
STE('gut2', 'gut', 'Et is nix Besonderes passiert. {gegner} hat einfach angerufen und gefragt, wie man Muttis Kartoffelsalat macht. Ihr habt zwei Stunden über Gurken geredet. Seitdem ruft {gegner} jeden Sonntag an.', [
  ['Gurkenwasser. IMMER Gurkenwasser', '„Wusst ich doch“, sagt {gegner}. Man hört, wie et lächelt.', 'streit.gut m.gegner:vertragen gl+17'],
  ['Hinfahren und ihn zusammen machen', 'Ein Eimer voll. Ihr esst drei Tage dran. Beim vierten Teller sagt {gegner}: „Tschuldigung.“ Du hast den Mund voll und nickst.', 'streit.gut m.gegner:vertragen gl+20 ge-1']]);
STE('kalt1', 'kalt', 'Et gab keinen Knall. Irgendwann hat einfach keiner mehr angerufen. Du weißt von {gegner} nur noch, wat die Leute anner Bude erzählen. Letzte Woche seid ihr euch begegnet. Ihr habt beide so getan, als wär wat im Schaufenster.', [
  ['Weitergehen', 'Im Schaufenster waren Gebisse. Du hast sie dir sehr genau angeguckt.', 'streit.kalt gl-10'],
  ['Dich noch ma umdrehen', '{gegner} hatte sich auch grad umgedreht. Ihr nickt. Mehr is nich drin. Aber et war ein Nicken.', 'streit.kalt gl-4']], { e: 1, o: 'strasse' });
STE('kalt2', 'kalt', 'Zu deinem Geburtstag kommt ne Karte von {gegner}. Vorgedruckt. „Alles Gute.“ Unterschrift mit Nachnamen. Demselben wie deinem.', [
  ['Auch eine zurückschicken, mit Nachnamen', 'So geht dat getz Jahr für Jahr. Die Post is die Einzige, die davon wat hat.', 'streit.kalt gl-8'],
  ['Den Vornamen dazuschreiben', 'Im nächsten Jahr steht auf {gegner}s Karte auch einer. Klein. Mit Bleistift.', 'streit.kalt gl-2']], { e: 1 });
STE('aus1', 'aus', '{gegner} hat dat Türschild abgeschraubt und den Namen geändert. Den eigenen Nachnamen. „Ich will mit euch nix mehr zu tun haben“, steht im Brief. „Dat is mein letzter.“ Et is kein Ausrufezeichen dahinter. Dat macht et endgültig.', [
  ['Den Brief aufheben', 'Er liegt bei den Fotos. Auf allen Fotos seid ihr zu zweit.', 'streit.aus gl-20'],
  ['Hinrennen', 'Die Wohnung is leer. An der Wand sieht man noch, wo dat Bild von euch hing. Et is mitgenommen worden.', 'streit.aus gl-15']], { e: 1, o: 'nacht', c: X => !X.fest });
STE('aus2', 'aus', 'Du hast et versucht. Mit Worten, mit Kuchen, mit Stille. {gegner} steht am Bahnsteig und sagt: „Et liegt nich an dir. Ich hab dat schon gehabt, da waren wir noch klein.“ Der Zug fährt ein.', [
  ['Loslassen', 'Manche Sachen sind kaputt, bevor man sie erbt. Du winkst trotzdem, bis nix mehr da is.', 'streit.aus gl-13 mu+4'],
  ['„Meine Tür bleibt offen.“', '{gegner} nickt durch die Scheibe. Die Tür is offen geblieben. Et is nie einer durchgekommen.', 'streit.aus gl-14 ru+2']], { e: 1, o: 'bahnhof', c: X => X.fest });
STE('tot', 'tot', 'Et is zu spät. {gegner} is gestorben, und ihr wart noch mittendrin. Man gibt dir nen Karton mit deinem Namen drauf. Drin liegt dat, worum et ging. Alles. Und ein Zettel: „Wollte ich dir längst bringen.“', [
  ['Et behalten', 'Et steht getz bei dir. Du staubst et jeden Sonntag ab und entschuldigst dich dabei.', 'streit.tot gl-22'],
  ['Et den Kindern von {gegner} geben', 'Sie wissen gar nich, wat dat is. „Dat“, sagst du, „is der dümmste Gegenstand vonner Welt. Vertragt euch.“', 'streit.tot gl-10 ru+6 mu+3']], { e: 1, o: 'friedhof' });
S('spaetfrieden', { a: [40, 99], o: 'arzt', w: [], p: 1, e: 1, c: s => (s.S.riss || []).some(x => x.gen === s.gen && x.art !== 'tot' && s.jahr - x.j > 14 && s.S.figs[x.id] && s.S.figs[x.id].lebt) }, 'Dat Krankenhaus ruft an. {riss} liegt da und hat deinen Namen gesagt. Nach all den Jahren. „Et wär gut, wenn Sie bald kämen“, sagt die Schwester.', [
  ['Losfahren, sofort', .6, '{riss} is wach. Ihr guckt euch an, zwei alte Leute. „Wat war et noch ma?“, fragt {riss}. „Die Uhr“, sagst du. „Ging die nich falsch?“ Ihr lacht, bis die Schwester schimpft.', 'riss.heil gl+22', 'Du kommst zwanzig Minuten zu spät. Auf dem Nachttisch steht dat Foto mit der Hose.', 'gl-20'],
  ['Morgen', 'Et gab dann kein Morgen mehr. Du weißt noch genau, wat du an dem Abend stattdessen gemacht hast. Nix.', 'gl-26'],
  ['Anrufen', 'Man hält {riss} den Hörer hin. Ihr hört euch zehn Minuten beim Atmen zu. Dat war mehr, als die letzten Jahre gesagt wurde.', 'riss.heil gl+9']]);
S('cousin', { a: [10, 60], o: 'siedlung', w: [], gast: { name: 'Cousin', mann: true, alter: 28 }, p: 1, c: s => (s.S.riss || []).some(x => x.gen < s.gen && s.jahr - x.j > 6) }, 'Auf der Straße spricht dich jemand an. „Wir ham denselben Nachnamen“, sagt er. „Also, wir HATTEN.“ Et is ein Enkel von {riss}. Von dem Teil der Familie, über den bei euch nie einer redet.', [
  ['„Worum ging et da eigentlich?“', 'Er weiß et auch nich. Ihr fragt alle, die noch leben. Et ging um ne Suppenkelle. Ihr kauft zusammen eine neue und hängt sie auf.', 'riss.cousin gl+18 ru+5 F.familie_ganz'],
  ['„Mit euch reden wir nich.“', 'Er nickt. „Ham die bei uns auch gesagt.“ Du merkst, dat du gar nich weißt, warum.', 'gl-9 riss.cousin'],
  ['Ihn mit nach Hause nehmen', 'Omma guckt ihn an, geht in die Küche und kommt mit nem Teller wieder. „Setz dich“, sagt sie. „Der Platz war immer frei.“', 'riss.cousin gl+20 F.familie_ganz b.omma+6 b.mutter+4']]);

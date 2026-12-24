// Was die fünf Nachbarn sagen. {n} = Name der Spielfigur, {s} = Spitzname, den die Figur vergibt
export const FUENF = ['ottilie', 'bruno', 'fips', 'kasimir', 'mimi'];
export const SPITZ = { ottilie: 'Goldschatz', bruno: 'Lehrling', fips: 'Zweigstelle', kasimir: 'Zweibein', mimi: 'Krümel' };
export const STUR = ['bruno', 'kasimir', 'mimi']; // sind am Anfang mürrisch

export const KALT = {
  bruno: ['Hm. Du schon wieder.', 'Steh nicht im Licht. Ich muss messen.', 'Du hältst den Hammer falsch. Ich hab nichts gesagt. Doch.', 'Reden kostet Zeit. Holz sägt sich nicht vom Zuhören.', 'Ich kenn dich nicht. Ich kenn dein Dach. Das Dach macht mir Sorgen.', 'Moin. Das war schon viel für heute.'],
  kasimir: ['Quaak. Nein.', 'Du atmest laut.', 'Ich war hier zuerst. Vor dir. Vor dem Moor.', 'Zweibeiner kommen, Zweibeiner gehen. Meistens treten sie dabei auf was.', 'Hast du was gesagt? Nicht nötig.', 'Wenn du Freunde suchst: Da drüben wohnt ein Stein. Der ist nett.'],
  mimi: ['Ich habe Teig an den Flügeln und keine Zeit.', 'Schnatter. Das heißt: Bitte nicht auf den frischen Boden.', 'Du hast da was. Im Gesicht. Ach nein, das ist dein Gesicht.', 'Kundschaft bestellt. Besuch fragt vorher. Was bist du?', 'Du riechst nach Fisch. Ich sag es nur, weil es sonst keiner tut.', 'Kaufst du was oder staubst du nur ein?'],
};
export const TAUT = {
  bruno: ['Hm. {n}. Du kannst kurz bleiben.', 'Hab dir einen Kaffee hingestellt. Vor einer Stunde. Er ist kalt. Der Wille zählt.', 'Dein Dach hab ich mir angesehen. Von unten. Es ist … nicht schlecht. Sag’s keinem.', 'Ich red ja nicht viel. Aber bei dir vergess ich das manchmal.'],
  kasimir: ['Quaak. Du trittst schon leiser auf.', 'Ich hab dich kommen hören und bin trotzdem geblieben. Bild dir nichts ein.', 'Setz dich. Da nicht. Da auch nicht. Bleib stehen, aber gemütlich.', 'Du bist wieder da. Ich hatte es nicht gehofft. Aber auch nicht das Gegenteil.'],
  mimi: ['{n}! Schuhe ab. Dann darfst du an den Rand vom Teig.', 'Ich hab dich vorhin kurz vermisst. Es ging schnell vorbei.', 'Du darfst probieren. Einen Krümel. Na gut, zwei.', 'Eigentlich mag ich keine Leute vor zehn Uhr. Du bist gerade noch in Ordnung.'],
};
export const LIEB = {
  ottilie: ['{n}, mein {s}! Ich hab gerade an dich gedacht. Es hatte was mit Fisch zu tun, aber es war lieb gemeint.', 'Setz dich kurz. Du musst nichts kaufen. Heute nicht. Gleich vielleicht.', 'Wenn du morgens über den Platz läufst, weiß ich, dass der Tag anfängt.', 'Weißt du noch, wie du hier ankamst? Du hast geguckt wie ein Karpfen. Ein mutiger Karpfen.', 'Ich erzähl jedem Kunden von dir. Auch denen, die nur nach dem Weg fragen.'],
  bruno: ['{n}. Gut, dass du da bist. … Das war’s. Mehr wollte ich nicht sagen.', 'Ich hab einen zweiten Hocker gebaut. Für die Werkstatt. Setzt sich ja sonst keiner drauf. Außer dir.', 'Mein {s}. Darf ich so sagen, oder? Ich sag’s einfach.', 'Heute hat was geknarrt, und ich dachte, du bist das. Es war nur der Wind. Schade.', 'Bei dir muss ich nicht reden. Das ist das Beste, was ich über jemanden sagen kann.'],
  fips: ['{n}! {n}! {n}! Ich wollte nur testen, ob dein Name schöner wird, wenn man ihn dreimal sagt. WIRD ER!', 'Ich hab dich in mein Forschungsheft eingetragen! Unter „Lieblingslebewesen“! Platz eins! Vor dem Hirschkäfer!', 'Wenn du da bist, krabbelt alles in mir! Im guten Sinn!', 'Ich hab einen Käfer nach dir benannt! Er ist sehr klein, aber er gibt nie auf!', 'Zweigstelle meldet sich! Haupthaus freut sich!'],
  kasimir: ['Quaak. Der Matsch hat nach dir gefragt. Ich auch. Aber nur der Matsch gibt es zu.', '{n}. Ich habe heute etwas Schönes gesehen und mir gemerkt, um es dir zu sagen. Jetzt hab ich es vergessen. Es war sehr schön.', 'Mit dir ist es im Moor nicht weniger still. Aber die Stille ist besser.', 'Du bist wie Nebel. Man merkt erst, dass du fehlst, wenn man wieder weit gucken kann.', 'Ich hab gelächelt. Eben. Du hast es verpasst.'],
  mimi: ['Da ist ja mein {s}! Ich hab das Endstück aufgehoben. Das knusprige. Das kriegt sonst NIEMAND.', 'Karl der Sauerteig blubbert lauter, wenn du reinkommst. Ich schwöre es. Er ist verliebt.', 'Ich schimpf nur mit Leuten, die ich mag. Also: Wo warst du so lange?!', 'Früher dachte ich, das Schönste sei der Geruch am Morgen. Jetzt ist es, wenn jemand reinkommt und fragt, was so gut riecht.', '{n}, du hast Mehl auf der Nase. Nein, lass es. Steht dir.'],
};
// Drittes Gespräch am selben Tag
export const GENUG = {
  ottilie: ['Schon wieder du? Nicht, dass ich mich beschwere. Aber langsam gehen mir die Neuigkeiten aus.', 'Mein {s}, wir haben heute so viel geredet, dass mir der Schnurrbart wehtut.'],
  bruno: ['Wir hatten das heute schon. Das Reden.', 'Noch ein Satz, und ich muss mich hinlegen.'],
  fips: ['Oh! Du noch mal! Ich hab in den letzten zwei Minuten NICHTS entdeckt! Das ist ein persönlicher Rekord!', 'Wenn wir noch mal reden, brauchen wir ein Protokoll!'],
  kasimir: ['Quaak. Das Kontingent für heute ist aufgebraucht.', 'Du bist hartnäckig. Wie Moos.'],
  mimi: ['Wenn du noch einmal reinkommst, kriegst du eine Schürze und Arbeit.', 'Husch! Der Teig hört alles mit und wird ganz nervös.'],
};

// Reaktionen auf das, was sich seit dem letzten Gespräch getan hat. x = Einzelheit
export const MERKT = {
  ottilie: {
    weg: x => `${x} Tage! ${x} Tage warst du weg! Ich hab den Laden jeden Abend fünf Minuten länger aufgelassen. Für alle Fälle.`,
    lange: x => `Du warst ${x} Tage nicht bei mir. Ich hab mitgezählt. Mit Muscheln.`,
    haus: x => 'Ich hab dein Haus gesehen! Es ist GEWACHSEN! Ich musste zweimal ums Eck gehen, um mich zu vergewissern.',
    anbau: x => `${x}! An deinem Haus! Wilma hätte gepfiffen. Ich hab es für sie getan. Es klang schrecklich.`,
    farbe: x => 'Du hast gestrichen! Ich bin heute früh vorbeigelaufen und hab mich bei deinem Haus vorgestellt, so neu sah es aus.',
    bau: x => `${x}, einfach so, mitten in Rüggeberg! Ich hab den ganzen Morgen den Leuten erzählt: Das war mein {s}!`,
    familie: x => `${x} waren schon bei mir einkaufen. Sie haben gefragt, wer das schöne Haus gebaut hat. Ich hab nur gegrinst.`,
    fisch: x => `Bruno sagt, du hast ${x} aus dem Wasser geholt. Als Otter muss ich sagen: Respekt. Als Otter muss ich auch sagen: Hast du davon noch was übrig?`,
    buch: x => `Dein Sammelbuch wird dick! ${x} Einträge! Ich hab in vierzig Jahren drei Sachen gesammelt, und zwei davon waren Rechnungen.`,
    hut: x => `${x}! Dreh dich mal. Noch mal. Nein, ich brauch keinen Grund, ich find’s nur schön.`,
    holz: x => `Man hört dich hacken bis hierher. ${x} Bäume! Die Möwen haben sich beschwert. Ich hab gesagt: Das ist Fortschritt.`,
    eifer: x => `Du hast ${x} was geschenkt. Schön. Wirklich schön. Ich hab nur gefragt, weil mein Regal gerade so leer aussieht.`,
    reich: x => 'Man munkelt, du hast richtig was gespart. Ich sag nur: Ich habe Rezepte. Und einen sehr freundlichen Blick.',
    insel: x => 'Du riechst nach Palmen! Erzähl! War es schön? War es schöner als hier? Antworte vorsichtig.',
    oma: x => 'Ich wache morgens auf und denke: Wilma ist da. Und dann höre ich sie pfeifen, und es STIMMT. Danke, {n}.',
  },
  bruno: {
    weg: x => `Warst ${x} Tage weg. Hab dein Dach im Blick gehabt. Hat gehalten. Nicht, dass ich mir Sorgen gemacht hätte. Um das Dach.`,
    lange: x => `${x} Tage. Ich dachte schon, du hättest einen anderen Schreiner.`,
    haus: x => 'Hab dein neues Stockwerk geprüft. Dreimal geklopft. Klingt gut. Klingt … richtig gut, {n}.',
    anbau: x => `${x}. Gerade Kanten. Saubere Fugen. Ich musste mich kurz wegdrehen. Sägespäne im Auge.`,
    farbe: x => 'Neue Farbe am Haus. Gegen die Maserung gestrichen. Ich sag nichts. … GEGEN die Maserung, {n}.',
    bau: x => `${x} steht. Ich bin mit der Wasserwaage hin. Nachts. Damit es keiner sieht. Kerzengerade.`,
    familie: x => `${x} haben gefragt, ob ich ihnen ein Regal baue. Jetzt baue ich Regale. Wegen dir hab ich Kundschaft. Hm. Danke.`,
    fisch: x => `${x}. Hab’s Ottilie erzählt. Die hat’s dem halben Dorf erzählt. Ich hab das Maß genommen: ordentlich.`,
    buch: x => `${x} Sachen im Buch. Ich hab auch mal gesammelt. Nägel. Ich hab sie alle verbaut. Es war die richtige Entscheidung.`,
    hut: x => `${x}. Schützt der? Nein? Na ja. Sieht aber gut aus. Von der Seite.`,
    holz: x => `${x} Bäume. Drei Schläge, sauber. Hab zugesehen. Von Weitem. Ich stand hinter einem Baum. Der war dann auch weg.`,
    eifer: x => `Hast ${x} was geschenkt, hör ich. Schön für ${x}. Ich brauch nichts. Ich hab Schrauben.`,
    reich: x => 'Du hast Geld auf der hohen Kante. Kluges {s}. Kauf Holz. Holz enttäuscht nie.',
    insel: x => 'Warst auf der Insel. Palmen sind kein Bauholz. Hab ich gelesen. Ich wollte es nur gesagt haben.',
    oma: x => 'Wilma hat mir auf die Schulter geklopft. Und gesagt: „Gute Arbeit, Bruno.“ Ich hab den Rest des Tages nichts mehr geschafft.',
  },
  fips: {
    weg: x => `${x} TAGE! Ich hab eine Suchexpedition geplant! Mit Karte! Ich bin bis zu deinem Briefkasten gekommen!`,
    lange: x => `Du warst ${x} Tage nicht hier! Ich hab dem Käferglas deinen Namen gegeben, damit ich üben kann, mit dir zu reden!`,
    haus: x => 'Dein Haus ist größer! Hast du es GEGOSSEN?!',
    anbau: x => `${x}! Ich hab durchs Fenster geguckt! Zu Forschungszwecken! Darf ich da mal übernachten? Ich nehme wenig Platz weg! Außer nach außen!`,
    farbe: x => 'Neue Farben! Schmetterlinge machen das auch! Aber die gehen vorher in einen Sack! Warst du in einem Sack?!',
    bau: x => `${x}! Ich hab gezählt: Es sind schon sieben Spinnen eingezogen! Das ist ein QUALITÄTSSIEGEL!`,
    familie: x => `${x} sind da! Ich hab sie begrüßt! Ich hab sie zwei Stunden lang begrüßt! Sie mussten dann schlafen!`,
    fisch: x => `STIMMT DAS?! ${x}?! Ich hab mir das aufgemalt! In Originalgröße! Mir ist das Papier ausgegangen!`,
    buch: x => `${x} EINTRÄGE! Du überholst mich! Ich bin gar nicht neidisch! Ich bin nur sehr, sehr laut stolz!`,
    hut: x => `${x}! Von oben sieht das bestimmt aus wie eine neue Käferart! Halt still, ich zeichne!`,
    holz: x => `${x} Bäume! Hast du vorher angeklopft?! Da WOHNT doch wer!`,
    eifer: x => `Du hast ${x} was geschenkt! Das ist toll! Ich hab auch Hände! Wollte ich nur sagen! Leere!`,
    reich: x => 'Du hast SO viele Münzen! Wenn man die stapelt, kommt man bis zum Mond! Fast! Bis zum Dach! Bis zum Tisch!',
    insel: x => 'Du warst auf der INSEL! Sind da die Käfer größer?! Sag nichts! Doch! SAG!',
    oma: x => 'Wilma hat mir ihr altes Vergrößerungsglas geliehen! Ich hab eine Ameise weinen sehen! Vor Glück! Glaub ich!',
  },
  kasimir: {
    weg: x => `${x} Tage. Die Seerosen haben sich gewundert. Ich nicht. Ich habe nur sehr oft zum Weg geschaut.`,
    lange: x => `${x} Tage Ruhe. Es war herrlich. … Mach das nicht noch mal.`,
    haus: x => 'Ich hab gehört, dein Haus ist höher geworden. Mehr Wände. Mehr Ecken. Weniger Pfützen. Schade eigentlich.',
    anbau: x => `${x}. Wozu? Ach, für jemanden. Hm. Das ist der einzige gute Grund, etwas zu bauen.`,
    farbe: x => 'Du hast dein Haus angemalt. Ich hab es vom Moor aus gesehen. Es blendet. Lass es so. Dann find ich hin, falls ich mal muss.',
    bau: x => `${x}. Das Dorf wird lauter. Früher hätte mich das gestört. Heute hab ich mitgewippt.`,
    familie: x => `${x}. Einer hat mir zugewinkt. Ich hab zurückgewinkt, aus Versehen. Jetzt winken wir jeden Tag. Das hast du angerichtet.`,
    fisch: x => `${x}. Wir kannten uns. Wir haben uns nicht verstanden. Gut gemacht.`,
    buch: x => `${x} Dinge hast du aufgeschrieben. Und welches davon hast du dir auch angesehen? … Na gut. Ich glaub dir.`,
    hut: x => `${x}. Ein Hut sagt: Hier fängt jemand an. Ich trage meinen seit neunzig Jahren. Er hat noch nie etwas gesagt.`,
    holz: x => `${x} Bäume. Ich hab jeden gehört. Pflanz mal einen zurück. Nur einen. Dann schlaf ich besser.`,
    eifer: x => `Du beschenkst ${x}. Interessant. Ich brauche nichts. Ich wollte nur, dass du weißt, dass ich es weiß.`,
    reich: x => 'Du klimperst beim Gehen. Früher bist du mit leeren Taschen gekommen. Da hattest du mehr Zeit.',
    insel: x => 'Du hast das Meer gesehen. Es ist wie Moor, nur ungemütlicher. Willkommen zurück.',
    oma: x => 'Wilma war am Donnerstag da. Wir haben geschwiegen. Vierzig Jahre Rückstand. Es war viel aufzuholen.',
  },
  mimi: {
    weg: x => `${x} Tage! Das Brot, das ich für dich zurückgelegt habe, ist jetzt ein Türstopper. Er hat deinen Namen.`,
    lange: x => `Ach, man lässt sich auch mal wieder blicken. Nach ${x} Tagen. Uwe hat geweint. Uwe ist ein Sauerteig, aber trotzdem.`,
    haus: x => 'So ein großes Haus, und ich wette, der Ofen darin ist winzig. Bring mich hin. Ich muss das sehen.',
    anbau: x => `${x}! Sehr hübsch. Eine Kleinigkeit zu viel Puder, aber das sag ich über alles außer Kuchen.`,
    farbe: x => 'Dein Haus sieht aus wie Zuckerguss! Das ist das größte Kompliment, das ich vergebe. Es gibt nur zwei Stufen.',
    bau: x => `${x} ist fertig, und keiner hat an Häppchen zur Eröffnung gedacht! KEINER! Nächstes Mal fragst du mich.`,
    familie: x => `${x} haben gleich zwanzig Brötchen bestellt. ZWANZIG! Ich mag sie. Ich mag sie sehr.`,
    fisch: x => `${x}? Und wo ist mein Stück? Ich hätte Teigmantel gemacht. Mit Petersilie. Jetzt musst du mit dieser Schuld leben.`,
    buch: x => `${x} Einträge im Buch, und kein einziges Rezept! Prioritäten, {n}!`,
    hut: x => `${x}. Mutig. Ich mag mutig. In der Backstube bräuchtest du trotzdem ein Netz.`,
    holz: x => `${x} Bäume! Bring mir die Reste. Der Ofen frisst wie Knut.`,
    eifer: x => `Soso, ${x} bekommt also Geschenke. Und ich stehe hier. Mit diesen Händen. Die für dich backen.`,
    reich: x => 'Du hast Geld wie Heu und kaufst trotzdem immer nur EIN Brötchen. Ich beobachte das.',
    insel: x => 'Du warst drüben auf der Insel? Hat der Affe nach mir gefragt? … Er hat noch Schulden.',
    oma: x => 'Wilma hat mein Brot probiert und gesagt: „Immer noch zu viereckig.“ Ich hab geheult vor Freude.',
  },
};

// Fragen: [Frage, [Antwort, Reaktion, was die Figur Tage später sagt], ...]. m = kommt per Post
export const FRAGEN = {
  ottilie: [
    ['Sag mal, was isst du eigentlich am liebsten? Ich muss das wissen. Beruflich.', ['Alles Süße', 'Ha! Ich wusste es. Leute mit Süßzahn haben die besseren Geschichten.', 'Mir ist was Süßes in die Pfoten gefallen, und da dachte ich an dich. Schau mal in deinen Briefkasten.', { id: 'kuchen', n: 1 }], ['Was Herzhaftes', 'Vernünftig! Suppe, Braten, Fisch. Vor allem Fisch.', 'Ich hab Suppe gekocht. Viel zu viel. Wie immer, wenn ich an jemanden denke. Schau in deinen Briefkasten.', { id: 'suppe', n: 2 }], ['Obst frisch vom Baum', 'Oh, so eine gesunde Person. Und ich dachte schon, wir könnten Freunde werden. War ein Scherz!', 'Da lagen die schönsten Äpfel am Weg, und ich hab gedacht: die sind für jemand Bestimmtes. Briefkasten!', { id: 'apfel', n: 5 }]],
    ['Wenn du morgen irgendwo aufwachen könntest: wo?', ['Am Meer', 'Ja. Genau. Mit dem Bauch nach oben im Wasser. Wir sind uns ähnlicher, als deine Ohren vermuten lassen.', 'Ich war heute früh am Strand und hab an dich gedacht. Du hast gesagt, da würdest du gern aufwachen. Die Wellen lassen grüßen.'], ['In den Bergen', 'So hoch? Da gibt es doch gar keine Fische! … Aber Aussicht. Na gut.', 'Ich hab heute auf einem Stuhl gestanden und mir vorgestellt, es wäre ein Berg. Wegen dir. Es war sehr hoch.'], ['Genau hier', '… Entschuldige. Ich muss kurz die Kasse zählen. Ganz dringend. Schau nicht so.', 'Du hast mal gesagt, du würdest am liebsten genau hier aufwachen. Das hab ich mir aufgeschrieben. Es hängt neben der Kasse.']],
    ['Was machst du, wenn du mal so richtig traurig bist?', ['Rausgehen', 'Gut. Luft hilft. Sie macht nichts besser, aber sie macht Platz.', 'Falls du mal wieder rausmusst, weil dir was auf der Seele liegt: Ich steh hier. Immer. Ich hab ja den Stand.'], ['Mit jemandem reden', 'Das trauen sich die wenigsten. Du bist mutiger, als du aussiehst. Und du siehst schon mutig aus.', 'Wie geht’s dir, {n}? Nein, nicht so nebenbei. Richtig. … Gut. Ich wollte nur fragen. Du weißt ja, wo ich bin.'], ['Ich sag dann nichts', 'Hm. Das kenn ich. Dann setz dich einfach zu mir. Ich red für zwei.', 'Du musst nichts sagen. Ich seh dir an, wie dein Tag war. Otter können das. Setz dich. Ich red für zwei.']],
  ],
  bruno: [
    ['Eine Frage. Nageln oder schrauben?', ['Nageln', 'Schnell, laut, ehrlich. Respekt.', 'Hab heute was genagelt. Musste an dich denken. Bumm. Fertig. Schön war das.'], ['Schrauben', 'Aha. Jemand, der auch an morgen denkt. Schrauben kann man wieder lösen.', 'Hab dir Schrauben zurückgelegt. Gute. Mit Eisen drumrum. Liegt in deiner Post. Du bist ja der Schraubentyp.', { id: 'eisen', n: 2 }], ['Kleben', '… Ich geh jetzt mal eine Runde.', 'Ich hab über das mit dem Kleben nachgedacht. Lange. Nein.']],
    ['Was wolltest du als Kind werden?', ['Etwas mit den Händen', 'Bist du geworden. Guck dir das Dorf an.', 'Du wolltest als Kind was mit den Händen machen. Ich hab heute die Häuser gezählt, die du gebaut hast. Nur so.'], ['Berühmt', 'Hm. In Rüggeberg kennt dich jeder. Zählt das?', 'Einer von den Neuen hat gefragt, ob du DER {n} bist. Ich hab gesagt: ja. Jetzt bist du berühmt.'], ['Weiß ich nicht mehr', 'Macht nichts. Ich wollte Tänzer werden. Kein Wort. Zu niemandem.', 'Das mit dem Tänzer. Hast du doch niemandem gesagt, oder? … Gut. Ich üb nämlich noch.']],
    ['Wenn mal was kaputt ist. Wegwerfen oder reparieren?', ['Reparieren', 'Komm her. Nein. Doch. Kurz auf die Schulter klopfen. So.', 'Ottilie wollte ihren alten Hocker wegwerfen. Ich hab gesagt: {n} würde ihn reparieren. Jetzt steht er wieder.'], ['Neu bauen', 'Auch gut. Aus den Resten wird dann ein Vogelhaus. Merk dir das.', 'Hab aus Resten ein Vogelhaus gebaut. Für dich. Liegt bei deinen Möbeln. War sonst nur im Weg.', { box: 'vogel' }], ['Kommt drauf an', 'Das sagt Kasimir auch immer. Über alles.', 'Mein Stuhl hat gewackelt. Repariert oder neu? Kommt drauf an, hast du gesagt. Hab ihn erst mal so gelassen. Ist jetzt ein Schaukelstuhl.']],
  ],
  fips: [
    ['WICHTIGE FORSCHUNGSFRAGE! Was ist deine Lieblingsfarbe?!', ['Blau', 'Wie der Bläuling! Und der Himmel! Und meine Zunge nach Beeren!', 'Ich hab was Blaues gefunden und sofort DICH gerufen! Du warst nicht da! Es ist in der Post!', { id: 'beere', n: 4 }], ['Rot', 'Wie Marienkäfer! Weißt du, dass die auch Punkte sammeln?! Genau wie du!', 'Ich hab was ROTES gefunden! Das ist doch deine Farbe! Es ist in der Post!', { id: 'tomate', n: 3 }], ['Grün', 'Wie ALLES! Du hast die beste Farbe genommen! Die ist schon überall!', 'Ich hab heute vierhundert grüne Sachen gezählt! Und jedes Mal hab ich gedacht: gefällt {n}! Ich bin jetzt heiser!']],
    ['Hast du vor irgendwas Angst?! Ich verrate es niemandem! Ich schreib es nur auf!', ['Vor Spinnen', 'WAS?! Aber die sind so NETT! … Okay. Okay! Ich rede mit ihnen!', 'Ich hab mit den Spinnen gesprochen! Sie sagen, sie haben auch Angst vor dir! Ihr könntet euch entschuldigen!'], ['Im Dunkeln', 'Ich auch! Darum hab ich Glühwürmchen! Willst du eins ausleihen?!', 'Ist es bei dir nachts hell genug?! Ich hab an dich gedacht! Schau bei deinen Möbeln! Es leuchtet!', { box: 'lampe' }], ['Vor gar nichts', 'WOW! Ich hab Angst vor Luftballons! Die sind so GESPANNT!', 'Da war ein Luftballon! Und ich dachte: Was würde {n} tun! So ganz ohne Angst! Und dann bin ich weggerannt! Aber LANGSAMER als sonst!']],
    ['Was würdest du mitnehmen, wenn du nur EINE Sache mitnehmen dürftest?!', ['Jemanden, den ich mag', 'Das ist keine Sache! Das ist … oh. Oh! Das ist die beste Antwort!', 'Ich hab überlegt, wen ICH mitnehmen würde! Ich hab eine Liste gemacht! Da steht nur einer drauf! Rate! … DU!'], ['Was zu essen', 'KLUG! Ich hätte ein Glas genommen! Und dann wäre ich verhungert! Mit einem Glas!', 'Ich hab jetzt immer einen Apfel dabei! Wegen dir! Er ist schon sehr weich!'], ['Mein Werkzeug', 'Dann könntest du alles andere selber bauen! Du bist ein GENIE!', 'Ich hab versucht, mir ein Haus zu bauen, nur mit Werkzeug! Es ist ein Loch geworden! Aber ein GEMÜTLICHES!']],
  ],
  kasimir: [
    ['Ich frage selten. Also hör zu. Was ist lauter: ein Tropfen oder die Stille davor?', ['Der Tropfen', 'Du hörst auf das, was passiert. Hm. Praktisch.', 'Es hat getropft. Ich hab mich umgedreht, weil ich dachte, du bist es.'], ['Die Stille', '… Quaak. Das hat seit Wilma niemand mehr gesagt.', 'Ich hab der Stille von dir erzählt. Sie wusste schon Bescheid.'], ['Kasimir, geht’s dir gut?', 'Das … hat mich lange keiner gefragt. Ja. Doch. Jetzt schon.', 'Du hast mich mal gefragt, ob es mir gut geht. Ich wollte nur sagen: immer noch. Danke der Nachfrage.']],
    ['Wenn du etwas ungeschehen machen könntest. Würdest du?', ['Ja, sofort', 'Hm. Trag es noch ein Stück. Manches wird unterwegs leichter.', 'Das, was du gern ungeschehen machen würdest. Ich hab darüber nachgedacht. Ohne das wärst du nicht hier. Eigennützig von mir, ich weiß.'], ['Nein', 'Gut. Der Sumpf nimmt auch nichts zurück. Darum wächst da so viel.', 'Du bereust nichts, hast du gesagt. Ich hab es auch versucht. Einen halben Tag lang. Es war erholsam.'], ['Nur eine Kleinigkeit', 'Bei mir war es ein Hut. Lange Geschichte. Es kam ein Storch darin vor.', 'Ich hab den Storch wiedergesehen. Wir haben beide weggeschaut. Fortschritt.']],
    ['Was glaubst du: Mag man jemanden sofort, oder lernt man das?', ['Sofort', 'Bei mir hat es gedauert. Aber dann war es schon lange so.', 'Du sagst, man mag jemanden sofort. Ich hab nachgerechnet. Es war dein dritter Besuch. Halb vier am Nachmittag.'], ['Das lernt man', 'Dann bist du ein geduldiger Lehrer.', 'Ich hab heute Fips zugehört. Freiwillig. Vier Minuten. Man kann es wirklich lernen.'], ['Bei dir hat es gedauert', 'Quaak! … Das war ein Lachen. Schreib das auf, das kommt selten vor.', 'Bei mir hat es auch gedauert. Mit dir. Ich sag dir nicht, wann es vorbei war. Es war früher, als du denkst.']],
  ],
  mimi: [
    ['Kruste oder Krume? Und überleg gut, davon hängt alles ab.', ['Kruste', 'RICHTIG! Komm an meine Schürze!', 'Ich hab die Kruste heute extra dunkel gemacht. Rat mal, für wen. Es liegt in deiner Post, du Krustenmensch.', { id: 'brot', n: 2 }], ['Das Weiche', 'Weiche Seele. Na schön. Einer muss das ja essen.', 'Ich hab dir das Innere von einem Brot geschickt. Nur das Innere. Frag nicht, wer den Rest gegessen hat. Post!', { id: 'brot', n: 1 }], ['Ich mag kein Brot', '… RAUS! … Nein, komm zurück. Wir kriegen das hin. Zusammen.', 'Du magst kein Brot. Ich hab drei Nächte nicht geschlafen. Aber dann hatte ich eine Idee: KUCHEN! Er ist in der Post.', { id: 'kuerbisk', n: 1 }]],
    ['Bist du morgens gut gelaunt? Ehrlich!', ['Ja, immer', 'Unerträglich. Und irgendwie schön.', 'Heute um vier Uhr früh hatte ich schlechte Laune. Dann dachte ich: Irgendwo wird {n} gleich gut gelaunt aufwachen. Da musste ich lachen.'], ['Vor zehn: nein', 'ENDLICH ein vernünftiger Mensch! Wir reden dann einfach erst ab elf.', 'Ich hab ein Schild gemalt: „Vor zehn bitte nur flüstern“. Das war deine Idee. Alle halten sich dran. Außer Fips.'], ['Kommt aufs Frühstück an', 'Du sprichst meine Sprache. Mein Herz gehört dir. Der Teig auch.', 'Laune kommt vom Frühstück, hast du gesagt. Das steht jetzt an der Tür der Bäckerei. Mit deinem Namen drunter.']],
    ['Wenn dir was richtig misslingt. Was machst du?', ['Noch mal versuchen', 'So hab ich den Zimtkranz gelernt. Beim neunten Mal. Die ersten acht hat Knut gegessen.', 'Mir ist heute ein ganzes Blech verbrannt. Und dann hab ich gehört, wie du sagst: „Noch mal.“ Jetzt sind sie perfekt.'], ['Drüber lachen', 'Gute Güte, das müsste ich mal üben. Ich werfe immer Kellen.', 'Mir ist die Torte runtergefallen. Und ich hab GELACHT! Wegen dir! Danach hab ich eine Kelle geworfen, aber eine kleine.'], ['Mich ärgern', 'Aber richtig! Mit Aufstampfen! Dann ist es wenigstens raus.', 'Ich hab mich heute geärgert und an dich gedacht. Wir sollten mal zusammen aufstampfen. Das wird ein Fest.']],
  ],
};

// Gespräche, die man belauschen kann: [a, b, Sätze abwechselnd, was sie sagen, wenn sie dich bemerken]
export const PLAUSCH = [
  ['ottilie', 'bruno', ['Bruno, wie viele Fische passen auf ein belegtes Brot?', 'Einer.', 'Und wenn man ihn hochkant stellt?', '… Drei. Mit Dübeln.', 'DÜBEL! Ich wusste, warum ich dich frage.'], 'Oh! {n}! Wir haben gerade gearbeitet.'],
  ['fips', 'bruno', ['Bruno! Schläft ein Brett, wenn man es hinlegt?!', 'Nein.', 'Woher WEISST du das?!', 'Hm. … Ich guck heute Nacht nach.', 'Darf ich MIT?!'], '{n}! Wir gehen heute Nacht Bretter beobachten!'],
  ['mimi', 'ottilie', ['Dein Regal steht schief, Ottilie.', 'Das Regal steht gerade. Der Laden steht schief.', 'Und wer hat den Laden gebaut?', 'Meine Mutter.', '… Ein wunderschöner, schiefer Laden.'], 'Du hast nichts gehört, {n}. Der Laden ist gerade.'],
  ['mimi', 'fips', ['Wer hat ein Loch in mein Brot gebohrt?!', 'Das war kein Loch! Das war ein EINGANG!', 'Für WEN?', 'Für Gerd! Er ist sehr klein und sehr müde!', '… Hat Gerd wenigstens geschmeckt, dass Rosmarin drin ist?'], '{n}! Gerd wohnt jetzt im Brot! Bitte leise!', 1],
  ['kasimir', 'ottilie', ['Ottilie. Du warst heute laut.', 'Ich habe gelacht, Kasimir.', 'Ja. Das meine ich.', 'Hat es dich gestört?', '… Mach es morgen wieder. Etwa um dieselbe Zeit.'], 'Quaak. Wie lange stehst du da schon, {n}?'],
  ['kasimir', 'fips', ['Was machst du da, kleine Stachlige?', 'Ich zähle, wie oft du blinzelst! Einmal! In einer Stunde!', 'Es war ein ereignisreicher Vormittag.', 'Darf ich morgen wiederkommen?!', 'Bring einen Hocker mit.'], '{n}! Kasimir hat EINMAL geblinzelt! Du hast es verpasst!', 1],
  ['bruno', 'mimi', ['Dein Brötchen ist hart, Mimi.', 'Das ist ein Stein, Bruno. Du hast vom Weg gegessen.', '… Es war nicht schlecht.', 'Ich nehme das als Kompliment für den Weg.'], 'Hm. {n}. Probier mal den Stein.'],
  ['fips', 'ottilie', ['Ottilie! Was kostet eine Raupe?!', 'Ich verkaufe keine Raupen.', 'Aber da SITZT eine! Auf dem Salat!', '… Der Salat kostet zehn. Die Raupe gibt es dazu.', 'ZEHN! Für zwei Tiere und eine Wohnung!'], '{n}! Ich hab eine Raupe gekauft! Mit Garten!'],
  ['bruno', 'kasimir', ['Kasimir.', 'Bruno.', 'Hm.', 'Ja.', '… War schön.'], 'Wir haben geredet, {n}. Lange sogar.'],
  ['mimi', 'kasimir', ['Kasimir, du hast mein Brötchen nicht gegessen.', 'Ich habe es angesehen.', 'Drei Tage lang?', 'Es wurde jeden Tag interessanter.', 'Es wurde GRÜN, Kasimir!'], 'Grün steht ihm, {n}. Sag du es ihr.', 1],
  ['ottilie', 'mimi', ['Mimi, hast du die gute Schere?', 'Welche gute Schere?', 'Die, die du seit elf Jahren hast.', 'Ach, DIE gute Schere. Nein.', 'Sie hängt an deiner Schürze.'], 'Das ist eine andere gute Schere, {n}.', 1],
  ['bruno', 'fips', ['Was ist in der Kiste, Fips?', 'Nichts! Und es hat sechs Beine!', 'Lass es raus.', 'Es will aber nicht! Es sagt, bei dir riecht es nach Sägemehl!', '… Es hat eine gute Nase.'], 'Psst, {n}. Das Nichts schläft jetzt.', 1],
  ['ottilie', 'kasimir', ['Kommst du heute Abend zum Marktplatz?', 'Nein.', 'Es gibt Suppe.', 'Was für eine?', 'Algensuppe. Nach dem alten Rezept.'], 'Ich komme zufällig vorbei, {n}. Mit Löffel. Zufällig.', 1],
  ['mimi', 'bruno', ['Bruno, wie lange hält so ein Dach?', 'Fünfzig Jahre.', 'Und wenn ich darauf tanze?', '… Tanzt du denn?', 'Nur wenn keiner guckt. Und nur Walzer.'], 'Hm. Ich verstärke das Dach, {n}. Nur so. Ohne Grund.', 1],
  ['fips', 'ottilie', ['Ottilie, warst du schon alt, als das Meer erfunden wurde?', 'Ich habe es bestellt, Kind.', 'ECHT?! War es teuer?!', 'Die Wellen kosteten extra.', 'Das schreib ich ins BUCH!'], 'Verrat mich nicht, {n}. Sie soll es noch ein paar Jahre glauben.', 1],
  ['kasimir', 'mimi', ['Dein Ofen brummt.', 'Der brummt nicht, der singt.', 'Er singt falsch.', 'Er ist ja auch ein Ofen, Kasimir!', '… Sag ihm, die zweite Strophe war besser.'], 'Der Ofen hat jetzt einen Verehrer, {n}. Das hat mir gerade noch gefehlt.', 1],
];
// Streit: [a, b, Einleitung, Satz a, Satz b, Knopf a, Knopf b, wenn beide recht haben sollen]
export const STREIT = [
  ['bruno', 'ottilie', 'Es geht um eine Bank. Bruno hat sie mit dem Blick zum Wald aufgestellt. Ottilie will sie mit dem Blick zum Laden.', 'Eine Bank guckt ins Grüne. Das weiß jedes Kind.', 'Ins Grüne! Da SIEHT mich ja keiner!', 'Blick zum Wald', 'Blick zum Laden', 'Zwei Bänke, Rücken an Rücken? Hm. … Das ist so einfach, dass es wehtut.'],
  ['fips', 'mimi', 'Fips hat Mimis Teigschüssel als Käferbad benutzt.', 'Sie waren SCHMUTZIG! Und es war warm! Und es hat geblubbert!', 'Das war KARL! Das war mein SAUERTEIG!', 'Käfer brauchen Wellness', 'Teig ist heilig', 'Eine eigene Schüssel für die Käfer? Mit Handtüchern?! … Na gut. Mit Handtüchern.', 1],
  ['kasimir', 'fips', 'Fips hat Kasimirs Lieblingsschweigen unterbrochen. Mit einer Trillerpfeife.', 'Es war das Schweigen zwischen drei und vier. Das GUTE.', 'Da war aber ein HIRSCHKÄFER! Da MUSS man pfeifen!', 'Stille ist wichtig', 'Käfer sind wichtig', 'Pfeifen, aber leise? Das geht doch gar … ffft. Oh. OH! Das geht!', 1],
  ['ottilie', 'mimi', 'Beide wollen heute die Glocke zum Mittag läuten.', 'Ich läute, seit es die Glocke gibt!', 'Und deshalb klingt sie wie ein Topf!', 'Ottilie läutet', 'Mimi läutet', 'Einmal hin für Ottilie, einmal her für Mimi. Bim, bam. Da hätten wir auch selbst draufkommen können.'],
  ['bruno', 'kasimir', 'Bruno wollte Kasimirs Haustür reparieren. Kasimir findet, sie war nicht kaputt.', 'Die Tür hing an einem Nagel. EINEM.', 'Es war ein guter Nagel. Wir kannten uns.', 'Türen gehören fest', 'Es ist sein Nagel', 'Neue Tür, alter Nagel daneben? Als Haken? … Quaak. Der Nagel ist einverstanden.', 1],
  ['ottilie', 'fips', 'Fips hat in Ottilies Laden alle Preisschilder durch Namensschilder ersetzt. Jede Karotte heißt jetzt anders.', 'Ich kann doch keine Karotte verkaufen, die Hannelore heißt!', 'Hannelore will auch gar nicht verkauft werden! Sie will REISEN!', 'Preise müssen sein', 'Hannelore bleibt', 'Name UND Preis auf einem Schild? „Hannelore, fünfzehn Münzen, reist gern.“ … Kind, das verkauft sich ja von selbst!'],
  ['mimi', 'bruno', 'Mimi hat Brunos Zollstock zum Teigrühren genommen. Er ist jetzt sehr klebrig.', 'Er war lang und er lag da! Was soll ich denn denken?', 'Dass es ein Zollstock ist.', 'Teig geht vor', 'Werkzeug ist Werkzeug', 'Ich schnitze ihr einen Rührlöffel. Mit Zentimetern drauf. … Hm. Gute Idee eigentlich.', 1],
  ['kasimir', 'mimi', 'Mimi hat Kasimirs Moorstiefel geputzt. Ohne zu fragen.', 'Der Schlamm war von vorletztem Jahrhundert.', 'Und so hat er auch GEROCHEN!', 'Der Schlamm war wertvoll', 'Sauber ist sauber', 'Einen putzen, einen lassen? … Quaak. Dann weiß ich endlich, welcher der linke ist.'],
  ['ottilie', 'kasimir', 'Ottilie möchte, dass Kasimir beim Einkaufen grüßt. Kasimir findet, er grüßt innerlich.', 'Ein „Guten Morgen“! Das sind zwei Wörter! Die sind sogar GRATIS!', 'Ich grüße. Man muss nur genau hinhören.', 'Grüßen gehört dazu', 'Innerlich zählt auch', 'Nicken? … Ein kleines Nicken wäre möglich. An geraden Tagen.', 1],
  ['bruno', 'fips', 'Fips hat Brunos neuen Zaun abgebaut, weil eine Schnecke hinüberwollte.', 'Der Zaun war gerade fertig. Seit einer Minute.', 'Sie war seit GESTERN unterwegs! Du hättest ihr GESICHT sehen sollen!', 'Zaun bleibt Zaun', 'Freie Fahrt für Schnecken', 'Eine Schneckentür? Mit Scharnier? … Hm. Ganz kleines Scharnier. Hab ich da.'],
];
export const GRUMMEL = { ottilie: ['Ich rede heute nicht mit dir. … Doch. Aber ohne „Goldschatz“.'], bruno: ['Hm.', '…'], fips: ['Ich bin BELEIDIGT! Das hab ich noch nie gemacht! Mach ich das richtig?!'], kasimir: ['Quaak. Das war kein freundliches.'], mimi: ['Bäckerei geschlossen. Für dich. Bis morgen.'] };
export const VERZEIHT = { ottilie: 'Ach, komm her. Ich kann dir nicht länger als einen Tag böse sein. Ich hab es versucht, es war anstrengend.', bruno: 'War nicht so schlimm. Das mit gestern. Hab ein Brett zersägt, jetzt geht’s wieder.', fips: 'Ich bin nicht mehr beleidigt! Es war SO langweilig! Freunde?!', kasimir: 'Ich hab eine Nacht darüber geschwiegen. Es ist gut.', mimi: 'So. Schwamm drüber. Aber beim nächsten Mal hast du gefälligst MEINER Meinung zu sein.' };

export const SCHLAF = {
  ottilie: { t: 'Ottilie liegt auf der Bank und schläft. Sie murmelt: „… zwei zum Preis von … hmmm … Makrele …“', w: 'WAS? Offen! Wir haben offen! … Ach, du bist es. Ich hab nur kurz die Augen geschlossen. Seit heute früh.', d: 'Jemand hat mich gestern zugedeckt, als ich auf der Bank lag. Ich hab so getan, als würde ich schlafen, damit es nicht aufhört. Danke, {n}.' },
  bruno: { t: 'Bruno ist im Sitzen eingeschlafen. In der Pfote hält er einen Zollstock. Er schnarcht genau im Takt.', w: 'Ich hab nicht geschlafen. Ich hab die Bank geprüft. Von innen.', d: 'Du hast mich gestern zugedeckt. Hm. Ich hab die Decke gewaschen. Und gebügelt. Und … ja. Danke.' },
  fips: { t: 'Fips schläft zusammengerollt wie eine Kastanie. Auf ihrer Nase sitzt ein Marienkäfer und schläft auch.', w: 'WO BRENNT’S?! … Nirgends?! Oh. Schade. Ich meine: gut!', d: 'Du hast mich zugedeckt! Gestern! Uns beide! Mich UND den Marienkäfer! Er heißt jetzt {n}!' },
  kasimir: { t: 'Kasimir sitzt mit geschlossenen Augen auf der Bank. Es könnte sein, dass er schläft. Es könnte auch sein, dass er nur dich ausprobiert.', w: 'Ich war wach. Ich wollte sehen, was du tust. Enttäuschend.', d: 'Gestern hat mir jemand eine Decke umgelegt. Neunzig Jahre, und das ist noch nie passiert. Ich habe sie noch um.' },
  mimi: { t: 'Mimi schläft mit dem Schnabel auf der Schulter. Neben ihr liegt eine Liste: „Teig. Teig. Mehr Teig. Hinlegen.“', w: 'Der OFEN! … Ach so. Kein Ofen. Nur du. Erschreck mich nie wieder, ich hätte fast ein Ei gelegt.', d: 'Du hast mich gestern zugedeckt. Mit einer DECKE. Weißt du, wer sich sonst um eine Bäckerin kümmert, die um drei aufsteht? Niemand. Hier, das ist für dich.' },
};
export const BESUCH = {
  ottilie: ['Kuckuck! Ich war gerade zufällig in der Gegend. Also, ich bin extra gekommen. Darf ich mal gucken, wie du wohnst?', 'Das ist ja … Moment. Ich hab was im Auge. Hier hat früher Wilma gesessen und jetzt sitzt du hier. Und es ist WARM.'],
  bruno: ['Moin. Bin nur hier, um … die Tür zu prüfen. Mach mal auf. … Kann ich reinkommen? Wegen der Tür.', 'Die Tür ist gut. Der Rest auch. Ich bleib noch kurz. Wegen der Fenster.'],
  fips: ['{n}! Ich hab geklopft! Siebenmal! Mit verschiedenen Körperteilen! Darf ich dein Haus ERFORSCHEN?!', 'Ich hab unter alles geguckt! Du hast eine sehr gesunde Staubfluse! Lass sie bitte da!'],
  kasimir: ['Ich bin den ganzen Weg gelaufen. Frag nicht, warum. … Lässt du mich rein, oder schauen wir uns hier weiter an?', 'Trocken. Hell. Aufgeräumt. Alles, was ich nicht mag. Und trotzdem gehe ich noch nicht.'],
  mimi: ['Lieferung! Ein Brot, eine Bäckerin, eine Menge Neugier. Lässt du mich rein? Ich zieh auch die Schuhe aus. Ich hab gar keine Schuhe.', 'Hübsch hast du’s! Ein bisschen wenig Krümel. Warte. … So. Jetzt ist es gemütlich.'],
};
// Ab dem zweiten Besuch: abwechselnd diese hier
export const WIEDER = {
  ottilie: [['Ich bin’s wieder! Ich hab nichts vergessen, ich wollte nur sehen, ob du auch nichts vergessen hast. Mich zum Beispiel.', 'Ach, hier riecht es nach Zuhause. Nach Holz und ein bisschen nach dir. Das ist ein Kompliment.'], ['Der Laden ist zu. Zum ersten Mal seit vierzig Jahren mitten am Tag. Ich hab ein Schild gemalt: „Bin bei Freunden.“', 'So. Und jetzt machen wir gar nichts. Das hab ich ewig nicht gemacht. Bin ich gut darin?']],
  bruno: [['Hatte ein Brett übrig. Dachte, ich komm vorbei. … Das Brett hab ich vergessen.', 'Hab mich kurz hingesetzt. Einfach so. Ist sonst nicht meine Art.'], ['Regnet vielleicht gleich. … Oder morgen. Kann ich reinkommen?', 'Bei mir ist es stiller. Zu still, manchmal. Hm. Gutes Haus hast du.']],
  fips: [['Ich hab einen AUSWEIS gemalt! Da steht, ich darf hier rein! Guck! Unterschrieben! Von MIR!', 'Deine Staubfluse ist GEWACHSEN! Ich bin so stolz auf euch beide!'], ['{n}! Kann ich bei dir warten?! Zu Hause ist es so ruhig, wenn die Käfer schlafen!', 'Bei dir ist es auch ruhig. Aber anders ruhig. Eins mit wem drin!']],
  kasimir: [['Ich war in der Nähe. Das Moor liegt in der anderen Richtung. Mach daraus, was du willst.', 'Ich setze mich in die dunkle Ecke. Du hast eine hübsche dunkle Ecke.'], ['Ich habe geklopft. Ich klopfe sonst nie. Ich wusste nicht einmal, wie es klingt.', 'Man hört hier das Meer. Und dich. Beides stört weniger, als ich dachte.']],
  mimi: [['Kontrolle! Wann hast du zuletzt was Warmes gegessen? Zeig mir deine Küche. Du HAST eine Küche?', 'Na gut. Es ist sauber. Es ist hübsch. Ich finde nichts zum Meckern, und das macht mich ganz unruhig.'], ['Karl geht es heute nicht gut. Mein Sauerteig. Ich brauche mal zehn Minuten jemanden zum Reden, der nicht blubbert.', 'Danke. Das war jetzt schön. Wehe, du erzählst das weiter.']],
};
export const MOEBEL = { ottilie: x => `Und ${x}! Das hätte ich dir auch verkauft. Hab ich vielleicht sogar. Steht hier viel besser als bei mir.`, bruno: x => `${x}. Hab mal kurz dagegengeklopft. Entschuldigung. Berufskrankheit. Gutes Stück.`, fips: x => `Und ${x}! Darf ich da drin wohnen?! Oder drauf?! Oder drunter?!`, kasimir: x => `${x}. Hm. Ich habe drei Minuten draufgeschaut. Es wird mit der Zeit besser. Wie du.`, mimi: x => `Und ${x}! Man könnte da wunderbar einen Kuchen draufstellen. Man könnte überall wunderbar einen Kuchen draufstellen.` };
export const LEER = { ottilie: 'Aber {s}, hier steht ja fast nichts! Bei mir im Laden gibt es Stühle! Die sind zum Sitzen!', bruno: 'Viel Platz. Wenig Möbel. Ich hätte da Ideen. Aus Holz.', fips: 'Hier ist SO viel Platz zum Rennen! Aber wo versteckst du dich?!', kasimir: 'Leer. Endlich mal jemand, der das aushält. Ein Stuhl wäre trotzdem nett.', mimi: 'Kein Tisch? Wo stellst du denn die TORTE hin?!' };
// Klatsch: verrät, was ein anderer gern hätte
export const KLATSCH = { ottilie: (a, x) => `Unter uns: ${a} schwärmt seit Tagen von ${x}. Du hast das nicht von mir. Du hast es von mir.`, bruno: (a, x) => `${a} hätte gern ${x}. Hat’s dreimal gesagt. Ich hab erst beim dritten Mal gemerkt, dass es ein Hinweis war.`, fips: (a, x) => `GEHEIMNIS! ${a} liebt ${x}! Ich hab geschworen, es niemandem zu sagen! Ich hab vier Minuten durchgehalten!`, kasimir: (a, x) => `${a} braucht ${x}. Sagt es aber nicht. Ich sage es dir, weil du zuhörst. Das tun wenige.`, mimi: (a, x) => `Hör zu, aber sag’s nicht weiter: ${a} würde für ${x} glatt ein Lied singen. Und keiner von uns will das hören, also beeil dich.` };

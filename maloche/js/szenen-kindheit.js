// Szenen: Kindheit, Schule, Jugend.  S(id, {Bedingungen}, Text, [Antworten])
// Bedingungen: j=[Jahre] a=[Alter] o=Ort w=[Figuren] c=Prüfung k=[Alter eines Kindes] e=ernst p=Pflicht r=wiederholbar nach n Jahren g=Gewicht
// Antwort: [Text, Folge, Wirkung] oder [Text, Chance, Folge, Wirkung, Folge2, Wirkung2], dahinter optional eine Bedingung
// Im Text: {figur}, [Mann|Frau] = du, <Sohn|Tochter> = Kind der Szene, «Mann|Frau» = Partner
window.SZENEN = [];
window.S = (id, b, t, o) => SZENEN.push({ id, t, antw: o, ...b });

S('geburt', { a: [0, 0], o: 'kueche', w: ['mutter', 'omma'], p: 1, c: s => s.gen === 0 }, 'Bochum, Februar 1890. Draußen rußt der Schornstein, drinnen schreist du die ganze Kolonie zusammen. Omma {omma} guckt inne Wiege: „Kumma, der Blick! Dat Kind weiß genau, wat et will.“\n\nWat machst du als Erstes in deinem Leben?', [
  ['Brüllen, bis die Scheiben wackeln', '„Lunge wie ne Dampfsirene!“, sagt Vatter stolz. Die Nachbarn sind weniger begeistert.', 'mu+12 kr+4 b.vater+6'],
  ['Omma angrinsen', 'Omma schmilzt dahin. Du hast grad gelernt, wie man mit Menschen umgeht. Mit null Jahren.', 'ch+12 b.omma+12'],
  ['Alles ganz genau angucken', '„Dat Kind denkt schon nach“, flüstert Mutter. „Von mir hat et dat“, sagt Vatter. Alle lachen.', 'kl+12 b.mutter+6'],
  ['Ommas Finger packen und nich loslassen', '„Aua! [Der wird Hauer|Die haut ma alle um]!“ Dein Griff is schon legendär.', 'kr+12 b.omma+4']]);
S('laufen', { a: [1, 1], o: 'kueche', w: ['mutter'], p: 1 }, 'Du kannst laufen! Also fast. Vor dir: der heiße Kohleofen. Hinter dir: Mutter, die grad Wäsche macht.', [
  ['Zum Ofen!', 'mut', 'Du klatschst die Hand kurz vor den Ofen aufen Boden und lachst. Mutter braucht erst ma nen Stuhl.', 'mu+5 gl+4', 'Autsch. Die kleine Narbe anne Hand behältst du dein Leben lang.', 'ge-4 mu+2 f.narbe'],
  ['Zu Mutter wackeln', 'Drei Schritte, dann Bauchlandung in die Bettlaken. Mutter lacht Tränen.', 'b.mutter+8 gl+4'],
  ['Hinsetzen und nachdenken', 'Du untersuchst den Stiefel von Vatter. Er schmeckt nach Kohle.', 'kl+4']]);
S('wort', { a: [2, 2], o: 'kueche', w: ['vater', 'mutter'], p: 1 }, 'Die ganze Familie sitzt am Tisch und wartet auf dein erstes richtiges Wort.', [
  ['„Mamma!“', 'Mutter weint in die Suppe. Vatter tut so, als wär ihm dat egal.', 'b.mutter+10 b.vater-2'],
  ['„Vatta!“', 'Vatter trägt dich durche ganze Straße und erzählt et jedem. Auch dem Hund.', 'b.vater+10'],
  ['„Bier!“', 'Stille. Dann brüllt der ganze Tisch vor Lachen. Omma guckt Vatter an. Vatter guckt inne Suppe.', 'ch+6 ru+2 gl+4'],
  ['Schweigen und Kartoffeln essen', 'Erst die Kartoffeln, dann die Worte. Omma nickt anerkennend.', 'kl+3 ge+3']]);
S('ziege', { j: [1880, 1955], a: [3, 5], o: 'siedlung', w: ['omma'], p: 1 }, 'Im Stall steht die Ziege, die Bergmannskuh. Heute guckt sie dich komisch an. Omma {omma} is grad am Melken.', [
  ['Auf der Ziege reiten', 'kraft', 'Zwei Runden um den Hof! Die Nachbarskinder nennen dich ab getz „Ziegenbaron“.', 'mu+5 ru+3 gl+6', 'Du landest im Misthaufen. Die Ziege guckt sehr zufrieden.', 'gl-2 mu+3'],
  ['Omma beim Melken helfen', '„Schön sachte, die Lisbeth hat empfindliche Zitzen.“ Du lernst mehr Schimpfwörter als Melken.', 'b.omma+8 ch+3'],
  ['Der Ziege wat erzählen', 'Die Ziege hört besser zu als deine ganze Familie. Du redest ne halbe Stunde.', 'ch+4 kl+2']]);
S('schatten', { a: [4, 6], o: 'nacht', w: ['vater'] }, 'Nachts knackt et im Haus. Unterm Bett is bestimmt der Berggeist, von dem Vatter immer erzählt.', [
  ['Selber nachgucken', 'mut', 'Et is die Katze. Du bist trotzdem der mutigste Mensch vonner Welt.', 'mu+7', 'Du guckst. Zwei Augen gucken zurück. Du schläfst drei Wochen bei Omma. Et war die Katze.', 'mu-3 b.omma+5'],
  ['Vatter rufen', 'Er kommt schwarz vonner Nachtschicht rein. Jetzt hast du erst recht Angst.', 'b.vater+5'],
  ['Dem Berggeist ne Stulle hinlegen', 'Am Morgen is die Stulle weg. Et gibt ihn also wirklich!', 'kl+2 ch+3 gl+3']]);
S('freundtreffen', { a: [5, 6], o: 'siedlung', w: ['freund'], p: 1 }, 'Nebenan is ne neue Familie eingezogen. Vor der Tür sitzt {freund} mit nem Holzauto ohne Räder. Die andern Kinder rufen: „Mit denen spielen wir nich!“', [
  ['Dich danebensetzen', '„Dat is kein kaputtes Auto“, erklärt {freund}. „Dat is ein Schlitten.“ Ab dem Tag seid ihr unzertrennlich.', 'b.freund+25 m.freund:erster gl+6'],
  ['Mit den andern mitlachen', '{freund} sagt nix. Aber der Blick bleibt hängen.', 'b.freund-20 m.freund:ausgelacht ru+2'],
  ['Räder schnitzen und schenken', 'Sie sind viereckig. {freund} findet sie trotzdem dat Beste, wat et je gab.', 'b.freund+30 m.freund:raeder kl+3']]);
S('bonbon', { j: [1894, 1900], a: [5, 9], o: 'laden', w: ['rosenbaum', 'ruth'], p: 1 }, 'Im Laden vom alten Rosenbaum riecht et nach Kaffee und Seife. Seine Tochter {ruth} is so alt wie du und passt auf dat Bonbonglas auf. Du hast kein Geld. Aber großen Hunger auf Himbeer.', [
  ['Eins klauen', 'mut', 'Geschafft! {ruth} hat et gesehen, sagt aber nix. Sie zwinkert.', 'mu+3 b.ruth+6 m.ruth:bonbon', 'Herr Rosenbaum steht hinter dir. „Himbeer is gut. Fragen is besser.“ Dann schenkt er dir zwei.', 'b.rosenbaum+5 kl+2 m.rosenbaum:geschenkt'],
  ['Fragen, ob du helfen kannst', 'Du fegst den Laden und kriegst ne ganze Tüte. {ruth} zeigt dir, wie man die Kasse macht.', 'b.ruth+15 b.rosenbaum+12 m.ruth:gefegt kl+3'],
  ['Von Vatter erzählen, wie stark der is', '{ruth} kontert: „Mein Vatter kann sechs Säcke Mehl tragen. Und rechnen.“ Eins zu null für sie.', 'b.ruth+8 ch+3']]);
S('schulstart', { j: [1800, 1949], a: [6, 6], o: 'schule', w: ['lehrer'], p: 1 }, 'Erster Schultag. Sechzig Kinder, ein Ofen, ein Rohrstock. {lehrer} guckt in die Reihe: „Wer von euch glaubt, er kann schon wat?“', [
  ['Aufzeigen', 'klug', 'Du schreibst deinen Namen anne Tafel. Fast richtig. {lehrer} zieht ne Augenbraue hoch. Dat is bei ihm Jubel.', 'kl+6 b.lehrer+12', 'Du schreibst deinen Namen anne Tafel. Et is der Name vonner Ziege.', 'ch+4 ru+2'],
  ['Unterm Tisch verstecken', '{lehrer} zählt neunundfünfzig Kinder. Dann zählt er nochma.', 'kl+1 b.lehrer-4 gl+3'],
  ['„Meine Omma kann Karten legen!“', 'Die Klasse tobt. {lehrer} fragt nach der Stunde leise, wo deine Omma wohnt.', 'ch+7 b.lehrer+4']], );
S('schulstart2', { j: [1950, 2200], a: [6, 6], o: 'schule', w: ['lehrer'], p: 1 }, 'Erster Schultag! Deine Schultüte is fast größer als du. {lehrer} fragt, wat du ma werden willst.', [
  ['„Reich!“', 'Die Eltern lachen. Du nich.', 'ch+4 mu+2'],
  ['„Dat, wat Omma war.“', 'Omma muss kurz raus, sie hat wat im Auge.', 'b.omma+10 gl+4'],
  ['„Wat verdient man denn hier so?“', '{lehrer} schluckt. Gute Frage.', 'kl+4 b.lehrer+4']]);
S('protz', { j: [1890, 1905], a: [7, 9], o: 'strasse', w: ['rivale'], p: 1 }, '{rivale}, der Sohn vom Zechendirektor, versperrt dir den Weg. Lackschuhe, Matrosenanzug, Nase oben. „Mein Vater sagt, deiner is nur ne Nummer am Haken.“', [
  ['Ihn in die Pfütze schubsen', 'Platsch. Der schönste Klang deiner Kindheit. Am nächsten Tag muss Vatter beim Direktor antanzen.', 'mu+6 ru+6 b.rivale-25 b.vater-3 m.rivale:pfuetze'],
  ['„Und du bist nur ne Nase mit Schuhen dran.“', 'charme', 'Sogar sein Kindermädchen muss lachen. Friedhelm läuft rot an und vergisst dat nie.', 'ch+6 ru+5 b.rivale-15 m.rivale:nase', 'Er versteht den Witz nich. Du musst ihn dreimal erklären. Danach is er tot, der Witz.', 'ch+1 b.rivale-5'],
  ['Ihm deine Murmeln zeigen', 'Er hat noch nie mit Murmeln gespielt. Für ne halbe Stunde isser einfach nur ein Junge.', 'ch+4 b.rivale+20 m.rivale:murmeln'],
  ['Vorbeigehen und schweigen', 'Zu Hause schlägst du auf dat Kopfkissen ein. „Nummer am Haken.“ Dat vergisst du nich.', 'gl-5 kl+2 f.nummer']]);
S('henkelmann', { j: [1885, 1960], a: [7, 10], o: 'zeche', w: ['vater'] }, 'Vatter hat seinen Henkelmann vergessen. Mutter drückt ihn dir inne Hand: „Aber direkt zum Tor! Und nix essen!“ Et riecht nach Speck.', [
  ['Direkt hinbringen', 'Vatter steht schwarz am Tor und strahlt. „Guckt ma, Männer, dat is mein [Junge|Mädken]!“', 'b.vater+10 gl+4'],
  ['Nur ein klitzekleines Stück Speck', 'Vatter hebt den Deckel: Kartoffeln. Nur Kartoffeln. Er guckt dich an. Du guckst innen Himmel.', 'b.vater-4 ge+3 ch+2'],
  ['Heimlich inne Maschinenhalle gucken', 'klug', 'Dat Seilrad dreht sich, größer als euer Haus. Der Maschinist erklärt dir alles. Du willst nie wieder weg.', 'kl+7 f.maschine', 'Ein Aufseher zieht dich am Ohr raus. Dat Ohr is seitdem etwas länger.', 'mu+3 ge-1']]);
S('kohlenklau', { j: [1890, 1950], a: [8, 13], o: 'strasse', w: ['freund'] }, 'Et is Januar und der Ofen is aus. {freund} zeigt auf den Kohlenzug, der gleich langsam durche Kurve fährt. „Wir müssen nur draufspringen.“', [
  ['Draufspringen', 'mut', 'Ihr schmeißt nen halben Zentner runter. Mutter fragt nich, wo dat herkommt. Sie macht einfach warm.', 'mu+6 b.freund+8 b.mutter+4 m.freund:zug', 'Du rutschst ab. Dat Knie is dick wie ne Steckrübe, aber du bist noch dran.', 'ge-7 mu+2 b.freund+4'],
  ['Am Bahndamm sammeln', 'Dauert dreimal so lang, is aber erlaubt. Fast.', 'ge-1 kl+2 b.mutter+3'],
  ['{freund} aufhalten', '„Feige!“, sagt {freund}. Am nächsten Tag hat sich ein Junge aus der Parallelstraße dat Bein gebrochen. Am selben Zug.', 'kl+3 b.freund-2 m.freund:gewarnt']]);
S('aepfel', { a: [9, 12], o: 'garten', w: ['freund', 'lehrer'], p: 1 }, 'Du und {freund} habt beim Pastor Äpfel geklaut. {freund} hat alle Taschen voll. Am nächsten Tag steht {lehrer} vor dir: „Wer war dat?“ Alle gucken dich an.', [
  ['„Dat war {freund}!“', '{freund} kriegt den Rohrstock und schreit nich. Guckt dich nur an, die ganze Zeit.', 'b.freund-45 b.lehrer+6 m.freund:verpfiffen f.verpfiffen'],
  ['„Dat war ich. Allein.“', 'Zehn Schläge. {freund} trägt dir danach drei Wochen lang den Ranzen.', 'mu+8 ge-3 b.freund+35 m.freund:gedeckt f.gedeckt'],
  ['„Die Äpfel sind von selber runtergefallen.“', 'charme', '„In eure Hosentaschen?“ – „Et war windig.“ {lehrer} muss sich wegdrehen. Du kommst davon.', 'ch+8 b.freund+15 b.lehrer+3 m.freund:ausrede', '{lehrer} hat heute keinen Humor. Beide nachsitzen, bis et dunkel is.', 'gl-3 b.freund+6']]);
S('ommageheimnis', { j: [1896, 1910], a: [9, 15], o: 'kueche', w: ['omma'], c: s => s.gen === 0, p: 1 }, 'Omma {omma} hat zwei Schnäpskes intus und wird ernst. „Dein Oppa, Gott hab ihn selig … 1889, beim großen Streik, da isser eingefahren. Heimlich. Als Einziger vonner Straße.“ Sie packt deine Hand. „Dat darf keiner wissen.“', [
  ['Schwören, dat du schweigst', 'Du spuckst inne Hand und schwörst. Dat Geheimnis gehört getz dir. Und irgendwann deinen Kindern.', 'b.omma+12 F.streikbrecher_geheim'],
  ['„Warum hat er dat gemacht?“', '„Weil deine Mutter Fieber hatte und kein Geld für den Doktor da war.“ Du verstehst wat, dat andere nie lernen.', 'kl+5 b.omma+8 F.streikbrecher_geheim'],
  ['Et {freund} erzählen', 'Einen Tag später weiß et die ganze Straße. „Streikbrecher!“, steht mit Kreide an eurer Tür. Vatter wischt et schweigend ab.', 'ru-18 b.omma-20 b.vater-12 b.freund+4 F.streikbrecher_bekannt']]);
S('fussball', { j: [1895, 2200], a: [9, 15], o: 'feld', w: ['freund', 'rivale'] }, 'Fußball auf der Wiese, Jacken als Tor. Es steht 4:4. {rivale} steht im andern Tor, und du hast den Ball.', [
  ['Vollspann!', 'kraft', 'Der Ball geht rein. {rivale} auch. Beide hängen im Gebüsch. 5:4!', 'ru+6 gl+8 kr+3 b.freund+4', 'Der Ball fliegt durchs Küchenfenster vom Bäcker. Ihr rennt. Alle zusammen, sogar {rivale}.', 'ch+3 b.rivale+6 mk-4'],
  ['Zu {freund} passen', '{freund} trifft und trägt dich auf den Schultern vom Platz, obwohl er dat Tor gemacht hat.', 'b.freund+12 m.freund:pass gl+4'],
  ['Mit Hand reinlegen', 'charme', '„Dat war Brust!“ – „Du hast ganz schön lange Brust.“ Tor zählt trotzdem.', 'ch+4 gl+4', 'Alle haben et gesehen. Du bist getz „die Hand“. Jahrelang.', 'ru-5']]);
S('buch', { a: [8, 13], o: 'schule', w: ['lehrer'] }, '{lehrer} hält dich nach dem Unterricht fest. Er hat ein Buch dabei, über ferne Länder und Maschinen. „Lies dat. Aber komm mir nich mit Eselsohren.“', [
  ['Unter der Bettdecke lesen', 'Du liest et in zwei Nächten. Und nochma. Die Welt is größer als Bochum. Wer hätt dat gedacht.', 'kl+9 b.lehrer+10 m.lehrer:buch'],
  ['Et {freund} vorlesen', '{freund} kann nich gut lesen und hat dat noch keinem gesagt. Dir getz schon.', 'kl+5 b.freund+14 m.freund:vorgelesen'],
  ['Gegen ne Steinschleuder tauschen', 'Et is ne sehr gute Steinschleuder. {lehrer} is trotzdem enttäuscht.', 'mu+3 b.lehrer-15 gl+4']]);
S('bruderkrank', { j: [1890, 1935], a: [8, 14], o: 'kueche', w: ['g1', 'mutter'], e: 1 }, '{g1} liegt seit Tagen mit Fieber im Bett. Diphtherie, sagt die Nachbarin. Der Arzt kostet mehr, als inne Dose is.', [
  ['Die ganze Nacht Wadenwickel machen', .7, 'Gegen Morgen sinkt dat Fieber. {g1} fragt nach Suppe. Mutter hält euch beide fest.', 'b.g1+25 b.mutter+10 m.g1:gepflegt', 'Du hältst die Hand, bis sie kalt is. Danach is et im Haus sehr leise. Lange.', 'tot.g1 gl-25 b.mutter+10 mu+3'],
  ['Beim alten Rosenbaum Geld leihen', 'Er gibt dir dat Geld, ohne et aufzuschreiben. Der Arzt kommt noch am Abend. {g1} schafft et.', 'b.g1+15 b.rosenbaum+8 m.rosenbaum:geliehen f.schuld_rosenbaum', s => s.lebt('rosenbaum')],
  ['Beim Direktor klingeln', 'mut', 'Die Frau Direktor schickt ihren eigenen Arzt. {rivale} steht am Fenster und sagt nix.', 'b.g1+15 b.rivale+5 mu+6', 'Die Tür bleibt zu. Ihr kämpft allein, und mit viel Glück schafft {g1} et.', 'mu+4 ru+2 gl-6']]);
S('taubenjunge', { j: [1890, 1990], a: [8, 14], o: 'garten', w: ['vater'] }, 'Vatter nimmt dich mit auf den Dachboden. Dreißig Augen gucken euch an: seine Tauben. „Dat sind die Rennpferde vom kleinen Mann“, flüstert er. Eine is verletzt.', [
  ['Sie gesund pflegen', 'Nach drei Wochen fliegt sie wieder. Du taufst sie „Kaiserin“. Sie gewinnt den Preisflug.', 'gl+8 b.vater+12 m.vater:taube mk+8 f.tauben'],
  ['Fragen, wie die nach Hause finden', '„Weil et da Futter gibt“, sagt Vatter. „Wie bei mir.“ Mutter hat dat gehört.', 'kl+4 b.vater+8'],
  ['„Die kacken aber alles voll.“', '„Dat machst du auch, und dich füttern wir trotzdem.“', 'ch+3 b.vater+3']]);
S('gymnasium', { a: [10, 11], o: 'kueche', w: ['vater', 'mutter', 'lehrer'], p: 1, c: s => s.ich.klug >= 50 }, '{lehrer} sitzt inne Küche und dreht seinen Hut. „Dat Kind gehört aufs Gymnasium.“ Vatter lacht. Dann merkt er, dat keiner mitlacht. „Und wer bezahlt dat?“', [
  ['„Ich will dat! Ich arbeite nachmittags!“', 'mut', 'Vatter guckt lange auf seine Hände. „Dann mach wat draus. Nich so Hände wie die.“ Du darfst.', 'f.gymnasium kl+8 b.vater+5 b.lehrer+10 mk-15 m.vater:gymnasium', '„Schuster, bleib bei deinem Leisten“, sagt Vatter. {lehrer} geht. Et is still.', 'gl-10 b.vater-10 m.vater:verboten'],
  ['„Ich will lieber malochen wie Vatter.“', 'Vatter haut dir stolz aufe Schulter. Mutter spült sehr laut.', 'b.vater+15 b.mutter-5 kr+4 b.lehrer-6'],
  ['Mutter angucken', 'Mutter stellt ne Dose aufen Tisch. Da is ihr Nähgeld drin, seit Jahren gespart. „Dat Kind geht.“ Ende der Diskussion.', 'f.gymnasium kl+6 b.mutter+18 m.mutter:naehgeld', s => s.bez('mutter') > 55 && s.lebt('mutter')]]);
S('gymneu', { j: [1890, 1950], a: [11, 13], o: 'schule', w: ['rivale'], c: s => s.hat('gymnasium') }, 'Auf dem Gymnasium bist du dat einzige Arbeiterkind. {rivale} hält sich die Nase zu: „Riecht et hier nach Ziege?“ Die Klasse kichert.', [
  ['Beste Arbeit der Klasse schreiben', 'klug', 'Der Lehrer liest deine Arbeit vor. {rivale} hat ne Fünf. Keiner hält sich mehr die Nase zu.', 'kl+8 ru+6 b.rivale-8', 'Du lernst bis zum Umfallen und schaffst ne Drei. Nächstes Mal.', 'kl+5 gl-3'],
  ['„Dat is die Ziege, die deine Hausaufgaben gefressen hat.“', 'Großes Gelächter. Du gehörst getz dazu, irgendwie.', 'ch+7 ru+4 b.rivale-4'],
  ['{rivale} auf dem Schulhof abpassen', 'kraft', 'Ein blaues Auge für ihn, ein Verweis für dich. Vatter hängt den Verweis an die Wand.', 'mu+5 b.rivale-15 b.vater+8 m.rivale:auge', 'Er hat Boxunterricht. Wer ahnt denn sowat.', 'ge-5 b.rivale+3']]);
S('mutprobe', { a: [11, 14], o: 'zeche', w: ['freund'] }, '{freund} zeigt auf den alten Förderturm. „Wer oben die Mütze dranhängt, is der König vonner Kolonie.“', [
  ['Hochklettern', 'mut', 'Von oben siehst du dat ganze Ruhrgebiet. Rauch, Türme, und ganz hinten Grün. Deine Mütze hängt da noch Jahre.', 'mu+10 ru+8 gl+8 f.turm', 'Auf halber Höhe geht nix mehr. Vor nich und zurück auch nich. Die Feuerwehr holt dich. Dat is getz deine Geschichte.', 'ru-4 mu-2 ch+3'],
  ['Unten bleiben und Wetten annehmen', 'klug', 'Du verdienst vier Mark und musst nich ma schwitzen.', 'mk+4 kl+4', 'Du setzt auf den Falschen und schuldest nem Sechsjährigen drei Murmeln.', 'gl-1'],
  ['{freund} überreden, et zu lassen', 'Ihr setzt euch auf die Halde und guckt die Sterne an. Auch schön.', 'b.freund+8 kl+2']]);
S('konfirmation', { j: [1890, 1970], a: [13, 14], o: 'kirche', w: ['mutter', 'omma'] }, 'Du stehst im geliehenen Anzug in der Kirche. Er is zwei Nummern zu groß. Der Pastor fragt, ob du immer ein guter Mensch sein willst.', [
  ['„Ja.“ Und et so meinen', 'Omma heult so laut, dat der Organist aufhört.', 'gl+5 b.omma+8 ru+4 f.versprochen'],
  ['„Meistens.“', 'charme', 'Der Pastor muss grinsen. „Ehrlich isses wenigstens.“', 'ch+6 b.omma+2', 'Der Pastor grinst nich. Mutter auch nich.', 'b.mutter-5 ch+2'],
  ['Nur an den Kuchen denken', 'Et gibt drei Sorten. Du isst von jeder zwei. Der Anzug passt getz.', 'gl+5 ge+2']]);
S('berufswahl', { j: [1890, 1949], a: [14, 14], o: 'kueche', w: ['vater', 'mutter'], p: 1, c: s => !s.hat('gymnasium') }, 'Du bist 14, die Schule is vorbei. Vatter schiebt dir ne Tasse Kaffee rüber, zum ersten Mal echten. „So. Getz biste groß. Wat willste machen?“', [
  ['Auf Zeche, wie Vatter', 'Du fängst als Pferdejunge an. Dat Grubenpferd heißt Hektor, is blind und hat bessere Laune als der Steiger.', 'job.zeche b.vater+15 kr+4', s => s.mann],
  ['Ins Stahlwerk', 'Et is so heiß, dat dir die Augenbrauen wegbrennen. Aber der Stahl leuchtet schöner als jeder Sonnenuntergang.', 'job.stahl kr+5', s => s.mann],
  ['In Stellung, als Dienstmädchen', 'Du putzt getz bei feinen Leuten. Die haben ein Zimmer nur zum Sitzen! Und trinken trotzdem heimlich.', 'job.haushalt ch+3', s => !s.mann],
  ['Nähen lernen', 'Nach nem Monat hast du mehr Löcher inne Finger als im Stoff. Nach nem Jahr reißen sich die Leute um deine Nähte.', 'job.naeh kl+3', s => !s.mann],
  ['Lehre im Laden', 'Beim alten Rosenbaum lernst du Rechnen, Lächeln und dat Wichtigste: Zuhören.', 'job.laden ch+4 kl+3 b.ruth+8 b.rosenbaum+8'],
  ['„Wat bringt am meisten Geld?“', '„Reich heiraten“, sagt Omma. „Und sonst: Rechnen können.“ Du landest als Laufbursche im Kontor.', 'job.amt kl+3', s => s.ich.klug > 45]]);
S('berufswahl2', { j: [1950, 2200], a: [16, 16], o: 'kueche', w: ['vater', 'mutter'], p: 1 }, 'Die Schule is geschafft. Am Küchentisch liegt die Zeitung mit den Stellenanzeigen. Deine Eltern tun so, als würden sie nich gucken.', [
  ['Ne Lehre mit den Händen', 'Der Meister guckt deine Hände an. „Da is noch nix dran. Dat ändern wir.“', 'job.handwerk kr+4'],
  ['Weiter zur Schule', 'Noch mehr Bücher. Aber deine Eltern erzählen et der ganzen Straße.', 'f.gymnasium kl+8 b.mutter+8'],
  ['Kaufmännische Lehre', 'Du lernst, wie man Kaffee kocht, Rechnungen schreibt und wichtig guckt.', 'job.laden ch+4']]);
S('abschluss', { a: [18, 18], o: 'schule', w: ['lehrer', 'mutter'], p: 1, c: s => s.hat('gymnasium') }, 'Abitur! Der [Erste|Die Erste] inne Familie, seit et die Familie gibt. Mutter hat sich extra nen Hut geliehen. Und getz?', [
  ['Lehrer werden', 'Du stehst vor einundsechzig Kindern. Eins sitzt unterm Tisch. Du musst lächeln.', 'job.lehrer kl+4 b.lehrer+15'],
  ['Auf die Bergschule', 'Du lernst, wie man ne Zeche führt. Vatter fragt dich getz manchmal wat. Er tut dabei so, als wüsst er et.', 'f.bergschule job.zeche stufe+2 kl+4 b.vater+12', s => s.mann && s.jahr < 1985],
  ['Zum Amt', 'Stempel, Ärmelschoner, Pension. Omma nennt dich getz „Herr Geheimrat“, egal wat du bist.', 'job.amt stufe+1 kl+2'],
  ['Studieren, koste et wat et wolle', 'klug', 'Vorlesungen, Schulden, durchdiskutierte Nächte. Am Ende hältst du den Zettel inne Hand: [Herr|Frau] Doktor.', 'f.studiert job.arzt kl+8 mk-60', 'Nach zwei Jahren is dat Geld alle. Schlauer biste trotzdem.', 'job.amt kl+5 mk-60 gl-6', s => s.jahr >= 1908 || s.mann]]);
S('ersterlohn', { a: [14, 18], o: 'siedlung', w: ['mutter'], c: s => !!s.job, p: 1 }, 'Dein erster Lohn! Dat Geld is warm inne Hand. Mutter steht zufällig genau heute anner Tür und fegt.', [
  ['Alles zu Hause abgeben', 'Mutter zählt nach und schiebt dir ein paar Groschen zurück. „Für dich. Weil du so [einer|eine] bist.“', 'b.mutter+15 b.vater+6 m.mutter:lohn'],
  ['Halbe-halbe', 'Fair is fair. Du kaufst dir ne Mütze, die drei Jahre hält.', 'b.mutter+6 mk+10 gl+4'],
  ['Kirmes!', 'Karussell, gebrannte Mandeln, Schießbude. Um Mitternacht hast du nen Holzpapagei und keinen Pfennig mehr. Et war dat wert.', 'gl+14 b.mutter-10 b.freund+8 f.papagei']]);
S('opaleine', { a: [12, 20], o: 'kueche', w: ['omma'], r: 5 }, 'Omma {omma} sitzt allein inne Küche. „Setz dich ma. Ich erzähl dir, wie ich deinen Oppa kennengelernt hab.“ Du kennst die Geschichte schon. In vier Versionen.', [
  ['Zuhören', 'Diesmal kommt ein Zirkusbär drin vor. Et is die beste Version bis jetzt.', 'b.omma+10 gl+5 ch+2'],
  ['Nach dem Rezept für ihre Suppe fragen', 'Sie verrät et dir. Fast. „Eine Sache hab ich weggelassen. Rat ma, welche.“', 'b.omma+8 f.rezept'],
  ['Keine Zeit', '„Is gut, Kind“, sagt sie. Die Tür is lauter, als du wolltest.', 'b.omma-8 gl-2']]);
S('ommatod', { a: [10, 40], o: 'friedhof', w: ['mutter'], e: 1, p: 1, c: s => s.ebenTot('omma') }, 'Omma {omma} is gestern Nacht eingeschlafen. Einfach so, im Sessel, die Brille noch aufe Nase. Im Haus riecht et noch nach ihr.', [
  ['Am Grab wat erzählen', 'Du erzählst die Geschichte mit dem Zirkusbär. Erst weinen alle, dann lachen alle. Genau so hätt sie et gewollt.', 'ch+4 ru+4 gl-6'],
  ['Ihre Suppe kochen', 'Du weißt getz, wat gefehlt hat. Du selber musstest nur am Herd stehen, nich sie. Et schmeckt genau richtig.', 'gl-2 b.mutter+10', s => s.hat('rezept')],
  ['Still sein', 'Manchmal gibt et nix zu sagen. Mutter nimmt deine Hand.', 'gl-9 b.mutter+8']]);
S('elterntod', { a: [8, 80], o: 'friedhof', w: [], e: 1, p: 1, r: 1, c: s => s.ebenTot('vater') || s.ebenTot('mutter') }, '{tot} is tot. Auf dem Friedhof steht die halbe Straße im Regen. Einer nach dem andern drückt dir die Hand. Du hörst gar nich, wat sie sagen.', [
  ['An dat denken, wat gut war', 'Et fällt dir mehr ein, als du dachtest.', 'gl-8 kl+2'],
  ['An dat denken, wat ihr nie gesagt habt', 'Du nimmst dir vor, et bei deinen Leuten besser zu machen.', 'gl-12 ch+4 f.vorsatz'],
  ['Danach inne Kneipe, dat ganze Viertel', 'Et wird spät, et wird laut, et wird gelacht. So muss dat.', 'gl-5 ru+4 mk-6']]);

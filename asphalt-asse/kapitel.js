// Kapitel 2 bis 6: Cups, Regeln, Geschichte
// art: duell (3 von 5 Siegen), zeit (Summe aller Zeiten), gp (4 Autos, Punkte), aus (Letzter fliegt raus). budget = wie stark das Gegnerdeck insgesamt sein darf (gilt nur für den Gegner), q = wie gut er es baut, lv = Level seiner Autos
export const REGELN = {
  serie: { n: 'Nur Serienautos', f: a => a.stufe === 0 }, nichtallrad: { n: 'Kein Allrad', f: a => a.antrieb !== 'Allrad' }, heck: { n: 'Nur Heckantrieb', f: a => a.antrieb === 'Heck' }, alt: { n: 'Baujahr bis 2016', f: a => a.bj <= 2016 }, ps: { n: 'Höchstens 250 PS', f: a => a.ps && a.ps <= 250 } };
export const ARTEN = {
  arena: { n: 'Arena-Duell', t: 'Drei Rennen. Wer 2 gewinnt, holt die Trophäen.' },
  duell: { n: 'Duell', t: 'Fünf Rennen. Wer 3 gewinnt, holt den Cup.' }, zeit: { n: 'Zeitwertung', t: 'Alle fünf Rennen zählen. Am Ende werden die Zeiten addiert, jede Zehntel ist wichtig. Ein knapp verlorenes Rennen tut kaum weh, ein Ausreißer schon.' },
  gp: { n: 'Grand Prix', t: 'Vier Autos pro Rennen. Punkte: 10, 6, 4 und 2. Wer nach fünf Rennen vorn liegt, gewinnt.' }, aus: { n: 'Ausscheidung', t: 'Fünf Fahrer, vier Rennen. Der Letzte fliegt jedes Mal raus. Du musst nur nie Letzter sein und das letzte Rennen gewinnen.' } };
const c = (k, id, n, geg, art, o, rennen, vor, nach) => ({ k, id, n, geg, art, rennen, vor, nach, ...o });
export const CUPS2 = [
  // ---- England
  c(2, 'e_faehre', 'Fährhafen-Cup', 'Dockarbeiter Nigel', 'duell', { budget: 57, q: .65, lv: 2, geld: 1300 }, [['hafen', 'niesel'], ['moor', 'trocken'], ['altstadt', 'regen'], ['dragrace', 'trocken'], ['hafen', 'regen']],
    [['Ilse', 'Willkommen in England. Es regnet, der Tee ist lauwarm und irgendwo hier sitzt ein Mann, der mit S unterschreibt.'], ['Ilse', 'Hier fahren sie auf nassem Kopfstein, auf Moorstraßen und über alte Rollfelder. Bau dein Deck so, dass für jede Strecke einer dabei ist.'], ['Ilse', 'Und hier: ein Satz Regenreifen, ein Satz Semi-Slicks, ein Satz Geländereifen. Jeder hält genau ein Rennen. Pro Cup.']],
    [['Nigel', 'Der grüne Wagen? Klar erinner ich mich. Kam nachts mit der Fähre, und keiner durfte unter die Plane gucken.'], ['Nigel', 'Hab natürlich geguckt. Abgeholt hat ihn ein Butler. Mit weißen Handschuhen.']]),
  c(2, 'e_tee', 'Fünf-Uhr-Rennen', 'Mrs. Pemberton', 'duell', { budget: 45, q: .65, lv: 4, geld: 1500, regel: 'serie' }, [['moor', 'niesel'], ['altstadt', 'trocken'], ['zubringer', 'trocken'], ['bergsee', 'regen'], ['hafen', 'trocken']],
    [['Mrs. Pemberton', 'Hier wird mit Anstand gefahren. Keine Sportwagen, keine Spoiler, und danach gibt es Gurkensandwiches.'], ['Ilse', 'Nur Serienautos. Gut, wenn du deine kleinen Kisten ordentlich aufgewertet hast.']],
    [['Mrs. Pemberton', 'Weiße Handschuhe, sagen Sie? Das ist Hobbs. Der dient Sir Alistair Sterling, seit ich denken kann.'], ['Ilse', 'Sterling. Mit S.']]),
  c(2, 'e_wette', 'Buchmachers Wetterwette', 'Buchmacher Finch', 'duell', { budget: 67, q: .75, lv: 4, geld: 1700 }, [['moor', 'w50'], ['hafen', 'w70'], ['waldring', 'w30'], ['altstadt', 'w60'], ['flugplatz', 'w50']],
    [['Finch', 'Ich nehme Wetten auf alles an. Pferde, Wahlen, Wolken.'], ['Ilse', 'Das Wetter steht erst fest, wenn der Motor läuft. Schau auf die Prozente und leg dich fest. Oder nimm ein Auto, dem Regen egal ist.']],
    [['Finch', 'Sterling hat damals gegen Ihren Onkel gewettet. Eine Summe, für die man Häuser kauft.'], ['Du', 'Und Theo ist trotzdem Zweiter geworden.'], ['Finch', 'Eben. Deshalb hat Sterling fast alles verloren. Nur den Wagen, den hat er behalten.']]),
  c(2, 'e_moor', 'Moor-Marathon', 'Fiona und Orla Doyle', 'zeit', { budget: 72, q: .8, lv: 4, geld: 1900 }, [['moor', 'regen'], ['talsperre', 'trocken'], ['steinbruch', 'niesel'], ['moor', 'trocken'], ['hafen', 'w50']],
    [['Fiona Doyle', 'Bei uns gewinnt nicht, wer am häufigsten vorn ist.'], ['Orla Doyle', 'Sondern wer am Ende am wenigsten Zeit gebraucht hat. Über alle fünf.']],
    [['Fiona Doyle', 'Sterling veranstaltet am Sonntag ein Rennen auf seinem Anwesen. Nur für geladene Gäste.'], ['Orla Doyle', 'Zum Glück sind wir geladen. Und zum Glück haben wir da schon was vor.']]),
  c(2, 'e_boss', 'Sterlings Gartenfest', 'Sir Alistair Sterling', 'duell', { budget: 72, q: .85, lv: 4, geld: 3500, boss: 'lumiere' }, [['moor', 'trocken'], ['hafen', 'regen'], ['zubringer', 'niesel'], ['bergsee', 'w50'], ['altstadt', 'trocken']],
    [['Sterling', 'Theos Neffe. Hobbs, noch eine Tasse. Der junge Mann bleibt nicht lang.'], ['Sterling', 'Ich habe Ihrem Onkel einst ein Vermögen für sein Getriebe geboten. Er hat gelacht. Man lacht nicht über einen Sterling.'], ['Du', 'Wo ist der 71er?'], ['Sterling', 'Schlagen Sie mich, dann erinnere ich mich vielleicht.']],
    [['Sterling', 'Wie ärgerlich. Hobbs, die Schlüssel. Nein, die anderen.'], ['Sterling', 'Ihr kostbarer Wagen ist mir gestohlen worden. Vor drei Jahren, in den Alpen. Von einer Contessa.'], ['Ilse', 'Gestohlen. Vom Dieb. Theo hätte Tränen gelacht.']]),
  // ---- Alpen
  c(3, 'a_maut', 'Mautstellen-Cup', 'Zöllner Urs', 'duell', { budget: 80, q: .85, lv: 4, geld: 2000 }, [['pass', 'trocken'], ['bergsee', 'niesel'], ['bergauf', 'trocken'], ['talsperre', 'w30'], ['weinberg', 'trocken']],
    [['Urs', 'Haben Sie etwas zu verzollen? Außer dem Fahrstil?'], ['Ilse', 'Ich hab die Kisten auf der Bühne gehabt. Du kannst jetzt vor jedem Rennen abstimmen: kurz übersetzt für den Berg, lang für die Geraden, hart fürs Kurvenfahren. Was du vorne gewinnst, fehlt hinten.']],
    [['Urs', 'Eine Contessa, ja. Bellini. Kommt jeden Monat hier durch. Grüßt nie, zahlt immer bar.']]),
  c(3, 'a_zeit', 'Bergzeitfahren', 'Bergwacht Resi', 'zeit', { budget: 79, q: .85, lv: 5, geld: 2200 }, [['bergauf', 'trocken'], ['pass', 'niesel'], ['weinberg', 'regen'], ['bergsee', 'trocken'], ['bergauf', 'regen']],
    [['Resi', 'Fünfmal rauf, einmal runter. Wer oben umkippt, den hol ich. Kostet aber.']],
    [['Resi', 'Der grüne Wagen? Den hab ich gesehen, letzten Winter. Nachts, ohne Licht, den ganzen Pass hoch. So fährt hier niemand.'], ['Ilse', 'So ist genau einer gefahren.']]),
  c(3, 'a_front', 'Kuhglocken-Cup', 'Sennerin Vreni', 'duell', { budget: 77, q: .8, lv: 5, geld: 2400, regel: 'nichtallrad' }, [['bergsee', 'regen'], ['pass', 'trocken'], ['moor', 'w50'], ['weinberg', 'niesel'], ['zubringer', 'trocken']],
    [['Vreni', 'Allrad ist geschummelt. Meine Kühe haben auch keinen und kommen überall hin.']],
    [['Vreni', 'Die Contessa wohnt oben am Gletscher. Aber rein kommst du nur über den Grand Prix.']]),
  c(3, 'a_gp', 'Grand Prix vom Gletscher', 'drei Bergfahrer', 'gp', { budget: 89, q: .7, lv: 4, geld: 2800, riv: ['Zöllner Urs', 'Bergwacht Resi', 'Mia Falk'] }, [['pass', 'trocken'], ['bergsee', 'w30'], ['bergauf', 'niesel'], ['talsperre', 'trocken'], ['weinberg', 'trocken']],
    [['Mia', 'Überraschung. Ich such den Wagen auch. Mein Vater sagt, er schuldet Theo eine Entschuldigung.'], ['Mia', 'Heute fahren vier. Auch der zweite Platz bringt Punkte. Nur falls du den brauchst.']],
    [['Mia', 'Ich hab die Contessa beim Fest belauscht. Sie sagt immer „er“. Er will das nicht. Er muss üben.'], ['Du', 'Wer ist er?']]),
  c(3, 'a_boss', 'Schloss Bellini', 'Contessa Bellini', 'duell', { budget: 84, q: .82, lv: 5, geld: 5000, boss: 'roma' }, [['bergsee', 'trocken'], ['pass', 'regen'], ['zubringer', 'w50'], ['bergauf', 'trocken'], ['moor', 'niesel']],
    [['Contessa', 'Gestohlen? Ich bitte dich. Ich habe ihn nach Hause gebracht.'], ['Contessa', 'Mehr sage ich nur jemandem, der mir auf meiner Straße davonfährt.']],
    [['Contessa', 'Bravo. Du bremst wie er. Viel zu spät.'], ['Contessa', 'Der Wagen ist im Norden. Er wird dort getestet, auf dem Eis. Frag nach Aino.'], ['Ilse', 'Getestet. Von wem denn?'], ['Contessa', 'Ilse, Liebes. Das weißt du doch längst.']]),
  // ---- Finnland und Marokko
  c(4, 'f_eis', 'Eisprinzessinnen-Pokal', 'Aino Virtanen', 'duell', { budget: 81, q: .75, lv: 5, geld: 3000 }, [['eis', 'trocken'], ['waldring', 'niesel'], ['eis', 'trocken'], ['bergsee', 'regen'], ['dragrace', 'trocken']],
    [['Aino', 'Auf Eis gibt es keine Bremse. Nur Hoffnung.'], ['Ilse', 'Schnee ist rutschiger als Schotter. Allrad und Geländereifen. Und einmal darfst du die Reifen ja noch wechseln.']],
    [['Du', 'Ilse. Was weißt du längst?'], ['Ilse', 'Dass mir kalt ist. Weiter jetzt.']]),
  c(4, 'f_sauna', 'Sauna-Sprint', 'Bademeister Pekka', 'duell', { budget: 52, q: .68, lv: 5, geld: 3200, regel: 'serie' }, [['eis', 'trocken'], ['hafen', 'niesel'], ['moor', 'w50'], ['altstadt', 'regen'], ['zubringer', 'trocken']],
    [['Pekka', 'Erst schwitzen, dann rennen. Mit normalen Autos. Wer mehr als einen Auspuff hat, fliegt in den See.']],
    [['Pekka', 'Der Mann mit dem grünen Auto? Netter Kerl. Drei Aufgüsse, kein Wort. Nur beim Gehen hat er gesagt: zu weich, hinten links.']]),
  c(4, 'f_aus', 'Polarnacht-Ausscheidung', 'vier Eisfahrer', 'aus', { budget: 90, q: .55, lv: 4, geld: 3800, riv: ['Aino Virtanen', 'Bademeister Pekka', 'Postbote Lauri', 'Mia Falk'] }, [['eis', 'trocken'], ['bergsee', 'niesel'], ['steinbruch', 'trocken'], ['waldring', 'w50']],
    [['Aino', 'Fünf fahren los. Einer kommt jedes Mal nicht wieder. Also, er sitzt dann bei mir und trinkt Kaffee.'], ['Mia', 'Nicht Letzter werden. Das schaffst sogar du.']],
    [['Aino', 'Gut. Dann darf ich es sagen: Der Wagen ist nicht mehr hier. Er sollte in die Wärme, wegen der Dichtungen. Marokko.']]),
  c(4, 'm_duene', 'Dünen-Marathon', 'Karim der Kompass', 'zeit', { budget: 93, q: .85, lv: 6, geld: 4200 }, [['duene', 'trocken'], ['steinbruch', 'trocken'], ['duene', 'trocken'], ['canyon', 'trocken'], ['weinberg', 'w30']],
    [['Karim', 'Die Wüste hat keine Schilder. Nur mich. Und ich fahre schneller, als ich erkläre.']],
    [['Karim', 'Er war hier. Er hat mir gezeigt, wie man ein Getriebe mit einem Löffel repariert.'], ['Du', 'Das hat Theo mir auch gezeigt. Da war ich acht.']]),
  c(4, 'm_boss', 'Basar-Grand-Prix', 'Samira und ihre Brüder', 'gp', { budget: 102, q: .68, lv: 5, geld: 7000, boss: 'urus', riv: ['Samira', 'Yassin', 'Karim der Kompass'] }, [['duene', 'trocken'], ['altstadt', 'trocken'], ['canyon', 'trocken'], ['steinbruch', 'niesel'], ['weinberg', 'trocken']],
    [['Samira', 'Mein Basar, meine Regeln, meine Brüder. Vier Autos, und der Wagen gehört dir, wenn du gewinnst. Nicht der grüne. Meiner.']],
    [['Samira', 'Ein Foto willst du sehen? Bitte. Letzte Woche, vor meinem Laden.'], ['Du', 'Das ist der 71er. Und der Mann mit dem Helm …'], ['Ilse', 'Setz dich mal hin.'], ['Ilse', 'Theo hat nichts vererbt. Er hat abgegeben. Da ist ein Unterschied.']]),
  // ---- Japan und USA
  c(5, 'j_neon', 'Neonlicht-Duell', 'Kenji „Drei Uhr“ Mori', 'duell', { budget: 97, q: .7, lv: 5, geld: 5000 }, [['neon', 'trocken'], ['neon', 'regen'], ['zubringer', 'trocken'], ['dragrace', 'w50'], ['pass', 'niesel']],
    [['Du', 'Theo lebt. Und du wusstest es.'], ['Ilse', 'Er hat mich schwören lassen. Er sagte: Wenn er gut genug ist, findet er mich selbst.'], ['Kenji', 'Entschuldigung. Es ist drei Uhr. Wir fahren jetzt.']],
    [['Kenji', 'Dein Onkel hat hier jede Nacht trainiert. Er sagt, er bereitet sich auf jemanden vor.']]),
  c(5, 'j_heck', 'Drift-Nacht', 'Yuki Tanabe', 'duell', { budget: 97, q: .6, lv: 5, geld: 5500, regel: 'heck' }, [['neon', 'regen'], ['pass', 'trocken'], ['hafen', 'w50'], ['weinberg', 'trocken'], ['moor', 'niesel']],
    [['Yuki', 'Hinten angetrieben oder gar nicht. Wer geradeaus durch eine Kurve fährt, hat sie nicht verstanden.']],
    [['Yuki', 'Er ist nach Amerika. Er wollte einmal in seinem Leben eine Straße ohne Kurve fahren.']]),
  c(5, 'u_canyon', 'Canyon-Zeitjagd', 'Sheriff Ruby Colt', 'zeit', { budget: 106, q: .9, lv: 6, geld: 6000 }, [['canyon', 'trocken'], ['meile', 'trocken'], ['duene', 'trocken'], ['flugplatz', 'w30'], ['canyon', 'regen']],
    [['Ruby', 'Hier gilt ein Tempolimit. Ich hab nur vergessen, welches.']],
    [['Ruby', 'Ein alter Mann im grünen Wagen. Zwölf Strafzettel an einem Tag. Hat jeden unterschrieben. Mit einem Smiley.']]),
  c(5, 'u_aus', 'Highway-Ausscheidung', 'vier Highway-Helden', 'aus', { budget: 113, q: .42, lv: 4, geld: 7000, riv: ['Sheriff Ruby Colt', 'Tankwart Buck', 'Kenji Mori', 'Mia Falk'] }, [['meile', 'trocken'], ['canyon', 'w30'], ['neon', 'trocken'], ['flugplatz', 'trocken']],
    [['Buck', 'Fünf rein, einer raus. Wie meine Hotdogs.']],
    [['Mia', 'Ich hab jetzt auch mit meinem Vater geredet. Sterling hat ihn damals bezahlt, damit er schweigt.'], ['Mia', 'Und Sterling ist wieder da. Er hat Dale Hutchins gekauft. Mit Hut und allem.']]),
  c(5, 'u_boss', 'Der Dollar-Cup', 'Dale „Dollar“ Hutchins', 'duell', { budget: 112, q: .66, lv: 6, geld: 12000, boss: 'c8' }, [['canyon', 'trocken'], ['meile', 'w50'], ['neon', 'niesel'], ['duene', 'trocken'], ['zubringer', 'trocken']],
    [['Dale', 'Sterling zahlt mir eine Million, wenn du hier aufgibst. Ich hab ihm gesagt: Der sieht nicht nach Aufgeben aus.'], ['Dale', 'Also muss ich es wohl auf die altmodische Art machen.']],
    [['Dale', 'Junge, Junge. Behalt den Wagen, ich kauf mir einen neuen Hut.'], ['Dale', 'Er wartet in Monaco. Beim großen Finale. Und Sterling auch.']]),
  // ---- Monaco
  c(6, 'c_kueste', 'Küsten-Grand-Prix', 'drei Millionäre', 'gp', { budget: 112, q: .45, lv: 5, geld: 9000, riv: ['Contessa Bellini', 'Baron von Zinn', 'Samira'] }, [['kueste', 'trocken'], ['fuerst', 'niesel'], ['pass', 'trocken'], ['kueste', 'w50'], ['neon', 'trocken']],
    [['Contessa', 'Caro! Du hast es bis hierher geschafft. Er tut so, als wäre er nicht nervös.']],
    [['Contessa', 'Noch vier Rennen. Dann sitzt er dir gegenüber. Iss vorher etwas.']]),
  c(6, 'c_klub', 'Klub der Bescheidenen', 'Baron von Zinn', 'duell', { budget: 67, q: .68, lv: 7, geld: 9500, regel: 'ps' }, [['fuerst', 'regen'], ['kueste', 'trocken'], ['bergauf', 'w30'], ['altstadt', 'trocken'], ['moor', 'niesel']],
    [['Baron', 'Zwölf Autos, drei Yachten, ein Hobby: Bescheidenheit. Höchstens 250 PS, bitte. Alles andere wäre protzig.']],
    [['Baron', 'Sterling hat die Rennleitung bestochen. Ich weiß das, weil er mich zuerst gefragt hat. Ich war ihm zu teuer.']]),
  c(6, 'c_aus', 'Casino-Ausscheidung', 'vier Spieler', 'aus', { budget: 119, q: .6, lv: 6, geld: 10000, riv: ['Buchmacher Finch', 'Croupier Odette', 'Dale Hutchins', 'Yuki Tanabe'] }, [['fuerst', 'trocken'], ['eis', 'trocken'], ['meile', 'w50'], ['kueste', 'trocken']],
    [['Odette', 'Rien ne va plus. Vier Rennen, und die Bank ist diesmal auf Rädern.']],
    [['Finch', 'Ich hab auf Sie gesetzt. Das erste Mal, dass ich Bauchweh dabei habe. Sterling fährt selbst.']]),
  c(6, 'c_sterling', 'Sterlings Rache', 'Sir Alistair Sterling', 'zeit', { budget: 127, q: .89, lv: 6, geld: 15000, boss: 'conti' }, [['fuerst', 'w50'], ['kueste', 'regen'], ['zubringer', 'trocken'], ['bergsee', 'niesel'], ['neon', 'trocken']],
    [['Sterling', 'Drei Jahre lang habe ich diesen Wagen gesucht. Und dann sucht ihn mir ein Anfänger.'], ['Sterling', 'Fünf Rennen, die ganze Uhr. Verlieren Sie, gehört der 71er wieder mir. Hobbs hat es notiert.'], ['Hobbs', 'Verzeihung, Sir. Mir ist der Stift abgebrochen.']],
    [['Sterling', 'Hobbs! Den Wagen!'], ['Hobbs', 'Ich habe gekündigt, Sir. Und der Polizei die Sache mit den Bremsen erzählt. Tee?'], ['Mia', 'Mein Vater sagt aus. Es ist vorbei.'], ['Ilse', 'Fast. Da steht noch einer in der Boxengasse.']]),
  c(6, 'c_theo', 'Der letzte Schlüssel', 'Onkel Theo', 'duell', { budget: 130, q: .74, lv: 6, geld: 25000, boss: 'wolfram71', fest: ['wolfram71'] }, [['fuerst', 'trocken'], ['weinberg', 'trocken'], ['kueste', 'w30'], ['altstadt', 'regen'], ['zubringer', 'trocken']],
    [['Theo', 'Du hast lang gebraucht. Ich hab schon zweimal Öl gewechselt.'], ['Du', 'Du hättest anrufen können.'], ['Theo', 'Dann hättest du nie gelernt, wie man verliert und weiterfährt. Ich musste verschwinden, solange Sterling frei war. Und die Werkstatt brauchte jemanden, der sie wirklich will.'], ['Theo', 'Ein Rennen noch. Du mit deinen Autos, ich mit meinem. Und wehe, du lässt mich gewinnen.']],
    [['Theo', 'Da. Genau da hätte ich auch gebremst. Nur später.'], ['Theo', 'Hier ist der Schlüssel. Der Wagen gehört auf die Straße, nicht in meine Garage. Und zu dir.'], ['Ilse', 'Und wer schraubt jetzt?'], ['Theo', 'Na, wir beide. Der Junge hat Rennen zu fahren.'], ['', 'Ende der Geschichte. In der Arena geht es weiter.']])];
export const KAPITEL = [
  { n: 'Deutschland', t: 'Die Werkstatt', b: 'waldring' }, { n: 'England', t: 'Regen und Rivalen', b: 'moor' }, { n: 'Alpen', t: 'Haarnadeln', b: 'bergsee' },
  { n: 'Finnland und Marokko', t: 'Schnee und Sand', b: 'eis' }, { n: 'Japan und USA', t: 'Nacht und Highway', b: 'canyon' }, { n: 'Monaco', t: 'Das Finale', b: 'fuerst' }];
// Aufgaben des Tages. p(e) prüft ein Ereignis, z = Ziel, m = Münzen je Kapitel
export const AUFGABEN = [
  { id: 'heck', t: 'Gewinne 2 Rennen mit Heckantrieb', z: 2, m: 160, p: e => e.sieg && e.a.antrieb === 'Heck' }, { id: 'nass', t: 'Gewinne 2 Rennen bei Regen', z: 2, m: 160, p: e => e.sieg && e.nass }, { id: 'serie', t: 'Gewinne 3 Rennen mit Serienautos', z: 3, m: 200, p: e => e.sieg && e.a.stufe === 0 },
  { id: 'klein', t: 'Schlag ein Auto mit höherem Gesamtwert', z: 1, m: 180, p: e => e.sieg && e.unter }, { id: 'deut', t: 'Gewinne ein Rennen mit über 5 Sekunden Vorsprung', z: 1, m: 120, p: e => e.sieg && e.vor > 5 }, { id: 'knapp', t: 'Gewinne ein Rennen mit unter 1 Sekunde Vorsprung', z: 1, m: 180, p: e => e.sieg && e.vor < 1 },
  { id: 'fahr', t: 'Fahre 8 Rennen', z: 8, m: 160, p: e => e.renn }, { id: 'cup', t: 'Gewinne einen Cup', z: 1, m: 180, p: e => e.cup }, { id: 'strasse', t: 'Gewinne 2 Arena-Duelle', z: 2, m: 160, p: e => e.duell }, { id: 'berg', t: 'Gewinne ein Rennen am Berg', z: 1, m: 140, p: e => e.sieg && (e.typ === 'berg' || e.typ === 'bergauf') },
  { id: 'lose', t: 'Gewinne ein Rennen auf Schotter, Sand oder Schnee', z: 1, m: 140, p: e => e.sieg && e.lose }, { id: 'auf', t: 'Werte ein Auto auf', z: 1, m: 100, p: e => e.auf }, { id: 'alt', t: 'Gewinne mit einem Auto von vor 2005', z: 1, m: 180, p: e => e.sieg && e.a.bj < 2005 }];

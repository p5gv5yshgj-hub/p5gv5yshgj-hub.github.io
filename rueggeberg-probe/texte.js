// Alles, was gesagt und geschrieben wird
export const BRIEF = [
  ['Ein Brief von Oma Wilma', ['Mein liebes Kind,', 'ich hab dir mein altes Haus in Rüggeberg vermacht. Erschrick nicht. Es steht noch. Größtenteils.', 'Früher war hier immer irgendwo Licht an. Dann ist einer nach dem anderen gegangen, und am Ende auch ich.', 'Mach aus Rüggeberg wieder ein Dorf, in das man gern zurückkommt. Dann komme ich auch nach Hause.', 'Deine Oma Wilma']],
  ['Ein Zettel in der Wand', ['Beim Bauen fällt ein gefalteter Zettel aus der alten Wand.', '„Wenn du das liest, hat endlich jemand renoviert. Gut so. Wir sind nicht gegangen, weil es hier nicht schön war. Wir sind gegangen, weil jeder dachte, der andere bleibt.“', 'Darunter steht ganz klein: „W.“']],
  ['Post von Oma Wilma', ['Mein liebes Kind,', 'Ottilie hat mir geschrieben. Sieben Seiten. Sechs davon über Fisch, aber eine über dich.', 'Im Dorf brennt wieder Licht, schreibt sie. Ich hab den Koffer vom Schrank geholt. Er ist noch nicht gepackt. Aber er steht jetzt neben der Tür.', 'Mach weiter so. Deine Oma Wilma']],
  ['Post von Oma Wilma', ['Mein liebes Kind,', 'ich hab gehört, man erkennt Rüggeberg kaum wieder. Und dass man es trotzdem sofort erkennt.', 'Der Koffer ist gepackt. Stell schon mal Tee auf.', 'Deine Oma Wilma']],
];
// Gespräche
export const HI = {
  ottilie: ['Guck mal, wie die Sonne aufs Wasser fällt. Kostet nix. Alles andere bei mir schon.', 'Ich hab heute drei Muscheln sortiert. Nach Laune.', 'Vierzig Jahre hab ich das Schild jeden Morgen auf „Offen“ gedreht. Man weiß ja nie, wer kommt.', 'Bruno redet heute viel. Er hat schon zweimal „Hm“ gesagt.', 'Im Teich wohnt ein Hecht. Der schaut mich immer so an.', 'Setz dich ruhig auf die Bank. Die ist zum Sitzen da. Hab ich extra nachgefragt.'],
  bruno: ['Hm. Morgen.', 'Hab heute einen Nagel gerade geklopft. Guter Tag.', 'Holz arbeitet. Ich auch.', 'Ottilie sagt, ich soll mehr lächeln. Ich lächle. Innen.', 'Der Brunnen tropft. Vier Tropfen pro Minute. Ich zähl mit.', 'Wenn was wackelt, sag Bescheid. Wenn nichts wackelt, auch.'],
};
// Beim ersten Treffen
export const ERST = {
  ottilie: ['Ja, wen haben wir denn da! Ein Gesicht! Ein neues! Ich bin Ottilie, mir gehört der Laden. Also, der Stand. Noch.', 'Du bist Wilmas Enkelkind, oder? Das sieht man an den Haaren. Und daran, dass du vor ihrem Haus stehst und guckst wie ein Karpfen.', 'Was du sammelst, kaufe ich dir ab. Und wenn mein Stand mal wieder ein richtiger Laden ist, gibt es hier Möbel, sag ich dir!'],
  bruno: ['Moin. Bruno. Ich bau Sachen.', 'Das Haus da ist kaputt. Meins auch. Der Brunnen auch. Eigentlich ist alles kaputt.', 'Du bringst Holz und Stein, ich bring den Hammer. So läuft das.'],
};
// Reaktion, wenn seit dem letzten Gespräch etwas gebaut wurde: [Gebäude][Stufe]
export const SIEHT = {
  ottilie: {
    haus: ['', 'Dein Haus hat wieder ein Dach! Ich hab extra gewartet, bis es regnet, um zu gucken. Es hat nicht geregnet. Aber trotzdem!', 'Rote Ziegel! Und ein Schornstein! Heute früh kam Rauch raus, und ich hab geweint wie ein Schlosshund. Ein Otter-Schlosshund.', 'Zwei Stockwerke! Goldschatz, da kannst du mir ja jetzt von oben zuwinken. Ich winke zurück. Ich hab schon geübt.'],
    laden: ['', 'Mein Laden hat eine Tür! Ich bin heute elfmal rein- und rausgegangen. Nur so.', 'Guck dir das an! Meine Mutter würde sagen: „Ottilie, das ist viel zu schön für Fisch.“ Und dann würde sie heimlich weinen.'],
    bruno: ['', 'Bruno hat wieder ein Haus. Er hat es mir gezeigt. Er hat gesagt: „Haus.“ Er war so stolz.', 'Bei Bruno brennt jetzt abends Licht in der Werkstatt. Ich gucke immer kurz rüber. Dann schlafe ich besser.'],
    brunnen: ['', 'Der Brunnen plätschert wieder! Hörst du das? Das ist das Geräusch, bei dem ich groß geworden bin.', 'Blumen am Brunnen! Ich hab ihnen Namen gegeben. Die hinterste heißt auch Ottilie.'],
    garten: ['', 'Da wächst ja was! Und zwar das, was es soll! Bei mir wird immer alles Petersilie.', 'Im Garten sitzt jetzt den ganzen Tag eine Hummel. Ich glaube, sie wohnt da. Ich frag sie morgen nach Miete.'],
    steg: ['', 'Ein Steg! Weißt du, was das für einen Otter bedeutet? Alles. Das bedeutet alles.', 'Eine Laterne am Steg! Ich hab gestern Abend mit den Füßen im Wasser gesessen und nichts gedacht. Herrlich.'],
    hof: ['', 'Wilmas Sammelgarten! Da drüben haben wir uns früher vor der Arbeit versteckt. Vor allem ich.', 'Ich hab einem Baum beim Wachsen zugeguckt. Dann hab ich geblinzelt, und er war fertig. So eine Frechheit!', 'Die Kiste sammelt von ALLEIN? Und was machst du jetzt den ganzen Tag? … Mich besuchen. Gute Antwort.'],
  },
  bruno: {
    haus: ['', 'Dein Dach ist dicht. Hab mich druntergestellt. Eine Stunde.', 'Gutes Haus geworden. Steht. Bleibt stehen. Mehr kann ein Haus nicht.', 'Oben ist jetzt noch ein Unten. Hm. War meine beste Arbeit. Sag’s keinem.'],
    laden: ['', 'Ottilie hat mir für die Tür einen Fisch geschenkt. Ich hab ihn eingerahmt.', 'Der Laden ist fertig. Sie hat mich gedrückt. Ich hab nichts gemacht. Ich stand einfach da. War gut.'],
    bruno: ['', 'Ich hab wieder Wände. Hab heute Nacht jede einzeln angeguckt.', 'Die Werkstatt riecht nach Holz. Ich hab die Tür zugemacht und einfach geatmet. Danke, {n}.'],
    brunnen: ['', 'Der Brunnen läuft. Hab das Rohr von meinem Großvater gefunden. Passte noch.', 'Blumen am Brunnen. Hm. Hätte ich nicht gemacht. Ist aber schön.'],
    garten: ['', 'Der Zaun ist gerade. Hab nachgemessen. Dein Verdienst.', 'Setz mich abends manchmal in den Garten. Da sagt keiner was. Die Tomaten schon gar nicht.'],
    steg: ['', 'Steg trägt. Bin gesprungen. Zweimal. Hat keiner gesehen.', 'Hab am Steg geangelt. Nichts gefangen. War trotzdem ein guter Tag.'],
    hof: ['', 'Die Brücke hält. Hab extra dicke Bohlen genommen. Falls du mal viel trägst.', 'Bäume, die nachwachsen. Hm. Hab einem Danke gesagt. War komisch. Mach ich wieder.', 'Die Helferkiste. Hab drei Nächte dran gebaut. Sie macht jetzt meine Arbeit. … Ich hab heute frei. Weiß nicht, wie das geht.'],
  },
};
// Kleine Bitten: [was, wie viele, Frage, Dank]
export const BITTE = {
  ottilie: [['muschel', 3, 'Du, ich will eine Kette machen. Oder ein Bild. Oder beides. Bringst du mir drei Muscheln vom Strand?', 'Oh, die mit dem rosa Rand! Die kommt in die Mitte. Oder die da. Oder alle!'], ['apfel', 3, 'Ich hab so Lust auf Kompott! In manchen Bäumen hängen Äpfel. Drei Stück würden reichen.', 'Ich koch dir was mit. Es wird sehr süß. Es wird vielleicht nur Zucker.'], ['fisch', 2, 'Ich sag es, wie es ist: Ich hab Hunger. Zwei Fische. Egal welche. Bitte schnell.', '… mampf … Entschuldige. Du hast nichts gesehen.'], ['gaense', 4, 'Der Tresen sieht so traurig aus. Pflückst du mir vier Gänseblümchen?', 'Jetzt lacht der Tresen. Siehst du es? Da, links.'], ['falter', 1, 'Hier flog eben etwas Gelbes vorbei! Fängst du mir einen Falter? Ich will ihn nur angucken, dann darf er weiter.', 'So schön! … Und flieg! Tschüss! Grüß deine Mutter!']],
  bruno: [['holz', 8, 'Mir fehlen acht Stück Holz. Für was Geheimes.', 'Gut. Wird ein Hocker. Jetzt ist es nicht mehr geheim.'], ['stein', 6, 'Brauch sechs Steine. Der Weg hat ein Loch. Ich bin zweimal reingetreten.', 'Loch ist zu. Trotzdem geh ich noch außen rum. Gewohnheit.'], ['apfel', 2, 'Hm. Zwei Äpfel. Einer für mich. Einer … falls jemand vorbeikommt.', 'Hier. Der zweite ist für dich. Du bist vorbeigekommen.'], ['marien', 1, 'Da krabbelt ein Marienkäfer rum. Mag die. Bring mir einen. Vorsichtig.', 'Sitzt auf meinem Daumen. Ich beweg mich jetzt nicht mehr.'], ['fisch', 1, 'Ottilie redet immer von Fisch. Ich will ihr einen schenken. Hast du einen?', 'Hab ihn eingepackt. Mit Schleife. Sieht komisch aus. Fisch mit Schleife.']],
};
export const ERLEDIGT = { ottilie: 'Hast du mir schon was mitgebracht? Nein? Macht nichts. Ich hab Zeit. Ich hab nur das.', bruno: 'Fehlt noch was. Eilt nicht.' };
export const FUND = [['Flaschenpost', 'Am Strand liegt eine Flasche mit einem Zettel: „Falls das jemand findet: Bei uns regnet es. Wie ist es bei euch?“'], ['Eine nasse Kiste', 'Die Flut hat eine kleine Kiste angespült. Auf dem Deckel steht: „Vorsicht, enthält Freude.“'], ['Flaschenpost', 'In der Flasche steckt ein Zettel: „Ich hab früher in Rüggeberg gewohnt. Brennt da wieder Licht? Ich meine, ich hätte letzte Nacht was gesehen.“']];

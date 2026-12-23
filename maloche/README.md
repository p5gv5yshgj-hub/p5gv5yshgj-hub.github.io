# Pottblut

Lebenssimulator aus dem Ruhrpott: eine Familie ab 1890, beliebig viele Generationen. Läuft im Ordner `maloche/`, damit Link und Home-Bildschirm-Icon gleich bleiben.

- Spielen: https://p5gv5yshgj-hub.github.io/maloche/
- Altes Idle-Game „Maloche“: https://p5gv5yshgj-hub.github.io/maloche/idle/

## Systeme

- **Alltag:** zwei Schwerpunkte, gelten bis zur nächsten großen Änderung.
- **Betriebe:** 17 Sorten, fünf Ausbaustufen, Plan, Team, Erbe (`FIRMEN` in `js/regeln.js`, Szenen in `js/szenen-betrieb.js`).
- **Träume und lange Geschichten:** Kapitel über Jahre, `G(…)` in `js/szenen-bogen.js`. Geschichten mit `erb: 1` gehen in der nächsten Generation weiter.
- **Schicksalskarten:** `SCHICKSAL` in `js/szenen-bogen.js`.

| Datei | Inhalt |
|---|---|
| `js/szenen-*.js` | Alle Szenen mit Antworten und Folgen, Varianten mit `V(…)` in `szenen-neu.js` (Schreibweise oben in `szenen-kindheit.js`) |
| `js/regeln.js` | Leben, Figuren, Erinnerungen, Berufe, Geld, Tod, Erbe |
| `js/hoehe.js` | Volle Bildschirmhöhe als App auf dem iPhone (iOS rechnet die Statusleiste ab) |
| `js/bild.js` | Zeichnet Orte und Menschen |
| `js/spiel.js` | Bedienung und Speichern |
| `tools/probelauf.js` | Spielt Hunderte Familien durch und meldet Fehler: `node tools/probelauf.js 400` |

Neue Szenen einfach mit `S('name', {…}, 'Text', [Antworten])` ergänzen, danach den Probelauf starten. Bei Updates `C` in `sw.js` hochzählen. Spielstand: `pottblut_v1` (nicht umbenennen).

## Zusatzsysteme (ab v5)

`js/systeme.js` hängt sich als `SYS` an die Regeln (jahr, wirke, wort, erbe, nachSzene, nachruf):

- **Kinder mit eigenem Kopf**: `char`, `wunsch`, `groll` an jeder Kindfigur, Szenen in `szenen-familie.js` (`KS`). Kinder können weglaufen (`fort`) und zurückkommen.
- **Geheimnisse**: `S.geh` mit Risiko, das jedes Jahr wächst. `auf_…` = fliegt auf, `nach_…` = Erben finden et.
- **Testament und Erbstreit**: `S.testament`, `S.streit` (Hitze `h`, `fest` = nich zu retten), Ausgänge gut, kalt, aus, tot. `S.riss` wandert durch die Generationen.
- **Häuser und Viertel**: `S.immo`, Szenen in `szenen-haeuser.js`. Gerettete Orte sind Familien-Flags `F.v_…`.
- **Unterwelt und Knast**: `S.unter`, `S.knast`, Szenen in `szenen-unterwelt.js`. Szenen mit `kn:1` gibt et nur im Knast.
- **Ruhm**: `S.ruhm`, Szenen in `szenen-ruhm.js`.
- **Minispiele**: `js/minispiele.js`. In einer Antwort steht dann statt `'klug'` zum Beispiel `'tresor:klug'`.

`js/szenen-zeit.js` grenzt Kindheit, Jugend und Berufsstart auf ihre Epoche ein.

## Zwischenzeit und Nähe (ab v6)

- `js/zwischenzeit.js` (`ZW`): Meldungen zwischen den Szenen (`S.neu`, echte und erfundene Schlagzeilen, Leute mit eigenem Leben `f.lb`), kurze Momente aus Bausteinen (`BLITZ`), Lebenslagen über Jahre (`S.lage`, Szenen `la_`, `lm_`, `le_` in `szenen-mehr.js`).
- `js/nahe.js` (`NAHE`): Wesen aus den eigenen Entscheidungen (`S.wesen`, `S.momente`), Gedanken (`S.innen`), Rückblicke, eigene Worte (`wort.x` fragt nach Text, `{w_x}` zeigt ihn wieder).
- Start: Aussehen (`S.ich.look`), Eigenschaften, eigenes Geburtsjahr, Geschwister, echte Namen. Alles bleibt im Browser.

## Folgen, Kapitel und Abrechnung (ab v9)

- `js/folgen.js` (`FOLGEN`): sechs Kapitel mit Zielen, Stärken und Narben (`S.kap`, `S.staerken`, `S.narben`), der Stand auf der Leiter (`stand`), Absturz in drei Stufen (`S.fall`), langsames Wachstum der Werte.
- `js/szenen-weichen.js`: Weichen (`W`, Antworten als `Text¦wat auf dem Spiel steht`), Folgen Jahre später (`FO`, geplant mit `sp.id:n`), Szenen im Absturz (`FA_`).
- `js/saga.js` (`SAGA`): 2026 is Schluss, Abrechnung mit acht Kategorien. Grubengold, Herkünfte und Erbstücke liegen getrennt vom Spielstand unter `pottblut_meta`. Drei Modi am Start: 1890 bis 2026, 1940 bis 2026 (kleinere Hürden) und dat eigene Leben ab 1941.
- `js/kurz.js`: gekürzte Fassungen langer Szenentexte.

## Abwechslung und VfL

`js/szenen-anfang.js`: Töpfe für Geburt, 1, 2 und 3 bis 5 Jahre, Freundschaft, erster Schultag. `js/wechsel.js` merkt sich in `pottblut_meta` (`sehn`, `lauf`), was in den letzten Runden dran war, und lost pro Leben aus, welche früher festen Szenen überhaupt kommen (`LOS`). `js/szenen-vfl.js`: Wer als Kind VfL-Fan wird (`S.f.vfl`), bekommt den Faden durchs ganze Leben, einen Schal auf jedem Bild und vererbt es (`k.vfl`, `S.fam.vfl`).

`js/szenen-bunt.js`: weitere Fassungen für alles, was in jedem Leben vorkommt (Verlieben, Kinder, Arbeit, Abschiede, große Weichen). `js/bausteine.js`: setzt Szenen aus Wer × Was × Ausgang frisch zusammen und merkt sich verbrauchte Bausteine. Die Reihenfolge der Antworten wechselt.

## Der Kumpel

`js/kumpel.js`: Der beste Freund (`S.figs.freund.ku`) hat Charakter (`TYP`), eigene Lage 0 bis 4, ein Vertrauenskonto von -100 bis 100 und ein Gedächtnis (`taten`), aus dem er wörtlich zitiert. Davon hängen Rettung, verschlossene Tür, Verrat und Versöhnung ab. Sein Sohn wird der Freund deines Erben und erbt einen Teil des Kontos (`erbe`). Wirkungen: `ku+N`, `kul+1`, `kuf.x`, `kukind`.

## Aufträge

`js/auftraege.js`: ein Familienauftrag (`S.auftrag.fam`) und je Leben ein kleiner (`S.auftrag.leb`), freiwillig aus drei Angeboten. Geschaffte zählen in `pottblut_meta.auftrag` als Sammlung und bringen Grubengold. Achtung: `S.auf` ist etwas anderes (aufgeflogenes Geheimnis).

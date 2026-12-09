# TrinkFest – offene Aufgaben (Stand 09.12.2026)

Die Blöcke 9–21 bauen **nicht aufeinander auf** und können **alle gleichzeitig** laufen (jeder in einer eigenen Sitzung mit eigenem Worktree/Branch). Danach führt **Block 22** alles zusammen.
Die alten Blöcke 1–8 sind alle erledigt (stehen in der Git-Geschichte, Stand 19.11.2026).

## Alle auf einmal starten
In einem Claude-Code-Chat (Desktop-App) diese Nachricht schicken:

> Starte Block 9 bis 21 aus AUFGABEN.md jeweils als eigene Sitzung im eigenen Worktree, Modell laut Tabelle unten. Jede Sitzung hält sich an „Regeln für parallele Blöcke“.

Wenn alle fertig sind: „Mach Block 22 aus AUFGABEN.md“.
Hinweis: 13 Sitzungen gleichzeitig verbrauchen viel vom Nutzungslimit. Notfalls in 2–3 Wellen starten (Reihenfolge egal).

## Regeln für parallele Blöcke (gilt für jede Sitzung 9–21)
1. **Nur im eigenen Platzhalter arbeiten:** Am Ende von `index.html` hat jeder Block schon seinen leeren Platz (`<style id="vNNN">` + `<script id="vNNNjs">`, eingerahmt von `<!-- Platz fuer Block N -->` … `<!-- Ende Block N -->`). Neuen Code **nur dort hineinschreiben**, nicht mit `@END` anhängen. Versionen: Block 9 = v159, 10 = v160 … 21 = v171.
2. **Altcode möglichst nicht anfassen.** Lieber im eigenen Block überschreiben (Funktion neu zuweisen, CSS mit `#gm…`-Präfix). Wenn eine Ersetzung im Altcode nötig ist: klein und nur in Code des eigenen Spiels.
3. **CSS immer auf das eigene Spiel begrenzen** (z. B. `#gm15 …`, Panel-ID des Spiels), nie allgemeine Klassen umfärben.
4. **Gemeinsame Bausteine nicht ändern** (Online-Raum/Supabase, `TFH`, `TFSnd`, `tfVoice`, Spielerliste, Werbung) – außer der Block ist genau dafür zuständig (steht dann dabei).
5. **Nicht** in `docs/STAND.md` oder `README.md` schreiben. Stattdessen kurze Notiz (max. 600 Zeichen) in `docs/block-notizen/block-NN.md`.
6. In `AUFGABEN.md` nur die Häkchen des eigenen Blocks setzen.
7. Testen mit `npm run -s test-duel …` / Playwright (eigener Port, stört sich nicht). Kein `npx serve` auf festem Port.
8. Am Ende im eigenen Branch committen, **nicht** in `main` mergen, nicht pushen. Im Abschluss den Branch-Namen nennen.

**Faustregel Blockgröße:** höchstens ca. 6–8 kleine Punkte **oder** 1 große Sache.

---

## Block 9 – Duelle allgemein: Texte, Countdown, Werbung (8 Punkte)
- [x] **Nie Werbung, solange man etwas tun kann** (Menge bleibt gleich, siehe „Geklärt“ unten) – *dieser Block ist der einzige, der die Werbung anfasst*
- [x] Trink-Duell kommt als Minispiel deutlich öfter (gerade fast nie)
- [x] Countdown bei allen Minispielen **weiß statt gelb**, mit auffälliger Umrandung (**außer Zeitgefühl**, das macht Block 13)
- [x] „Spiel startet in“ weg, nur noch die Countdown-Zahl
- [x] Bei allen Echt-Spielen den Tag „in echt“ wie bei Armdrücken *(war schon bei allen drei, Timon: passt so)*
- [x] Minispiel-Auswahl: darf nicht scrollbar sein
- [x] Nach „Weiter“: oben „Gleiche zwei Spieler: Mindestens 1, damit jeder drankommt“ weg
- [x] Unten nur noch „Sind insgesamt X Minispiele“, sonst nichts

*Grenzen:* Erklärungs-Bildschirm, VS-Anzeige und Siegeranzeige gehören Block 10. Länge des Armdrück-Countdowns gehört Block 13.

## Block 10 – Duelle allgemein: Optik & Animationen (4 Punkte, Design)
- [x] VS-Animation neu (Variante A, siehe „Geklärt“ unten), „Runde 1/3“ in der VS-Anzeige weg
- [x] Spielerklärung: aktuelles Spiel wandert als Kachel nach unten und wird größer, die anderen zwei rücken zusammen und füllen die Breite; Kachel „wer gegen wen“ wandert über den Start-Button (keine doppelten Kacheln mehr)
- [x] Siegeranzeige: Umrandung um die Blöcke oben (nicht nur Hintergrundfarbe)
- [x] Dreh-Symbol zwischen den Minispielen, damit der Gegenüber die Erklärung lesen kann

*Grenzen:* Nur Aufbau/Animation des Erklärungs-Bildschirms, **nicht die Erklärungstexte** einzelner Spiele (die ändern Block 12/13/14).

## Block 11 – Air Hockey: Power-ups (1 große Sache)
- [x] 3 Power-ups pro Runde, je eins jeder Sorte, zufällig mit ungefähr gleichem Abstand im gestrichelten Mittelfeld
- [x] Puck sammelt es ein → gilt für den **nächsten Schuss** dessen, der es eingesammelt hat; Stern in dessen Teamfarbe auf dem Puck
- [x] Nr. 1: Puck kleiner · Nr. 2: Puck schneller · Nr. 3: Gegnertor 5 s größer

*Grenzen:* nur Air-Hockey-Code (`hockey` in `DLRUN`).

## Block 12 – Linien nachfahren, Schere Stein Papier, Perfekter Kreis (7 Punkte)
**Linien nachfahren**
- [x] 2 Sekunden mehr Zeit zum Zeichnen
- [x] Beschreibung: Sekunden zum Merken weglassen
- [x] „Ähnlichkeit“ → „Übereinstimmung“
- [x] Spielstand auffälliger (nicht größer)

**Schere Stein Papier**
- [x] Neues Icon, nichts überlappt
- [x] Schrift und „Sieg“ am Ende weg: nur Icon sehen und antippen, wer gewonnen hat

**Perfekter Kreis**
- [x] Erklärung nur „Zeichnet den rundesten Kreis“ („8s, in einem Strich“ weg)

## Block 13 – Zeitgefühl, Drei gewinnt, Armdrücken (7 Punkte)
**Zeitgefühl**
- [x] Countdown 3-2-1 im roten Stil wie die „Jetzt“-Anzeige, „Jetzt“ weg, danach direkt Spielansicht (eigener Countdown, unabhängig vom weißen aus Block 9)

**Drei gewinnt**
- [x] Erklärung: Überschrift „Drei gewinnt“ weg, Text beginnt mit „Drei in einer Reihe gewinnt“
- [x] Im Spiel nur noch die Namen oben/unten, alles andere weg; wer dran ist, Name etwas größer
- [x] Dreh-Knopf: nur das Spielfeld dreht sich, Namen bleiben

**Armdrücken**
- [x] Countdown ab 5 statt 3 (2 s länger nach „Bereit“) – nur die Länge, Farbe/Stil macht Block 9
- [x] Erklärung nur „Duelliert euch im Armdrücken“
- [x] (Tag „in echt“ bleibt, wie er ist)

## Block 14 – Flaggen, Hauptstädte, Wo liegt das (7 Punkte, Layout)
**Flaggen raten**
- [x] Buttons „Lösung anzeigen“ und „Keiner weiß es“ weg
- [x] Spielstand doppelt (jeder hat seinen); gegenüber vom Zurück-Button ein hochkant liegender „Keine Ahnung“-Button, Schrift-Unterkante zeigt zum Zurück-Button
- [x] Daneben ein Button „Gleichzeitig“; alle Buttons sauber mittig
- [x] Nach „Ich wusste es“: Ländername überlappt nicht mehr mit Richtig/Falsch; Spielstand rechts neben die Flagge, Flagge weiter hoch in die Mitte; alles exakt zentriert (Zurück-Button genau in der Mitte)

**Hauptstädte raten**
- [x] Aufbau im Spiel genau wie Flaggen raten

**Wo liegt das**
- [x] Beide im falschen Land → Entfernung in km entscheidet, wer weiter weg ist, verliert
- [x] Kein Land doppelt

## Block 15 – Old Nick + Ass ziehen (8 Punkte)
**Old Nick**
- [x] „Abgeben“ → „Weitergeben“, Button kleiner
- [x] Rauslaufen-Option: „Exen + Weitergeben“ statt „großer Schluck“
- [x] Innerhalb/Außerhalb-Buttons: schwarzer Hintergrund, goldene Umrandung (nur in Old Nick, nicht Busfahren)
- [x] Spielfeld nicht mehr scrollbar

**Ass ziehen**
- [x] Name des Spielers in einem richtigen Rechteck mit leicht runden Ecken
- [x] Dieser Name genau mittig zwischen Karte und Überschrift „Ass ziehen“
- [x] Gezogene Asse von links nach rechts nebeneinander ablegen
- [x] Karten-Umrandung leuchtet in der Farbe des Spielers, der dran ist (Neon/Shiny)

## Block 16 – Busfahren: Ablauf (4 Punkte)
- [x] Beim Merken der 2 Karten unten kleine Legende, welches Symbol wie heißt
- [x] Beim Spielstart direkt zur Pyramiden-Seite gleiten
- [x] Mehrere Busfahrer möglich → Glücksrad mit Namen entscheidet
- [x] Schlücke verteilen: Zahl zwischen Minus und Plus zentrieren

*Grenzen:* Die Bildschirme der 4 Busfahr-Stufen gehören Block 17 – dort nichts ändern.

## Block 17 – Busfahren: Stufen aufräumen (8 Punkte)
- [x] Text „Falsch = Schluck trinken – Rate die Farbe der Karte“ weg
- [x] Stufe 1: zwischen Karten und Buttons nur „Rot oder Schwarz?“; Buttons weiß mit roter bzw. schwarzer Schrift, ohne Symbole
- [x] Stufe 2: „Weiter zu Stufe 2“ weg, automatisch weiter; nur „Höher oder tiefer?“; Höher-Button grün, Tiefer-Button rot
- [x] Stufe 3: nur „Innerhalb oder außerhalb?“
- [x] Stufe 3: Buttons bleiben, Umrandung oben/unten kurz unterbrochen mit Pfeilen (außerhalb: auseinander, innerhalb: zueinander)
- [x] Stufe 4: nur „Symbol?“ zwischen Karten und Auswahl
- [x] Gilt auch für das Handy des Busfahrers (online)
- [x] Ansicht der anderen genauso aufräumen, Name des Busfahrers bleibt stehen

*Grenzen:* nur die Stufen-Bildschirme; Pyramide, Legende, Glücksrad, Schlücke verteilen gehören Block 16.

## Block 18 – Pferderennen (3 Punkte, davon 1 groß)
- [x] Hinderniskarten weiter auseinander, mit Farbwechsel-Rand wie bei Old Nick, einzeln erkennbar
- [x] Normale Karten auch bunt leuchtend
- [x] **Online-Modus** wie bei Busfahren (Raum erstellen/beitreten)

*Grenzen:* Busfahren-/Online-Code nur **benutzen oder abschauen**, nicht ändern. Fehlt etwas, eigene Kopie im eigenen Block.

## Block 19 – Party-Spiele + Boom (8 Punkte)
**Wer würde eher**
- [x] Erste Person muss nicht trinken (sie startet ja)
- [x] Ab dem 2. Zug keine Lücke oben, Frage usw. hochziehen

**Boom (Party und Duell – beides hier)**
- [x] Jede Frage komplett in ihrem Kästchen, nichts daneben
- [x] Duell-Boom: größere Spanne bei den möglichen Zeiten

**Circle**
- [x] Mittlere Karte oben liegt nicht hinter den anderen, sondern auch mit einer Seite oben
- [x] 7 Heaven: „Du darfst einmal die Arme hochreißen, bis du wieder dran bist. Wer als Letztes die Arme oben hat, trinkt.“
- [x] 9 Rhyme: „Finde einen Reim auf …“

**Schätzfragen**
- [x] Lösung größer anzeigen

*(Zungenbrecher: passt so)*

## Block 20 – Emoji raten (4 Punkte, online)
- [x] Spielbild: Rand sauber, die zwei Neon-Streifen weg
- [x] „Raum erstellen“ statt „Online-Raum erstellen“ – **bei Emoji raten und Sekunden schätzen** (falls gemeinsamer Text: hier ändern)
- [x] Beim Eintippen bleiben die Emojis oben sichtbar
- [x] Hinweise: wenn nicht erraten, alle 3 s ein Hinweis (erst allgemein, dann genauer), 3 Stück, danach noch 5 s; Hinweise unter den Emojis; im Chat nur die letzten Rateversuche, damit nichts scrollt

*Grenzen:* gemeinsamen Online-Raum-Code nicht umbauen.

## Block 21 – Sekunden schätzen (4 Punkte, online)
- [x] Warte-Lobby: schöner und sauberer über den Bildschirm verteilt
- [x] Satz unter „Auflösung“ weg
- [x] „Bereit“: nächste Runde erst, wenn alle bereit sind **und** der Admin startet
- [x] Button: „Start“ wenn grün, „Stopp“ wenn rot

*Grenzen:* Text „Raum erstellen“ macht Block 20, Werbung macht Block 9.

## Block 22 – Zusammenführen (erst wenn 9–21 fertig sind, Sonnet)
- [x] Branches der Blöcke 9–21 nacheinander in `main` mergen (Reihenfolge egal)
- [x] Konflikte in `docs/CODEMAP.md` nicht von Hand lösen: `node scripts/graphify-prep.js && node scripts/codemap.js` und neu erzeugte Datei nehmen
- [x] Konflikte in `AUFGABEN.md`: einfach alle Häkchen übernehmen
- [x] Notizen aus `docs/block-notizen/` als Einträge in `docs/STAND.md` und `README.md` übernehmen, Ordner danach löschen
- [x] Leere Platzhalter (Blöcke, die nichts brauchten) drin lassen oder entfernen
- [x] Gesamttest: `npm run -s overflow`, ein paar Duell-Minispiele per `test-duel`, Konsole fehlerfrei (DE/EN)
- [x] Committen, pushen, Worktrees aufräumen; Timon sagen: `npm run ios`

---

## Geklärt (Timon, 09.12.2026)
- **Werbung (Block 9):** Menge bleibt **genau wie jetzt**. Aber nie Werbung, solange man etwas tun kann oder muss (z. B. Sekunden schätzen: nach „Go“ kam Werbung – darf nicht). Werbung nur an ruhigen Stellen, an denen gerade niemand etwas tippen/spielen kann (z. B. beim Zurück ins Menü, auf Ergebnis-Bildschirmen, bevor die nächste Aktion startet). Fertig, wenn: in keinem Spiel nach Start/Go/Bereit eine Werbung kommt.
- **VS-Animation (Block 10):** erstmal Variante **A – Split-Screen** umsetzen: Bildschirm schräg geteilt in beide Teamfarben, Namen fliegen von oben und unten rein (jeder für seine Handyseite lesbar), „VS“ knallt mit Blitz und Vibration (`TFH`) in die Mitte, ca. 1,5 s, kein „Runde 1/3“. Kann später noch geändert werden.

## Welches Modell für welchen Block

| Block | Punkte | Modell | Warum |
|---|---|---|---|
| 9 Duelle Texte, Countdown, Werbung | 8 | Sonnet | Texte, Farben, Werbe-Regel |
| 10 Duelle Optik | 4 | **Opus** | neue Animationen (VS, Kachel-Wandern) |
| 11 Air Hockey Power-ups | 1 groß | **Opus** | neue Spiellogik |
| 12 Linien, SSP, Kreis | 7 | Sonnet | kleine Änderungen (SSP-Icon) |
| 13 Zeitgefühl, Drei gewinnt, Armdrücken | 7 | Sonnet | Drehen bei Drei gewinnt: bei Problemen Opus |
| 14 Flaggen/Hauptstädte/Wo liegt das | 7 | **Opus** | kniffliges Layout (gedrehte Buttons, exakt mittig) |
| 15 Old Nick + Ass ziehen | 8 | Sonnet | klare Änderungen |
| 16 Busfahren Ablauf | 4 | Sonnet | Glücksrad: bei Problemen Opus |
| 17 Busfahren Stufen | 8 | Sonnet | aufräumen, Texte, Farben |
| 18 Pferderennen | 3 | **Opus** | Online-Modus (Supabase) |
| 19 Party-Spiele + Boom | 8 | Sonnet | klare Änderungen |
| 20 Emoji raten | 4 | **Opus** | Online + neues Hinweis-System |
| 21 Sekunden schätzen | 4 | **Opus** | Online-Ablauf (Bereit + Admin) |
| 22 Zusammenführen | – | Sonnet | Mergen, Test |

Faustregel: neues Design oder Online/Mehrspieler → Opus; Texte, Größen, Regeln anpassen → Sonnet.

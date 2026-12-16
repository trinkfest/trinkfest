# TrinkFest – offene Aufgaben (Stand 16.12.2026)

Die Blöcke 28–40 bauen **nicht aufeinander auf** und können **alle gleichzeitig** laufen (jeder in einer eigenen Sitzung mit eigenem Worktree/Branch). Danach führt **Block 41** alles zusammen.
Die alten Blöcke 1–27 sind alle erledigt (stehen in der Git-Geschichte; Block 9–22 = Liste vom 09.12.2026, letzter Stand Block 27 / v176).

## Alle auf einmal starten
In einem Claude-Code-Chat (Desktop-App) im App-Ordner diese Nachricht schicken:

> Mach zuerst „Vorbereitung“ aus AUFGABEN.md. Starte danach Block 28 bis 40 jeweils als eigene Sitzung im eigenen Worktree, Modell laut Tabelle unten. Jede Sitzung hält sich an „Regeln für parallele Blöcke“.

Wenn alle fertig sind: „Mach Block 41 aus AUFGABEN.md“.
Hinweis: 13 Sitzungen gleichzeitig verbrauchen viel vom Nutzungslimit. Notfalls in 2–3 Wellen starten (Reihenfolge egal), z. B. zuerst alle Opus-Blöcke.

## Vorbereitung (einmal, vor dem Start, im Haupt-Ordner auf `main`)
- [x] `git pull`, damit alle Blöcke vom neuesten Stand ausgehen
- [x] Am Ende von `index.html` (vor `</body></html>`) für jeden Block 28–40 einen leeren Platz anlegen: `<!-- ===== Platz fuer Block N (vNNN): nur hier dran arbeiten ===== -->`, leeres `<style id="vNNN"></style>` + `<script id="vNNNjs"></script>`, `<!-- ===== Ende Block N ===== -->`. Versionen: Block 28 = v177, 29 = v178 … 40 = v189.
- [x] Ordner `docs/block-notizen/` anlegen, committen und pushen (nur `index.html`, `AUFGABEN.md`, `docs/`)

## Regeln für parallele Blöcke (gilt für jede Sitzung 28–40)
1. **Nur im eigenen Platzhalter arbeiten** (`<style id="vNNN">` + `<script id="vNNNjs">` des eigenen Blocks). Nicht mit `@END` anhängen.
2. **Altcode möglichst nicht anfassen.** Lieber im eigenen Block überschreiben (Funktion neu zuweisen, CSS mit `#gm…`-Präfix). Ersetzungen im Altcode klein und nur im Code des eigenen Spiels.
3. **CSS immer auf das eigene Spiel begrenzen** (Panel-ID, z. B. `#gm3 …`), nie allgemeine Klassen umfärben – außer der Block ist für etwas Allgemeines zuständig (steht dann dabei).
4. **Gemeinsame Bausteine nicht ändern** (Online-Raum/Supabase, Lobby, `TFH`, `TFSnd`, `tfVoice`, Spielerliste, Werbung, Kopfleiste im Spiel) – außer der Block ist genau dafür zuständig (steht dann dabei).
5. **Schrift nie über Kachelränder:** Im eigenen Spiel per JS messen, dass kein Text über den Rand seiner Kachel/seines Buttons ragt (390×844 und 375×667, DE/EN, lange Namen). Notfalls kleiner machen oder umbrechen.
6. **Nicht** in `docs/STAND.md` oder `README.md` schreiben. Stattdessen kurze Notiz (max. 600 Zeichen) in `docs/block-notizen/block-NN.md`.
7. In `AUFGABEN.md` nur die Häkchen des eigenen Blocks setzen.
8. Testen mit Playwright (`scripts/tf-pw.js`, eigener Port) bzw. `npm run -s test-duel …`. Kein `npx serve` auf festem Port. Keine JS-Fehler in der Konsole.
9. Am Ende im eigenen Branch committen, **nicht** in `main` mergen, nicht pushen. Im Abschluss den Branch-Namen nennen.
10. Unklares **am Anfang** in einer Frage an Timon klären, nicht später umbauen.

**Faustregel Blockgröße:** höchstens ca. 6–8 kleine Punkte **oder** 1 große Sache.

---

## Block 28 – Startseite: Logo, Schnee, Duell-Cover (3 Punkte, Design)
- [x] TrinkFest-Logo oben links aufwerten: Schatten, mehr LED-/Neon-Wirkung und Effekte (z. B. leichtes Glühen/Flackern), bleibt gut lesbar
- [x] Schnee im Hintergrund (leise, ruckelfrei, respektiert „Bewegung reduzieren“, liegt hinter allen Kacheln)
- [x] Duelle-Cover: Schwerter unten nicht abgeschnitten; die zwei offen liegenden Karten bekommen ein Herz (eine Karte) und ein Pik (andere Karte)

*Grenzen:* Untere Leiste und Favoriten-/Einstellungs-Kacheln oben rechts macht Block 29. Cover-Entwürfe liegen in `docs/cover-entwuerfe/`.

## Block 29 – Startseite: Leiste weg, Favoriten-Kachel mit Herz-Animation (1 große Sache, Design)
- [x] Leiste unten auf der Startseite komplett entfernen (falls die Favoriten bisher darüber erreichbar waren: geht ab jetzt über die neue Kachel)
- [x] Neue Kachel **links neben dem Einstellungs-Zahnrad**, genau gleich groß, mit Herz darin; öffnet die (verschobene) Favoritenseite
- [x] Zahl am Herz wie bisher = Anzahl der Favoriten
- [x] Kachel ist **unsichtbar, solange es keine Favoriten gibt**; verschwindet wieder, wenn der letzte Favorit entfernt wird
- [x] Erstes Favorisieren eines Spiels: rotes Herz ploppt am Spiel auf und fliegt in einer Animation nach oben in die Kachel, die dabei erst entsteht (`TFH` für einen kleinen Ruck beim Ankommen)

*Grenzen:* Logo oben links macht Block 28. Gilt in Party- und Normal-Modus.

## Block 30 – Kopfleiste im Spiel: Erklärungen + Dreh-Knopf (5 Punkte)
*Dieser Block ist zuständig für die Kopfleiste in allen Spielen (?- und Dreh-Knopf).*
- [x] Jedes Spiel hat oben rechts einen ?-Knopf mit Spielerklärung – prüfen, wo er noch fehlt
- [x] Neu und **ausführlicher** erklärt: Emoji raten, Sekunden schätzen, Zungenbrecher (Ablauf, Wer trinkt wann, Online/1 Handy)
- [x] Old Nick: ?-Kachel oben rechts **im laufenden Spiel entfernen**; auf der Startseite des Spiels (Menü am Anfang) bleibt sie
- [x] Im Spiel ist der Dreh-Knopf überall genau so groß wie der ?-Knopf
- [x] Circle: Dreh-Kachel oben links neben die ?-Kachel

*Grenzen:* Zurück-Knopf/Exit bei Sekunden schätzen macht Block 31. Dreh-Knopf **innerhalb** von Drei gewinnt macht Block 39.

## Block 31 – Online-Lobbys + Sekunden schätzen (4 Punkte, online)
*Dieser Block ist zuständig für die gemeinsame Online-Lobby.*
- [x] In allen Online-Lobbys immer die Profilbilder der Spieler zeigen (bei Sekunden schätzen fehlten sie) – alle Online-Spiele prüfen: Emoji raten, Sekunden schätzen, Schätzfragen, Busfahren, Kartenchaos, Pferderennen, Duell
- [x] Sekunden schätzen online: grüner Button heißt „Start“, roter Button „Stopp“
- [x] Nach dem Spiel: Überschrift „Auflösung“ darf nicht unter die iPhone-Kamera rutschen (Safe Area beachten)
- [x] Exit-Button entfernen, dafür Zurück-Knopf oben links

*Grenzen:* ?-Knopf macht Block 30. Neuer Online-Start beim Pferderennen macht Block 37 (nutzt diese Lobby).

## Block 32 – Kategorie-Menüs: Boom, Wer würde eher, Emoji raten (8 Punkte)
**Boom (Kategorien-Seite beim Öffnen)**
- [x] Umbenennen: Länder & Städte → Geographie · Film & TV → Film · Tiere & Natur → Natur · Party & Feiern → Party · Wissen & Dinge → Allgemeinwissen · Lustig & Peinlich → Lustig (DE und EN)
- [x] „Essen & Trinken“ und „Zuhause & Alltag“ löschen (Kategorien und ihre Wörter)
- [x] Umrandung der Kategorien in derselben Orange-Farbe wie die anderen Boom-Kacheln
- [x] Am Anfang ist keine Kategorie ausgewählt (Start erst möglich, wenn mindestens eine gewählt ist)

**Wer würde eher**
- [x] Ausgewählte Kategorien leuchten in der Sekundärfarbe (helles Violett)

**Emoji raten**
- [x] Ausgewählte Kategorien leuchten in der Sekundärfarbe
- [x] Am Anfang ist keine Kategorie ausgewählt
- [x] Rundenzahl wählbar: 3, 5 oder 10

*Grenzen:* ?-Erklärung von Emoji raten macht Block 30, Profilbilder Block 31. Gespeicherte alte Auswahl (localStorage) darf nicht mehr auf gelöschte Kategorien zeigen.

## Block 33 – Schätzfragen: Kategorien + Drink-Fragen (5 Punkte)
- [x] Ausgewählte Kategorien leuchten in der Sekundärfarbe (blau)
- [x] Erklärungstext im Menü entfernen (Spiel ist selbsterklärend)
- [x] Umbenennen: Länder & Orte → Geographie · Natur & Tiere → Natur
- [x] „Wissen & Technik“ und die Körper-Fragen zu **einer** Kategorie „Allgemeinwissen“ zusammenlegen
- [x] Neue 6. Kategorie „Drink-Fragen“: Schätzfragen über alkoholische Getränke und andere Trink-Themen, ungefähr so viele wie eine bestehende Kategorie, mit korrekten Zahlen (DE und EN)

*Grenzen:* nur Schätzfragen (`#gm13`, `sq…`/`h…`).

## Block 34 – Circle: chaotischer Kreis, Stapel, Kings Cup (1 große Sache)
- [x] Kartenkreis wird jedes Mal zufällig und chaotisch angeordnet (leicht gedreht, versetzt, wie hingeworfen)
- [x] Getippte Karte wird aus dem Kreis herausgezogen und auf einen Stapel gelegt (Animation)
- [x] Wer den Kreis „aufbricht“ (Lücke im Kreis, siehe „Geklärt“), muss den Kings Cup trinken – deutliche Anzeige

*Grenzen:* Dreh-Kachel oben links macht Block 30. Kartenregeln (`R`) nicht ändern.

## Block 35 – Old Nick + Ass ziehen (6 Punkte)
**Old Nick**
- [x] Kacheln um die Spieler dürfen bei vielen Spielern nicht abgeschnitten sein
- [x] Nach 3 getippten Karten hören die Karten auf zu leuchten
- [x] Button „Weitergeben“ heißt jetzt „Abgeben“; darunter neuer Button „Weiterspielen“ → Karten leuchten wieder; wiederholt sich, bis der Spieler abgibt
- [x] Ab-10-Schlücke-Ansicht: „Weiter“ → „Trinken + Weiterspielen“, der Button darunter → „Exen + Abgeben“

**Ass ziehen**
- [x] Aufgedeckte Karten und Stapel deutlich größer

*Grenzen:* ?-Kachel von Old Nick macht Block 30.

## Block 36 – Busfahren (6 Punkte, davon 1 online)
- [x] Verlauf unten weg (in der Pyramide und bei „Meine Karten“)
- [x] Kacheln „Pyramide“ und „Meine Karten“ oben weg, ebenso die eigene „Meine Karten“-Seite. Neue Anordnung auf einer Seite: Pyramide → darunter die eigenen Karten → darunter die Spieler
- [x] Deckt ein Spieler eine Karte auf und verteilt Schlücke, muss er das sofort tun. Der Host kann erst weiter, wenn die Schlücke verteilt sind **und** der Empfänger bestätigt hat, dass er getrunken hat (online synchron)
- [x] Glücksrad: auf jedem Feld steht immer ein Name (eine Seite war leer)
- [x] „Busfahrer ermitteln“: kurz eine Zusammenfassung zeigen, wer noch wie viele Karten offen hat, damit nachvollziehbar ist, wer Bus fahren muss
- [x] Beim Merken der Karten nur erklären: Zahl bzw. Bild (Ass, König, Dame, Bube) merken – das Zeichen (Pik, Herz …) muss man sich nicht merken

*Grenzen:* nur Busfahren (`#gm14`, `bp…`). Profilbilder in der Lobby macht Block 31.

## Block 37 – Pferderennen: Online-Start wie bei den anderen Spielen (1 große Sache, online)
- [x] Erstes Menü wie bei allen Online-Spielen: „Auf einem Handy“ / „Raum erstellen“ / „Raum beitreten“
- [x] Erst danach kommt als zweites Menü das Setzen

*Grenzen:* gemeinsame Lobby von Block 31 nur benutzen, nicht ändern.

## Block 38 – Duelle: Menü, Namen, Trink-Duell (6 Punkte)
- [x] Menü mit mehr als 2 Spielern: die zwei Duellanten stehen allein oben; „Setze auf den Sieger“ weiter unten direkt über den Spielern, die tippen
- [x] VS-Kachel: Namen immer nebeneinander; zu lange Namen werden kleiner, bis sie passen
- [x] Vor dem Start-Drücken im Spiel: Namen voll ausgeschrieben, keine Abkürzungen
- [x] Trink-Duell kommt etwas seltener dran (Block 9 hatte es erhöht – jetzt wieder etwas runter)
- [x] Trink-Duell-Menü: das Leuchten unter der Start-Kachel weich in den Hintergrund auslaufen lassen, nicht abrupt
- [x] Trink-Duell: bis der Countdown abgelaufen ist, wird keine Eingabe gezählt

*Grenzen:* Minispiele SSP, Linien, Drei gewinnt, Tic Tac Toe, Hauptstädte macht Block 39. Auslosung macht Block 40. Cover macht Block 28.

## Block 39 – Duelle: Minispiele (7 Punkte)
- [x] Schere Stein Papier: über der Gewinner-Auswahl steht „Wer hat gewonnen?“
- [x] Linien nachfahren: bei den schweren Formen 7–8 Sekunden Zeit zum Zeichnen
- [x] Drei gewinnt: Name des Spielers, der dran ist, deutlich größer
- [x] Drei gewinnt: zum Start ist der Tisch zum Startspieler gedreht (Beispiel: David beginnt → sein Name groß, Tisch zu seiner Seite)
- [x] Drei gewinnt: Dreh-Knopf größer
- [x] Tic Tac Toe: bei Unentschieden kurz groß „Unentschieden“ anzeigen, dann nächste Runde
- [x] Hauptstädte: Spielstand auf beiden Seiten gespiegelt und nicht mehr auf dem „Ich wusste es“-Button

*Grenzen:* nur die genannten `DLRUN`-Minispiele (`rps`, `trace`, `four`, `ttt`, `cap`). Testen mit `npm run -s test-duel`.

## Block 40 – Duelle: Auslosung – nur Entwürfe (Design, kein App-Code)
- [x] 3 Entwürfe, wie die Auslosung der Spielenden bei Duelle aussehen kann (gerade geht es direkt los, ohne Auslosung). Z. B. Glücksrad, Karten ziehen, Slot-Maschine mit Namen – im Stil der App (Neon, Spielerfarben, `TFH`/`TFSnd`)
- [x] Jeder Entwurf als eigene, klickbare HTML-Datei in `docs/auslosung-entwuerfe/` (Handy-Format 390×844, mit 2, 4 und 8 Spielern ausprobierbar) plus je ein Screenshot
- [x] Timon zeigen und fragen, welcher eingebaut werden soll – **nicht** in `index.html` einbauen

*Grenzen:* `index.html` nicht anfassen; der eigene Platzhalter v189 bleibt leer (wird beim Einbau später benutzt).

**Entschieden (Timon, 16.12.2026): Entwurf 3 – Slot-Maschine** (`docs/auslosung-entwuerfe/3-slot.html`). Einbau in v189 erst nach Block 41 (eigener Block, Opus).

## Block 41 – Zusammenführen (erst wenn 28–40 fertig sind, Sonnet)
- [x] Branches der Blöcke 28–40 nacheinander in `main` mergen (Reihenfolge egal)
- [x] Konflikte in `docs/CODEMAP.md` nicht von Hand lösen: `node scripts/graphify-prep.js && node scripts/codemap.js` und die neu erzeugte Datei nehmen
- [x] Konflikte in `AUFGABEN.md`: einfach alle Häkchen übernehmen
- [x] Prüfen, ob sich Blöcke gegenseitig stören: Kopfleiste (30) mit Sekunden schätzen (31) und Circle (34); Lobby (31) mit Pferderennen (37); Startseite 28 mit 29; Duell 38/39
- [x] **Gesamtprüfung „Schrift über Kachelrand“**: Skript, das in allen Spielen und auf der Startseite misst, ob ein Text über den Rand seiner Kachel/seines Buttons ragt (390×844 und 375×667, DE/EN, Party/Normal, lange Namen). Fundstellen in einem neuen Block v190 beheben
- [x] Notizen aus `docs/block-notizen/` als Einträge in `docs/STAND.md` und `README.md` übernehmen, Ordner danach löschen
- [x] Leere Platzhalter drin lassen oder entfernen
- [x] Gesamttest: `npm run -s overflow`, ein paar Duell-Minispiele per `test-duel`, jedes geänderte Spiel einmal starten, Konsole fehlerfrei (DE/EN)
- [x] Committen, pushen, Worktrees aufräumen; Timon sagen: `npm run ios`; Timon an die Auslosungs-Entwürfe aus Block 40 erinnern

---

## Geklärt (Timon, 16.12.2026)
- **Old Nick ?-Kachel (Timon, 16.12.):** im laufenden Spiel weg, im Startmenü des Spiels bleibt sie.
- **Circle „Kreis auf“:** Der Kreis ist „auf“, wenn eine Lücke entsteht, sodass er nicht mehr geschlossen ist. Wer diese Karte zieht, trinkt den Kings Cup (Timon bestätigt, 16.12.).
- **Sekundärfarben:** pro Spiel die bereits vorhandene Sekundärfarbe (Wer würde eher = helles Violett, Schätzfragen = Blau, Emoji raten = das Violett der Emoji-Kachel).

## Welches Modell für welchen Block

| Block | Punkte | Modell | Warum |
|---|---|---|---|
| 28 Startseite Logo, Schnee, Duell-Cover | 3 | **Opus** | Design, Bildarbeit am Cover |
| 29 Leiste weg + Favoriten-Kachel | 1 groß | **Opus** | neue Animation (Herz fliegt in Kachel) |
| 30 Kopfleiste, Erklärungen, Dreh-Knopf | 5 | Sonnet | Texte, Größen |
| 31 Online-Lobbys + Sekunden schätzen | 4 | **Opus** | Online/Supabase, alle Lobbys |
| 32 Kategorie-Menüs Boom/WWE/Emoji | 8 | Sonnet | Umbenennen, Farben, Auswahl |
| 33 Schätzfragen + Drink-Fragen | 5 | Sonnet | Inhalte, Kategorien zusammenlegen |
| 34 Circle chaotischer Kreis | 1 groß | **Opus** | neue Spiellogik + Animation |
| 35 Old Nick + Ass ziehen | 6 | Sonnet | Buttons, Größen |
| 36 Busfahren | 6 | **Opus** | Online-Bestätigung „getrunken“, Umbau der Ansicht |
| 37 Pferderennen Online-Start | 1 groß | **Opus** | Online-Ablauf |
| 38 Duelle Menü, Namen, Trink-Duell | 6 | Sonnet | Layout, Wahrscheinlichkeit |
| 39 Duelle Minispiele | 7 | Sonnet | Drehen bei Drei gewinnt: bei Problemen Opus |
| 40 Duelle Auslosung (Entwürfe) | 3 Entwürfe | **Opus** | reines Design |
| 41 Zusammenführen + Schrift-Prüfung | – | Sonnet | Mergen, Test |

Faustregel: neues Design oder Online/Mehrspieler → Opus; Texte, Größen, Regeln anpassen → Sonnet.

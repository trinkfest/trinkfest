# TrinkFest – offene Aufgaben (Stand 18.12.2026)

Die Blöcke 42–49 bauen **nicht aufeinander auf** und können **alle gleichzeitig** laufen (jeder in einer eigenen Sitzung mit eigenem Worktree/Branch). Danach führt **Block 50** alles zusammen.
Die alten Blöcke 1–41 sind alle erledigt (stehen in der Git-Geschichte; letzter Stand Block 41 / v190).

## Alle auf einmal starten
In einem Claude-Code-Chat (Desktop-App) im App-Ordner diese Nachricht schicken:

> Starte Block 42 bis 49 aus AUFGABEN.md jeweils als eigene Sitzung im eigenen Worktree, Modell laut Tabelle unten. Jede Sitzung hält sich an „Regeln für parallele Blöcke“.

Wenn alle fertig sind: „Mach Block 50 aus AUFGABEN.md“.
Hinweis: 8 Sitzungen gleichzeitig verbrauchen viel vom Nutzungslimit. Notfalls in 2 Wellen starten (Reihenfolge egal), z. B. zuerst die Opus-Blöcke.

## Vorbereitung (erledigt 18.12.)
- [x] Am Ende von `index.html` für jeden Block 42–49 ein leerer Platz: `<style id="vNNN">` + `<script id="vNNNjs">`. Versionen: Block 42 = v191, 43 = v192 … 49 = v198. Block 50 nimmt v199 für Fixes.
- [x] Ordner `docs/block-notizen/` angelegt

## Regeln für parallele Blöcke (gilt für jede Sitzung 42–49)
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

**Neue Spiele (Block 48, 49):** Panel per JS im eigenen Block anlegen (Zufall = `#gm18`, Pass the Phone = `#gm19`), Kachel auf der Startseite per JS in die Spieleliste einfügen, die Liste im Altcode nicht umschreiben. Cover im Stil der anderen Cover (die bestehenden Cover in `index.html` als Vorlage, Entwürfe nach `docs/cover-entwuerfe/`), DE- und EN-Text, ?-Erklärung oben rechts, Dreh-Knopf wie in den anderen Spielen.

---

## Block 42 – Zurück-Abfrage, Pferderennen-?, Emoji raten auf einem Handy (4 Punkte)
- [ ] Sekunden schätzen: Zurück-Knopf fragt nur dann „Wirklich zurück zum Menü?“, wenn eine Runde läuft. Vor dem Rundenstart geht er ohne Frage zurück
- [ ] Pferderennen: genauso (vor dem Start keine Abfrage)
- [ ] Pferderennen: auf der Menüseite (vor dem Rennen) fehlt das ?-Zeichen oben rechts mit Erklärung → ergänzen wie bei den anderen Spielen
- [ ] Emoji raten „an einem Handy“: nichts darf scrollen, alles passt auf einen Bildschirm (390×844 und 375×667); der „Zurück“-Knopf ist ganz und gut sichtbar

*Grenzen:* nur `#gm7`, `#gm2`, `#gm6`. Gemeinsame Kopfleiste nur im eigenen Spiel per `#gm…`-CSS anpassen.

## Block 43 – Schätzfragen auf einem Handy + Busfahren-Sperre (3 Punkte)
**Schätzfragen**
- [x] „Auf einem Handy spielen“: keine eigene Spielerseite mehr dazwischen. Es geht direkt auf die Seite mit Spielern **und** Kategorien. Dort oben die alte Spieleranzeige von der Vorseite statt der jetzigen
- [x] Auswahl „Anzahl Fragen“: der gewählte Wert leuchtet blau wie die gewählten Kategorien

**Busfahren (online)**
- [x] Nach „Nächste Karte aufdecken“ ist die Kachel 5 Sekunden ausgegraut und zählt in der Kachel 5 → 1 herunter; danach wieder antippbar (damit jeder Zeit hat zu drücken, wenn er die Karte hat)

*Grenzen:* nur `#gm13` (`sq…`/`h…`) und `#gm14` (`bp…`). Online-Raum/Supabase nicht ändern; die Sperre ist nur am Knopf.

## Block 44 – Circle: dichterer Kreis, Ende beim Bruch (2 Punkte, Spiellogik)
- [ ] Kreis geht nicht an so vielen Stellen auf: weniger Lücken, Karten insgesamt näher beieinander, damit die Runden tendenziell länger dauern
- [ ] Ist der Kreis gebrochen, hört das Spiel auf (Ende-Bildschirm, wer den Kreis gebrochen hat, Kings Cup trinken), statt weiterzugehen

*Grenzen:* nur `#gm` (Circle). Kartenregeln (`R`) nicht ändern. „Kreis auf“ = eine Lücke, sodass er nicht mehr geschlossen ist (siehe „Geklärt“).

## Block 45 – Old Nick + Ass ziehen (2 Punkte)
- [ ] Old Nick: Nach „Weiterspielen“ wird **nach jeder richtigen Karte** wieder gefragt „Abgeben“ oder „Weiterspielen“. Bisher springt es nach einer richtigen Karte zurück auf „Serie 1/3“ – das ist falsch
- [ ] Ass ziehen: Stapel wieder etwas kleiner, sodass die Karten nicht am Rand kleben und das Leuchten rundherum gut zu sehen ist (390×844 und 375×667)

*Grenzen:* nur `#gm3` (`b…`) und `#gm4` (`a…`).

## Block 46 – Duelle: neues Minispiel „Blinzel-Verbot“ + Wett-Anzeige (2 Punkte)
- [ ] Neues Reallife-Minispiel **„Blinzel-Verbot“** (EN z. B. „No Blinking“): die zwei schauen sich in die Augen, wer zuerst blinzelt, muss 3 Schlücke trinken (Normal-Modus: Strafpunkte wie bei den anderen). Unter dem Reallife-Knopf einfügen, mit Erklärung im Menü, Ergebnis per Tippen auf den Verlierer wie bei den anderen Reallife-Spielen
- [ ] „Setzt auf den Sieger“ steht **vor den Spielen direkt unter der VS-Kachel**. Der Schatten der „Tipps stehen“-Kacheln ist nicht abgeschnitten und läuft weich in den Hintergrund aus

*Grenzen:* nur `#gm15` Menü/Wetten + neues `DLRUN`-Spiel. Andere Minispiele macht Block 47. Auslosung (v189) nicht anfassen.

## Block 47 – Duelle: Minispiele (5 Punkte)
- [ ] Air Hockey: Puck bewegt sich geschmeidiger (flüssig, ohne Ruckeln/Springen, auch am iPhone mit 60/120 Hz)
- [ ] Münze ziehen: erzielte Punkte überschneiden sich nicht mit der Tippen-Kachel, auch bei zweistelligen Punkten (Spiel per `npm run -s find -- Münze` suchen)
- [ ] Linie nachfahren: in der Erklärung die kleine Schrift zur längeren Zeit bei schweren Formen weg (die längere Zeit selbst bleibt)
- [ ] Tic Tac Toe: Dreh-Knopf genau zentriert
- [ ] Hauptstädte raten: viel häufiger europäische Länder (z. B. ca. 70 % Europa), sonst zu schwer

*Grenzen:* nur die genannten `DLRUN`-Minispiele. Testen mit `npm run -s test-duel`.

## Block 48 – Neues Spiel „Zufall“ (1 große Sache, Design)
- [ ] Neues Spiel „Zufall“ mit drei Modi, oben umschaltbar:
  - **Glücksrad**: Rad mit den Spielernamen (oder eigenen Feldern), drehen, zeigt wer trinkt (Entwurf `docs/auslosung-entwuerfe/1-gluecksrad.html`)
  - **Slot-Maschine**: drei Walzen – Wer / Was / Wie viele Schlücke (Entwurf `docs/auslosung-entwuerfe/3-slot.html` als Vorlage nutzen)
  - **Pickr** (nicht „Chooser“): alle legen einen Finger aufs Display, nach ein paar Sekunden wird einer ausgewählt (Mehrfach-Touch, `TFH` beim Auswählen)
- [ ] Kachel + Cover auf der Startseite, Spielerliste wie bei den anderen Spielen, ?-Erklärung, DE/EN

*Grenzen:* eigenes Panel `#gm18`. Die Duell-Auslosung (v189) bleibt unberührt.

## Block 49 – Neues Spiel „Pass the Phone“ (1 große Sache, Inhalte + Cover)
- [ ] Aufbau wie „Wer würde eher“, aber nur Fragen in der Form „Gib das Handy an die Person, die …“. Die Person trinkt einen Schluck, tippt „Getrunken“ (wie in den anderen Spielen), dann kommt die nächste Frage
- [ ] Kategorien **Spicy, Lustig, Peinlich** (Auswahl wie bei Wer würde eher), Mitspieler wie in den anderen Spielen, je Kategorie mind. 60 Fragen, DE und EN
- [ ] Cooles Cover im Stil der anderen Cover + Kachel auf der Startseite, ?-Erklärung

*Grenzen:* eigenes Panel `#gm19`. „Wer würde eher“ (`#gm9`) nicht ändern, nur als Vorlage nutzen.

## Block 50 – Zusammenführen (erst wenn 42–49 fertig sind, Sonnet)
- [ ] Branches der Blöcke 42–49 nacheinander in `main` mergen (Reihenfolge egal)
- [ ] Konflikte in `docs/CODEMAP.md` nicht von Hand lösen: `node scripts/graphify-prep.js && node scripts/codemap.js` und die neu erzeugte Datei nehmen; in `AUFGABEN.md` alle Häkchen übernehmen
- [ ] Prüfen, ob sich Blöcke stören: Startseite (neue Kacheln 48 + 49 gleichzeitig), Duell 46/47
- [ ] `npm run -s textrand` und `npm run -s overflow`, Fundstellen in v199 beheben
- [ ] Notizen aus `docs/block-notizen/` als Einträge in `docs/STAND.md` und `README.md` übernehmen, Ordner danach löschen
- [ ] Gesamttest: jedes geänderte Spiel einmal starten, die zwei neuen Spiele durchspielen, Konsole fehlerfrei (DE/EN)
- [ ] Committen, pushen, Worktrees aufräumen; Timon sagen: `npm run ios`

---

## Geklärt
- **Circle „Kreis auf“ (16.12.):** Der Kreis ist „auf“, wenn eine Lücke entsteht, sodass er nicht mehr geschlossen ist. Ab 18.12.: dann ist das Spiel zu Ende.
- **Zufall (18.12.):** drei Modi wie in Block 48 beschrieben, oben umschaltbar.
- **Sekundärfarben:** pro Spiel die bereits vorhandene Sekundärfarbe (Wer würde eher = helles Violett, Schätzfragen = Blau, Emoji raten = das Violett der Emoji-Kachel).

## Welches Modell für welchen Block

| Block | Punkte | Modell | Warum |
|---|---|---|---|
| 42 Zurück-Abfrage, Pferd-?, Emoji 1 Handy | 4 | Sonnet | Abfrage, Größen |
| 43 Schätzfragen 1 Handy + Busfahren-Sperre | 3 | Sonnet | Ablauf, Farben, Countdown |
| 44 Circle dichter + Ende beim Bruch | 2 | **Opus** | Spiellogik Kreis |
| 45 Old Nick + Ass ziehen | 2 | Sonnet | Ablauf, Größe |
| 46 Duelle Blinzel-Verbot + Wett-Anzeige | 2 | Sonnet | neues Reallife-Spiel nach Vorlage, Layout |
| 47 Duelle Minispiele | 5 | Sonnet | Air Hockey: bei Problemen Opus |
| 48 Neues Spiel Zufall | 1 groß | **Opus** | drei neue Modi, Multi-Touch, Cover |
| 49 Neues Spiel Pass the Phone | 1 groß | **Opus** | Cover + viele Fragen |
| 50 Zusammenführen | – | Sonnet | Mergen, Test |

Faustregel: neues Design oder Online/Mehrspieler → Opus; Texte, Größen, Regeln anpassen → Sonnet.

# CODEMAP – Landkarte von index.html

_Automatisch erzeugt von `scripts/codemap.js` (nach jedem Commit). Nicht von Hand bearbeiten; Spiele/Bausteine in `GAMES`/`CORE` im Skript pflegen._  
_Zahlen = Zeile in `index.html`. Mehrere Zahlen = später in einem vNNN-Block überschrieben (die letzte gilt). Code lesen: `npm run -s find -- <name>`; Auswirkungen: `graphify affected "<name>" --graph analyse/graphify-out/graph.json`._

## Aufbau
- Zeilen 1–~1985: `<head>` mit CSS (alte Blöcke, ab ~1290 benannte `<style id="vNNN">`).
- Ab Zeile 1989: `<body>`, Startseite `#s0` > `#home`, danach die Spiel-Panels.
- Hauptskript (alle Spiele): Block `007-main` ab Zeile ?. Änderungen der letzten Wochen: Blöcke `vNNN` am Dateiende (siehe unten).

## Spiele
| Panel | Spiel | Präfix | Zeile Panel | Einstieg (Funktion Zeile) |
|---|---|---|---|---|
| `#gm` | Circle (Kingscup) | Kartenregeln R (Zeile 2356), flip, again | 1993 | `flip` 3511, 8874 · `again` 3517 |
| `#gm2` | Pferderennen | r… | 1998 | `rstart` 3531, 6691, 6750, 7937 · `rdraw` 3536, 6697, 7935 · `rpay` 3527 |
| `#gm3` | Old Nick | b… | 2003 | `bstart` 3557, 7581 · `bok` 3578, 6499 · `bend` 3581, 7585 |
| `#gm4` | Ass ziehen | a… | 2008 | `astart` 2385, 7596 · `adraw` 2386, 6501, 8959 · `aok` 2390 |
| `#gm5` | Zungenbrecher | z… | 2013 | `zstart` 2401, 6867 · `zgood` 2402 · `zbad` 2403 |
| `#gm6` | Emoji-Raten (online) | em…, e… | 2034 | `estart` 2417, 8743, 8750 · `eflip` 2416 · `emHostGo` 2438 · `emJoinGo` 2440 |
| `#gm7` | Sekundenschätzen | s…, sk… | 2048 | `sstart` 2534, 6027 |
| `#gm8` | Tick Tac Boom | bx… | 2051 | `bxstart` 2564 · `bxnext` 2565, 7995 · `bxexp` 2593 · `bxend` 2600 |
| `#gm9` | Wer würde eher? | wr… | 2062 | `wrstart` 2614 · `wrnext` 2615, 6835, 6850, 7987 |
| `#gm10` | Kartensaufen | ks… | 2066 | `ksstart` 2630 · `ksnext` 2631 |
| `#gm13` | Schätzfragen (online/1 Handy) | sq…, h… | 2126 | `sqHostGo` 3029 · `sqJoinGo` 3032 · `sqLcGo` 3003 · `hStart` 3075, 8806 · `hNext` 3088 |
| `#gm14` | Busfahren (online) | bp… | 2138 | `bpHostGo` 3164 · `bpJoinGo` 3167 · `bpStartO` 3213 · `bpBusDraw` 3351, 6575, 7715 |
| `#gm15` | Duell (17 Minispiele in DLRUN) | dl…, DL… | 2153 | `dlPlay` 4034, 6290 · `dlEnd` 4042 · `dlAfterGame` 4122 · `dlFsCount` 4050, 7460 · `dlResV` 1871, 6456, 9530 · `dlT` 4067 |
| `#gm16` | Würfelfieber | wf… | 2017 | `wfStart` 4881 · `wfRoll` 4906 |
| `#gm17` | Kartenchaos (online) | kc… | 2025 | `kcHostGo` 4949 · `kcJoinGo` 4951 · `kcStartO` 4990 · `kcNext` 4988 · `kcTake` 4986 |
| `#gm18` | Zufall (Glücksrad, Pickr) | zf…, pk… | – | `openZF` 9864 · `spin` 9912 · `pull` 8864 · `pkPick` 9962 |
| `#gm19` | Pass the Phone | pp… | – | `openPP` 10096 · `ppStart` 10080 · `ppDrank` 10083 · `ppBack` 10089 |
| `#gm11` | Einstellungen |  | 2071 | `view11` 2642 · `hapToggle` 5317 · `sndToggle` 5422 · `pfSave` 3858 |
| `#gm12` | Anmelden | au…, auth… | 2111 | `authEmail` 2670 · `authOAuth` 2666 · `auMode` 2664 |

**Duell-Minispiele (`DLRUN.<id>`, Zeile):** `react` 4155 · `tug` 4193 · `hockey` 4211, 7298, 9569 · `trace` 4324, 7423 · `simon` 4354 · `bomb` 4413, 6293 · `stop` 4432, 6306, 7461 · `circle` 4457, 6291 · `four` 4474, 6373, 7036, 7473 · `ttt` 4496, 9238 · `flag` 4679, 7541 · `cap` 4680, 7542, 9243 · `rps` 4688, 7431, 9227 · `arm` 4689, 6392, 7464 · `exen` 4693, 6434 · `where` 4783 · `blink` 9516

## Globale Bausteine
- **Startseite / Navigation:** `hub` 2322, 8541 · `hmDraw` 2183 · `hsGo` 2341, 9810, 10113 · `pick` 2358, 3078, 5503, 9435, 10065 · `openG` 3502 · `closeG` 3503, 8891 · `hSet` 2327 · `showHelp` 3384, 8895, 9458
- **Modus Party/Normal:** `setMode` 2186 · `tfSw` 5434 · `modeBanks` 3814 · `refreshText` 3844
- **Sprache DE/EN:** `I18N` 3593 · `dlT` 4067
- **Spieler (global):** `PLY` 4830 · `plBtn` 4838 · `plxH` 5222 · `plxOpen` 5235 · `plxBuild` 5225, 5722 · `plxClose` 5243, 9869
- **Ton / Vibration / Stimme:** `TFSnd` 5410 · `TFS` 5419 · `TFH` 5312 · `tfVoice` 5456 · `tfVoiceN` 5457, 5603 · `tfBeep` 5602
- **Hilfen:** `toast` 2354 · `skEsc` 2525 · `fit` 1598, 3585, 5153, 6743, 8876, 9185, 9263, 9845, 10068
- **Premium / Werbung:** `openPW` 3398 · `proDraw` 3396, 5851

## Änderungsblöcke (vNNN, neueste unten)
| Block | Zeile | Inhalt |
|---|---|---|
| `v97` | 1222 | – |
| `v98` | 1222 | – |
| `v101` | 1245 | Startseiten: Inhalt vertikal mittig, etwas tiefer; Beschreibung gross |
| `v102` | 1276 | – |
| `v103` | 1280 | – |
| `v106` | 1280 | – |
| `v109` | 1289 | – |
| `v110` | 1314 | – |
| `v111` | 1355 | Kacheln: Feedback beim Antippen sofort (100 ms), beim Loslassen kritisch gedämpfte Rückkehr |
| `v112` | 1397 | Seiten (Spiele, Einstellungen, Anmelden): iOS-Kurve, Ausfahren etwas schneller als Einfahren |
| `v113` | 1424 | Einstellungen / Rechtliches: Zeilen mit sofortigem Druck, weicher Rückkehr; Gruppen mit Tiefe; Typografie |
| `v114` | 1466 | Knöpfe in allen Spielen: Druck sofort (100 ms), weiche Rückkehr; Tiefe durch Lichtkante |
| `v115` | 1498 | Ansichtswechsel (Anleitung, Runden, Auslosung, Tipp, Karte, Gewinner, Endstand): sanftes Einblenden, nur Opacity |
| `v116` | 1512 | Raumcode: Ziffern tabellarisch, ruhiger Glanz; Beschriftung leicht gesperrt (kleine Schrift) |
| `v117` | 1524 | Start: bis die Startseite steht, laufen keine Animationen und Übergänge |
| `v117js` | 1538 | – |
| `v118` | 1544 | – |
| `v119` | 1551 | 1 Duell: keine Bewegung im Hintergrund (Deko-Schicht aus) |
| `v119js` | 1581 | – |
| `v120` | 1584 | lange Namen: Kopfzeilen und Namensfelder |
| `v120js` | 1594 | – |
| `v121` | 1650 | (4) lange Wörter umbrechen |
| `v121js` | 1665 | – |
| `v122` | 1707 | (1) Paywall |
| `v123` | 1724 | Vollbild-Ergebnis im Duell (ueber dem Spiel, undurchsichtig) |
| `v123js` | 1803 | – |
| `v124` | 1893 | – |
| `v125` | 1896 | ===== (1) Spielerliste auf der Startseite ===== |
| `v126` | 1952 | – |
| `v127` | 1956 | – |
| `v128` | 1963 | – |
| `v129` | 1967 | – |
| `v130` | 1971 | – |
| `v131` | 1977 | – |
| `v132` | 1982 | – |
| `v98js` | 5097 | ===== v98: Rechtliches, Meine Daten, Hinweis ab 18, Barrierefreiheit ===== |
| `v103js` | 5153 | – |
| `v109js` | 5154 | – |
| `v110js` | 5181 | – |
| `v111js` | 5191 | – |
| `v113js` | 5197 | – |
| `v125js` | 5202 | – |
| `v127js` | 5274 | – |
| `v128js` | 5359 | – |
| `v129js` | 5371 | – |
| `v131js` | 5428 | Regler Party/Normal: erst der Schieber, dann (nach der Bewegung) der eigentliche Moduswechsel |
| `v132js` | 5446 | Ansager-Stimme fuer den Duell-Countdown (Kokoro-82M, Apache 2.0) |
| `v133` | 5462 | Start-Animation beim Öffnen (Prototyp vom 19.11.): Bühne 390×844, per JS eingepasst |
| `v133js` | 5490 | Start-Animation: nur beim Kaltstart (einmal je Laden der Seite), ca. 3 s, Tippen überspringt |
| `v134js` | 5587 | Duell-Countdown: statt Ansager "Three, two, one, go" drei gleiche Piepser bei 3-2-1, bei LOS kein Ton (Timon 19.11.) |
| `v135` | 5606 | Circle: Königs-Zähler „👑 0/4“ über dem Kartenkreis statt oben rechts im Kopf (Platz im Kopf bleibt, damit nichts verrutscht) |
| `v135js` | 5612 | – |
| `v136` | 5621 | v136 (Block 1, 20.11.): Scroll-Balken weg, Dreh-Knopf mittig und unter dem Fragezeichen, Suche weg, Zurueck-Abfrage, Muenzwurf, Siegerpodest |
| `v136js` | 5697 | – |
| `v137` | 5810 | ===== v137 (Block 2, 20.11.): Gratis-Woche sichtbar machen ===== |
| `v137js` | 5816 | ===== v137 (Block 2, 20.11.): Werbefrei 2,99 EUR, erste Woche gratis, etwas mehr Werbung ===== |
| `v138` | 5875 | v138 (Block 3, 21.11.): Schaetzfragen, Sekundenschaetzen, Emoji-Raten |
| `v138js` | 5927 | ===== v138 (Block 3, 21.11.): Schaetzfragen (Rang statt Abstand, krass daneben, Tastatur), Sekundenschaetzen (neue Regeln + online), Emoji-Raten (auch Trinkspie |
| `v139` | 6181 | v139 (Block 4, 21.11.): Duelle Teil 1 – kurze Erklärungen mit Schlagwörtern, kein Scrollen, größere Zeichenfelder, Boom wie im normalen Boom, Zeitgefühl neu |
| `v139js` | 6247 | ===== v139 (Block 4, 21.11.): Duelle Teil 1 ===== |
| `v140` | 6347 | v140 (Block 5a, 21.11.): Duelle Teil 2 – Drei gewinnt (blau/rot, direkt tippen, Boden), Flaggen/Hauptstädte (feste Anordnung), Armdrücken (Bereit + Countdown) |
| `v140js` | 6369 | ===== v140 (Block 5a, 21.11.): Duelle Teil 2 ===== |
| `v141` | 6404 | v141 (Block 5b, 21.11.): Wo liegt das (Karte), Trink-Duell (Bereit-Screen, Rundenende, Wetten, Überspringen) |
| `v141js` | 6427 | ===== v141 (Block 5b, 21.11.): Duelle Teil 2, zweite Hälfte ===== |
| `v142` | 6459 | v142 (Block 6a, 21.11.): Old Nick + Ass ziehen |
| `v142js` | 6490 | ===== v142 (Block 6a, 21.11.): Old Nick + Ass ziehen ===== |
| `v143` | 6504 | v143 (Block 6b, 21.11.): Busfahren |
| `v143js` | 6533 | ===== v143 (Block 6b, 21.11.): Busfahren ===== |
| `v144` | 6602 | v144 (Block 7, 21.11.): Pferderennen im Rennbahn-Look |
| `v144js` | 6663 | ===== v144 (Block 7, 21.11.): Pferderennen – Rennbahn-Look, Pferde, Tafel oben, kein Cooldown ===== |
| `v145` | 6719 | v145 (Block 7 Nachtrag, 21.11.): Pferderennen ohne Scrollen |
| `v145js` | 6738 | ===== v145 (Block 7 Nachtrag, 21.11.): Pferderennen ohne Scrollen – kompaktes Setup, Rennen passt sich der Höhe an ===== |
| `v146` | 6757 | v146 (Block 7 Nachtrag 2, 21.11.): Karte mittig unter der Bahn, Namen immer einzeilig |
| `v146js` | 6765 | ===== v146: Namen im Pferderennen passen die Schrift an, statt umzubrechen ===== |
| `v147` | 6772 | v147 (21.11.): Duell-Wetten – Name des Tippenden sichtbar (statt nur Farbe) |
| `v147js` | 6777 | ===== v147 (21.11.): Duell-Wetten – lange Namen verkleinern statt abschneiden ===== |
| `v148` | 6781 | v148 (Block 8, 21.11.): Party-Spiele – Wer würde eher, Boom, Zungenbrecher |
| `v148js` | 6825 | ===== v148 (Block 8, 21.11.): Wer würde eher (Getrunken → Weiter, Animation), Boom (Name, alle Kategorien, ohne Scrollen), Zungenbrecher (Karte umdrehen, 2 s, m |
| `v157` | 6904 | – |
| `v150` | 6905 | v150 (22.11.): Startseiten-Karten mit Neon-Rahmen in der Hintergrundfarbe des Covers; alter goldener Bildrand weggeschnitten |
| `v150js` | 6913 | v150: Rahmenfarbe = Hintergrundfarbe des Covers (aus dem Bild gelesen, zwischengespeichert) |
| `v151` | 6919 | v151 (26.11.): nur noch Party-Modus (Schalter weg), violetter Hintergrund mit Gold als Komplementaerfarbe, untere Leiste als schmale Pille |
| `v151js` | 6938 | v151: Normal-Modus entfernt - App laeuft immer im Party-Modus |
| `v152` | 6941 | v152 (26.11.): untere Leiste duenner, Knoepfe mittig (alte feste Hoehe 36px und margin-top 10px aufgehoben), kein Durchschimmern der Cover ueber der Leiste |
| `v153` | 6948 | v153 (27.11.): Spieleliste unten per Maske ausblenden statt Overlay (iPhone zeigte duenne Linie mit Covern an der Kante); Leiste mittig zwischen Liste und Bilds |
| `v154` | 6953 | v154 (27.11.): Profil-Koepfe ganz im Kreis; Start-Animation Bier fuellt den Bildschirm |
| `v154js` | 6966 | v154 (27.11.): neue Start-Animation: Bier füllt den Bildschirm von unten nach oben, dann geht die App auf. Ersetzt v133js (dort per return abgeschaltet). Tippen |
| `v155` | 7014 | v155 (27.11.): Hintergrund der Bier-Animation als eigene Ebene, damit der Schriftzug beim Ausblenden sichtbar bleibt |
| `v156` | 7019 | v156 (27.11.): Profil-Koepfe exakt mittig, auch in Safari/WebKit (Bild absolut auf den Kreis gelegt statt im Knopf-Inhalt) |
| `v157` | 7023 | v157: Drei gewinnt - grosse Anzeige, wer dran ist |
| `v157js` | 7028 | ===== v157: Drei gewinnt (Tippen auf das Brett klappt, grosse Anzeige) + Wo liegt (nie dasselbe Land) ===== |
| `v158` | 7048 | v158 (09.12.): untere Leiste dicker, breiter und hoeher (weg vom iOS-Home-Balken); Boom-Kategorien passen in ihre Box |
| `v158js` | 7054 | v158: Englisch zeigt vorerst die deutschen Cover (neue englische folgen) |
| `v159` | 7059 | v159 CSS (Block 9, 10.12.): Duelle – Countdown weiss mit Umrandung in Spielerfarbe, ohne "Spiel startet in"; Minispiel-Auswahl ohne Scrollen |
| `v159js` | 7074 | v159js (Block 9, 10.12.): Werbung nur in ruhigen Momenten, Trink-Duell oefter, Countdown-Farben, Auswahl ohne Scrollen, Runden-Bildschirm aufgeraeumt |
| `v160` | 7172 | v160 (Block 10, 09.12.): Duelle Optik |
| `v160js` | 7234 | v160js (Block 10, 09.12.): Duelle Optik – VS als Split-Screen, Erklaerung mit wandernder Kachel, Siegerbloecke mit Rahmen, Dreh-Knopf |
| `v161` | 7292 | v161 CSS (Block 11) |
| `v161js` | 7294 | v161js (Block 11): Air Hockey mit Power-ups. Ersetzt DLRUN.hockey (Original Zeile ~4213), Spiellogik sonst gleich. 3 Power-ups pro Spiel (je eins: kleiner P |
| `v162` | 7403 | v162 CSS (Block 12, 09.12.): Linien nachfahren, Schere Stein Papier, Perfekter Kreis |
| `v162js` | 7416 | v162js (Block 12, 09.12.) |
| `v163` | 7436 | v163 CSS (Block 13): Zeitgefuehl roter Countdown, Drei gewinnt aufgeraeumt + Dreh-Knopf |
| `v163js` | 7450 | v163js (Block 13): Zeitgefuehl, Drei gewinnt, Armdruecken |
| `v164` | 7489 | v164 CSS (Block 14): Flaggen + Hauptstädte – jeder hat seinen Spielstand rechts neben der Flagge, Flagge nah an der Mitte, hochkant „Keine Ahnung“ + „Gleich |
| `v164js` | 7505 | v164js (Block 14) |
| `v165` | 7553 | v165 CSS (Block 15): Old Nick + Ass ziehen |
| `v165js` | 7575 | v165js (Block 15): Old Nick + Ass ziehen |
| `v166` | 7605 | v166 CSS (Block 16, 09.12.): Busfahren-Ablauf – Symbol-Legende, Pyramide gleitet rein, Gluecksrad bei Gleichstand, Schluecke-Zahl mittig |
| `v166js` | 7631 | v166js (Block 16, 09.12.): Busfahren-Ablauf |
| `v167` | 7687 | v167 CSS (Block 17): Busfahren-Stufen aufgeräumt |
| `v167js` | 7706 | v167js (Block 17): Busfahren-Stufen aufgeräumt Nur noch die Frage zwischen Karten und Buttons, neue Button-Farben, Stufe 3 mit Pfeilen, nach richtiger A |
| `v168` | 7744 | v168 (Block 18, 09.12.): Pferderennen – Hinderniskarten mit Abstand + Farbwechsel-Rand, Karten leuchten bunt, Online-Modus |
| `v168js` | 7783 | ===== v168 (Block 18, 09.12.): Pferderennen – Online-Modus (Raum erstellen/beitreten, jeder setzt am eigenen Handy, reihum aufdecken) ===== |
| `v169` | 7966 | v169 CSS (Block 19, 09.12.): Wer würde eher, Boom, Circle, Schätzfragen |
| `v169js` | 7976 | v169js (Block 19, 09.12.) |
| `v170` | 8042 | v170 CSS (Block 20): Emoji-Raten online – Hinweise unter den Emojis, kurzer Chat, Tastatur |
| `v170js` | 8060 | v170js (Block 20): Emoji-Raten online - Text „Raum erstellen“ (Emoji-Raten + Sekunden schätzen) - Hinweise: erst 10 s nachdenken, dann alle 3 s ein Hinw |
| `v171` | 8124 | v171 CSS (Block 21): Sekunden schaetzen – Lobby, Ergebnis |
| `v171js` | 8143 | v171js (Block 21): Sekunden schaetzen – grosser Knopf zeigt „Start“ (gruen) bzw. „Stopp“ (rot) |
| `v172` | 8150 | v172 (Block 23): Einstellungen – Profil-Karte mit Verlauf+Blasen, Premium in Gold mit Glanz, gelbe Schalter mit Plopp, Icons mit Glanz+Hüpfen, Glas-Look, farbig |
| `v172js` | 8209 | v172js (Block 23): Einstellungen – Fußzeile, Einblenden beim Öffnen, Hüpfen/Wackeln/Wellen beim Antippen, Plopp der Schalter |
| `v173` | 8226 | v173 (Block 24): Pferderennen in den Cover-Farben (Pink, Titel Neongrün) wie die anderen Spiele |
| `v173js` | 8232 | v173js (Block 24): keine Gratis-Woche mehr – Werbung ab dem ersten Start, werbefrei nur per Kauf (2,99 EUR). Siehe DAYS=0 in v137js. |
| `v174` | 8235 | v174 CSS (Block 25, 10.12.): Duelle – Dreh-Knopf neben dem Fragezeichen, VS-Kachel einzeilig über Start, „Muss nicht“-Oval ohne zweites Oval, Prozent bei Li |
| `v174js` | 8253 | v174js (Block 25, 10.12.): Duelle – kurze Erklärungen (nur ein Satz), Dreh-Knopf neben dem „?“, VS-Kachel einzeilig, Flaggen/Hauptstädte: Lösung verkleinert |
| `v175` | 8295 | v175 CSS (Block 26, 10.12.): Busfahren-Karten mit Regenbogen-Rand, Emoji-Raten mit LED-Lichterkette am Rand, Emoji-Cover ohne Zusatz-Zoom, Hinweise |
| `v175js` | 8322 | v175js (Block 26, 10.12.): - Busfahren: Glücksrad bekommt die Namen aller Busfahrer-Kandidaten vom Host mit (bd.nm), falls ein Handy einen Namen nicht kennt |
| `v176` | 8506 | v176 (Block 27, 10.12.): Emoji-Raten-Kachel mit dem normalen Neon-Rand wie alle Kacheln (v150), nur in Violett, ohne Animation |
| `v177` | 8511 | v177 (Block 28, 16.12.): Startseite – TrinkFest-Logo mit Neon-Glühen + leichtem Flackern, Schnee hinter den Kacheln, Duell-Cover (Schwerter ganz sichtbar; Herz |
| `v177js` | 8533 | v177js (Block 28, 16.12.): Schnee auf der Startseite – 36 Flocken in #sn177 als erstes Kind von .hub (liegt damit hinter Logo und Kacheln). Pausiert, solange ei |
| `v178` | 8551 | v178 (Block 29, 16.12.): Startseite ohne untere Leiste; Favoriten-Kachel (Herz + Zahl) links neben dem Zahnrad, nur sichtbar mit Favoriten |
| `v178js` | 8574 | v178js (Block 29, 16.12.): untere Leiste weg (CSS). Favoriten-Kachel #hFk vor dem Zahnrad: Zahl = Anzahl Favoriten, unsichtbar ohne Favoriten. Erster Favori |
| `v179` | 8629 | v179 (Block 30): Kopfleiste im Spiel – ?-Knopf und Dreh-Knopf |
| `v179js` | 8637 | v179 (Block 30): ausführlichere Spielregeln für Emoji-Raten, Sekunden schätzen, Zungenbrecher |
| `v180` | 8696 | v180 (Block 31, 16.12.): Sekunden schaetzen online – Start/Stopp auf dem Knopf; Aufloesung nicht unter der Kamera, Zurueck-Knopf statt Exit |
| `v180js` | 8706 | ===== v180 (Block 31, 16.12.): Online-Lobbys mit Profilbildern, Sekunden schaetzen ===== |
| `v181` | 8722 | v181 (Block 32): Kategorie-Menüs |
| `v181js` | 8730 | v181 (Block 32): englische Namen der umbenannten Boom-Kategorien |
| `v182` | 8756 | v182 (Block 33): Schätzfragen - Kategorien blau, ohne Erklärtexte |
| `v182js` | 8762 | v182js (Block 33): neue Kategorien + Drink-Fragen. Im Normal-Modus gibt es keine Drink-Fragen. |
| `v183` | 8811 | v183 (Block 34, 16.12.): Circle – chaotischer Kreis, gezogene Karte fliegt auf einen Stapel, Kreis aufbrechen = Kingscup |
| `v183js` | 8832 | – |
| `v184` | 8904 | v184 (Block 35): Old Nick + Ass ziehen |
| `v184js` | 8931 | v184js (Block 35): Old Nick + Ass ziehen |
| `v185` | 8968 | v185 CSS (Block 36, 16.12.): Busfahren – eine Seite (Pyramide, eigene Karten, Spieler), Warte-Hinweis, Übersicht vor dem Busfahrer, Legende beim Merken weg |
| `v185js` | 9003 | v185js (Block 36, 16.12.): Busfahren - Pyramide, eigene Karten und Spieler auf einer Seite (keine Reiter, kein Verlauf) - Schlücke sofort verteilen (Fen |
| `v186` | 9113 | v186 (Block 37): Pferderennen – erstes Menü wie bei den anderen Online-Spielen (Raum erstellen / Raum beitreten / Auf einem Handy spielen), danach Setzen |
| `v186js` | 9116 | ===== v186 (Block 37): Pferderennen – Online-Start zuerst: „Raum erstellen“ / „Raum beitreten“ / „Auf einem Handy spielen“, erst danach das Setzen ===== |
| `v187` | 9138 | v187 (Block 38): Duelle – Wett-Bildschirm, ausgeschriebene Namen, weiches Leuchten unter Start |
| `v187js` | 9175 | v187js (Block 38) |
| `v188` | 9205 | v188 CSS (Block 39): Duell-Minispiele |
| `v188js` | 9224 | v188js (Block 39) |
| `v189` | 9248 | – |
| `v189js` | 9249 | – |
| `v190` | 9252 | v190 (Block 41, 16.12.2026): Namen nicht mehr mit „…“ abschneiden, sondern umbrechen/verkleinern (v190js). Duell-Ergebnis „bekommt N Strafpunkte“ bricht um. |
| `v190js` | 9261 | v190js (Block 41): Text, der nicht in seine Kachel passt, wird verkleinert (bis 45 %, nicht unter 7 px). |
| `v191` | 9281 | v191 (Block 42): Pferderennen-? im Menü; Emoji-Raten „an einem Handy“ ohne Scrollen |
| `v191js` | 9322 | v191 (Block 42): Zurück-Abfrage nur während einer laufenden Runde (Sekunden schätzen, Pferderennen); Emoji-Raten ohne Scrollen |
| `v192` | 9355 | v192 (Block 43): Schätzfragen auf einem Handy (Spieler + Kategorien auf einer Seite, Anzahl blau), Busfahren 5-s-Sperre |
| `v192js` | 9363 | v192js (Block 43) - Schätzfragen „Auf einem Handy spielen“: ohne eigene Spielerseite (q-lc) direkt in die Lobby; oben der Spieler-Knopf - Busfahren: nac |
| `v193` | 9402 | v193 (Block 44, 18.12.): Circle – dichterer Kreis (weniger Stellen, an denen er aufgeht), Kreis gebrochen = Spielende |
| `v193js` | 9407 | v193js (Block 44): Circle – Karten quer und enger um den Becher (Radius 68 statt 85), dadurch berührt jede Karte mehrere Nachbarn und keine einzelne Karte ö |
| `v194` | 9463 | v194 (Block 45): Ass ziehen – Stapel etwas kleiner, Rand frei fürs Leuchten |
| `v194js` | 9471 | v194js (Block 45): Old Nick – nach „Weiterspielen“ wird nach jeder richtigen Karte wieder gefragt |
| `v195` | 9483 | v195 (Block 46): Duelle – Blinzel-Verbot, „Setzt auf den Sieger“ direkt unter der VS-Kachel, weiches Leuchten unter „Tipps stehen“ |
| `v195js` | 9498 | v195js (Block 46): Duell-Minispiel „Blinzel-Verbot“ (in echt), Verlierer trinkt 3 Schlücke |
| `v196` | 9554 | Block 47 (v196): Duell-Minispiele |
| `v196js` | 9565 | v196js (Block 47): Duell-Minispiele |
| `v197` | 9692 | v197 (Block 48, 18.12.2026): neues Spiel „Zufall“ (#gm18) – Glücksrad, Pickr (Slot-Maschine seit v199 entfernt). Alles auf #gm18 begrenzt. |
| `v197js` | 9789 | v197js (Block 48, 18.12.2026): neues Spiel „Zufall“ (#gm18) mit drei Modi, oben umschaltbar: Glücksrad (Spielernamen oder eigene Felder), Pickr (alle Finger |
| `v198` | 9979 | v198 (Block 49): Pass the Phone (#gm19) – Pink/Magenta, Aufbau wie Wer würde eher |
| `v198js` | 10002 | v198js (Block 49, 18.12.2026): neues Spiel „Pass the Phone“ – Panel #gm19, Spiel-Nr. 19 (G/GEN/CVB/HMS/HBO/HALLA/HR). Aufbau wie „Wer würde eher“ (#gm9, nur |
| `v199` | 10121 | v200 (20.12.2026): Zufall-Cover mit pinker Schrift, EN-Cover „RANDOM“ (Bilder in CV_DE/CV_EN, v197js). |
| `v201` | 10129 | v202 (20.12.2026): Zufall-Cover = Timons neues Bild, EN „RANDOM“ im selben Look (CV_DE/CV_EN, v197js). |
| `v201js` | 10143 | v201js: Hintergrund von „Zufall“ in Cover-Türkis (palSet liest GCOL beim Öffnen) |
| `v203` | 10147 | v203 (20.12.2026): Zufall ohne Umschalt-Leiste/Stift/Drehen-Knopf (Rad antippen), Umschalter Spieler/Eigene Felder mittig und gleich breit, Pickr-Symbol Handy |
| `v204` | 10155 | v204 (20.12.2026): Pickr-Hinweis mit Handy-Symbol statt ☝️ |
| `v205` | 10159 | v205 (20.12.2026): Stabilität – geschlossene Spiel-Seiten nach dem Wegfahren unsichtbar (werden nicht mehr gezeichnet), ihre Animationen ruhen; Startseite ruht, |
| `v205js` | 10167 | v205js: Absturz-Erkennung + zurück ins Spiel. iOS beendet bei Speichermangel die Web-Ansicht, Capacitor lädt sie neu. Herzschlag alle 5 s in localStorage (tf |

_(Code-Karte fehlt – `graphify update analyse`)_

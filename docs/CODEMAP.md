# CODEMAP – Landkarte von index.html

_Automatisch erzeugt von `scripts/codemap.js` (nach jedem Commit). Nicht von Hand bearbeiten; Spiele/Bausteine in `GAMES`/`CORE` im Skript pflegen._  
_Zahlen = Zeile in `index.html`. Mehrere Zahlen = später in einem vNNN-Block überschrieben (die letzte gilt). Code lesen: `npm run -s find -- <name>`; Auswirkungen: `graphify affected "<name>" --graph analyse/graphify-out/graph.json`._

## Aufbau
- Zeilen 1–~1985: `<head>` mit CSS (alte Blöcke, ab ~1290 benannte `<style id="vNNN">`).
- Ab Zeile 1796: `<body>`, Startseite `#s0` > `#home`, danach die Spiel-Panels.
- Hauptskript (alle Spiele): Block `007-main` ab Zeile 1954. Änderungen der letzten Wochen: Blöcke `vNNN` am Dateiende (siehe unten).

## Spiele
| Panel | Spiel | Präfix | Zeile Panel | Einstieg (Funktion Zeile) |
|---|---|---|---|---|
| `#gm` | Circle (Kingscup) | Kartenregeln R (Zeile 2144), flip, again | 1800 | `flip` 3211, 8026 · `again` 3217 |
| `#gm2` | Pferderennen | r… | 1805 | `rstart` 3230, 5995, 6052, 7090 · `rdraw` 6001, 7088 · `rpay` 3227 |
| `#gm3` | Old Nick | b… | 1810 | `bstart` 3251, 6734 · `bok` 5827 · `bend` 6738 |
| `#gm4` | Ass ziehen | a… | 1815 | `astart` 2171, 6749 · `adraw` 2172, 5829, 8110 · `aok` 2176 |
| `#gm5` | Zungenbrecher | z… | 1820 | `zstart` 2187, 6169 · `zgood` 2188 · `zbad` 2189 |
| `#gm6` | Emoji-Raten (online) | em…, e… | 1824 | `estart` 2203, 7895, 7902 · `eflip` 2202 · `emHostGo` 2223 · `emJoinGo` 2225 |
| `#gm7` | Sekundenschätzen | s…, sk… | 1838 | `sstart` 5355 |
| `#gm8` | Tick Tac Boom | bx… | 1841 | `bxstart` 2322 · `bxnext` 2323, 7148 · `bxexp` 2351 · `bxend` 2358 |
| `#gm9` | Wer würde eher? | wr… | 1852 | `wrstart` 2371 · `wrnext` 2372, 6137, 6152, 7140, 9438 |
| `#gm10` | Kartensaufen | ks… | 1856 | `ksstart` 2387 · `ksnext` 2388 |
| `#gm13` | Schätzfragen (online/1 Handy) | sq…, h… | 1916 | `sqHostGo` 2780 · `sqJoinGo` 2783 · `sqLcGo` 2754 · `hStart` 2826, 7958 · `hNext` 2837 |
| `#gm14` | Busfahren (online) | bp… | 1928 | `bpHostGo` 2913 · `bpJoinGo` 2916 · `bpStartO` 2962 · `bpBusDraw` 6868 |
| `#gm15` | Duell (17 Minispiele in DLRUN) | dl…, DL… | 1943 | `dlPlay` 3717, 5618 · `dlEnd` 3725 · `dlAfterGame` 3798 · `dlFsCount` 3733, 6613 · `dlResV` 1680, 5784, 8732 · `dlT` 3749 |
| `#gm18` | Zufall (Glücksrad, Pickr) | zf…, pk… | – | `openZF` 9058 · `spin` 9106 · `pull` 8016 · `pkPick` 9156 |
| `#gm19` | Pass the Phone | pp… | – | `openPP` 9290, 9992 · `ppStart` 9274 · `ppDrank` 9277 · `ppBack` 9283 |
| `#gm11` | Einstellungen |  | 1861 | `view11` 2399 · `hapToggle` 4648 · `sndToggle` 4753 · `pfSave` 3547 |
| `#gm12` | Anmelden | au…, auth… | 1901 | `authEmail` 2426 · `authOAuth` 2422 · `auMode` 2420 |

**Duell-Minispiele (`DLRUN.<id>`, Zeile):** `react` 3823 · `tug` 3861 · `trace` 3923, 6576 · `simon` 3953 · `bomb` 4012, 5621 · `circle` 4042, 5619 · `ttt` 4061, 8389 · `where` 4332 · `stop` 5634, 6614 · `four` 5701, 6338, 6626 · `arm` 5720, 6617 · `exen` 5762 · `rps` 6584, 8378 · `flag` 6694 · `cap` 6695, 8394 · `blink` 8718 · `hockey` 8771

## Globale Bausteine
- **Startseite / Navigation:** `hub` 2110, 7695, 10143 · `hmDraw` 1973 · `hsGo` 2129, 9004, 9307, 9691 · `pick` 2146, 2829, 4833, 8637, 9253, 9615 · `openG` 3202 · `closeG` 3203, 8043 · `hSet` 2115 · `showHelp` 3087, 8047, 8660
- **Modus Party/Normal:** `setMode` 1976 · `tfSw` 4765 · `modeBanks` 3503 · `refreshText` 3533
- **Sprache DE/EN:** `I18N` 3282 · `dlT` 3749
- **Spieler (global):** `PLY` 4379 · `plBtn` 4387 · `plxH` 4553 · `plxOpen` 4566 · `plxBuild` 4556, 5050 · `plxClose` 4574, 9063
- **Ton / Vibration / Stimme:** `TFSnd` 4741 · `TFS` 4750 · `TFH` 4643 · `tfVoice` 4787 · `tfVoiceN` 4933 · `tfBeep` 4932
- **Hilfen:** `toast` 2142 · `skEsc` 2298 · `fit` 1407, 3274, 4484, 6045, 8028, 8336, 8465, 9039, 9262, 9595, 9622, 9836, 9983, 10227
- **Premium / Werbung:** `openPW` 3101 · `proDraw` 3099, 5179

## Änderungsblöcke (vNNN, neueste unten)
| Block | Zeile | Inhalt |
|---|---|---|
| `v97` | 1044 | – |
| `v98` | 1044 | – |
| `v101` | 1067 | Startseiten: Inhalt vertikal mittig, etwas tiefer; Beschreibung gross |
| `v102` | 1098 | – |
| `v103` | 1102 | – |
| `v106` | 1102 | – |
| `v109` | 1111 | – |
| `v110` | 1134 | – |
| `v111` | 1173 | Kacheln: Feedback beim Antippen sofort (100 ms), beim Loslassen kritisch gedämpfte Rückkehr |
| `v112` | 1215 | Seiten (Spiele, Einstellungen, Anmelden): iOS-Kurve, Ausfahren etwas schneller als Einfahren |
| `v113` | 1242 | Einstellungen / Rechtliches: Zeilen mit sofortigem Druck, weicher Rückkehr; Gruppen mit Tiefe; Typografie |
| `v114` | 1284 | Knöpfe in allen Spielen: Druck sofort (100 ms), weiche Rückkehr; Tiefe durch Lichtkante |
| `v115` | 1316 | Ansichtswechsel (Anleitung, Runden, Auslosung, Tipp, Karte, Gewinner, Endstand): sanftes Einblenden, nur Opacity |
| `v116` | 1329 | Raumcode: Ziffern tabellarisch, ruhiger Glanz; Beschriftung leicht gesperrt (kleine Schrift) |
| `v117` | 1341 | Start: bis die Startseite steht, laufen keine Animationen und Übergänge |
| `v117js` | 1355 | – |
| `v118` | 1361 | – |
| `v119` | 1368 | 1 Duell: keine Bewegung im Hintergrund (Deko-Schicht aus) |
| `v119js` | 1393 | – |
| `v120` | 1395 | lange Namen: Kopfzeilen und Namensfelder |
| `v120js` | 1404 | – |
| `v121` | 1459 | (4) lange Wörter umbrechen |
| `v121js` | 1474 | – |
| `v122` | 1516 | (1) Paywall |
| `v123` | 1533 | Vollbild-Ergebnis im Duell (ueber dem Spiel, undurchsichtig) |
| `v123js` | 1612 | – |
| `v124` | 1702 | – |
| `v125` | 1705 | ===== (1) Spielerliste auf der Startseite ===== |
| `v126` | 1759 | – |
| `v127` | 1763 | – |
| `v128` | 1770 | – |
| `v129` | 1774 | – |
| `v130` | 1778 | – |
| `v131` | 1784 | – |
| `v132` | 1789 | – |
| `v98js` | 4428 | ===== v98: Rechtliches, Meine Daten, Hinweis ab 18, Barrierefreiheit ===== |
| `v103js` | 4484 | – |
| `v109js` | 4485 | – |
| `v110js` | 4512 | – |
| `v111js` | 4522 | – |
| `v113js` | 4528 | – |
| `v125js` | 4533 | – |
| `v127js` | 4605 | – |
| `v128js` | 4689 | – |
| `v129js` | 4701 | – |
| `v131js` | 4759 | Regler Party/Normal: erst der Schieber, dann (nach der Bewegung) der eigentliche Moduswechsel |
| `v132js` | 4777 | Ansager-Stimme fuer den Duell-Countdown (Kokoro-82M, Apache 2.0) |
| `v133` | 4792 | Start-Animation beim Öffnen (Prototyp vom 19.11.): Bühne 390×844, per JS eingepasst |
| `v133js` | 4820 | Start-Animation: nur beim Kaltstart (einmal je Laden der Seite), ca. 3 s, Tippen überspringt |
| `v134js` | 4917 | Duell-Countdown: statt Ansager "Three, two, one, go" drei gleiche Piepser bei 3-2-1, bei LOS kein Ton (Timon 19.11.) |
| `v135` | 4936 | Circle: Königs-Zähler „👑 0/4“ über dem Kartenkreis statt oben rechts im Kopf (Platz im Kopf bleibt, damit nichts verrutscht) |
| `v135js` | 4942 | – |
| `v136` | 4951 | v136 (Block 1, 20.11.): Scroll-Balken weg, Dreh-Knopf mittig und unter dem Fragezeichen, Suche weg, Zurueck-Abfrage, Muenzwurf, Siegerpodest |
| `v136js` | 5025 | – |
| `v137` | 5138 | ===== v137 (Block 2, 20.11.): Gratis-Woche sichtbar machen ===== |
| `v137js` | 5144 | ===== v137 (Block 2, 20.11.): Werbefrei 2,99 EUR, erste Woche gratis, etwas mehr Werbung ===== |
| `v138` | 5203 | v138 (Block 3, 21.11.): Schaetzfragen, Sekundenschaetzen, Emoji-Raten |
| `v138js` | 5255 | ===== v138 (Block 3, 21.11.): Schaetzfragen (Rang statt Abstand, krass daneben, Tastatur), Sekundenschaetzen (neue Regeln + online), Emoji-Raten (auch Trinkspie |
| `v139` | 5509 | v139 (Block 4, 21.11.): Duelle Teil 1 – kurze Erklärungen mit Schlagwörtern, kein Scrollen, größere Zeichenfelder, Boom wie im normalen Boom, Zeitgefühl neu |
| `v139js` | 5575 | ===== v139 (Block 4, 21.11.): Duelle Teil 1 ===== |
| `v140` | 5675 | v140 (Block 5a, 21.11.): Duelle Teil 2 – Drei gewinnt (blau/rot, direkt tippen, Boden), Flaggen/Hauptstädte (feste Anordnung), Armdrücken (Bereit + Countdown) |
| `v140js` | 5697 | ===== v140 (Block 5a, 21.11.): Duelle Teil 2 ===== |
| `v141` | 5732 | v141 (Block 5b, 21.11.): Wo liegt das (Karte), Trink-Duell (Bereit-Screen, Rundenende, Wetten, Überspringen) |
| `v141js` | 5755 | ===== v141 (Block 5b, 21.11.): Duelle Teil 2, zweite Hälfte ===== |
| `v142` | 5787 | v142 (Block 6a, 21.11.): Old Nick + Ass ziehen |
| `v142js` | 5818 | ===== v142 (Block 6a, 21.11.): Old Nick + Ass ziehen ===== |
| `v143` | 5832 | v143 (Block 6b, 21.11.): Busfahren |
| `v143js` | 5861 | ===== v143 (Block 6b, 21.11.): Busfahren ===== |
| `v144` | 5906 | v144 (Block 7, 21.11.): Pferderennen im Rennbahn-Look |
| `v144js` | 5967 | ===== v144 (Block 7, 21.11.): Pferderennen – Rennbahn-Look, Pferde, Tafel oben, kein Cooldown ===== |
| `v145` | 6023 | v145 (Block 7 Nachtrag, 21.11.): Pferderennen ohne Scrollen |
| `v145js` | 6041 | ===== v145 (Block 7 Nachtrag, 21.11.): Pferderennen ohne Scrollen – kompaktes Setup, Rennen passt sich der Höhe an ===== |
| `v146` | 6059 | v146 (Block 7 Nachtrag 2, 21.11.): Karte mittig unter der Bahn, Namen immer einzeilig |
| `v146js` | 6067 | ===== v146: Namen im Pferderennen passen die Schrift an, statt umzubrechen ===== |
| `v147` | 6074 | v147 (21.11.): Duell-Wetten – Name des Tippenden sichtbar (statt nur Farbe) |
| `v147js` | 6079 | ===== v147 (21.11.): Duell-Wetten – lange Namen verkleinern statt abschneiden ===== |
| `v148` | 6083 | v148 (Block 8, 21.11.): Party-Spiele – Wer würde eher, Boom, Zungenbrecher |
| `v148js` | 6127 | ===== v148 (Block 8, 21.11.): Wer würde eher (Getrunken → Weiter, Animation), Boom (Name, alle Kategorien, ohne Scrollen), Zungenbrecher (Karte umdrehen, 2 s, m |
| `v157` | 6206 | – |
| `v150` | 6207 | v150 (22.11.): Startseiten-Karten mit Neon-Rahmen in der Hintergrundfarbe des Covers; alter goldener Bildrand weggeschnitten |
| `v150js` | 6215 | v150: Rahmenfarbe = Hintergrundfarbe des Covers (aus dem Bild gelesen, zwischengespeichert) |
| `v151` | 6221 | v151 (26.11.): nur noch Party-Modus (Schalter weg), violetter Hintergrund mit Gold als Komplementaerfarbe, untere Leiste als schmale Pille |
| `v151js` | 6240 | v151: Normal-Modus entfernt - App laeuft immer im Party-Modus |
| `v152` | 6243 | v152 (26.11.): untere Leiste duenner, Knoepfe mittig (alte feste Hoehe 36px und margin-top 10px aufgehoben), kein Durchschimmern der Cover ueber der Leiste |
| `v153` | 6250 | v153 (27.11.): Spieleliste unten per Maske ausblenden statt Overlay (iPhone zeigte duenne Linie mit Covern an der Kante); Leiste mittig zwischen Liste und Bilds |
| `v154` | 6255 | v154 (27.11.): Profil-Koepfe ganz im Kreis; Start-Animation Bier fuellt den Bildschirm |
| `v154js` | 6268 | v154 (27.11.): neue Start-Animation: Bier füllt den Bildschirm von unten nach oben, dann geht die App auf. Ersetzt v133js (dort per return abgeschaltet). Tippen |
| `v155` | 6316 | v155 (27.11.): Hintergrund der Bier-Animation als eigene Ebene, damit der Schriftzug beim Ausblenden sichtbar bleibt |
| `v156` | 6321 | v156 (27.11.): Profil-Koepfe exakt mittig, auch in Safari/WebKit (Bild absolut auf den Kreis gelegt statt im Knopf-Inhalt) |
| `v157` | 6325 | v157: Drei gewinnt - grosse Anzeige, wer dran ist |
| `v157js` | 6330 | ===== v157: Drei gewinnt (Tippen auf das Brett klappt, grosse Anzeige) + Wo liegt (nie dasselbe Land) ===== |
| `v158` | 6350 | v158 (09.12.): untere Leiste dicker, breiter und hoeher (weg vom iOS-Home-Balken); Boom-Kategorien passen in ihre Box |
| `v158js` | 6356 | v158: Englisch zeigt vorerst die deutschen Cover (neue englische folgen) |
| `v159` | 6361 | v159 CSS (Block 9, 10.12.): Duelle – Countdown weiss mit Umrandung in Spielerfarbe, ohne "Spiel startet in"; Minispiel-Auswahl ohne Scrollen |
| `v159js` | 6376 | v159js (Block 9, 10.12.): Werbung nur in ruhigen Momenten, Trink-Duell oefter, Countdown-Farben, Auswahl ohne Scrollen, Runden-Bildschirm aufgeraeumt |
| `v160` | 6467 | v160 (Block 10, 09.12.): Duelle Optik |
| `v160js` | 6500 | v160js (Block 10, 09.12.): Duelle Optik – VS als Split-Screen, Erklaerung mit wandernder Kachel, Siegerbloecke mit Rahmen, Dreh-Knopf |
| `v161` | 6547 | v161 CSS (Block 11) |
| `v161js` | 6549 | v161js (Block 11): Air Hockey mit Power-ups. Ersetzt DLRUN.hockey (Original Zeile ~4213), Spiellogik sonst gleich. 3 Power-ups pro Spiel (je eins: kleiner Pu |
| `v162` | 6556 | v162 CSS (Block 12, 09.12.): Linien nachfahren, Schere Stein Papier, Perfekter Kreis |
| `v162js` | 6569 | v162js (Block 12, 09.12.) |
| `v163` | 6589 | v163 CSS (Block 13): Zeitgefuehl roter Countdown, Drei gewinnt aufgeraeumt + Dreh-Knopf |
| `v163js` | 6603 | v163js (Block 13): Zeitgefuehl, Drei gewinnt, Armdruecken |
| `v164` | 6642 | v164 CSS (Block 14): Flaggen + Hauptstädte – jeder hat seinen Spielstand rechts neben der Flagge, Flagge nah an der Mitte, hochkant „Keine Ahnung“ + „Gleichz |
| `v164js` | 6658 | v164js (Block 14) |
| `v165` | 6706 | v165 CSS (Block 15): Old Nick + Ass ziehen |
| `v165js` | 6728 | v165js (Block 15): Old Nick + Ass ziehen |
| `v166` | 6758 | v166 CSS (Block 16, 09.12.): Busfahren-Ablauf – Symbol-Legende, Pyramide gleitet rein, Gluecksrad bei Gleichstand, Schluecke-Zahl mittig |
| `v166js` | 6784 | v166js (Block 16, 09.12.): Busfahren-Ablauf |
| `v167` | 6840 | v167 CSS (Block 17): Busfahren-Stufen aufgeräumt |
| `v167js` | 6859 | v167js (Block 17): Busfahren-Stufen aufgeräumt Nur noch die Frage zwischen Karten und Buttons, neue Button-Farben, Stufe 3 mit Pfeilen, nach richtiger Ant |
| `v168` | 6897 | v168 (Block 18, 09.12.): Pferderennen – Hinderniskarten mit Abstand + Farbwechsel-Rand, Karten leuchten bunt, Online-Modus |
| `v168js` | 6936 | ===== v168 (Block 18, 09.12.): Pferderennen – Online-Modus (Raum erstellen/beitreten, jeder setzt am eigenen Handy, reihum aufdecken) ===== |
| `v169` | 7119 | v169 CSS (Block 19, 09.12.): Wer würde eher, Boom, Circle, Schätzfragen |
| `v169js` | 7129 | v169js (Block 19, 09.12.) |
| `v170` | 7195 | v170 CSS (Block 20): Emoji-Raten online – Hinweise unter den Emojis, kurzer Chat, Tastatur |
| `v170js` | 7213 | v170js (Block 20): Emoji-Raten online - Text „Raum erstellen“ (Emoji-Raten + Sekunden schätzen) - Hinweise: erst 10 s nachdenken, dann alle 3 s ein Hinwei |
| `v171` | 7277 | v171 CSS (Block 21): Sekunden schaetzen – Lobby, Ergebnis |
| `v171js` | 7296 | v171js (Block 21): Sekunden schaetzen – grosser Knopf zeigt „Start“ (gruen) bzw. „Stopp“ (rot) |
| `v172` | 7303 | v172 (Block 23): Einstellungen – Profil-Karte mit Verlauf+Blasen, Premium in Gold mit Glanz, gelbe Schalter mit Plopp, Icons mit Glanz+Hüpfen, Glas-Look, farbig |
| `v172js` | 7362 | v172js (Block 23): Einstellungen – Fußzeile, Einblenden beim Öffnen, Hüpfen/Wackeln/Wellen beim Antippen, Plopp der Schalter |
| `v173` | 7379 | v173 (Block 24): Pferderennen in den Cover-Farben (Pink, Titel Neongrün) wie die anderen Spiele |
| `v173js` | 7385 | v173js (Block 24): keine Gratis-Woche mehr – Werbung ab dem ersten Start, werbefrei nur per Kauf (2,99 EUR). Siehe DAYS=0 in v137js. |
| `v174` | 7388 | v174 CSS (Block 25, 10.12.): Duelle – Dreh-Knopf neben dem Fragezeichen, VS-Kachel einzeilig über Start, „Muss nicht“-Oval ohne zweites Oval, Prozent bei Lin |
| `v174js` | 7406 | v174js (Block 25, 10.12.): Duelle – kurze Erklärungen (nur ein Satz), Dreh-Knopf neben dem „?“, VS-Kachel einzeilig, Flaggen/Hauptstädte: Lösung verkleinert |
| `v175` | 7448 | v175 CSS (Block 26, 10.12.): Busfahren-Karten mit Regenbogen-Rand, Emoji-Raten mit LED-Lichterkette am Rand, Emoji-Cover ohne Zusatz-Zoom, Hinweise |
| `v175js` | 7475 | v175js (Block 26, 10.12.): - Busfahren: Glücksrad bekommt die Namen aller Busfahrer-Kandidaten vom Host mit (bd.nm), falls ein Handy einen Namen nicht kennt |
| `v176` | 7660 | v176 (Block 27, 10.12.): Emoji-Raten-Kachel mit dem normalen Neon-Rand wie alle Kacheln (v150), nur in Violett, ohne Animation |
| `v177` | 7665 | v177 (Block 28, 16.12.): Startseite – TrinkFest-Logo mit Neon-Glühen + leichtem Flackern, Schnee hinter den Kacheln, Duell-Cover (Schwerter ganz sichtbar; Herz |
| `v177js` | 7687 | v177js (Block 28, 16.12.): Schnee auf der Startseite – 36 Flocken in #sn177 als erstes Kind von .hub (liegt damit hinter Logo und Kacheln). Pausiert, solange ei |
| `v178` | 7705 | v178 (Block 29, 16.12.): Startseite ohne untere Leiste; Favoriten-Kachel (Herz + Zahl) links neben dem Zahnrad, nur sichtbar mit Favoriten |
| `v178js` | 7728 | v178js (Block 29, 16.12.): untere Leiste weg (CSS). Favoriten-Kachel #hFk vor dem Zahnrad: Zahl = Anzahl Favoriten, unsichtbar ohne Favoriten. Erster Favorit |
| `v179` | 7783 | v179 (Block 30): Kopfleiste im Spiel – ?-Knopf und Dreh-Knopf |
| `v179js` | 7791 | v179 (Block 30): ausführlichere Spielregeln für Emoji-Raten, Sekunden schätzen, Zungenbrecher |
| `v180` | 7850 | v180 (Block 31, 16.12.): Sekunden schaetzen online – Start/Stopp auf dem Knopf; Aufloesung nicht unter der Kamera, Zurueck-Knopf statt Exit |
| `v180js` | 7860 | ===== v180 (Block 31, 16.12.): Online-Lobbys mit Profilbildern, Sekunden schaetzen ===== |
| `v181` | 7874 | v181 (Block 32): Kategorie-Menüs |
| `v181js` | 7882 | v181 (Block 32): englische Namen der umbenannten Boom-Kategorien |
| `v182` | 7908 | v182 (Block 33): Schätzfragen - Kategorien blau, ohne Erklärtexte |
| `v182js` | 7914 | v182js (Block 33): neue Kategorien + Drink-Fragen. Im Normal-Modus gibt es keine Drink-Fragen. |
| `v183` | 7963 | v183 (Block 34, 16.12.): Circle – chaotischer Kreis, gezogene Karte fliegt auf einen Stapel, Kreis aufbrechen = Kingscup |
| `v183js` | 7984 | – |
| `v184` | 8056 | v184 (Block 35): Old Nick + Ass ziehen |
| `v184js` | 8083 | v184js (Block 35): Old Nick + Ass ziehen |
| `v185` | 8119 | v185 CSS (Block 36, 16.12.): Busfahren – eine Seite (Pyramide, eigene Karten, Spieler), Warte-Hinweis, Übersicht vor dem Busfahrer, Legende beim Merken weg |
| `v185js` | 8154 | v185js (Block 36, 16.12.): Busfahren - Pyramide, eigene Karten und Spieler auf einer Seite (keine Reiter, kein Verlauf) - Schlücke sofort verteilen (Fenst |
| `v186` | 8264 | v186 (Block 37): Pferderennen – erstes Menü wie bei den anderen Online-Spielen (Raum erstellen / Raum beitreten / Auf einem Handy spielen), danach Setzen |
| `v186js` | 8267 | ===== v186 (Block 37): Pferderennen – Online-Start zuerst: „Raum erstellen“ / „Raum beitreten“ / „Auf einem Handy spielen“, erst danach das Setzen ===== |
| `v187` | 8289 | v187 (Block 38): Duelle – Wett-Bildschirm, ausgeschriebene Namen, weiches Leuchten unter Start |
| `v187js` | 8326 | v187js (Block 38) |
| `v188` | 8356 | v188 CSS (Block 39): Duell-Minispiele |
| `v188js` | 8375 | v188js (Block 39) |
| `v216` | 8399 | v216 (Block 40, 21.12.2026): Duell-Auslosung als Slotmaschine („Duell-Automat“). Maße im Automaten = Entwurf 3-slot.html (368×494), per JS skaliert. |
| `v190` | 8454 | v190 (Block 41, 16.12.2026): Namen nicht mehr mit „…“ abschneiden, sondern umbrechen/verkleinern (v190js). Duell-Ergebnis „bekommt N Strafpunkte“ bricht um. |
| `v190js` | 8463 | v190js (Block 41): Text, der nicht in seine Kachel passt, wird verkleinert (bis 45 %, nicht unter 7 px). |
| `v191` | 8483 | v191 (Block 42): Pferderennen-? im Menü; Emoji-Raten „an einem Handy“ ohne Scrollen |
| `v191js` | 8524 | v191 (Block 42): Zurück-Abfrage nur während einer laufenden Runde (Sekunden schätzen, Pferderennen); Emoji-Raten ohne Scrollen |
| `v192` | 8557 | v192 (Block 43): Schätzfragen auf einem Handy (Spieler + Kategorien auf einer Seite, Anzahl blau), Busfahren 5-s-Sperre |
| `v192js` | 8565 | v192js (Block 43) - Schätzfragen „Auf einem Handy spielen“: ohne eigene Spielerseite (q-lc) direkt in die Lobby; oben der Spieler-Knopf - Busfahren: nach |
| `v193` | 8604 | v193 (Block 44, 18.12.): Circle – dichterer Kreis (weniger Stellen, an denen er aufgeht), Kreis gebrochen = Spielende |
| `v193js` | 8609 | v193js (Block 44): Circle – Karten quer und enger um den Becher (Radius 68 statt 85), dadurch berührt jede Karte mehrere Nachbarn und keine einzelne Karte öf |
| `v194` | 8665 | v194 (Block 45): Ass ziehen – Stapel etwas kleiner, Rand frei fürs Leuchten |
| `v194js` | 8673 | v194js (Block 45): Old Nick – nach „Weiterspielen“ wird nach jeder richtigen Karte wieder gefragt |
| `v195` | 8685 | v195 (Block 46): Duelle – Blinzel-Verbot, „Setzt auf den Sieger“ direkt unter der VS-Kachel, weiches Leuchten unter „Tipps stehen“ |
| `v195js` | 8700 | v195js (Block 46): Duell-Minispiel „Blinzel-Verbot“ (in echt), Verlierer trinkt 3 Schlücke |
| `v196` | 8756 | Block 47 (v196): Duell-Minispiele |
| `v196js` | 8767 | v196js (Block 47): Duell-Minispiele |
| `v197` | 8894 | v197 (Block 48, 18.12.2026): neues Spiel „Zufall“ (#gm18) – Glücksrad, Pickr (Slot-Maschine seit v199 entfernt). Alles auf #gm18 begrenzt. |
| `v197js` | 8983 | v197js (Block 48, 18.12.2026): neues Spiel „Zufall“ (#gm18) mit drei Modi, oben umschaltbar: Glücksrad (Spielernamen oder eigene Felder), Pickr (alle Finger |
| `v198` | 9172 | v198 (Block 49): Pass the Phone (#gm19) – Pink/Magenta, Aufbau wie Wer würde eher |
| `v198js` | 9195 | v198js (Block 49, 18.12.2026): neues Spiel „Pass the Phone“ – Panel #gm19, Spiel-Nr. 19 (G/GEN/CVB/HMS/HBO/HALLA/HR). Aufbau wie „Wer würde eher“ (#gm9, nur |
| `v199` | 9315 | v200 (20.12.2026): Zufall-Cover mit pinker Schrift, EN-Cover „RANDOM“ (Bilder in CV_DE/CV_EN, v197js). |
| `v201` | 9322 | v202 (20.12.2026): Zufall-Cover = Timons neues Bild, EN „RANDOM“ im selben Look (CV_DE/CV_EN, v197js). |
| `v201js` | 9333 | v201js: Hintergrund von „Zufall“ in Cover-Türkis (palSet liest GCOL beim Öffnen) |
| `v203` | 9337 | v203 (20.12.2026): Zufall ohne Umschalt-Leiste/Stift/Drehen-Knopf (Rad antippen), Umschalter Spieler/Eigene Felder mittig und gleich breit, Pickr-Symbol Handy |
| `v204` | 9345 | v204 (20.12.2026): Pickr-Hinweis mit Handy-Symbol statt ☝️ |
| `v205` | 9349 | v205 (20.12.2026): Stabilität – geschlossene Spiel-Seiten nach dem Wegfahren unsichtbar (werden nicht mehr gezeichnet), ihre Animationen ruhen; Startseite ruht, |
| `v205js` | 9357 | v205js: Absturz-Erkennung + zurück ins Spiel. iOS beendet bei Speichermangel die Web-Ansicht, Capacitor lädt sie neu. Herzschlag alle 5 s in localStorage (tf |
| `v208` | 9405 | v208 (21.12.2026): Wer würde eher – Fragetext bleibt auf der Karte (Fallback für ältere iPhones ohne overflow-wrap:anywhere) |
| `v208js` | 9409 | v208js (21.12.2026): Wer würde eher – englische Übersetzungen der Fragen, keine Wiederholung über Neustarts, Schrift schrumpft, bis jedes Wort ganz auf der K |
| `v210` | 9444 | v210 (21.12.2026): Wahrheit oder Pflicht (#gm20) – Neon-Nacht: Wahrheit blau/violett, Pflicht pink/orange |
| `v210js` | 9532 | v210js (21.12.2026): „Wahrheit oder Pflicht“ – Panel #gm20, Spiel-Nr. 20 (ersetzt v207js). Wahrheit/Pflicht wählen → MACH ES (1 Schluck verteilen) oder DOPPE |
| `v212` | 9698 | v212 (21.12.2026): Wahrheit oder Pflicht – ohne „Wähle eine Karte“, Kette der Verdoppler unter der Schluck-Leiste |
| `v214` | 9717 | v214 (21.12.2026): Zufall im Spiel – kein Titel/„?“, Umschalter Spieler/Eigene Felder oben mittig, Dreh-Knopf rechts, Deko nicht hinter der Kopfzeile |
| `v214js` | 9730 | v214js (21.12.2026): Zufall – Umschalter Spieler/Eigene Felder aus der Spielfläche in die Kopfzeile (mittig) holen. Wird am Ende von wheelBuild/pkBuild (v197 |
| `v215` | 9737 | v215 (21.12.2026): Wahrheit oder Pflicht – Titel einzeilig auf Höhe des Zurück-Knopfs, „?“ nie dahinter |
| `v217` | 9743 | v217 (21.12.2026): Duell-Rundenergebnis – Stufe 4 der Verdichtung (dlfit4, nur wenn Stufe 1–3 nicht reichen) |
| `v217js` | 9749 | v217js (21.12.2026): dlFitV um Stufe 4 für das Rundenergebnis erweitern. Bleibt es dann noch zu lang, Stufe 4 wieder weg (Text bricht dann wie bisher um). |
| `v218` | 9757 | v218 (21.12.2026): Duell-Auslosung als Boxring („Ringsprecher“). Bühne 390×560 (Entwurf docs/vs-entwuerfe Nr. 4), per JS skaliert. |
| `v218js` | 9801 | v218js (21.12.2026): Duell-Auslosung als Boxring („Ringsprecher“, ohne Ansage am Anfang). Ersetzt dlDuel aus v216 (Slotmaschine) und den Split-Screen aus v16 |
| `v219` | 9910 | v219 (21.12.2026): Duell-Countdown – Umrandung in Spielerfarbe aus Schatten statt -webkit-text-stroke (Safari/iPhone zeigte den Rand aus v159 nicht) |
| `v220` | 9916 | v220 (21.12.2026): VS-Animation – Lichtschein hinter den Namen als weicher Schatten statt filter:blur (Safari/iPhone zeichnete den Weichzeichner nur im Rechteck |
| `v221` | 9922 | v221 (21.12.2026): Zufall – Kopfzeile/Spielfläche richten sich nach dem Zurück-Knopf (--zt/--zb aus zfTop, wandert mit der Notch): Umschalter auf seiner Höhe, R |
| `v221js` | 9930 | v221js: Lage des Zurück-Knopfs messen (aufgerufen in layout/pkBuild, v197js) |
| `v222` | 9934 | v222 (21.12.2026): Pass the Phone + Wer würde eher im Wahrheit-oder-Pflicht-Stil, Farben vom Cover |
| `v222js` | 9971 | v222js (21.12.2026): gemeinsamer Titel für #gm9 (Wer würde eher?) und #gm19 (Pass the Phone): einzeilig, max. 22 px, symmetrisch ab 16 px, sonst zwischen Zur |
| `v223` | 9997 | v223 (21.12.2026): Zufall – Glücksrad in der Bildschirmmitte (--gh = Höhe von #gm18 aus zfTop, 8px = Abstand der Spielfläche unter --zb), Spieler-Kachel bündig |
| `v224` | 10004 | v224 (21.12.2026): Wahrheit oder Pflicht – Fragetext nie mitten im Wort umbrechen (Schrift wird stattdessen kleiner, fit() in v210js) |
| `v225` | 10008 | v225 (21.12.2026): Stromverbrauch – Leuchten nur noch per Überblendung/Farbdrehung auf ::before (macht der Grafikchip fast gratis) statt box-shadow in jedem Bil |
| `v225js` | 10048 | v225js (21.12.2026): Strom sparen. Ton: der Ton-Motor (AudioContext) lief nach dem ersten Tippen für immer. Jetzt schläft er nach 10 s ohne Ton (und sofort, |
| `v226` | 10072 | v226 (23.12.2026): Winter-Look. html.xwin = Winter (1.12.–Ende Februar): Schnee, Schneehauben, Nachtblau. html.xmas = Weihnachten (1.12.–6.1.): Lichterkette, Mü |
| `v226js` | 10119 | v226js (23.12.2026): Winter-Look nach Datum. Zum Testen in der Konsole: tfWinter('on'/'xmas'/'off'/'auto') – merkt sich localStorage tf_winter. |
| `v227` | 10154 | v227: besser lesbar, Look bleibt |
| `v231` | 10159 | v231: Lichterkette in Spielen höchstens so groß wie auf dem Handy (Muster wiederholt sich), damit der Titel frei bleibt |
| `v234` | 10168 | v234 (25.12.2026): Duell-Endstand – ganzes Feld auf einer Seite, bleibt im Duell-Rot |
| `v234js` | 10218 | v234js (25.12.2026): Duell-Endstand. st[i]: dr = alle Schlücke, bt = davon durch falsche Tipps, d = gespielte Runden, rw = gewonnene |
| `v235js` | 10248 | v235 (25.12.2026): englische Cover = deutsche Bilder mit englischem Schriftzug (Nr. = Spiel-Nr. in G). Ohne Eintrag zeigt cvg() das deutsche Cover. |

_(Code-Karte fehlt – `graphify update analyse`)_

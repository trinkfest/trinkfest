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
| `#gm` | Circle (Kingscup) | Kartenregeln R (Zeile 2356), flip, again | 1993 | `flip` 3510, 8873 · `again` 3516 |
| `#gm2` | Pferderennen | r… | 1998 | `rstart` 3530, 6690, 6749, 7936 · `rdraw` 3535, 6696, 7934 · `rpay` 3526 |
| `#gm3` | Old Nick | b… | 2003 | `bstart` 3556, 7580 · `bok` 3577, 6498 · `bend` 3580, 7584 |
| `#gm4` | Ass ziehen | a… | 2008 | `astart` 2385, 7595 · `adraw` 2386, 6500, 8958 · `aok` 2390 |
| `#gm5` | Zungenbrecher | z… | 2013 | `zstart` 2401, 6866 · `zgood` 2402 · `zbad` 2403 |
| `#gm6` | Emoji-Raten (online) | em…, e… | 2034 | `estart` 2417, 8742, 8749 · `eflip` 2416 · `emHostGo` 2438 · `emJoinGo` 2440 |
| `#gm7` | Sekundenschätzen | s…, sk… | 2048 | `sstart` 2534, 6026 |
| `#gm8` | Tick Tac Boom | bx… | 2051 | `bxstart` 2564 · `bxnext` 2565, 7994 · `bxexp` 2593 · `bxend` 2600 |
| `#gm9` | Wer würde eher? | wr… | 2062 | `wrstart` 2613 · `wrnext` 2614, 6834, 6849, 7986, 10390 |
| `#gm10` | Kartensaufen | ks… | 2066 | `ksstart` 2629 · `ksnext` 2630 |
| `#gm13` | Schätzfragen (online/1 Handy) | sq…, h… | 2126 | `sqHostGo` 3028 · `sqJoinGo` 3031 · `sqLcGo` 3002 · `hStart` 3074, 8805 · `hNext` 3087 |
| `#gm14` | Busfahren (online) | bp… | 2138 | `bpHostGo` 3163 · `bpJoinGo` 3166 · `bpStartO` 3212 · `bpBusDraw` 3350, 6574, 7714 |
| `#gm15` | Duell (17 Minispiele in DLRUN) | dl…, DL… | 2153 | `dlPlay` 4033, 6289 · `dlEnd` 4041 · `dlAfterGame` 4121 · `dlFsCount` 4049, 7459 · `dlResV` 1871, 6455, 9672 · `dlT` 4066 |
| `#gm16` | Würfelfieber | wf… | 2017 | `wfStart` 4880 · `wfRoll` 4905 |
| `#gm17` | Kartenchaos (online) | kc… | 2025 | `kcHostGo` 4948 · `kcJoinGo` 4950 · `kcStartO` 4989 · `kcNext` 4987 · `kcTake` 4985 |
| `#gm18` | Zufall (Glücksrad, Pickr) | zf…, pk… | – | `openZF` 10006 · `spin` 10054 · `pull` 8863 · `pkPick` 10104 |
| `#gm19` | Pass the Phone | pp… | – | `openPP` 10238, 10946 · `ppStart` 10222 · `ppDrank` 10225 · `ppBack` 10231 |
| `#gm11` | Einstellungen |  | 2071 | `view11` 2641 · `hapToggle` 5316 · `sndToggle` 5421 · `pfSave` 3857 |
| `#gm12` | Anmelden | au…, auth… | 2111 | `authEmail` 2669 · `authOAuth` 2665 · `auMode` 2663 |

**Duell-Minispiele (`DLRUN.<id>`, Zeile):** `react` 4154 · `tug` 4192 · `hockey` 4210, 7297, 9711 · `trace` 4323, 7422 · `simon` 4353 · `bomb` 4412, 6292 · `stop` 4431, 6305, 7460 · `circle` 4456, 6290 · `four` 4473, 6372, 7035, 7472 · `ttt` 4495, 9237 · `flag` 4678, 7540 · `cap` 4679, 7541, 9242 · `rps` 4687, 7430, 9226 · `arm` 4688, 6391, 7463 · `exen` 4692, 6433 · `where` 4782 · `blink` 9658

## Globale Bausteine
- **Startseite / Navigation:** `hub` 2322, 8540 · `hmDraw` 2183 · `hsGo` 2341, 9952, 10255, 10645 · `pick` 2358, 3077, 5502, 9577, 10201, 10567 · `openG` 3501 · `closeG` 3502, 8890 · `hSet` 2327 · `showHelp` 3383, 8894, 9600
- **Modus Party/Normal:** `setMode` 2186 · `tfSw` 5433 · `modeBanks` 3813 · `refreshText` 3843
- **Sprache DE/EN:** `I18N` 3592 · `dlT` 4066
- **Spieler (global):** `PLY` 4829 · `plBtn` 4837 · `plxH` 5221 · `plxOpen` 5234 · `plxBuild` 5224, 5721 · `plxClose` 5242, 10011
- **Ton / Vibration / Stimme:** `TFSnd` 5409 · `TFS` 5418 · `TFH` 5311 · `tfVoice` 5455 · `tfVoiceN` 5456, 5602 · `tfBeep` 5601
- **Hilfen:** `toast` 2354 · `skEsc` 2525 · `fit` 1598, 3584, 5152, 6742, 8875, 9184, 9405, 9987, 10210, 10547, 10574, 10790, 10937
- **Premium / Werbung:** `openPW` 3397 · `proDraw` 3395, 5850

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
| `v98js` | 5096 | ===== v98: Rechtliches, Meine Daten, Hinweis ab 18, Barrierefreiheit ===== |
| `v103js` | 5152 | – |
| `v109js` | 5153 | – |
| `v110js` | 5180 | – |
| `v111js` | 5190 | – |
| `v113js` | 5196 | – |
| `v125js` | 5201 | – |
| `v127js` | 5273 | – |
| `v128js` | 5358 | – |
| `v129js` | 5370 | – |
| `v131js` | 5427 | Regler Party/Normal: erst der Schieber, dann (nach der Bewegung) der eigentliche Moduswechsel |
| `v132js` | 5445 | Ansager-Stimme fuer den Duell-Countdown (Kokoro-82M, Apache 2.0) |
| `v133` | 5461 | Start-Animation beim Öffnen (Prototyp vom 19.11.): Bühne 390×844, per JS eingepasst |
| `v133js` | 5489 | Start-Animation: nur beim Kaltstart (einmal je Laden der Seite), ca. 3 s, Tippen überspringt |
| `v134js` | 5586 | Duell-Countdown: statt Ansager "Three, two, one, go" drei gleiche Piepser bei 3-2-1, bei LOS kein Ton (Timon 19.11.) |
| `v135` | 5605 | Circle: Königs-Zähler „👑 0/4“ über dem Kartenkreis statt oben rechts im Kopf (Platz im Kopf bleibt, damit nichts verrutscht) |
| `v135js` | 5611 | – |
| `v136` | 5620 | v136 (Block 1, 20.11.): Scroll-Balken weg, Dreh-Knopf mittig und unter dem Fragezeichen, Suche weg, Zurueck-Abfrage, Muenzwurf, Siegerpodest |
| `v136js` | 5696 | – |
| `v137` | 5809 | ===== v137 (Block 2, 20.11.): Gratis-Woche sichtbar machen ===== |
| `v137js` | 5815 | ===== v137 (Block 2, 20.11.): Werbefrei 2,99 EUR, erste Woche gratis, etwas mehr Werbung ===== |
| `v138` | 5874 | v138 (Block 3, 21.11.): Schaetzfragen, Sekundenschaetzen, Emoji-Raten |
| `v138js` | 5926 | ===== v138 (Block 3, 21.11.): Schaetzfragen (Rang statt Abstand, krass daneben, Tastatur), Sekundenschaetzen (neue Regeln + online), Emoji-Raten (auch Trinkspie |
| `v139` | 6180 | v139 (Block 4, 21.11.): Duelle Teil 1 – kurze Erklärungen mit Schlagwörtern, kein Scrollen, größere Zeichenfelder, Boom wie im normalen Boom, Zeitgefühl neu |
| `v139js` | 6246 | ===== v139 (Block 4, 21.11.): Duelle Teil 1 ===== |
| `v140` | 6346 | v140 (Block 5a, 21.11.): Duelle Teil 2 – Drei gewinnt (blau/rot, direkt tippen, Boden), Flaggen/Hauptstädte (feste Anordnung), Armdrücken (Bereit + Countdown) |
| `v140js` | 6368 | ===== v140 (Block 5a, 21.11.): Duelle Teil 2 ===== |
| `v141` | 6403 | v141 (Block 5b, 21.11.): Wo liegt das (Karte), Trink-Duell (Bereit-Screen, Rundenende, Wetten, Überspringen) |
| `v141js` | 6426 | ===== v141 (Block 5b, 21.11.): Duelle Teil 2, zweite Hälfte ===== |
| `v142` | 6458 | v142 (Block 6a, 21.11.): Old Nick + Ass ziehen |
| `v142js` | 6489 | ===== v142 (Block 6a, 21.11.): Old Nick + Ass ziehen ===== |
| `v143` | 6503 | v143 (Block 6b, 21.11.): Busfahren |
| `v143js` | 6532 | ===== v143 (Block 6b, 21.11.): Busfahren ===== |
| `v144` | 6601 | v144 (Block 7, 21.11.): Pferderennen im Rennbahn-Look |
| `v144js` | 6662 | ===== v144 (Block 7, 21.11.): Pferderennen – Rennbahn-Look, Pferde, Tafel oben, kein Cooldown ===== |
| `v145` | 6718 | v145 (Block 7 Nachtrag, 21.11.): Pferderennen ohne Scrollen |
| `v145js` | 6737 | ===== v145 (Block 7 Nachtrag, 21.11.): Pferderennen ohne Scrollen – kompaktes Setup, Rennen passt sich der Höhe an ===== |
| `v146` | 6756 | v146 (Block 7 Nachtrag 2, 21.11.): Karte mittig unter der Bahn, Namen immer einzeilig |
| `v146js` | 6764 | ===== v146: Namen im Pferderennen passen die Schrift an, statt umzubrechen ===== |
| `v147` | 6771 | v147 (21.11.): Duell-Wetten – Name des Tippenden sichtbar (statt nur Farbe) |
| `v147js` | 6776 | ===== v147 (21.11.): Duell-Wetten – lange Namen verkleinern statt abschneiden ===== |
| `v148` | 6780 | v148 (Block 8, 21.11.): Party-Spiele – Wer würde eher, Boom, Zungenbrecher |
| `v148js` | 6824 | ===== v148 (Block 8, 21.11.): Wer würde eher (Getrunken → Weiter, Animation), Boom (Name, alle Kategorien, ohne Scrollen), Zungenbrecher (Karte umdrehen, 2 s, m |
| `v157` | 6903 | – |
| `v150` | 6904 | v150 (22.11.): Startseiten-Karten mit Neon-Rahmen in der Hintergrundfarbe des Covers; alter goldener Bildrand weggeschnitten |
| `v150js` | 6912 | v150: Rahmenfarbe = Hintergrundfarbe des Covers (aus dem Bild gelesen, zwischengespeichert) |
| `v151` | 6918 | v151 (26.11.): nur noch Party-Modus (Schalter weg), violetter Hintergrund mit Gold als Komplementaerfarbe, untere Leiste als schmale Pille |
| `v151js` | 6937 | v151: Normal-Modus entfernt - App laeuft immer im Party-Modus |
| `v152` | 6940 | v152 (26.11.): untere Leiste duenner, Knoepfe mittig (alte feste Hoehe 36px und margin-top 10px aufgehoben), kein Durchschimmern der Cover ueber der Leiste |
| `v153` | 6947 | v153 (27.11.): Spieleliste unten per Maske ausblenden statt Overlay (iPhone zeigte duenne Linie mit Covern an der Kante); Leiste mittig zwischen Liste und Bilds |
| `v154` | 6952 | v154 (27.11.): Profil-Koepfe ganz im Kreis; Start-Animation Bier fuellt den Bildschirm |
| `v154js` | 6965 | v154 (27.11.): neue Start-Animation: Bier füllt den Bildschirm von unten nach oben, dann geht die App auf. Ersetzt v133js (dort per return abgeschaltet). Tippen |
| `v155` | 7013 | v155 (27.11.): Hintergrund der Bier-Animation als eigene Ebene, damit der Schriftzug beim Ausblenden sichtbar bleibt |
| `v156` | 7018 | v156 (27.11.): Profil-Koepfe exakt mittig, auch in Safari/WebKit (Bild absolut auf den Kreis gelegt statt im Knopf-Inhalt) |
| `v157` | 7022 | v157: Drei gewinnt - grosse Anzeige, wer dran ist |
| `v157js` | 7027 | ===== v157: Drei gewinnt (Tippen auf das Brett klappt, grosse Anzeige) + Wo liegt (nie dasselbe Land) ===== |
| `v158` | 7047 | v158 (09.12.): untere Leiste dicker, breiter und hoeher (weg vom iOS-Home-Balken); Boom-Kategorien passen in ihre Box |
| `v158js` | 7053 | v158: Englisch zeigt vorerst die deutschen Cover (neue englische folgen) |
| `v159` | 7058 | v159 CSS (Block 9, 10.12.): Duelle – Countdown weiss mit Umrandung in Spielerfarbe, ohne "Spiel startet in"; Minispiel-Auswahl ohne Scrollen |
| `v159js` | 7073 | v159js (Block 9, 10.12.): Werbung nur in ruhigen Momenten, Trink-Duell oefter, Countdown-Farben, Auswahl ohne Scrollen, Runden-Bildschirm aufgeraeumt |
| `v160` | 7171 | v160 (Block 10, 09.12.): Duelle Optik |
| `v160js` | 7233 | v160js (Block 10, 09.12.): Duelle Optik – VS als Split-Screen, Erklaerung mit wandernder Kachel, Siegerbloecke mit Rahmen, Dreh-Knopf |
| `v161` | 7291 | v161 CSS (Block 11) |
| `v161js` | 7293 | v161js (Block 11): Air Hockey mit Power-ups. Ersetzt DLRUN.hockey (Original Zeile ~4213), Spiellogik sonst gleich. 3 Power-ups pro Spiel (je eins: kleiner Pu |
| `v162` | 7402 | v162 CSS (Block 12, 09.12.): Linien nachfahren, Schere Stein Papier, Perfekter Kreis |
| `v162js` | 7415 | v162js (Block 12, 09.12.) |
| `v163` | 7435 | v163 CSS (Block 13): Zeitgefuehl roter Countdown, Drei gewinnt aufgeraeumt + Dreh-Knopf |
| `v163js` | 7449 | v163js (Block 13): Zeitgefuehl, Drei gewinnt, Armdruecken |
| `v164` | 7488 | v164 CSS (Block 14): Flaggen + Hauptstädte – jeder hat seinen Spielstand rechts neben der Flagge, Flagge nah an der Mitte, hochkant „Keine Ahnung“ + „Gleichz |
| `v164js` | 7504 | v164js (Block 14) |
| `v165` | 7552 | v165 CSS (Block 15): Old Nick + Ass ziehen |
| `v165js` | 7574 | v165js (Block 15): Old Nick + Ass ziehen |
| `v166` | 7604 | v166 CSS (Block 16, 09.12.): Busfahren-Ablauf – Symbol-Legende, Pyramide gleitet rein, Gluecksrad bei Gleichstand, Schluecke-Zahl mittig |
| `v166js` | 7630 | v166js (Block 16, 09.12.): Busfahren-Ablauf |
| `v167` | 7686 | v167 CSS (Block 17): Busfahren-Stufen aufgeräumt |
| `v167js` | 7705 | v167js (Block 17): Busfahren-Stufen aufgeräumt Nur noch die Frage zwischen Karten und Buttons, neue Button-Farben, Stufe 3 mit Pfeilen, nach richtiger Ant |
| `v168` | 7743 | v168 (Block 18, 09.12.): Pferderennen – Hinderniskarten mit Abstand + Farbwechsel-Rand, Karten leuchten bunt, Online-Modus |
| `v168js` | 7782 | ===== v168 (Block 18, 09.12.): Pferderennen – Online-Modus (Raum erstellen/beitreten, jeder setzt am eigenen Handy, reihum aufdecken) ===== |
| `v169` | 7965 | v169 CSS (Block 19, 09.12.): Wer würde eher, Boom, Circle, Schätzfragen |
| `v169js` | 7975 | v169js (Block 19, 09.12.) |
| `v170` | 8041 | v170 CSS (Block 20): Emoji-Raten online – Hinweise unter den Emojis, kurzer Chat, Tastatur |
| `v170js` | 8059 | v170js (Block 20): Emoji-Raten online - Text „Raum erstellen“ (Emoji-Raten + Sekunden schätzen) - Hinweise: erst 10 s nachdenken, dann alle 3 s ein Hinwei |
| `v171` | 8123 | v171 CSS (Block 21): Sekunden schaetzen – Lobby, Ergebnis |
| `v171js` | 8142 | v171js (Block 21): Sekunden schaetzen – grosser Knopf zeigt „Start“ (gruen) bzw. „Stopp“ (rot) |
| `v172` | 8149 | v172 (Block 23): Einstellungen – Profil-Karte mit Verlauf+Blasen, Premium in Gold mit Glanz, gelbe Schalter mit Plopp, Icons mit Glanz+Hüpfen, Glas-Look, farbig |
| `v172js` | 8208 | v172js (Block 23): Einstellungen – Fußzeile, Einblenden beim Öffnen, Hüpfen/Wackeln/Wellen beim Antippen, Plopp der Schalter |
| `v173` | 8225 | v173 (Block 24): Pferderennen in den Cover-Farben (Pink, Titel Neongrün) wie die anderen Spiele |
| `v173js` | 8231 | v173js (Block 24): keine Gratis-Woche mehr – Werbung ab dem ersten Start, werbefrei nur per Kauf (2,99 EUR). Siehe DAYS=0 in v137js. |
| `v174` | 8234 | v174 CSS (Block 25, 10.12.): Duelle – Dreh-Knopf neben dem Fragezeichen, VS-Kachel einzeilig über Start, „Muss nicht“-Oval ohne zweites Oval, Prozent bei Lin |
| `v174js` | 8252 | v174js (Block 25, 10.12.): Duelle – kurze Erklärungen (nur ein Satz), Dreh-Knopf neben dem „?“, VS-Kachel einzeilig, Flaggen/Hauptstädte: Lösung verkleinert |
| `v175` | 8294 | v175 CSS (Block 26, 10.12.): Busfahren-Karten mit Regenbogen-Rand, Emoji-Raten mit LED-Lichterkette am Rand, Emoji-Cover ohne Zusatz-Zoom, Hinweise |
| `v175js` | 8321 | v175js (Block 26, 10.12.): - Busfahren: Glücksrad bekommt die Namen aller Busfahrer-Kandidaten vom Host mit (bd.nm), falls ein Handy einen Namen nicht kennt |
| `v176` | 8505 | v176 (Block 27, 10.12.): Emoji-Raten-Kachel mit dem normalen Neon-Rand wie alle Kacheln (v150), nur in Violett, ohne Animation |
| `v177` | 8510 | v177 (Block 28, 16.12.): Startseite – TrinkFest-Logo mit Neon-Glühen + leichtem Flackern, Schnee hinter den Kacheln, Duell-Cover (Schwerter ganz sichtbar; Herz |
| `v177js` | 8532 | v177js (Block 28, 16.12.): Schnee auf der Startseite – 36 Flocken in #sn177 als erstes Kind von .hub (liegt damit hinter Logo und Kacheln). Pausiert, solange ei |
| `v178` | 8550 | v178 (Block 29, 16.12.): Startseite ohne untere Leiste; Favoriten-Kachel (Herz + Zahl) links neben dem Zahnrad, nur sichtbar mit Favoriten |
| `v178js` | 8573 | v178js (Block 29, 16.12.): untere Leiste weg (CSS). Favoriten-Kachel #hFk vor dem Zahnrad: Zahl = Anzahl Favoriten, unsichtbar ohne Favoriten. Erster Favorit |
| `v179` | 8628 | v179 (Block 30): Kopfleiste im Spiel – ?-Knopf und Dreh-Knopf |
| `v179js` | 8636 | v179 (Block 30): ausführlichere Spielregeln für Emoji-Raten, Sekunden schätzen, Zungenbrecher |
| `v180` | 8695 | v180 (Block 31, 16.12.): Sekunden schaetzen online – Start/Stopp auf dem Knopf; Aufloesung nicht unter der Kamera, Zurueck-Knopf statt Exit |
| `v180js` | 8705 | ===== v180 (Block 31, 16.12.): Online-Lobbys mit Profilbildern, Sekunden schaetzen ===== |
| `v181` | 8721 | v181 (Block 32): Kategorie-Menüs |
| `v181js` | 8729 | v181 (Block 32): englische Namen der umbenannten Boom-Kategorien |
| `v182` | 8755 | v182 (Block 33): Schätzfragen - Kategorien blau, ohne Erklärtexte |
| `v182js` | 8761 | v182js (Block 33): neue Kategorien + Drink-Fragen. Im Normal-Modus gibt es keine Drink-Fragen. |
| `v183` | 8810 | v183 (Block 34, 16.12.): Circle – chaotischer Kreis, gezogene Karte fliegt auf einen Stapel, Kreis aufbrechen = Kingscup |
| `v183js` | 8831 | – |
| `v184` | 8903 | v184 (Block 35): Old Nick + Ass ziehen |
| `v184js` | 8930 | v184js (Block 35): Old Nick + Ass ziehen |
| `v185` | 8967 | v185 CSS (Block 36, 16.12.): Busfahren – eine Seite (Pyramide, eigene Karten, Spieler), Warte-Hinweis, Übersicht vor dem Busfahrer, Legende beim Merken weg |
| `v185js` | 9002 | v185js (Block 36, 16.12.): Busfahren - Pyramide, eigene Karten und Spieler auf einer Seite (keine Reiter, kein Verlauf) - Schlücke sofort verteilen (Fenst |
| `v186` | 9112 | v186 (Block 37): Pferderennen – erstes Menü wie bei den anderen Online-Spielen (Raum erstellen / Raum beitreten / Auf einem Handy spielen), danach Setzen |
| `v186js` | 9115 | ===== v186 (Block 37): Pferderennen – Online-Start zuerst: „Raum erstellen“ / „Raum beitreten“ / „Auf einem Handy spielen“, erst danach das Setzen ===== |
| `v187` | 9137 | v187 (Block 38): Duelle – Wett-Bildschirm, ausgeschriebene Namen, weiches Leuchten unter Start |
| `v187js` | 9174 | v187js (Block 38) |
| `v188` | 9204 | v188 CSS (Block 39): Duell-Minispiele |
| `v188js` | 9223 | v188js (Block 39) |
| `v216` | 9247 | v216 (Block 40, 21.12.2026): Duell-Auslosung als Slotmaschine („Duell-Automat“). Maße im Automaten = Entwurf 3-slot.html (368×494), per JS skaliert. |
| `v216js` | 9300 | v216js (Block 40, 21.12.2026): Duell-Auslosung als Slotmaschine. Ersetzt den Einstieg in die VS-Phase: dlDuel (v160) wird gemerkt; neues dlDuel zeigt erst de |
| `v190` | 9394 | v190 (Block 41, 16.12.2026): Namen nicht mehr mit „…“ abschneiden, sondern umbrechen/verkleinern (v190js). Duell-Ergebnis „bekommt N Strafpunkte“ bricht um. |
| `v190js` | 9403 | v190js (Block 41): Text, der nicht in seine Kachel passt, wird verkleinert (bis 45 %, nicht unter 7 px). |
| `v191` | 9423 | v191 (Block 42): Pferderennen-? im Menü; Emoji-Raten „an einem Handy“ ohne Scrollen |
| `v191js` | 9464 | v191 (Block 42): Zurück-Abfrage nur während einer laufenden Runde (Sekunden schätzen, Pferderennen); Emoji-Raten ohne Scrollen |
| `v192` | 9497 | v192 (Block 43): Schätzfragen auf einem Handy (Spieler + Kategorien auf einer Seite, Anzahl blau), Busfahren 5-s-Sperre |
| `v192js` | 9505 | v192js (Block 43) - Schätzfragen „Auf einem Handy spielen“: ohne eigene Spielerseite (q-lc) direkt in die Lobby; oben der Spieler-Knopf - Busfahren: nach |
| `v193` | 9544 | v193 (Block 44, 18.12.): Circle – dichterer Kreis (weniger Stellen, an denen er aufgeht), Kreis gebrochen = Spielende |
| `v193js` | 9549 | v193js (Block 44): Circle – Karten quer und enger um den Becher (Radius 68 statt 85), dadurch berührt jede Karte mehrere Nachbarn und keine einzelne Karte öf |
| `v194` | 9605 | v194 (Block 45): Ass ziehen – Stapel etwas kleiner, Rand frei fürs Leuchten |
| `v194js` | 9613 | v194js (Block 45): Old Nick – nach „Weiterspielen“ wird nach jeder richtigen Karte wieder gefragt |
| `v195` | 9625 | v195 (Block 46): Duelle – Blinzel-Verbot, „Setzt auf den Sieger“ direkt unter der VS-Kachel, weiches Leuchten unter „Tipps stehen“ |
| `v195js` | 9640 | v195js (Block 46): Duell-Minispiel „Blinzel-Verbot“ (in echt), Verlierer trinkt 3 Schlücke |
| `v196` | 9696 | Block 47 (v196): Duell-Minispiele |
| `v196js` | 9707 | v196js (Block 47): Duell-Minispiele |
| `v197` | 9834 | v197 (Block 48, 18.12.2026): neues Spiel „Zufall“ (#gm18) – Glücksrad, Pickr (Slot-Maschine seit v199 entfernt). Alles auf #gm18 begrenzt. |
| `v197js` | 9931 | v197js (Block 48, 18.12.2026): neues Spiel „Zufall“ (#gm18) mit drei Modi, oben umschaltbar: Glücksrad (Spielernamen oder eigene Felder), Pickr (alle Finger |
| `v198` | 10120 | v198 (Block 49): Pass the Phone (#gm19) – Pink/Magenta, Aufbau wie Wer würde eher |
| `v198js` | 10143 | v198js (Block 49, 18.12.2026): neues Spiel „Pass the Phone“ – Panel #gm19, Spiel-Nr. 19 (G/GEN/CVB/HMS/HBO/HALLA/HR). Aufbau wie „Wer würde eher“ (#gm9, nur |
| `v199` | 10263 | v200 (20.12.2026): Zufall-Cover mit pinker Schrift, EN-Cover „RANDOM“ (Bilder in CV_DE/CV_EN, v197js). |
| `v201` | 10271 | v202 (20.12.2026): Zufall-Cover = Timons neues Bild, EN „RANDOM“ im selben Look (CV_DE/CV_EN, v197js). |
| `v201js` | 10285 | v201js: Hintergrund von „Zufall“ in Cover-Türkis (palSet liest GCOL beim Öffnen) |
| `v203` | 10289 | v203 (20.12.2026): Zufall ohne Umschalt-Leiste/Stift/Drehen-Knopf (Rad antippen), Umschalter Spieler/Eigene Felder mittig und gleich breit, Pickr-Symbol Handy |
| `v204` | 10297 | v204 (20.12.2026): Pickr-Hinweis mit Handy-Symbol statt ☝️ |
| `v205` | 10301 | v205 (20.12.2026): Stabilität – geschlossene Spiel-Seiten nach dem Wegfahren unsichtbar (werden nicht mehr gezeichnet), ihre Animationen ruhen; Startseite ruht, |
| `v205js` | 10309 | v205js: Absturz-Erkennung + zurück ins Spiel. iOS beendet bei Speichermangel die Web-Ansicht, Capacitor lädt sie neu. Herzschlag alle 5 s in localStorage (tf |
| `v208` | 10357 | v208 (21.12.2026): Wer würde eher – Fragetext bleibt auf der Karte (Fallback für ältere iPhones ohne overflow-wrap:anywhere) |
| `v208js` | 10361 | v208js (21.12.2026): Wer würde eher – englische Übersetzungen der Fragen, keine Wiederholung über Neustarts, Schrift schrumpft, bis jedes Wort ganz auf der K |
| `v210` | 10396 | v210 (21.12.2026): Wahrheit oder Pflicht (#gm20) – Neon-Nacht: Wahrheit blau/violett, Pflicht pink/orange |
| `v210js` | 10484 | v210js (21.12.2026): „Wahrheit oder Pflicht“ – Panel #gm20, Spiel-Nr. 20 (ersetzt v207js). Wahrheit/Pflicht wählen → MACH ES (1 Schluck verteilen) oder DOPPE |
| `v212` | 10652 | v212 (21.12.2026): Wahrheit oder Pflicht – ohne „Wähle eine Karte“, Kette der Verdoppler unter der Schluck-Leiste |
| `v214` | 10671 | v214 (21.12.2026): Zufall im Spiel – kein Titel/„?“, Umschalter Spieler/Eigene Felder oben mittig, Dreh-Knopf rechts, Deko nicht hinter der Kopfzeile |
| `v214js` | 10684 | v214js (21.12.2026): Zufall – Umschalter Spieler/Eigene Felder aus der Spielfläche in die Kopfzeile (mittig) holen. Wird am Ende von wheelBuild/pkBuild (v197 |
| `v215` | 10691 | v215 (21.12.2026): Wahrheit oder Pflicht – Titel einzeilig auf Höhe des Zurück-Knopfs, „?“ nie dahinter |
| `v217` | 10697 | v217 (21.12.2026): Duell-Rundenergebnis – Stufe 4 der Verdichtung (dlfit4, nur wenn Stufe 1–3 nicht reichen) |
| `v217js` | 10703 | v217js (21.12.2026): dlFitV um Stufe 4 für das Rundenergebnis erweitern. Bleibt es dann noch zu lang, Stufe 4 wieder weg (Text bricht dann wie bisher um). |
| `v218` | 10711 | v218 (21.12.2026): Duell-Auslosung als Boxring („Ringsprecher“). Bühne 390×560 (Entwurf docs/vs-entwuerfe Nr. 4), per JS skaliert. |
| `v218js` | 10755 | v218js (21.12.2026): Duell-Auslosung als Boxring („Ringsprecher“, ohne Ansage am Anfang). Ersetzt dlDuel aus v216 (Slotmaschine) und den Split-Screen aus v16 |
| `v219` | 10864 | v219 (21.12.2026): Duell-Countdown – Umrandung in Spielerfarbe aus Schatten statt -webkit-text-stroke (Safari/iPhone zeigte den Rand aus v159 nicht) |
| `v220` | 10870 | v220 (21.12.2026): VS-Animation – Lichtschein hinter den Namen als weicher Schatten statt filter:blur (Safari/iPhone zeichnete den Weichzeichner nur im Rechteck |
| `v221` | 10876 | v221 (21.12.2026): Zufall – Kopfzeile/Spielfläche richten sich nach dem Zurück-Knopf (--zt/--zb aus zfTop, wandert mit der Notch): Umschalter auf seiner Höhe, R |
| `v221js` | 10884 | v221js: Lage des Zurück-Knopfs messen (aufgerufen in layout/pkBuild, v197js) |
| `v222` | 10888 | v222 (21.12.2026): Pass the Phone + Wer würde eher im Wahrheit-oder-Pflicht-Stil, Farben vom Cover |
| `v222js` | 10925 | v222js (21.12.2026): gemeinsamer Titel für #gm9 (Wer würde eher?) und #gm19 (Pass the Phone): einzeilig, max. 22 px, symmetrisch ab 16 px, sonst zwischen Zur |
| `v223` | 10951 | v223 (21.12.2026): Zufall – Glücksrad in der Bildschirmmitte (--gh = Höhe von #gm18 aus zfTop, 8px = Abstand der Spielfläche unter --zb), Spieler-Kachel bündig |

## Meistbenutzte Funktionen (vor Änderung `graphify affected` prüfen)
`skEsc()` 2525 (47×) · `dlT()` 4066 (45×) · `toast()` 2354 (27×) · `c()` 5448 (23×) · `xL()` 4867 (21×) · `bpL()` 3145 (19×) · `dlLater()` 4140 (17×) · `bpBc()` 3201 (15×) · `dlBuzz()` 4138 (14×) · `plBtn()` 4837 (12×) · `plNames()` 4836 (12×) · `sqSet()` 2978 (12×) · `tfRound()` 3467 (11×) · `sqNetInit()` 3012 (11×) · `hBc()` 3070 (11×)

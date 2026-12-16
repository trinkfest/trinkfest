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
| `#gm` | Circle (Kingscup) | Kartenregeln R (Zeile 2356), flip, again | 1993 | `flip` 3513 · `again` 3519 |
| `#gm2` | Pferderennen | r… | 1998 | `rstart` 3533, 6693, 6752, 7939 · `rdraw` 3538, 6699, 7937 · `rpay` 3529 |
| `#gm3` | Old Nick | b… | 2003 | `bstart` 3559, 7583 · `bok` 3580, 6501 · `bend` 3583, 7587 |
| `#gm4` | Ass ziehen | a… | 2008 | `astart` 2385, 7598 · `adraw` 2386, 6503 · `aok` 2390 |
| `#gm5` | Zungenbrecher | z… | 2013 | `zstart` 2401, 6869 · `zgood` 2402 · `zbad` 2403 |
| `#gm6` | Emoji-Raten (online) | em…, e… | 2034 | `estart` 2417 · `eflip` 2416 · `emHostGo` 2438 · `emJoinGo` 2440 |
| `#gm7` | Sekundenschätzen | s…, sk… | 2048 | `sstart` 2534, 6029 |
| `#gm8` | Tick Tac Boom | bx… | 2051 | `bxstart` 2566 · `bxnext` 2567, 7997 · `bxexp` 2595 · `bxend` 2602 |
| `#gm9` | Wer würde eher? | wr… | 2062 | `wrstart` 2616 · `wrnext` 2617, 6837, 6852, 7989 |
| `#gm10` | Kartensaufen | ks… | 2066 | `ksstart` 2632 · `ksnext` 2633 |
| `#gm13` | Schätzfragen (online/1 Handy) | sq…, h… | 2126 | `sqHostGo` 3031 · `sqJoinGo` 3034 · `sqLcGo` 3005 · `hStart` 3077 · `hNext` 3090 |
| `#gm14` | Busfahren (online) | bp… | 2138 | `bpHostGo` 3166 · `bpJoinGo` 3169 · `bpStartO` 3215 · `bpBusDraw` 3353, 6577, 7717 |
| `#gm15` | Duell (16 Minispiele in DLRUN) | dl…, DL… | 2153 | `dlPlay` 4036, 6292 · `dlEnd` 4044 · `dlAfterGame` 4124 · `dlFsCount` 4052, 7462 · `dlResV` 1871, 6458 · `dlT` 4069 |
| `#gm16` | Würfelfieber | wf… | 2017 | `wfStart` 4883 · `wfRoll` 4908 |
| `#gm17` | Kartenchaos (online) | kc… | 2025 | `kcHostGo` 4951 · `kcJoinGo` 4953 · `kcStartO` 4992 · `kcNext` 4990 · `kcTake` 4988 |
| `#gm11` | Einstellungen |  | 2071 | `view11` 2644 · `hapToggle` 5319 · `sndToggle` 5424 · `pfSave` 3860 |
| `#gm12` | Anmelden | au…, auth… | 2111 | `authEmail` 2672 · `authOAuth` 2668 · `auMode` 2666 |

**Duell-Minispiele (`DLRUN.<id>`, Zeile):** `react` 4157 · `tug` 4195 · `hockey` 4213, 7300 · `trace` 4326, 7425 · `simon` 4356 · `bomb` 4415, 6295 · `stop` 4434, 6308, 7463 · `circle` 4459, 6293 · `four` 4476, 6375, 7038, 7475 · `ttt` 4498 · `flag` 4681, 7543 · `cap` 4682, 7544 · `rps` 4690, 7433 · `arm` 4691, 6394, 7466 · `exen` 4695, 6436 · `where` 4785

## Globale Bausteine
- **Startseite / Navigation:** `hub` 2322, 8543 · `hmDraw` 2183 · `hsGo` 2341 · `pick` 2358, 3080, 5505 · `openG` 3504 · `closeG` 3505 · `hSet` 2327 · `showHelp` 3386
- **Modus Party/Normal:** `setMode` 2186 · `tfSw` 5436 · `modeBanks` 3816 · `refreshText` 3846
- **Sprache DE/EN:** `I18N` 3595 · `dlT` 4069
- **Spieler (global):** `PLY` 4832 · `plBtn` 4840 · `plxH` 5224 · `plxOpen` 5237 · `plxBuild` 5227, 5724 · `plxClose` 5245
- **Ton / Vibration / Stimme:** `TFSnd` 5412 · `TFS` 5421 · `TFH` 5314 · `tfVoice` 5458 · `tfVoiceN` 5459, 5605 · `tfBeep` 5604
- **Hilfen:** `toast` 2354 · `skEsc` 2525 · `fit` 1598, 3587, 5155, 6745
- **Premium / Werbung:** `openPW` 3400 · `proDraw` 3398, 5853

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
| `v98js` | 5099 | ===== v98: Rechtliches, Meine Daten, Hinweis ab 18, Barrierefreiheit ===== |
| `v103js` | 5155 | – |
| `v109js` | 5156 | – |
| `v110js` | 5183 | – |
| `v111js` | 5193 | – |
| `v113js` | 5199 | – |
| `v125js` | 5204 | – |
| `v127js` | 5276 | – |
| `v128js` | 5361 | – |
| `v129js` | 5373 | – |
| `v131js` | 5430 | Regler Party/Normal: erst der Schieber, dann (nach der Bewegung) der eigentliche Moduswechsel |
| `v132js` | 5448 | Ansager-Stimme fuer den Duell-Countdown (Kokoro-82M, Apache 2.0) |
| `v133` | 5464 | Start-Animation beim Öffnen (Prototyp vom 19.11.): Bühne 390×844, per JS eingepasst |
| `v133js` | 5492 | Start-Animation: nur beim Kaltstart (einmal je Laden der Seite), ca. 3 s, Tippen überspringt |
| `v134js` | 5589 | Duell-Countdown: statt Ansager "Three, two, one, go" drei gleiche Piepser bei 3-2-1, bei LOS kein Ton (Timon 19.11.) |
| `v135` | 5608 | Circle: Königs-Zähler „👑 0/4“ über dem Kartenkreis statt oben rechts im Kopf (Platz im Kopf bleibt, damit nichts verrutscht) |
| `v135js` | 5614 | – |
| `v136` | 5623 | v136 (Block 1, 20.11.): Scroll-Balken weg, Dreh-Knopf mittig und unter dem Fragezeichen, Suche weg, Zurueck-Abfrage, Muenzwurf, Siegerpodest |
| `v136js` | 5699 | – |
| `v137` | 5812 | ===== v137 (Block 2, 20.11.): Gratis-Woche sichtbar machen ===== |
| `v137js` | 5818 | ===== v137 (Block 2, 20.11.): Werbefrei 2,99 EUR, erste Woche gratis, etwas mehr Werbung ===== |
| `v138` | 5877 | v138 (Block 3, 21.11.): Schaetzfragen, Sekundenschaetzen, Emoji-Raten |
| `v138js` | 5929 | ===== v138 (Block 3, 21.11.): Schaetzfragen (Rang statt Abstand, krass daneben, Tastatur), Sekundenschaetzen (neue Regeln + online), Emoji-Raten (auch Trinkspie |
| `v139` | 6183 | v139 (Block 4, 21.11.): Duelle Teil 1 – kurze Erklärungen mit Schlagwörtern, kein Scrollen, größere Zeichenfelder, Boom wie im normalen Boom, Zeitgefühl neu |
| `v139js` | 6249 | ===== v139 (Block 4, 21.11.): Duelle Teil 1 ===== |
| `v140` | 6349 | v140 (Block 5a, 21.11.): Duelle Teil 2 – Drei gewinnt (blau/rot, direkt tippen, Boden), Flaggen/Hauptstädte (feste Anordnung), Armdrücken (Bereit + Countdown) |
| `v140js` | 6371 | ===== v140 (Block 5a, 21.11.): Duelle Teil 2 ===== |
| `v141` | 6406 | v141 (Block 5b, 21.11.): Wo liegt das (Karte), Trink-Duell (Bereit-Screen, Rundenende, Wetten, Überspringen) |
| `v141js` | 6429 | ===== v141 (Block 5b, 21.11.): Duelle Teil 2, zweite Hälfte ===== |
| `v142` | 6461 | v142 (Block 6a, 21.11.): Old Nick + Ass ziehen |
| `v142js` | 6492 | ===== v142 (Block 6a, 21.11.): Old Nick + Ass ziehen ===== |
| `v143` | 6506 | v143 (Block 6b, 21.11.): Busfahren |
| `v143js` | 6535 | ===== v143 (Block 6b, 21.11.): Busfahren ===== |
| `v144` | 6604 | v144 (Block 7, 21.11.): Pferderennen im Rennbahn-Look |
| `v144js` | 6665 | ===== v144 (Block 7, 21.11.): Pferderennen – Rennbahn-Look, Pferde, Tafel oben, kein Cooldown ===== |
| `v145` | 6721 | v145 (Block 7 Nachtrag, 21.11.): Pferderennen ohne Scrollen |
| `v145js` | 6740 | ===== v145 (Block 7 Nachtrag, 21.11.): Pferderennen ohne Scrollen – kompaktes Setup, Rennen passt sich der Höhe an ===== |
| `v146` | 6759 | v146 (Block 7 Nachtrag 2, 21.11.): Karte mittig unter der Bahn, Namen immer einzeilig |
| `v146js` | 6767 | ===== v146: Namen im Pferderennen passen die Schrift an, statt umzubrechen ===== |
| `v147` | 6774 | v147 (21.11.): Duell-Wetten – Name des Tippenden sichtbar (statt nur Farbe) |
| `v147js` | 6779 | ===== v147 (21.11.): Duell-Wetten – lange Namen verkleinern statt abschneiden ===== |
| `v148` | 6783 | v148 (Block 8, 21.11.): Party-Spiele – Wer würde eher, Boom, Zungenbrecher |
| `v148js` | 6827 | ===== v148 (Block 8, 21.11.): Wer würde eher (Getrunken → Weiter, Animation), Boom (Name, alle Kategorien, ohne Scrollen), Zungenbrecher (Karte umdrehen, 2 s, m |
| `v157` | 6906 | – |
| `v150` | 6907 | v150 (22.11.): Startseiten-Karten mit Neon-Rahmen in der Hintergrundfarbe des Covers; alter goldener Bildrand weggeschnitten |
| `v150js` | 6915 | v150: Rahmenfarbe = Hintergrundfarbe des Covers (aus dem Bild gelesen, zwischengespeichert) |
| `v151` | 6921 | v151 (26.11.): nur noch Party-Modus (Schalter weg), violetter Hintergrund mit Gold als Komplementaerfarbe, untere Leiste als schmale Pille |
| `v151js` | 6940 | v151: Normal-Modus entfernt - App laeuft immer im Party-Modus |
| `v152` | 6943 | v152 (26.11.): untere Leiste duenner, Knoepfe mittig (alte feste Hoehe 36px und margin-top 10px aufgehoben), kein Durchschimmern der Cover ueber der Leiste |
| `v153` | 6950 | v153 (27.11.): Spieleliste unten per Maske ausblenden statt Overlay (iPhone zeigte duenne Linie mit Covern an der Kante); Leiste mittig zwischen Liste und Bilds |
| `v154` | 6955 | v154 (27.11.): Profil-Koepfe ganz im Kreis; Start-Animation Bier fuellt den Bildschirm |
| `v154js` | 6968 | v154 (27.11.): neue Start-Animation: Bier füllt den Bildschirm von unten nach oben, dann geht die App auf. Ersetzt v133js (dort per return abgeschaltet). Tippen |
| `v155` | 7016 | v155 (27.11.): Hintergrund der Bier-Animation als eigene Ebene, damit der Schriftzug beim Ausblenden sichtbar bleibt |
| `v156` | 7021 | v156 (27.11.): Profil-Koepfe exakt mittig, auch in Safari/WebKit (Bild absolut auf den Kreis gelegt statt im Knopf-Inhalt) |
| `v157` | 7025 | v157: Drei gewinnt - grosse Anzeige, wer dran ist |
| `v157js` | 7030 | ===== v157: Drei gewinnt (Tippen auf das Brett klappt, grosse Anzeige) + Wo liegt (nie dasselbe Land) ===== |
| `v158` | 7050 | v158 (09.12.): untere Leiste dicker, breiter und hoeher (weg vom iOS-Home-Balken); Boom-Kategorien passen in ihre Box |
| `v158js` | 7056 | v158: Englisch zeigt vorerst die deutschen Cover (neue englische folgen) |
| `v159` | 7061 | v159 CSS (Block 9, 10.12.): Duelle – Countdown weiss mit Umrandung in Spielerfarbe, ohne "Spiel startet in"; Minispiel-Auswahl ohne Scrollen |
| `v159js` | 7076 | v159js (Block 9, 10.12.): Werbung nur in ruhigen Momenten, Trink-Duell oefter, Countdown-Farben, Auswahl ohne Scrollen, Runden-Bildschirm aufgeraeumt |
| `v160` | 7174 | v160 (Block 10, 09.12.): Duelle Optik |
| `v160js` | 7236 | v160js (Block 10, 09.12.): Duelle Optik – VS als Split-Screen, Erklaerung mit wandernder Kachel, Siegerbloecke mit Rahmen, Dreh-Knopf |
| `v161` | 7294 | v161 CSS (Block 11) |
| `v161js` | 7296 | v161js (Block 11): Air Hockey mit Power-ups. Ersetzt DLRUN.hockey (Original Zeile ~4213), Spiellogik sonst gleich. 3 Power-ups pro Spiel (je eins: kleiner Pu |
| `v162` | 7405 | v162 CSS (Block 12, 09.12.): Linien nachfahren, Schere Stein Papier, Perfekter Kreis |
| `v162js` | 7418 | v162js (Block 12, 09.12.) |
| `v163` | 7438 | v163 CSS (Block 13): Zeitgefuehl roter Countdown, Drei gewinnt aufgeraeumt + Dreh-Knopf |
| `v163js` | 7452 | v163js (Block 13): Zeitgefuehl, Drei gewinnt, Armdruecken |
| `v164` | 7491 | v164 CSS (Block 14): Flaggen + Hauptstädte – jeder hat seinen Spielstand rechts neben der Flagge, Flagge nah an der Mitte, hochkant „Keine Ahnung“ + „Gleichz |
| `v164js` | 7507 | v164js (Block 14) |
| `v165` | 7555 | v165 CSS (Block 15): Old Nick + Ass ziehen |
| `v165js` | 7577 | v165js (Block 15): Old Nick + Ass ziehen |
| `v166` | 7607 | v166 CSS (Block 16, 09.12.): Busfahren-Ablauf – Symbol-Legende, Pyramide gleitet rein, Gluecksrad bei Gleichstand, Schluecke-Zahl mittig |
| `v166js` | 7633 | v166js (Block 16, 09.12.): Busfahren-Ablauf |
| `v167` | 7689 | v167 CSS (Block 17): Busfahren-Stufen aufgeräumt |
| `v167js` | 7708 | v167js (Block 17): Busfahren-Stufen aufgeräumt Nur noch die Frage zwischen Karten und Buttons, neue Button-Farben, Stufe 3 mit Pfeilen, nach richtiger Ant |
| `v168` | 7746 | v168 (Block 18, 09.12.): Pferderennen – Hinderniskarten mit Abstand + Farbwechsel-Rand, Karten leuchten bunt, Online-Modus |
| `v168js` | 7785 | ===== v168 (Block 18, 09.12.): Pferderennen – Online-Modus (Raum erstellen/beitreten, jeder setzt am eigenen Handy, reihum aufdecken) ===== |
| `v169` | 7968 | v169 CSS (Block 19, 09.12.): Wer würde eher, Boom, Circle, Schätzfragen |
| `v169js` | 7978 | v169js (Block 19, 09.12.) |
| `v170` | 8044 | v170 CSS (Block 20): Emoji-Raten online – Hinweise unter den Emojis, kurzer Chat, Tastatur |
| `v170js` | 8062 | v170js (Block 20): Emoji-Raten online - Text „Raum erstellen“ (Emoji-Raten + Sekunden schätzen) - Hinweise: erst 10 s nachdenken, dann alle 3 s ein Hinwei |
| `v171` | 8126 | v171 CSS (Block 21): Sekunden schaetzen – Lobby, Ergebnis |
| `v171js` | 8145 | v171js (Block 21): Sekunden schaetzen – grosser Knopf zeigt „Start“ (gruen) bzw. „Stopp“ (rot) |
| `v172` | 8152 | v172 (Block 23): Einstellungen – Profil-Karte mit Verlauf+Blasen, Premium in Gold mit Glanz, gelbe Schalter mit Plopp, Icons mit Glanz+Hüpfen, Glas-Look, farbig |
| `v172js` | 8211 | v172js (Block 23): Einstellungen – Fußzeile, Einblenden beim Öffnen, Hüpfen/Wackeln/Wellen beim Antippen, Plopp der Schalter |
| `v173` | 8228 | v173 (Block 24): Pferderennen in den Cover-Farben (Pink, Titel Neongrün) wie die anderen Spiele |
| `v173js` | 8234 | v173js (Block 24): keine Gratis-Woche mehr – Werbung ab dem ersten Start, werbefrei nur per Kauf (2,99 EUR). Siehe DAYS=0 in v137js. |
| `v174` | 8237 | v174 CSS (Block 25, 10.12.): Duelle – Dreh-Knopf neben dem Fragezeichen, VS-Kachel einzeilig über Start, „Muss nicht“-Oval ohne zweites Oval, Prozent bei Lin |
| `v174js` | 8255 | v174js (Block 25, 10.12.): Duelle – kurze Erklärungen (nur ein Satz), Dreh-Knopf neben dem „?“, VS-Kachel einzeilig, Flaggen/Hauptstädte: Lösung verkleinert |
| `v175` | 8297 | v175 CSS (Block 26, 10.12.): Busfahren-Karten mit Regenbogen-Rand, Emoji-Raten mit LED-Lichterkette am Rand, Emoji-Cover ohne Zusatz-Zoom, Hinweise |
| `v175js` | 8324 | v175js (Block 26, 10.12.): - Busfahren: Glücksrad bekommt die Namen aller Busfahrer-Kandidaten vom Host mit (bd.nm), falls ein Handy einen Namen nicht kennt |
| `v176` | 8508 | v176 (Block 27, 10.12.): Emoji-Raten-Kachel mit dem normalen Neon-Rand wie alle Kacheln (v150), nur in Violett, ohne Animation |
| `v177` | 8513 | v177 (Block 28, 16.12.): Startseite – TrinkFest-Logo mit Neon-Glühen + leichtem Flackern, Schnee hinter den Kacheln, Duell-Cover (Schwerter ganz sichtbar; Herz |
| `v177js` | 8535 | v177js (Block 28, 16.12.): Schnee auf der Startseite – 36 Flocken in #sn177 als erstes Kind von .hub (liegt damit hinter Logo und Kacheln). Pausiert, solange ei |
| `v178` | 8553 | – |
| `v178js` | 8554 | – |
| `v179` | 8557 | – |
| `v179js` | 8558 | – |
| `v180` | 8561 | – |
| `v180js` | 8562 | – |
| `v181` | 8565 | – |
| `v181js` | 8566 | – |
| `v182` | 8569 | – |
| `v182js` | 8570 | – |
| `v183` | 8573 | – |
| `v183js` | 8574 | – |
| `v184` | 8577 | – |
| `v184js` | 8578 | – |
| `v185` | 8581 | – |
| `v185js` | 8582 | – |
| `v186` | 8585 | – |
| `v186js` | 8586 | – |
| `v187` | 8589 | – |
| `v187js` | 8590 | – |
| `v188` | 8593 | – |
| `v188js` | 8594 | – |
| `v189` | 8597 | – |
| `v189js` | 8598 | – |

## Meistbenutzte Funktionen (vor Änderung `graphify affected` prüfen)
`skEsc()` 2525 (47×) · `dlT()` 4069 (45×) · `toast()` 2354 (27×) · `c()` 5451 (23×) · `xL()` 4870 (21×) · `bpL()` 3148 (19×) · `dlLater()` 4143 (17×) · `bpBc()` 3204 (15×) · `dlBuzz()` 4141 (14×) · `plBtn()` 4840 (12×) · `plNames()` 4839 (12×) · `sqSet()` 2981 (12×) · `tfRound()` 3470 (11×) · `sqNetInit()` 3015 (11×) · `hBc()` 3073 (11×)

# CODEMAP – Landkarte von index.html

_Automatisch erzeugt von `scripts/codemap.js` (nach jedem Commit). Nicht von Hand bearbeiten; Spiele/Bausteine in `GAMES`/`CORE` im Skript pflegen._  
_Zahlen = Zeile in `index.html`. Mehrere Zahlen = später in einem vNNN-Block überschrieben (die letzte gilt). Code lesen: `npm run -s find -- <name>`; Auswirkungen: `graphify affected "<name>" --graph analyse/graphify-out/graph.json`._

## Aufbau
- Zeilen 1–~1985: `<head>` mit CSS (alte Blöcke, ab ~1290 benannte `<style id="vNNN">`).
- Ab Zeile 1883: `<body>`, Startseite `#s0` > `#home`, danach die Spiel-Panels.
- Hauptskript (alle Spiele): Block `007-main` ab Zeile ?. Änderungen der letzten Wochen: Blöcke `vNNN` am Dateiende (siehe unten).

## Spiele
| Panel | Spiel | Präfix | Zeile Panel | Einstieg (Funktion Zeile) |
|---|---|---|---|---|
| `#gm` | Circle (Kingscup) | Kartenregeln R (Zeile 2233), flip, again | 1887 | `flip` 3385, 8529 · `again` 3391 |
| `#gm2` | Pferderennen | r… | 1892 | `rstart` 3405, 6347, 6406, 7593 · `rdraw` 3410, 6353, 7591 · `rpay` 3401 |
| `#gm3` | Old Nick | b… | 1897 | `bstart` 3431, 7237 · `bok` 3452, 6155 · `bend` 3455, 7241 |
| `#gm4` | Ass ziehen | a… | 1902 | `astart` 2262, 7252 · `adraw` 2263, 6157, 8614 · `aok` 2267 |
| `#gm5` | Zungenbrecher | z… | 1907 | `zstart` 2278, 6523 · `zgood` 2279 · `zbad` 2280 |
| `#gm6` | Emoji-Raten (online) | em…, e… | 1911 | `estart` 2294, 8398, 8405 · `eflip` 2293 · `emHostGo` 2315 · `emJoinGo` 2317 |
| `#gm7` | Sekundenschätzen | s…, sk… | 1925 | `sstart` 2411, 5683 |
| `#gm8` | Tick Tac Boom | bx… | 1928 | `bxstart` 2441 · `bxnext` 2442, 7651 · `bxexp` 2470 · `bxend` 2477 |
| `#gm9` | Wer würde eher? | wr… | 1939 | `wrstart` 2490 · `wrnext` 2491, 6491, 6506, 7643, 10046 |
| `#gm10` | Kartensaufen | ks… | 1943 | `ksstart` 2506 · `ksnext` 2507 |
| `#gm13` | Schätzfragen (online/1 Handy) | sq…, h… | 2003 | `sqHostGo` 2904 · `sqJoinGo` 2907 · `sqLcGo` 2878 · `hStart` 2950, 8461 · `hNext` 2963 |
| `#gm14` | Busfahren (online) | bp… | 2015 | `bpHostGo` 3039 · `bpJoinGo` 3042 · `bpStartO` 3088 · `bpBusDraw` 3226, 6231, 7371 |
| `#gm15` | Duell (17 Minispiele in DLRUN) | dl…, DL… | 2030 | `dlPlay` 3908, 5946 · `dlEnd` 3916 · `dlAfterGame` 3995 · `dlFsCount` 3924, 7116 · `dlResV` 1765, 6112, 9328 · `dlT` 3941 |
| `#gm18` | Zufall (Glücksrad, Pickr) | zf…, pk… | – | `openZF` 9662 · `spin` 9710 · `pull` 8519 · `pkPick` 9760 |
| `#gm19` | Pass the Phone | pp… | – | `openPP` 9894, 10600 · `ppStart` 9878 · `ppDrank` 9881 · `ppBack` 9887 |
| `#gm11` | Einstellungen |  | 1948 | `view11` 2518 · `hapToggle` 4973 · `sndToggle` 5078 · `pfSave` 3732 |
| `#gm12` | Anmelden | au…, auth… | 1988 | `authEmail` 2545 · `authOAuth` 2541 · `auMode` 2539 |

**Duell-Minispiele (`DLRUN.<id>`, Zeile):** `react` 4028 · `tug` 4066 · `hockey` 4084, 6954, 9367 · `trace` 4197, 7079 · `simon` 4227 · `bomb` 4286, 5949 · `stop` 4305, 5962, 7117 · `circle` 4330, 5947 · `four` 4347, 6029, 6692, 7129 · `ttt` 4369, 8893 · `flag` 4552, 7197 · `cap` 4553, 7198, 8898 · `rps` 4561, 7087, 8882 · `arm` 4562, 6048, 7120 · `exen` 4566, 6090 · `where` 4656 · `blink` 9314

## Globale Bausteine
- **Startseite / Navigation:** `hub` 2199, 8198, 10751 · `hmDraw` 2060 · `hsGo` 2218, 9608, 9911, 10299 · `pick` 2235, 2953, 5159, 9233, 9857, 10223 · `openG` 3376 · `closeG` 3377, 8546 · `hSet` 2204 · `showHelp` 3259, 8550, 9256
- **Modus Party/Normal:** `setMode` 2063 · `tfSw` 5090 · `modeBanks` 3688 · `refreshText` 3718
- **Sprache DE/EN:** `I18N` 3467 · `dlT` 3941
- **Spieler (global):** `PLY` 4703 · `plBtn` 4711 · `plxH` 4878 · `plxOpen` 4891 · `plxBuild` 4881, 5378 · `plxClose` 4899, 9667
- **Ton / Vibration / Stimme:** `TFSnd` 5066 · `TFS` 5075 · `TFH` 4968 · `tfVoice` 5112 · `tfVoiceN` 5113, 5259 · `tfBeep` 5258
- **Hilfen:** `toast` 2231 · `skEsc` 2402 · `fit` 1492, 3459, 4809, 6399, 8531, 8840, 9061, 9643, 9866, 10203, 10230, 10444, 10591, 10835
- **Premium / Werbung:** `openPW` 3273 · `proDraw` 3271, 5507

## Änderungsblöcke (vNNN, neueste unten)
| Block | Zeile | Inhalt |
|---|---|---|
| `v97` | 1121 | – |
| `v98` | 1121 | – |
| `v101` | 1144 | Startseiten: Inhalt vertikal mittig, etwas tiefer; Beschreibung gross |
| `v102` | 1175 | – |
| `v103` | 1179 | – |
| `v106` | 1179 | – |
| `v109` | 1188 | – |
| `v110` | 1211 | – |
| `v111` | 1250 | Kacheln: Feedback beim Antippen sofort (100 ms), beim Loslassen kritisch gedämpfte Rückkehr |
| `v112` | 1292 | Seiten (Spiele, Einstellungen, Anmelden): iOS-Kurve, Ausfahren etwas schneller als Einfahren |
| `v113` | 1319 | Einstellungen / Rechtliches: Zeilen mit sofortigem Druck, weicher Rückkehr; Gruppen mit Tiefe; Typografie |
| `v114` | 1361 | Knöpfe in allen Spielen: Druck sofort (100 ms), weiche Rückkehr; Tiefe durch Lichtkante |
| `v115` | 1393 | Ansichtswechsel (Anleitung, Runden, Auslosung, Tipp, Karte, Gewinner, Endstand): sanftes Einblenden, nur Opacity |
| `v116` | 1407 | Raumcode: Ziffern tabellarisch, ruhiger Glanz; Beschriftung leicht gesperrt (kleine Schrift) |
| `v117` | 1419 | Start: bis die Startseite steht, laufen keine Animationen und Übergänge |
| `v117js` | 1433 | – |
| `v118` | 1439 | – |
| `v119` | 1446 | 1 Duell: keine Bewegung im Hintergrund (Deko-Schicht aus) |
| `v119js` | 1476 | – |
| `v120` | 1479 | lange Namen: Kopfzeilen und Namensfelder |
| `v120js` | 1488 | – |
| `v121` | 1544 | (4) lange Wörter umbrechen |
| `v121js` | 1559 | – |
| `v122` | 1601 | (1) Paywall |
| `v123` | 1618 | Vollbild-Ergebnis im Duell (ueber dem Spiel, undurchsichtig) |
| `v123js` | 1697 | – |
| `v124` | 1787 | – |
| `v125` | 1790 | ===== (1) Spielerliste auf der Startseite ===== |
| `v126` | 1846 | – |
| `v127` | 1850 | – |
| `v128` | 1857 | – |
| `v129` | 1861 | – |
| `v130` | 1865 | – |
| `v131` | 1871 | – |
| `v132` | 1876 | – |
| `v98js` | 4753 | ===== v98: Rechtliches, Meine Daten, Hinweis ab 18, Barrierefreiheit ===== |
| `v103js` | 4809 | – |
| `v109js` | 4810 | – |
| `v110js` | 4837 | – |
| `v111js` | 4847 | – |
| `v113js` | 4853 | – |
| `v125js` | 4858 | – |
| `v127js` | 4930 | – |
| `v128js` | 5014 | – |
| `v129js` | 5026 | – |
| `v131js` | 5084 | Regler Party/Normal: erst der Schieber, dann (nach der Bewegung) der eigentliche Moduswechsel |
| `v132js` | 5102 | Ansager-Stimme fuer den Duell-Countdown (Kokoro-82M, Apache 2.0) |
| `v133` | 5118 | Start-Animation beim Öffnen (Prototyp vom 19.11.): Bühne 390×844, per JS eingepasst |
| `v133js` | 5146 | Start-Animation: nur beim Kaltstart (einmal je Laden der Seite), ca. 3 s, Tippen überspringt |
| `v134js` | 5243 | Duell-Countdown: statt Ansager "Three, two, one, go" drei gleiche Piepser bei 3-2-1, bei LOS kein Ton (Timon 19.11.) |
| `v135` | 5262 | Circle: Königs-Zähler „👑 0/4“ über dem Kartenkreis statt oben rechts im Kopf (Platz im Kopf bleibt, damit nichts verrutscht) |
| `v135js` | 5268 | – |
| `v136` | 5277 | v136 (Block 1, 20.11.): Scroll-Balken weg, Dreh-Knopf mittig und unter dem Fragezeichen, Suche weg, Zurueck-Abfrage, Muenzwurf, Siegerpodest |
| `v136js` | 5353 | – |
| `v137` | 5466 | ===== v137 (Block 2, 20.11.): Gratis-Woche sichtbar machen ===== |
| `v137js` | 5472 | ===== v137 (Block 2, 20.11.): Werbefrei 2,99 EUR, erste Woche gratis, etwas mehr Werbung ===== |
| `v138` | 5531 | v138 (Block 3, 21.11.): Schaetzfragen, Sekundenschaetzen, Emoji-Raten |
| `v138js` | 5583 | ===== v138 (Block 3, 21.11.): Schaetzfragen (Rang statt Abstand, krass daneben, Tastatur), Sekundenschaetzen (neue Regeln + online), Emoji-Raten (auch Trinkspie |
| `v139` | 5837 | v139 (Block 4, 21.11.): Duelle Teil 1 – kurze Erklärungen mit Schlagwörtern, kein Scrollen, größere Zeichenfelder, Boom wie im normalen Boom, Zeitgefühl neu |
| `v139js` | 5903 | ===== v139 (Block 4, 21.11.): Duelle Teil 1 ===== |
| `v140` | 6003 | v140 (Block 5a, 21.11.): Duelle Teil 2 – Drei gewinnt (blau/rot, direkt tippen, Boden), Flaggen/Hauptstädte (feste Anordnung), Armdrücken (Bereit + Countdown) |
| `v140js` | 6025 | ===== v140 (Block 5a, 21.11.): Duelle Teil 2 ===== |
| `v141` | 6060 | v141 (Block 5b, 21.11.): Wo liegt das (Karte), Trink-Duell (Bereit-Screen, Rundenende, Wetten, Überspringen) |
| `v141js` | 6083 | ===== v141 (Block 5b, 21.11.): Duelle Teil 2, zweite Hälfte ===== |
| `v142` | 6115 | v142 (Block 6a, 21.11.): Old Nick + Ass ziehen |
| `v142js` | 6146 | ===== v142 (Block 6a, 21.11.): Old Nick + Ass ziehen ===== |
| `v143` | 6160 | v143 (Block 6b, 21.11.): Busfahren |
| `v143js` | 6189 | ===== v143 (Block 6b, 21.11.): Busfahren ===== |
| `v144` | 6258 | v144 (Block 7, 21.11.): Pferderennen im Rennbahn-Look |
| `v144js` | 6319 | ===== v144 (Block 7, 21.11.): Pferderennen – Rennbahn-Look, Pferde, Tafel oben, kein Cooldown ===== |
| `v145` | 6375 | v145 (Block 7 Nachtrag, 21.11.): Pferderennen ohne Scrollen |
| `v145js` | 6394 | ===== v145 (Block 7 Nachtrag, 21.11.): Pferderennen ohne Scrollen – kompaktes Setup, Rennen passt sich der Höhe an ===== |
| `v146` | 6413 | v146 (Block 7 Nachtrag 2, 21.11.): Karte mittig unter der Bahn, Namen immer einzeilig |
| `v146js` | 6421 | ===== v146: Namen im Pferderennen passen die Schrift an, statt umzubrechen ===== |
| `v147` | 6428 | v147 (21.11.): Duell-Wetten – Name des Tippenden sichtbar (statt nur Farbe) |
| `v147js` | 6433 | ===== v147 (21.11.): Duell-Wetten – lange Namen verkleinern statt abschneiden ===== |
| `v148` | 6437 | v148 (Block 8, 21.11.): Party-Spiele – Wer würde eher, Boom, Zungenbrecher |
| `v148js` | 6481 | ===== v148 (Block 8, 21.11.): Wer würde eher (Getrunken → Weiter, Animation), Boom (Name, alle Kategorien, ohne Scrollen), Zungenbrecher (Karte umdrehen, 2 s, m |
| `v157` | 6560 | – |
| `v150` | 6561 | v150 (22.11.): Startseiten-Karten mit Neon-Rahmen in der Hintergrundfarbe des Covers; alter goldener Bildrand weggeschnitten |
| `v150js` | 6569 | v150: Rahmenfarbe = Hintergrundfarbe des Covers (aus dem Bild gelesen, zwischengespeichert) |
| `v151` | 6575 | v151 (26.11.): nur noch Party-Modus (Schalter weg), violetter Hintergrund mit Gold als Komplementaerfarbe, untere Leiste als schmale Pille |
| `v151js` | 6594 | v151: Normal-Modus entfernt - App laeuft immer im Party-Modus |
| `v152` | 6597 | v152 (26.11.): untere Leiste duenner, Knoepfe mittig (alte feste Hoehe 36px und margin-top 10px aufgehoben), kein Durchschimmern der Cover ueber der Leiste |
| `v153` | 6604 | v153 (27.11.): Spieleliste unten per Maske ausblenden statt Overlay (iPhone zeigte duenne Linie mit Covern an der Kante); Leiste mittig zwischen Liste und Bilds |
| `v154` | 6609 | v154 (27.11.): Profil-Koepfe ganz im Kreis; Start-Animation Bier fuellt den Bildschirm |
| `v154js` | 6622 | v154 (27.11.): neue Start-Animation: Bier füllt den Bildschirm von unten nach oben, dann geht die App auf. Ersetzt v133js (dort per return abgeschaltet). Tippen |
| `v155` | 6670 | v155 (27.11.): Hintergrund der Bier-Animation als eigene Ebene, damit der Schriftzug beim Ausblenden sichtbar bleibt |
| `v156` | 6675 | v156 (27.11.): Profil-Koepfe exakt mittig, auch in Safari/WebKit (Bild absolut auf den Kreis gelegt statt im Knopf-Inhalt) |
| `v157` | 6679 | v157: Drei gewinnt - grosse Anzeige, wer dran ist |
| `v157js` | 6684 | ===== v157: Drei gewinnt (Tippen auf das Brett klappt, grosse Anzeige) + Wo liegt (nie dasselbe Land) ===== |
| `v158` | 6704 | v158 (09.12.): untere Leiste dicker, breiter und hoeher (weg vom iOS-Home-Balken); Boom-Kategorien passen in ihre Box |
| `v158js` | 6710 | v158: Englisch zeigt vorerst die deutschen Cover (neue englische folgen) |
| `v159` | 6715 | v159 CSS (Block 9, 10.12.): Duelle – Countdown weiss mit Umrandung in Spielerfarbe, ohne "Spiel startet in"; Minispiel-Auswahl ohne Scrollen |
| `v159js` | 6730 | v159js (Block 9, 10.12.): Werbung nur in ruhigen Momenten, Trink-Duell oefter, Countdown-Farben, Auswahl ohne Scrollen, Runden-Bildschirm aufgeraeumt |
| `v160` | 6828 | v160 (Block 10, 09.12.): Duelle Optik |
| `v160js` | 6890 | v160js (Block 10, 09.12.): Duelle Optik – VS als Split-Screen, Erklaerung mit wandernder Kachel, Siegerbloecke mit Rahmen, Dreh-Knopf |
| `v161` | 6948 | v161 CSS (Block 11) |
| `v161js` | 6950 | v161js (Block 11): Air Hockey mit Power-ups. Ersetzt DLRUN.hockey (Original Zeile ~4213), Spiellogik sonst gleich. 3 Power-ups pro Spiel (je eins: kleiner Pu |
| `v162` | 7059 | v162 CSS (Block 12, 09.12.): Linien nachfahren, Schere Stein Papier, Perfekter Kreis |
| `v162js` | 7072 | v162js (Block 12, 09.12.) |
| `v163` | 7092 | v163 CSS (Block 13): Zeitgefuehl roter Countdown, Drei gewinnt aufgeraeumt + Dreh-Knopf |
| `v163js` | 7106 | v163js (Block 13): Zeitgefuehl, Drei gewinnt, Armdruecken |
| `v164` | 7145 | v164 CSS (Block 14): Flaggen + Hauptstädte – jeder hat seinen Spielstand rechts neben der Flagge, Flagge nah an der Mitte, hochkant „Keine Ahnung“ + „Gleichz |
| `v164js` | 7161 | v164js (Block 14) |
| `v165` | 7209 | v165 CSS (Block 15): Old Nick + Ass ziehen |
| `v165js` | 7231 | v165js (Block 15): Old Nick + Ass ziehen |
| `v166` | 7261 | v166 CSS (Block 16, 09.12.): Busfahren-Ablauf – Symbol-Legende, Pyramide gleitet rein, Gluecksrad bei Gleichstand, Schluecke-Zahl mittig |
| `v166js` | 7287 | v166js (Block 16, 09.12.): Busfahren-Ablauf |
| `v167` | 7343 | v167 CSS (Block 17): Busfahren-Stufen aufgeräumt |
| `v167js` | 7362 | v167js (Block 17): Busfahren-Stufen aufgeräumt Nur noch die Frage zwischen Karten und Buttons, neue Button-Farben, Stufe 3 mit Pfeilen, nach richtiger Ant |
| `v168` | 7400 | v168 (Block 18, 09.12.): Pferderennen – Hinderniskarten mit Abstand + Farbwechsel-Rand, Karten leuchten bunt, Online-Modus |
| `v168js` | 7439 | ===== v168 (Block 18, 09.12.): Pferderennen – Online-Modus (Raum erstellen/beitreten, jeder setzt am eigenen Handy, reihum aufdecken) ===== |
| `v169` | 7622 | v169 CSS (Block 19, 09.12.): Wer würde eher, Boom, Circle, Schätzfragen |
| `v169js` | 7632 | v169js (Block 19, 09.12.) |
| `v170` | 7698 | v170 CSS (Block 20): Emoji-Raten online – Hinweise unter den Emojis, kurzer Chat, Tastatur |
| `v170js` | 7716 | v170js (Block 20): Emoji-Raten online - Text „Raum erstellen“ (Emoji-Raten + Sekunden schätzen) - Hinweise: erst 10 s nachdenken, dann alle 3 s ein Hinwei |
| `v171` | 7780 | v171 CSS (Block 21): Sekunden schaetzen – Lobby, Ergebnis |
| `v171js` | 7799 | v171js (Block 21): Sekunden schaetzen – grosser Knopf zeigt „Start“ (gruen) bzw. „Stopp“ (rot) |
| `v172` | 7806 | v172 (Block 23): Einstellungen – Profil-Karte mit Verlauf+Blasen, Premium in Gold mit Glanz, gelbe Schalter mit Plopp, Icons mit Glanz+Hüpfen, Glas-Look, farbig |
| `v172js` | 7865 | v172js (Block 23): Einstellungen – Fußzeile, Einblenden beim Öffnen, Hüpfen/Wackeln/Wellen beim Antippen, Plopp der Schalter |
| `v173` | 7882 | v173 (Block 24): Pferderennen in den Cover-Farben (Pink, Titel Neongrün) wie die anderen Spiele |
| `v173js` | 7888 | v173js (Block 24): keine Gratis-Woche mehr – Werbung ab dem ersten Start, werbefrei nur per Kauf (2,99 EUR). Siehe DAYS=0 in v137js. |
| `v174` | 7891 | v174 CSS (Block 25, 10.12.): Duelle – Dreh-Knopf neben dem Fragezeichen, VS-Kachel einzeilig über Start, „Muss nicht“-Oval ohne zweites Oval, Prozent bei Lin |
| `v174js` | 7909 | v174js (Block 25, 10.12.): Duelle – kurze Erklärungen (nur ein Satz), Dreh-Knopf neben dem „?“, VS-Kachel einzeilig, Flaggen/Hauptstädte: Lösung verkleinert |
| `v175` | 7951 | v175 CSS (Block 26, 10.12.): Busfahren-Karten mit Regenbogen-Rand, Emoji-Raten mit LED-Lichterkette am Rand, Emoji-Cover ohne Zusatz-Zoom, Hinweise |
| `v175js` | 7978 | v175js (Block 26, 10.12.): - Busfahren: Glücksrad bekommt die Namen aller Busfahrer-Kandidaten vom Host mit (bd.nm), falls ein Handy einen Namen nicht kennt |
| `v176` | 8163 | v176 (Block 27, 10.12.): Emoji-Raten-Kachel mit dem normalen Neon-Rand wie alle Kacheln (v150), nur in Violett, ohne Animation |
| `v177` | 8168 | v177 (Block 28, 16.12.): Startseite – TrinkFest-Logo mit Neon-Glühen + leichtem Flackern, Schnee hinter den Kacheln, Duell-Cover (Schwerter ganz sichtbar; Herz |
| `v177js` | 8190 | v177js (Block 28, 16.12.): Schnee auf der Startseite – 36 Flocken in #sn177 als erstes Kind von .hub (liegt damit hinter Logo und Kacheln). Pausiert, solange ei |
| `v178` | 8208 | v178 (Block 29, 16.12.): Startseite ohne untere Leiste; Favoriten-Kachel (Herz + Zahl) links neben dem Zahnrad, nur sichtbar mit Favoriten |
| `v178js` | 8231 | v178js (Block 29, 16.12.): untere Leiste weg (CSS). Favoriten-Kachel #hFk vor dem Zahnrad: Zahl = Anzahl Favoriten, unsichtbar ohne Favoriten. Erster Favorit |
| `v179` | 8286 | v179 (Block 30): Kopfleiste im Spiel – ?-Knopf und Dreh-Knopf |
| `v179js` | 8294 | v179 (Block 30): ausführlichere Spielregeln für Emoji-Raten, Sekunden schätzen, Zungenbrecher |
| `v180` | 8353 | v180 (Block 31, 16.12.): Sekunden schaetzen online – Start/Stopp auf dem Knopf; Aufloesung nicht unter der Kamera, Zurueck-Knopf statt Exit |
| `v180js` | 8363 | ===== v180 (Block 31, 16.12.): Online-Lobbys mit Profilbildern, Sekunden schaetzen ===== |
| `v181` | 8377 | v181 (Block 32): Kategorie-Menüs |
| `v181js` | 8385 | v181 (Block 32): englische Namen der umbenannten Boom-Kategorien |
| `v182` | 8411 | v182 (Block 33): Schätzfragen - Kategorien blau, ohne Erklärtexte |
| `v182js` | 8417 | v182js (Block 33): neue Kategorien + Drink-Fragen. Im Normal-Modus gibt es keine Drink-Fragen. |
| `v183` | 8466 | v183 (Block 34, 16.12.): Circle – chaotischer Kreis, gezogene Karte fliegt auf einen Stapel, Kreis aufbrechen = Kingscup |
| `v183js` | 8487 | – |
| `v184` | 8559 | v184 (Block 35): Old Nick + Ass ziehen |
| `v184js` | 8586 | v184js (Block 35): Old Nick + Ass ziehen |
| `v185` | 8623 | v185 CSS (Block 36, 16.12.): Busfahren – eine Seite (Pyramide, eigene Karten, Spieler), Warte-Hinweis, Übersicht vor dem Busfahrer, Legende beim Merken weg |
| `v185js` | 8658 | v185js (Block 36, 16.12.): Busfahren - Pyramide, eigene Karten und Spieler auf einer Seite (keine Reiter, kein Verlauf) - Schlücke sofort verteilen (Fenst |
| `v186` | 8768 | v186 (Block 37): Pferderennen – erstes Menü wie bei den anderen Online-Spielen (Raum erstellen / Raum beitreten / Auf einem Handy spielen), danach Setzen |
| `v186js` | 8771 | ===== v186 (Block 37): Pferderennen – Online-Start zuerst: „Raum erstellen“ / „Raum beitreten“ / „Auf einem Handy spielen“, erst danach das Setzen ===== |
| `v187` | 8793 | v187 (Block 38): Duelle – Wett-Bildschirm, ausgeschriebene Namen, weiches Leuchten unter Start |
| `v187js` | 8830 | v187js (Block 38) |
| `v188` | 8860 | v188 CSS (Block 39): Duell-Minispiele |
| `v188js` | 8879 | v188js (Block 39) |
| `v216` | 8903 | v216 (Block 40, 21.12.2026): Duell-Auslosung als Slotmaschine („Duell-Automat“). Maße im Automaten = Entwurf 3-slot.html (368×494), per JS skaliert. |
| `v216js` | 8956 | v216js (Block 40, 21.12.2026): Duell-Auslosung als Slotmaschine. Ersetzt den Einstieg in die VS-Phase: dlDuel (v160) wird gemerkt; neues dlDuel zeigt erst de |
| `v190` | 9050 | v190 (Block 41, 16.12.2026): Namen nicht mehr mit „…“ abschneiden, sondern umbrechen/verkleinern (v190js). Duell-Ergebnis „bekommt N Strafpunkte“ bricht um. |
| `v190js` | 9059 | v190js (Block 41): Text, der nicht in seine Kachel passt, wird verkleinert (bis 45 %, nicht unter 7 px). |
| `v191` | 9079 | v191 (Block 42): Pferderennen-? im Menü; Emoji-Raten „an einem Handy“ ohne Scrollen |
| `v191js` | 9120 | v191 (Block 42): Zurück-Abfrage nur während einer laufenden Runde (Sekunden schätzen, Pferderennen); Emoji-Raten ohne Scrollen |
| `v192` | 9153 | v192 (Block 43): Schätzfragen auf einem Handy (Spieler + Kategorien auf einer Seite, Anzahl blau), Busfahren 5-s-Sperre |
| `v192js` | 9161 | v192js (Block 43) - Schätzfragen „Auf einem Handy spielen“: ohne eigene Spielerseite (q-lc) direkt in die Lobby; oben der Spieler-Knopf - Busfahren: nach |
| `v193` | 9200 | v193 (Block 44, 18.12.): Circle – dichterer Kreis (weniger Stellen, an denen er aufgeht), Kreis gebrochen = Spielende |
| `v193js` | 9205 | v193js (Block 44): Circle – Karten quer und enger um den Becher (Radius 68 statt 85), dadurch berührt jede Karte mehrere Nachbarn und keine einzelne Karte öf |
| `v194` | 9261 | v194 (Block 45): Ass ziehen – Stapel etwas kleiner, Rand frei fürs Leuchten |
| `v194js` | 9269 | v194js (Block 45): Old Nick – nach „Weiterspielen“ wird nach jeder richtigen Karte wieder gefragt |
| `v195` | 9281 | v195 (Block 46): Duelle – Blinzel-Verbot, „Setzt auf den Sieger“ direkt unter der VS-Kachel, weiches Leuchten unter „Tipps stehen“ |
| `v195js` | 9296 | v195js (Block 46): Duell-Minispiel „Blinzel-Verbot“ (in echt), Verlierer trinkt 3 Schlücke |
| `v196` | 9352 | Block 47 (v196): Duell-Minispiele |
| `v196js` | 9363 | v196js (Block 47): Duell-Minispiele |
| `v197` | 9490 | v197 (Block 48, 18.12.2026): neues Spiel „Zufall“ (#gm18) – Glücksrad, Pickr (Slot-Maschine seit v199 entfernt). Alles auf #gm18 begrenzt. |
| `v197js` | 9587 | v197js (Block 48, 18.12.2026): neues Spiel „Zufall“ (#gm18) mit drei Modi, oben umschaltbar: Glücksrad (Spielernamen oder eigene Felder), Pickr (alle Finger |
| `v198` | 9776 | v198 (Block 49): Pass the Phone (#gm19) – Pink/Magenta, Aufbau wie Wer würde eher |
| `v198js` | 9799 | v198js (Block 49, 18.12.2026): neues Spiel „Pass the Phone“ – Panel #gm19, Spiel-Nr. 19 (G/GEN/CVB/HMS/HBO/HALLA/HR). Aufbau wie „Wer würde eher“ (#gm9, nur |
| `v199` | 9919 | v200 (20.12.2026): Zufall-Cover mit pinker Schrift, EN-Cover „RANDOM“ (Bilder in CV_DE/CV_EN, v197js). |
| `v201` | 9927 | v202 (20.12.2026): Zufall-Cover = Timons neues Bild, EN „RANDOM“ im selben Look (CV_DE/CV_EN, v197js). |
| `v201js` | 9941 | v201js: Hintergrund von „Zufall“ in Cover-Türkis (palSet liest GCOL beim Öffnen) |
| `v203` | 9945 | v203 (20.12.2026): Zufall ohne Umschalt-Leiste/Stift/Drehen-Knopf (Rad antippen), Umschalter Spieler/Eigene Felder mittig und gleich breit, Pickr-Symbol Handy |
| `v204` | 9953 | v204 (20.12.2026): Pickr-Hinweis mit Handy-Symbol statt ☝️ |
| `v205` | 9957 | v205 (20.12.2026): Stabilität – geschlossene Spiel-Seiten nach dem Wegfahren unsichtbar (werden nicht mehr gezeichnet), ihre Animationen ruhen; Startseite ruht, |
| `v205js` | 9965 | v205js: Absturz-Erkennung + zurück ins Spiel. iOS beendet bei Speichermangel die Web-Ansicht, Capacitor lädt sie neu. Herzschlag alle 5 s in localStorage (tf |
| `v208` | 10013 | v208 (21.12.2026): Wer würde eher – Fragetext bleibt auf der Karte (Fallback für ältere iPhones ohne overflow-wrap:anywhere) |
| `v208js` | 10017 | v208js (21.12.2026): Wer würde eher – englische Übersetzungen der Fragen, keine Wiederholung über Neustarts, Schrift schrumpft, bis jedes Wort ganz auf der K |
| `v210` | 10052 | v210 (21.12.2026): Wahrheit oder Pflicht (#gm20) – Neon-Nacht: Wahrheit blau/violett, Pflicht pink/orange |
| `v210js` | 10140 | v210js (21.12.2026): „Wahrheit oder Pflicht“ – Panel #gm20, Spiel-Nr. 20 (ersetzt v207js). Wahrheit/Pflicht wählen → MACH ES (1 Schluck verteilen) oder DOPPE |
| `v212` | 10306 | v212 (21.12.2026): Wahrheit oder Pflicht – ohne „Wähle eine Karte“, Kette der Verdoppler unter der Schluck-Leiste |
| `v214` | 10325 | v214 (21.12.2026): Zufall im Spiel – kein Titel/„?“, Umschalter Spieler/Eigene Felder oben mittig, Dreh-Knopf rechts, Deko nicht hinter der Kopfzeile |
| `v214js` | 10338 | v214js (21.12.2026): Zufall – Umschalter Spieler/Eigene Felder aus der Spielfläche in die Kopfzeile (mittig) holen. Wird am Ende von wheelBuild/pkBuild (v197 |
| `v215` | 10345 | v215 (21.12.2026): Wahrheit oder Pflicht – Titel einzeilig auf Höhe des Zurück-Knopfs, „?“ nie dahinter |
| `v217` | 10351 | v217 (21.12.2026): Duell-Rundenergebnis – Stufe 4 der Verdichtung (dlfit4, nur wenn Stufe 1–3 nicht reichen) |
| `v217js` | 10357 | v217js (21.12.2026): dlFitV um Stufe 4 für das Rundenergebnis erweitern. Bleibt es dann noch zu lang, Stufe 4 wieder weg (Text bricht dann wie bisher um). |
| `v218` | 10365 | v218 (21.12.2026): Duell-Auslosung als Boxring („Ringsprecher“). Bühne 390×560 (Entwurf docs/vs-entwuerfe Nr. 4), per JS skaliert. |
| `v218js` | 10409 | v218js (21.12.2026): Duell-Auslosung als Boxring („Ringsprecher“, ohne Ansage am Anfang). Ersetzt dlDuel aus v216 (Slotmaschine) und den Split-Screen aus v16 |
| `v219` | 10518 | v219 (21.12.2026): Duell-Countdown – Umrandung in Spielerfarbe aus Schatten statt -webkit-text-stroke (Safari/iPhone zeigte den Rand aus v159 nicht) |
| `v220` | 10524 | v220 (21.12.2026): VS-Animation – Lichtschein hinter den Namen als weicher Schatten statt filter:blur (Safari/iPhone zeichnete den Weichzeichner nur im Rechteck |
| `v221` | 10530 | v221 (21.12.2026): Zufall – Kopfzeile/Spielfläche richten sich nach dem Zurück-Knopf (--zt/--zb aus zfTop, wandert mit der Notch): Umschalter auf seiner Höhe, R |
| `v221js` | 10538 | v221js: Lage des Zurück-Knopfs messen (aufgerufen in layout/pkBuild, v197js) |
| `v222` | 10542 | v222 (21.12.2026): Pass the Phone + Wer würde eher im Wahrheit-oder-Pflicht-Stil, Farben vom Cover |
| `v222js` | 10579 | v222js (21.12.2026): gemeinsamer Titel für #gm9 (Wer würde eher?) und #gm19 (Pass the Phone): einzeilig, max. 22 px, symmetrisch ab 16 px, sonst zwischen Zur |
| `v223` | 10605 | v223 (21.12.2026): Zufall – Glücksrad in der Bildschirmmitte (--gh = Höhe von #gm18 aus zfTop, 8px = Abstand der Spielfläche unter --zb), Spieler-Kachel bündig |
| `v224` | 10612 | v224 (21.12.2026): Wahrheit oder Pflicht – Fragetext nie mitten im Wort umbrechen (Schrift wird stattdessen kleiner, fit() in v210js) |
| `v225` | 10616 | v225 (21.12.2026): Stromverbrauch – Leuchten nur noch per Überblendung/Farbdrehung auf ::before (macht der Grafikchip fast gratis) statt box-shadow in jedem Bil |
| `v225js` | 10656 | v225js (21.12.2026): Strom sparen. Ton: der Ton-Motor (AudioContext) lief nach dem ersten Tippen für immer. Jetzt schläft er nach 10 s ohne Ton (und sofort, |
| `v226` | 10680 | v226 (23.12.2026): Winter-Look. html.xwin = Winter (1.12.–Ende Februar): Schnee, Schneehauben, Nachtblau. html.xmas = Weihnachten (1.12.–6.1.): Lichterkette, Mü |
| `v226js` | 10727 | v226js (23.12.2026): Winter-Look nach Datum. Zum Testen in der Konsole: tfWinter('on'/'xmas'/'off'/'auto') – merkt sich localStorage tf_winter. |
| `v227` | 10762 | v227: besser lesbar, Look bleibt |
| `v231` | 10767 | v231: Lichterkette in Spielen höchstens so groß wie auf dem Handy (Muster wiederholt sich), damit der Titel frei bleibt |
| `v234` | 10776 | v234 (25.12.2026): Duell-Endstand – ganzes Feld auf einer Seite, bleibt im Duell-Rot |
| `v234js` | 10826 | v234js (25.12.2026): Duell-Endstand. st[i]: dr = alle Schlücke, bt = davon durch falsche Tipps, d = gespielte Runden, rw = gewonnene |
| `v235js` | 10856 | v235 (25.12.2026): englische Cover = deutsche Bilder mit englischem Schriftzug (Nr. = Spiel-Nr. in G). Ohne Eintrag zeigt cvg() das deutsche Cover. |

## Meistbenutzte Funktionen (vor Änderung `graphify affected` prüfen)
`skEsc()` 2402 (47×) · `dlT()` 3941 (44×) · `toast()` 2231 (27×) · `c()` 5105 (23×) · `bpL()` 3021 (19×) · `dlLater()` 4014 (16×) · `bpBc()` 3077 (15×) · `dlBuzz()` 4012 (13×) · `plBtn()` 4711 (12×) · `plNames()` 4710 (12×) · `sqSet()` 2854 (12×) · `tfRound()` 3342 (11×) · `sqNetInit()` 2888 (11×) · `pwT()` 3265 (10×) · `dlP()` 4020 (10×)

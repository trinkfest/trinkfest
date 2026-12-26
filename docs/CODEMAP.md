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
| `#gm` | Circle (Kingscup) | Kartenregeln R (Zeile 2144), flip, again | 1800 | `flip` 3232, 7926 · `again` 3238 |
| `#gm2` | Pferderennen | r… | 1805 | `rstart` 3251, 5895, 5952, 6989 · `rdraw` 5901, 6987 · `rpay` 3248 |
| `#gm3` | Old Nick | b… | 1810 | `bstart` 3272, 6633 · `bok` 5727 · `bend` 6637 |
| `#gm4` | Ass ziehen | a… | 1815 | `astart` 2171, 6648 · `adraw` 2172, 5729, 8010 · `aok` 2176 |
| `#gm5` | Zungenbrecher | z… | 1820 | `zstart` 2187, 6069 · `zgood` 2188 · `zbad` 2189 |
| `#gm6` | Emoji-Raten (online) | em…, e… | 1824 | `estart` 2203, 7794, 7801 · `eflip` 2202 · `emHostGo` 2223 · `emJoinGo` 2225 |
| `#gm7` | Sekundenschätzen | s…, sk… | 1838 | `sstart` 5255 |
| `#gm8` | Tick Tac Boom | bx… | 1841 | `bxstart` 2324 · `bxnext` 2325, 7047 · `bxexp` 2353 · `bxend` 2360 |
| `#gm9` | Wer würde eher? | wr… | 1852 | `wrstart` 2373 · `wrnext` 2374, 6037, 6052, 7039, 9339 |
| `#gm10` | Kartensaufen | ks… | 1856 | `ksstart` 2389 · `ksnext` 2390 |
| `#gm13` | Schätzfragen (online/1 Handy) | sq…, h… | 1916 | `sqHostGo` 2798 · `sqJoinGo` 2801 · `sqLcGo` 2756 · `hStart` 2844, 7857 · `hNext` 2855 |
| `#gm14` | Busfahren (online) | bp… | 1928 | `bpHostGo` 2931 · `bpJoinGo` 2934 · `bpStartO` 2980 · `bpBusDraw` 6767 |
| `#gm15` | Duell (17 Minispiele in DLRUN) | dl…, DL… | 1943 | `dlPlay` 3738, 5518 · `dlEnd` 3746 · `dlAfterGame` 3819 · `dlFsCount` 3754, 6512 · `dlResV` 1680, 5684, 8633 · `dlT` 3770 |
| `#gm18` | Zufall (Glücksrad, Pickr) | zf…, pk… | – | `openZF` 8959 · `spin` 9007 · `pull` 7916 · `pkPick` 9057 |
| `#gm19` | Pass the Phone | pp… | – | `openPP` 9191, 9893 · `ppStart` 9175 · `ppDrank` 9178 · `ppBack` 9184 |
| `#gm11` | Einstellungen |  | 1861 | `view11` 2401 · `hapToggle` 4673 · `sndToggle` 4778 · `pfSave` 3568 |
| `#gm12` | Anmelden | au…, auth… | 1901 | `authEmail` 2428 · `authOAuth` 2424 · `auMode` 2422 |

**Duell-Minispiele (`DLRUN.<id>`, Zeile):** `react` 3844 · `tug` 3882 · `trace` 3944, 6475 · `simon` 3974 · `bomb` 4033, 5521 · `circle` 4063, 5519 · `ttt` 4082, 8289 · `where` 4353 · `stop` 5534, 6513 · `four` 5601, 6237, 6525 · `arm` 5620, 6516 · `exen` 5662 · `rps` 6483, 8278 · `flag` 6593 · `cap` 6594, 8294 · `blink` 8619 · `hockey` 8672

## Globale Bausteine
- **Startseite / Navigation:** `hub` 2110, 7594, 10044 · `hmDraw` 1973 · `hsGo` 2129, 8905, 9208, 9592 · `pick` 2146, 2847, 8537, 9154, 9516 · `openG` 3223 · `closeG` 3224, 7943 · `hSet` 2115 · `showHelp` 3108, 7947, 8561
- **Modus Party/Normal:** `setMode` 1976 · `tfSw` 4790 · `modeBanks` 3524 · `refreshText` 3554
- **Sprache DE/EN:** `I18N` 3303 · `dlT` 3770
- **Spieler (global):** `PLY` 4400 · `plBtn` 4408 · `plxH` 4578 · `plxOpen` 4591 · `plxBuild` 4581, 4950 · `plxClose` 4599, 8964
- **Ton / Vibration / Stimme:** `TFSnd` 4766 · `TFS` 4775 · `TFH` 4668 · `tfVoice` 4812 · `tfVoiceN` 4833 · `tfBeep` 4832
- **Hilfen:** `toast` 2142 · `skEsc` 2298 · `fit` 1407, 3295, 4506, 5945, 7928, 8236, 8365, 8940, 9163, 9496, 9523, 9737, 9884, 10128
- **Premium / Werbung:** `openPW` 3122 · `proDraw` 3120, 5079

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
| `v98js` | 4449 | ===== v98: Rechtliches, Meine Daten, Hinweis ab 18, Barrierefreiheit ===== |
| `v103js` | 4505 | – |
| `v109js` | 4509 | – |
| `v110js` | 4536 | – |
| `v111js` | 4546 | – |
| `v113js` | 4552 | – |
| `v125js` | 4557 | – |
| `v127js` | 4630 | – |
| `v128js` | 4714 | – |
| `v129js` | 4726 | – |
| `v131js` | 4784 | Regler Party/Normal: erst der Schieber, dann (nach der Bewegung) der eigentliche Moduswechsel |
| `v132js` | 4802 | Ansager-Stimme fuer den Duell-Countdown (Kokoro-82M, Apache 2.0) |
| `v134js` | 4817 | Duell-Countdown: statt Ansager "Three, two, one, go" drei gleiche Piepser bei 3-2-1, bei LOS kein Ton (Timon 19.11.) |
| `v135` | 4836 | Circle: Königs-Zähler „👑 0/4“ über dem Kartenkreis statt oben rechts im Kopf (Platz im Kopf bleibt, damit nichts verrutscht) |
| `v135js` | 4842 | – |
| `v136` | 4851 | v136 (Block 1, 20.11.): Scroll-Balken weg, Dreh-Knopf mittig und unter dem Fragezeichen, Suche weg, Zurueck-Abfrage, Muenzwurf, Siegerpodest |
| `v136js` | 4925 | – |
| `v137` | 5038 | ===== v137 (Block 2, 20.11.): Gratis-Woche sichtbar machen ===== |
| `v137js` | 5044 | ===== v137 (Block 2, 20.11.): Werbefrei 2,99 EUR, erste Woche gratis, etwas mehr Werbung ===== |
| `v138` | 5103 | v138 (Block 3, 21.11.): Schaetzfragen, Sekundenschaetzen, Emoji-Raten |
| `v138js` | 5155 | ===== v138 (Block 3, 21.11.): Schaetzfragen (Rang statt Abstand, krass daneben, Tastatur), Sekundenschaetzen (neue Regeln + online), Emoji-Raten (auch Trinkspie |
| `v139` | 5409 | v139 (Block 4, 21.11.): Duelle Teil 1 – kurze Erklärungen mit Schlagwörtern, kein Scrollen, größere Zeichenfelder, Boom wie im normalen Boom, Zeitgefühl neu |
| `v139js` | 5475 | ===== v139 (Block 4, 21.11.): Duelle Teil 1 ===== |
| `v140` | 5575 | v140 (Block 5a, 21.11.): Duelle Teil 2 – Drei gewinnt (blau/rot, direkt tippen, Boden), Flaggen/Hauptstädte (feste Anordnung), Armdrücken (Bereit + Countdown) |
| `v140js` | 5597 | ===== v140 (Block 5a, 21.11.): Duelle Teil 2 ===== |
| `v141` | 5632 | v141 (Block 5b, 21.11.): Wo liegt das (Karte), Trink-Duell (Bereit-Screen, Rundenende, Wetten, Überspringen) |
| `v141js` | 5655 | ===== v141 (Block 5b, 21.11.): Duelle Teil 2, zweite Hälfte ===== |
| `v142` | 5687 | v142 (Block 6a, 21.11.): Old Nick + Ass ziehen |
| `v142js` | 5718 | ===== v142 (Block 6a, 21.11.): Old Nick + Ass ziehen ===== |
| `v143` | 5732 | v143 (Block 6b, 21.11.): Busfahren |
| `v143js` | 5761 | ===== v143 (Block 6b, 21.11.): Busfahren ===== |
| `v144` | 5806 | v144 (Block 7, 21.11.): Pferderennen im Rennbahn-Look |
| `v144js` | 5867 | ===== v144 (Block 7, 21.11.): Pferderennen – Rennbahn-Look, Pferde, Tafel oben, kein Cooldown ===== |
| `v145` | 5923 | v145 (Block 7 Nachtrag, 21.11.): Pferderennen ohne Scrollen |
| `v145js` | 5941 | ===== v145 (Block 7 Nachtrag, 21.11.): Pferderennen ohne Scrollen – kompaktes Setup, Rennen passt sich der Höhe an ===== |
| `v146` | 5959 | v146 (Block 7 Nachtrag 2, 21.11.): Karte mittig unter der Bahn, Namen immer einzeilig |
| `v146js` | 5967 | ===== v146: Namen im Pferderennen passen die Schrift an, statt umzubrechen ===== |
| `v147` | 5974 | v147 (21.11.): Duell-Wetten – Name des Tippenden sichtbar (statt nur Farbe) |
| `v147js` | 5979 | ===== v147 (21.11.): Duell-Wetten – lange Namen verkleinern statt abschneiden ===== |
| `v148` | 5983 | v148 (Block 8, 21.11.): Party-Spiele – Wer würde eher, Boom, Zungenbrecher |
| `v148js` | 6027 | ===== v148 (Block 8, 21.11.): Wer würde eher (Getrunken → Weiter, Animation), Boom (Name, alle Kategorien, ohne Scrollen), Zungenbrecher (Karte umdrehen, 2 s, m |
| `v157` | 6106 | – |
| `v150` | 6107 | v150 (22.11.): Startseiten-Karten mit Neon-Rahmen in der Hintergrundfarbe des Covers; alter goldener Bildrand weggeschnitten |
| `v150js` | 6115 | v150: Rahmenfarbe = Hintergrundfarbe des Covers (aus dem Bild gelesen, zwischengespeichert) |
| `v151` | 6121 | v151 (26.11.): nur noch Party-Modus (Schalter weg), violetter Hintergrund mit Gold als Komplementaerfarbe, untere Leiste als schmale Pille |
| `v151js` | 6139 | v151: Normal-Modus entfernt - App laeuft immer im Party-Modus |
| `v152` | 6142 | v152 (26.11.): untere Leiste duenner, Knoepfe mittig (alte feste Hoehe 36px und margin-top 10px aufgehoben), kein Durchschimmern der Cover ueber der Leiste |
| `v153` | 6149 | v153 (27.11.): Spieleliste unten per Maske ausblenden statt Overlay (iPhone zeigte duenne Linie mit Covern an der Kante); Leiste mittig zwischen Liste und Bilds |
| `v154` | 6154 | v154 (27.11.): Profil-Koepfe ganz im Kreis; Start-Animation Bier fuellt den Bildschirm |
| `v154js` | 6167 | v154 (27.11.): neue Start-Animation: Bier füllt den Bildschirm von unten nach oben, dann geht die App auf. Ersetzt v133js (dort per return abgeschaltet). Tippen |
| `v155` | 6215 | v155 (27.11.): Hintergrund der Bier-Animation als eigene Ebene, damit der Schriftzug beim Ausblenden sichtbar bleibt |
| `v156` | 6220 | v156 (27.11.): Profil-Koepfe exakt mittig, auch in Safari/WebKit (Bild absolut auf den Kreis gelegt statt im Knopf-Inhalt) |
| `v157` | 6224 | v157: Drei gewinnt - grosse Anzeige, wer dran ist |
| `v157js` | 6229 | ===== v157: Drei gewinnt (Tippen auf das Brett klappt, grosse Anzeige) + Wo liegt (nie dasselbe Land) ===== |
| `v158` | 6249 | v158 (09.12.): untere Leiste dicker, breiter und hoeher (weg vom iOS-Home-Balken); Boom-Kategorien passen in ihre Box |
| `v158js` | 6255 | v158: Englisch zeigt vorerst die deutschen Cover (neue englische folgen) |
| `v159` | 6260 | v159 CSS (Block 9, 10.12.): Duelle – Countdown weiss mit Umrandung in Spielerfarbe, ohne "Spiel startet in"; Minispiel-Auswahl ohne Scrollen |
| `v159js` | 6275 | v159js (Block 9, 10.12.): Werbung nur in ruhigen Momenten, Trink-Duell oefter, Countdown-Farben, Auswahl ohne Scrollen, Runden-Bildschirm aufgeraeumt |
| `v160` | 6366 | v160 (Block 10, 09.12.): Duelle Optik |
| `v160js` | 6399 | v160js (Block 10, 09.12.): Duelle Optik – VS als Split-Screen, Erklaerung mit wandernder Kachel, Siegerbloecke mit Rahmen, Dreh-Knopf |
| `v161` | 6446 | v161 CSS (Block 11) |
| `v161js` | 6448 | v161js (Block 11): Air Hockey mit Power-ups. Ersetzt DLRUN.hockey (Original Zeile ~4213), Spiellogik sonst gleich. 3 Power-ups pro Spiel (je eins: kleiner Pu |
| `v162` | 6455 | v162 CSS (Block 12, 09.12.): Linien nachfahren, Schere Stein Papier, Perfekter Kreis |
| `v162js` | 6468 | v162js (Block 12, 09.12.) |
| `v163` | 6488 | v163 CSS (Block 13): Zeitgefuehl roter Countdown, Drei gewinnt aufgeraeumt + Dreh-Knopf |
| `v163js` | 6502 | v163js (Block 13): Zeitgefuehl, Drei gewinnt, Armdruecken |
| `v164` | 6541 | v164 CSS (Block 14): Flaggen + Hauptstädte – jeder hat seinen Spielstand rechts neben der Flagge, Flagge nah an der Mitte, hochkant „Keine Ahnung“ + „Gleichz |
| `v164js` | 6557 | v164js (Block 14) |
| `v165` | 6605 | v165 CSS (Block 15): Old Nick + Ass ziehen |
| `v165js` | 6627 | v165js (Block 15): Old Nick + Ass ziehen |
| `v166` | 6657 | v166 CSS (Block 16, 09.12.): Busfahren-Ablauf – Symbol-Legende, Pyramide gleitet rein, Gluecksrad bei Gleichstand, Schluecke-Zahl mittig |
| `v166js` | 6683 | v166js (Block 16, 09.12.): Busfahren-Ablauf |
| `v167` | 6739 | v167 CSS (Block 17): Busfahren-Stufen aufgeräumt |
| `v167js` | 6758 | v167js (Block 17): Busfahren-Stufen aufgeräumt Nur noch die Frage zwischen Karten und Buttons, neue Button-Farben, Stufe 3 mit Pfeilen, nach richtiger Ant |
| `v168` | 6796 | v168 (Block 18, 09.12.): Pferderennen – Hinderniskarten mit Abstand + Farbwechsel-Rand, Karten leuchten bunt, Online-Modus |
| `v168js` | 6835 | ===== v168 (Block 18, 09.12.): Pferderennen – Online-Modus (Raum erstellen/beitreten, jeder setzt am eigenen Handy, reihum aufdecken) ===== |
| `v169` | 7018 | v169 CSS (Block 19, 09.12.): Wer würde eher, Boom, Circle, Schätzfragen |
| `v169js` | 7028 | v169js (Block 19, 09.12.) |
| `v170` | 7094 | v170 CSS (Block 20): Emoji-Raten online – Hinweise unter den Emojis, kurzer Chat, Tastatur |
| `v170js` | 7112 | v170js (Block 20): Emoji-Raten online - Text „Raum erstellen“ (Emoji-Raten + Sekunden schätzen) - Hinweise: erst 10 s nachdenken, dann alle 3 s ein Hinwei |
| `v171` | 7176 | v171 CSS (Block 21): Sekunden schaetzen – Lobby, Ergebnis |
| `v171js` | 7195 | v171js (Block 21): Sekunden schaetzen – grosser Knopf zeigt „Start“ (gruen) bzw. „Stopp“ (rot) |
| `v172` | 7202 | v172 (Block 23): Einstellungen – Profil-Karte mit Verlauf+Blasen, Premium in Gold mit Glanz, gelbe Schalter mit Plopp, Icons mit Glanz+Hüpfen, Glas-Look, farbig |
| `v172js` | 7261 | v172js (Block 23): Einstellungen – Fußzeile, Einblenden beim Öffnen, Hüpfen/Wackeln/Wellen beim Antippen, Plopp der Schalter |
| `v173` | 7278 | v173 (Block 24): Pferderennen in den Cover-Farben (Pink, Titel Neongrün) wie die anderen Spiele |
| `v173js` | 7284 | v173js (Block 24): keine Gratis-Woche mehr – Werbung ab dem ersten Start, werbefrei nur per Kauf (2,99 EUR). Siehe DAYS=0 in v137js. |
| `v174` | 7287 | v174 CSS (Block 25, 10.12.): Duelle – Dreh-Knopf neben dem Fragezeichen, VS-Kachel einzeilig über Start, „Muss nicht“-Oval ohne zweites Oval, Prozent bei Lin |
| `v174js` | 7305 | v174js (Block 25, 10.12.): Duelle – kurze Erklärungen (nur ein Satz), Dreh-Knopf neben dem „?“, VS-Kachel einzeilig, Flaggen/Hauptstädte: Lösung verkleinert |
| `v175` | 7347 | v175 CSS (Block 26, 10.12.): Busfahren-Karten mit Regenbogen-Rand, Emoji-Raten mit LED-Lichterkette am Rand, Emoji-Cover ohne Zusatz-Zoom, Hinweise |
| `v175js` | 7374 | v175js (Block 26, 10.12.): - Busfahren: Glücksrad bekommt die Namen aller Busfahrer-Kandidaten vom Host mit (bd.nm), falls ein Handy einen Namen nicht kennt |
| `v176` | 7559 | v176 (Block 27, 10.12.): Emoji-Raten-Kachel mit dem normalen Neon-Rand wie alle Kacheln (v150), nur in Violett, ohne Animation |
| `v177` | 7564 | v177 (Block 28, 16.12.): Startseite – TrinkFest-Logo mit Neon-Glühen + leichtem Flackern, Schnee hinter den Kacheln, Duell-Cover (Schwerter ganz sichtbar; Herz |
| `v177js` | 7586 | v177js (Block 28, 16.12.): Schnee auf der Startseite – 36 Flocken in #sn177 als erstes Kind von .hub (liegt damit hinter Logo und Kacheln). Pausiert, solange ei |
| `v178` | 7604 | v178 (Block 29, 16.12.): Startseite ohne untere Leiste; Favoriten-Kachel (Herz + Zahl) links neben dem Zahnrad, nur sichtbar mit Favoriten |
| `v178js` | 7627 | v178js (Block 29, 16.12.): untere Leiste weg (CSS). Favoriten-Kachel #hFk vor dem Zahnrad: Zahl = Anzahl Favoriten, unsichtbar ohne Favoriten. Erster Favorit |
| `v179` | 7682 | v179 (Block 30): Kopfleiste im Spiel – ?-Knopf und Dreh-Knopf |
| `v179js` | 7690 | v179 (Block 30): ausführlichere Spielregeln für Emoji-Raten, Sekunden schätzen, Zungenbrecher |
| `v180` | 7749 | v180 (Block 31, 16.12.): Sekunden schaetzen online – Start/Stopp auf dem Knopf; Aufloesung nicht unter der Kamera, Zurueck-Knopf statt Exit |
| `v180js` | 7759 | ===== v180 (Block 31, 16.12.): Online-Lobbys mit Profilbildern, Sekunden schaetzen ===== |
| `v181` | 7773 | v181 (Block 32): Kategorie-Menüs |
| `v181js` | 7781 | v181 (Block 32): englische Namen der umbenannten Boom-Kategorien |
| `v182` | 7807 | v182 (Block 33): Schätzfragen - Kategorien blau, ohne Erklärtexte |
| `v182js` | 7813 | v182js (Block 33): neue Kategorien + Drink-Fragen. Im Normal-Modus gibt es keine Drink-Fragen. |
| `v183` | 7862 | v183 (Block 34, 16.12.): Circle – chaotischer Kreis, gezogene Karte fliegt auf einen Stapel, Kreis aufbrechen = Kingscup |
| `v183js` | 7883 | – |
| `v184` | 7956 | v184 (Block 35): Old Nick + Ass ziehen |
| `v184js` | 7983 | v184js (Block 35): Old Nick + Ass ziehen |
| `v185` | 8019 | v185 CSS (Block 36, 16.12.): Busfahren – eine Seite (Pyramide, eigene Karten, Spieler), Warte-Hinweis, Übersicht vor dem Busfahrer, Legende beim Merken weg |
| `v185js` | 8054 | v185js (Block 36, 16.12.): Busfahren - Pyramide, eigene Karten und Spieler auf einer Seite (keine Reiter, kein Verlauf) - Schlücke sofort verteilen (Fenst |
| `v186` | 8164 | v186 (Block 37): Pferderennen – erstes Menü wie bei den anderen Online-Spielen (Raum erstellen / Raum beitreten / Auf einem Handy spielen), danach Setzen |
| `v186js` | 8167 | ===== v186 (Block 37): Pferderennen – Online-Start zuerst: „Raum erstellen“ / „Raum beitreten“ / „Auf einem Handy spielen“, erst danach das Setzen ===== |
| `v187` | 8189 | v187 (Block 38): Duelle – Wett-Bildschirm, ausgeschriebene Namen, weiches Leuchten unter Start |
| `v187js` | 8226 | v187js (Block 38) |
| `v188` | 8256 | v188 CSS (Block 39): Duell-Minispiele |
| `v188js` | 8275 | v188js (Block 39) |
| `v216` | 8299 | v216 (Block 40, 21.12.2026): Duell-Auslosung als Slotmaschine („Duell-Automat“). Maße im Automaten = Entwurf 3-slot.html (368×494), per JS skaliert. |
| `v190` | 8354 | v190 (Block 41, 16.12.2026): Namen nicht mehr mit „…“ abschneiden, sondern umbrechen/verkleinern (v190js). Duell-Ergebnis „bekommt N Strafpunkte“ bricht um. |
| `v190js` | 8363 | v190js (Block 41): Text, der nicht in seine Kachel passt, wird verkleinert (bis 45 %, nicht unter 7 px). |
| `v191` | 8383 | v191 (Block 42): Pferderennen-? im Menü; Emoji-Raten „an einem Handy“ ohne Scrollen |
| `v191js` | 8424 | v191 (Block 42): Zurück-Abfrage nur während einer laufenden Runde (Sekunden schätzen, Pferderennen); Emoji-Raten ohne Scrollen |
| `v192` | 8457 | v192 (Block 43): Schätzfragen auf einem Handy (Spieler + Kategorien auf einer Seite, Anzahl blau), Busfahren 5-s-Sperre |
| `v192js` | 8465 | v192js (Block 43) - Schätzfragen „Auf einem Handy spielen“: ohne eigene Spielerseite (q-lc) direkt in die Lobby; oben der Spieler-Knopf - Busfahren: nach |
| `v193` | 8504 | v193 (Block 44, 18.12.): Circle – dichterer Kreis (weniger Stellen, an denen er aufgeht), Kreis gebrochen = Spielende |
| `v193js` | 8509 | v193js (Block 44): Circle – Karten quer und enger um den Becher (Radius 68 statt 85), dadurch berührt jede Karte mehrere Nachbarn und keine einzelne Karte öf |
| `v194` | 8566 | v194 (Block 45): Ass ziehen – Stapel etwas kleiner, Rand frei fürs Leuchten |
| `v194js` | 8574 | v194js (Block 45): Old Nick – nach „Weiterspielen“ wird nach jeder richtigen Karte wieder gefragt |
| `v195` | 8586 | v195 (Block 46): Duelle – Blinzel-Verbot, „Setzt auf den Sieger“ direkt unter der VS-Kachel, weiches Leuchten unter „Tipps stehen“ |
| `v195js` | 8601 | v195js (Block 46): Duell-Minispiel „Blinzel-Verbot“ (in echt), Verlierer trinkt 3 Schlücke |
| `v196` | 8657 | Block 47 (v196): Duell-Minispiele |
| `v196js` | 8668 | v196js (Block 47): Duell-Minispiele |
| `v197` | 8795 | v197 (Block 48, 18.12.2026): neues Spiel „Zufall“ (#gm18) – Glücksrad, Pickr (Slot-Maschine seit v199 entfernt). Alles auf #gm18 begrenzt. |
| `v197js` | 8884 | v197js (Block 48, 18.12.2026): neues Spiel „Zufall“ (#gm18) mit drei Modi, oben umschaltbar: Glücksrad (Spielernamen oder eigene Felder), Pickr (alle Finger |
| `v198` | 9073 | v198 (Block 49): Pass the Phone (#gm19) – Pink/Magenta, Aufbau wie Wer würde eher |
| `v198js` | 9096 | v198js (Block 49, 18.12.2026): neues Spiel „Pass the Phone“ – Panel #gm19, Spiel-Nr. 19 (G/GEN/CVB/HMS/HBO/HALLA/HR). Aufbau wie „Wer würde eher“ (#gm9, nur |
| `v199` | 9216 | v200 (20.12.2026): Zufall-Cover mit pinker Schrift, EN-Cover „RANDOM“ (Bilder in CV_DE/CV_EN, v197js). |
| `v201` | 9223 | v202 (20.12.2026): Zufall-Cover = Timons neues Bild, EN „RANDOM“ im selben Look (CV_DE/CV_EN, v197js). |
| `v201js` | 9234 | v201js: Hintergrund von „Zufall“ in Cover-Türkis (palSet liest GCOL beim Öffnen) |
| `v203` | 9238 | v203 (20.12.2026): Zufall ohne Umschalt-Leiste/Stift/Drehen-Knopf (Rad antippen), Umschalter Spieler/Eigene Felder mittig und gleich breit, Pickr-Symbol Handy |
| `v204` | 9246 | v204 (20.12.2026): Pickr-Hinweis mit Handy-Symbol statt ☝️ |
| `v205` | 9250 | v205 (20.12.2026): Stabilität – geschlossene Spiel-Seiten nach dem Wegfahren unsichtbar (werden nicht mehr gezeichnet), ihre Animationen ruhen; Startseite ruht, |
| `v205js` | 9258 | v205js: Absturz-Erkennung + zurück ins Spiel. iOS beendet bei Speichermangel die Web-Ansicht, Capacitor lädt sie neu. Herzschlag alle 5 s in localStorage (tf |
| `v208` | 9306 | v208 (21.12.2026): Wer würde eher – Fragetext bleibt auf der Karte (Fallback für ältere iPhones ohne overflow-wrap:anywhere) |
| `v208js` | 9310 | v208js (21.12.2026): Wer würde eher – englische Übersetzungen der Fragen, keine Wiederholung über Neustarts, Schrift schrumpft, bis jedes Wort ganz auf der K |
| `v210` | 9345 | v210 (21.12.2026): Wahrheit oder Pflicht (#gm20) – Neon-Nacht: Wahrheit blau/violett, Pflicht pink/orange |
| `v210js` | 9433 | v210js (21.12.2026): „Wahrheit oder Pflicht“ – Panel #gm20, Spiel-Nr. 20 (ersetzt v207js). Wahrheit/Pflicht wählen → MACH ES (1 Schluck verteilen) oder DOPPE |
| `v212` | 9599 | v212 (21.12.2026): Wahrheit oder Pflicht – ohne „Wähle eine Karte“, Kette der Verdoppler unter der Schluck-Leiste |
| `v214` | 9618 | v214 (21.12.2026): Zufall im Spiel – kein Titel/„?“, Umschalter Spieler/Eigene Felder oben mittig, Dreh-Knopf rechts, Deko nicht hinter der Kopfzeile |
| `v214js` | 9631 | v214js (21.12.2026): Zufall – Umschalter Spieler/Eigene Felder aus der Spielfläche in die Kopfzeile (mittig) holen. Wird am Ende von wheelBuild/pkBuild (v197 |
| `v215` | 9638 | v215 (21.12.2026): Wahrheit oder Pflicht – Titel einzeilig auf Höhe des Zurück-Knopfs, „?“ nie dahinter |
| `v217` | 9644 | v217 (21.12.2026): Duell-Rundenergebnis – Stufe 4 der Verdichtung (dlfit4, nur wenn Stufe 1–3 nicht reichen) |
| `v217js` | 9650 | v217js (21.12.2026): dlFitV um Stufe 4 für das Rundenergebnis erweitern. Bleibt es dann noch zu lang, Stufe 4 wieder weg (Text bricht dann wie bisher um). |
| `v218` | 9658 | v218 (21.12.2026): Duell-Auslosung als Boxring („Ringsprecher“). Bühne 390×560 (Entwurf docs/vs-entwuerfe Nr. 4), per JS skaliert. |
| `v218js` | 9702 | v218js (21.12.2026): Duell-Auslosung als Boxring („Ringsprecher“, ohne Ansage am Anfang). Ersetzt dlDuel aus v216 (Slotmaschine) und den Split-Screen aus v16 |
| `v219` | 9811 | v219 (21.12.2026): Duell-Countdown – Umrandung in Spielerfarbe aus Schatten statt -webkit-text-stroke (Safari/iPhone zeigte den Rand aus v159 nicht) |
| `v220` | 9817 | v220 (21.12.2026): VS-Animation – Lichtschein hinter den Namen als weicher Schatten statt filter:blur (Safari/iPhone zeichnete den Weichzeichner nur im Rechteck |
| `v221` | 9823 | v221 (21.12.2026): Zufall – Kopfzeile/Spielfläche richten sich nach dem Zurück-Knopf (--zt/--zb aus zfTop, wandert mit der Notch): Umschalter auf seiner Höhe, R |
| `v221js` | 9831 | v221js: Lage des Zurück-Knopfs messen (aufgerufen in layout/pkBuild, v197js) |
| `v222` | 9835 | v222 (21.12.2026): Pass the Phone + Wer würde eher im Wahrheit-oder-Pflicht-Stil, Farben vom Cover |
| `v222js` | 9872 | v222js (21.12.2026): gemeinsamer Titel für #gm9 (Wer würde eher?) und #gm19 (Pass the Phone): einzeilig, max. 22 px, symmetrisch ab 16 px, sonst zwischen Zur |
| `v223` | 9898 | v223 (21.12.2026): Zufall – Glücksrad in der Bildschirmmitte (--gh = Höhe von #gm18 aus zfTop, 8px = Abstand der Spielfläche unter --zb), Spieler-Kachel bündig |
| `v224` | 9905 | v224 (21.12.2026): Wahrheit oder Pflicht – Fragetext nie mitten im Wort umbrechen (Schrift wird stattdessen kleiner, fit() in v210js) |
| `v225` | 9909 | v225 (21.12.2026): Stromverbrauch – Leuchten nur noch per Überblendung/Farbdrehung auf ::before (macht der Grafikchip fast gratis) statt box-shadow in jedem Bil |
| `v225js` | 9949 | v225js (21.12.2026): Strom sparen. Ton: der Ton-Motor (AudioContext) lief nach dem ersten Tippen für immer. Jetzt schläft er nach 10 s ohne Ton (und sofort, |
| `v226` | 9973 | v226 (23.12.2026): Winter-Look. html.xwin = Winter (1.12.–Ende Februar): Schnee, Schneehauben, Nachtblau. html.xmas = Weihnachten (1.12.–6.1.): Lichterkette, Mü |
| `v226js` | 10020 | v226js (23.12.2026): Winter-Look nach Datum. Zum Testen in der Konsole: tfWinter('on'/'xmas'/'off'/'auto') – merkt sich localStorage tf_winter. |
| `v227` | 10055 | v227: besser lesbar, Look bleibt |
| `v231` | 10060 | v231: Lichterkette in Spielen höchstens so groß wie auf dem Handy (Muster wiederholt sich), damit der Titel frei bleibt |
| `v234` | 10069 | v234 (25.12.2026): Duell-Endstand – ganzes Feld auf einer Seite, bleibt im Duell-Rot |
| `v234js` | 10119 | v234js (25.12.2026): Duell-Endstand. st[i]: dr = alle Schlücke, bt = davon durch falsche Tipps, d = gespielte Runden, rw = gewonnene |
| `v235js` | 10149 | v235 (25.12.2026): englische Cover = deutsche Bilder mit englischem Schriftzug (Nr. = Spiel-Nr. in G). Ohne Eintrag zeigt cvg() das deutsche Cover. |

## Meistbenutzte Funktionen (vor Änderung `graphify affected` prüfen)
`skEsc()` 4795 (47×) · `dlT()` 6334 (44×) · `toast()` 4624 (27×) · `c()` ? (23×) · `bpL()` 5414 (19×) · `dlLater()` 6407 (16×) · `bpBc()` 5470 (15×) · `dlBuzz()` 6405 (13×) · `plBtn()` 7104 (12×) · `plNames()` 7103 (12×) · `sqSet()` 5247 (12×) · `tfRound()` 5735 (11×) · `sqNetInit()` 5281 (11×) · `pwT()` 5658 (10×) · `dlP()` 6413 (10×)

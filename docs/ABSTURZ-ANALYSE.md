# Absturz-Analyse TrinkFest (20.12.2026, v205)

**Symptom:** Nach einiger Spielzeit wird der Bildschirm kurz leer und die App startet neu (Intro, Startseite), der Spielstand ist weg. Passiert relativ oft.

**Ursache (sehr wahrscheinlich):** Kein JavaScript-Fehler, sondern Speicher. Die App läuft in einer Web-Ansicht (WKWebView). Wird iOS der Speicher knapp, beendet es den Web-Prozess. Capacitor lädt die Seite dann automatisch neu. Genau das ist „stürzt ab und lädt neu“. Am gefährlichsten ist der Moment, in dem eine Vollbild-Werbung (AdMob) läuft: Die Werbung lädt eine zweite, schwere Web-Ansicht mit Video, unsere ist dann verdeckt und wird als Erstes beendet.

## Was gemessen wurde (Chromium headless, iPhone-Größe 390×844, Faktor 3)

| Messung | vor v205 | nach v205 |
|---|---|---|
| Grafik-Ebenen in einem Spiel | 98 | 25 |
| Grafikspeicher (geschätzt) in einem Spiel | ~135 MB | ~52 MB |
| Grafikspeicher Air Hockey | ~113 MB | ~30 MB |
| Grafikspeicher Startseite | ~83 MB | ~52 MB |
| Endlos-Animationen in einem Spiel | 41 | 22 |
| JS-Speicher nach 4 Runden alle Spiele | 4,9 MB, stabil | unverändert stabil |
| Englisch: Knoten pro Runde | +137 je Runde, wächst immer weiter (Leck) | schwankt, wächst nicht mehr stetig |

JS-Speicher, Timer und Bewegungs-Schleifen sind sauber (kein Wachstum über Runden). Das Problem liegt beim Zeichnen.

## Schwächen und was v205 daran ändert

1. **Alle 19 Spiel-Seiten wurden ständig gezeichnet** (nur nach unten aus dem Bild geschoben), mit ihren Endlos-Animationen, z. B. pulsierende Start-Knöpfe in Spielen, die gar nicht offen sind. → **Behoben:** geschlossene Seiten werden nach dem Wegfahren unsichtbar, ihre Animationen ruhen.
2. **Startseite lief hinter jedem Spiel weiter** (Schnee, Logo, Cover, mit Helligkeits-Filter). → **Behoben:** ruht, solange ein Spiel offen ist.
3. **Englisch: Speicherleck** – die Übersetzung merkte sich jeden jemals übersetzten Text-Knoten für immer. → **Behoben.**
4. **Cover-Rahmenfarbe (v150):** speicherte das ganze Bild (ca. 130 KB Text) als Merker an jeder Kachel und prüfte das bei jeder Änderung im Spiel. → **Behoben** (kurzer Schlüssel, Zeichenfläche sofort frei).
5. **Neuladen = alles weg.** → **Abgefedert:** Nach einem Absturz kein Intro, dasselbe Spiel geht wieder auf (Spieler bleiben), Hinweis „App wurde neu geladen“. Der Spielstand innerhalb einer Runde geht weiterhin verloren.
6. **Man wusste nicht, wann es abstürzt.** → **Neu:** Abstürze werden gezählt, mit „Werbung lief ja/nein“ und Spiel. Anzeigen: 5x auf die Versionsnummer in den Einstellungen tippen.

## Offen (nicht in v205 geändert, Entscheidung nötig)

- **Werbung sehr häufig:** `every:2`, Pause 40 s (v137) → in schnellen Spielen fast jede Minute eine Vollbild-Werbung. Jede ist ein Absturz-Risiko. Vorschlag: `every:4`, Pause 120 s in `config.js` (`TF_ADS_CFG`), dann den Absturz-Zähler vergleichen.
- **`config.js` im Repo hat `test:true`** (Google-Test-Werbung, oft Video). Vor dem Store-Upload `test:false`.
- **Eine 6,6-MB-Datei:** 70 eingebettete Cover-Bilder (je 720×965), davon 13 doppelt (ca. 1 MB). Ausgepackt im Speicher bis ca. 150 MB, wenn alle angezeigt wurden. Besser: Bilder als eigene Dateien in `www/` und kleiner (ca. 480 px breit reichen für die Kacheln).
- **Noch 22 Endlos-Animationen im offenen Spiel** (Deko-Emojis, Glitzer, pulsierender Knopf mit `box-shadow`, der jedes Bild neu gemalt wird). Kostet Akku und Wärme. Könnte man halbieren.
- **33 MutationObserver**, davon 4 auf dem ganzen Dokument. Kein Speicherproblem, aber Rechenzeit bei jeder Änderung im Spiel.
- **Spielstand wird nicht gespeichert.** Für echtes „weiter wo man war“ müsste jedes Spiel seinen Stand ablegen (größerer Umbau).

## Am Handy prüfen (nicht automatisch testbar)

- Auf dem iPhone mit Xcode: App starten, Debug-Navigator → Memory beobachten, dabei 10 Minuten spielen und Werbung abwarten. In der Konsole erscheint bei einem Absturz „WebView process terminated“ (bzw. `webViewWebContentProcessDidTerminate`).
- Safari am Mac → Entwickler → iPhone → TrinkFest → Zeitleisten → Speicher: zeigt Speicher der Web-Ansicht live.
- Nach v205 einen Abend normal spielen, danach 5x auf die Versionsnummer tippen und den Zähler ansehen (Abstürze, davon während Werbung).
- Ältere iPhones (wenig Arbeitsspeicher, z. B. iPhone 8/X/11) stürzen zuerst ab. Viele offene Apps im Hintergrund und der Stromsparmodus verschärfen das.

## Nebenbei gefunden

- `scripts/tf-zufall.js` meldet „Dreh-Knopf dreht nicht“ – der Test ist veraltet (der Knopf wurde mit v203 absichtlich entfernt), gleicher Befund schon in v204. Kein App-Fehler.

## Werkzeuge

- `npm run -s stress -- --runden 5 [--lang en]` – öffnet alle Spiele immer wieder und misst JS-Speicher, Knoten, Listener, Timer (Lecks).
- `npm run -s layers` – Grafik-Ebenen, geschätzter Grafikspeicher und laufende Animationen je Bildschirm.
- Für tiefere Leck-Suche: MemLab (Meta, `npx memlab`), vergleicht Speicher-Schnappschüsse.

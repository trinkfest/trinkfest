# TrinkFest: Checkliste vor der Veröffentlichung (Stand 14.11.2026, v112)

Die Prüfung gegen Apples Richtlinien (25 Punkte, Risiko, Lösung, wer) steht in `APP-STORE-PRUEFUNG.md` (Version 111). Allgemeine Orientierung, keine Rechtsberatung. Nicht jeder Punkt gilt für jede App. `npm run release-check` prüft einen Teil davon automatisch.

## Must-haves vor dem Launch (Stand 25.12.2026)

Der Nutzer will vor dem Launch an diese Punkte erinnert werden. Erledigtes abhaken.

- [ ] AdMob: EU-Einwilligungsfenster einrichten („Datenschutz & Mitteilungen“)
- [ ] App: ohne Einwilligung keine Werbung laden (`canRequestAds` in `adConsent`/`adShow` auswerten), erst nach dem Punkt darüber
- [x] Datenschutztext v230 (Online-Spiele, Absturz-Erkennung, Löschen) hochgeladen am 25.12.2026. Offen: rechtlich prüfen lassen, ob die Absturz-Liste „unbedingt erforderlich“ ist (§ 25 Abs. 2 Nr. 2 TDDDG)
- [ ] `config.js`: `test:false`
- [ ] `TF_APP.id`: App-Store-Nummer eintragen
- [ ] Echtes iPhone: Ton, Vibration, Werbung, Kauf, Wärme/Akku, Online-Räume mit mehreren Handys
- [ ] `APP-STORE-PRUEFUNG.md`: Hinweistext für Apple aktualisieren (Online-Spiele, Werbung jede 2. Runde)
- [ ] Name „Old Nick“ klären: Rum-Marke (Bardinet, auch in Deutschland für Getränke geschützt), anwaltlich prüfen lassen oder umbenennen
- [ ] Cover, Logo, Icon: je Bild notieren, wer es womit erstellt hat (mehrere Cover kamen nach Timons Bestätigung vom 14.11.)
- [ ] Klären: Auftragsverarbeitungsvertrag mit Supabase, Umsatzsteuer-ID im Impressum (falls vorhanden)

## Die 20 Punkte

| # | Punkt | Stand | Was noch fehlt (nur ihr) |
|---|-------|-------|---------------------------|
| 1 | Impressum | Seite in den Einstellungen und als `impressum.html`, Struktur nach § 5 DDG | Erledigt am 14.11.2026 aus der Gewerbeanmeldung (3 Gesellschafter, Loreleiring 21, 65197 Wiesbaden, Telefon). E-Mail geklärt am 14.11.: app.trinkfest@gmail.com (in der ganzen App). Offen: Impressum juristisch prüfen lassen |
| 2 | Datenschutzerklärung | in der App (DE/EN) und als `datenschutz.html`, Stand 13.11.2026 | Verantwortlicher (GbR) ist eingetragen. Offen: öffentliche URL (GitHub Pages) für App Store Connect |
| 3 | Vertragsbedingungen | Nutzungsbedingungen in der App und als `nutzungsbedingungen.html` | Prüfen lassen (Jurist) oder in App Store Connect Apples Standard-EULA wählen |
| 4 | Widerruf und Erstattung | Nutzungsbedingungen Punkt 6: Abwicklung über Apple (reportaproblem.apple.com) | Juristische Prüfung der Formulierung |
| 5 | Klare Preise, Abo-Bedingungen | Nur noch ein Produkt: Einmalkauf „TrinkFest Premium“ (4,99 €, kein Abo). Paywall: Preis aus dem App Store (seit v110 ohne Festpreis-Ersatz auf dem iPhone), inkl. MwSt., Links zu Bedingungen/Datenschutz, Käufe wiederherstellen | Kauf einrichten (siehe ANLEITUNG-MAC.md, „TrinkFest Premium einrichten“): Plugin installieren, Xcode-Capability, Produkt `de.trinkfest.app.adfree` in App Store Connect, Test mit Sandbox-Konto |
| 6 | Einwilligung für Tracking | ATT-Abfrage + EU-Einwilligungsfenster (UMP) vor der ersten Werbung, Widerruf unter Einstellungen > Werbe-Einwilligung | Echte AdMob-App-ID, `test:false`, Datenschutz-Angaben in App Store Connect (Tracking: ja, IDFA). Seit v110 fragt die App ATT/EU-Einwilligung erst nach dem 18+-Hinweis |
| 7 | Formulare ohne Tricks | Keine Konten, keine Formulare. Login-Code ist toter Code (nicht erreichbar). Hinweis ab 18: ein klarer Knopf | nichts |
| 8 | Nur notwendige Daten | Alles lokal, Online-Räume nur Name/Avatar/Spielzüge live, nichts gespeichert | nichts |
| 9 | Externe Dienste und Tracker | Supabase Realtime (nur Online-Räume), Google AdMob. Schrift und Bibliotheken lokal. Alle in der Datenschutzerklärung genannt | `npm run ios` legt `ios/App/App/PrivacyInfo.xcprivacy` an (Vorlage `scripts/PrivacyInfo.xcprivacy`); in Xcode zum Target „App“ hinzufügen, Privacy Report prüfen (siehe `release-check`) |
| 10 | Schlüssel und Nutzerdaten schützen | Repo geprüft: nur der öffentliche Supabase-Key (publishable) und AdMob-IDs. Kein secret/service_role | Supabase: Realtime-Zugriff und Limits im Dashboard prüfen |
| 11 | Datenauskunft | Datenschutz Punkt 14: Daten liegen nur lokal auf dem Gerät, Auskunft per E-Mail (die Seite „Meine Daten“ wurde am 14.11. entfernt, es gibt keine Konten) | Postfach app.trinkfest@gmail.com beobachten, Antwort binnen 1 Monat |
| 12 | Löschanfragen | Lokale Daten löscht man durch Löschen der App, sonst Löschung per E-Mail (Datenschutz Punkt 14) | wie 11 |
| 13 | Newsletter-Abmeldung | Es gibt keinen Newsletter. Nicht zutreffend | falls später einer kommt: Abmeldelink in jeder Mail |
| 14 | Keine erfundenen Bewertungen | Keine Bewertungen oder Zahlen in der App | in der Store-Beschreibung nichts erfinden |
| 15 | Keine unbelegten Versprechen | „Alle Spiele freischalten“, „Bestes Angebot“, „Sichere Zahlung“ entfernt. „TrinkFest Premium“ = keine Werbung, sonst nichts | Store-Texte entsprechend schreiben |
| 16 | Keine manipulativen Buttons | Weinendes Emoji beim Kündigen entfernt, Kündigen und Behalten gleichwertig, kein Zeitdruck | nichts |
| 17 | Bildbeschreibungen | Dekorative Bilder mit leerem alt (Text steht daneben), Logo mit alt, Symbole für Screenreader versteckt, alle Knöpfe und Felder mit Namen | nichts |
| 18 | Lesbare Farbkontraste | Alle Texte auf allen Seiten gemessen (WCAG AA 4,5:1), Schwachstellen behoben. Ausnahme: PayPal-Logo (nur Web) | nichts |
| 19 | Bedienbar mit der Tastatur | Alle Knöpfe per Tab erreichbar, Enter/Leertaste, Esc schließt Fenster, sichtbarer Fokus | Auf dem iPhone mit VoiceOver kurz testen |
| 20 | Lizenzen: Bilder, Icons, Schriften | Seite „Lizenzen & Quellen“, Lizenzdateien werden nach `www/licenses` kopiert (Montserrat OFL, Supabase MIT, Capacitor MIT, AdMob-Plugin MIT) | Rechte an Cover-Bildern, Logo und Icon hat Timon am 14.11. bestätigt (erledigt) |

## Schlussprüfung im iPhone-Simulator (vor jedem Einreichen, seit 21.12.2026)

Die automatischen Tests laufen mit Safari-Technik und iPhone-Rändern, sind aber nicht die echte App. Darum vor jedem Upload einmal die gebaute App im Simulator von Xcode prüfen. Claude Code macht das selbst (Simulator-Werkzeug), Timon muss nur Xcode installiert haben.

1. Vorher: `npm run -s overflow` (kein Scrollen nötig) und `npm run release-check` ohne Fehler.
2. `npm run ios` (aktueller Stand in `www/` und im Xcode-Projekt), dann für den Simulator bauen und starten.
3. Drei Geräte: **iPhone 16** (Dynamic Island), **iPhone 16 Pro Max** (groß), **iPhone SE** (klein, 375×667).
4. Auf jedem Gerät: Startseite, jedes Spiel einmal öffnen und eine Runde starten, Duell komplett (Ring-Auslosung, Countdown mit Rand in Spielerfarbe, ein Minispiel, Ergebnis), Paywall, Einstellungen. Je einmal DE/EN und Party/Normal.
5. Darauf achten: nichts unter Notch/Dynamic Island oder Home-Balken, kein Scrollen wo keins sein soll, Schrift-Ränder und Schatten sichtbar, keine abgeschnittenen Namen, keine Fehlermeldungen.
6. Was nur am echten iPhone geht (Timon): Ton, Vibration, Werbung (Testanzeige), Kauf mit Sandbox-Konto, VoiceOver kurz.
7. Ergebnis als Eintrag in `docs/STAND.md` (Datum, Version, Geräte, gefundene Fehler).

## Weitere Punkte für den App Store
- Altersfreigabe in App Store Connect: wegen Alkohol-Bezug die höchste Stufe (17+/18+) wählen.
- App-Datenschutz („Privacy Nutrition Labels“): Werbedaten/Geräte-ID (Tracking), sonst nichts.
- Privacy-Policy-URL und Support-URL: `datenschutz.html` und `support.html` über GitHub Pages veröffentlichen.
- TrinkFest Premium (In-App-Kauf): Produkt in App Store Connect anlegen (Nicht verbrauchbar, ID `de.trinkfest.app.adfree`, Preis 4,99 €, Name „TrinkFest Premium“, Beschreibung, Screenshot der Paywall für die Prüfung) und mit der App-Version zur Prüfung einreichen. Vorher „Vereinbarungen, Steuern, Bankverbindung“ (Paid Apps Agreement) ausfüllen. Small Business Program (15 % Provision) beantragen.
- Info.plist (setzt `npm run ios` seit v110): Kamera-/Fototext für das Kartenrücken-Foto, zweisprachiger Tracking-Text, `ITSAppUsesNonExemptEncryption=false`.
- Offen nur ihr (Details in `APP-STORE-PRUEFUNG.md`): Supabase läuft (Free-Projekte pausieren nach 7 Tagen, aktiv halten), AdMob-Konto ist angelegt (App-ID eintragen, `test:false`), EU-Händlerstatus (DSA), Altersfreigabe-Fragebogen (Ziel 18+), Duell-Minispiel „Trink-Duell“ (früher Exen-Duell, nur umbenannt), `TF_APP.id`, Prüfhinweise. „Auf Ex austrinken“-Texte sind seit v111 raus.

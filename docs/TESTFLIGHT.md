# iPhone-App ohne eigenen Mac: GitHub baut, TestFlight verteilt

Ablauf: `.github/workflows/testflight.yml`. Start nur von Hand, GitHub > Actions > „iPhone-App (TestFlight)“ > Run workflow.
Häkchen „hochladen“ aus = Probebau ohne Apple-Zugang. An = bauen, signieren, zu TestFlight hochladen.

## Einmalig bei Apple
1. developer.apple.com > Certificates, Identifiers & Profiles > Identifiers > + > App IDs > App: Bundle ID „Explicit“ `de.trinkfest.app`.
2. appstoreconnect.apple.com > Apps > + > Neue App: iOS, Name, Sprache Deutsch, Bundle-ID `de.trinkfest.app`, SKU `trinkfest`.
3. Benutzer und Zugriff > Integrationen > App Store Connect API > Team-Schlüssel > +: Rolle **Admin** (nötig für Apples Cloud-Zertifikat). Datei `AuthKey_….p8` laden, geht nur einmal.
4. Die vier Geheimnisse im Repo hinterlegen: `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8` (Inhalt der Datei), `APPLE_TEAM_ID`. Nie in eine Datei im Repo schreiben, das Repo ist öffentlich.
5. App > TestFlight > Interne Tests > +: Gruppe mit automatischer Verteilung, eigene Apple-ID einladen.

## Gut zu wissen
- Kennung: Im Xcode-Projekt steht `de.trinkfest.david` (Mac-Test). Der Ablauf setzt nur beim Bauen die aus `capacitor.config.json`.
- Build-Nummer = Laufnummer bei GitHub, Version = `MARKETING_VERSION` im Xcode-Projekt.
- Builds sind nur für interne Tests (`testFlightInternalTestingOnly`). Für den App Store den Schalter entfernen und vorher `PRE-RELEASE.md` abarbeiten.
- TestFlight-Builds laufen nach 90 Tagen ab.

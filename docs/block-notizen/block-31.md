# Block 31 (v180) – Online-Lobbys + Sekunden schätzen
- Profilbilder in allen Online-Lobbys: fehlten bei Sekunden schätzen (Avatar wird jetzt mitgeschickt, kleine Ersetzungen in v138js) und bei Kartenchaos nur der Host (kcGot übernimmt jetzt `s.av`, Hülle in v180js). Duell hat kein Online.
- Sekunden online: Knopf zeigt „Start“ (grün) / „Stopp“ (rot), EN Start/Stop.
- Auflösung (`#gm7>.tfov.pod`): Abstand oben = Kopfhöhe + Kamera (`--sat`), scrollt bei vielen Spielern; Exit versteckt, Zurück-Knopf oben links (gilt auch für ein Handy).
- Test: `node scripts/test-lobby.js [--sek --sat 42]`.

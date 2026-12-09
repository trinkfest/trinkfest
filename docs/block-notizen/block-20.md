# Block 20 – Emoji raten (v170, 10.12.2026)
- Cover ohne Neon-Rahmen: Bild innerhalb des Rahmens zugeschnitten, in `CV[10]` und `CVB[10]` getauscht (nur Base64, sonst kein Altcode).
- „Raum erstellen“ bei Emoji raten + Sekunden schätzen (Wrapper um `openE`/`openS`, DE/EN).
- Online-Hinweise neu (`emAsk`, `emSt`, `emAskUp` in v170js): 10 s, dann alle 3 s (Wörter/Buchstaben → Anfangsbuchstaben → jeder 2. Buchstabe), nach 21 s Auflösung. Countdown unter den Hinweisen, Chat zeigt 2 letzte Versuche.
- Tastatur: `#gm6.kb` kompakt, Seite bleibt oben.
- Test: `node scripts/tf-emoji.js --sek 15 [--lang en] [--guess "a|b"]`.

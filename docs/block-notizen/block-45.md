# Block 45 (v194) – Old Nick + Ass ziehen
- Old Nick: Nach „Weiterspielen“ kommt nach jeder richtigen Karte wieder „Abgeben / Weiterspielen“ (Serie zählt weiter). Nach Fehler/Abgeben wieder 3 nötig. `v184Go`/`bpanel` in `v194js` überschrieben.
- Ass ziehen: Karten max. 108 px (statt 128), Abstand 22 px → Rand frei fürs Leuchten (`style v194`).
- Test: `node scripts/tf-b45.js` (DE/EN, 390×844 + 375×667, alles ok).

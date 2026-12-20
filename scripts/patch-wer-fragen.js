/* Patch „Wer würde eher?“ – drei Fragen vom Nutzer (18.12.2026, aus dem Werbevideo stile/fertig/17-wer3d.mp4).
   Entspannt: „jemand anderen überreden, noch ein Bierchen zu trinken“ (nach „im Kino einschlafen“)
   Spicy:     „seine Ex auf Instagram stalken“ (ersetzt „alte Exen auf Instagram stalken“) + „eine laufende Red Flag daten“
   Englisch:  drei neue Einträge im Wörterbuch (alter Eintrag bleibt).
   Idempotent: ein zweiter Lauf ändert nichts. Meldet „nicht gefunden“ statt still zu scheitern.
   node patch-wer-fragen.cjs <index.html> [weitere.html …] */
const fs = require('fs');
const EDITS = [
  ['|im Kino einschlafen|', '|im Kino einschlafen|jemand anderen überreden, noch ein Bierchen zu trinken|', 'jemand anderen überreden, noch ein Bierchen zu trinken|'],
  ['|alte Exen auf Instagram stalken|', '|seine Ex auf Instagram stalken|eine laufende Red Flag daten|', '|seine Ex auf Instagram stalken|eine laufende Red Flag daten|'],
  ['"alte Exen auf Instagram stalken":"stalk old exes on Instagram",',
   '"alte Exen auf Instagram stalken":"stalk old exes on Instagram","seine Ex auf Instagram stalken":"stalk their ex on Instagram","jemand anderen überreden, noch ein Bierchen zu trinken":"talk someone else into one more beer","eine laufende Red Flag daten":"date a walking red flag",',
   '"eine laufende Red Flag daten":"date a walking red flag"'],
];
for (const f of process.argv.slice(2)) {
  let s = fs.readFileSync(f, 'utf8'), n = 0;
  for (const [alt, neu, schon] of EDITS) {
    if (s.includes(schon)) { console.log(`${f}: schon drin – ${schon.slice(0, 50)}`); continue; }
    const k = s.split(alt).length - 1;
    if (k != 1) { console.log(`${f}: NICHT GEFUNDEN oder mehrfach (${k}×) – ${alt.slice(0, 60)}`); continue; }
    s = s.replace(alt, neu); n++;
  }
  if (n) fs.writeFileSync(f, s);
  console.log(`${f}: ${n} Änderung(en)`);
}

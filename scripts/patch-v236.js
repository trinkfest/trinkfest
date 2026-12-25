/* v236 (25.12.2026): Englische Spielnamen wie auf den Covern: „Ride the Bus“ → „Bus Driver“, „Ring of Fire“ → „Circle“ (Spielliste, Überschriften,
   Datenschutztext). Alte Namen bleiben als Suchwörter. Der Spielsatz „YOU RIDE THE BUS“ bleibt. node scripts/patch-v236.js; zweiter Lauf ändert nichts. */
const fs = require('fs'), path = require('path'), W = path.join(__dirname, '..');
const patch = (f, L) => { let s = fs.readFileSync(path.join(W, f), 'utf8'); if (!s.includes(L[0][0])) { console.log(f + ': schon drin'); return }
  for (const [a, b] of L) { const n = s.split(a).length - 1; if (n != 1) { console.log(`ABBRUCH ${f}: ${n}× ${a}`); process.exit(1) } s = s.replace(a, () => b) }
  fs.writeFileSync(path.join(W, f), s); console.log(f + ': geändert') };
const P = ['Guess the Emoji, Ride the Bus, Horse Race', 'Guess the Emoji, Bus Driver, Horse Race'];
patch('index.html', [
  ["const GEN={0:'Ring of Fire',1:'Ride the Bus',", "const GEN={0:'Circle',1:'Bus Driver',"],
  ["busfahren:'Ride the Bus'", "busfahren:'Bus Driver'"], ["circle:'Ring of Fire'", "circle:'Circle'"],
  ["const HK={0:'ring koenige becher kings cup circle',1:'bus driver ", "const HK={0:'ring koenige becher kings cup circle ring of fire',1:'bus driver ride the bus "], P]);
patch('datenschutz.html', [P]);

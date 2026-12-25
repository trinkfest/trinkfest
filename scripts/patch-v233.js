/* v233 (25.12.2026): „Wahrheit oder Pflicht“ zeigte beim ersten Öffnen kurz den Titel „Wer würde eher?“ (Kopf ist von #gm9 kopiert, Titel kam erst im nächsten Bild).
   Titel wird jetzt sofort gesetzt und eingepasst, danach wie bisher noch einmal gemessen.
   node scripts/patch-v233.js [--datei pfad]. Zweiter Lauf ändert nichts. */
const fs = require('fs'), path = require('path'), i = process.argv.indexOf('--datei'), F = i > 0 ? process.argv[i + 1] : path.join(__dirname, '..', 'index.html');
let s = fs.readFileSync(F, 'utf8').replace(/\r\n/g, '\n');
if (s.includes('/* v233:')) { console.log('v233 ist schon drin'); process.exit(0) }
const r = (a, b) => { const n = s.split(a).length - 1; if (n != 1) { console.log(`ABBRUCH: ${n}× gefunden: ${a.slice(0, 80)}`); process.exit(1) } s = s.replace(a, () => b) };
r("e.classList.toggle('on',e.id=='wo-'+v)});if(v=='su')setup();try{rtUpd()}catch(e){}requestAnimationFrame(logo)}",
  "e.classList.toggle('on',e.id=='wo-'+v)});if(v=='su')setup();try{rtUpd()}catch(e){}logo();requestAnimationFrame(logo)} /* v233: Titel sofort, sonst steht kurz „Wer würde eher?“ da */");
fs.writeFileSync(F, s); console.log('v233 fertig');

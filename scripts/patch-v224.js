/* patch v224 (21.12.2026): Wahrheit oder Pflicht (#gm20) – Wörter auf der Karte nie mehr mitten im Wort umbrechen.
   Vorher: #woQ hatte overflow-wrap:break-word + hyphens:auto, und fit() in v210js verkleinerte die Schrift nur,
   wenn der Text zu HOCH war. Ein zu breites Wort („Nachrichtensprecher“) wurde deshalb einfach zerteilt
   („Nachrichtenspreche / r“), statt kleiner zu werden.
   Jetzt: kein Umbruch im Wort (overflow-wrap normal, keine Silbentrennung), und fit() verkleinert die Schrift auch,
   solange ein Wort breiter ist als die Karte (q.scrollWidth > q.clientWidth) – wie bei „Wer würde eher“ (v208js).
   node scripts/patch-v224.js index.html [weitere.html …]  – idempotent, meldet „NICHT GEFUNDEN“. */
const fs = require('fs');

const REP = [
  ['v210js fit(): Schrift schrumpft auch bei zu breitem Wort',
    `var f=parseFloat(getComputedStyle(q).fontSize)||20;while(m.scrollHeight>m.clientHeight+1&&f>12){`,
    `var f=parseFloat(getComputedStyle(q).fontSize)||20;while((m.scrollHeight>m.clientHeight+1||q.scrollWidth>q.clientWidth+1)&&f>12){`],
];

const CSS = `<style id="v224">
/* v224 (21.12.2026): Wahrheit oder Pflicht – Fragetext nie mitten im Wort umbrechen (Schrift wird stattdessen kleiner, fit() in v210js) */
#gm20 #woQ{overflow-wrap:normal;word-break:normal;-webkit-hyphens:manual;hyphens:manual}
</style>`;

const files = process.argv.slice(2);
if (!files.length) { console.log('node scripts/patch-v224.js index.html [weitere.html …]'); process.exit(1) }
for (const f of files) {
  let s = fs.readFileSync(f, 'utf8'), n = 0;
  const crlf = s.includes('\r\n'), nl = t => crlf ? t.replace(/\r?\n/g, '\r\n') : t;
  for (const [name, a, b] of REP) {
    if (s.includes(b)) { console.log(`  = ${name} (schon drin)`); continue }
    const c = s.split(a).length - 1;
    if (c !== 1) { console.log(`  !! ${name}: NICHT GEFUNDEN (${c}×)`); continue }
    s = s.replace(a, b); n++; console.log(`  ok ${name}`);
  }
  if (s.includes('<style id="v224">')) console.log('  = <style id="v224"> (schon drin)');
  else {
    const i = s.lastIndexOf('</body>');
    if (i < 0) console.log('  !! </body> NICHT GEFUNDEN');
    else { s = s.slice(0, i) + nl(CSS) + (crlf ? '\r\n' : '\n') + s.slice(i); n++; console.log('  ok <style id="v224"> angehängt') }
  }
  if (n) fs.writeFileSync(f, s);
  console.log(f + ': ' + n + ' Änderung(en)');
}

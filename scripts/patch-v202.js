/* patch v202 (20.12.2026): Zufall-Cover = Timons neues Bild (zufall-v202-original.jpg), Rahmen weg, Schriftzug 8 % kleiner und höher (ganz sichtbar auf der Kachel);
   Englisch „RANDOM“ im selben Look. Bilder: docs/cover-entwuerfe/zufall-v202.webp + zufall-v202-en.webp
   (gebaut mit docs/cover-entwuerfe/zufall-cover-v202.js).
   node scripts/patch-v202.js index.html [weitere.html …]  – idempotent, meldet „NICHT GEFUNDEN“. */
const fs = require('fs'), path = require('path');
const D = path.join(__dirname, '..', 'docs', 'cover-entwuerfe');
const b64 = f => 'data:image/webp;base64,' + fs.readFileSync(path.join(D, f)).toString('base64');
const COV = [['Cover Zufall DE', 'CV_DE', b64('zufall-v202.webp')], ['Cover Zufall EN', 'CV_EN', b64('zufall-v202-en.webp')]];
for (const f of process.argv.slice(2)) {
  let s = fs.readFileSync(f, 'utf8'), bad = 0; const s0 = s; console.log('== ' + f);
  for (const [name, v, data] of COV) {
    const re = new RegExp(v + "='data:image\\/webp;base64,[A-Za-z0-9+\\/=]+'", 'g'), m = s.match(re) || [];
    if (m.length !== 1) { console.log(`  NICHT GEFUNDEN (${m.length}×): ${name}`); bad++; continue }
    if (m[0] === v + "='" + data + "'") { console.log('  schon drin: ' + name); continue }
    s = s.replace(re, () => v + "='" + data + "'"); console.log('  ok: ' + name);
  }
  if (!s.includes('v202 (20.12.2026)')) {
    const a = '/* v201 (20.12.2026):';
    if (s.split(a).length !== 2) { console.log('  NICHT GEFUNDEN: v201-Kommentar'); bad++ }
    else s = s.replace(a, () => '/* v202 (20.12.2026): Zufall-Cover = Timons neues Bild, EN „RANDOM“ im selben Look (CV_DE/CV_EN, v197js). */\n' + a);
  }
  if (bad) { console.log('  Datei NICHT geschrieben.'); process.exitCode = 1; continue }
  if (s !== s0) { fs.writeFileSync(f, s); console.log('  geschrieben.') } else console.log('  unverändert.');
}

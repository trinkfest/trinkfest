/* patch v200 (20.12.2026): Zufall-Cover mit pinker Schrift, höher gesetzt (ganz sichtbar auf der Kachel);
   Englisch eigenes Cover „RANDOM“. Bilder: docs/cover-entwuerfe/zufall-v200.webp + zufall-v200-en.webp
   (gebaut mit docs/cover-entwuerfe/zufall-cover-v201.js (frühere Fassung) aus zufall-v199-original.jpg).
   node scripts/patch-v200.js index.html [weitere.html …]  – idempotent, meldet „NICHT GEFUNDEN“. */
const fs = require('fs'), path = require('path');
const D = path.join(__dirname, '..', 'docs', 'cover-entwuerfe');
const b64 = f => 'data:image/webp;base64,' + fs.readFileSync(path.join(D, f)).toString('base64');
const COV = [['Cover Zufall DE', 'CV_DE', b64('zufall-v200.webp')], ['Cover Zufall EN', 'CV_EN', b64('zufall-v200-en.webp')]];
for (const f of process.argv.slice(2)) {
  let s = fs.readFileSync(f, 'utf8'), bad = 0; const s0 = s; console.log('== ' + f);
  for (const [name, v, data] of COV) {
    const re = new RegExp(v + "='data:image\\/webp;base64,[A-Za-z0-9+\\/=]+'", 'g'), m = s.match(re) || [];
    if (m.length !== 1) { console.log(`  NICHT GEFUNDEN (${m.length}×): ${name}`); bad++; continue }
    if (m[0] === v + "='" + data + "'") { console.log('  schon drin: ' + name); continue }
    s = s.replace(re, () => v + "='" + data + "'"); console.log('  ok: ' + name);
  }
  if (!s.includes('v200 (20.12.2026)')) {
    const a = '/* v199 (20.12.2026):';
    if (s.split(a).length !== 2) { console.log('  NICHT GEFUNDEN: v199-Kommentar'); bad++ }
    else s = s.replace(a, () => '/* v200 (20.12.2026): Zufall-Cover mit pinker Schrift, EN-Cover „RANDOM“ (Bilder in CV_DE/CV_EN, v197js). */\n' + a);
  }
  if (bad) { console.log('  Datei NICHT geschrieben.'); process.exitCode = 1; continue }
  if (s !== s0) { fs.writeFileSync(f, s); console.log('  geschrieben.') } else console.log('  unverändert.');
}

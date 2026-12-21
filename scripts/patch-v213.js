/* patch v213 (21.12.2026): Timons neue Cover für Pass the Phone (19), Wahrheit oder Pflicht (20) und Zufall (18).
   Bilder: docs/cover-entwuerfe/{pass-the-phone,wahrheit,zufall}-v213*.webp, gebaut mit docs/cover-entwuerfe/cover-v213.js
   aus *-v213-original.jpg (Rahmen weg; Englisch: Schriftzug „TRUTH OR DARE“ bzw. „RANDOM“ im selben Look).
   Pass the Phone ist schon englisch: DE und EN gleich.
   node scripts/patch-v213.js index.html [weitere.html …]  – idempotent, meldet „NICHT GEFUNDEN“. */
const fs = require('fs'), path = require('path');
const D = path.join(__dirname, '..', 'docs', 'cover-entwuerfe');
const b64 = f => fs.readFileSync(path.join(D, f)).toString('base64');
const IMG = [['CVB[19]', b64('pass-the-phone-v213.webp')], ['CVBE[19]', b64('pass-the-phone-v213.webp')],
  ['CVB[20]', b64('wahrheit-v213.webp')], ['CVBE[20]', b64('wahrheit-v213-en.webp')]];
const VAR = [['CV_DE', b64('zufall-v213.webp')], ['CV_EN', b64('zufall-v213-en.webp')]];
for (const f of process.argv.slice(2)) {
  let s = fs.readFileSync(f, 'utf8'), bad = 0; const s0 = s; console.log('== ' + f);
  for (const [name, data] of IMG) {
    const re = new RegExp('(\\b' + name.replace(/[[\]]/g, '\\$&') + `='<img src="data:image\\/)(\\w+)(;base64,)([A-Za-z0-9+\\/=]+)"`, 'g'), m = [...s.matchAll(re)];
    if (m.length !== 1) { console.log(`  NICHT GEFUNDEN (${m.length}×): ${name}`); bad++; continue }
    if (m[0][4] === data) { console.log('  schon drin: ' + name); continue }
    s = s.replace(re, (_, a, t, c) => a + 'webp' + c + data + '"'); console.log('  ok: ' + name);
  }
  for (const [v, data] of VAR) {
    const re = new RegExp(v + "='data:image\\/webp;base64,[A-Za-z0-9+\\/=]+'", 'g'), m = s.match(re) || [];
    if (m.length !== 1) { console.log(`  NICHT GEFUNDEN (${m.length}×): ${v}`); bad++; continue }
    if (m[0] === v + "='data:image/webp;base64," + data + "'") { console.log('  schon drin: ' + v); continue }
    s = s.replace(re, () => v + "='data:image/webp;base64," + data + "'"); console.log('  ok: ' + v);
  }
  if (bad) { console.log('  Datei NICHT geschrieben.'); process.exitCode = 1; continue }
  if (s !== s0) { fs.writeFileSync(f, s); console.log('  geschrieben.') } else console.log('  unverändert.');
}

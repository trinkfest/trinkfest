/* patch v238 (26.12.2026): Wahrheit oder Pflicht (#gm20) – neue Hardcore-Pflicht „Ex anrufen“ (Nutzerwunsch, kommt im Werbevideo vor).
   Steht auch in scripts/wahrheit-fragen.js (hc.p, nach „Ruf die letzte Person in deiner Anrufliste an …“). Kein neuer Block.
   node scripts/patch-v238.js index.html [weitere.html …]  – idempotent, meldet „NICHT GEFUNDEN“. */
const fs = require('fs');
const QD = require('./wahrheit-fragen.js');
const hp = QD.hc.p, i = hp.findIndex(q => q[0].startsWith('Ruf deine oder deinen Ex an'));
if (i < 1) { console.log('!! Aufgabe fehlt in wahrheit-fragen.js'); process.exit(1) }
const vor = JSON.stringify(hp[i - 1]), neu = JSON.stringify(hp[i]);

const files = process.argv.slice(2);
if (!files.length) { console.log('node scripts/patch-v238.js index.html [weitere.html …]'); process.exit(1) }
let bad = 0;
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  if (s.includes(neu)) { console.log(f + ': schon drin'); continue }
  const c = s.split(vor).length - 1;
  if (c !== 1) { console.log(`${f}: !! NICHT GEFUNDEN (${c}×)`); bad = 1; continue }
  fs.writeFileSync(f, s.replace(vor, () => vor + ',' + neu)); console.log(f + ': ok, Aufgabe eingebaut');
}
process.exit(bad);

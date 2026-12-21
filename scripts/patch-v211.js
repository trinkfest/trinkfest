/* patch v211 (21.12.2026): Timons Cover für „Wahrheit oder Pflicht“ (#gm20, Spiel 20) statt des Übergangscovers.
   Bilder: docs/cover-entwuerfe/wahrheit-v211.webp (DE) und wahrheit-v211-en.webp (EN „TRUTH OR DARE“),
   gebaut mit docs/cover-entwuerfe/wahrheit-cover-v211.js aus wahrheit-v211-original.jpg (1200x1600), dann
   ffmpeg -vf "crop=1140:1528:30:36,scale=720:965:flags=lanczos" -c:v libwebp -quality 86 (Neon-Rahmen weg, die App zeichnet ihn).
   Ersetzt die Bilder in CVB[20] / CVBE[20] (v210js) und setzt CVE[20] (Englisch auf der Startseite, wie Zufall).
   node scripts/patch-v211.js index.html [weitere.html …]  – idempotent, meldet „NICHT GEFUNDEN“. */
const fs = require('fs'), path = require('path');
const D = path.join(__dirname, '..', 'docs', 'cover-entwuerfe');
const b64 = f => fs.readFileSync(path.join(D, f)).toString('base64');
const JOBS = [['CVB[20]', b64('wahrheit-v211.webp')], ['CVBE[20]', b64('wahrheit-v211-en.webp')]];
for (const f of process.argv.slice(2)) {
  let s = fs.readFileSync(f, 'utf8'), bad = 0; const s0 = s; console.log('== ' + f);
  for (const [name, data] of JOBS) {
    const re = new RegExp('(\\b' + name.replace(/[[\]]/g, '\\$&') + `='<img src="data:image\\/)(\\w+)(;base64,)([A-Za-z0-9+\\/=]+)"`, 'g'), m = [...s.matchAll(re)];
    if (m.length !== 1) { console.log(`  NICHT GEFUNDEN (${m.length}×): ${name}`); bad++; continue }
    if (m[0][4] === data) { console.log('  schon drin: ' + name); continue }
    s = s.replace(re, (_, a, t, c) => a + 'webp' + c + data + '"'); console.log('  ok: ' + name);
  }
  /* Englisch: v158js leert CVE/CVBE, die Startseite sucht das englische Bild in CVE (wie bei Zufall) → CVE[20] mitsetzen */
  const AN = '\n HK[20]=', NEWA = '\n CVE[20]=CVBE[20]; /* v211: englisches Cover auf der Startseite */' + AN;
  if (s.includes('CVE[20]=CVBE[20];')) console.log('  schon drin: CVE[20]');
  else if (s.split(AN).length !== 2) { console.log('  NICHT GEFUNDEN: HK[20]-Zeile'); bad++ }
  else { s = s.replace(AN, () => NEWA); console.log('  ok: CVE[20]') }
  if (bad) { console.log('  Datei NICHT geschrieben.'); process.exitCode = 1; continue }
  if (s !== s0) { fs.writeFileSync(f, s); console.log('  geschrieben.') } else console.log('  unverändert.');
}

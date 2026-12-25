/* v229 (25.12.2026): Impressum mit zwei Klicks erreichbar (Einstellungen → Impressum), eigene Zeile über „Rechtliches“.
   Zurück führt von dort in die Einstellungen. node scripts/patch-v229.js [--datei pfad]. Zweiter Lauf ändert nichts. */
const fs = require('fs'), path = require('path'), i = process.argv.indexOf('--datei'), F = i > 0 ? process.argv[i + 1] : path.join(__dirname, '..', 'index.html');
let s = fs.readFileSync(F, 'utf8').replace(/\r\n/g, '\n');
if (s.includes("['dp','tu','li'].includes(v)")) { console.log('v229 ist schon drin'); process.exit(0) }
const r = (a, b) => { const n = s.split(a).length - 1; if (n != 1) { console.log(`ABBRUCH: ${n}× gefunden: ${a.slice(0, 80)}`); process.exit(1) } s = s.replace(a, () => b) };
const m = s.match(/<div class="xr" role="button" onclick="view11\('im'\)">.*\n/), rc = `<div class="xr" role="button" onclick="view11('rc')">`;
if (!m) { console.log('ABBRUCH: Zeile Impressum nicht gefunden'); process.exit(1) }
r(m[0], ''); r(rc, m[0].replace('background:#64748b', 'background:#8b5cf6') + rc);
r("['dp','im','tu','li'].includes(v)", "['dp','tu','li'].includes(v)");
fs.writeFileSync(F, s); console.log('v229 fertig');

/* patch v209 (21.12.2026): neue Cover von Timon fÃ¼r Boom (7), Wer wÃ¼rde eher? (9) und Zungenbrecher (11).
   Bilder: docs/cover-entwuerfe/{boom,wer,zungenbrecher}-v209.webp, gebaut aus *-v209-original.jpg (1200x1600)
   (Wer: vorher Schriftzug kleiner mit docs/cover-entwuerfe/wer-cover-v209.js, sonst auf der Kachel angeschnitten):
   ffmpeg -i X-original.jpg -vf "crop=1140:1528:30:36,scale=720:965:flags=lanczos" -c:v libwebp -quality 86 X.webp
   (Neon-Rahmen weg, die App zeichnet ihn selbst in der Cover-Farbe; knapp geschnitten, damit der Titel trotz Kachel-Zoom ganz sichtbar bleibt).
   Deutsch: CV + CVB. Englisch: Boom auch neu (CVE + CVBE); Wer/Zungenbrecher behalten vorerst ihre englischen Cover.
   node scripts/patch-v209.js index.html [weitere.html â€¦]  â€“ idempotent, meldet â€žNICHT GEFUNDENâ€œ. */
const fs = require('fs'), path = require('path');
const D = path.join(__dirname, '..', 'docs', 'cover-entwuerfe');
const b64 = f => fs.readFileSync(path.join(D, f)).toString('base64');
const NEW = { 7: b64('boom-v209.webp'), 9: b64('wer-v209.webp'), 11: b64('zungenbrecher-v209.webp') };
const JOBS = [['CV', 7], ['CV', 9], ['CV', 11], ['CVB', 7], ['CVB', 9], ['CVB', 11], ['CVE', 7], ['CVBE', 7]];

/* Grenzen des Objekt-Literals NAME={â€¦} (Backticks beachten) */
function body(s, name) {
  const re = new RegExp('\\b' + name + '=\\{', 'g'), all = [...s.matchAll(re)];
  if (all.length !== 1) return null;
  let i = all[0].index + name.length + 1, dep = 0, bt = false, j = i;
  for (; j < s.length; j++) { const c = s[j]; if (c === '`') bt = !bt; else if (!bt) { if (c === '{') dep++; else if (c === '}' && !--dep) break } }
  return [i, j + 1];
}

for (const f of process.argv.slice(2)) {
  let s = fs.readFileSync(f, 'utf8'), bad = 0; const s0 = s; console.log('== ' + f);
  for (const [map, k] of JOBS) {
    const name = map + '[' + k + ']', b = body(s, map);
    if (!b) { console.log('  NICHT GEFUNDEN: ' + map + '={'); bad++; continue }
    const part = s.slice(b[0], b[1]);
    const re = new RegExp('([{,]' + k + ':`<img src="data:image\\/\\w+;base64,)([A-Za-z0-9+\\/=]+)"', 'g'), m = [...part.matchAll(re)];
    if (m.length === 1) {
      if (m[0][2] === NEW[k]) { console.log('  schon drin: ' + name); continue }
      const np = part.replace(re, (_, a) => a.replace(/image\/\w+/, 'image/webp') + NEW[k] + '"');
      s = s.slice(0, b[0]) + np + s.slice(b[1]); console.log('  ok: ' + name); continue;
    }
    if (m.length === 0 && map === 'CVBE') { /* CVBE hat noch kein Boom: am Anfang einfÃ¼gen */
      if (part.includes('{7:`<img src="data:image/webp;base64,' + NEW[k] + '"')) { console.log('  schon drin: ' + name); continue }
      s = s.slice(0, b[0]) + '{7:`<img src="data:image/webp;base64,' + NEW[k] + '" alt="" draggable="false">`,' + s.slice(b[0] + 1); console.log('  ok (neu): ' + name); continue;
    }
    console.log(`  NICHT GEFUNDEN (${m.length}Ã—): ${name}`); bad++;
  }
  if (bad) { console.log('  Datei NICHT geschrieben.'); process.exitCode = 1; continue }
  if (s !== s0) { fs.writeFileSync(f, s); console.log('  geschrieben.') } else console.log('  unverÃ¤ndert.');
}

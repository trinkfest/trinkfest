/* patch v201 (20.12.2026): „Zufall“ wie die anderen Spiele in den Cover-Farben:
   Spiel-Hintergrund türkis (wie das Cover), Titel + Akzente pink (wie die Cover-Schrift), Knöpfe pink mit weißer Schrift.
   Cover-Schrift im Duell-Stil (schräg, hüpfend, dicke 3D-Kante) mit gelben Strahl-Strichen; EN „RANDOM“.
   Bilder: docs/cover-entwuerfe/zufall-v201.webp + zufall-v201-en.webp (Generator zufall-cover-v201.js).
   node scripts/patch-v201.js index.html [weitere.html …]  – idempotent, meldet „NICHT GEFUNDEN“. */
const fs = require('fs'), path = require('path');
const D = path.join(__dirname, '..', 'docs', 'cover-entwuerfe');
const b64 = f => 'data:image/webp;base64,' + fs.readFileSync(path.join(D, f)).toString('base64');
const COV = [['Cover Zufall DE', 'CV_DE', b64('zufall-v201.webp')], ['Cover Zufall EN', 'CV_EN', b64('zufall-v201-en.webp')]];
const BLOCK = `<style id="v201">
/* v201 (20.12.2026): Zufall in den Cover-Farben – türkis (Hintergrund über GCOL in v201js), pink für Titel und Akzente */
#gm18{--gtc:#ff4fb0;--gr:255,79,176;--zfd:#06303a}
#gm18 .foam .logo{--tc:#ff4fb0;--to:#4a0628;--ts:#2a0316}
#gm18 .foam .rt.on{color:#fff}
#gm18 .zfseg u{background:linear-gradient(#ff8fd0,#ff3aa8)}
#gm18 .zfseg button.on{color:#fff}
#gm18 .zfmg .bxc.on{background:linear-gradient(#ff8fd0,#ff3aa8);border-color:#ffc4e6;color:#fff;box-shadow:inset 0 0 0 1px #ffc4e6,0 0 12px rgba(255,79,176,.85)}
#gm18 .zfsen b{color:#ffb3dd}
#gm18 .zfspot{background:radial-gradient(circle at var(--x,50%) var(--y,50%),transparent 0 62px,rgba(2,22,27,.82) 120px)}
#gm18 .zfmb{background:linear-gradient(165deg,#0f7882,#052a33)}
#gm18 .zfmb h4{color:#ff6cc0}
</style>
<script id="v201js">
/* v201js: Hintergrund von „Zufall“ in Cover-Türkis (palSet liest GCOL beim Öffnen) */
try{GCOL[window.ZF_I]=['#0f7882','#052a33']}catch(e){console.warn('v201',e)}
</script>
`;
for (const f of process.argv.slice(2)) {
  let s = fs.readFileSync(f, 'utf8'), bad = 0; const s0 = s; console.log('== ' + f);
  for (const [name, v, data] of COV) {
    const re = new RegExp(v + "='data:image\\/webp;base64,[A-Za-z0-9+\\/=]+'", 'g'), m = s.match(re) || [];
    if (m.length !== 1) { console.log(`  NICHT GEFUNDEN (${m.length}×): ${name}`); bad++; continue }
    if (m[0] === v + "='" + data + "'") { console.log('  schon drin: ' + name); continue }
    s = s.replace(re, () => v + "='" + data + "'"); console.log('  ok: ' + name);
  }
  if (s.includes('<style id="v201">')) console.log('  schon drin: v201');
  else { const i = s.lastIndexOf('</body>'); if (i < 0) { console.log('  NICHT GEFUNDEN: </body>'); bad++ } else { s = s.slice(0, i) + BLOCK + s.slice(i); console.log('  ok: v201') } }
  if (bad) { console.log('  Datei NICHT geschrieben.'); process.exitCode = 1; continue }
  if (s !== s0) { fs.writeFileSync(f, s); console.log('  geschrieben.') } else console.log('  unverändert.');
}

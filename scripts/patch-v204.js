/* patch v204 (20.12.2026): Pickr-Hinweis im Spiel zeigt das Handy-Symbol (wie im Menü, v203) statt ☝️.
   Eigene SVG-IDs (zfPk2…), damit sie sich nicht mit dem Menü-Symbol doppeln.
   node scripts/patch-v204.js index.html [weitere.html …]  – idempotent, meldet „NICHT GEFUNDEN“. */
const fs = require('fs');
const OLD = '<div class="zfhand">☝️</div>';
for (const f of process.argv.slice(2)) {
  let s = fs.readFileSync(f, 'utf8'), bad = 0; const s0 = s; console.log('== ' + f);
  const m = s.match(/var MODES=\[\['w','🎡','Glücksrad','Wheel'\],\['p','(<svg[^']*<\/svg>)','Pickr','Pickr'\]\];/);
  if (!m) { console.log('  NICHT GEFUNDEN: Pickr-Symbol aus v203'); bad++ }
  else {
    const svg = m[1].replace(/zfPkS/g, 'zfPk2S').replace(/zfPkF/g, 'zfPk2F');
    const NEW = '<div class="zfhand zfhph">' + svg + '</div>';
    const n = s.split(OLD).length - 1;
    if (n === 0 && s.includes(NEW)) console.log('  schon drin: Hinweis-Symbol');
    else if (n !== 1) { console.log(`  NICHT GEFUNDEN (${n}×): Hinweis ☝️`); bad++ }
    else { s = s.replace(OLD, () => NEW); console.log('  ok: Hinweis-Symbol') }
  }
  const CSS = '<style id="v204">\n/* v204 (20.12.2026): Pickr-Hinweis mit Handy-Symbol statt ☝️ */\n#gm18 .zfhph svg{display:block;width:74px;height:74px;filter:drop-shadow(0 4px 10px rgba(0,0,0,.35))}\n</style>\n';
  if (s.includes('<style id="v204">')) console.log('  schon drin: v204');
  else { const i = s.lastIndexOf('</body>'); if (i < 0) { console.log('  NICHT GEFUNDEN: </body>'); bad++ } else { s = s.slice(0, i) + CSS + s.slice(i); console.log('  ok: v204') } }
  if (bad) { console.log('  Datei NICHT geschrieben.'); process.exitCode = 1; continue }
  if (s !== s0) { fs.writeFileSync(f, s); console.log('  geschrieben.') } else console.log('  unverändert.');
}

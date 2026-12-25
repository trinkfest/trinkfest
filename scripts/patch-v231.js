/* v231 (25.12.2026): Lichterkette (v226, .w226l) hängt in den Spielen und Einstellungen HINTER Titel und Knöpfen statt davor.
   Sie steht dafür im .foam direkt vor .logo (gleiche Ebene, Reihenfolge entscheidet). Startseite bleibt.
   Auf Tablet/Laptop wuchs sie mit der Breite und deckte den Titel zu: jetzt höchstens 40px hoch, das Muster wiederholt sich.
   node scripts/patch-v231.js [--datei pfad]. Zweiter Lauf ändert nichts. */
const fs = require('fs'), path = require('path'), i = process.argv.indexOf('--datei'), F = i > 0 ? process.argv[i + 1] : path.join(__dirname, '..', 'index.html');
let s = fs.readFileSync(F, 'utf8').replace(/\r\n/g, '\n');
if (s.includes('/* v231:')) { console.log('v231 ist schon drin'); process.exit(0) }
const r = (a, b) => { const n = s.split(a).length - 1; if (n != 1) { console.log(`ABBRUCH: ${n}× gefunden: ${a.slice(0, 80)}`); process.exit(1) } s = s.replace(a, () => b) };
r("var fo=g.querySelector(':scope>.foam');if(fo)fo.appendChild(el('s','w226l'))})}",
  "var fo=g.querySelector(':scope>.foam');if(fo)fo.insertBefore(el('s','w226l'),fo.querySelector(':scope>.logo'))})} /* v231: Kette hinter den Titel */");
r('</body></html>', `<style id="v231">
/* v231: Lichterkette in Spielen höchstens so groß wie auf dem Handy (Muster wiederholt sich), damit der Titel frei bleibt */
@media (min-width:460px){html.xmas .gm>.foam>.w226l{aspect-ratio:auto;height:40px}}
html.xmas .gm>.foam>.w226l,html.xmas .gm>.foam>.w226l::before,html.xmas .gm>.foam>.w226l::after{background-repeat:repeat-x;background-position:50% 0;background-size:auto 100%}
</style>
</body></html>`);
fs.writeFileSync(F, s); console.log('v231 fertig');

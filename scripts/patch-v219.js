/* patch v219 (21.12.2026): Duell-Countdown – Umrandung in Spielerfarbe auch auf dem iPhone.
   v159 baut die Umrandung mit -webkit-text-stroke + paint-order:stroke. Safari/WKWebView zeichnet den Rand,
   aber der weiche text-shadow in gleicher Farbe überdeckt ihn dort (nur der Schein bleibt sichtbar), Chrome nicht – darum sah es in der Vorschau besser aus.
   Jetzt: Rand aus 16 Schatten im Kreis (Radius = halbe alte Strichbreite: 3,5 px bzw. 4,5 px), sieht in beiden gleich aus.
   node scripts/patch-v219.js [--dry] */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const ring = (r, c) => Array.from({ length: 16 }, (_, i) => {
  const a = i * Math.PI / 8, x = +(r * Math.cos(a)).toFixed(2), y = +(r * Math.sin(a)).toFixed(2);
  return `${x}px ${y}px 0 ${c}`;
}).join(',');
const R = [
  ['@END', `<style id="v219">/* v219 (21.12.2026): Duell-Countdown – Umrandung in Spielerfarbe aus Schatten statt -webkit-text-stroke (Safari/iPhone zeigte den Rand aus v159 nicht) */
#gm15 .dcn .dxst b,#gm15 .dcn .dxst b.go{-webkit-text-stroke:0;paint-order:normal;
 text-shadow:${ring(3.5, 'var(--pc,#8b3dff)')},0 0 22px var(--pc,#8b3dff),0 5px 14px rgba(0,0,0,.6)}
#gm15 .dxfs:not(.v159no) .dxfn b,#gm15 .dxfs:not(.v159no) .dxfn.go b{-webkit-text-stroke:0;paint-order:normal;
 text-shadow:${ring(4.5, 'var(--pc)')},0 0 30px var(--pc),0 6px 16px rgba(0,0,0,.6)}
</style>`]
];
const J = path.join(require('os').tmpdir(), 'patch-v219.json'); fs.writeFileSync(J, JSON.stringify(R));
execFileSync('node', [path.join(__dirname, 'tf-replace.js'), J, ...process.argv.slice(2)], { stdio: 'inherit' });

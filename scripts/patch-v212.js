/* patch v212 (21.12.2026): „Wahrheit oder Pflicht“ (#gm20) – Wünsche von Timon:
   1. „Wähle eine Karte“ über den beiden Karten fällt weg.
   2. Unter der Schluck-Leiste (1 · 2 · 4 · 8 · EX) steht die Kette der Spieler, die vorher dran waren und verdoppelt haben,
      jeweils mit den Schlücken, die sie trinken müssten. Wer gerade trinken würde (zuletzt verdoppelt), leuchtet gelb mit 🍺,
      die davor sind durchgestrichen (aus dem Schneider). Sichtbar auf der Karte und beim Weitergeben.
      Bisherige Verdoppler stehen klein in einer Zeile, der aktuelle Trinker groß darunter. Namen ohne die automatischen Farb-Pillen (.dnc).
      Die Textzeile „X hat verdoppelt – machst du es …“ über der Leiste und der gleiche Satz beim Weitergeben fallen dafür weg.
   Kleine Ersetzungen in v210js + <style id="v212"> vor </body>.
   node scripts/patch-v212.js index.html [weitere.html …]  – idempotent, meldet „NICHT GEFUNDEN“. */
const fs = require('fs');

const REP = [
  ['Ketten-Feld im Panel', `+'<div class="wolad" id="woLad"></div>'`,
    `+'<div class="wolad" id="woLad"></div><div class="woket" id="woKet"></div>'`],
  ['Kette zeichnen', ` $('woLad').innerHTML=LAD.map(function(v,i){return '<span class="'+(i<lv?'dn':i==lv?'on'+(v?'':' ex'):'')+'">'+(v||L('EX','🍺'))+'</span>'}).join('');`,
    ` $('woLad').innerHTML=LAD.map(function(v,i){return '<span class="'+(i<lv?'dn':i==lv?'on'+(v?'':' ex'):'')+'">'+(v||L('EX','🍺'))+'</span>'}).join('');
 /* v212: Kette der Verdoppler unter der Leiste – Spieler chain[i] trinkt LAD[i+1], wenn der Nächste es macht; nur der letzte zählt */
 var kt=$('woKet'),pil=function(pi,i,a){var v=LAD[i+1];return '<span class="'+(a?'on':'dn')+'">'+(a?'🍺 ':'')+'<b class="dnc">'+esc(nm(pi))+'</b><em>'+esc(v?(a?sips(v):String(v)):L('Exen','Chug'))+'</em></span>'};
 if(kt)kt.innerHTML=lv?'<small>'+esc(L('Macht ','If '))+'<b class="dnc">'+esc(h)+'</b>'+esc(L(' es, trinkt:',' does it, this one drinks:'))+'</small>'
  +(lv>1?'<div class="wkh">'+chain.slice(0,lv-1).map(function(pi,i){return pil(pi,i,0)}).join('')+'</div>':'')
  +'<div class="wka">'+pil(chain[lv-1],lv-1,1)+'</div>':'';`]
];

const CSS = `<style id="v212">
/* v212 (21.12.2026): Wahrheit oder Pflicht – ohne „Wähle eine Karte“, Kette der Verdoppler unter der Schluck-Leiste */
#gm20 .wohint{display:none}
#gm20 #wo-pl .woby{display:none!important}
#gm20 .woket{display:none;flex-direction:column;align-items:center;gap:6px;text-align:center;margin-top:-4px}
#gm20 #wo-pl[data-st=card] .woket:not(:empty),#gm20 #wo-pl[data-st=pass] .woket:not(:empty){display:flex}
#gm20 .woket small{font:800 11px var(--fn);color:rgba(255,255,255,.8);letter-spacing:.2px}
#gm20 .woket>div{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px 6px;max-width:100%}
#gm20 .woket span{display:inline-flex;align-items:center;gap:5px;max-width:100%;padding:4px 10px;border-radius:99px;font:800 12px/1.2 var(--fn);color:#fff;background:rgba(255,255,255,.1);border:1.5px solid rgba(255,255,255,.25)}
#gm20 .woket span b.dnc{font:800 12px/1.2 var(--fn);text-shadow:none;color:inherit;overflow-wrap:anywhere}
#gm20 .woket .wkh span{padding:3px 8px;font-size:11px}#gm20 .woket .wkh span b.dnc{font-size:11px}
#gm20 .woket span em{font-style:normal;font:400 12px/1 "Lilita One",var(--fn);padding:2px 6px;border-radius:99px;background:rgba(255,255,255,.16)}
#gm20 .woket span.dn{opacity:.55}
#gm20 .woket span.dn b{text-decoration:line-through;text-decoration-thickness:1.5px}
#gm20 .woket span.on{background:#ffd23f;border-color:#fff;color:#22124d;box-shadow:0 0 14px rgba(255,210,63,.7)}
#gm20 .woket span.on em{background:rgba(34,18,77,.14)}
#gm20 .woket small b.dnc{font:inherit;text-shadow:none;color:#fff}
#gm20 .wopass p{display:none}
</style>`;

const files = process.argv.slice(2);
if (!files.length) { console.log('node scripts/patch-v212.js index.html [weitere.html …]'); process.exit(1) }
for (const f of files) {
  let s = fs.readFileSync(f, 'utf8'), n = 0;
  for (const [name, a, b] of REP) {
    if (s.includes(b)) { console.log(`  = ${name} (schon drin)`); continue }
    const c = s.split(a).length - 1;
    if (c !== 1) { console.log(`  !! ${name}: NICHT GEFUNDEN (${c}×)`); continue }
    s = s.replace(a, b); n++; console.log(`  ok ${name}`);
  }
  if (s.includes('<style id="v212">')) console.log('  = v212-Block (schon drin)');
  else { const i = s.lastIndexOf('</body>'); if (i < 0) console.log('  !! </body> NICHT GEFUNDEN'); else { s = s.slice(0, i) + CSS.replace(/\r?\n/g, '\r\n') + '\r\n' + s.slice(i); n++; console.log('  ok v212-Block angehängt') } }
  if (n) fs.writeFileSync(f, s);
  console.log(f + ': ' + n + ' Änderung(en)');
}

/* v227 (25.12.2026): Aufräumen und Feinschliff. node scripts/patch-v227.js [--dry]
   1 Roter Fehlerkasten nur noch am Entwickler-Rechner (http://localhost) oder mit localStorage tf_debug=1
   2 Punktmuster im Hintergrund (dcrp) springt in 0,5-px-Schritten statt 60× pro Sekunde neu zu malen (Strom, sieht gleich aus)
   3 Doppelt eingebettete Cover verweisen auf das erste Bild (gleiche Bilder, Datei ca. 1,7 MB kleiner)
   4 Nie aufgerufene Funktionen entfernt
   5 <style id="v227">: Kontrast der kleinen Überschriften und des rosa Zufall-Knopfs
   Bricht ab, wenn eine Stelle nicht genau einmal vorkommt. Zweiter Lauf ändert nichts. */
const fs = require('fs'), path = require('path'), F = path.join(__dirname, '..', 'index.html');
let s = fs.readFileSync(F, 'utf8'); const vor = s.length;
if (s.includes('id="v227"')) { console.log('v227 ist schon drin'); process.exit(0) }
const r = (a, b) => { const n = s.split(a).length - 1; if (n != 1) { console.log(`ABBRUCH: ${n}× gefunden: ${a.slice(0, 80)}`); process.exit(1) } s = s.replace(a, () => b) };

/* 1 – in der iPhone-App heißt die Adresse capacitor://localhost, deshalb zusätzlich auf http prüfen */
r("window.onerror=function(m,s,l,c){try{var d=document.getElementById('tferr');", "window.onerror=function(m,s,l,c){try{var dev=/^http:$/.test(location.protocol)&&/^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname);try{dev=dev||localStorage.getItem('tf_debug')=='1'}catch(e){}if(!dev)return;var d=document.getElementById('tferr');");

/* 2 */
r('animation:dcrp 40s linear infinite}', 'animation:dcrp 40s steps(120) infinite}');

/* 3 – jedes große Bild nur einmal; Einträge mit gleichem <img …> werden zu einem Verweis */
const lies = (zeile, name) => { const m = zeile.match(new RegExp('\\b' + name + '=\\{')); if (!m) return null; const o = {}; let i = m.index + m[0].length;
  while (zeile[i] != '}') { const k = /^(\d+):/.exec(zeile.slice(i, i + 6)); if (!k) return null; const a = i + k[0].length; if (zeile[a] != '`') { const e = zeile.slice(a, a + 40).match(/^[\w[\]]+/)[0]; i = a + e.length } else { const e = zeile.indexOf('`', a + 1); o[k[1]] = zeile.slice(a, e + 1); i = e + 1 } if (zeile[i] == ',') i++ } return o };
const L = s.split('\n'), cvZ = L.findIndex(l => l.startsWith('const CV={0:`<img')); if (cvZ < 0) { console.log('ABBRUCH: CV nicht gefunden'); process.exit(1) }
const CV = lies(L[cvZ], 'CV'); let n = 0, spar = 0;
for (const name of ['CVE', 'CVB', 'CVBE']) { const z = L.findIndex(l => new RegExp('\\b' + name + '=\\{\\d+:`<img').test(l)); if (z <= cvZ) { console.log('ABBRUCH: ' + name); process.exit(1) }
  const o = lies(L[z], name); for (const [k, v] of Object.entries(o)) if (CV[k] === v) { const a = `${k}:${v}`, st = L[z].search(new RegExp('\\b' + name + '=\\{')), p = L[z].indexOf(a, st); L[z] = L[z].slice(0, p) + `${k}:CV[${k}]` + L[z].slice(p + a.length); n++; spar += v.length } }
s = L.join('\n');
for (const [a, b] of [['CV[13]', 'CVB[13]'], ['CVB[19]', 'CVBE[19]']]) { const w = x => { const i = s.indexOf(x + '=') + x.length + 1, q = s[i]; return [i, s.indexOf(q, i + 1) + 1] }, A = w(a), B = w(b), va = s.slice(...A), vb = s.slice(...B); if (va.length < 1e4 || va !== vb || B[0] < A[0]) { console.log('nicht gleich, bleibt: ' + b); continue } s = s.slice(0, B[0]) + a + s.slice(B[1]); n++; spar += vb.length }

/* 4 – bpSolo und sqSolo bleiben, die Tests brauchen sie */
for (const f of ["function wrtall(){const A=WRQ.filter(c=>c.k!='spi'||window.spOn());if(wrSel.size==A.length)wrSel.clear();else A.forEach(c=>wrSel.add(c.k));wrsetup()}",
  'function toggleSnd(){const on=bxVol==0;setSnd(on,true);if(on)bxprev()}', "function closeQ(){sqStop();gm13.classList.remove('on')}",
  "function sqCfgAll(){const H=SQH;if(!H||H.ph!='lobby')return;H.cfg.c=Object.keys(SQK);hBc()}"]) r(f, '');

/* 5 */
r('</body></html>', `<style id="v227">
/* v227: besser lesbar, Look bleibt */
.bxh{color:rgba(255,255,255,.96)}
#gm18 .zfmg .bxc.on{text-shadow:0 1px 2px rgba(92,0,56,.75),0 0 1px rgba(92,0,56,.6)}
</style>
</body></html>`);
if (!process.argv.includes('--dry')) fs.writeFileSync(F, s);
console.log(`${n} doppelte Cover ersetzt (${Math.round(spar / 1024)} KB), Datei ${(vor / 1e6).toFixed(2)} → ${(s.length / 1e6).toFixed(2)} MB`);

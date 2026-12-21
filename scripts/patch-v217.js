/* patch v217 (21.12.2026): Duell-Rundenergebnis (#d-rs) ohne Scrollen auch auf kleinen iPhones (375×667) mit 10 Spielern im Normal-Modus.
   dlFitV (v139js) verdichtet in 3 Stufen; reicht das nicht, kommt jetzt Stufe 4 (nur Seite rs):
   „bekommt N Strafpunkte“ einzeilig und kleiner, Zeilen enger. Große Bildschirme bleiben unverändert.
   node scripts/patch-v217.js [--dry] */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const R = [
  ['@END', `<style id="v217">/* v217 (21.12.2026): Duell-Rundenergebnis – Stufe 4 der Verdichtung (dlfit4, nur wenn Stufe 1–3 nicht reichen) */
#gm15 #d-rs.dlfit4 .rsx .rbd{padding:3px 10px;margin-bottom:2px}
#gm15 #d-rs.dlfit4 .rsx .rbd em{font-size:10px;max-width:64%;white-space:nowrap}
#gm15 #d-rs.dlfit4 .rsx .rbd .dnc{font-size:12px}
#gm15 #d-rs.dlfit4 .rsx .rsg{margin:3px 0 2px}
</style>
<script id="v217js">/* v217js (21.12.2026): dlFitV um Stufe 4 für das Rundenergebnis erweitern. Bleibt es dann noch zu lang, Stufe 4 wieder weg (Text bricht dann wie bisher um). */
(function(){try{
var _f=window.dlFitV;if(!_f)return;
window.dlFitV=function dlFitV(v){var e=null;try{e=dlEl(v);if(e)e.classList.remove('dlfit4')}catch(x){}var r=_f.apply(this,arguments);try{if(e&&v=='rs'){
 if(e.scrollHeight>e.clientHeight+1){e.classList.add('dlfit4');
  var bad=[].some.call(e.querySelectorAll('.rsx .rbd em'),function(x){return x.scrollWidth>x.clientWidth+.5});if(bad)e.classList.remove('dlfit4')}}}catch(x){}return r};
}catch(e){console.error('v217',e)}})();
</script>`]
];
const J = path.join(require('os').tmpdir(), 'patch-v217.json'); fs.writeFileSync(J, JSON.stringify(R));
execFileSync('node', [path.join(__dirname, 'tf-replace.js'), J, ...process.argv.slice(2)], { stdio: 'inherit' });

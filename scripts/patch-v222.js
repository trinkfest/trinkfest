/* patch v222 (21.12.2026): Pass the Phone (#gm19) + Wer würde eher? (#gm9) im Stil von „Wahrheit oder Pflicht“ – Wünsche von Timon:
   1. Beide Spiele im Neon-Look von Wahrheit oder Pflicht (Karte mit Farbrahmen + weißem Punkte-Inneren, Kategorie-Pille,
      leuchtende Kategorie-Kacheln, Hintergrund mit Lichtflecken, keine fliegenden Emojis), in den Farben ihres Covers:
      Pass the Phone = Nachtblau/Neon-Cyan, Titel gelb mit orangem Rand; Wer würde eher = Orange/Gold, Titel lila mit weißem Rand.
   2. Pass the Phone: Frage-Karte nicht mehr bis zum Rand, rundum Luft (18 px), damit man sie komplett sieht.
   3. Das „?“ steht nie hinter dem Titel: Titel einzeilig, max. 22 px, mittig auf Höhe des Zurück-Knopfs (tfLogoFit).
      Ursache auch bei Wahrheit oder Pflicht (v215): der alte Titel-Anpasser aus v103js setzte nach JEDEM Fingertipp die
      Titelgröße zurück (bis 21 px) – jetzt lässt er #gm9, #gm19 und #gm20 in Ruhe.
   node scripts/patch-v222.js index.html [weitere.html …]  – idempotent, meldet „NICHT GEFUNDEN“. */
const fs = require('fs');

const REP = [
  ['v103js: alter Titel-Anpasser lässt #gm9/#gm19/#gm20 aus',
    `document.querySelectorAll('.gm .foam .logo').forEach(function(e){e.style.fontSize='';`,
    `document.querySelectorAll('.gm:not(#gm9):not(#gm19):not(#gm20) .foam .logo').forEach(function(e){e.style.fontSize='';`],
];

/* Funktion logo() in v198js (Pass the Phone) durch tfLogoFit ersetzen */
const PP_START = '/* Titel: im Spiel stehen ? und Dreh-Knopf rechts – Titel mittig zwischen den Knöpfen und so klein, dass er passt */';
const PP_END = 'window.ppLogo=logo;';
const PP_NEW = `/* v222: Titel einzeilig auf Höhe des Zurück-Knopfs, „?“ nie dahinter (tfLogoFit aus v222js) */
function logo(){try{tfLogoFit($('gm19'),22)}catch(e){}}
window.ppLogo=logo;`;

const JS = `<script id="v222js">
/* v222js (21.12.2026): gemeinsamer Titel für #gm9 (Wer würde eher?) und #gm19 (Pass the Phone):
   einzeilig, max. 22 px, symmetrisch ab 16 px, sonst zwischen Zurück und „?“/Dreh-Knopf bis 11 px, 14 px Abstand,
   Mitte auf Mitte mit dem Zurück-Knopf. Neu messen bei Ansichtswechsel (MutationObserver), Schrift geladen, Größe geändert. */
(function(){try{
function fitT(g,max){if(!g||!g.classList.contains('on'))return;var f=g.querySelector(':scope>.foam'),lg=f&&f.querySelector('.logo'),bk=f&&f.querySelector('.sr:not(.qm):not(.rt)');if(!lg)return;
 lg.style.left=lg.style.right=lg.style.fontSize=lg.style.top='';
 var vis=function(b){return b&&!b.hidden&&b.offsetWidth&&getComputedStyle(b).display!='none'};
 var bx=[].slice.call(f.querySelectorAll('.qm,.rt')).filter(vis),GAP=14;
 var lft=vis(bk)?bk.offsetLeft+bk.offsetWidth:40,mn=bx.length?Math.min.apply(null,bx.map(function(b){return b.offsetLeft})):f.clientWidth-lft,rgt=f.clientWidth-mn;
 var sc=lg.getBoundingClientRect().width/(lg.offsetWidth||1)||1,rg=document.createRange();
 var wd=function(){rg.selectNodeContents(lg);return rg.getBoundingClientRect().width/sc};
 var fit=function(l,r,hi,lo){lg.style.left=l+'px';lg.style.right=r+'px';var fs=hi,k=0;lg.style.fontSize=fs+'px';while(wd()>lg.clientWidth&&fs>lo&&k++<40){fs-=.5;lg.style.fontSize=fs+'px'}return wd()<=lg.clientWidth};
 var ins=Math.max(lft,rgt)+GAP;if(!fit(ins,ins,max||22,16))fit(lft+GAP,rgt+GAP,max||22,11);
 if(vis(bk)&&lg.offsetParent){var pr=lg.offsetParent.getBoundingClientRect(),br=bk.getBoundingClientRect();lg.style.top=Math.round(((br.top+br.height/2)-pr.top)/sc-lg.offsetHeight/2)+'px'}}
window.tfLogoFit=fitT;
var all=function(){['gm9','gm19'].forEach(function(id){var g=document.getElementById(id);if(g&&g.classList.contains('on'))fitT(g,22)})};
window.tfLogoAll=all;
var obs=function(id){var g=document.getElementById(id);if(!g||g.__v222)return;g.__v222=1;
 new MutationObserver(function(){requestAnimationFrame(function(){fitT(g,22)})}).observe(g,{attributes:true,attributeFilter:['class','data-v']})};
obs('gm9');obs('gm19');setTimeout(function(){obs('gm19')},0);
var _op=window.openPP;if(_op)window.openPP=function(){var r=_op.apply(this,arguments);obs('gm19');requestAnimationFrame(function(){fitT(document.getElementById('gm19'),22)});return r};
try{document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){setTimeout(all,30)});document.fonts&&document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',function(){setTimeout(all,30)})}catch(e){}
addEventListener('resize',function(){setTimeout(all,60)});
}catch(e){console.warn('v222js',e)}})();
</script>`;

const CSS = `<style id="v222">
/* v222 (21.12.2026): Pass the Phone + Wer würde eher im Wahrheit-oder-Pflicht-Stil, Farben vom Cover */
#gm9 .dcr,#gm19 .dcr{display:none}
#gm9 .foam .logo,#gm19 .foam .logo{font-family:"Lilita One",var(--fn),system-ui,sans-serif;font-weight:400;font-size:22px;letter-spacing:.4px;text-transform:none;-webkit-text-stroke:0;text-align:center;white-space:nowrap;line-height:1.1;height:auto!important;transform:none;bottom:auto;margin:0;pointer-events:none;overflow:visible;
 text-shadow:1.5px 0 0 var(--to),-1.5px 0 0 var(--to),0 1.5px 0 var(--to),0 -1.5px 0 var(--to),1px 1px 0 var(--to),-1px 1px 0 var(--to),1px -1px 0 var(--to),-1px -1px 0 var(--to),0 3.5px 0 var(--ts),0 0 14px var(--tg)}
#gm9 .foam .sr,#gm19 .foam .sr{position:relative;z-index:3}
#gm9 .foam .qm,#gm9 .foam .rt,#gm19 .foam .qm,#gm19 .foam .rt{z-index:4}
#gm9 .vw.su .one,#gm19 .vw.su .one{margin-bottom:18px}
#gm9 .vw.su .bxh,#gm19 .vw.su .bxh,#gm9 .vw.su .bxn,#gm19 .vw.su .bxn{text-align:center}
/* Frage-Karte: Farbrahmen + weißes Inneres mit Punkten, rundum Luft */
#gm9 #w-pl .wrq,#gm19 #pp-pl .wrq{margin:0 18px;padding:18px 16px 20px;border-radius:24px;border:5px solid transparent;color:#16122e;
 background:radial-gradient(circle at 1.5px 1.5px,rgba(var(--kg),.15) 1.2px,transparent 1.6px) 0 0/11px 11px padding-box,linear-gradient(#fff,#fff) padding-box,linear-gradient(150deg,var(--k1),var(--k2)) border-box;
 box-shadow:0 0 0 2px rgba(255,255,255,.9),0 0 26px rgba(var(--kg),.6),0 8px 0 rgba(0,0,0,.28)}
#gm9 #w-pl .wrq b,#gm19 #ppQ{color:#16122e}
#gm9 .wrdr b,#gm19 .wrdr b{font:400 18px/1.2 "Lilita One",var(--fn);letter-spacing:.2px;color:var(--gtc);text-shadow:0 0 16px rgba(var(--gr),.55),0 2.5px 0 rgba(0,0,0,.3);max-width:270px!important;margin:0 auto}
#gm9 .wrdr small,#gm19 .wrdr small{font:800 12px var(--fn);opacity:.9}
#gm9 .wrn,#gm19 .wrn{font:800 11px var(--fn);opacity:.8}
/* Pass the Phone: Nachtblau + Neon-Cyan, Titel gelb/orange wie das Cover */
#gm19{--gtc:#ffd23f;--gr:255,210,63;--k1:#2ad4ff;--k2:#4a3dff;--kg:42,170,255;
 --bg:radial-gradient(circle at 50% 0%,rgba(90,150,255,.55),transparent 55%),radial-gradient(circle at 8% 88%,rgba(42,212,255,.3),transparent 45%),radial-gradient(circle at 94% 78%,rgba(170,60,255,.34),transparent 48%),linear-gradient(170deg,#2236d8,#141c8e 50%,#0b0c4a)!important}
#gm19 .foam .logo{color:#ffd23f;--to:#e8501a;--ts:#7a1405;--tg:rgba(255,170,40,.55)}
#gm19 #pp-su .wrcg .bxc.on{background:linear-gradient(150deg,#2ad4ff,#4a3dff);border-color:#fff;color:#fff;box-shadow:0 0 0 1px #fff inset,0 0 14px rgba(42,212,255,.8)}
#gm19 .pptag{margin:0 0 10px;padding:5px 12px;background:linear-gradient(150deg,#2ad4ff,#4a3dff);color:#fff;font:400 12px/1 "Lilita One",var(--fn);letter-spacing:.9px;box-shadow:0 2px 0 rgba(0,0,0,.15)}
#gm19 #ppPre{color:#3b4bdc}
#gm19 #ppQ{font:900 20px/1.28 var(--fn)}
#gm19 #pp-pl>.bt{margin-left:16px;margin-right:16px;width:auto}
/* Wer würde eher: Orange/Gold + Lila, Titel lila mit weißem Rand wie das Cover */
#gm9{--gtc:#ffffff;--gr:255,255,255;--k1:#b26bff;--k2:#6a2bd9;--kg:150,80,255;
 --bg:radial-gradient(circle at 50% 18%,rgba(255,222,110,.6),transparent 52%),radial-gradient(circle at 8% 92%,rgba(255,120,30,.35),transparent 45%),linear-gradient(176deg,#f2a020,#d46c10 45%,#7a3a0c 82%,#4a2108)!important}
#gm9 .foam .logo{color:#a24dff;--to:#fff;--ts:#3d1470;--tg:rgba(120,40,220,.45)}
#gm9 .one,#gm9 .wrhint,#gm9 .wrdr,#gm9 .wrn,#gm9 .bxh,#gm9 .bxn{text-shadow:0 1.5px 0 rgba(110,45,0,.5)}
#gm9 .plb{border-color:#a24dff!important;box-shadow:0 0 0 1px rgba(255,255,255,.5) inset,0 0 14px rgba(162,77,255,.6)!important}
#gm9 #w-su .wrcg .bxc.on{background:linear-gradient(150deg,#b26bff,#6a2bd9);border-color:#fff;color:#fff;box-shadow:0 0 0 1px #fff inset,0 0 14px rgba(162,77,255,.85)}
#gm9 .wrdr b{color:#fff;text-shadow:0 0 14px rgba(162,77,255,.6),0 2.5px 0 rgba(61,20,112,.7)}
#gm9 #w-pl .wrq b{font:900 21px/1.28 var(--fn)}
@media (prefers-reduced-motion:reduce){#gm9 #w-pl .wrq,#gm19 #pp-pl .wrq{animation:none}}
</style>`;

const files = process.argv.slice(2);
if (!files.length) { console.log('node scripts/patch-v222.js index.html [weitere.html …]'); process.exit(1) }
for (const f of files) {
  let s = fs.readFileSync(f, 'utf8'), n = 0;
  const crlf = s.includes('\r\n'), nl = t => crlf ? t.replace(/\r?\n/g, '\r\n') : t;
  for (const [name, a, b] of REP) {
    if (s.includes(b)) { console.log(`  = ${name} (schon drin)`); continue }
    const c = s.split(a).length - 1;
    if (c !== 1) { console.log(`  !! ${name}: NICHT GEFUNDEN (${c}×)`); continue }
    s = s.replace(a, b); n++; console.log(`  ok ${name}`);
  }
  if (s.includes('/* v222: Titel einzeilig auf Höhe')) console.log('  = Pass-the-Phone-Titel (schon drin)');
  else {
    const a = s.indexOf(PP_START), c = s.split(PP_START).length - 1, b = a < 0 ? -1 : s.indexOf(PP_END, a);
    if (c !== 1 || b < 0) console.log(`  !! Pass-the-Phone-Titel: NICHT GEFUNDEN (${c}×)`);
    else { s = s.slice(0, a) + nl(PP_NEW) + s.slice(b + PP_END.length); n++; console.log('  ok Pass-the-Phone-Titel ersetzt') }
  }
  for (const [id, block] of [['<style id="v222">', CSS], ['<script id="v222js">', JS]]) {
    if (s.includes(id)) { console.log(`  = ${id} (schon drin)`); continue }
    const i = s.lastIndexOf('</body>'); if (i < 0) { console.log('  !! </body> NICHT GEFUNDEN'); continue }
    s = s.slice(0, i) + nl(block) + (crlf ? '\r\n' : '\n') + s.slice(i); n++; console.log(`  ok ${id} angehängt`);
  }
  if (n) fs.writeFileSync(f, s);
  console.log(f + ': ' + n + ' Änderung(en)');
}

/* patch v215 (21.12.2026): „Wahrheit oder Pflicht“ (#gm20) – Titel-Wünsche von Timon:
   1. Das „?“ (Spielregeln) verschwindet nicht mehr hinter dem Titel: Titel kleiner (max. 20 px statt 24 px),
      mindestens 14 px Abstand zu den Knöpfen, „?“/Neustart liegen über dem Titel, und der Titel wird neu
      gemessen, sobald die Schrift „Lilita One“ geladen ist oder sich die Größe ändert (vorher wurde mit der
      schmaleren Ersatzschrift gemessen, danach lief der Titel unter das „?“).
   2. Im Spiel steht der Titel immer einzeilig auf derselben Höhe wie der Zurück-Knopf (Mitte auf Mitte).
      Passt er mittig nicht ab 16 px, rückt er zwischen Zurück- und „?“-Knopf und wird bis 11 px kleiner – nie zweizeilig.
   Ersetzt die Funktion logo() aus v210js + <style id="v215"> vor </body>.
   node scripts/patch-v215.js index.html [weitere.html …]  – idempotent, meldet „NICHT GEFUNDEN“. */
const fs = require('fs');

const OLD_START = '/* Titel mittig zwischen den Knöpfen mit Abstand; passt er nicht ab 17 px in eine Zeile, zweizeilig */';
const OLD_END = 'window.woLogo=logo;';
const NEW = `/* v215: Titel einzeilig, max. 20 px, mittig auf Höhe des Zurück-Knopfs; passt er mittig nicht ab 16 px, zwischen Zurück und „?“ bis 11 px */
function logo(){var g=$('gm20');if(!g||!g.classList.contains('on'))return;var f=g.querySelector('.foam'),lg=f&&f.querySelector('.logo'),q=f&&f.querySelector('.qm'),rt=f&&f.querySelector('.rt'),bk=f&&f.querySelector('.sr:not(.qm):not(.rt)');if(!lg||!q)return;
 lg.classList.remove('l2');lg.innerHTML=LANG=='en'?'Truth or Dare':'Wahrheit oder Pflicht';lg.style.left=lg.style.right=lg.style.fontSize=lg.style.top='';
 var bx=[q];if(rt&&!rt.hidden&&rt.offsetWidth)bx.push(rt);var mn=Math.min.apply(null,bx.map(function(b){return b.offsetLeft})),GAP=14;
 var lft=bk?bk.offsetLeft+bk.offsetWidth:40,rgt=f.clientWidth-mn;
 var sc=lg.getBoundingClientRect().width/(lg.offsetWidth||1)||1,rg=document.createRange();
 var wd=function(){rg.selectNodeContents(lg);return rg.getBoundingClientRect().width/sc};
 var fit=function(l,r,hi,lo){lg.style.left=l+'px';lg.style.right=r+'px';var fs=hi,k=0;lg.style.fontSize=fs+'px';while(wd()>lg.clientWidth&&fs>lo&&k++<40){fs-=.5;lg.style.fontSize=fs+'px'}return wd()<=lg.clientWidth};
 var ins=Math.max(lft,rgt)+GAP;
 if(!fit(ins,ins,20,16))fit(lft+GAP,rgt+GAP,20,11);
 if(bk&&lg.offsetParent){var pr=lg.offsetParent.getBoundingClientRect(),br=bk.getBoundingClientRect();lg.style.top=Math.round(((br.top+br.height/2)-pr.top)/sc-lg.offsetHeight/2)+'px'}}
window.woLogo=logo;
/* v215: neu messen, wenn die Titelschrift geladen ist oder sich die Größe ändert */
try{document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){setTimeout(logo,30)});document.fonts&&document.fonts.addEventListener&&document.fonts.addEventListener('loadingdone',function(){setTimeout(logo,30)})}catch(e){}
addEventListener('resize',function(){setTimeout(logo,60)});`;

const CSS = `<style id="v215">
/* v215 (21.12.2026): Wahrheit oder Pflicht – Titel einzeilig auf Höhe des Zurück-Knopfs, „?“ nie dahinter */
#gm20 .foam .logo{white-space:nowrap;line-height:1.1;height:auto!important;transform:none;bottom:auto;margin:0;pointer-events:none;overflow:visible}
#gm20 .foam .sr{position:relative;z-index:3}
#gm20 .foam .qm,#gm20 .foam .rt{z-index:4}
</style>`;

const files = process.argv.slice(2);
if (!files.length) { console.log('node scripts/patch-v215.js index.html [weitere.html …]'); process.exit(1) }
for (const f of files) {
  let s = fs.readFileSync(f, 'utf8'), n = 0;
  const crlf = s.includes('\r\n');
  if (s.includes('/* v215: Titel einzeilig')) console.log('  = Titel-Funktion (schon drin)');
  else {
    const a = s.indexOf(OLD_START), c = s.split(OLD_START).length - 1;
    const b = a < 0 ? -1 : s.indexOf(OLD_END, a);
    if (c !== 1 || b < 0) console.log(`  !! Titel-Funktion: NICHT GEFUNDEN (${c}×)`);
    else { s = s.slice(0, a) + (crlf ? NEW.replace(/\r?\n/g, '\r\n') : NEW) + s.slice(b + OLD_END.length); n++; console.log('  ok Titel-Funktion ersetzt') }
  }
  if (s.includes('<style id="v215">')) console.log('  = v215-Block (schon drin)');
  else { const i = s.lastIndexOf('</body>'); if (i < 0) console.log('  !! </body> NICHT GEFUNDEN'); else { s = s.slice(0, i) + (crlf ? CSS.replace(/\r?\n/g, '\r\n') : CSS) + (crlf ? '\r\n' : '\n') + s.slice(i); n++; console.log('  ok v215-Block angehängt') } }
  if (n) fs.writeFileSync(f, s);
  console.log(f + ': ' + n + ' Änderung(en)');
}

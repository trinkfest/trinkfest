/* patch v214 (21.12.2026): Zufall (#gm18) im Spiel (Glücksrad, Pickr):
   - Kopfzeile: Titel „Zufall“ und „?“ weg; Umschalter „Spieler | Eigene Felder“ oben mittig zwischen Zurück- und Dreh-Knopf, Dreh-Knopf rückt an die Stelle des „?“.
   - Deko-Emojis blenden unter der Kopfzeile aus (nichts läuft hinter dem Zurück-Knopf durch).
   - Pickr: kein „Du bist dran!“, Gewinner-Punkt bleibt 3 s, dann neue Runde (auch wenn Finger liegen bleiben).
   node scripts/patch-v214.js  → schreibt scripts/patch-v214.json und ruft tf-replace auf. */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const R = [
 ["if(PK.st=='done'){if(PK.f.size)return;pkReset()}if(PK.f.size>=10)return;", "if(PK.st=='done')return;if(PK.f.size>=10)return;"],
 ["if(PK.st=='done'){if(!PK.f.size)PK.t=setTimeout(function(){if(PK.st=='done'&&!PK.f.size)pkReset()},2600);return}", "if(PK.st=='done')return;/* v214: Reset nach 3 s in pkPick */"],
 [" var el=$('zfPk'),lb=document.createElement('div');lb.className='zfwl';lb.textContent=T('Du bist dran!','You are up!');el.appendChild(lb);\n var lw=lb.offsetWidth,x=Math.max(lw/2+6,Math.min(el.clientWidth-lw/2-6,W.x)),y=W.y-58;if(y-lb.offsetHeight<6)y=W.y+58+lb.offsetHeight;lb.style.left=x+'px';lb.style.top=y+'px';\n $('zfCnt').textContent=T('Finger weg – dann neue Runde','Lift fingers for a new round')}",
  " /* v214: kein „Du bist dran!“, Punkt bleibt 3 s, dann neue Runde */\n $('zfCnt').textContent='';clearTimeout(PK.t);PK.t=setTimeout(function(){if(PK.st=='done')pkReset()},3000)}"],
 ["function srcDraw(){[].forEach.call($('zfSt').querySelectorAll('.zfsg button')", "function srcDraw(){[].forEach.call(gm.querySelectorAll('.zfsg button')"],
 [" $('zfWh').onclick=spin}", " $('zfWh').onclick=spin;if(window.zfHead)zfHead(gm)}"],
 ["el.addEventListener('contextmenu',function(e){e.preventDefault()});pkReset(true)}", "el.addEventListener('contextmenu',function(e){e.preventDefault()});pkReset(true);if(window.zfHead)zfHead(gm)}"],
 ["@END", `<style id="v214">
/* v214 (21.12.2026): Zufall im Spiel – kein Titel/„?“, Umschalter Spieler|Eigene Felder oben mittig, Dreh-Knopf rechts, Deko nicht hinter der Kopfzeile */
#gm18[data-v=pl] #zfLogo{visibility:hidden}
#gm18[data-v=pl] .foam .qm{visibility:hidden;pointer-events:none}
#gm18[data-v=pl] #zfRt{left:auto!important;right:10px!important}
#gm18 .foam .zfsrc{position:absolute;left:46px;right:46px;top:16px;width:auto;height:30px;margin:0;display:flex;justify-content:center;z-index:3}
#gm18:not([data-v=pl]) .foam .zfsrc{display:none}
#gm18 .foam .zfsg{max-width:none;width:100%;height:30px;padding:2px;border-radius:15px}
#gm18 .foam .zfsg button{flex:1 1 auto;margin:0;height:26px;border-radius:13px;padding:0 4px;font-size:11px;line-height:1;justify-content:center;text-align:center}
#gm18 .dcr{-webkit-mask-image:linear-gradient(to bottom,transparent 0,transparent 58px,#000 96px);mask-image:linear-gradient(to bottom,transparent 0,transparent 58px,#000 96px)}
#gm18 .zfwl{display:none}
#gm18 .zfwm .zfwh{margin-top:16px}
</style>
<script id="v214js">
/* v214js (21.12.2026): Zufall – Umschalter Spieler|Eigene Felder aus der Spielfläche in die Kopfzeile (mittig) holen.
   Wird am Ende von wheelBuild/pkBuild (v197js) aufgerufen; beim Pickr fliegt ein alter Umschalter raus. */
window.zfHead=function zfHead(gm){try{var f=gm.querySelector('.foam');if(!f)return;
 [].forEach.call(f.querySelectorAll('.zfsrc'),function(x){x.remove()});
 var s=gm.querySelector('#zfSt .zfsrc');if(s)f.appendChild(s)}catch(e){}};
</script>`]
];
const J = path.join(require('os').tmpdir(), 'patch-v214.json'); fs.writeFileSync(J, JSON.stringify(R));
execFileSync('node', [path.join(__dirname, 'tf-replace.js'), J, ...process.argv.slice(2)], { stdio: 'inherit' });

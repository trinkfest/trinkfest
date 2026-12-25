/* v234 (25.12.2026): Duell-Endstand neu. Alle Spieler auf einer Seite (2–10, ohne Scrollen), jeder mit Schlücken, Balken im Vergleich,
   Siegen und Aufteilung Duell/Tipps. Bleibt im Duell-Rot (vorher harter Sprung auf Weiß), Zeilen kommen fast gleichzeitig, Zahlen rollen per transform,
   Konfetti fällt per transform statt top. Ersetzt dlEn; Regeln und Zählung unverändert.
   node scripts/patch-v234.js [--datei pfad]. Zweiter Lauf ändert nichts. */
const fs = require('fs'), path = require('path'), i = process.argv.indexOf('--datei'), F = i > 0 ? process.argv[i + 1] : path.join(__dirname, '..', 'index.html');
let s = fs.readFileSync(F, 'utf8').replace(/\r\n/g, '\n');
if (s.includes('<style id="v234">')) { console.log('v234 ist schon drin'); process.exit(0) }
const r = (a, b) => { const n = s.split(a).length - 1; if (n != 1) { console.log(`ABBRUCH: ${n}× gefunden: ${a.slice(0, 80)}`); process.exit(1) } s = s.replace(a, () => b) };
r('</body></html>', String.raw`<style id="v234">
/* v234 (25.12.2026): Duell-Endstand – ganzes Feld auf einer Seite, bleibt im Duell-Rot */
#gm15[data-v=en]{background:linear-gradient(rgba(0,0,0,.2),rgba(0,0,0,.2)),var(--bg)!important;color:#fff;--fc:#111;--ff:#fff;--fg:#fff}
#gm15[data-v=en] .foam,#gm15[data-v=en] .foam .qm,#gm15[data-v=en] #d-en,#gm15[data-v=en] #d-en *{color:#fff}
html.xmas #gm15.on[data-v=en] .w226l{display:block}
#gm15 #d-en{padding:12px 14px;overflow:hidden}
#gm15 #d-en.on{animation:e234in .3s ease-out backwards}
.e234{position:relative;width:100%;min-height:0;flex:0 1 auto;display:flex;flex-direction:column}
.e234>*{flex:none}
#gm15 .e234 h3{margin:0;font:900 21px/1.1 var(--fn)}
#gm15 .e234 .e2s{margin:3px 0 9px;font:700 10.5px/1.2 var(--fn);opacity:.85}
.e234 .e2t{display:flex;gap:8px;margin:0 0 9px}
.e234 .e2k{flex:1 1 0;min-width:0;display:flex;flex-direction:column;justify-content:center;padding:7px 8px;border-radius:14px;background:rgba(0,0,0,.3);border:2px solid rgba(255,255,255,.28);animation:e234pop .38s cubic-bezier(.2,.9,.3,1.15) .75s backwards}
.e234 .e2k.w{border-color:#ffd23f}
.e234 .e2k small{font:800 9px/1.2 var(--fn);opacity:.9}
.e234 .e2k b{font:900 15px/1.15 var(--fn);margin:2px 0 1px;overflow-wrap:anywhere}
#gm15 .e234 .e2k.w b{color:#ffd23f}
.e234 .e2l{position:relative;flex:0 1 auto;min-height:0;display:flex;flex-direction:column;gap:5px;animation:e234up .36s cubic-bezier(.2,.8,.3,1) backwards}
.e234 .e2r{position:relative;flex:1 1 50px;min-height:0;max-height:50px;display:flex;align-items:center;gap:8px;padding:0 11px 0 15px;border-radius:12px;background:rgba(0,0,0,.36);text-align:left}
/* alle Balken in EINER Ebene unter den Zeilen: nur ein transform statt zehn (sonst ruckelt es bei vielen Spielern) */
.e234 .e2v{position:absolute;inset:0;display:flex;flex-direction:column;gap:inherit;transform-origin:0 50%;animation:e234bar .85s cubic-bezier(.2,.7,.2,1) .1s backwards}
.e234 .e2v i{flex:1 1 50px;min-height:0;max-height:50px;width:calc(var(--w)*100%);min-width:6px;border-radius:12px;background:var(--c);opacity:.62}
.e234 .e2r::before{content:"";position:absolute;left:0;top:0;bottom:0;width:6px;border-radius:12px 0 0 12px;background:var(--c)}
.e234 .e2n{position:relative;flex:1;min-width:0}
.e234 .e2n b{display:block;font:900 15px/1.15 var(--fn);white-space:nowrap;text-shadow:0 1px 2px rgba(0,0,0,.6)}
.e234 .e2n small{display:block;font:700 9.5px/1.2 var(--fn);white-space:nowrap;text-shadow:0 1px 2px rgba(0,0,0,.6);margin-top:1px}
.e234 .e2z{position:relative;flex:none;text-align:right;text-shadow:0 1px 2px rgba(0,0,0,.6)}
.e234 .e2z b{display:inline-block;font:900 22px/1 var(--fn);font-variant-numeric:tabular-nums;overflow:hidden;vertical-align:bottom}
/* Ziffernrolle: Zwischenwerte stehen als ::before über der Endzahl, nur transform bewegt sich (Hochzählen per Text weckte alle Beobachter der App und ruckelte) */
.e234 .e2z b>span{display:block;position:relative;animation:e234roll .95s cubic-bezier(.2,.7,.2,1) calc(var(--k)*35ms + 80ms) backwards}
.e234 .e2z b>span::before{content:attr(data-z);position:absolute;right:0;bottom:100%;white-space:pre;text-align:right}
.e234 .e2z small{line-height:1;font:800 9.5px/1 var(--fn);margin-left:4px}
.e234 .e2b{display:flex;gap:8px;margin-top:11px}
#gm15 .e234 .e2b .bt{flex:1 1 0;min-width:0;margin:0;padding-left:6px;padding-right:6px}
#gm15[data-v=en] #d-en .e2b .bt:not(.g){background:#fff;color:#111}
#gm15[data-v=en] #d-en .e2b .bt.g{background:transparent;color:#fff;border:2px solid #fff}
/* viele Spieler: dichter, Zahl bleibt groß */
.e234.e2m .e2r,.e234.e2m .e2v i{max-height:40px}.e234.e2m .e2l{gap:4px}.e234.e2m .e2z b{font-size:19px}.e234.e2m .e2n b{font-size:13.5px}
.e234.e2x .e2l{gap:3px}.e234.e2x .e2r,.e234.e2x .e2v i{border-radius:9px}.e234.e2x .e2r::before{border-radius:9px 0 0 9px}.e234.e2x .e2n b{font-size:12px;line-height:1.1}.e234.e2x .e2n small{font-size:8.5px;line-height:1.1;margin-top:0}.e234.e2x .e2z b{font-size:17px}
#gm15 .e234.e2m{padding-top:5px}#gm15 .e234.e2x{padding-top:7px}#gm15 .e234.e2x h3{font-size:18px}#gm15 .e234.e2x .e2s{margin:2px 0 6px}.e234.e2x .e2t{margin-bottom:6px}.e234.e2x .e2k{padding:4px 8px}.e234.e2x .e2k b{font-size:13px;margin:1px 0 0}.e234.e2x .e2b{margin-top:8px}
.e2cf{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:2}
.e2cf i{position:absolute;top:-14px;width:7px;height:12px;border-radius:2px;animation:e234cf 2s cubic-bezier(.3,.2,.7,.9) both}
@keyframes e234in{from{opacity:0}}
@keyframes e234up{from{opacity:0;transform:translateY(12px)}}
@keyframes e234pop{from{opacity:0;transform:scale(.86)}}
@keyframes e234bar{from{transform:scaleX(0)}}
@keyframes e234roll{from{transform:translateY(calc(var(--z)*1em))}}
@keyframes e234cf{from{transform:translate3d(0,0,0) rotate(0)}85%{opacity:1}to{transform:translate3d(var(--x),var(--h),0) rotate(var(--r));opacity:0}}
@media (prefers-reduced-motion:reduce){#gm15 #d-en.on,.e234 .e2k,.e234 .e2l,.e234 .e2v,.e234 .e2z b>span{animation:none}}
</style>
<script id="v234js">
/* v234js (25.12.2026): Duell-Endstand. st[i]: dr = alle Schlücke, bt = davon durch falsche Tipps, d = gespielte Runden, rw = gewonnene */
(function(){try{
var RM=function(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
var unit=function(n){return dlCd()?dlT(n==1?'Punkt':'Punkte',n==1?'point':'points'):dlT(n==1?'Schluck':'Schlücke',n==1?'sip':'sips')};
/* bis zwei Namen ausschreiben, sonst Anzahl */
var roll=function(n){var z=[];for(var j=0;j<6;j++){var v=Math.round(n*j/6);if(v<n&&z.indexOf(v)<0)z.push(v)}return '<span style="--z:'+z.length+'" data-z="'+z.join('\n')+'">'+n+'</span>'};
var who=function(L){return L.length>2?dlT(L.length+' Spieler',L.length+' players'):L.map(function(r){return skEsc(r.n)}).join(' & ')};
var je=function(L){return L.length>1?dlT('je ','each '):''};
var fit=function(el,min){var f=parseFloat(getComputedStyle(el).fontSize);while(f>min&&el.scrollWidth>el.clientWidth+.5){f-=.5;el.style.fontSize=f+'px'}if(el.scrollWidth>el.clientWidth+.5){el.style.whiteSpace='normal';el.style.overflowWrap='anywhere';el.style.lineHeight='1'}};
window.dlEn=function dlEn(){
 var R=DLS.pl.map(function(n,i){var s=DLS.st[i];return{n:n,i:i,t:s.dr,b:s.bt,w:s.rw,d:s.d}}).sort(function(x,y){return y.t-x.t||x.w-y.w}),
  n=R.length,top=R[0].t,sum=R.reduce(function(a,r){return a+r.t},0),mw=Math.max.apply(null,R.map(function(r){return r.w})),
  W=R.filter(function(r){return r.w==mw}),T=R.filter(function(r){return r.t==top}),tips=n>2;
 dlEl('en').innerHTML='<div class="e2cf" aria-hidden="true"></div><div class="e234'+(n>7?' e2m e2x':n>5?' e2m':'')+'"><h3>'+dlT('Endstand','Final result')+'</h3>'
  +'<p class="e2s">'+DLS.rnd+' '+dlT(DLS.rnd==1?'Runde':'Runden',DLS.rnd==1?'round':'rounds')+' · '+dlT('zusammen ','')+dlU(sum)+dlT('',' in total')+'</p>'
  +'<div class="e2t"><div class="e2k w"><small>🏆 '+dlT('Meiste Siege','Most wins')+'</small><b>'+who(W)+'</b><small>'+je(W)+mw+' '+dlT(mw==1?'Runde':'Runden',mw==1?'round':'rounds')+'</small></div>'
  +(top>0?'<div class="e2k"><small>'+(dlCd()?'🔴 '+dlT('Meiste Punkte','Most points'):'🍺 '+dlT('Meiste Schlücke','Most sips'))+'</small><b>'+who(T)+'</b><small>'+je(T)+top+' '+unit(top)+'</small></div>':'')+'</div>'
  +'<div class="e2l"><div class="e2v" aria-hidden="true">'+R.map(function(r){return '<i style="--c:'+dlC(r.i)+';--w:'+(top?r.t/top:0).toFixed(3)+'"></i>'}).join('')+'</div>'+R.map(function(r,k){return '<div class="e2r" style="--k:'+k+';--c:'+dlC(r.i)+'"><div class="e2n"><b>'+skEsc(r.n)+'</b><small>'
   +dlT('Siege ','Wins ')+r.w+'/'+r.d+(tips?' · '+dlT('Duell ','Duel ')+(r.t-r.b)+' · '+dlT('Tipps ','Bets ')+r.b:'')+'</small></div><div class="e2z"><b>'+roll(r.t)+'</b><small>'+unit(r.t)+'</small></div></div>'}).join('')+'</div>'
  +'<div class="e2b"><button class="bt" onclick="dlStart()">'+dlT('Nochmal','Play again')+'</button><button class="bt g" onclick="closeD()">'+dlT('Zum Menü','To menu')+'</button></div></div>';
 var e=dlEl('en');
 e.querySelectorAll('.e2n b').forEach(function(b){fit(b,9)});e.querySelectorAll('.e2k b').forEach(function(b){fit(b,10)});
 if(RM())return;
 DLT.push(setTimeout(function(){var c=e.querySelector('.e2cf');if(!c)return;try{TFH('ok')}catch(x){}
  var C=['#ff4d6d','#ffb81c','#2fd4a4','#4cc9f0','#b388ff','#fff'],h=e.clientHeight+30,o='';
  for(var k=0;k<14;k++)o+='<i style="left:'+Math.round(Math.random()*98)+'%;background:'+C[k%6]+';--h:'+h+'px;--x:'+Math.round(Math.random()*50-25)+'px;--r:'+Math.round(Math.random()*720-360)+'deg;animation-delay:'+(Math.random()*.5).toFixed(2)+'s;animation-duration:'+(1.5+Math.random()*.9).toFixed(2)+'s"></i>';
  c.innerHTML=o;setTimeout(function(){c.innerHTML=''},3100)},800))};
}catch(e){console.error('v234',e)}})();
</script>
</body></html>`);
fs.writeFileSync(F, s); console.log('v234 fertig');

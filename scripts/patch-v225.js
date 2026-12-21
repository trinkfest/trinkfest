/* v225: Stromverbrauch senken. node scripts/patch-v225.js → schreibt patch-v225.json; danach npm run -s replace -- scripts/patch-v225.json */
const fs = require('fs'), path = require('path');
const css = `<style id="v225">/* v225 (21.12.2026): Stromverbrauch – Leuchten nur noch per Überblendung/Farbdrehung auf ::before (macht der Grafikchip fast gratis) statt box-shadow in jedem Bild neu zu malen; Deko ruht nach 30 s ohne Berührung (html.tfidle, v225js) */
@keyframes v225o{0%,100%{opacity:0}50%{opacity:1}}
@keyframes v225h{to{filter:hue-rotate(360deg)}}
/* 1) Startseite: Punkte im Hintergrund wandern per transform (390 = 3x130 = 2x195 = 4x97,5 -> nahtlos) */
.hbd{overflow:hidden}
html[data-mode] .hbd:before{inset:0 0 -390px;background-size:90px 130px,140px 195px,60px 97.5px;will-change:transform;animation:v225b 78s linear infinite}
@keyframes v225b{to{transform:translate3d(0,-390px,0)}}
/* 2) Start-/Weiter-Knöpfe: fester Rand, das Pulsieren liegt als eigene Ebene darüber */
:where(.gm .vw.su .bt,#gm15 #d-gs>.bt,#gm15 #d-tp>.bt,#gm15 .pulse,#gm2 .pile,#gm2 .dr.f){position:relative}
.gm .vw.su.on .bt:not(.g):not(.rd):not(:disabled){animation:none;box-shadow:0 0 0 3px rgba(var(--gr),.9),0 6px 18px rgba(var(--gr),.4)}
#gm15 #d-gs>.bt,#gm15 #d-su>.bt{animation:none;box-shadow:0 0 0 3px rgba(var(--gr),.9),0 3px 12px 1px rgba(var(--gr),.30),0 6px 26px 4px rgba(var(--gr),.16),0 8px 40px 8px rgba(var(--gr),.07)}
#gm15 #d-tp>.bt:not(:disabled){animation:none;box-shadow:0 0 0 3px rgba(var(--gr),.9),0 2px 9px 2px rgba(var(--gr),.32),0 3px 16px 1px rgba(var(--gr),.14)}
#gm15 .s216 .s216go.pulse,#gm15 .s218 .s218go.pulse{animation:none}
.gm .vw.su.on .bt:not(.g):not(.rd):not(:disabled)::before,#gm15 #d-gs>.bt::before,#gm15 #d-tp>.bt:not(:disabled)::before,#gm15 .s216go.pulse::before,#gm15 .s218go.pulse::before{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;opacity:0;box-shadow:0 0 0 5px rgba(var(--gr),.55),0 8px 30px rgba(var(--gr),.75);animation:v225o 2.6s ease-in-out infinite}
#gm15 #d-gs>.bt::before,#gm15 #d-su.on>.bt:not(.g):not(.rd):not(:disabled)::before{box-shadow:@V187@;animation-duration:2.4s}
#gm15 #d-tp>.bt:not(:disabled)::before{box-shadow:@V195@;animation-duration:2.4s}
#gm15 .s216go.pulse::before,#gm15 .s218go.pulse::before{box-shadow:0 0 0 5px rgba(253,211,64,.55),0 0 30px rgba(253,211,64,.6);animation-duration:1.4s}
/* 3) Bunt leuchtende Karten (Old Nick, Pferderennen): Ring einmal gemalt, nur die Farbe dreht sich */
#gm3 .sc.act:not(.sel) .fb,#gm2 .ob .fb,#gm2 .ob .ff,#gm2 .dr.f{animation:none;outline-color:transparent}
#gm2 .dr.f{animation:fl .4s ease-out}
#gm2 .pile{animation:pul 1.4s ease-in-out infinite;outline-color:transparent}
#gm3 .sc.act:not(.sel) .fb::before,#gm2 .ob .fb::before,#gm2 .ob .ff::before,#gm2 .pile::before,#gm2 .dr.f::before{content:"";position:absolute;inset:-2px;border-radius:inherit;pointer-events:none;outline:3px solid #ffd23f;outline-offset:2px;box-shadow:0 0 14px 4px #ffd23f;animation:v225h 2.4s linear infinite}
#gm2 .ob .fb::before,#gm2 .ob .ff::before{outline-width:2px;outline-offset:1px;box-shadow:0 0 9px 2px #ffd23f}
#gm2 .or>div:nth-child(3) .ob :is(.fb,.ff)::before{animation-delay:-.48s}
#gm2 .or>div:nth-child(4) .ob :is(.fb,.ff)::before{animation-delay:-.96s}
#gm2 .or>div:nth-child(5) .ob :is(.fb,.ff)::before{animation-delay:-1.44s}
#gm2 .or>div:nth-child(6) .ob :is(.fb,.ff)::before{animation-delay:-1.92s}
#gm2 .dr.f::before{animation-delay:-1.2s}
/* Ass ziehen: Stapel in Spielerfarbe */
#a-pl #apk{animation:none;box-shadow:0 0 8px 2px var(--v165c,#ffe066),0 0 22px 6px var(--v165c,#ffe066)}
#a-pl #apk::before{content:"";position:absolute;inset:-2px;border-radius:inherit;pointer-events:none;opacity:0;box-shadow:0 0 14px 4px var(--v165c,#ffe066),0 0 34px 12px var(--v165c,#ffe066);animation:v225o 1.6s ease-in-out infinite}
/* Busfahren: Regenbogen-Rand dreht die Farbe statt den Verlauf neu zu malen */
#gm14 .bfc:not(.flp):not(.mn)::after{animation:v225h 4s linear infinite}
/* 4) Einstellungen: Profilbild leuchtet ruhig; Glücksrad-Lämpchen schalten an/aus statt zu blenden */
#prAv{animation:none;box-shadow:0 0 0 2px #ffd23f,0 0 0 4px rgba(255,255,255,.24),0 0 20px 3px rgba(255,210,63,.6)}
#gm18 .zfblb{animation-timing-function:step-end}
/* 5) Handy liegt 30 s unberührt: Deko hält an (Spielablauf, Countdown und Bombe laufen weiter) */
html.tfidle :is(.hbd,.dcr,#gm11,.pile,.bt,.fb,.ff,.dr,#apk,.bfc,.logo,.logo u)::before,html.tfidle :is(.bfc,#gm11 .xg)::after,html.tfidle :is(#sn177 i,.logo u,.dcr i,.dcr b,.dcr dp-i,.zfblb,.pile),html.tfidle #gm11 *,html.tfidle #gm11 *::before,html.tfidle .dxr3 *{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){html[data-mode] .hbd:before,.gm .bt::before,#gm3 .fb::before,#gm2 :is(.fb,.ff,.pile,.dr)::before,#a-pl #apk::before,#gm14 .bfc::after{animation:none!important}}
</style>
<script id="v225js">
/* v225js (21.12.2026): Strom sparen.
   Ton: der Ton-Motor (AudioContext) lief nach dem ersten Tippen für immer. Jetzt schläft er nach 10 s ohne Ton (und sofort, wenn die App in den Hintergrund geht); der nächste Ton oder die nächste Berührung weckt ihn. Auch die stumme Endlos-Schleife aus Tick Tac Boom (bxSil) stoppt dann.
   Deko: html.tfidle nach 30 s ohne Berührung. c.__tfZ = war schon wach und wurde von uns schlafen gelegt. */
(function(){try{
 var QUIET=10000,IDLE=30000,A=window.AudioContext||window.webkitAudioContext,L=[];
 function sleep(c){clearTimeout(c.__tfTm);c.__tfTm=0;if(c.state!='running')return;c.__tfZ=1;
  try{var p=c.suspend();if(p&&p.catch)p.catch(function(){})}catch(e){}
  try{if(typeof bxSil!='undefined'&&bxSil&&c===bxAC)bxSil.pause()}catch(e){}}
 function arm(c){c.__tfTm=setTimeout(function(){c.__tfTm=0;var r=QUIET-(Date.now()-c.__tfT);if(r>50)arm(c);else sleep(c)},Math.max(200,QUIET-(Date.now()-c.__tfT)))}
 function mark(c){c.__tfT=Date.now();if(L.indexOf(c)<0)L.push(c);if(!c.__tfTm)arm(c)}
 if(A&&A.prototype.suspend){
  var up=A.prototype.resume;A.prototype.resume=function(){mark(this);return up.apply(this,arguments)};
  ['createOscillator','createBufferSource'].forEach(function(k){var P=A.prototype;while(P&&!Object.prototype.hasOwnProperty.call(P,k))P=Object.getPrototypeOf(P);if(!P)return;
   var o=P[k];P[k]=function(){try{if(this instanceof A){mark(this);if(this.__tfZ&&this.state=='suspended'&&!document.hidden){var p=up.call(this);if(p&&p.catch)p.catch(function(){})}}}catch(e){}return o.apply(this,arguments)}});
 }
 var H=document.documentElement,last=Date.now(),tm=0;
 function wait(){tm=setTimeout(function(){tm=0;var r=IDLE-(Date.now()-last);if(r>50)wait();else H.classList.add('tfidle')},Math.max(200,IDLE-(Date.now()-last)))}
 function touch(){last=Date.now();if(H.classList.contains('tfidle'))H.classList.remove('tfidle');if(!tm)wait()}
 ['pointerdown','touchstart','touchmove','keydown','input'].forEach(function(e){document.addEventListener(e,touch,{capture:true,passive:true})});
 document.addEventListener('visibilitychange',function(){if(document.hidden)L.forEach(sleep);else touch()});
 wait();
}catch(e){console.error('v225',e)}})();
</script>`;
const t = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
/* mittlere Stufe (50 %) der alten Leucht-Animationen unverändert übernehmen */
const mid = n => { const i = t.indexOf('@keyframes ' + n + '{'), m = t.slice(i, i + 900).match(/50%\{box-shadow:([^}]+)\}/); if (i < 0 || !m) throw Error(n); return m[1].trim() };
const P = [
  [" if(c.state!='running'){try{c.resume()}catch(e){}return}\n lastSnd=now;", " if(c.state!='running'){try{c.resume()}catch(e){}if(!c.__tfZ||c.state!='suspended'||document.hidden)return}\n lastSnd=now;"],
  [" var c=get();if(!c)return;\n if(c.state!='running'){try{var p=c.resume()", " if(!ON)return;\n var c=get();if(!c)return;\n if(c.state!='running'){try{var p=c.resume()"],
  ["rtInit();setInterval(rtUpd,400);", "rtInit();setInterval(()=>{if(document.querySelector('.gm.on'))rtUpd()},400);"],
  ["setInterval(rtPlace,400);", "setInterval(function(){if(document.getElementById('gm').classList.contains('on'))rtPlace()},400);"],
  ["function sqTick(){if(", "function sqTick(){if(!gm13.classList.contains('on')){clearInterval(sqUT);sqUT=null;return}if("],
  ["sqSec.textContent=Math.ceil(rem/1000);", "{const x=''+Math.ceil(rem/1000);if(sqSec.textContent!=x)sqSec.textContent=x}"],
  [" if(!gm6.classList.contains('on')||!pl||", " if(!gm6.classList.contains('on')){clearInterval(L.tk);L.tk=null;return}\n if(!pl||"],
  [" lt.className='emtm'+(l>=3?' end':'');\n lt.textContent=l>=3?", " var lc='emtm'+(l>=3?' end':'');if(lt.className!=lc)lt.className=lc;\n var lx=l>=3?"],
  ["T('Nächster Hinweis in ','Next hint in '))+rest+' s'}", "T('Nächster Hinweis in ','Next hint in '))+rest+' s';if(lt.textContent!=lx)lt.textContent=lx}"],
  ['@END', css.replace('@V187@', () => mid('v187gl')).replace('@V195@', () => mid('v195gl'))]
];
fs.writeFileSync(path.join(__dirname, 'patch-v225.json'), JSON.stringify(P, null, 1));

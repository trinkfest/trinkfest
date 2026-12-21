/* patch v210 (21.12.2026): „Wahrheit oder Pflicht“ (#gm20) überarbeitet nach Timons Rückmeldung. Ersetzt den v207-Block komplett.
   1. Stufe „Scharf“ heißt jetzt „Spicy“.
   2. DOPPELT ohne Auswahl: das Handy geht immer an den Spieler, der in der Liste nach dir kommt (Sitznachbar).
      Zwischenbildschirm „Gib das Handy weiter an …“. Hinweis im Menü + in den Regeln: Spieler in Sitzreihenfolge eintragen.
   3. Neues Design: Neon-Nacht (dunkles Violett, blaues + pinkes Leuchten), Kartenwahl als zwei schräge Spielkarten mit „ODER“,
      Frage als Spielkarte (Farbrahmen, Typ-Pille, Eckzeichen, Punktmuster), Einsatz-Leiter als verbundene Punkte, keine Emoji-Deko.
   4. Titel: passt er nicht mehr groß in eine Zeile, zweizeilig „Wahrheit oder / Pflicht“, immer mit Abstand zu ? und Dreh-Knopf.
      Menü-Überschrift mittig.
   Karten in scripts/wahrheit-fragen.js. Übergangscover bleibt (docs/cover-entwuerfe/wahrheit-*.webp).
   node scripts/patch-v210.js index.html [weitere.html …]  – idempotent, meldet „NICHT GEFUNDEN“. */
const fs = require('fs'), path = require('path');
const QD = require('./wahrheit-fragen.js');
const CV = l => fs.readFileSync(path.join(__dirname, '..', 'docs', 'cover-entwuerfe', 'wahrheit-' + l + '.webp')).toString('base64');

const REP = [
  ['v205js Neustart-Liste', "gm18:'openZF',gm19:'openPP'};", "gm18:'openZF',gm19:'openPP',gm20:'openWO'};"]
];

const BOLT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 1.5 3.8 13.6h6.6L9 22.5l10.2-12.6h-6.8z" fill="currentColor"/></svg>';

const CSS = `<style id="v210">
/* v210 (21.12.2026): Wahrheit oder Pflicht (#gm20) – Neon-Nacht: Wahrheit blau/violett, Pflicht pink/orange */
#gm20{--gtc:#ffd23f;--gr:255,210,63;--tw1:#3d8bff;--tw2:#6b3dff;--tp1:#ff2e6e;--tp2:#ff7a2b}
#gm20 .foam .logo{font-family:"Lilita One",var(--fn),system-ui,sans-serif;font-weight:400;font-size:24px;letter-spacing:.4px;text-transform:none;color:#fff;-webkit-text-stroke:0;--to:#5b2bff;--ts:#c4124f;text-align:center;
 text-shadow:1.5px 0 0 var(--to),-1.5px 0 0 var(--to),0 1.5px 0 var(--to),0 -1.5px 0 var(--to),1px 1px 0 var(--to),-1px 1px 0 var(--to),1px -1px 0 var(--to),-1px -1px 0 var(--to),0 3.5px 0 var(--ts),0 0 14px rgba(255,80,160,.55)}
#gm20 .foam .logo.l2{white-space:nowrap;line-height:1.02;height:auto!important;transform:none}
#gm20 .foam .qm{display:grid}
#gm20 #wo-su .one{margin-bottom:18px}
#gm20 #wo-su .bxh{text-align:center}
#gm20 #wo-su .wrcg .bxc.on{background:linear-gradient(150deg,#ff2e6e,#6b3dff);border-color:#fff;color:#fff;box-shadow:0 0 0 1px #fff inset,0 0 14px rgba(255,46,110,.75)}
#gm20 .woseat{margin:8px 0 4px;text-align:center;font:700 11px/1.35 var(--fn);color:rgba(255,255,255,.85)}
#gm20 .woseat b{color:#ffd23f}
#gm20 #won0{text-align:center}
#gm20 #wo-pl .wrtop{flex:0 0 auto;text-align:center}
#gm20 #wo-pl .wrmid{display:flex;flex-direction:column;justify-content:center;align-items:stretch;overflow:hidden;min-height:0;flex:1 1 0;padding:8px 0 4px;gap:14px}
#gm20 #wo-pl .wrmid>*{flex:0 0 auto}
#gm20 #wo-pl .wrn{flex:0 0 auto;text-align:center}
#gm20 #wo-pl>.wobs{flex:0 0 auto;display:flex;flex-direction:column;gap:8px}
#gm20 #wo-pl>.wobs .bt{margin:0}
/* Zustände: ch = Karte wählen, card = Frage, pass = Handy weitergeben, res = Ergebnis */
#gm20 #wo-pl .woch,#gm20 #wo-pl .wocd,#gm20 #wo-pl .woby,#gm20 #wo-pl .wolad,#gm20 #wo-pl .wopass,#gm20 #wo-pl .wores{display:none}
#gm20 #wo-pl[data-st=ch] .woch{display:flex}
#gm20 #wo-pl[data-st=card] .wocd{display:block}
#gm20 #wo-pl[data-st=card] .woby:not(:empty){display:block}
#gm20 #wo-pl[data-st=card] .wolad,#gm20 #wo-pl[data-st=pass] .wolad{display:flex}
#gm20 #wo-pl[data-st=pass] .wopass{display:flex}
#gm20 #wo-pl[data-st=res] .wores{display:flex}
#gm20 #wo-pl[data-st=ch] .wobs,#gm20 #wo-pl[data-st=ch] .wrn{display:none}
/* Kartenwahl */
#gm20 .woch{flex-direction:column;align-items:center;gap:16px}
#gm20 .wohint{margin:0;text-align:center;font:800 13px var(--fn);color:rgba(255,255,255,.85);letter-spacing:.3px}
#gm20 .wochc{position:relative;display:flex;justify-content:center;align-items:center;gap:22px;padding:10px 0 6px}
#gm20 .wok{position:relative;width:114px;height:166px;padding:0;border-radius:18px;border:3px solid rgba(255,255,255,.95);color:#fff;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;overflow:hidden;
 background:radial-gradient(circle at 1.5px 1.5px,rgba(255,255,255,.16) 1.2px,transparent 1.6px) 0 0/10px 10px,linear-gradient(155deg,var(--a),var(--b));box-shadow:0 0 0 1px rgba(0,0,0,.15),0 0 22px rgba(var(--g),.7),0 8px 0 rgba(0,0,0,.3);
 animation:wo209f 3.2s ease-in-out infinite;transition:transform .12s}
#gm20 .wok.w{--a:var(--tw1);--b:var(--tw2);--g:80,150,255;--r:-7deg}
#gm20 .wok.p{--a:var(--tp1);--b:var(--tp2);--g:255,60,120;--r:7deg;animation-delay:-1.6s}
#gm20 .wok:active{transform:scale(.94) rotate(var(--r))}
#gm20 .wok i{font:400 64px/1 "Lilita One",var(--fn);font-style:normal;height:70px;display:grid;place-items:center;text-shadow:0 0 16px rgba(255,255,255,.75),0 4px 0 rgba(0,0,0,.2)}
#gm20 .wok i svg{width:56px;height:62px;filter:drop-shadow(0 0 10px rgba(255,255,255,.7)) drop-shadow(0 4px 0 rgba(0,0,0,.2))}
#gm20 .wok b{font:400 15px/1 "Lilita One",var(--fn);letter-spacing:.8px;max-width:96px;overflow-wrap:anywhere}
#gm20 .wok small{font:700 8.5px/1.2 var(--fn);opacity:.9;max-width:92px}
#gm20 .wok .c1,#gm20 .wok .c2,#gm20 .wocd .c1,#gm20 .wocd .c2{position:absolute;font:400 14px/1 "Lilita One",var(--fn);text-decoration:none;opacity:.6}
#gm20 .wok .c1,#gm20 .wocd .c1{top:7px;left:9px}
#gm20 .wok .c2,#gm20 .wocd .c2{bottom:7px;right:9px;transform:rotate(180deg)}
#gm20 .wok .c1 svg,#gm20 .wok .c2 svg,#gm20 .wocd .c1 svg,#gm20 .wocd .c2 svg{width:12px;height:14px;display:block}
#gm20 .woor{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2;width:42px;height:42px;border-radius:50%;background:#ffd23f;border:3px solid #fff;color:#22124d;display:grid;place-items:center;font:400 11px "Lilita One",var(--fn);letter-spacing:.3px;box-shadow:0 0 16px rgba(255,210,63,.75),0 4px 0 rgba(0,0,0,.3)}
@keyframes wo209f{0%,100%{transform:rotate(var(--r)) translateY(0)}50%{transform:rotate(var(--r)) translateY(-6px)}}
/* Frage-Karte */
#gm20 .wocd{position:relative;margin:0 4px;padding:5px;border-radius:24px;background:linear-gradient(150deg,var(--a),var(--b));box-shadow:0 0 0 2px rgba(255,255,255,.9),0 0 26px rgba(var(--g),.6),0 8px 0 rgba(0,0,0,.28)}
#gm20 .wocd.w{--a:var(--tw1);--b:var(--tw2);--g:80,150,255;--k:#3b4bdc}
#gm20 .wocd.p{--a:var(--tp1);--b:var(--tp2);--g:255,60,120;--k:#e0225a}
#gm20 .wocd.pop{animation:wo209p .45s cubic-bezier(.2,1.3,.4,1)}
@keyframes wo209p{0%{transform:scale(.7) rotate(-6deg);opacity:0}100%{transform:none;opacity:1}}
#gm20 .woin{position:relative;border-radius:19px;padding:16px 16px 20px;display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;
 background:radial-gradient(circle at 1.5px 1.5px,rgba(var(--g),.14) 1.2px,transparent 1.6px) 0 0/11px 11px,#fff}
#gm20 .wocd .c1,#gm20 .wocd .c2{color:var(--k);opacity:.45}
#gm20 .wohd{display:flex;justify-content:center;align-items:center;gap:6px;flex-wrap:wrap}
#gm20 .woty{padding:5px 12px;border-radius:99px;background:linear-gradient(150deg,var(--a),var(--b));color:#fff;font:400 12px/1 "Lilita One",var(--fn);letter-spacing:.9px;box-shadow:0 2px 0 rgba(0,0,0,.15)}
#gm20 .wolv{padding:4px 9px;border-radius:99px;background:#f2effb;color:#3a2a6e;font:800 10px/1.2 var(--fn)}
#gm20 #woQ{display:block;font:900 20px/1.28 var(--fn);color:#16122e;overflow-wrap:break-word;hyphens:auto;max-width:100%}
#gm20 .woby{margin:0 4px;padding:8px 10px;border-radius:14px;background:rgba(255,46,110,.18);border:1.5px solid rgba(255,120,170,.6);text-align:center;font:800 12px/1.35 var(--fn);color:#fff;overflow-wrap:break-word}
/* Einsatz-Leiter */
#gm20 .wolad{position:relative;justify-content:center;align-items:center;gap:10px}
#gm20 .wolad::before{content:'';position:absolute;left:50%;top:50%;width:200px;height:3px;transform:translate(-50%,-50%);border-radius:3px;background:rgba(255,255,255,.18)}
#gm20 .wolad span{position:relative;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:#2a1a5e;border:2px solid rgba(255,255,255,.25);color:rgba(255,255,255,.55);font:400 13px "Lilita One",var(--fn)}
#gm20 .wolad span.dn{background:#4a2f8f;color:rgba(255,255,255,.75);border-color:rgba(255,255,255,.4)}
#gm20 .wolad span.on{background:#ffd23f;color:#22124d;border-color:#fff;transform:scale(1.2);box-shadow:0 0 16px rgba(255,210,63,.85)}
#gm20 .wolad span.on.ex{background:linear-gradient(150deg,var(--tp1),var(--tp2));color:#fff;animation:wo209x .7s ease-in-out infinite alternate}
@keyframes wo209x{to{transform:scale(1.32)}}
/* Handy weitergeben */
#gm20 .wopass{flex-direction:column;align-items:center;text-align:center;gap:4px;color:#fff}
#gm20 .wopass i{font-style:normal;font-size:52px;line-height:1.1;margin-bottom:6px;animation:wo209h 1.4s ease-in-out infinite}
@keyframes wo209h{0%,100%{transform:translateX(-14px) rotate(-10deg)}50%{transform:translateX(14px) rotate(10deg)}}
#gm20 .wopass small{font:800 13px var(--fn);opacity:.85}
#gm20 .wopass b{font:400 32px/1.1 "Lilita One",var(--fn);color:#ffd23f;text-shadow:0 0 18px rgba(255,210,63,.6),0 3px 0 rgba(0,0,0,.3);max-width:100%;overflow-wrap:anywhere}
#gm20 .wopass p{margin:8px 10px 0;font:700 12px/1.4 var(--fn);opacity:.9}
/* Ergebnis */
#gm20 .wores{flex-direction:column;align-items:center;text-align:center;color:#fff;gap:6px}
#gm20 .wores i{font-style:normal;font-size:60px;line-height:1.1;animation:wo209p .45s cubic-bezier(.2,1.3,.4,1)}
#gm20 .wores b{font:400 28px/1.15 "Lilita One",var(--fn);letter-spacing:.3px;overflow-wrap:break-word;max-width:100%;text-shadow:0 0 18px rgba(255,80,160,.5),0 3px 0 rgba(0,0,0,.3)}
#gm20 .wores small{font:700 12px/1.4 var(--fn);opacity:.85;margin:0 10px}
/* Knöpfe */
#gm20 #woDbl{background:linear-gradient(150deg,var(--tp1),#6b3dff);color:#fff;border:2px solid #fff;box-shadow:0 0 16px rgba(255,46,110,.55)}
#gm20 #woDbl.ex{background:transparent;box-shadow:none}
#gm20 #woDbl[hidden],#gm20 #woDo[hidden]{display:none}
@media (prefers-reduced-motion:reduce){#gm20 .wok,#gm20 .wopass i,#gm20 .wolad span.on.ex{animation:none}#gm20 .wok{transform:rotate(var(--r))}}
</style>`;

const JS = `<script id="v210js">
/* v210js (21.12.2026): „Wahrheit oder Pflicht“ – Panel #gm20, Spiel-Nr. 20 (ersetzt v207js).
   Wahrheit/Pflicht wählen → MACH ES (1 Schluck verteilen) oder DOPPELT: das Handy geht an den nächsten Spieler der Liste
   (Sitznachbar), Einsatz ×2: 1 → 2 → 4 → 8 → Exen. Wer es macht: wer zuletzt verdoppelt hat, trinkt.
   Bei Exen kein Verdoppeln, nur „Ablehnen“ = selbst exen. Danach ist der Spieler nach dem Rundenstarter dran. */
(function(){try{
var $=function(i){return document.getElementById(i)};
var L=function(d,e){return LANG=='en'?e:d};
var H=function(a){try{TFH(a)}catch(e){}};
var esc=function(s){try{return skEsc(String(s))}catch(e){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}};
var rnd=function(n){return Math.floor(Math.random()*n)};
var QD=${JSON.stringify(QD)};
var WOC=[{k:'lo',e:'😇',n:['Locker','Easy']},{k:'sc',e:'🌶️',n:['Spicy','Spicy']},{k:'hc',e:'🔥',n:['Hardcore','Hardcore']}];
window.WOQ=QD;window.WOC=WOC;
var BOLT='${BOLT}';
var LAD=[1,2,4,8,0];/* 0 = Exen */
var BG='radial-gradient(circle at 12% 18%,rgba(61,139,255,.42),transparent 46%),radial-gradient(circle at 88% 86%,rgba(255,46,110,.38),transparent 48%),linear-gradient(165deg,#2a1670,#140a33 55%,#2b0a3a)';
var sel=new Set(['lo']),used={},P=[],ti=0,N=0,st='ch',ty='w',cur=null,chain=[],lv=0,busy=false;

/* ---------- Panel anlegen (Kopfzeile wie bei #gm9 geklont, ohne Emoji-Deko) ---------- */
function build(){if($('gm20'))return $('gm20');var w=$('gm9');
 var g=document.createElement('div');g.className='gm';g.id='gm20';
 var f=w?w.querySelector(':scope>.foam').cloneNode(true):document.createElement('div');if(!w)f.className='foam';
 var bk=f.querySelector('.sr:not(.qm):not(.rt)'),qm=f.querySelector('.qm');
 if(bk)bk.setAttribute('onclick','woBack()');if(qm)qm.setAttribute('onclick',"showHelp('wop')");
 g.appendChild(f);
 g.insertAdjacentHTML('beforeend',
  '<div class="vw su on" id="wo-su"><p class="one" id="woOne"></p><div id="rows20"></div><p class="woseat" id="woSeat"></p>'
 +'<div class="bxh" id="woKh"></div><div class="wrcg" id="wocg"></div><div class="bxn" id="won0"></div><button class="bt" id="wogo" onclick="woStart()"></button></div>'
 +'<div class="vw" id="wo-pl" data-st="ch"><div class="wrtop"><div class="tn" id="woTn"></div></div>'
 +'<div class="wrmid" id="woMid">'
 +'<div class="woch"><p class="wohint" id="woChH"></p><div class="wochc">'
 +'<button class="wok w" onclick="woPick(\\'w\\')"><s class="c1">?</s><s class="c2">?</s><i>?</i><b id="woW"></b><small id="woWs"></small></button>'
 +'<span class="woor" id="woOr"></span>'
 +'<button class="wok p" onclick="woPick(\\'p\\')"><s class="c1">'+BOLT+'</s><s class="c2">'+BOLT+'</s><i>'+BOLT+'</i><b id="woP"></b><small id="woPs"></small></button></div></div>'
 +'<div class="wocd" id="woCard"><div class="woin"><s class="c1" id="woC1"></s><s class="c2" id="woC2"></s><div class="wohd"><span class="woty" id="woTy"></span><span class="wolv" id="woLv"></span></div><b id="woQ"></b></div></div>'
 +'<div class="woby" id="woBy"></div>'
 +'<div class="wopass"><i>📱</i><small id="woPs1"></small><b id="woPn"></b><p id="woPs2"></p></div>'
 +'<div class="wores" id="woRes"></div>'
 +'<div class="wolad" id="woLad"></div>'
 +'</div><div class="wrn" id="woCnt"></div>'
 +'<div class="wobs"><button class="bt" id="woDo" onclick="woDo()"></button><button class="bt" id="woDbl" onclick="woDbl()"></button></div></div>');
 if(w&&w.parentNode)w.parentNode.insertBefore(g,w.nextSibling);else document.body.appendChild(g);
 try{if(typeof RTG!='undefined'&&RTG.indexOf('gm20')<0){RTG.push('gm20');rtInit()}}catch(e){}
 return g}

function texts(){var g=build();
 $('woOne').textContent=L('Mach es und verteile 1 Schluck – oder verdopple und gib das Handy weiter. Wer zuletzt verdoppelt hat, trinkt.','Do it and give out 1 sip – or double it and pass the phone on. Whoever doubled last drinks.');
 $('woSeat').innerHTML=L('Tragt die Spieler <b>in Sitzreihenfolge</b> ein – verdoppelt wird immer an den Nächsten.','Add the players <b>in seating order</b> – doubling always goes to the next one.');
 $('woKh').textContent=L('STUFEN','LEVELS');$('wogo').textContent=L('Spiel starten','Start game');
 $('woChH').textContent=L('Wähle eine Karte','Pick a card');$('woOr').textContent=L('ODER','OR');
 $('woW').textContent=L('WAHRHEIT','TRUTH');$('woWs').textContent=L('Ehrlich antworten','Answer honestly');
 $('woP').textContent=L('PFLICHT','DARE');$('woPs').textContent=L('Aufgabe machen','Do a task');
 var qm=g.querySelector('.foam .qm');if(qm)qm.setAttribute('aria-label',L('Spielregeln','Rules'))}

function view(v){var g=build();g.dataset.v=v;g.querySelectorAll(':scope>.vw').forEach(function(e){e.classList.toggle('on',e.id=='wo-'+v)});if(v=='su')setup();try{rtUpd()}catch(e){}requestAnimationFrame(logo)}
/* Titel mittig zwischen den Knöpfen mit Abstand; passt er nicht ab 17 px in eine Zeile, zweizeilig */
function logo(){var g=$('gm20');if(!g||!g.classList.contains('on'))return;var f=g.querySelector('.foam'),lg=f&&f.querySelector('.logo'),q=f&&f.querySelector('.qm'),rt=f&&f.querySelector('.rt'),bk=f&&f.querySelector('.sr:not(.qm):not(.rt)');if(!lg||!q)return;
 var en=LANG=='en',t1=en?'Truth or Dare':'Wahrheit oder Pflicht',t2=en?'Truth or<br>Dare':'Wahrheit oder<br>Pflicht';
 lg.classList.remove('l2');lg.innerHTML=t1;lg.style.left=lg.style.right=lg.style.fontSize=lg.style.top='';
 var bx=[q];if(rt&&!rt.hidden&&rt.offsetWidth)bx.push(rt);var mn=Math.min.apply(null,bx.map(function(b){return b.offsetLeft}));
 var lft=bk?bk.offsetLeft+bk.offsetWidth:40,ins=Math.max(lft,f.clientWidth-mn)+10;lg.style.left=lg.style.right=ins+'px';
 var sc=lg.getBoundingClientRect().width/(lg.offsetWidth||1)||1,rg=document.createRange();
 var wd=function(){rg.selectNodeContents(lg);return rg.getBoundingClientRect().width/sc},fs=24,k=0;
 lg.style.fontSize=fs+'px';while(wd()>lg.clientWidth&&fs>17&&k++<40){fs-=.5;lg.style.fontSize=fs+'px'}
 if(wd()>lg.clientWidth){lg.classList.add('l2');lg.innerHTML=t2;fs=17.5;lg.style.fontSize=fs+'px';k=0;
  while((wd()>lg.clientWidth||lg.offsetHeight>f.clientHeight-8)&&fs>10&&k++<40){fs-=.5;lg.style.fontSize=fs+'px'}
  lg.style.top=Math.max(0,(f.clientHeight-lg.offsetHeight)/2-1)+'px'}}
window.woLogo=logo;

/* ---------- Menü ---------- */
function players(){try{return plNames().map(function(x){return String(x||'').trim()}).filter(Boolean)}catch(e){return[]}}
function setup(){$('rows20').innerHTML=plBtn('woRows');cats()}
window.woRows=function woRows(){setup()};
function cats(){var en=LANG=='en'?1:0;$('wocg').innerHTML=WOC.map(function(c){return '<button class="bxc wrc'+(sel.has(c.k)?' on':'')+'" onclick="woTc(\\''+c.k+'\\')"><i>'+c.e+'</i>'+c.n[en]+'</button>'}).join('');chk()}
window.woTc=function woTc(k){sel.has(k)?sel.delete(k):sel.add(k);H('tap');cats()};
function chk(){var pl=players().length>=2,ca=sel.size>0;$('wogo').disabled=!(pl&&ca);
 $('won0').textContent=!pl?L('Mindestens 2 Spieler eintragen','Add at least 2 players'):!ca?L('Wähle mindestens eine Stufe','Choose at least one level'):''}

/* ---------- Spiel ---------- */
function sips(n){return n?(n==1?L('1 Schluck','1 sip'):n+' '+L('Schlücke','sips')):L('Exen','Chug')}
function pick(t){var cs=WOC.filter(function(c){return sel.has(c.k)});if(!cs.length)cs=WOC;var all=[];
 cs.forEach(function(c){var u=used[c.k+t]||(used[c.k+t]=[]);QD[c.k][t].forEach(function(x,i){if(u.indexOf(i)<0)all.push({c:c,i:i})})});
 if(!all.length){cs.forEach(function(c){used[c.k+t]=[];QD[c.k][t].forEach(function(x,i){all.push({c:c,i:i})})})}
 var p=all[rnd(all.length)];used[p.c.k+t].push(p.i);return p}
function hi(){return chain[chain.length-1]}/* Index des Spielers, der das Handy hat */
function nm(i){return P[i]}
function nx(i){return (i+1)%P.length}
function fit(){var m=$('woMid'),q=$('woQ');if(!m||!q||!m.clientHeight)return;q.style.fontSize='';
 var f=parseFloat(getComputedStyle(q).fontSize)||20;while(m.scrollHeight>m.clientHeight+1&&f>12){f-=1;q.style.fontSize=f+'px'}}
window.woFit=fit;
function pop(el){el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}
function render(){var pl=$('wo-pl'),en=LANG=='en'?1:0;pl.dataset.st=st;
 var h=nm(hi()),by=chain.length>1?nm(chain[chain.length-2]):'',n=LAD[lv];
 if(st=='pass')$('woTn').innerHTML='<small>'+esc(L('VERDOPPELT AUF','DOUBLED TO'))+'</small><b>'+esc(n?sips(n):L('Exen!','Chug!'))+'</b>';
 else $('woTn').innerHTML='<small>'+esc(L('RUNDE ','ROUND ')+N)+'</small><b>'+esc(h)+esc(L(' ist dran','’s turn'))+'</b>';
 $('woCnt').textContent=L('Runde ','Round ')+N;
 var dB=$('woDbl'),dO=$('woDo');dB.hidden=dO.hidden=false;dB.classList.remove('ex');
 if(cur){var c=$('woCard');c.className='wocd '+ty+(c.classList.contains('pop')?' pop':'');
  $('woTy').textContent=ty=='w'?L('WAHRHEIT','TRUTH'):L('PFLICHT','DARE');
  $('woLv').textContent=cur.c.e+' '+cur.c.n[en];
  $('woC1').innerHTML=$('woC2').innerHTML=ty=='w'?'?':BOLT;
  $('woQ').textContent=QD[cur.c.k][ty][cur.i][en];
  $('woBy').textContent=by?(n?L(by+' hat verdoppelt – machst du es, trinkt '+by+' '+sips(n)+'.',by+' doubled it – if you do it, '+by+' drinks '+sips(n)+'.'):L(by+' hat verdoppelt – machst du es, muss '+by+' exen!',by+' doubled it – if you do it, '+by+' has to chug!')):''}
 $('woLad').innerHTML=LAD.map(function(v,i){return '<span class="'+(i<lv?'dn':i==lv?'on'+(v?'':' ex'):'')+'">'+(v||L('EX','🍺'))+'</span>'}).join('');
 if(st=='card'){dO.textContent=L('MACH ES','DO IT');
  if(n)dB.textContent=L('DOPPELT ×2 – an '+nm(nx(hi())),'DOUBLE IT ×2 – to '+nm(nx(hi())));
  else{dB.textContent=L('Ablehnen – selbst exen','Refuse – chug yourself');dB.classList.add('ex')}}
 else if(st=='pass'){$('woPs1').textContent=L('Gib das Handy weiter an','Pass the phone to');$('woPn').textContent=h;
  $('woPs2').textContent=n?L('Macht '+h+' es, trinkt '+by+' '+sips(n)+'.','If '+h+' does it, '+by+' drinks '+sips(n)+'.'):L('Macht '+h+' es, muss '+by+' exen!','If '+h+' does it, '+by+' has to chug!');
  dB.hidden=true;dO.textContent=L(h+' hat das Handy',h+' has the phone')}
 else if(st=='res'){dB.hidden=true;dO.textContent=L('Weiter','Next')}
 if(st=='card')requestAnimationFrame(fit)}
function nextTurn(first){if(!first)ti=nx(ti);N++;chain=[ti];lv=0;cur=null;st='ch';render()}
window.woStart=function woStart(){P=players();if(P.length<2||!sel.size)return;N=0;used={};busy=false;ti=rnd(P.length);H('tap');view('pl');nextTurn(true)};
window.woPick=function woPick(t){if(st!='ch')return;ty=t;cur=pick(t);st='card';H('tap');render();pop($('woCard'))};
window.woDo=function woDo(){if(busy)return;
 if(st=='res'){H('tap');try{tfRound(.2)}catch(e){}return nextTurn()}
 if(st=='pass'){H('tap');st='card';render();return pop($('woCard'))}
 if(st!='card')return;H('success');var h=nm(hi()),by=chain.length>1?nm(chain[chain.length-2]):'',n=LAD[lv],r=$('woRes');
 if(!by)r.innerHTML='<i>🍻</i><b>'+esc(L(h+' verteilt '+sips(1),h+' gives out '+sips(1)))+'</b><small>'+esc(L('Erst machen, dann den Schluck an jemanden verteilen.','Do it first, then give the sip to someone.'))+'</small>';
 else r.innerHTML='<i>'+(n?'🍺':'💥')+'</i><b>'+esc(n?L(by+' trinkt '+sips(n),by+' drinks '+sips(n)):L(by+' muss exen!',by+' has to chug!'))+'</b><small>'+esc(L(h+' hat es gemacht – '+by+' hat zuletzt verdoppelt.',h+' did it – '+by+' doubled last.'))+'</small>';
 st='res';render()};
window.woDbl=function woDbl(){if(busy||st!='card')return;
 if(!LAD[lv]){var h=nm(hi());H('error');$('woRes').innerHTML='<i>💥</i><b>'+esc(L(h+' muss exen!',h+' has to chug!'))+'</b><small>'+esc(L('Abgelehnt – wer bei Exen ablehnt, ext selbst.','Refused – whoever refuses at chug, chugs.'))+'</small>';st='res';return render()}
 H('heavy');chain.push(nx(hi()));lv++;st='pass';render()};

/* ---------- Zurück: im Spiel erst fragen ---------- */
function close(){var g=$('gm20');if(g)g.classList.remove('on')}
window.woBack=function woBack(){var g=$('gm20');if(!g)return;if(g.dataset.v!='pl')return close();
 var m=g.querySelector(':scope>.tfbq');if(m)m.remove();
 m=document.createElement('div');m.className='md on tfbq';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
 m.innerHTML='<div class="mb"><h4>'+L('Weiter oder zurück?','Continue or go back?')+'</h4><p>'+L('Gehst du zurück, ist das Spiel beendet.','If you go back, the game ends.')+'</p><button class="bt" data-a="w">'+L('Weiterspielen','Keep playing')+'</button><button class="bt g" data-a="z">'+L('Zurück zum Menü','Back to menu')+'</button></div>';
 m.addEventListener('click',function(e){var a=e.target.closest('[data-a]');if(!a&&e.target!==m)return;m.remove();if(a&&a.getAttribute('data-a')=='z'){close()}});
 g.appendChild(m);H('light')};

window.openWO=function openWO(){var g=build();texts();try{if(typeof palSet=='function')palSet(g)}catch(e){}g.style.setProperty('--bg',BG);g.classList.add('on');view('su')};

/* ---------- Spielregeln (?) ---------- */
try{HELP.wop={get t(){return LANG=='en'?'Truth or Dare':'Wahrheit oder Pflicht'},g:'Ziel: Mach die Aufgabe – oder verdopple sie und gib das Handy weiter. Wer zuletzt verdoppelt hat, trinkt.',h:'<ol><li>Tragt mindestens 2 Spieler <b>in der Reihenfolge ein, in der ihr sitzt</b>, und wählt eine oder mehrere Stufen: Locker, Spicy oder Hardcore.</li><li>Wer dran ist, wählt <b>Wahrheit</b> (Frage ehrlich beantworten) oder <b>Pflicht</b> (Aufgabe machen).</li><li><b>Mach es:</b> Du beantwortest die Frage bzw. machst die Aufgabe und verteilst 1 Schluck.</li><li><b>Doppelt:</b> Du willst nicht? Dann gibst du das Handy an den Spieler, der nach dir kommt (dein Nachbar). Der Einsatz verdoppelt sich: 1 → 2 → 4 → 8 Schlücke → Exen.</li><li>Der Nachbar kann es machen oder wieder verdoppeln. <b>Wer es am Ende macht, ist raus – wer zuletzt verdoppelt hat, trinkt den Einsatz.</b></li><li>Bei „Exen“ ist Schluss mit Verdoppeln: machen – oder ablehnen und selbst exen.</li><li>Danach ist der nächste Spieler dran. Es gibt kein Ende, hört auf, wann ihr wollt.</li></ol>'};
 I18N.help.wop={g:'Goal: Do the task – or double it and pass the phone on. Whoever doubled last drinks.',h:'<ol><li>Add at least 2 players <b>in the order you are sitting</b> and choose one or more levels: Easy, Spicy or Hardcore.</li><li>Whoever’s turn it is picks <b>Truth</b> (answer a question honestly) or <b>Dare</b> (do a task).</li><li><b>Do it:</b> Answer the question or do the task and give out 1 sip.</li><li><b>Double it:</b> Don’t want to? Pass the phone to the next player (your neighbour). The stake doubles: 1 → 2 → 4 → 8 sips → chug.</li><li>Your neighbour can do it or double it again. <b>Whoever finally does it is safe – whoever doubled last drinks the stake.</b></li><li>At “chug” there is no more doubling: do it – or refuse and chug yourself.</li><li>Then it’s the next player’s turn. There is no end, stop whenever you like.</li></ol>'}}catch(e){console.error('v210 Hilfe',e)}

/* ---------- Startseite: Kachel + Cover + Suche ---------- */
try{
 GCOL[20]=['#2a1670','#140a33'];GMI.gm20=20;
 G[20]=['🎭','Wahrheit oder Pflicht'];GEN[20]='Truth or Dare';
 CVB[20]='<img src="data:image/webp;base64,@CVDE@" alt="" draggable="false">';
 CVBE[20]='<img src="data:image/webp;base64,@CVEN@" alt="" draggable="false">';
 HK[20]='wahrheit oder pflicht truth or dare double it doppelt verdoppeln fragen aufgaben spicy hardcore locker party';
 if(HMS.beer.indexOf(20)<0)HMS.beer.push(20);if(HALLA.indexOf(20)<0)HALLA.push(20);
 if(HBO.indexOf(20)<0){var k9=HBO.indexOf(19);HBO.splice(k9<0?HBO.length:k9+1,0,20)}
 [3,4].forEach(function(k){if(HR[k]&&HR[k][1].indexOf(20)<0)HR[k][1].push(20)});
 try{var fv=JSON.parse(localStorage.getItem('tf_fav')||'[]');if(fv.indexOf(20)>=0&&HF.indexOf(20)<0)HF.push(20)}catch(e){}
 var _hg=window.hsGo;window.hsGo=function hsGo(i){if(i==20){try{if(!HMS[MODE].includes(20))setMode('beer')}catch(e){}return window.openWO()}return _hg.apply(this,arguments)};
 hmList();if(typeof tp0!='undefined'&&tp0)tp0.innerHTML=hSp();try{hFc()}catch(e){}
}catch(e){console.error('v210 Startseite',e)}
build();
addEventListener('resize',function(){setTimeout(function(){fit();logo()},200)});
}catch(e){console.error('v210',e)}})();
</script>`;

const files = process.argv.slice(2);
if (!files.length) { console.log('node scripts/patch-v210.js index.html [weitere.html …]'); process.exit(1) }
for (const f of files) {
  let s = fs.readFileSync(f, 'utf8'), n = 0;
  for (const [name, a, b] of REP) {
    if (s.includes(b)) { console.log(`  = ${name} (schon drin)`); continue }
    const c = s.split(a).length - 1;
    if (c !== 1) { console.log(`  !! ${name}: NICHT GEFUNDEN (${c}×)`); continue }
    s = s.replace(a, b); n++; console.log(`  ok ${name}`);
  }
  // alten v207-Block entfernen (CSS + JS)
  const a7 = s.indexOf('<style id="v207">'), j7 = s.indexOf('<script id="v207js">');
  if (a7 >= 0 && j7 > a7) {
    let e7 = s.indexOf('</script>', j7) + '</script>'.length; if (s.slice(e7, e7 + 2) == '\r\n') e7 += 2; else if (s[e7] == '\n') e7++;
    s = s.slice(0, a7) + s.slice(e7); n++; console.log('  ok v207-Block entfernt');
  } else console.log('  = v207-Block (schon weg)');
  if (s.includes('<style id="v210">')) console.log('  = v210-Block (schon drin)');
  else {
    const i = s.lastIndexOf('</body>');
    if (i < 0) console.log('  !! </body> NICHT GEFUNDEN');
    else { const blk = CSS + '\r\n' + JS.replace('@CVDE@', CV('de')).replace('@CVEN@', CV('en')).replace(/\r?\n/g, '\r\n') + '\r\n'; s = s.slice(0, i) + blk + s.slice(i); n++; console.log('  ok v210-Block angehängt') }
  }
  if (n) fs.writeFileSync(f, s);
  console.log(f + ': ' + n + ' Änderung(en)');
}

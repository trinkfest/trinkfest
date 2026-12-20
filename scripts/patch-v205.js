/* patch v205 (20.12.2026): Stabilität (App stürzt auf dem iPhone ab und lädt neu).
   Ursache: iOS beendet die Web-Ansicht, wenn sie zu viel Speicher braucht (vor allem, während Vollbild-Werbung läuft);
   Capacitor lädt sie dann neu. v205 senkt den Grafikspeicher und fängt das Neuladen ab:
   1. Geschlossene Spiel-Seiten (.gm ohne .on) werden nach dem Wegfahren unsichtbar (nicht mehr gezeichnet), ihre Endlos-Animationen ruhen.
      Vorher waren alle 19 Seiten nur nach unten geschoben und liefen mit (ca. 40 Endlos-Animationen in jedem Spiel).
   2. Startseite ruht (unsichtbar, Animationen angehalten), solange ein Spiel offen ist (sie ist dann ganz verdeckt).
   3. v150 (Rahmenfarbe aus dem Cover): kurzer Schlüssel statt des ganzen Bildes (130 KB) als Merker im DOM, Zeichenfläche sofort freigeben.
   4. Englisch: Übersetzungs-Merker (i18N/i18A) vergessen Knoten, die nicht mehr im Bild sind (vorher wuchs das endlos).
   5. v205js: Absturz-Erkennung (Herzschlag in localStorage). Nach einem Neuladen mitten im Spiel: Startanimation überspringen,
      dasselbe Spiel wieder öffnen (Spieler bleiben), Hinweis zeigen. Abstürze werden mit „Werbung lief ja/nein“ gezählt
      (Diagnose: 5x auf die Versionsnummer tippen).
   node scripts/patch-v205.js index.html [weitere.html …]  – idempotent, meldet „NICHT GEFUNDEN“. */
const fs = require('fs');
const REP = [
  ['v150 Schlüssel', "function col(im){var k=im.currentSrc||im.src;if(C[k])return C[k];",
    "function k150(im){var s=im.currentSrc||im.src||'';return s.length+':'+s.slice(-40)}function col(im){var k=k150(im);if(C[k])return C[k];"],
  ['v150 Zeichenfläche frei', "return C[k]='rgb('+Math.round(R/n)+','+Math.round(G/n)+','+Math.round(B/n)+')'}catch(e){return null}}",
    "c.width=c.height=0;return C[k]='rgb('+Math.round(R/n)+','+Math.round(G/n)+','+Math.round(B/n)+')'}catch(e){return null}}"],
  ['v150 Merker 1', "if(!t||t.dataset.g150===(im.currentSrc||im.src))return;", "if(!t||t.dataset.g150===k150(im))return;"],
  ['v150 Merker 2', "t.style.setProperty('--g',c);t.dataset.g150=im.currentSrc||im.src}", "t.style.setProperty('--g',c);t.dataset.g150=k150(im)}"],
  ['i18n aufräumen', "new MutationObserver(ms=>{if(LANG!='en'&&MODE!='cards')return;for(const m of ms){",
    "new MutationObserver(ms=>{if(LANG!='en'&&MODE!='cards')return;if((window.__i18pc=(window.__i18pc||0)+1)>200){window.__i18pc=0;i18N.forEach((o,n)=>{if(!n.isConnected)i18N.delete(n)});i18A.forEach((m,e)=>{if(!e.isConnected)i18A.delete(e)})}for(const m of ms){"]
];
const CSS = `<style id="v205">
/* v205 (20.12.2026): Stabilität – geschlossene Spiel-Seiten nach dem Wegfahren unsichtbar (werden nicht mehr gezeichnet), ihre Animationen ruhen; Startseite ruht, solange ein Spiel offen ist */
@keyframes v205h{to{visibility:hidden}}
.gm:not(.on){animation:v205h 0s linear .5s forwards}
.gm:not(.on) *,.gm:not(.on) *::before,.gm:not(.on) *::after{animation-play-state:paused!important}
#s0:has(.gm.on) #home{animation:v205h 0s linear .6s forwards}
#s0:has(.gm.on) #home *,#s0:has(.gm.on) #home *::before,#s0:has(.gm.on) #home *::after{animation-play-state:paused!important}
</style>
<script id="v205js">
/* v205js: Absturz-Erkennung + zurück ins Spiel. iOS beendet bei Speichermangel die Web-Ansicht, Capacitor lädt sie neu.
   Herzschlag alle 5 s in localStorage (tf_alive: Zeit, offenes Spiel, sichtbar). Beim Start: letzter Herzschlag frisch -> neu geladen.
   Zählt Abstürze in tf_crash (max. 20, mit „Werbung lief“), Anzeige über die Werbe-Diagnose (5x Versionsnummer). */
(function(){try{
var K='tf_alive',now=Date.now(),last=null,adOn=0,CR=[];
try{last=JSON.parse(localStorage.getItem(K)||'null')}catch(e){}
try{adOn=+localStorage.getItem('tf_adon')||0}catch(e){}
try{CR=JSON.parse(localStorage.getItem('tf_crash')||'[]');if(!Array.isArray(CR))CR=[]}catch(e){CR=[]}
var OPEN={gm:'openG',gm2:'openR',gm3:'openB',gm4:'openA',gm5:'openZ',gm6:'openE',gm7:'openS',gm8:'openT',gm9:'openW',gm10:'openK',gm13:'openQ',gm14:'openBus',gm15:'openD',gm16:'openWF',gm17:'openKC',gm18:'openZF',gm19:'openPP'};
var nat=false;try{nat=!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())}catch(e){}
function cur(){var g=document.querySelector('.gm.on');return g&&OPEN[g.id]?g.id:''}
var lastG=null,gone=false;
function beat(){if(gone)return;var g=cur();lastG=g;try{localStorage.setItem(K,JSON.stringify({t:Date.now(),g:g,v:document.visibilityState=='hidden'?0:1}))}catch(e){}}
var gap=last&&last.t?now-last.t:1e12;
/* Absturz: letzter Herzschlag < 90 s alt und die Seite wurde nicht normal verlassen (pagehide setzt clean).
   Sonst zurück ins Spiel, wenn eines offen war und es < 10 min her ist (z. B. im Hintergrund von iOS beendet). */
var crash=!!(last&&!last.clean&&gap<90000),bgKill=!crash&&!!(last&&last.g&&gap<600000);
if(crash||bgKill){
 if(crash&&nat){var rec={t:now,g:last.g||'',ad:adOn&&now-adOn<300000?1:0};CR.push(rec);if(CR.length>20)CR=CR.slice(-20);
  try{localStorage.setItem('tf_crash',JSON.stringify(CR))}catch(e){}
  try{adLg('Neustart nach Absturz'+(rec.ad?' (Werbung lief)':'')+(rec.g?' in '+rec.g:''))}catch(e){}}
 window.TF_RECOVER={g:last.g||'',crash:crash};
 var fn=last.g&&OPEN[last.g];
 if(fn){
  /* Startanimation überspringen (v154 hört auf pointerdown) */
  var skip=function(){var R=document.getElementById('tfb');if(R)try{R.dispatchEvent(new Event('pointerdown',{cancelable:true}))}catch(e){}};
  skip();setTimeout(skip,60);
  setTimeout(function(){try{if(!document.querySelector('.gm.on')&&typeof window[fn]=='function'){window[fn]();
   try{toast(LANG=='en'?'App was reloaded – back to your game':'App wurde neu geladen – weiter geht’s')}catch(e){}}}catch(e){console.warn('v205 zurück',e)}},700)}
}
try{localStorage.removeItem('tf_adon')}catch(e){}
beat();setInterval(beat,5000);
document.addEventListener('visibilitychange',beat);
window.addEventListener('pagehide',function(){gone=true;try{localStorage.setItem(K,JSON.stringify({t:Date.now(),g:cur(),v:0,clean:1}))}catch(e){}});
/* Spielwechsel sofort merken */
try{var mo=new MutationObserver(function(){if(cur()!==lastG)beat()});document.querySelectorAll('.gm').forEach(function(g){mo.observe(g,{attributes:true,attributeFilter:['class']})})}catch(e){}
/* Werbung: merken, solange eine Vollbild-Werbung läuft */
try{var AM=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.AdMob;if(AM&&AM.addListener){
 AM.addListener('interstitialAdShowed',function(){try{localStorage.setItem('tf_adon',String(Date.now()))}catch(e){}});
 ['interstitialAdDismissed','interstitialAdFailedToShow'].forEach(function(n){AM.addListener(n,function(){try{localStorage.removeItem('tf_adon')}catch(e){}})})}}catch(e){}
/* Diagnose (5x Versionsnummer): Abstürze anhängen */
if(typeof window.adDbg=='function'){var _d=window.adDbg;window.adDbg=function(){var r=_d.apply(this,arguments);try{if(ts.classList.contains('on')&&/^Ads:/.test(ts.textContent)&&!/Abstürze/.test(ts.textContent)){var a=CR.filter(function(x){return x.ad}).length,l=CR[CR.length-1];
 ts.textContent+=' | Abstürze: '+CR.length+' (davon während Werbung: '+a+')'+(l?' letzter '+new Date(l.t).toLocaleString().slice(0,17)+(l.g?' in '+l.g:''):'')}}catch(e){}return r}}
window.addEventListener('pageshow',function(e){if(e.persisted){gone=false;beat()}});
window.tfCrashes=function(){return CR.slice()};
}catch(e){console.warn('v205js',e)}})();
</script>
`;
for (const f of process.argv.slice(2)) {
  let s = fs.readFileSync(f, 'utf8'), bad = 0; const s0 = s; console.log('== ' + f);
  for (const [name, a, b] of REP) {
    const n = s.split(a).length - 1;
    if (s.includes(b)) console.log('  schon drin: ' + name);
    else if (n !== 1) { console.log(`  NICHT GEFUNDEN (${n}×): ${name}`); bad++ }
    else { s = s.replace(a, () => b); console.log('  ok: ' + name) }
  }
  if (s.includes('<style id="v205">')) console.log('  schon drin: v205');
  else { const i = s.lastIndexOf('</body>'); if (i < 0) { console.log('  NICHT GEFUNDEN: </body>'); bad++ } else { s = s.slice(0, i) + CSS + s.slice(i); console.log('  ok: v205') } }
  if (bad) { console.log('  Datei NICHT geschrieben.'); process.exitCode = 1; continue }
  if (s !== s0) { fs.writeFileSync(f, s); console.log('  geschrieben.') } else console.log('  unverändert.');
}

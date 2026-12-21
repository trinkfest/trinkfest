/* patch v215 (21.12.2026, Block 40): Duell-Auslosung als Slotmaschine („Duell-Automat“, Entwurf docs/auslosung-entwuerfe/3-slot.html).
   - Setzt den leeren Platzhalter <style id="v189"></style><script id="v189js"></script> (Block 40) durch v215/v215js.
   - dlDuel (VS-Phase) zeigt zuerst den Automaten: zwei Walzen (oben rot = Spieler 2, unten blau = Spieler 1), Hebel oder „Ziehen!“.
     Walzen rattern (leiser Klick + TFH('sel')), obere stoppt zuerst, untere federt nach, Lämpchen laufen und blinken beim Ergebnis.
     Danach Zuschauer-Chips und „Los geht's“ → der bisherige VS-Bildschirm (v160) → Wetten/Erklärung wie vorher.
   - Wer gegen wen bestimmt weiter dlPair (fair); der Automat lost nur aus, wer Spieler 1 und wer Spieler 2 ist.
   - Automat wird in den freien Platz eingepasst (kein Scrollen bei 390×844 und 375×667, 2–10 Spieler).
   node scripts/patch-v215.js [--dry]  → schreibt patch-v215.json (Temp-Ordner) und ruft tf-replace auf. */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');

const CSS = `<style id="v215">/* v215 (Block 40, 21.12.2026): Duell-Auslosung als Slotmaschine („Duell-Automat“). Maße im Automaten = Entwurf 3-slot.html (368×494), per JS skaliert. */
#gm15 .s215{flex:1 1 auto;align-self:stretch;min-height:0;display:flex;flex-direction:column;align-items:center;text-align:center}
#gm15 .s215>.dpb{align-self:stretch}
#gm15 .s215h{flex:none;font:22px/1.1 "Lilita One",Montserrat,system-ui,sans-serif;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.35);margin:6px 0 4px}
#gm15 .s215m{flex:1 1 0;min-height:0;width:100%;display:flex;align-items:center;justify-content:center}
#gm15 .s215g{position:relative;flex:none;width:0;height:0}
#gm15 .s215s{position:absolute;left:0;top:0;width:368px;height:494px;transform-origin:0 0}
#gm15 .s215s *{box-sizing:border-box}
#gm15 .s215c{position:absolute;left:0;top:0;width:322px;height:494px;border-radius:30px;
 background:radial-gradient(90% 50% at 50% 0,rgba(253,211,64,.22),transparent 70%),linear-gradient(170deg,#5c0b24,#26040e);
 border:5px solid #fdd340;box-shadow:0 0 0 3px #6b2f00,0 0 40px rgba(253,211,64,.35),inset 0 0 30px rgba(0,0,0,.6)}
#gm15 .s215ti{position:absolute;left:0;right:0;top:26px;text-align:center;font:30px/1 "Lilita One",Montserrat,sans-serif;color:#fdd340;
 text-shadow:0 3px 0 #6b2f00,0 0 16px rgba(253,211,64,.5);letter-spacing:.02em;white-space:nowrap}
#gm15 .s215bl{position:absolute;width:9px;height:9px;margin:-4.5px;border-radius:50%;background:#5d4a12;box-shadow:inset 0 -1px 2px rgba(0,0,0,.5)}
#gm15 .s215bl.on{background:#fff6c4;box-shadow:0 0 8px 2px #fdd340}
#gm15 .s215lb{position:absolute;left:30px;height:22px;padding:0 12px;border-radius:11px 11px 0 0;font:900 10px/22px Montserrat,sans-serif;letter-spacing:.24em;color:#fff;white-space:nowrap}
#gm15 .s215lb.r{top:68px;background:#e0283f}
#gm15 .s215lb.b{top:278px;background:#2c4ee0}
#gm15 .s215w{position:absolute;left:24px;width:264px;height:112px;border-radius:16px;overflow:hidden;background:#111;
 box-shadow:0 0 0 4px #e0283f,inset 0 0 0 2px rgba(0,0,0,.4);transition:box-shadow .3s}
#gm15 .s215w.r{top:90px}
#gm15 .s215w.b{top:300px;box-shadow:0 0 0 4px #2c4ee0,inset 0 0 0 2px rgba(0,0,0,.4)}
#gm15 .s215w.r.hit{box-shadow:0 0 0 5px #ff5a6e,0 0 34px 8px rgba(242,71,91,.85)}
#gm15 .s215w.b.hit{box-shadow:0 0 0 5px #5d80ff,0 0 34px 8px rgba(58,99,255,.85)}
#gm15 .s215w::after{content:"";position:absolute;inset:0;pointer-events:none;
 background:linear-gradient(rgba(0,0,0,.75),rgba(0,0,0,0) 30%,rgba(255,255,255,.08) 48%,rgba(0,0,0,0) 62%,rgba(0,0,0,.75))}
#gm15 .s215st{position:absolute;left:0;right:0;top:0;will-change:transform}
#gm15 .s215it{height:112px;display:flex;align-items:center;justify-content:center}
#gm15 .s215it span{display:block;width:240px;text-align:center;font:46px/1.1 "Lilita One",Montserrat,sans-serif;white-space:nowrap;overflow:hidden;text-shadow:0 2px 0 rgba(0,0,0,.18)}
#gm15 .s215vs{position:absolute;left:50%;top:217px;width:64px;height:64px;margin-left:-32px;border-radius:50%;z-index:3;
 background:radial-gradient(circle at 35% 30%,#fff2a8,#fdd340 45%,#c98a0c);border:3px solid #6b2f00;
 display:grid;place-items:center;font:26px/1 "Lilita One",Montserrat,sans-serif;color:#7a1020;box-shadow:0 4px 0 #4a1f00}
#gm15 .s215sl{position:absolute;left:60px;right:60px;bottom:22px;height:30px;border-radius:15px;background:#12020a;box-shadow:inset 0 3px 8px rgba(0,0,0,.9),0 0 0 3px rgba(253,211,64,.5)}
#gm15 .s215lv{position:absolute;left:324px;top:124px;width:44px;height:210px;z-index:3;cursor:pointer}
#gm15 .s215ba{position:absolute;left:4px;bottom:40px;width:22px;height:70px;border-radius:8px;background:linear-gradient(90deg,#8a6a12,#fdd340,#8a6a12);border:2px solid #6b2f00}
#gm15 .s215ar{position:absolute;left:11px;bottom:90px;width:8px;height:110px;border-radius:4px;background:linear-gradient(90deg,#999,#eee,#888);transform-origin:50% 100%}
#gm15 .s215bo{position:absolute;left:-12px;top:-28px;width:32px;height:32px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff8a95,#e0283f 55%,#7a0a1a);box-shadow:0 3px 6px rgba(0,0,0,.5)}
#gm15 .s215lv.pull .s215ar{animation:s215pull .7s ease-in-out}
@keyframes s215pull{0%{transform:scaleY(1)}30%{transform:scaleY(-.55)}55%{transform:scaleY(-.55)}100%{transform:scaleY(1)}}
#gm15 .s215lv.hint .s215bo{animation:s215hb 1.3s ease-in-out infinite}
@keyframes s215hb{50%{transform:translateY(8px)}}
#gm15 .s215b{flex:none;width:100%;margin-top:6px;opacity:0;transform:translateY(8px);transition:opacity .45s,transform .45s}
#gm15 .s215b.on{opacity:1;transform:none}
#gm15 .s215b p{margin:0 0 2px;font:800 10px/1.3 Montserrat,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#fdd340}
#gm15 .s215b p.s215two{font-size:11px;letter-spacing:0;text-transform:none;color:rgba(255,255,255,.8)}
#gm15 .s215ch{display:flex;flex-wrap:wrap;justify-content:center}
#gm15 .s215ch span{display:inline-flex;align-items:center;height:22px;padding:0 10px;border-radius:11px;font:800 12px Montserrat,sans-serif;margin:2px;max-width:100%;white-space:nowrap;overflow:hidden}
#gm15 .s215 .s215go{flex:none;margin-top:8px;transition:opacity .3s}
#gm15 .s215 .s215go.off{opacity:0;pointer-events:none}
#gm15 .s215 .s215go.pulse{animation:s215p 1.4s ease-in-out infinite}
@keyframes s215p{50%{box-shadow:0 0 0 5px rgba(253,211,64,.55),0 0 30px rgba(253,211,64,.6)}}
@media (prefers-reduced-motion:reduce){#gm15 .s215lv.hint .s215bo,#gm15 .s215 .s215go.pulse{animation:none}}
</style>`;

const JS = `<script id="v215js">/* v215js (Block 40, 21.12.2026): Duell-Auslosung als Slotmaschine. Ersetzt den Einstieg in die VS-Phase:
   dlDuel (v160) wird gemerkt; neues dlDuel zeigt erst den Automaten, „Los geht's“ ruft dann das alte dlDuel (Split-Screen-VS → Wetten/Erklärung).
   dlPair bestimmt weiter, wer spielt; der Automat lost aus, wer Spieler 1 (unten, blau) und Spieler 2 (oben, rot) ist.
   Zeitgeber laufen über DLT (dlClr räumt auf), Animationen prüfen, ob der Automat noch zu sehen ist. */
(function(){try{
var V160=window.dlDuel,IH=112,GW=368,GH=494;
var RM=function(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
var snd=function(k){try{window.TFSnd&&TFSnd(k)}catch(e){}},hap=function(k){try{window.TFH&&TFH(k)}catch(e){}};
var $=function(id){return document.getElementById(id)};
/* leiser Walzen-Klick (neu, eigener Ton; nur wenn Ton an ist) */
var tk0=0;function tick(){try{if(!window.TFS||!TFS.on())return;var now=performance.now();if(now-tk0<40)return;tk0=now;
 var c=TFS.ctx();if(!c||c.state!='running')return;var o=c.createOscillator(),g=c.createGain(),t=c.currentTime+.003;
 o.type='square';o.frequency.setValueAtTime(2100,t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.03,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.026);
 o.connect(g);g.connect(TFS.out()||c.destination);o.start(t);o.stop(t+.04)}catch(e){}}
var S={tok:0,busy:0,done:0,mode:'idle',fs:{}};
function alive(k){var r=$('s215');return !!(r&&r.isConnected&&gm15.classList.contains('on')&&gm15.dataset.v=='ro'&&S.tok===k)}

window.dlDuel=function dlDuel(){
 dlClr();view15('ro');
 if(Math.random()<.5){var x=DLS.a;DLS.a=DLS.b;DLS.b=x;DLS.last=[DLS.a,DLS.b]}
 S.tok++;S.busy=0;S.done=0;S.mode='idle';S.fs={};
 var e=dlEl('ro'),n=DLS.pl.length,bs=dlBettors(),two=n<3;
 var bet=two?'<p class="s215two">'+dlT('Nur zwei Spieler – der Automat entscheidet, wer Spieler 1 ist.','Only two players – the machine decides who is player 1.')+'</p>'
  :'<p>'+dlT('Die anderen tippen auf den Sieger','Everyone else bets on the winner')+'</p><div class="s215ch">'+bs.map(function(i){var c=dlC(i);return '<span style="background:'+c+';color:'+dlInk(c)+'">'+skEsc(DLS.pl[i])+'</span>'}).join('')+'</div>';
 e.innerHTML='<div class="s215" id="s215">'+dlHead()
  +'<div class="s215h">'+(two?dlT('Wer fängt an?','Who goes first?'):dlT('Wer duelliert sich?','Who duels?'))+'</div>'
  +'<div class="s215m" id="s215m"><div class="s215g" id="s215g"><div class="s215s" id="s215s">'
  +'<div class="s215c" id="s215c"><div class="s215ti">'+dlT('DUELL-AUTOMAT','DUEL MACHINE')+'</div>'
  +'<div class="s215lb r">'+dlT('SPIELER 2','PLAYER 2')+'</div><div class="s215w r" id="s215wr"><div class="s215st" id="s215sr"></div></div>'
  +'<div class="s215vs">VS</div>'
  +'<div class="s215lb b">'+dlT('SPIELER 1','PLAYER 1')+'</div><div class="s215w b" id="s215wb"><div class="s215st" id="s215sb"></div></div>'
  +'<div class="s215sl"></div></div>'
  +'<div class="s215lv hint" id="s215lv" role="button" aria-label="'+dlT('Hebel ziehen','Pull the lever')+'" onclick="v215Pull()"><div class="s215ba"></div><div class="s215ar"><div class="s215bo"></div></div></div>'
  +'</div></div></div>'
  +'<div class="s215b" id="s215b">'+bet+'</div>'
  +'<button class="bt s215go pulse" id="s215go" onclick="v215Btn()">'+dlT('Ziehen!','Pull!')+'</button></div>';
 /* Lämpchen rund um den Automaten */
 var cab=$('s215c'),W=312,H=484,per=2*(W+H),cnt=34,bl=[];
 for(var k=0;k<cnt;k++){var d=k*per/cnt,px,py;
  if(d<W){px=d;py=0}else if((d-=W)<H){px=W;py=d}else if((d-=H)<W){px=W-d;py=H}else{d-=W;px=0;py=H-d}
  var b=document.createElement('div');b.className='s215bl';b.style.left=px+'px';b.style.top=py+'px';cab.appendChild(b);bl.push(b)}
 v215Fit();
 var r0=Math.floor(Math.random()*n),r1=(r0+1+Math.floor(Math.random()*(n-1)))%n;
 strip($('s215sr'),r0,1);strip($('s215sb'),r1,1);
 var tok=S.tok,st=0,iv=setInterval(function(){if(!alive(tok)){clearInterval(iv);return}st++;
  for(var j=0;j<bl.length;j++)bl[j].classList.toggle('on',S.mode=='win'?st%2==0:S.mode=='run'?(j+st)%4==0:(j+Math.floor(st/3))%3==0)},90);
 DLT.push(iv);
};

/* Automat in den freien Platz einpassen (Breite und Höhe) */
window.v215Fit=function v215Fit(){var m=$('s215m'),g=$('s215g'),s=$('s215s');if(!m||!g||!s)return;
 var k=Math.min(m.clientWidth/GW,m.clientHeight/GH,1.25);if(!(k>0))return;
 g.style.width=GW*k+'px';g.style.height=GH*k+'px';s.style.transform='scale('+k+')'};
window.addEventListener('resize',function(){if($('s215'))setTimeout(v215Fit,60)});

/* Namen verkleinern, bis sie ins Fenster passen (einmal je Spieler messen) */
function fsz(i,sp){if(S.fs[i])return S.fs[i];var s=46;sp.style.fontSize=s+'px';while(s>16&&sp.scrollWidth>sp.clientWidth+.5){s--;sp.style.fontSize=s+'px'}return S.fs[i]=s}
/* Walze füllen: zufällige Folge ohne direkte Wiederholung, letzte Zeile = Ziel, dahinter ein Extra-Feld fürs Nachfedern */
function strip(el,t,len){var n=DLS.pl.length,seq=[t],cur=t;
 for(var k=1;k<len;k++){var p,g=0;do{p=Math.floor(Math.random()*n)}while(p===cur&&n>1&&g++<20);seq.unshift(p);cur=p}
 seq.push(n>1?(t+1)%n:t);
 el.innerHTML=seq.map(function(i){var c=dlC(i);return '<div class="s215it" style="background:'+c+'"><span style="color:'+dlInk(c)+'">'+skEsc(DLS.pl[i])+'</span></div>'}).join('');
 var sp=el.querySelectorAll('span');for(var k2=0;k2<sp.length;k2++){var i=seq[k2];if(S.fs[i])sp[k2].style.fontSize=S.fs[i]+'px';else fsz(i,sp[k2])}
 el.style.transform='translateY(0)';return seq.length-1}
/* Walze drehen: schnell anlaufen, langsam auslaufen, 22 px drüber und zurückfedern */
function roll(el,len,dur,tok){return new Promise(function(res){
 var end=(len-1)*IH,t0=performance.now(),last=-1,OV=RM()?0:22;
 var ease=function(t){return t<.88?(1-Math.pow(1-t/.88,4))*(end+OV):end+OV*(1-Math.sin((t-.88)/.12*Math.PI/2))};
 function step(now){if(!alive(tok))return res(false);
  var t=Math.min(1,(now-t0)/dur),y=ease(t),row=Math.floor(y/IH+.5);
  el.style.transform='translateY('+(-y)+'px)';
  var sp=t<1?Math.abs(ease(Math.min(1,t+.01))-ease(t)):0;
  el.style.filter=sp>30&&!RM()?'blur('+Math.min(4,sp/25)+'px)':'none';
  if(row!=last){if(last>=0&&row<len){tick();hap('sel')}last=row}
  if(t<1)requestAnimationFrame(step);else{el.style.filter='none';res(true)}}
 requestAnimationFrame(step)})}

window.v215Pull=function v215Pull(){if(S.busy||S.done||!$('s215'))return;S.busy=1;var tok=S.tok,rm=RM();
 var go=$('s215go'),lv=$('s215lv');go.classList.add('off');go.classList.remove('pulse');
 lv.classList.remove('hint','pull');void lv.offsetWidth;lv.classList.add('pull');snd('med');hap('med');
 var sr=$('s215sr'),sb=$('s215sb'),lr=strip(sr,DLS.b,rm?6:26),lb=strip(sb,DLS.a,rm?9:40);
 DLT.push(setTimeout(function(){if(!alive(tok))return;S.mode='run';
  var a=roll(sr,lr,rm?700:2300,tok).then(function(ok){if(ok){snd('heavy');hap('med');$('s215wr').classList.add('hit')}return ok});
  var b=roll(sb,lb,rm?1100:3900,tok).then(function(ok){if(ok){snd('heavy');hap('med');$('s215wb').classList.add('hit')}return ok});
  Promise.all([a,b]).then(function(r){if(!r[0]||!r[1]||!alive(tok))return;
   S.mode='win';S.done=1;snd('ok');hap('ok');
   DLT.push(setTimeout(function(){S.mode='idle'},2200));
   $('s215b').classList.add('on');
   go.textContent=dlT("Los geht's","Let's go");go.classList.remove('off');go.classList.add('pulse')})},rm?60:300))};
window.v215Btn=function v215Btn(){if(!S.done)return v215Pull();if(!$('s215'))return;S.done=0;hap('light');V160()};
}catch(e){console.error('v215',e)}})();
</script>`;

const R = [
  ['<style id="v189"></style>\n<script id="v189js"></script>', CSS + '\n' + JS]
];
const J = path.join(require('os').tmpdir(), 'patch-v215.json'); fs.writeFileSync(J, JSON.stringify(R));
execFileSync('node', [path.join(__dirname, 'tf-replace.js'), J, ...process.argv.slice(2)], { stdio: 'inherit' });

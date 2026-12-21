/* patch v218 (21.12.2026): Duell-Auslosung als Boxring („Ringsprecher“, Entwurf docs/vs-entwuerfe/index.html Nr. 4, ohne „Meine Damen und Herren“).
   - Neues dlDuel ersetzt Slotmaschine (v216) UND Split-Screen-VS (v160): Licht aus + Scheinwerfer, rote Ecke (Spieler 2, oben) und
     blaue Ecke (Spieler 1, unten) mit Buchstabenwirbel, Glocke „DING DING!“, Seile, zwei Fäuste prallen, Stern mit VS.
   - Danach wie bisher „Die anderen tippen …“ + „Los geht's“ → dlAfterVs (Wetten bzw. Erklärung).
   - Tippen während der Animation spult vor; „Bewegung reduzieren“ zeigt gleich das Ende.
   node scripts/patch-v218.js [--dry] */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const R = [
  ['@END', `<style id="v218">/* v218 (21.12.2026): Duell-Auslosung als Boxring („Ringsprecher“). Bühne 390×560 (Entwurf docs/vs-entwuerfe Nr. 4), per JS skaliert. */
#gm15 .s218{position:static;flex:1 1 auto;align-self:stretch;min-height:0;display:flex;flex-direction:column;align-items:center;text-align:center}
#gm15 .s218>*{position:relative;z-index:1}
#gm15 .s218>.dpb{align-self:stretch}
#gm15 .s218>.s218bg{position:absolute;z-index:0;inset:0;overflow:hidden;pointer-events:none;opacity:0;
 background:radial-gradient(70% 50% at 50% 50%,rgba(12,2,8,.55),rgba(5,0,4,.94))}
#gm15 .s218sp{position:absolute;top:-80px;width:240px;height:1000px;transform-origin:50% 0;
 background:linear-gradient(rgba(255,248,214,.32),rgba(255,248,214,0) 85%);clip-path:polygon(44% 0,56% 0,100% 100%,0 100%)}
#gm15 .s218sp.l{left:-60px;animation:s218l 1.3s ease-in-out infinite alternate}
#gm15 .s218sp.q{right:-60px;animation:s218q 1.5s ease-in-out infinite alternate}
@keyframes s218l{from{transform:rotate(-30deg)}to{transform:rotate(12deg)}}
@keyframes s218q{from{transform:rotate(30deg)}to{transform:rotate(-12deg)}}
#gm15 .s218>.s218fl{position:absolute;z-index:5;inset:0;background:#fff;pointer-events:none;opacity:0}
#gm15 .s218m{flex:1 1 0;min-height:0;width:100%;display:flex;align-items:center;justify-content:center}
#gm15 .s218g{position:relative;flex:none;width:0;height:0}
#gm15 .s218s{position:absolute;left:0;top:0;width:390px;height:560px;transform-origin:0 0}
#gm15 .s218s *{box-sizing:border-box}
#gm15 .s218gw{position:absolute;left:-60px;right:-60px;height:280px;border-radius:50%;filter:blur(34px);opacity:0}
#gm15 .s218gw.r{top:-40px;background:rgba(234,51,73,.6)}
#gm15 .s218gw.b{top:350px;background:rgba(49,87,230,.65)}
#gm15 .s218nb{position:absolute;left:0;right:0;text-align:center;z-index:8;opacity:0}
#gm15 .s218nb.r{top:30px}
#gm15 .s218nb.b{top:440px}
#gm15 .s218nb .s218tg{display:inline-block;padding:4px 12px;border-radius:12px;font:900 10px/1.3 Montserrat,sans-serif;letter-spacing:.22em;margin-bottom:4px;color:#fff;white-space:nowrap}
#gm15 .s218nb.r .s218tg{background:#ea3349}
#gm15 .s218nb.b .s218tg{background:#3157e6}
#gm15 .s218nb .s218n{display:inline-block;white-space:nowrap;min-height:1.05em;font:64px/1.05 "Lilita One",Montserrat,sans-serif;color:#fff}
#gm15 .s218nb.r .s218n{text-shadow:0 4px 0 #7a0a1a,0 0 28px rgba(234,51,73,.75)}
#gm15 .s218nb.b .s218n{text-shadow:0 4px 0 #0f1f73,0 0 28px rgba(58,99,255,.8)}
#gm15 .s218rp{position:absolute;left:-20px;right:-20px;height:5px;border-radius:3px;z-index:2;opacity:0;box-shadow:0 2px 4px rgba(0,0,0,.5)}
#gm15 .s218rd{position:absolute;left:0;right:0;top:212px;text-align:center;font:34px/1.15 "Lilita One",Montserrat,sans-serif;color:#fdd340;text-shadow:0 0 20px rgba(255,255,255,.45);opacity:0;z-index:3}
#gm15 .s218f{position:absolute;top:320px;font-size:96px;line-height:1;z-index:7;transform:translate(-50%,-50%);opacity:0}
#gm15 .s218st{position:absolute;left:80px;top:205px;width:230px;height:230px;z-index:6;opacity:0}
#gm15 .s218st svg{position:absolute;left:0;top:0;width:230px;height:230px}
#gm15 .s218st b{position:absolute;left:0;top:0;width:230px;height:230px;display:flex;align-items:center;justify-content:center;font:76px/1 "Lilita One",Montserrat,sans-serif;color:#7a1020;text-shadow:0 3px 0 rgba(255,255,255,.5)}
#gm15 .s218pt{position:absolute;border-radius:50%;pointer-events:none;z-index:30}
#gm15 .s218ri{position:absolute;left:155px;top:280px;width:80px;height:80px;border-radius:50%;border:6px solid #fdd340;z-index:19;pointer-events:none}
#gm15 .s218 .s218go{flex:none;margin-top:8px;transition:opacity .3s}
#gm15 .s218 .s218go.off{opacity:0;pointer-events:none}
#gm15 .s218 .s218go.pulse{animation:s216p 1.4s ease-in-out infinite}
/* Ring-Hintergrund füllt den ganzen Bildschirm (relativ zu #gm15), Kopfzeile .foam bleibt darüber */
#gm15.s218on>.foam{z-index:2}
@media (prefers-reduced-motion:reduce){#gm15 .s218sp,#gm15 .s218 .s218go.pulse{animation:none}}
</style>
<script id="v218js">/* v218js (21.12.2026): Duell-Auslosung als Boxring („Ringsprecher“, ohne Ansage am Anfang). Ersetzt dlDuel aus v216 (Slotmaschine)
   und den Split-Screen aus v160: „Los geht's“ ruft direkt dlAfterVs. dlPair bestimmt weiter, wer spielt; hier wird nur zufällig getauscht,
   wer Spieler 2 (oben, rote Ecke) und Spieler 1 (unten, blaue Ecke) ist. Animation über requestAnimationFrame/Element.animate,
   jede Stufe prüft alive(tok); Tippen spult vor (S.spd), „Bewegung reduzieren“ zeigt sofort das Ende. */
(function(){try{
var GW=390,GH=560;
var RM=function(){try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};
var snd=function(k){try{if(S.spd>=1&&window.TFSnd)TFSnd(k)}catch(e){}},hap=function(k){try{if(S.spd>=1&&window.TFH)TFH(k)}catch(e){}};
var $=function(id){return document.getElementById(id)};
var S={tok:0,spd:1,busy:0};
/* s218on nur, solange die Ring-Seite zu sehen ist: bei jedem Seitenwechsel, Öffnen und Schließen des Duells entfernen */
function off218(){try{gm15.classList.remove('s218on')}catch(e){}}
['view15','dlV','openD','closeD'].forEach(function(f){var o=window[f];if(typeof o!='function')return;window[f]=function(v){if(!((f=='view15'||f=='dlV')&&v=='ro'))off218();return o.apply(this,arguments)}});
function Stop(){}
function alive(k){var r=$('s218');return !!(r&&r.isConnected&&gm15.classList.contains('on')&&gm15.dataset.v=='ro'&&S.tok===k)}
function chk(k){if(!alive(k))throw new Stop()}
function W(ms,k){return new Promise(function(res,rej){var t=0,l=performance.now();function f(n){if(!alive(k))return rej(new Stop());t+=(n-l)/S.spd;l=n;if(t>=ms)res();else requestAnimationFrame(f)}requestAnimationFrame(f)})}
function TW(ms,k,fn){return new Promise(function(res,rej){var t=0,l=performance.now();function f(n){if(!alive(k))return rej(new Stop());t+=(n-l)/S.spd;l=n;var p=Math.min(1,t/ms);fn(p);if(p>=1)res();else requestAnimationFrame(f)}requestAnimationFrame(f)})}
function A(el,kf,o){var a=el.animate(kf,Object.assign({fill:'forwards',easing:'ease-out'},o||{}));a.playbackRate=1/S.spd;return a.finished.catch(function(){})}
function L(el,kf,o){if(RM())return;el.animate(kf,Object.assign({iterations:Infinity,direction:'alternate',easing:'ease-in-out'},o||{}))}
/* eigene Töne (nur wenn Ton an): Tipp-Klick beim Buchstabenwirbel, Ringglocke */
function ctx(){try{if(S.spd<1||!window.TFS||!TFS.on())return null;var c=TFS.ctx();return c&&c.state=='running'?c:null}catch(e){return null}}
var tk0=0;function tick(){var c=ctx();if(!c)return;var now=performance.now();if(now-tk0<60)return;tk0=now;
 try{var o=c.createOscillator(),g=c.createGain(),t=c.currentTime+.003;o.type='square';o.frequency.setValueAtTime(2600,t);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.022,t+.003);g.gain.exponentialRampToValueAtTime(.0001,t+.018);
 o.connect(g);g.connect(TFS.out()||c.destination);o.start(t);o.stop(t+.03)}catch(e){}}
function bell(){var c=ctx();if(!c)return;try{var t=c.currentTime+.003;[[1568,'triangle',.16,.9],[2350,'sine',.05,.6],[3136,'sine',.025,.4]].forEach(function(p){
 var o=c.createOscillator(),g=c.createGain();o.type=p[1];o.frequency.setValueAtTime(p[0],t);g.gain.setValueAtTime(.0001,t);
 g.gain.exponentialRampToValueAtTime(p[2],t+.005);g.gain.exponentialRampToValueAtTime(.0001,t+p[3]);o.connect(g);g.connect(TFS.out()||c.destination);o.start(t);o.stop(t+p[3]+.05)})}catch(e){}}
function star(){var s='';for(var i=0;i<24;i++){var r=i%2?78:112,a=i*Math.PI/12-Math.PI/2;s+=(115+r*Math.cos(a)).toFixed(1)+','+(115+r*Math.sin(a)).toFixed(1)+' '}return s}
function burst(st,x,y,cols,n,pow){for(var i=0;i<n;i++){var p=document.createElement('i'),s=4+Math.random()*8;p.className='s218pt';
 p.style.cssText='left:'+x+'px;top:'+y+'px;width:'+s+'px;height:'+s+'px;background:'+cols[i%cols.length];st.appendChild(p);
 var a=Math.random()*Math.PI*2,d=(50+Math.random()*130)*pow,dx=Math.cos(a)*d,dy=Math.sin(a)*d;
 var an=p.animate([{transform:'translate(-50%,-50%)',opacity:1},{transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+dy+'px)) scale(.3)',opacity:0}],{duration:600+Math.random()*500,easing:'cubic-bezier(.1,.8,.3,1)',fill:'forwards'});
 an.playbackRate=1/S.spd;an.onfinish=(function(q){return function(){q.remove()}})(p)}}
function fit(el,max,min,w){var s=max;el.style.fontSize=s+'px';while(el.scrollWidth>w&&s>min){s-=2;el.style.fontSize=s+'px'}}

window.dlDuel=function dlDuel(){
 dlClr();view15('ro');gm15.classList.add('s218on');
 if(Math.random()<.5){var x=DLS.a;DLS.a=DLS.b;DLS.b=x;DLS.last=[DLS.a,DLS.b]}
 S.tok++;S.spd=RM()?.02:1;S.busy=1;var k=S.tok;
 var e=dlEl('ro'),n=DLS.pl.length,bs=dlBettors(),two=n<3;
 var bet=two?'<p class="s216two">'+dlT('Nur zwei Spieler – ihr duelliert euch direkt.','Only two players – straight into the duel.')+'</p>'
  :'<p>'+dlT('Die anderen tippen auf den Sieger','Everyone else bets on the winner')+'</p><div class="s216ch">'+bs.map(function(i){var c=dlC(i);return '<span style="background:'+c+';color:'+dlInk(c)+'">'+skEsc(DLS.pl[i])+'</span>'}).join('')+'</div>';
 var nb=function(c,p,lab){return '<div class="s218nb '+c+'"><span class="s218tg">'+lab+'</span><div><span class="s218n" data-n="'+skEsc(DLS.pl[p])+'"></span></div></div>'};
 e.innerHTML='<div class="s218" id="s218"><div class="s218bg"><div class="s218sp l"></div><div class="s218sp q"></div></div>'+dlHead()
  +'<div class="s218m" id="s218m"><div class="s218g" id="s218g"><div class="s218s" id="s218s">'
  +'<div class="s218gw r"></div><div class="s218gw b"></div>'
  +nb('r',DLS.b,dlT('IN DER ROTEN ECKE','IN THE RED CORNER'))+nb('b',DLS.a,dlT('IN DER BLAUEN ECKE','IN THE BLUE CORNER'))
  +'<div class="s218rp" style="top:292px;background:#fff"></div><div class="s218rp" style="top:320px;background:#ea3349"></div><div class="s218rp" style="top:348px;background:#fff"></div>'
  +'<div class="s218rd">'+'DING DING!'+'</div>'
  +'<div class="s218f l">🤜</div><div class="s218f q">🤛</div>'
  +'<div class="s218st"><svg viewBox="0 0 230 230" aria-hidden="true"><polygon points="'+star()+'" fill="#fdd340" stroke="#6b2f00" stroke-width="5" stroke-linejoin="round"/></svg><b>VS</b></div>'
  +'</div></div></div>'
  +'<div class="s216b" id="s218b">'+bet+'</div>'
  +'<button class="bt s218go off" id="s218go" onclick="v218Go()">'+dlT("Los geht's","Let's go")+'</button></div>';
 v218Fit();
 var r=$('s218');r.addEventListener('pointerdown',skip);
 [].forEach.call(r.querySelectorAll('.s218nb .s218n'),function(m){m.textContent=m.getAttribute('data-n');fit(m,64,26,350);m.textContent=''});
 run(k).catch(function(x){if(!(x instanceof Stop)){console.error('v218',x);if(alive(k))done(k)}});
};

async function corner(st,c,k){var nb=st.querySelector('.s218nb.'+c),tg=nb.querySelector('.s218tg'),nm=nb.querySelector('.s218n'),name=nm.getAttribute('data-n');
 nb.style.opacity=1;A(st.querySelector('.s218gw.'+c),[{opacity:0},{opacity:1}],{duration:400});hap('light');
 A(tg,[{transform:'translateX('+(c=='r'?-260:260)+'px)'},{transform:'none'}],{duration:300,easing:'cubic-bezier(.2,1.3,.4,1)'});
 var ch='ABCDEFGHIJKLMNOPRSTUVWXYZ#?!',L2=name.length,h0=0;
 await TW(950,k,function(p){var q=Math.floor(p*L2),s=name.slice(0,q);for(var i=q;i<L2;i++)s+=name[i]==' '?' ':ch[Math.floor(Math.random()*ch.length)];nm.textContent=s;
  tick();var t=performance.now();if(t-h0>140){hap('sel');h0=t}});
 nm.textContent=name;snd('med');hap('med');
 burst(st,195,c=='r'?95:505,c=='r'?['#ff4d63','#fff','#fdd340']:['#5d80ff','#fff','#fdd340'],22,.9);
 A(nm,[{transform:'scale(1.25)'},{transform:'none'}],{duration:300,easing:'cubic-bezier(.2,1.6,.4,1)'})}

async function run(k){
 var r=$('s218'),st=$('s218s'),q=function(s){return st.querySelector(s)};
 await A(r.querySelector('.s218bg'),[{opacity:0},{opacity:1}],{duration:400});chk(k);
 await corner(st,'r',k);await W(500,k);
 await corner(st,'b',k);await W(450,k);
 var rp=st.querySelectorAll('.s218rp');[].forEach.call(rp,function(e){A(e,[{opacity:0,transform:'scaleX(0)'},{opacity:.85,transform:'scaleX(1)'}],{duration:300})});
 var rd=q('.s218rd');bell();hap('light');A(rd,[{opacity:0,transform:'scale(.5)'},{opacity:1,transform:'scale(1)'}],{duration:220,easing:'cubic-bezier(.2,1.6,.4,1)'});
 await W(260,k);bell();hap('light');await W(380,k);A(rd,[{opacity:1},{opacity:0}],{duration:150});
 var fl=q('.s218f.l'),fq=q('.s218f.q');
 await Promise.all([A(fl,[{left:'-90px',opacity:1},{left:'138px',opacity:1}],{duration:230,easing:'cubic-bezier(.6,0,1,.6)'}),A(fq,[{left:'480px',opacity:1},{left:'252px',opacity:1}],{duration:230,easing:'cubic-bezier(.6,0,1,.6)'})]);chk(k);
 snd('boom');hap('heavy');
 var f=document.createElement('div');f.className='s218fl';r.appendChild(f);A(f,[{opacity:.9},{opacity:0}],{duration:380}).then(function(){f.remove()});
 var g=$('s218g'),sh=g.animate([{transform:'none'},{transform:'translate(-10px,8px)'},{transform:'translate(9px,-8px)'},{transform:'translate(-6px,-4px)'},{transform:'translate(5px,5px)'},{transform:'none'}],{duration:420,easing:'linear'});sh.playbackRate=1/S.spd;
 var ri=document.createElement('div');ri.className='s218ri';st.appendChild(ri);A(ri,[{transform:'scale(.2)',opacity:1},{transform:'scale(5)',opacity:0}],{duration:650}).then(function(){ri.remove()});
 burst(st,195,320,['#fdd340','#fff','#ff4d63','#5d80ff'],46,1.4);
 [].forEach.call(rp,function(e,i){A(e,[{opacity:.85,transform:'scaleY(1)'},{opacity:.85,transform:'translateY('+(i==1?0:(i?10:-10))+'px) scaleY(2.4)'},{opacity:.85,transform:'scaleY(1)'}],{duration:400})});
 var sw=q('.s218st');
 A(fl,[{left:'138px',opacity:1},{left:'62px',opacity:1}],{duration:500,easing:'cubic-bezier(.2,1.5,.4,1)'});A(fq,[{left:'252px',opacity:1},{left:'328px',opacity:1}],{duration:500,easing:'cubic-bezier(.2,1.5,.4,1)'});
 await A(sw,[{transform:'scale(0) rotate(-90deg)',opacity:1},{transform:'scale(1.15) rotate(8deg)',opacity:1,offset:.65},{transform:'scale(1) rotate(0)',opacity:1}],{duration:460});chk(k);
 done(k);
 L(sw,[{transform:'rotate(-4deg) scale(1)',opacity:1},{transform:'rotate(4deg) scale(1.05)',opacity:1}],{duration:700});
 L(fl,[{transform:'translate(-50%,-50%)',opacity:1},{transform:'translate(-44%,-50%)',opacity:1}],{duration:350});
 L(fq,[{transform:'translate(-50%,-50%)',opacity:1},{transform:'translate(-56%,-50%)',opacity:1}],{duration:350});
}
function done(k){S.busy=0;S.spd=1;var b=$('s218b'),go=$('s218go');if(b)b.classList.add('on');if(go){go.classList.remove('off');go.classList.add('pulse')}}
function skip(){if(!S.busy||S.spd<1)return;S.spd=.05;var r=$('s218');if(!r)return;
 var an=[];try{an=r.getAnimations({subtree:true})}catch(e){try{an=document.getAnimations()}catch(x){}}
 an.forEach(function(a){var t=a.effect&&a.effect.getTiming&&a.effect.getTiming();if(t&&t.iterations!==Infinity)a.playbackRate=1/S.spd})}

/* Bühne in den freien Platz einpassen (Breite und Höhe) */
window.v218Fit=function v218Fit(){var m=$('s218m'),g=$('s218g'),s=$('s218s');if(!m||!g||!s)return;
 var k=Math.min(m.clientWidth/GW,m.clientHeight/GH,1.25);if(!(k>0))return;
 g.style.width=GW*k+'px';g.style.height=GH*k+'px';s.style.transform='scale('+k+')'};
window.addEventListener('resize',function(){if($('s218'))setTimeout(v218Fit,60)});
window.v218Go=function v218Go(){if(S.busy)return skip();if(!$('s218'))return;S.tok++;off218();hap('light');dlAfterVs()};
}catch(e){console.error('v218',e)}})();
</script>`]
];
const J = path.join(require('os').tmpdir(), 'patch-v218.json'); fs.writeFileSync(J, JSON.stringify(R));
execFileSync('node', [path.join(__dirname, 'tf-replace.js'), J, ...process.argv.slice(2)], { stdio: 'inherit' });

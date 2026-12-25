/* v232 (25.12.2026): Jedes Spiel hat eine eigene Lichterkette: andere Bögen, Birnenzahl und Farbfolge (vorher überall dasselbe Bild).
   Gezeichnet beim Einhängen in v226js, Form je Spiel in KF: Aufhängepunkte x,y und dazwischen der Durchhang (280 breit, 36 hoch).
   Erster und letzter Punkt gleich hoch, damit sich das Muster auf breiten Bildschirmen wiederholen kann. Wo gleich darunter Text steht: Kabel höchstens y 8.
   node scripts/patch-v232.js [--datei pfad]. Zweiter Lauf ändert nichts. */
const fs = require('fs'), path = require('path'), i = process.argv.indexOf('--datei'), F = i > 0 ? process.argv[i + 1] : path.join(__dirname, '..', 'index.html');
let s = fs.readFileSync(F, 'utf8').replace(/\r\n/g, '\n');
if (s.includes('/* v232:')) { console.log('v232 ist schon drin'); process.exit(0) }
const r = (a, b) => { const n = s.split(a).length - 1; if (n != 1) { console.log(`ABBRUCH: ${n}× gefunden: ${a.slice(0, 80)}`); process.exit(1) } s = s.replace(a, () => b) };
r("if(fo)fo.insertBefore(el('s','w226l'),fo.querySelector(':scope>.logo'))})}", "if(fo)fo.insertBefore(kette(el('s','w226l'),g.id),fo.querySelector(':scope>.logo'))})}");
r(" function put(){\n  var hub=document.querySelector('#home .hub');", ` /* v232: eigene Kette je Spiel. [Birnen, erste Farbe, x,y, Durchhang, x,y, Durchhang, … x,y] */
 var KF={gm:[19,0,0,2,14,280,2],gm14:[18,2,0,3,11,140,3,11,280,3],gm3:[19,4,0,3,5,95,5,13,280,3],gm4:[18,1,0,3,9,93,3,9,187,3,9,280,3],gm13:[19,3,0,3,13,185,5,5,280,3],
  gm9:[20,0,0,3,5,56,3,5,112,3,5,168,3,5,224,3,5,280,3],gm6:[19,2,0,9,2,60,3,13,220,3,2,280,9],gm5:[18,4,0,3,4,75,11,5,205,11,4,280,3],gm7:[20,1,0,3,4,55,9,-3,140,9,-3,225,9,4,280,3],gm15:[18,3,0,3,5,140,12,5,280,3],
  gm8:[19,1,0,2,3,100,3,5,280,2],gm18:[18,3,0,2,6,280,2],gm19:[20,0,0,3,3.5,47,3,3.5,93,3,3.5,140,3,3.5,187,3,3.5,233,3,3.5,280,3],gm20:[19,4,0,6,1.5,60,2,5.5,220,2,1.5,280,6],gm2:[18,2,0,2,5,180,3,3,280,2],gm11:[19,0,0,2,3,140,5,3,280,2]},
  KC=['#ff4b4b','#ffd23f','#3ddc6b','#4db8ff','#ff7ad9'];
 function kette(e,id){var k=KF[id]||KF.gm18,N=k[0],p=k.slice(2),d='M'+p[0]+' '+p[1],B='',L=['',''],f=function(v){return v.toFixed(1)},j=0,n,x,t,h,y,w,c,g;
  for(n=0;n+3<p.length;n+=3)d+='Q'+(p[n]+p[n+3])/2+' '+((p[n+1]+p[n+4])/2+2*p[n+2])+' '+p[n+3]+' '+p[n+4];
  for(n=0;n<N;n++){x=(n+.5)*280/N;while(x>p[j+3])j+=3;w=p[j+3]-p[j];t=(x-p[j])/w;h=p[j+4]-p[j+1];y=p[j+1]+h*t+4*p[j+2]*t*(1-t);
   c=KC[(n+k[1])%5];g='<g transform="translate('+f(x)+' '+f(y)+') rotate('+f(Math.atan((h+4*p[j+2]*(1-2*t))/w)*40+(n*7%5-2)*3)+')">';
   B+=g+'<circle cy="5.4" r="7" fill="'+c+'" opacity=".2"/><rect x="-1.5" y="-.6" width="3" height="2.8" rx=".7" fill="#0d3b25"/><path d="M0 9.6C-3.6 8-3.2 2.2-1.6 2H1.6C3.2 2.2 3.6 8 0 9.6Z" fill="'+c+'"/><path d="M-1.2 3.6V6" stroke="#fff" stroke-width=".9" stroke-linecap="round" opacity=".8"/></g>';
   L[n%2]+=g+'<circle cy="5.4" r="10" fill="url(#h'+(n+k[1])%5+')"/><ellipse cy="5.6" rx="1.6" ry="2.4" fill="#fff" opacity=".9"/></g>'}
  function bild(v,q){e.style.setProperty(v,'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 36">'+q+'</svg>')+'")')}
  h='<defs>'+KC.map(function(c,i){return '<radialGradient id="h'+i+'"><stop offset="0" stop-color="'+c+'"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient>'}).join('')+'</defs>';
  bild('--kw','<path d="'+d+'" fill="none" stroke="#0d3b25" stroke-width="1.5"/>'+B);bild('--ka',h+L[0]);bild('--kb',h+L[1]);return e}
 function put(){
  var hub=document.querySelector('#home .hub');`);
r("@media (min-width:460px){html.xmas .gm>.foam>.w226l{aspect-ratio:auto;height:40px}}", `/* v232: 36 statt 24 hoch, Kabel beginnt auf gleicher Höhe */
html.xmas .gm>.foam>.w226l{aspect-ratio:280/36;margin-bottom:-4.2857%;background-image:var(--kw)}
html.xmas .gm>.foam>.w226l::before{background-image:var(--ka)}
html.xmas .gm>.foam>.w226l::after{background-image:var(--kb)}
@media (min-width:460px){html.xmas .gm>.foam>.w226l{aspect-ratio:auto;height:60px;margin-bottom:-20px}}`);
fs.writeFileSync(F, s); console.log('v232 fertig');

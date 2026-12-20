/* Zufall-Cover v201 (Schrift wie Duell, gelbe Striche), vorher v200: Timons Bild, gelbe Schrift ersetzt durch eigene pinke Schrift (DE ZUFALL / EN RANDOM), höher gesetzt.
   node zcover.js <quelle.jpg> <TEXT> <ziel.png>   (Repo-Ordner als cwd, für Schrift + playwright-core) */
const { chromium } = require(process.cwd() + '/node_modules/playwright-core');
const fs = require('fs');
const [src, TXT, out] = process.argv.slice(2);
const font = fs.readFileSync('index.html', 'utf8').match(/@font-face\{font-family:"Lilita One"[^}]*\}/)[0];
const img = 'data:image/jpeg;base64,' + fs.readFileSync(src).toString('base64');
const html = `<!doctype html><html><head><style>${font}html,body{margin:0;background:#000}#c{position:absolute;left:0;top:0}svg{position:absolute;left:0;top:0}</style></head><body>
<canvas id="c" width="1500" height="2000"></canvas>
<svg id="s" width="1500" height="2000" viewBox="0 0 1500 2000"></svg>
<script>
const T=${JSON.stringify(TXT)};
const im=new Image();im.onload=async()=>{await document.fonts.load('100px "Lilita One"');
 const c=document.getElementById('c'),x=c.getContext('2d');x.drawImage(im,0,0);
 /* Bretter: Streifen unter der Schrift (y 1862-1915) senkrecht strecken, unterhalb der Tischkante */
 const rim=X=>1470+50*(1-Math.pow((X-750)/750,2))+14;
 x.save();x.beginPath();x.moveTo(0,rim(0));for(let X=0;X<=1500;X+=10)x.lineTo(X,rim(X));x.lineTo(1500,2000);x.lineTo(0,2000);x.closePath();x.clip();
 x.drawImage(im,0,1862,1500,53,0,1440,1500,560);
 /* Schatten unter der Tischkante + dunkler nach unten */
 for(let X=0;X<1500;X+=4){const y=rim(X)-14,g=x.createLinearGradient(0,y,0,y+90);g.addColorStop(0,'rgba(25,8,2,.75)');g.addColorStop(1,'rgba(25,8,2,0)');x.fillStyle=g;x.fillRect(X,y,4,90)}
 const g2=x.createLinearGradient(0,1700,0,1900);g2.addColorStop(0,'rgba(20,6,0,0)');g2.addColorStop(1,'rgba(20,6,0,.35)');x.fillStyle=g2;x.fillRect(0,1700,1500,300);
 const g3=x.createRadialGradient(750,1640,40,750,1640,620);g3.addColorStop(0,'rgba(255,90,180,.22)');g3.addColorStop(1,'rgba(255,90,180,0)');x.fillStyle=g3;x.fillRect(0,1440,1500,560);
 x.restore();
 /* Schrift */
 const s=document.getElementById('s'),NS='http://www.w3.org/2000/svg';
 s.innerHTML='<defs><linearGradient id="pf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc4e6"/><stop offset=".35" stop-color="#ff6cc0"/><stop offset=".7" stop-color="#ff2196"/><stop offset="1" stop-color="#c80c72"/></linearGradient>'+
 '<linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
 '<filter id="gl" x="-.3" y="-.5" width="1.6" height="2"><feGaussianBlur stdDeviation="22"/></filter><filter id="sg" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g id="t"></g>';
 const g=s.querySelector('#t');
 const mk=(attrs)=>{const e=document.createElementNS(NS,'text');e.textContent=T;e.setAttribute('x',750);e.setAttribute('text-anchor','middle');e.setAttribute('font-family','Lilita One');for(const k in attrs)e.setAttribute(k,attrs[k]);g.appendChild(e);return e};
 /* Wie das Duell-Cover: schräg, Buchstaben hüpfen leicht, dicke dunkle Kontur, tiefe 3D-Kante mit Verlauf, Glanz */
 const n=T.length,ROT=[-3,2,-2,3,-3,2,-2,3].slice(0,n),OFF=[4,-8,3,-9,4,-5,6,-6].slice(0,n);
 g.setAttribute('transform','translate(750 1600) skewX(-7) translate(-750 -1600)');
 const mk2=(y,attrs,dx0)=>{const e=mk(attrs);e.setAttribute('y',y);e.setAttribute('dy',OFF.map((o,i)=>o-(i?OFF[i-1]:0)).join(' '));e.setAttribute('rotate',ROT.join(' '));if(dx0)e.setAttribute('x',750+dx0);return e};
 let fs=330;const probe=mk2(0,{'font-size':fs});let w=probe.getBBox().width;fs=Math.min(330,fs*1000/w);probe.remove();
 const base=1668,D=50,dx=.14,OUT='#3d0522';
 const mix=(t)=>{const A=[255,70,170],B=[110,8,62];return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')+')'};
 mk2(base+24,{'font-size':fs,fill:'#ff3aa8',filter:'url(#gl)',opacity:.7});
 for(let d=D;d>=0;d-=2)mk2(base+d,{'font-size':fs,fill:OUT,stroke:OUT,'stroke-width':38,'stroke-linejoin':'round'},d*dx);
 for(let d=D-6;d>=2;d-=2){const c=mix(d/(D-6));mk2(base+d,{'font-size':fs,fill:c,stroke:c,'stroke-width':12,'stroke-linejoin':'round'},d*dx)}
 mk2(base,{'font-size':fs,fill:'#ffe6f4',stroke:'#ffe6f4','stroke-width':12,'stroke-linejoin':'round'});
 mk2(base,{'font-size':fs,fill:'url(#pf)'});
 mk2(base,{'font-size':fs,fill:'url(#hl)'});
 const bb=g.getBBox();
 /* gelbe Strahl-Striche oben links und rechts, wie bei Duell */
 let sp='';const L=bb.x+70,R=bb.x+bb.width-70,cy=bb.y+20;
 const ray=(x1,y1,x2,y2,w)=>{const ang=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(ang)*w,ny=Math.cos(ang)*w;
   return '<path d="M'+(x1+nx*.25)+' '+(y1+ny*.25)+' L'+(x2+nx)+' '+(y2+ny)+' L'+(x2-nx)+' '+(y2-ny)+' L'+(x1-nx*.25)+' '+(y1-ny*.25)+' Z" fill="#ffd21f" stroke="'+OUT+'" stroke-width="8" stroke-linejoin="round"/>'};
 [[-8,-22,-24,-118,16],[-34,-6,-108,-70,15],[-48,26,-138,8,13]].forEach(([dx1,dy1,dx2,dy2,w])=>{sp+=ray(L+dx1,cy+dy1,L+dx2,cy+dy2,w);sp+=ray(R-dx1,cy+dy1,R-dx2,cy+dy2,w)});
 g.insertAdjacentHTML('afterbegin',sp);
 window.BB=[bb.x,bb.y,bb.width,bb.height,fs];window.done=1};
im.src=${JSON.stringify(img)};
</script></body></html>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1500, height: 2000 } });
  await p.setContent(html); await p.waitForFunction(() => window.done, null, { timeout: 30000 });
  console.log(TXT, 'Box', await p.evaluate(() => window.BB.map(Math.round)));
  await p.screenshot({ path: out, clip: { x: 75, y: 80, width: 1350, height: 1809 } }); await b.close();
})();

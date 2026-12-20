/* Zufall-Cover v200: Timons Bild, gelbe Schrift ersetzt durch eigene pinke Schrift (DE ZUFALL / EN RANDOM), höher gesetzt.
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
 s.innerHTML='<defs><linearGradient id="pf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd6ee"/><stop offset=".28" stop-color="#ff7cc6"/><stop offset=".62" stop-color="#ff2f9e"/><stop offset="1" stop-color="#d40f7c"/></linearGradient>'+
 '<linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
 '<filter id="gl" x="-.3" y="-.5" width="1.6" height="2"><feGaussianBlur stdDeviation="22"/></filter><filter id="sg" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g id="t"></g>';
 const g=s.querySelector('#t');
 const mk=(attrs)=>{const e=document.createElementNS(NS,'text');e.textContent=T;e.setAttribute('x',750);e.setAttribute('text-anchor','middle');e.setAttribute('font-family','Lilita One');for(const k in attrs)e.setAttribute(k,attrs[k]);g.appendChild(e);return e};
 /* Größe: Breite max 1080, Höhe so, dass Unterkante bei ~1725 liegt */
 let fs=300;const probe=mk({'font-size':fs,y:0});let w=probe.getBBox().width;fs=Math.min(300,fs*1080/w);probe.remove();
 const base=1700;  /* Grundlinie, Unterkante inkl. Kante ca. base+28 */
 mk({'font-size':fs,y:base,fill:'#ff3aa8',filter:'url(#gl)',opacity:.75});
 for(let d=26;d>0;d-=2)mk({'font-size':fs,y:base+d,fill:d>20?'#3a0420':'#7a0c48',stroke:d>20?'#3a0420':'#7a0c48','stroke-width':22,'stroke-linejoin':'round'});
 mk({'font-size':fs,y:base,fill:'#fff',stroke:'#fff','stroke-width':22,'stroke-linejoin':'round'});
 mk({'font-size':fs,y:base,fill:'url(#pf)',stroke:'#b00a66','stroke-width':3});
 mk({'font-size':fs,y:base,fill:'url(#hl)'});
 const bb=g.getBBox();
 /* kleine Glanz-Striche links und rechts */
 let sp='';const L=bb.x-18,R=bb.x+bb.width+18,cy=base-fs*.36;
 [[-40,-58,-92],[0,-8,-100],[40,42,-92]].forEach(([dy,dy2,dx])=>{sp+='<path d="M'+L+' '+(cy+dy)+' L'+(L+dx)+' '+(cy+dy2)+'" stroke="#ffd1ec" stroke-width="12" stroke-linecap="round" filter="url(#sg)"/>';
   sp+='<path d="M'+R+' '+(cy+dy)+' L'+(R-dx)+' '+(cy+dy2)+'" stroke="#ffd1ec" stroke-width="12" stroke-linecap="round" filter="url(#sg)"/>'});
 g.insertAdjacentHTML('beforeend',sp);
 window.BB=[bb.x,bb.y,bb.width,bb.height,fs];window.done=1};
im.src=${JSON.stringify(img)};
</script></body></html>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1500, height: 2000 } });
  await p.setContent(html); await p.waitForFunction(() => window.done, null, { timeout: 30000 });
  console.log(TXT, 'Box', await p.evaluate(() => window.BB.map(Math.round)));
  await p.screenshot({ path: out, clip: { x: 75, y: 80, width: 1350, height: 1809 } }); await b.close();
})();

/* Zufall-Cover v202: Timons fertiges Bild (1200x1600) einbauen. Neon-Rahmen weg (App zeichnet ihn),
   Schriftzug samt gelben Strichen etwas kleiner und höher setzen, damit er auf der Kachel ganz zu sehen ist.
   node zcover3.js <quelle.jpg> <ziel.png> [TEXT]   (TEXT z. B. RANDOM: eigener Schriftzug im selben Look statt des Original-Schriftzugs)  (cwd = Repo, für playwright-core) */
const { chromium } = require(process.cwd() + '/node_modules/playwright-core');
const fs = require('fs');
const [src, out, TXT] = process.argv.slice(2);
const font = fs.readFileSync('index.html', 'utf8').match(/@font-face\{font-family:"Lilita One"[^}]*\}/)[0];
const img = 'data:image/jpeg;base64,' + fs.readFileSync(src).toString('base64');
const html = `<!doctype html><html><head><style>${font}</style></head><body style="margin:0"><canvas id="c" width="1200" height="1600"></canvas><script>
const TXT=${JSON.stringify(TXT||'')};const im=new Image();im.onload=async()=>{await document.fonts.load('100px "Lilita One"');
 const c=document.getElementById('c'),x=c.getContext('2d');x.drawImage(im,0,0);
 const W=1200,H=1600,o=x.getImageData(0,0,W,H),d=o.data;
 /* 1) Maske Schrift + Striche im Bereich x 60..1100, y 1222..1512 */
 const X0=60,X1=1100,Y0=1222,Y1=1512,mw=X1-X0,mh=Y1-Y0,m=new Float32Array(mw*mh);
 for(let y=Y0;y<Y1;y++)for(let X=X0;X<X1;X++){const i=(y*W+X)*4,r=d[i]/255,g=d[i+1]/255,b=d[i+2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),v=mx,s=mx?(mx-mn)/mx:0;
  let h=0;if(mx>mn){if(mx==r)h=60*(((g-b)/(mx-mn))%6);else if(mx==g)h=60*((b-r)/(mx-mn)+2);else h=60*((r-g)/(mx-mn)+4)}if(h<0)h+=360;
  const pink=(h>=285||h<=6)&&s>.25&&v>.18, cream=s<.32&&v>.62, gold=h>=38&&h<=70&&v>.62&&s>.35;
  m[(y-Y0)*mw+X-X0]=pink||cream||gold?1:0}
 /* Lücken schließen (3x3 Max), dann weich (3x3 Mittel) */
 const m2=new Float32Array(mw*mh);for(let y=1;y<mh-1;y++)for(let X=1;X<mw-1;X++){let mx=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)mx=Math.max(mx,m[(y+a)*mw+X+b]);m2[y*mw+X]=mx}
 const m3=new Float32Array(mw*mh);for(let y=1;y<mh-1;y++)for(let X=1;X<mw-1;X++){let s=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)s+=m2[(y+a)*mw+X+b];m3[y*mw+X]=s/9}
 const L=document.createElement('canvas');L.width=mw;L.height=mh;const lx=L.getContext('2d'),ld=lx.createImageData(mw,mh);
 for(let k=0;k<mw*mh;k++){const y=Math.floor(k/mw),X=k%mw,i=((y+Y0)*W+X+X0)*4;ld.data[k*4]=d[i];ld.data[k*4+1]=d[i+1];ld.data[k*4+2]=d[i+2];ld.data[k*4+3]=Math.round(m3[k]*255)}
 lx.putImageData(ld,0,0);
 /* 2) Holzwand unter der Tischkante neu: Streifen unter der Schrift senkrecht strecken */
 const rim=X=>1172+40*(1-Math.pow((X-600)/600,2))+10;
 x.save();x.beginPath();x.moveTo(0,rim(0));for(let X=0;X<=W;X+=10)x.lineTo(X,rim(X));x.lineTo(W,H);x.lineTo(0,H);x.closePath();x.clip();
 x.drawImage(im,0,1512,W,22,0,1150,W,450);
 for(let X=0;X<W;X+=4){const y=rim(X)-10,g=x.createLinearGradient(0,y,0,y+70);g.addColorStop(0,'rgba(25,8,2,.7)');g.addColorStop(1,'rgba(25,8,2,0)');x.fillStyle=g;x.fillRect(X,y,4,70)}
 x.restore();
 /* 3) Schriftzug kleiner (S) und höher: Unterkante auf YB */
 const S=.92,YB=1426,cx=(X0+X1)/2,dw=mw*S,dh=mh*S,dx=cx-dw/2,dy=YB-dh;
 if(TXT){ /* eigener Schriftzug wie Timons Cover: pink, dicker cremefarbener Rand, dunkle 3D-Kante, gelbe Striche */
  const T=document.createElement('canvas');T.width=1200;T.height=500;const t=T.getContext('2d');t.textAlign='center';t.textBaseline='alphabetic';t.lineJoin='round';
  let fs=260;t.font=fs+'px "Lilita One"';fs=Math.min(260,fs*880/t.measureText(TXT).width);t.font=fs+'px "Lilita One"';
  const bx=600,by=330,D=30;
  for(let k=D;k>=0;k-=2){t.strokeStyle='#4a0f2c';t.lineWidth=44;t.strokeText(TXT,bx+k*.15,by+k);t.fillStyle='#4a0f2c';t.fillText(TXT,bx+k*.15,by+k)}
  for(let k=D-4;k>=2;k-=2){t.strokeStyle=k>D/2?'#561032':'#6e1440';t.lineWidth=30;t.strokeText(TXT,bx+k*.15,by+k)}
  t.strokeStyle='#5a1534';t.lineWidth=34;t.strokeText(TXT,bx,by);
  t.strokeStyle='#fff0c8';t.lineWidth=24;t.strokeText(TXT,bx,by);
  const gr=t.createLinearGradient(0,by-fs*.72,0,by);gr.addColorStop(0,'#ff6ab6');gr.addColorStop(.5,'#ff2f94');gr.addColorStop(1,'#d81775');t.fillStyle=gr;t.fillText(TXT,bx,by);
  const hl=t.createLinearGradient(0,by-fs*.72,0,by-fs*.3);hl.addColorStop(0,'rgba(255,255,255,.28)');hl.addColorStop(1,'rgba(255,255,255,0)');t.fillStyle=hl;t.fillText(TXT,bx,by);
  const w=t.measureText(TXT).width,Lx=bx-w/2-34,Rx=bx+w/2+34,top=by-fs*.72;
  const ray=(x1,y1,x2,y2,wd)=>{const an=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(an)*wd,ny=Math.cos(an)*wd;const g=t.createLinearGradient(x1,y1,x2,y2);g.addColorStop(0,'#fff3a0');g.addColorStop(1,'#e0a010');t.fillStyle=g;t.beginPath();t.moveTo(x1,y1);t.lineTo(x2+nx,y2+ny);t.lineTo(x2-nx,y2-ny);t.closePath();t.fill()};
  [[0,40,-70,-10,9],[0,70,-78,76,8],[0,95,-58,135,7]].forEach(([a1,b1,a2,b2,wd])=>ray(Lx+a1,top+b1,Lx+a2,top+b2,wd));
  [[0,10,52,-58,9],[14,34,90,-12,8],[10,60,84,52,7]].forEach(([a1,b1,a2,b2,wd])=>ray(Rx-a1,top+b1,Rx+a2-a1,top+b2,wd));
  /* auf Größe/Lage des Original-Schriftzugs bringen (Unterkante YB) */
  const S2=.92,dw=1200*S2,dh=500*S2;L.width=1200;L.height=500;L.getContext('2d').drawImage(T,0,0);
  x.save();x.filter='blur(10px) brightness(0)';x.globalAlpha=.55;x.drawImage(T,600-dw/2+4,YB-(by+D+20)*S2+12,dw,dh);x.restore();
  x.drawImage(T,600-dw/2,YB-(by+D+20)*S2,dw,dh);window.done=1;return}
 x.save();x.filter='blur(10px) brightness(0)';x.globalAlpha=.55;x.drawImage(L,dx+4,dy+12,dw,dh);x.restore();
 x.drawImage(L,dx,dy,dw,dh);
 window.done=1};im.src=${JSON.stringify(img)};</script></body></html>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 1600 } });
  await p.setContent(html); await p.waitForFunction(() => window.done, null, { timeout: 30000 });
  await p.screenshot({ path: out, clip: { x: 50, y: 55, width: 1100, height: 1474 } }); await b.close();
})();

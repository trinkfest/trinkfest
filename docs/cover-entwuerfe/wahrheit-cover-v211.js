/* Wahrheit-oder-Pflicht-Cover v211: Timons Bild (1200x1600). „PFLICHT“ reicht fast bis an den unteren Rand und würde auf der
   Kachel (Zoom 1.045) angeschnitten. Darum: Schriftzug (weiß + dunkle Kante/Schatten) ausschneiden, Stelle mit Holz füllen
   (spaltenweise zwischen oben und unten, die Bretter laufen senkrecht), dann
   - ohne TEXT: Original-Schriftzug auf S verkleinert und höher wieder einsetzen,
   - mit TEXT (z. B. "TRUTH OR|DARE"): eigener Schriftzug im selben Look (weiß, dunkle Kante, dunkle 3D-Kante).
   node docs/cover-entwuerfe/wahrheit-cover-v211.js <quelle.jpg> <ziel.png> [TEXT]   (cwd = Repo, für playwright-core) */
const { chromium } = require(process.cwd() + '/node_modules/playwright-core');
const fs = require('fs');
const [src, out, TXT] = process.argv.slice(2);
const font = fs.readFileSync('index.html', 'utf8').match(/@font-face\{font-family:"Lilita One"[^}]*\}/)[0];
const img = 'data:image/jpeg;base64,' + fs.readFileSync(src).toString('base64');
const html = `<!doctype html><html><head><style>${font}</style></head><body style="margin:0"><canvas id="c" width="1200" height="1600"></canvas><script>
const TXT=${JSON.stringify(TXT || '')};const im=new Image();im.onload=async()=>{await document.fonts.load('100px "Lilita One"');
 const c=document.getElementById('c'),x=c.getContext('2d');x.drawImage(im,0,0);
 const W=1200,H=1600,o=x.getImageData(0,0,W,H),d=o.data;
 /* 1) Maske: Weiß/Hellgrau (Buchstaben) und fast farbloses Dunkel (Kante, 3D-Schatten); Holz ist braun und gesättigt */
 const X0=150,X1=1048,Y0=1172,Y1=1545,mw=X1-X0,mh=Y1-Y0,m=new Uint8Array(mw*mh);
 for(let y=Y0;y<Y1;y++)for(let X=X0;X<X1;X++){const i=(y*W+X)*4,r=d[i]/255,g=d[i+1]/255,b=d[i+2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),v=mx,s=mx?(mx-mn)/mx:0;
  m[(y-Y0)*mw+X-X0]=(s<.3&&v>.5)||(s<.42&&v<.3)?1:0}
 const dil=(a,R)=>{const t=new Uint8Array(mw*mh),r=new Uint8Array(mw*mh);
  for(let y=0;y<mh;y++)for(let X=0;X<mw;X++){let k=0;for(let q=-R;q<=R&&!k;q++){const xx=X+q;if(xx>=0&&xx<mw&&a[y*mw+xx])k=1}t[y*mw+X]=k}
  for(let y=0;y<mh;y++)for(let X=0;X<mw;X++){let k=0;for(let q=-R;q<=R&&!k;q++){const yy=y+q;if(yy>=0&&yy<mh&&t[yy*mw+X])k=1}r[y*mw+X]=k}return r};
 const m1=dil(m,1),mB=dil(m,8);
 const L=document.createElement('canvas');L.width=mw;L.height=mh;const lx=L.getContext('2d'),ld=lx.createImageData(mw,mh);
 for(let k=0;k<mw*mh;k++){const y=(k/mw)|0,X=k%mw,i=((y+Y0)*W+X+X0)*4;let s=0,n=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const yy=y+a,xx=X+b;if(yy>=0&&yy<mh&&xx>=0&&xx<mw){s+=m1[yy*mw+xx];n++}}
  ld.data[k*4]=d[i];ld.data[k*4+1]=d[i+1];ld.data[k*4+2]=d[i+2];ld.data[k*4+3]=Math.round(s/n*255)}
 lx.putImageData(ld,0,0);
 /* 2) Holz füllen */
 for(let X=0;X<mw;X++){let y=0;while(y<mh){if(!mB[y*mw+X]){y++;continue}let e=y;while(e<mh&&mB[e*mw+X])e++;
  const gx=X+X0,ya=Math.max(0,y+Y0-2),yb=Math.min(H-1,e+Y0+2),ia=(ya*W+gx)*4,ib=(yb*W+gx)*4;
  for(let yy=y;yy<e;yy++){const t=(yy-y+1)/(e-y+1),i=((yy+Y0)*W+gx)*4;for(let ch=0;ch<3;ch++)d[i+ch]=d[ia+ch]*(1-t)+d[ib+ch]*t}y=e}}
 const cp=new Uint8ClampedArray(d);
 for(let y=Y0;y<Y1;y++)for(let X=X0+2;X<X1-2;X++){if(!mB[(y-Y0)*mw+X-X0])continue;const i=(y*W+X)*4;
  for(let ch=0;ch<3;ch++){let s=0;for(let q=-2;q<=2;q++)s+=cp[i+q*4+ch];d[i+ch]=s/5+(Math.random()-.5)*6}}
 x.putImageData(o,0,0);
 if(!TXT){ /* 3a) Original-Schriftzug kleiner und höher */
  const S=.93,YB=1478,cx=600,dw=mw*S,dh=mh*S,dx=cx-dw/2,dy=YB-dh;
  x.save();x.filter='blur(10px) brightness(0)';x.globalAlpha=.45;x.drawImage(L,dx+4,dy+12,dw,dh);x.restore();
  x.drawImage(L,dx,dy,dw,dh);window.done=1;return}
 /* 3b) eigener Schriftzug: zwei Zeilen, weiß mit Verlauf, dunkle Kante, dunkle 3D-Kante */
 const [l1,l2]=TXT.split('|');
 const line=(t,fs,cx,by,maxW)=>{x.font=fs+'px "Lilita One"';const w=x.measureText(t).width;if(w>maxW){fs=fs*maxW/w;x.font=fs+'px "Lilita One"'}
  x.textAlign='center';x.textBaseline='alphabetic';x.lineJoin='round';
  x.save();x.filter='blur(12px)';x.fillStyle='rgba(0,0,0,.55)';x.fillText(t,cx+4,by+18);x.restore();
  for(let k=16;k>=0;k-=2){x.strokeStyle='#1d1a1c';x.lineWidth=fs*.17;x.strokeText(t,cx,by+k);x.fillStyle='#1d1a1c';x.fillText(t,cx,by+k)}
  x.strokeStyle='#262224';x.lineWidth=fs*.17;x.strokeText(t,cx,by);
  const g=x.createLinearGradient(0,by-fs*.72,0,by);g.addColorStop(0,'#ffffff');g.addColorStop(.55,'#f4f4f6');g.addColorStop(1,'#c9c9d0');x.fillStyle=g;x.fillText(t,cx,by);
  const hl=x.createLinearGradient(0,by-fs*.72,0,by-fs*.35);hl.addColorStop(0,'rgba(255,255,255,.9)');hl.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=hl;x.fillText(t,cx,by)};
 line(l1,126,600,1266,780);line(l2,226,600,1468,820);
 window.done=1};im.src=${JSON.stringify(img)};</script></body></html>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 1600 } });
  await p.setContent(html); await p.waitForFunction(() => window.done, null, { timeout: 60000 });
  await p.screenshot({ path: out }); await b.close();
})();

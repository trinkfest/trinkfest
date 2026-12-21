/* Wer-würde-eher-Cover v209: Timons Bild (1200x1600). Der Schriftzug reicht fast über die ganze Breite und würde auf der
   Kachel (Zoom 1.045) links/rechts/unten angeschnitten. Darum: Schriftzug + gelbe Striche ausschneiden, Stelle mit Holz
   füllen (spaltenweise zwischen oben und unten), Schriftzug auf S verkleinert und etwas höher wieder einsetzen.
   node docs/cover-entwuerfe/wer-cover-v209.js <quelle.jpg> <ziel.png>   (cwd = Repo, für playwright-core) */
const { chromium } = require(process.cwd() + '/node_modules/playwright-core');
const fs = require('fs');
const [src, out] = process.argv.slice(2);
const img = 'data:image/jpeg;base64,' + fs.readFileSync(src).toString('base64');
const html = `<!doctype html><html><body style="margin:0"><canvas id="c" width="1200" height="1600"></canvas><script>
const im=new Image();im.onload=()=>{
 const c=document.getElementById('c'),x=c.getContext('2d');x.drawImage(im,0,0);
 const W=1200,H=1600,o=x.getImageData(0,0,W,H),d=o.data;
 /* 1) Maske: Lila, Weiß/Creme, dunkles Lila (3D-Kante), Gold-Striche im Titelbereich */
 const X0=45,X1=1155,Y0=1068,Y1=1505,mw=X1-X0,mh=Y1-Y0,m=new Uint8Array(mw*mh);
 for(let y=Y0;y<Y1;y++)for(let X=X0;X<X1;X++){const i=(y*W+X)*4,r=d[i]/255,g=d[i+1]/255,b=d[i+2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),v=mx,s=mx?(mx-mn)/mx:0;
  let h=0;if(mx>mn){if(mx==r)h=60*(((g-b)/(mx-mn))%6);else if(mx==g)h=60*((b-r)/(mx-mn)+2);else h=60*((r-g)/(mx-mn)+4)}if(h<0)h+=360;
  const lila=h>=235&&h<=330&&s>.18&&v>.12, hell=s<.3&&v>.66, gold=h>=36&&h<=66&&s>.4&&v>.62;
  m[(y-Y0)*mw+X-X0]=lila||hell||gold?1:0}
 const dil=(a,R)=>{const t=new Uint8Array(mw*mh),r=new Uint8Array(mw*mh);
  for(let y=0;y<mh;y++)for(let X=0;X<mw;X++){let k=0;for(let q=-R;q<=R&&!k;q++){const xx=X+q;if(xx>=0&&xx<mw&&a[y*mw+xx])k=1}t[y*mw+X]=k}
  for(let y=0;y<mh;y++)for(let X=0;X<mw;X++){let k=0;for(let q=-R;q<=R&&!k;q++){const yy=y+q;if(yy>=0&&yy<mh&&t[yy*mw+X])k=1}r[y*mw+X]=k}return r};
 const m1=dil(m,1),mB=dil(m,9); /* m1: Ebene zum Ausschneiden, mB: Fläche zum Füllen (inkl. Schatten-Saum) */
 /* weiche Kante für die Ebene */
 const L=document.createElement('canvas');L.width=mw;L.height=mh;const lx=L.getContext('2d'),ld=lx.createImageData(mw,mh);
 for(let k=0;k<mw*mh;k++){const y=(k/mw)|0,X=k%mw,i=((y+Y0)*W+X+X0)*4;let s=0,n=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const yy=y+a,xx=X+b;if(yy>=0&&yy<mh&&xx>=0&&xx<mw){s+=m1[yy*mw+xx];n++}}
  ld.data[k*4]=d[i];ld.data[k*4+1]=d[i+1];ld.data[k*4+2]=d[i+2];ld.data[k*4+3]=Math.round(s/n*255)}
 lx.putImageData(ld,0,0);
 /* 2) Füllen: je Spalte zwischen dem Pixel über und unter der Lücke mischen (Holzbretter laufen senkrecht) */
 for(let X=0;X<mw;X++){let y=0;while(y<mh){if(!mB[y*mw+X]){y++;continue}let e=y;while(e<mh&&mB[e*mw+X])e++;
  const gx=X+X0,ya=Math.max(0,y+Y0-2),yb=Math.min(H-1,e+Y0+2),ia=(ya*W+gx)*4,ib=(yb*W+gx)*4;
  for(let yy=y;yy<e;yy++){const t=(yy-y+1)/(e-y+1),i=((yy+Y0)*W+gx)*4;for(let ch=0;ch<3;ch++)d[i+ch]=d[ia+ch]*(1-t)+d[ib+ch]*t}y=e}}
 /* leichtes Rauschen + waagrechte Glättung, damit die Füllung nicht streifig wirkt */
 const cp=new Uint8ClampedArray(d);
 for(let y=Y0;y<Y1;y++)for(let X=X0+2;X<X1-2;X++){if(!mB[(y-Y0)*mw+X-X0])continue;const i=(y*W+X)*4;
  for(let ch=0;ch<3;ch++){let s=0;for(let q=-2;q<=2;q++)s+=cp[i+q*4+ch];d[i+ch]=s/5+(Math.random()-.5)*6}}
 x.putImageData(o,0,0);
 /* 3) Schriftzug verkleinert (S), waagrecht mittig, Unterkante auf YB, mit weichem Schatten */
 const S=.9,YB=1462,cx=600,dw=mw*S,dh=mh*S,dx=cx-dw/2,dy=YB-dh;
 x.save();x.filter='blur(10px) brightness(0)';x.globalAlpha=.5;x.drawImage(L,dx+4,dy+12,dw,dh);x.restore();
 x.drawImage(L,dx,dy,dw,dh);
 window.done=1};im.src=${JSON.stringify(img)};</script></body></html>`;
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 1600 } });
  await p.setContent(html); await p.waitForFunction(() => window.done, null, { timeout: 60000 });
  await p.screenshot({ path: out }); await b.close();
})();

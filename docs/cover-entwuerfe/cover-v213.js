/* Cover v213 (21.12.2026): Timons neue Bilder für Pass the Phone (19), Wahrheit oder Pflicht (20), Zufall (18).
   Quelle: *-v213-original.jpg (1200x1600, aus Timons 1086x1448-WebP hochskaliert).
   Ablauf je Bild (im Browser-Canvas, weil ffmpeg hier kein WebP schreibt):
   1) optional Schriftzug wegmalen (Holz von oberhalb senkrecht strecken) und eigenen englischen Schriftzug setzen,
   2) optional alles über dem Boden etwas höher schieben (LIFT), damit der Titel trotz Kachel-Zoom ganz sichtbar bleibt,
   3) Neon-Rahmen weg (crop 1140x1528 ab 30/36), auf 720x965, WebP 0.86.
   node docs/cover-entwuerfe/cover-v213.js   (cwd = Repo) */
const { chromium } = require(process.cwd() + '/node_modules/playwright-core');
const fs = require('fs'), path = require('path');
const D = path.join(process.cwd(), 'docs', 'cover-entwuerfe');
const font = fs.readFileSync('index.html', 'utf8').match(/@font-face\{font-family:"Lilita One"[^}]*\}/)[0];
/* key, Ausgabe, Optionen.  erase: [y0,y1] Bereich des Schriftzugs (wird durch Holz darüber ersetzt).
   text: Zeilen, style: Farben. lift: Pixel, um die der Bereich ab yL nach oben rückt (unten wird gestreckt). */
const JOBS = [
  ['pass-the-phone', 'pass-the-phone-v213.webp', { lift: 0 }],
  ['wahrheit', 'wahrheit-v213.webp', { lift: 0 }],
  ['wahrheit', 'wahrheit-v213-en.webp', { lift: 0, erase: [1068], planks: 1, text: ['TRUTH OR', 'DARE'], style: 'wo' }],
  ['zufall', 'zufall-v213.webp', { erase: [1098], feather: 40, shrink: { box: [70, 1130, 1100, 1548], S: .88, YB: 1500 } }],
  ['zufall', 'zufall-v213-en.webp', { lift: 0, erase: [1098], feather: 40, text: ['RANDOM'], style: 'zf' }],
];
const only = process.argv[2];
const page = (img, o) => `<!doctype html><html><head><style>${font}</style></head><body style="margin:0"><canvas id="c" width="1200" height="1600"></canvas><script>
const O=${JSON.stringify(o)};const im=new Image();im.onload=async()=>{await document.fonts.load('100px "Lilita One"');
 const c=document.getElementById('c'),x=c.getContext('2d');x.drawImage(im,0,0);const W=1200,H=1600;
 let LY=null;if(O.shrink){const [X0,X1,Y0,Y1]=O.shrink.box,mw=X1-X0,mh=Y1-Y0,d=x.getImageData(0,0,W,H).data,m=new Float32Array(mw*mh);
  /* Schriftzug-Maske wie zufall-cover-v202.js: Pink (auch dunkle 3D-Kante), Creme-Rand, gelbe Striche */
  for(let y=Y0;y<Y1;y++)for(let X=X0;X<X1;X++){const i=(y*W+X)*4,r=d[i]/255,g=d[i+1]/255,b=d[i+2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),v=mx,sa=mx?(mx-mn)/mx:0;
   let h=0;if(mx>mn){if(mx==r)h=60*(((g-b)/(mx-mn))%6);else if(mx==g)h=60*((b-r)/(mx-mn)+2);else h=60*((r-g)/(mx-mn)+4)}if(h<0)h+=360;
   m[(y-Y0)*mw+X-X0]=((h>=285||h<=6)&&sa>.25&&v>.18)||(sa<.32&&v>.62)||(h>=38&&h<=70&&v>.62&&sa>.35)?1:0}
  const m2=new Float32Array(mw*mh);for(let y=1;y<mh-1;y++)for(let X=1;X<mw-1;X++){let q=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)q=Math.max(q,m[(y+a)*mw+X+b]);m2[y*mw+X]=q}
  const m3=new Float32Array(mw*mh);for(let y=1;y<mh-1;y++)for(let X=1;X<mw-1;X++){let q=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)q+=m2[(y+a)*mw+X+b];m3[y*mw+X]=q/9}
  LY=document.createElement('canvas');LY.width=mw;LY.height=mh;const lx=LY.getContext('2d'),ld=lx.createImageData(mw,mh);
  for(let k=0;k<mw*mh;k++){const y=(k/mw)|0,X=k%mw,i=((y+Y0)*W+X+X0)*4;ld.data[k*4]=d[i];ld.data[k*4+1]=d[i+1];ld.data[k*4+2]=d[i+2];ld.data[k*4+3]=Math.round(m3[k]*255)}
  lx.putImageData(ld,0,0)}
 if(O.erase){const a=O.erase[0],F=O.feather||24,o=x.getImageData(0,0,W,H),d=o.data;
  /* Holzfarbe je Zeile aus den dunklen, braunen Pixeln (Schrift ist hell, Striche gelb) */
  const hsv=i=>{const r=d[i]/255,g=d[i+1]/255,b=d[i+2]/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0;if(mx>mn){if(mx==r)h=60*(((g-b)/(mx-mn))%6);else if(mx==g)h=60*((b-r)/(mx-mn)+2);else h=60*((r-g)/(mx-mn)+4)}if(h<0)h+=360;return [h,mx?(mx-mn)/mx:0,mx]};
  const row=[];let last=[90,40,15];
  for(let y=a;y<H;y++){let R=0,G=0,B=0,n=0;for(let X=0;X<W;X+=2){const i=(y*W+X)*4,[h,sa,v]=hsv(i);if(h>=8&&h<=40&&sa>.45&&v>.12&&v<.62){R+=d[i];G+=d[i+1];B+=d[i+2];n++}}
   if(n>40)last=[R/n,G/n,B/n];row.push(last)}
  /* glätten */
  const sm=row.map((_,k)=>{let s=[0,0,0],n=0;for(let q=-25;q<=25;q++){const r=row[k+q];if(r){s[0]+=r[0];s[1]+=r[1];s[2]+=r[2];n++}}return s.map(v=>v/n)});
  /* Maserung: senkrechte Bretter (Wahrheit) bzw. waagerechte Linien, leichtes Rauschen, Abdunkeln zu den Seiten */
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const col=new Float32Array(W);for(let X=0;X<W;X++)col[X]=.92+rnd()*.06;
  const plank=X=>O.planks?(((X+37)%150)<4?.62:1):1;
  for(let y=a;y<H;y++){const k=y-a,al=Math.min(1,k/F),c0=sm[k];for(let X=0;X<W;X++){const i=(y*W+X)*4,e=Math.abs(X-600)/600,f=(1-.32*e*e)*col[X]*plank(X)*(.97+rnd()*.06);
   for(let q=0;q<3;q++)d[i+q]=d[i+q]*(1-al)+Math.min(255,c0[q]*f*1.05)*al}}
  x.putImageData(o,0,0);
  const v=x.createLinearGradient(0,a,0,H);v.addColorStop(0,'rgba(25,8,2,0)');v.addColorStop(1,'rgba(25,8,2,.35)');x.fillStyle=v;x.fillRect(0,a+F,W,H-a-F);}
 if(LY){const [X0,X1,Y0,Y1]=O.shrink.box,S=O.shrink.S,dw=(X1-X0)*S,dh=(Y1-Y0)*S,dx=(X0+X1)/2-dw/2,dy=O.shrink.YB-dh;
  x.save();x.filter='blur(10px) brightness(0)';x.globalAlpha=.5;x.drawImage(LY,dx+4,dy+12,dw,dh);x.restore();x.drawImage(LY,dx,dy,dw,dh)}
 if(O.text){const L=O.text,st=O.style,T=document.createElement('canvas');T.width=W;T.height=600;const t=T.getContext('2d');
  t.textAlign='center';t.textBaseline='alphabetic';t.lineJoin='round';
  const big=L.length>1?[172,250]:[290],lines=L.map((s,i)=>{let f=big[i];t.font=f+'px "Lilita One"';f=Math.min(f,f*940/t.measureText(s).width);return [s,f]});
  let y=L.length>1?205:345;const fills=st=='zf'?[['#ff6ab6','#ff2f94','#d81775']]:[['#ffffff','#f4f4f4','#d8d8e0'],['#fff27a','#ffd21f','#ff9d00']];
  const edge=st=='zf'?['#4a0f2c','#6e1440','#fff0c8','#5a1534']:['#6b0a0a','#a3150f','#ffffff','#5a0808'];
  lines.forEach(([s,f],i)=>{t.font=f+'px "Lilita One"';const D=Math.round(f*.11);
   for(let k=D;k>=0;k-=2){t.strokeStyle=edge[0];t.lineWidth=f*.17;t.strokeText(s,600+k*.1,y+k);t.fillStyle=edge[0];t.fillText(s,600+k*.1,y+k)}
   for(let k=D-3;k>=2;k-=2){t.strokeStyle=edge[1];t.lineWidth=f*.12;t.strokeText(s,600+k*.1,y+k)}
   t.strokeStyle=edge[3];t.lineWidth=f*.13;t.strokeText(s,600,y);
   if(st=='zf'){t.strokeStyle=edge[2];t.lineWidth=f*.09;t.strokeText(s,600,y)}
   const fc=fills[Math.min(i,fills.length-1)],gr=t.createLinearGradient(0,y-f*.72,0,y);gr.addColorStop(0,fc[0]);gr.addColorStop(.5,fc[1]);gr.addColorStop(1,fc[2]);t.fillStyle=gr;t.fillText(s,600,y);
   const hl=t.createLinearGradient(0,y-f*.72,0,y-f*.3);hl.addColorStop(0,'rgba(255,255,255,.3)');hl.addColorStop(1,'rgba(255,255,255,0)');t.fillStyle=hl;t.fillText(s,600,y);
   y+=f*.95+D});
  /* gelbe Striche links/rechts der letzten Zeile */
  const [s,f]=lines[lines.length-1];t.font=f+'px "Lilita One"';const w=t.measureText(s).width,yl=y-f*.95-Math.round(f*.11),top=yl-f*.72,Lx=600-w/2-40,Rx=600+w/2+40;
  const ray=(x1,y1,x2,y2,wd)=>{const an=Math.atan2(y2-y1,x2-x1),nx=-Math.sin(an)*wd,ny=Math.cos(an)*wd;t.fillStyle='#ffd21f';t.beginPath();t.moveTo(x1,y1);t.lineTo(x2+nx,y2+ny);t.lineTo(x2-nx,y2-ny);t.closePath();t.fill()};
  if(Lx>70){[[top+20,-60,-35],[top+f*.4,-72,0],[top+f*.65,-55,40]].forEach(([yy,dx,dy])=>ray(Lx,yy,Lx+dx,yy+dy,8));
   [[top+20,60,-35],[top+f*.4,72,0],[top+f*.65,55,40]].forEach(([yy,dx,dy])=>ray(Rx,yy,Rx+dx,yy+dy,8))}
  const top0=O.erase[0]+O.ty||O.erase[0];
  x.save();x.filter='blur(10px) brightness(0)';x.globalAlpha=.5;x.drawImage(T,4,top0+12);x.restore();x.drawImage(T,0,top0)}
 if(O.lift){const yL=O.yL||900,src=document.createElement('canvas');src.width=W;src.height=H;src.getContext('2d').drawImage(c,0,0);
  x.drawImage(src,0,yL,W,H-yL-60,0,yL-O.lift,W,H-yL-60);x.drawImage(src,0,H-60-O.lift*0,W,60,0,H-60-O.lift,W,60+O.lift)}
 const o=document.createElement('canvas');o.width=720;o.height=965;const ox=o.getContext('2d');ox.imageSmoothingQuality='high';ox.drawImage(c,30,36,1140,1528,0,0,720,965);
 window.out=o.toDataURL('image/webp',.86)};im.src='data:image/jpeg;base64,${img}';</script></body></html>`;
(async () => {
  const b = await chromium.launch();
  for (const [k, out, o] of JOBS) {
    if (only && !out.includes(only)) continue;
    const p = await b.newPage({ viewport: { width: 1200, height: 1600 } });
    await p.setContent(page(fs.readFileSync(path.join(D, k + '-v213-original.jpg')).toString('base64'), o));
    await p.waitForFunction(() => window.out, null, { timeout: 30000 });
    const d = await p.evaluate(() => window.out);
    fs.writeFileSync(path.join(D, out), Buffer.from(d.split(',')[1], 'base64')); console.log('ok ' + out); await p.close();
  }
  await b.close();
})();

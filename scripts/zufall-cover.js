/* Zeichnet das Cover von „Zufall“ (Block 48, 720x965) und speichert PNG + WebP.
   node scripts/zufall-cover.js ZUFALL /pfad/zufall   (bzw. RANDOM für Englisch)
   Das WebP steckt als Base64 in index.html (Block v197js, CV_DE / CV_EN). */
const {chromium}=require('playwright-core');const fs=require('fs'),path=require('path');
const title=process.argv[2]||'ZUFALL',out=process.argv[3]||'zufall';
const font=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8').match(/@font-face\{font-family:"Lilita One"[^}]*\}/)[0];
const W=720,H=965,cx=360,cy=372,R=228;
const PAL=['#ff3b4e','#3a5cff','#ffd21f','#a24dff','#35d46a','#ff8a1f','#44b8ff','#ff5cbc'];
const pt=(r,d)=>{const a=(d-90)*Math.PI/180;return [cx+r*Math.cos(a),cy+r*Math.sin(a)]};
let seg='';const n=8,a=360/n,rot=-14;
for(let i=0;i<n;i++){const A=pt(R,i*a+rot),B=pt(R,(i+1)*a+rot),m=(i+.5)*a+rot,d=`M${cx} ${cy} L${A} A${R} ${R} 0 0 1 ${B} Z`;
 seg+=`<path d="${d}" fill="${PAL[i]}" stroke="#4a0a20" stroke-width="5"/><path d="${d}" fill="url(#sh)"/>`;
 const L=pt(R*.68,m);seg+=`<text x="${L[0]}" y="${L[1]}" transform="rotate(${m} ${L[0]} ${L[1]})" font-size="62" text-anchor="middle" dominant-baseline="central">${['🍺','⭐','🥂','🎉'][i%4]}</text>`}
let bulbs='';for(let i=0;i<32;i++){const p=pt(R+17,i*360/32);bulbs+=`<circle cx="${p[0]}" cy="${p[1]}" r="6.5" fill="${i%2?'#fff7cf':'#ffe066'}" filter="url(#gl)"/>`}
let rays='';for(let i=0;i<28;i++){const a1=i*360/28,a2=a1+6.4,P=(r,d)=>{const q=(d-90)*Math.PI/180;return [cx+r*Math.cos(q),cy+r*Math.sin(q)]};rays+=`<path d="M${cx} ${cy} L${P(1200,a1)} L${P(1200,a2)} Z" fill="#fff" opacity="${i%2?.05:.09}"/>`}
const star=(x,y,s,c,o=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 -10 C1 -2 2 -1 10 0 C2 1 1 2 0 10 C-1 2 -2 1 -10 0 C-2 -1 -1 -2 0 -10Z" fill="${c}" opacity="${o}" filter="url(#gl)"/>`;
let stars=[[70,90,2.6,'#fff'],[650,120,3.2,'#ffe066'],[620,560,1.8,'#fff'],[90,470,2.2,'#ffe066'],[180,60,1.4,'#fff'],[560,40,1.8,'#fff'],[40,640,1.6,'#fff'],[690,330,2.0,'#fff'],[300,40,1.2,'#ffe066']].map(s=>star(...s)).join('');
let conf='';const CC=['#ffd21f','#44b8ff','#35d46a','#fff','#ff8a1f','#a24dff'];for(let i=0;i<34;i++){const x=(i*197)%700+10,y=(i*331)%600+20,r=(i*47)%180;conf+=`<rect x="${x}" y="${y}" width="${8+i%3*3}" height="${14+i%4*3}" rx="2" fill="${CC[i%CC.length]}" opacity=".85" transform="rotate(${r} ${x} ${y})"/>`}
/* Slot-Automat links unten */
const slot=`<g transform="translate(52 520) rotate(-9)">
 <rect x="-8" y="6" width="248" height="236" rx="34" fill="#2a0418" opacity=".55" filter="url(#bl)"/>
 <rect x="0" y="0" width="236" height="226" rx="30" fill="url(#cab)" stroke="#fdd340" stroke-width="9"/>
 <rect x="0" y="0" width="236" height="226" rx="30" fill="none" stroke="#6b2f00" stroke-width="3"/>
 <rect x="18" y="16" width="200" height="40" rx="20" fill="#2a0418"/><text x="118" y="37" text-anchor="middle" dominant-baseline="central" font-family="Lilita One" font-size="30" fill="#fdd340">JACKPOT</text>
 ${[0,1,2].map(k=>`<rect x="${20+k*66}" y="72" width="60" height="92" rx="12" fill="#fffbe8" stroke="#6b2f00" stroke-width="4"/><rect x="${20+k*66}" y="72" width="60" height="92" rx="12" fill="url(#rl)"/><text x="${50+k*66}" y="120" text-anchor="middle" dominant-baseline="central" font-size="40">🍺</text>`).join('')}
 <rect x="56" y="182" width="124" height="22" rx="11" fill="#12020a" stroke="#fdd340" stroke-opacity=".6" stroke-width="3"/>
 ${[0,1,2,3,4,5,6,7].map(k=>`<circle cx="${18+k*28.6}" cy="-1" r="6" fill="${k%2?'#fff7cf':'#ffe066'}" filter="url(#gl)"/>`).join('')}
 <rect x="238" y="96" width="18" height="60" rx="6" fill="url(#gold)" stroke="#6b2f00" stroke-width="3"/>
 <rect x="244" y="10" width="8" height="96" rx="4" fill="#ddd" stroke="#666" stroke-width="1.5"/>
 <circle cx="248" cy="6" r="20" fill="url(#ball)" stroke="#5a0010" stroke-width="2"/>
</g>`;
/* Pickr rechts unten: Finger-Kreise + Hand */
const fing=(x,y,c,s=1,glow=0)=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="54" fill="none" stroke="${c}" stroke-width="6" opacity=".55"/><circle r="74" fill="none" stroke="${c}" stroke-width="4" opacity=".28"/><circle r="36" fill="${c}" stroke="#fff" stroke-width="8" filter="url(#gl${glow?'2':''})"/></g>`;
const pick=fing(590,560,'#44b8ff',.8)+fing(668,690,'#35d46a',.72)+fing(560,705,'#ffd21f',1.1,1)+`<text x="572" y="690" font-size="150" text-anchor="middle" transform="rotate(-12 572 690)" filter="url(#ds)">☝️</text>`;
const html=`<!doctype html><html><head><style>${font}html,body{margin:0;background:#000}svg{display:block}</style></head><body>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
 <radialGradient id="bg" cx="${cx}" cy="${cy}" r="760" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ff63b8"/><stop offset=".32" stop-color="#d81b85"/><stop offset=".72" stop-color="#7a0c52"/><stop offset="1" stop-color="#2e0524"/></radialGradient>
 <radialGradient id="sh" cx="${cx}" cy="${cy}" r="${R}" gradientUnits="userSpaceOnUse"><stop offset=".2" stop-color="#fff" stop-opacity=".28"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></radialGradient>
 <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff2a8"/><stop offset=".45" stop-color="#fdd340"/><stop offset="1" stop-color="#b87508"/></linearGradient>
 <radialGradient id="hub" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#fff6c0"/><stop offset=".45" stop-color="#fdd340"/><stop offset="1" stop-color="#b06a06"/></radialGradient>
 <radialGradient id="ball" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ff9aa4"/><stop offset=".55" stop-color="#e0283f"/><stop offset="1" stop-color="#6a0815"/></radialGradient>
 <linearGradient id="cab" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#b3156c"/><stop offset="1" stop-color="#3a0526"/></linearGradient>
 <linearGradient id="rl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".45"/></linearGradient>
 <linearGradient id="tf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffbd0"/><stop offset=".38" stop-color="#ffd21f"/><stop offset="1" stop-color="#ff7a12"/></linearGradient>
 <filter id="gl" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="gl2" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="9" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <filter id="bl"><feGaussianBlur stdDeviation="10"/></filter>
 <filter id="ds" x="-.3" y="-.3" width="1.6" height="1.6"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#2a0418" flood-opacity=".6"/></filter>
 <filter id="tg" x="-.2" y="-.4" width="1.4" height="1.8"><feDropShadow dx="0" dy="0" stdDeviation="14" flood-color="#ffd21f" flood-opacity=".55"/></filter>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>${rays}${conf}${stars}
<circle cx="${cx}" cy="${cy+16}" r="${R+44}" fill="#2a0418" opacity=".5" filter="url(#bl)"/>
<circle cx="${cx}" cy="${cy}" r="${R+52}" fill="#ffd21f" opacity=".22" filter="url(#bl)"/>
<circle cx="${cx}" cy="${cy}" r="${R+30}" fill="#6b2f00"/><circle cx="${cx}" cy="${cy}" r="${R+17}" fill="none" stroke="url(#gold)" stroke-width="24"/>
${seg}${bulbs}
<circle cx="${cx}" cy="${cy}" r="58" fill="url(#hub)" stroke="#6b2f00" stroke-width="7"/>
<text x="${cx}" y="${cy+3}" text-anchor="middle" dominant-baseline="central" font-family="Lilita One" font-size="58" fill="#7a1020" stroke="#fff6c0" stroke-width="3" paint-order="stroke">?</text>
<g transform="translate(${cx} ${cy-R-38})" filter="url(#ds)"><path d="M0 70 L-26 8 A28 28 0 1 1 26 8 Z" fill="url(#gold)" stroke="#6b2f00" stroke-width="6"/><circle cx="0" cy="0" r="9" fill="#6b2f00"/></g>
${slot}${pick}
<g id="tt" filter="url(#tg)">
 ${[16,13,10,7,4].map(o=>`<text class="t" x="${cx}" y="${872+o}" fill="#5a1500" stroke="#3d0830" stroke-width="22" stroke-linejoin="round" paint-order="stroke">${title}</text>`).join('')}
 <text class="t" x="${cx}" y="872" fill="url(#tf)" stroke="#3d0830" stroke-width="20" stroke-linejoin="round" paint-order="stroke">${title}</text>
 <text class="t" x="${cx}" y="872" fill="none" stroke="#fff6c0" stroke-width="2.5" opacity=".7">${title}</text>
</g>
<style>.t{font-family:"Lilita One";font-size:178px;text-anchor:middle;letter-spacing:2px}</style>
</svg></body></html>`;
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:W,height:H}});await p.setContent(html);await p.evaluate(()=>document.fonts.ready);
 await p.evaluate(()=>{const t=[...document.querySelectorAll('.t')],w=t[t.length-1].getComputedTextLength();if(w>660){const s=660/w;t.forEach(x=>x.style.fontSize=(178*s)+'px')}});
 await p.waitForTimeout(300);const png=await p.screenshot({clip:{x:0,y:0,width:W,height:H}});fs.writeFileSync(out+'.png',png);
 const webp=await p.evaluate(async b64=>{const i=new Image();i.src='data:image/png;base64,'+b64;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;c.getContext('2d').drawImage(i,0,0);return c.toDataURL('image/webp',.84)},png.toString('base64'));
 fs.writeFileSync(out+'.webp',Buffer.from(webp.split(',')[1],'base64'));console.log(out,webp.length);await b.close()})();

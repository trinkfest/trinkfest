/* v226: Winter-Look. node scripts/patch-v226.js → schreibt patch-v226.json; danach npm run -s replace -- scripts/patch-v226.json */
const fs = require('fs'), path = require('path');
const uri = s => `url("data:image/svg+xml,${encodeURIComponent(s).replace(/%20/g, ' ').replace(/%3D/g, '=').replace(/%3A/g, ':').replace(/%2F/g, '/').replace(/%2C/g, ',').replace(/'/g, '%27')}")`;
const f = n => +n.toFixed(1);
let seed = 7; const rnd = (a, b) => { seed = (seed * 16807) % 2147483647; return a + (seed / 2147483647) * (b - a) };
/* weiche Kurve durch Punkte (Catmull-Rom) */
const curve = p => p.slice(0, -1).map((b, i) => { const a = p[i - 1] || b, c = p[i + 1], d = p[i + 2] || c;
  return `C${f(b[0] + (c[0] - a[0]) / 6)} ${f(b[1] + (c[1] - a[1]) / 6)} ${f(c[0] - (d[0] - b[0]) / 6)} ${f(c[1] - (d[1] - b[1]) / 6)} ${f(c[0])} ${f(c[1])}` }).join('');
/* Schneehaube wie auf Timons Bild: dünn, weich, kleine runde Nasen, folgt der runden Ecke. W×H Bild, t = Kante der Kachel, R = Eckenradius, D = wie weit sie seitlich herunterhängt, th = Dicke */
function cap(W, H, t, R, D, th, step) {
  const arc = x => { const e = Math.min(x, W - x); return e >= R ? 0 : R - Math.sqrt(Math.max(0, R * R - (R - e) ** 2)) };
  let e = 0; while (arc(e) > D) e += .1; e = Math.max(e, .9);
  const top = [[e - .5, t + D + 1]], bot = [];
  for (const q of [.85, .55, .2]) top.push([e + (R - e) * (1 - q), t + arc(e + (R - e) * (1 - q)) - 1.6]);
  for (let x = R + 1; x < W - R; x += step * rnd(.7, 1.3)) top.push([x, t - rnd(1.3, 2.7)]);
  for (const q of [.2, .55, .85]) top.push([W - e - (R - e) * (1 - q), t + arc(e + (R - e) * (1 - q)) - 1.6]);
  top.push([W - e + .5, t + D + 1]);
  bot.push([W - e - 1.4, t + D + 3.2], [W - e - 3.4, t + D + .6]);
  let k = 0; for (let x = W - Math.max(R * .8, e + 6); x > Math.max(R * .8, e + 6); x -= step * rnd(.34, .56)) bot.push([x, t + arc(x) + (k++ % 2 ? th * rnd(.95, 1.5) : th * rnd(.5, .7))]);
  bot.push([e + 3.4, t + D + .6], [e + 1.4, t + D + 3.2]);
  const d = 'M' + top[0].map(f).join(' ') + curve(top) + curve([top[top.length - 1], ...bot, top[0]]) + 'Z';
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><filter id="b" x="-10%" y="-60%" width="120%" height="220%"><feGaussianBlur stdDeviation="1"/></filter><filter id="s" x="-10%" y="-60%" width="120%" height="220%"><feGaussianBlur stdDeviation=".9"/></filter><clipPath id="c"><path d="${d}"/></clipPath></defs><path d="${d}" fill="#050a28" opacity=".55" transform="translate(0 1.3)" filter="url(#s)"/><path d="${d}" fill="#fff"/><g clip-path="url(#c)"><path d="${d}" fill="none" stroke="#7fa9e6" stroke-width="2.6" transform="translate(0 .5)" filter="url(#b)"/><path d="${d}" fill="#fff" transform="translate(0 -1.9)" filter="url(#b)"/></g></svg>`);
}
const capS1 = cap(83, 22, 4, 11, 7, 4, 13), capS2 = cap(83, 22, 4, 11, 6, 3.6, 15), capS3 = cap(83, 22, 4, 11, 8, 4.3, 12), capB = cap(169, 24, 4, 15, 9, 4.6, 14), capBt = cap(254, 24, 4, 21, 9, 4.2, 14), capP = cap(61, 18, 4, 12, 6, 3, 11), capG = cap(29, 18, 4, 14, 6.5, 2.8, 8);
/* Lichterkette 280 breit; w = Kabel + Birnen, on = nur Leuchten jeder zweiten Birne */
const COL = ['#ff4b4b', '#ffd23f', '#3ddc6b', '#4db8ff', '#ff7ad9'];
function lights(which) {
  let wire = 'M-4 2', b = '', n = 0;
  for (let i = 0; i < 4; i++) { const x0 = -4 + i * 72; wire += `q36 13 72 0`;
    for (const u of [.12, .37, .63, .88]) { const x = f(x0 + 72 * u), y = f(2 + 26 * u * (1 - u)), c = COL[n % 5], a = f((u - .5) * -26);
      if (which == 'w') b += `<g transform="translate(${x} ${y}) rotate(${a})"><circle cy="5.4" r="7" fill="${c}" opacity=".2"/><rect x="-1.5" y="-.6" width="3" height="2.8" rx=".7" fill="#0d3b25"/><path d="M0 9.6C-3.6 8-3.2 2.2-1.6 2H1.6C3.2 2.2 3.6 8 0 9.6Z" fill="${c}"/><path d="M-1.2 3.6V6" stroke="#fff" stroke-width=".9" stroke-linecap="round" opacity=".8"/></g>`;
      else if (n % 2 == (which == 'a' ? 0 : 1)) b += `<g transform="translate(${x} ${y}) rotate(${a})"><circle cy="5.4" r="10" fill="url(#h${n % 5})"/><ellipse cy="5.6" rx="1.6" ry="2.4" fill="#fff" opacity=".9"/></g>`; n++ } }
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 24"><defs>${COL.map((c, i) => `<radialGradient id="h${i}"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}</defs>${which == 'w' ? `<path d="${wire}" fill="none" stroke="#0d3b25" stroke-width="1.5"/>` : ''}${b}</svg>`);
}
/* Mütze */
const hat = uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 27"><path d="M5 20C6 9 13 2 21 3.4 27 4.6 30 9 30.6 14.6 27 11.6 25 11.4 23.4 12.4 25 15 26 18 26.2 20Z" fill="#e3202f" stroke="#8d0c1b" stroke-width=".9"/><path d="M9 17C10 11 14 6.4 19 6" fill="none" stroke="#ff7580" stroke-width="1.6" stroke-linecap="round"/><rect x="2.4" y="18" width="26.4" height="7" rx="3.5" fill="#fff" stroke="#b5cfee" stroke-width=".8"/><circle cx="30" cy="16.6" r="3.6" fill="#fff" stroke="#b5cfee" stroke-width=".8"/></svg>');
/* Schneekacheln (nahtlos): Punkte + echte Sternflocken */
function snow(W, H, dots, stars, rmin, rmax) {
  let h = ''; for (let i = 0; i < dots; i++) h += `<circle cx="${f(rnd(5, W - 5))}" cy="${f(rnd(5, H - 5))}" r="${f(rnd(rmin, rmax))}" opacity="${f(rnd(.45, .95))}"/>`;
  for (let i = 0; i < stars; i++) { const r = rnd(3.6, 6), arm = `<path d="M0 0V-${f(r)}M-${f(r * .3)} -${f(r * .85)}L0 -${f(r * .55)}L${f(r * .3)} -${f(r * .85)}"/>`;
    h += `<g transform="translate(${f(rnd(9, W - 9))} ${f(H * (i + rnd(.3, .7)) / stars)}) rotate(${f(rnd(0, 60))})" stroke="#fff" stroke-width=".9" stroke-linecap="round" fill="none" opacity=".85">${[0, 60, 120, 180, 240, 300].map(a => `<g transform="rotate(${a})">${arm}</g>`).join('')}</g>` }
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" fill="#fff">${h}</svg>`);
}
const snA = snow(140, 220, 20, 3, .8, 1.7), snB = snow(200, 300, 6, 2, 1.6, 2.6);
/* Hügel mit Tannen; hell = Startseite, sonst durchscheinend (Texte bleiben lesbar) */
const tree = (x, y, s, t) => t ? `<path transform="translate(${x} ${y}) scale(${s})" d="M0-30L9-16H5L12-6H2V0H-2V-6H-12L-5-16H-9Z" fill="#e6f1ff"/>` : `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-30L9-16H5L12-6H-12L-5-16H-9Z" fill="#12463f"/><path d="M0-30L5-22Q2-23.500 0-21-3-24-5-22ZM5-16L9-11Q4-13 1-10.500-4-14-8-11L-5-16Z" fill="#fff"/><rect x="-1.600" y="-6" width="3.200" height="5" fill="#4a2d1c"/></g>`;
const hills = t => uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 90" preserveAspectRatio="xMidYMax slice"><g opacity="${t ? .3 : 1}"><path d="M0 52Q60 22 130 46T280 34V90H0Z" fill="#7fa6d8"/>${tree(28, 47, .9, t)}${tree(52, 43, 1.2, t)}${tree(232, 44, 1.3, t)}${tree(256, 42, .9, t)}${tree(208, 48, .8, t)}<path d="M0 70Q80 46 160 66T280 58V90H0Z" fill="#e6f1ff"/></g></svg>`);

const css = `<style id="v226">/* v226 (23.12.2026): Winter-Look. html.xwin = Winter (1.12.–Ende Februar): Schnee, Schneehauben, Nachtblau. html.xmas = Weihnachten (1.12.–6.1.): Lichterkette, Mütze. Schaltet v226js nach Datum. Bilder erzeugt scripts/patch-v226.js. Bewegung nur transform/opacity (Regel v225). */
.w226{display:none;pointer-events:none}
html.xwin .w226{display:block;position:absolute;inset:0;overflow:hidden;contain:strict;margin:0;padding:0}
.w226::before,.w226::after{content:"";position:absolute;pointer-events:none}
@keyframes w226a{to{transform:translate3d(-140px,220px,0)}}
@keyframes w226b{to{transform:translate3d(200px,300px,0)}}
@keyframes w226o{0%,42%{opacity:1}50%,92%{opacity:.08}100%{opacity:1}}
/* Schnee: ::before = Flocken */
html.xwin .w226.sn::before{inset:-220px -140px 0 0;background:${snA} 0 0/140px 220px;animation:w226a 17s linear infinite;opacity:.8}
html.xwin .w226.fr{z-index:4}
html.xwin .w226.fr::before{inset:-300px 0 0 -200px;background:${snB} 0 0/200px 300px;animation:w226b 15s linear infinite;opacity:.75}
/* Hügel unten */
html.xwin .w226.sn::after{left:0;right:0;bottom:0;height:90px;background:${hills(1)} 50% 100%/cover no-repeat}
html.xwin .hub .w226.sn::after{height:120px;background-image:${hills(0)}}
html.xwin .gm>.w226{z-index:-1!important;position:absolute!important}
html.xwin .gm:not(.on)>.w226{display:none}
html.xwin #gm11>.w226{opacity:.4}
/* Startseite */
html.xwin .hub{background:radial-gradient(130% 55% at 50% 0,#2f6cc0 0,rgba(47,108,192,0) 72%),linear-gradient(#133471 0,#0d2452 50%,#091838 100%)!important}
/* alte 36 Einzelflocken (v177) ruhen im Winter: 36 Ebenen weniger, die neue Schnee-Ebene ersetzt sie */
html.xwin #sn177{display:none!important}
/* .hbd::before (Punkte) NICHT ausblenden: ohne diese Ebene zeichnet WebKit alles neu (CPU 14 → 39 %) */
html.xwin .hub .foam.hb{z-index:2}
html.xwin #tp0{padding-top:16px}
/* Kacheln */
html.xwin #tp0 .ht,html.xwin #tp1 .ht{overflow:visible}
html.xwin .ht::before{content:"";position:absolute;left:-2px;right:-2px;top:-4px;height:22px;z-index:3;pointer-events:none;background:${capS1} 0 0/100% 100% no-repeat}
html.xwin .ht:nth-child(2n)::before{background-image:${capS2}}
html.xwin .ht:nth-child(3n)::before{background-image:${capS3}}
html.xwin .ht.hg::before{height:24px;background-image:${capB}}
html.xwin .ht .hfv{z-index:4}
/* Knöpfe auf Startbildschirmen, Fenster, Premium */
html.xwin .gm .vw.su .bt:not(.g):not(.rd)::after,html.xwin .gm .md .mb::before,html.xwin .hub .hpr::after,html.xwin .hub .gear::after{content:"";position:absolute;left:-1px;right:-1px;top:-4px;height:24px;pointer-events:none;background:${capBt} 0 0/100% 100% no-repeat}
html.xwin .gm .md .mb{position:relative}
html.xwin .hub .hpr::after{left:-1.5px;right:-1.5px;top:-4px;height:18px;background-image:${capP}}
html.xwin .hub .gear::after{left:-1.5px;right:-1.5px;top:-4px;height:18px;background-image:${capG}}
/* Weihnachten: Lichterkette + Mütze */
.w226l,.w226h{display:none}
html.xmas .w226l{all:unset;display:block;position:absolute;left:0;right:0;bottom:-15px;aspect-ratio:280/24;pointer-events:none;background:${lights('w')} 0 0/100% 100% no-repeat}
html.xmas .w226l::before,html.xmas .w226l::after{content:"";position:absolute;inset:0;background:${lights('a')} 0 0/100% 100% no-repeat;animation:w226o 2.6s ease-in-out infinite}
html.xmas .w226l::after{background-image:${lights('b')};animation-delay:-1.3s}
html.xmas .gm:not(.on) .w226l,html.xmas .gm:not(:has(>.vw.su.on)) .w226l{display:none}
html.xmas .w226h{all:unset;display:block;position:absolute;left:-7px;top:-11px;width:25px;height:20px;transform:rotate(-14deg);pointer-events:none;background:${hat} 0 0/100% 100% no-repeat;z-index:3}
/* Ruhe: Spiel offen, 30 s unberührt, Bewegung reduziert */
#s0.p177 .hub .w226::before,#s0.p177 .hub .w226l::before,#s0.p177 .hub .w226l::after,html.tfidle .w226::before,html.tfidle .w226l::before,html.tfidle .w226l::after{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){html.xwin .w226::before,html.xmas .w226l::before,html.xmas .w226l::after{animation:none!important}}
</style>`;
const js = `<script id="v226js">
/* v226js (23.12.2026): Winter-Look nach Datum. Zum Testen in der Konsole: tfWinter('on'|'xmas'|'off'|'auto') – merkt sich localStorage tf_winter. */
(function(){try{
 var H=document.documentElement;
 function mode(){var s='auto';try{s=localStorage.getItem('tf_winter')||'auto'}catch(e){}return s}
 function upd(){var d=new Date(),m=d.getMonth(),s=mode(),x=m==11||(m==0&&d.getDate()<=6),w=x||m<2;
  if(s=='on'){w=true;x=false}else if(s=='xmas')w=x=true;else if(s=='off')w=x=false;
  H.classList.toggle('xwin',w);H.classList.toggle('xmas',x)}
 function el(t,c){var e=document.createElement(t);e.className=c;e.setAttribute('aria-hidden','true');return e}
 function put(){
  var hub=document.querySelector('#home .hub');
  if(hub&&!hub.querySelector('.w226')){hub.insertBefore(el('div','w226 sn'),hub.firstChild);hub.appendChild(el('div','w226 fr'));
   var fo=hub.querySelector('.foam.hb'),lo=fo&&fo.querySelector('.logo');if(fo)fo.appendChild(el('s','w226l'));if(lo)lo.appendChild(el('s','w226h'))}
  document.querySelectorAll('.gm').forEach(function(g){if(g.querySelector(':scope>.w226'))return;g.appendChild(el('div','w226 sn'));
   var fo=g.querySelector(':scope>.foam');if(fo)fo.appendChild(el('s','w226l'))})}
 window.tfWinter=function(s){try{localStorage.setItem('tf_winter',s||'auto')}catch(e){}upd()};
 function init(){put();var home=document.getElementById('home');if(home)new MutationObserver(put).observe(home,{childList:true})}
 upd();if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',init);else init();
 document.addEventListener('visibilitychange',function(){if(!document.hidden)upd()});
}catch(e){console.error('v226',e)}})();
</script>`;
fs.writeFileSync(path.join(__dirname, 'patch-v226.json'), JSON.stringify([['@END', css + '\n' + js + '\n']]));
console.log('patch-v226.json', css.length + js.length);

/* Cover „Pass the Phone“ (Block 49) als SVG, 720×973. Gerendert im App-Browser (Schrift Lilita One), als WebP in v198js (CVB[19]/CVBE[19]). cover('de'|'en') */
module.exports=function cover(lang){
const bub=lang=='en'?['Pass the phone to','the person who …']:['Gib das Handy an die','Person, die …'];
const star=(x,y,s,o)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0-20C2-6 6-2 20 0 6 2 2 6 0 20-2 6-6 2-20 0-6-2-2-6 0-20Z" fill="#fff" opacity="${o||.95}"/>`;
let rays='';for(let i=0;i<18;i++){const a=i*20;rays+=`<path d="M360 360 L${360+900*Math.cos((a-3)*Math.PI/180)} ${360+900*Math.sin((a-3)*Math.PI/180)} L${360+900*Math.cos((a+3)*Math.PI/180)} ${360+900*Math.sin((a+3)*Math.PI/180)}Z" fill="#fff" opacity=".06"/>`}
const eye=(x,y,rx,ry,dx,dy)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" stroke="#2a0b1c" stroke-width="5"/><circle cx="${x+dx}" cy="${y+dy}" r="${rx*.55}" fill="#1a0a14"/><circle cx="${x+dx+rx*.22}" cy="${y+dy-rx*.25}" r="${rx*.2}" fill="#fff"/>`;
const glove=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#2a0b1c" stroke-width="5"/><path d="M${x-r*.5} ${y-r*.2}q${r*.5} -${r*.25} ${r} 0" fill="none" stroke="#2a0b1c" stroke-width="4" stroke-linecap="round" opacity=".5"/>`;
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 973" width="720" height="973">
<defs>
<radialGradient id="cbg" cx="50%" cy="34%" r="78%"><stop offset="0" stop-color="#ff7cc0"/><stop offset=".4" stop-color="#e3287f"/><stop offset=".78" stop-color="#8c0e4e"/><stop offset="1" stop-color="#3b0623"/></radialGradient>
<linearGradient id="ctb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a4519"/><stop offset=".35" stop-color="#6a3110"/><stop offset="1" stop-color="#2e1305"/></linearGradient>
<linearGradient id="cti" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff59a"/><stop offset=".5" stop-color="#ffd23a"/><stop offset="1" stop-color="#ff9f1a"/></linearGradient>
<linearGradient id="cscr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7ef3ff"/><stop offset="1" stop-color="#b06bff"/></linearGradient>
<radialGradient id="cglow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff6a8" stop-opacity=".95"/><stop offset=".5" stop-color="#ffd23a" stop-opacity=".45"/><stop offset="1" stop-color="#ffd23a" stop-opacity="0"/></radialGradient>
<filter id="csh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#2a0518" flood-opacity=".55"/></filter>
</defs>
<rect width="720" height="973" fill="url(#cbg)"/>
${rays}
<circle cx="360" cy="330" r="190" fill="url(#cglow)"/>
${star(70,120,1.1)}${star(655,110,1.4)}${star(612,250,.7,.8)}${star(95,300,.7,.8)}${star(640,470,.9)}${star(60,520,.6,.7)}${star(300,215,.5,.7)}
<!-- Sprechblase -->
<g filter="url(#csh)"><rect x="135" y="52" width="450" height="118" rx="30" fill="#fff" stroke="#2a0b1c" stroke-width="6"/><path d="M300 166 l-14 42 l46 -40z" fill="#fff" stroke="#2a0b1c" stroke-width="6" stroke-linejoin="round"/><rect x="296" y="158" width="44" height="12" fill="#fff"/></g>
<text x="360" y="104" text-anchor="middle" font-family="Lilita One" font-size="40" fill="#3a1030">${bub[0]}</text>
<text x="360" y="150" text-anchor="middle" font-family="Lilita One" font-size="40" fill="#e3287f">${bub[1]}</text>
<!-- linke Figur: Fuchs -->
<g filter="url(#csh)">
<ellipse cx="170" cy="690" rx="128" ry="120" fill="#2f2a6b" stroke="#2a0b1c" stroke-width="6"/>
<path d="M78 380 L92 262 L160 352Z" fill="#ff8a2b" stroke="#2a0b1c" stroke-width="6" stroke-linejoin="round"/><path d="M96 352 L100 292 L138 345Z" fill="#ffd0a6"/>
<path d="M262 380 L248 262 L180 352Z" fill="#ff8a2b" stroke="#2a0b1c" stroke-width="6" stroke-linejoin="round"/><path d="M244 352 L240 292 L202 345Z" fill="#ffd0a6"/>
<ellipse cx="170" cy="450" rx="112" ry="100" fill="#ff8a2b" stroke="#2a0b1c" stroke-width="6"/>
<path d="M84 470 Q170 420 256 470 Q240 548 170 550 Q100 548 84 470Z" fill="#fff4e6"/>
${eye(132,438,25,29,8,-8)}${eye(208,438,25,29,8,-8)}
<ellipse cx="170" cy="478" rx="15" ry="11" fill="#2a0b1c"/>
<path d="M136 500 Q170 548 204 500 Q170 512 136 500Z" fill="#9b1238" stroke="#2a0b1c" stroke-width="5" stroke-linejoin="round"/><path d="M152 518 Q170 536 188 518 Q170 512 152 518Z" fill="#ff7a9a"/>
<ellipse cx="104" cy="494" rx="16" ry="9" fill="#ff6f91" opacity=".7"/><ellipse cx="236" cy="494" rx="16" ry="9" fill="#ff6f91" opacity=".7"/>
<path d="M252 610 Q262 520 292 432" fill="none" stroke="#2a0b1c" stroke-width="44" stroke-linecap="round"/><path d="M252 610 Q262 520 292 432" fill="none" stroke="#2f2a6b" stroke-width="32" stroke-linecap="round"/>
${glove(296,420,30)}
</g>
<!-- rechte Figur: Frosch -->
<g filter="url(#csh)">
<ellipse cx="552" cy="690" rx="128" ry="120" fill="#ffcf3a" stroke="#2a0b1c" stroke-width="6"/>
<circle cx="500" cy="372" r="44" fill="#5ccf6a" stroke="#2a0b1c" stroke-width="6"/><circle cx="604" cy="372" r="44" fill="#5ccf6a" stroke="#2a0b1c" stroke-width="6"/>
<ellipse cx="552" cy="460" rx="122" ry="94" fill="#5ccf6a" stroke="#2a0b1c" stroke-width="6"/>
<circle cx="500" cy="372" r="34" fill="#5ccf6a"/><circle cx="604" cy="372" r="34" fill="#5ccf6a"/>
${eye(500,372,26,28,-9,-9)}${eye(604,372,26,28,-9,-9)}
<ellipse cx="552" cy="500" rx="30" ry="34" fill="#9b1238" stroke="#2a0b1c" stroke-width="5"/><ellipse cx="552" cy="516" rx="18" ry="12" fill="#ff7a9a"/>
<circle cx="540" cy="440" r="4" fill="#2a0b1c"/><circle cx="564" cy="440" r="4" fill="#2a0b1c"/>
<ellipse cx="478" cy="476" rx="18" ry="10" fill="#ff6f91" opacity=".75"/><ellipse cx="626" cy="476" rx="18" ry="10" fill="#ff6f91" opacity=".75"/>
<path d="M470 610 Q458 520 428 432" fill="none" stroke="#2a0b1c" stroke-width="44" stroke-linecap="round"/><path d="M470 610 Q458 520 428 432" fill="none" stroke="#ffcf3a" stroke-width="32" stroke-linecap="round"/>
${glove(424,420,30)}
</g>
<!-- Flugbahn -->
<path d="M300 392 Q360 160 424 392" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 22" opacity=".9"/>
<!-- Handy -->
<g transform="translate(360 268) rotate(-16)" filter="url(#csh)">
<path d="M-92 -30 h-40 M-96 0 h-56 M-92 30 h-40" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".85"/>
<rect x="-62" y="-108" width="124" height="216" rx="24" fill="#1b1024" stroke="#2a0b1c" stroke-width="6"/>
<rect x="-52" y="-94" width="104" height="188" rx="16" fill="url(#cscr)"/>
<rect x="-18" y="-102" width="36" height="8" rx="4" fill="#000"/>
<g transform="translate(0 8)"><rect x="-30" y="-34" width="54" height="68" rx="10" fill="#ffc21a" stroke="#2a0b1c" stroke-width="5"/><path d="M24 -18 h12 a12 12 0 0 1 12 12 v14 a12 12 0 0 1 -12 12 h-12" fill="none" stroke="#2a0b1c" stroke-width="5"/><circle cx="-24" cy="-36" r="13" fill="#fff" stroke="#2a0b1c" stroke-width="4"/><circle cx="-4" cy="-42" r="15" fill="#fff" stroke="#2a0b1c" stroke-width="4"/><circle cx="16" cy="-36" r="13" fill="#fff" stroke="#2a0b1c" stroke-width="4"/><rect x="-28" y="-38" width="48" height="10" fill="#fff"/><path d="M-14 -16 v40 M2 -16 v40" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/></g>
</g>
<!-- Tisch -->
<path d="M-10 660 Q360 560 730 660 L730 990 L-10 990Z" fill="url(#ctb)" stroke="#2a0b1c" stroke-width="6"/>
<path d="M20 668 Q360 584 700 668" fill="none" stroke="#c77a3d" stroke-width="6" opacity=".55"/>
<!-- Shots -->
<g filter="url(#csh)"><path d="M70 628 h56 l-8 64 h-40z" fill="#ffffffcc" stroke="#2a0b1c" stroke-width="5" stroke-linejoin="round"/><path d="M76 646 h44 l-5 40 h-34z" fill="#ff5fa2"/>
<path d="M594 628 h56 l-8 64 h-40z" fill="#ffffffcc" stroke="#2a0b1c" stroke-width="5" stroke-linejoin="round"/><path d="M600 646 h44 l-5 40 h-34z" fill="#ffc21a"/></g>
<!-- Titel -->
<g font-family="Lilita One" text-anchor="middle" paint-order="stroke" stroke-linejoin="round">
<text x="360" y="790" font-size="96" fill="#2a0518" stroke="#2a0518" stroke-width="22" transform="translate(0 9)">PASS THE</text>
<text x="360" y="790" font-size="96" fill="url(#cti)" stroke="#fff" stroke-width="12">PASS THE</text>
<text x="360" y="920" font-size="150" fill="#2a0518" stroke="#2a0518" stroke-width="26" transform="translate(0 11)">PHONE</text>
<text x="360" y="920" font-size="150" fill="url(#cti)" stroke="#fff" stroke-width="14">PHONE</text>
</g>
</svg>`};

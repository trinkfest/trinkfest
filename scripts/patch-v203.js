/* patch v203 (20.12.2026): „Zufall“ einfacher (Wünsche von Timon):
   - Spielansicht ohne Umschalt-Leiste oben (Modus wählt man nur im Menü), ohne Stift-Knopf, ohne „Drehen“-Knopf:
     man tippt aufs Rad. Eigene Felder/Spieler bearbeiten: noch einmal auf „Spieler“ bzw. „Eigene Felder“ tippen.
   - Umschalter „Spieler | Eigene Felder“ genau mittig, beide Hälften gleich breit, Schrift mittig.
   - Ergebnis: Name in der Spielerfarbe, darunter im selben Feld „ausgewählt“.
   - Pickr im Menü mit Handy-Symbol (Finger auf dem Display) statt ☝️.
   node scripts/patch-v203.js index.html [weitere.html …]  – idempotent, meldet „NICHT GEFUNDEN“. */
const fs = require('fs');
const PK = '<svg viewBox="0 0 32 32" aria-hidden="true"><defs><linearGradient id="zfPkS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2b78"/><stop offset="1" stop-color="#16163a"/></linearGradient><g id="zfPkF"><rect x="-2.9" y="-24" width="5.8" height="25.6" rx="2.9" fill="#fff" stroke="#8d97ab" stroke-width=".55"/><rect x="-1.6" y="-1.2" width="3.2" height="2.2" rx="1" fill="#e6e9f0"/></g></defs>'
  + '<rect x="5.5" y="1.5" width="21" height="29" rx="4.2" fill="#20222e" stroke="#fff" stroke-width="1.3"/><rect x="7.6" y="4.2" width="16.8" height="23.6" rx="2" fill="url(#zfPkS)"/>'
  + '<circle cx="12" cy="11" r="2.8" fill="none" stroke="#44b8ff" stroke-width="1.2"/><circle cx="20" cy="11.5" r="2.8" fill="none" stroke="#ff5cbc" stroke-width="1.2"/><circle cx="12.5" cy="21" r="2.8" fill="none" stroke="#35d46a" stroke-width="1.2"/>'
  + '<circle cx="20" cy="21" r="3.6" fill="#ffd21f" fill-opacity=".3"/><circle cx="20" cy="21" r="2.8" fill="none" stroke="#ffd21f" stroke-width="1.3"/>'
  + '<use href="#zfPkF" transform="translate(12 11.6) rotate(-14)"/><use href="#zfPkF" transform="translate(20.2 21.6) rotate(26)"/></svg>';

const R = [
  ['Pickr-Symbol', "var MODES=[['w','🎡','Glücksrad','Wheel'],['p','☝️','Pickr','Pickr']];", "var MODES=[['w','🎡','Glücksrad','Wheel'],['p','" + PK + "','Pickr','Pickr']];"],
  ['Leiste aus dem Panel', '<div class="zfseg" id="zfSeg" role="tablist"></div><div class="zfst" id="zfSt"></div>', '<div class="zfst" id="zfSt"></div>'],
  ['Stift-Knopf', '<button class="zfedb" id="zfEd" aria-label="\'+T(\'Bearbeiten\',\'Edit\')+\'">✎</button>', ''],
  ['Drehen-Knopf', '\'<div class="zfres" id="zfRes"></div><button class="bt" id="zfGo">\'+T(\'Drehen\',\'Spin\')+\'</button></div>\';', '\'<div class="zfres" id="zfRes"></div></div>\';'],
  ['Rad antippen', "$('zfEd').onclick=function(){if(!Z.busy)edit()};$('zfGo').onclick=spin;$('zfHub').onclick=spin}", "$('zfWh').onclick=spin}"],
  ['Radgröße ohne Knopf', 'Math.min(st.clientWidth,250,h-30-58-46-18)', 'Math.min(st.clientWidth,270,h-34-58-14)'],
  ['spin ohne Knopf', "hap('med');\n $('zfGo').disabled=true;", "hap('med');\n"],
  ['wDone ohne Knopf', "Z.busy=false;$('zfGo').disabled=false;$('zfGo').textContent=T('Nochmal drehen','Spin again')}", 'Z.busy=false}'],
  ['Ergebnis „ausgewählt“', "var sub=Z.src=='c'?T('Das Rad hat entschieden','The wheel has spoken'):T('ist dran!','is up!');", "var sub=T('ausgewählt','selected');"],
  ['Hinweis Rad antippen', "(Z.src=='c'?T('Was sagt das Rad?','What will the wheel say?'):T('Wer ist dran?','Who is up?'))", "T('Tippe aufs Rad!','Tap the wheel!')"],
  ['Leiste: Texte', " $('zfSeg').innerHTML=MODES.map(function(m){return '<button role=\"tab\" data-m=\"'+m[0]+'\"><i>'+m[1]+'</i>'+T(m[2],m[3])+'</button>'}).join('')+'<u></u>';\n", ''],
  ['Leiste: Klicks', "$('zfSeg').addEventListener('click',function(e){var b=e.target.closest('[data-m]');if(!b||b.dataset.m==Z.m)return;if(Z.busy){hap('warn');return}Z.m=b.dataset.m;LS('tf_zf_m',Z.m);hap('sel');segDraw();stage()});\n", ''],
  ['Leiste: segDraw', "function segDraw(){var k=MODES.map(function(m){return m[0]}).indexOf(Z.m);[].forEach.call($('zfSeg').querySelectorAll('button'),function(b){b.classList.toggle('on',b.dataset.m==Z.m);b.setAttribute('aria-selected',b.dataset.m==Z.m)});\n var u=$('zfSeg').querySelector('u');if(u)u.style.transform='translateX('+(k*100)+'%)';gm.dataset.m=Z.m}",
    'function segDraw(){gm.dataset.m=Z.m}'],
];
const LINES = [
  ['Hilfe DE', "HELP.zf={get t(){return T('Zufall','Random')},",
    "HELP.zf={get t(){return T('Zufall','Random')},g:'Ziel: Der Zufall wählt jemanden aus.',h:'<ol><li><b>Modus:</b> Im Menü wählst du Glücksrad oder Pickr.</li><li><b>Glücksrad:</b> Auf dem Rad stehen eure Namen. Tippe aufs Rad – bei wem der Zeiger stehen bleibt, der ist ausgewählt. Mit „Eigene Felder“ schreibst du selbst, was auf dem Rad steht (z. B. Ja/Nein, Essen oder Aufgaben). Tippe noch einmal auf „Spieler“ bzw. „Eigene Felder“, um sie zu bearbeiten.</li><li><b>Pickr:</b> Jeder legt einen Finger aufs Display und lässt ihn liegen. Nach ein paar Sekunden wird einer ausgewählt. Hebt jemand vorher den Finger, beginnt die Zeit neu.</li><li><b>Dreh-Knopf:</b> Neben dem „?“ drehst du das Rad für die Leute gegenüber.</li></ol>'};"],
  ['Hilfe EN', "try{(I18N.help||(I18N.help={})).zf={",
    "try{(I18N.help||(I18N.help={})).zf={g:'Goal: Let chance pick someone.',h:'<ol><li><b>Mode:</b> Choose Wheel or Pickr in the menu.</li><li><b>Wheel:</b> Your names are on the wheel. Tap the wheel – whoever the pointer stops at is selected. With “Own fields” you write what is on the wheel yourself (e.g. yes/no, food or tasks). Tap “Players” or “Own fields” again to edit them.</li><li><b>Pickr:</b> Everyone puts a finger on the screen and keeps it there. After a few seconds one is picked. If someone lifts their finger early, the timer starts again.</li><li><b>Rotate button:</b> Next to the “?” you turn the wheel for the people opposite you.</li></ol>'}}catch(e){}"],
];
const CSS = `<style id="v203">
/* v203 (20.12.2026): Zufall ohne Umschalt-Leiste/Stift/Drehen-Knopf (Rad antippen), Umschalter Spieler|Eigene Felder mittig und gleich breit, Pickr-Symbol Handy */
#gm18 .zfsrc{height:36px;width:100%}
#gm18 .zfsg{width:100%;max-width:268px;padding:3px;border-radius:17px;box-sizing:border-box}
#gm18 .zfsg button{flex:1 1 0;min-width:0;height:30px;padding:0 3px;border-radius:14px;display:flex;align-items:center;justify-content:center;gap:3px;text-align:center;white-space:nowrap}
#gm18 .zfwh{cursor:pointer;-webkit-tap-highlight-color:transparent}
#gm18 .zfmg .bxc i svg{display:block;width:27px;height:27px;margin:-2px auto 0}
</style>
`;
for (const f of process.argv.slice(2)) {
  let s = fs.readFileSync(f, 'utf8'), bad = 0; const s0 = s; console.log('== ' + f);
  for (const [name, a, b] of R) {
    const n = s.split(a).length - 1;
    if (n === 0 && (b === '' || s.includes(b))) { console.log('  schon drin: ' + name); continue }
    if (n !== 1) { console.log(`  NICHT GEFUNDEN (${n}×): ${name}`); bad++; continue }
    s = s.replace(a, () => b); console.log('  ok: ' + name);
  }
  for (const [name, start, line] of LINES) {
    if (s.includes(line)) { console.log('  schon drin: ' + name); continue }
    if (s.split(start).length !== 2) { console.log('  NICHT GEFUNDEN: ' + name); bad++; continue }
    const i = s.indexOf(start), e = s.indexOf('\n', i); s = s.slice(0, i) + line + s.slice(e); console.log('  ok: ' + name);
  }
  if (s.includes('<style id="v203">')) console.log('  schon drin: v203');
  else { const i = s.lastIndexOf('</body>'); if (i < 0) { console.log('  NICHT GEFUNDEN: </body>'); bad++ } else { s = s.slice(0, i) + CSS + s.slice(i); console.log('  ok: v203') } }
  const a = s.indexOf('<script id="v197js">'), e = s.indexOf('</script>', a), js = s.slice(a, e);
  for (const w of ["'zfSeg'", "'zfGo'", "'zfEd'"]) if (js.includes(w)) { console.log('  WARNUNG: noch im Zufall-Code: ' + w); bad++ }
  if (bad) { console.log('  Datei NICHT geschrieben (' + bad + ').'); process.exitCode = 1; continue }
  if (s !== s0) { fs.writeFileSync(f, s); console.log('  geschrieben.') } else console.log('  unverändert.');
}

/* patch v208 (21.12.2026): „Wer würde eher?“ (#gm9) – Fragen überarbeitet + Text bleibt immer auf der Karte.
   1. Alle Fragen neu aus scripts/wer-fragen.js (Entspannt 115, Lustig 153, Spicy 200; vorher 96/150/146):
      doppelte und fast gleiche Fragen raus (z. B. viele „einschlafen“, 8× Ex, 5× rummachen, 2× Wahrheit oder Pflicht),
      Rechtschreibung/Grammatik geprüft, weniger „aus der Gruppe“ (mit 3 Leuten langweilig), Spicy abwechslungsreicher
      (Flirt, Dating-Apps, Ex, Bett, Nacktheit, Party, Geheimnisse). Die alte Zusatzliste WRX ist darin aufgegangen.
      Ersetzt die Fragen-Daten in der Hauptdatei (const WRQ … / const WRX …) an Ort und Stelle.
   2. v208js: englische Übersetzungen aller Fragen (I18N.D + i18D).
   3. v208js: keine Wiederholung auch über einen App-Neustart (gespielte Fragen in localStorage tf_wr_used;
      erst wenn eine Kategorie ganz durch ist, fängt sie von vorn an – wie bisher pro Sitzung).
   4. v208js + v208: Fragetext bleibt auf der Karte. Zusätzlich zum alten fitW (Höhe) wird jetzt jedes Wort gemessen:
      ragt ein Wort über den Rand oder wird mitten im Wort umgebrochen, wird die Schrift kleiner (bis 14 px).
      Fallback word-break:break-word für ältere iPhones ohne overflow-wrap:anywhere. Neu messen auch nach Schrift-Laden.
   5. Grammatik: Fragen mit „sich …“ heißen jetzt „Wer würde sich eher … ?“ statt „Wer würde eher sich … ?“
      (Anzeige in wrnext, englische Regel in v208js).
   node scripts/patch-v208.js index.html [weitere.html …]  – idempotent (zweiter Lauf ändert nichts, bringt aber
   geänderte Fragen aus wer-fragen.js nach), meldet „NICHT GEFUNDEN“.  Prüfen: npm run -s wer */
const fs = require('fs'), path = require('path');
const W = require(path.join(__dirname, 'wer-fragen.js'));

const VER = 'v208';
function wrqDef(old) {
  const meta = [...old.matchAll(/\{k:'(\w+)',e:'([^']*)',n:'([^']*)',p:/g)].map(m => ({ k: m[1], e: m[2], n: m[3] }));
  if (meta.length != 3 || meta.some(m => !W[m.k])) throw new Error('WRQ-Kategorien nicht erkannt: ' + JSON.stringify(meta));
  return 'const WRQ=[' + meta.map(m => `{k:'${m.k}',e:'${m.e}',n:'${m.n}',p:${JSON.stringify(W[m.k].map(x => x[0]))}}`).join(',') +
    `];/* ${VER}: Fragen aus scripts/wer-fragen.js, Englisch in ${VER}js */`;
}

const T = {};
for (const k in W) for (const [d, e] of W[k]) T[d] = e;

const BLOCK = `<style id="${VER}">
/* ${VER} (21.12.2026): Wer würde eher – Fragetext bleibt auf der Karte (Fallback für ältere iPhones ohne overflow-wrap:anywhere) */
#w-pl .wrq b{word-break:break-word;overflow-wrap:anywhere;max-width:100%}
</style>
<script id="${VER}js">
/* ${VER}js (21.12.2026): Wer würde eher – englische Übersetzungen der Fragen, keine Wiederholung über Neustarts,
   Schrift schrumpft, bis jedes Wort ganz auf der Karte steht (zusätzlich zu fitW aus v148js). */
(function(){try{
var T=${JSON.stringify(T)};
Object.keys(T).forEach(function(d){I18N.D[d]=T[d];try{i18D.set(d,T[d])}catch(e){}});
/* „Wer würde sich eher …?“ auf Englisch */
try{i18F.unshift([/^Wer würde sich eher (.+)\\?$/,function(m){return 'Who is most likely to '+i18T('sich '+m[1])+'?'}])}catch(e){}
/* gespielte Fragen merken (auch nach Neustart) */
var K='tf_wr_used';
try{var ok=new Set();WRQ.forEach(function(c){(c.p0||c.p).forEach(function(t){ok.add(t)})});
 JSON.parse(localStorage.getItem(K)||'[]').forEach(function(t){if(ok.has(t))wrUsed.add(t)})}catch(e){}
var _wp=window.wrpick;
window.wrpick=function(){var r=_wp.apply(this,arguments);try{localStorage.setItem(K,JSON.stringify(Array.from(wrUsed)))}catch(e){}return r};
/* jedes Wort muss auf eine Zeile und in die Karte passen (Bindestrich-Wörter dürfen am Strich umbrechen) */
function wordsOK(q){var tn=q.firstChild;if(!tn||tn.nodeType!=3)return true;
 var s=tn.data,qr=q.getBoundingClientRect(),rg=document.createRange(),re=/[^\\s-]+-?/g,m;
 while((m=re.exec(s))){rg.setStart(tn,m.index);rg.setEnd(tn,m.index+m[0].length);
  var rs=rg.getClientRects(),top=null;
  for(var i=0;i<rs.length;i++){var b=rs[i];if(b.width<1)continue;
   if(b.left<qr.left-1||b.right>qr.right+1)return false;
   if(top==null)top=b.top;else if(Math.abs(b.top-top)>3)return false}}
 return true}
function fitWr(){try{var q=document.getElementById('wQ');if(!q||!q.offsetParent)return;
 if(window.fitW)window.fitW();
 var f=parseFloat(getComputedStyle(q).fontSize)||22,n=0;
 while(!wordsOK(q)&&f>14&&n++<14){f-=1;q.style.fontSize=f+'px'}}catch(e){}}
window.fitWr=fitWr;
var _wn=window.wrnext;
window.wrnext=function(first){var r=_wn.apply(this,arguments);
 if(first)requestAnimationFrame(function(){requestAnimationFrame(fitWr)});else setTimeout(fitWr,260);return r};
addEventListener('resize',function(){setTimeout(fitWr,260)});
try{document.fonts&&document.fonts.ready&&document.fonts.ready.then(function(){setTimeout(fitWr,50)})}catch(e){}
}catch(e){console.warn('${VER}js',e)}})();
</script>
`;

for (const f of process.argv.slice(2)) {
  let s = fs.readFileSync(f, 'utf8'), n = 0;
  /* 1. Fragen-Daten ersetzen */
  const a = s.indexOf('const WRQ=['), endTxt = 'WRQ[2].p.push(...WRX[1].filter(x=>!WRQ[2].p.includes(x)));';
  const b = s.indexOf(endTxt), mark = `/* ${VER}: Fragen aus scripts/wer-fragen.js`;
  if (a >= 0 && b > a) {
    s = s.slice(0, a) + wrqDef(s.slice(a, b)) + s.slice(b + endTxt.length); n++;
  } else if (a >= 0 && s.indexOf(mark, a) > a) {
    const e = s.indexOf(mark, a), e2 = s.indexOf('*/', e) + 2;
    const neu = wrqDef(s.slice(a, e)), alt = s.slice(a, e2);
    if (neu != alt) { s = s.slice(0, a) + neu + s.slice(e2); n++; console.log(`${f}: Fragen aktualisiert`) }
    else console.log(`${f}: Fragen schon drin`);
  } else console.log(`${f}: NICHT GEFUNDEN – const WRQ … WRX`);
  /* 1b. „sich“ vor „eher“ */
  const WQA = "wQ.textContent='Wer würde eher '+q.t+'?';", WQN = "wQ.textContent=(/^sich /.test(q.t)?'Wer würde sich eher '+q.t.slice(5):'Wer würde eher '+q.t)+'?';";
  if (s.includes(WQN)) console.log(`${f}: sich-eher schon drin`);
  else if (s.split(WQA).length == 2) { s = s.replace(WQA, WQN); n++ }
  else console.log(`${f}: NICHT GEFUNDEN – wQ.textContent`);
  /* 2. Block vor </body> (bei erneutem Lauf ersetzen, damit Übersetzungen aktuell bleiben) */
  const bs = s.indexOf(`<style id="${VER}">`);
  if (bs >= 0) {
    const be = s.indexOf('</script>\n', s.indexOf(`<script id="${VER}js">`, bs)) + 10;
    if (s.slice(bs, be) != BLOCK) { s = s.slice(0, bs) + BLOCK + s.slice(be); n++; console.log(`${f}: Block ${VER} aktualisiert`) }
    else console.log(`${f}: Block ${VER} schon drin`);
  } else {
    const k = s.lastIndexOf('</body>');
    if (k < 0) console.log(`${f}: NICHT GEFUNDEN – </body>`);
    else { s = s.slice(0, k) + BLOCK + s.slice(k); n++ }
  }
  if (n) fs.writeFileSync(f, s);
  console.log(`${f}: ${n} Änderung(en)`);
}

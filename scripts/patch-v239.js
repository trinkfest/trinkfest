/* v239 (26.12.2026): Unter der Haube – sicherer, stabiler, schneller. Aussehen, Texte und Regeln unverändert.
   node scripts/patch-v239.js [--dry]     (v238 = Ex-Aufgabe, liegt in einem eigenen Zweig)
   1 Online-Räume: jede Nachricht eines fremden Handys wird an einer Stelle geprüft (vorher konnte sie HTML/JavaScript einschleusen)
   2 Online-Räume: Spiel während des Verbindens geschlossen oder doppelt getippt -> kein vergessener Raum; fehlgeschlagener Kanal wird abgebaut
   3 Circle: Kartenkreis wird beim Start einmal statt zweimal berechnet
   4 alte Start-Animation (v133, seit v154 abgeschaltet) samt Bildern entfernt
   5 gemeinsame Hilfsfunktionen tfEsc/tfRM statt 9 Kopien; Titel-Anpassung misst gesammelt; beschädigte Duell-Auswahl im Speicher stört nicht mehr
   6 Chrome/Android: Startseite wird nicht mehr bei jeder Änderung im Spiel neu berechnet (Klasse gon statt :has)
   Jede Ersetzung muss genau einmal passen, sonst wird nichts geschrieben. */
const fs = require('fs'), path = require('path'), F = path.join(__dirname, '..', 'index.html');
let s = fs.readFileSync(F, 'utf8').replace(/\r\n/g, '\n'); const vor = s.length;
if (s.includes('function netOk(')) { console.log('v239 ist schon drin'); process.exit(0) }
const stop = t => { console.log('ABBRUCH: ' + t); process.exit(1) };
const re = (alt, neu, n = 1) => { const k = s.split(alt).length - 1; if (k != n) stop(`${k}× statt ${n}× gefunden: ${alt.slice(0, 90)}`); s = s.split(alt).join(neu) };
const weg = (von, bis) => { const a = s.indexOf(von), b = s.indexOf(bis, a); if (a < 0 || b < 0 || s.indexOf(von, a + 1) >= 0) stop('Block nicht eindeutig: ' + von); s = s.slice(0, a) + s.slice(b + bis.length) };

/* ---- 1 + 2: Online-Räume ---- */
re("function sqSupaLoad(){return new Promise((ok,no)=>{if(SBX)return ok();sbLoad().then(()=>{SBX=window.supabase.createClient(SBC.url,SBC.key);ok()}).catch(no)})}\nasync function sqConnect(code,pre,recv){pre=pre||'sq';recv=recv||sqNetRecv;const k=await sqNetInit();\nif(k=='room')",
`let sqSupaP=null;function sqSupaLoad(){if(SBX)return Promise.resolve();
if(!sqSupaP)sqSupaP=sbLoad().then(()=>{if(!SBX)SBX=window.supabase.createClient(SBC.url,SBC.key)}).catch(e=>{sqSupaP=null;throw e});return sqSupaP}
/* v239: Nachrichten fremder Handys prüfen. Einzige Eingangstür aller Online-Räume (Schätzfragen, Emoji, Busfahren, Sekunden, Pferderennen).
   Kennungen nur Buchstaben/Ziffern (sie stehen auch in onclick), Zustand nur mit gültiger Spielerliste; hinter jedes „<“ kommt ein
   unsichtbares Zeichen: sieht gleich aus, kann aber kein HTML-Element mehr öffnen. */
const netId=v=>typeof v=='string'&&/^[\\w-]{1,24}$/.test(v);
function netText(o,tiefe){if(tiefe>8)return;for(const k of Object.keys(o)){const v=o[k];if(typeof v=='string')o[k]=v.slice(0,400).replace(/<(?!\\u200b)/g,'<\\u200b');else if(v&&typeof v=='object')netText(v,tiefe+1)}}
function netOk(d){if(!d||typeof d!='object'||!netId(d.f))return false;
if(d.k=='st'&&!(Array.isArray(d.pl)&&d.pl.every(p=>p&&netId(Array.isArray(p)?p[0]:p.i))))return false;
netText(d,0);return true}
/* Raum öffnen. Wurde das Spiel inzwischen geschlossen oder neu getippt, wird der Raum gleich wieder geschlossen und der
   wartende Aufruf läuft absichtlich nie weiter (sonst liefe im Hintergrund ein Raum ohne Anzeige). */
const NETGM={sq:'gm13',em:'gm6',bp:'gm14',sk:'gm7',hr:'gm2'},netNr={};
async function sqConnect(code,pre,recv){pre=pre||'sq';recv=recv||sqNetRecv;const nr=netNr[pre]=(netNr[pre]||0)+1;
const net=await netOpen(code,pre,d=>{if(!netOk(d))return;try{recv(d)}catch(e){console.warn('Online-Nachricht nicht lesbar',pre,e)}});
const g=document.getElementById(NETGM[pre]);if(nr!=netNr[pre]||(g&&!g.classList.contains('on'))){net.close();return new Promise(()=>{})}
return net}
async function netOpen(code,pre,recv){const k=await sqNetInit();
if(k=='room')`);
re("await new Promise((ok,no)=>{ch.subscribe(s=>{if(s=='SUBSCRIBED')ok();else if(s=='CHANNEL_ERROR'||s=='TIMED_OUT')no(new Error(s))})});return{send",
"try{await new Promise((ok,no)=>{ch.subscribe(s=>{if(s=='SUBSCRIBED')ok();else if(s=='CHANNEL_ERROR'||s=='TIMED_OUT')no(new Error(s))})})}catch(e){SBX.removeChannel(ch);throw e}return{send");
re(`<div class="bfmsg '+b.res+'" style="margin-top:8px">`, `<div class="bfmsg '+(b.res=='ok'?'ok':'no')+'" style="margin-top:8px">`);

/* ---- 3: Circle ---- */
re("do{c=lay();A=adj(c);n++}while(n<300&&!(ring(c,A,al)&&safeN(c,A,al)>=4));\n S={c:c,A:A,open:false",
"var fertig=window.v193lay?v193lay():null; /* v239: gleich der endgültige Kreis aus v193, vorher wurde hier umsonst gerechnet */\n if(fertig){c=fertig.c;A=fertig.A}else do{c=lay();A=adj(c);n++}while(n<300&&!(ring(c,A,al)&&safeN(c,A,al)>=4));\n S={fertig:fertig,c:c,A:A,open:false");
re("function relay(){var S=window.v183S&&v183S();if(!S||!S.c)return;var b=pick(),i;", "window.v193lay=pick;\nfunction relay(){var S=window.v183S&&v183S();if(!S||!S.c)return;var b=S.fertig||pick(),i;");

/* ---- 4: alte Start-Animation ---- */
weg('<style id="v133">', '</style>\n'); weg('<script id="v133js">', '</script>\n');
s = s.replace(/^#tfi [^\n]*\n/gm, '');

/* ---- 5: Hilfsfunktionen ---- */
re("const skEsc=s=>s.replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]));",
"const skEsc=s=>s.replace(/[&<>\"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]));\n/* v239: gemeinsam für alle Blöcke: Text für HTML entschärfen (nimmt auch Zahlen), „Bewegung reduzieren“ an? */\nwindow.tfEsc=s=>skEsc(String(s));window.tfRM=()=>{try{return matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){return false}};");
re("var esc=function(s){try{return skEsc(String(s))}catch(e){return String(s).replace(/[&<>\"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]})}};", "var esc=tfEsc;", 3);
re("var esc=function(s){return typeof skEsc=='function'?skEsc(s):String(s).replace(/[&<>\"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;'}[c]})};", "var esc=tfEsc;");
{ const r = /\bRM ?= ?function ?\(\) ?\{ ?try ?\{ ?return matchMedia\('\(prefers-reduced-motion: ?reduce\)'\)\.matches;? ?\} ?catch ?\(e\) ?\{ ?return false;? ?\} ?\}/g, n = (s.match(r) || []).length; if (n != 5) stop('RM ' + n + '×'); s = s.replace(r, 'RM=tfRM') }
re("function fit(){try{document.querySelectorAll('.gm:not(#gm9):not(#gm19):not(#gm20) .foam .logo').forEach(function(e){e.style.fontSize='';if(!e.clientWidth)return;if(e.scrollWidth>e.clientWidth+1){var f=29*e.clientWidth/e.scrollWidth-.4;e.style.fontSize=Math.max(19,Math.floor(f*10)/10)+'px'}})}catch(x){}}",
"/* v239: erst alle zurücksetzen, dann alle messen, dann alle setzen (ein Layout statt eines je Spiel) */\nfunction fit(){try{var L=[].slice.call(document.querySelectorAll('.gm:not(#gm9):not(#gm19):not(#gm20) .foam .logo'));\nL.forEach(function(e){e.style.fontSize=''});var B=L.map(function(e){return[e.clientWidth,e.scrollWidth]});\nL.forEach(function(e,i){var w=B[i][0],voll=B[i][1];if(w&&voll>w+1)e.style.fontSize=Math.max(19,Math.floor((29*w/voll-.4)*10)/10)+'px'})}catch(x){}}");
re("let DLX=[];try{DLX=JSON.parse(localStorage.getItem('tf_dlx')||'[]')||[]}catch(e){DLX=[]}", "let DLX=[];try{const x=JSON.parse(localStorage.getItem('tf_dlx')||'[]');if(Array.isArray(x))DLX=x}catch(e){}");

/* ---- 6: :has(.gm.on) -> Klasse gon ---- */
re('#s0:has(.gm.on)', '#s0.gon', 9); re('html:has(.gm.on)', 'html.gon');
const PAL0 = "try{const mo=new MutationObserver(ms=>ms.forEach(m=>{const e=m.target;if(e.classList.contains('on')&&!/(^|\\s)on(\\s|$)/.test(m.oldValue||''))palSet(e)}))";
re(PAL0, "/* v239: Klasse gon an html und #s0, solange ein Spiel offen ist. Ersetzt :has(.gm.on), das Chrome bei jeder Änderung die ganze Seite neu berechnen ließ. */\ntry{const s0=document.getElementById('s0'),H=document.documentElement,gon=()=>{const an=!!s0.querySelector('.gm.on');if(s0.classList.contains('gon')!=an){s0.classList.toggle('gon',an);H.classList.toggle('gon',an)}},go=new MutationObserver(gon),seh=e=>go.observe(e,{attributes:true,attributeFilter:['class']});\ns0.querySelectorAll('.gm').forEach(seh);new MutationObserver(ms=>{ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType==1&&n.classList.contains('gm'))seh(n)}));gon()}).observe(s0,{childList:true});gon()}catch(e){console.warn('gon',e)}\n" + PAL0);

for (const m of s.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*json)[^>]*>([\s\S]*?)<\/script>/g)) try { new (require('vm').Script)(m[1]) } catch (e) { stop('Schreibfehler: ' + e.message) }
if (!process.argv.includes('--dry')) fs.writeFileSync(F, s);
console.log(`v239 fertig: ${Math.round((vor - s.length) / 1024)} KB weniger (${(vor / 1e6).toFixed(2)} → ${(s.length / 1e6).toFixed(2)} MB)`);

/* v228 (25.12.2026): Toten Code entfernen. node scripts/patch-v228.js [--dry]
   Würfelfieber (#gm16, wf…) und Kartenchaos (#gm17, kc…) wurden in Block 1 (v136) gestrichen, der Code lag noch in der Datei.
   Es bleiben bewusst: G/HALLA/HMS/HK/GCOL-Einträge 14 und 15 (sonst verrutschen die Spielnummern 16+), xL(), die gemeinsamen
   Übersetzungen und wfRowsDraw() als leere Funktion (Zufall öffnet damit die Spielerliste).
   Außerdem weg: openAuth, mbApple, dlCount (nie aufgerufen). Zweiter Lauf ändert nichts. */
const fs = require('fs'), path = require('path'), F = path.join(__dirname, '..', 'index.html');
let s = fs.readFileSync(F, 'utf8').replace(/\r\n/g, '\n'); const vor = s.length;
if (!s.includes('id="gm16"')) { console.log('v228 ist schon drin'); process.exit(0) }
const stop = t => { console.log('ABBRUCH: ' + t); process.exit(1) };
const eins = a => { const n = s.split(a).length - 1; if (n != 1) stop(`${n}× gefunden: ${a.slice(0, 80)}`); return s.indexOf(a) };
const r = (a, b) => { eins(a); s = s.replace(a, () => b) };
const zwischen = (a, b, neu) => { const i = eins(a), j = s.indexOf(b, i); if (j < 0) stop('Ende fehlt: ' + b); s = s.slice(0, i) + neu + s.slice(j) };
const zeile = (anfang, neu = '') => { const i = eins('\n' + anfang) + 1, j = s.indexOf('\n', i); s = s.slice(0, i) + neu + s.slice(neu ? j : j + 1) };

/* 1 HTML der beiden Spiele */
zwischen('<div class="gm" id="gm16">', '<div class="gm" id="gm6">', '');
/* 2 CSS */
zwischen('/* ===== Würfelfieber ===== */\n', '/* v95: Spielerliste vertikal mittig */', '');
zeile('#wf-su.on,#kc-md.on{padding-bottom');
for (const p of [':first-child', ':last-child', '']) for (const id of ['#wf-su', '#kc-md']) s = s.split(`,${id}.on${p ? '>' + p : ''},`).join(',');
for (const g of ['gm16', 'gm17']) { s = s.split(`,#${g} .foam .logo,`).join(','); zeile(`#${g} .foam .logo{`); zeile(`#${g}{--gtc:`) }
r('#gm15,#gm16{--pxi', '#gm15{--pxi');
for (const a of [',.gm .wftb{', ',.gm .wftb:active{']) s = s.split(a).join('{');
r('.gm .pk:active,.gm .kcpile:active,', '.gm .pk:active,'); r('.gm .pk,.gm .kcpile,', '.gm .pk,');
r('.nn2,.wftn b{', '.nn2{'); zeile('.wftn b{display:block}'); r('.tn b,.wftn b,#arm b', '.tn b,#arm b');
/* 3 JavaScript */
zwischen('/* ---------- Würfelfieber ---------- */', '/* ---------- Registrierung ---------- */', "function wfRowsDraw(){}\n");
zeile('CV[14]=`<img', "CV[14]=CVE[14]=CV[15]=CVE[15]='';");
/* Regeltexte: beide Object.assign-Aufrufe enthalten nur diese zwei Spiele */
zwischen('Object.assign(HELP,{\nwf:{get t()', "try{Object.entries({'Würfelfieber'", '');
r('Object.assign(GMI,{gm16:14,gm17:15});', '');
r("i==14?openWF():i==15?openKC():", ''); r("gm16:'openWF',gm17:'openKC',", '');
r("['.wftn b',1],", ''); r('.rm,.wftn,.enm', '.rm,.enm');
zeile("W('wfHold','sel')"); zeile('/* Kartenchaos: Profilbilder vom Host'); zeile('try{var kg=kcGot;');
s = s.replace(/"gm16": \[[^\]]*\], "gm17": \[[^\]]*\], /, '');
zeile('function openAuth()'); zeile('function mbApple()'); zeile('function dlCount(');

const rest = (s.replace(/base64,[A-Za-z0-9+/=]+/g, '').match(/gm1[67]\b|openWF|openKC|\bkroom|\.wf[a-z]+|\.kc[a-z]{2,}|\b(wf|kc)[A-Z]\w+/g) || []);
console.log(`Datei ${(vor / 1e6).toFixed(2)} → ${(s.length / 1e6).toFixed(2)} MB, −${Math.round((vor - s.length) / 1024)} KB. Reste: ${[...new Set(rest)].join(' ') || 'keine'}`);
/* jeden Skriptblock auf Schreibfehler prüfen, bevor gespeichert wird */
let n = 0; for (const m of s.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*json)[^>]*>([\s\S]*?)<\/script>/g)) { n++; try { new (require('vm').Script)(m[1]) } catch (e) { stop(`Schreibfehler in Skript ${n}: ${e.message}`) } }
console.log(n + ' Skriptblöcke ohne Schreibfehler');
if (!process.argv.includes('--dry')) fs.writeFileSync(F, s);

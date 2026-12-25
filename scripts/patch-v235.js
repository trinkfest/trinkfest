/* v235 (25.12.2026): Englische Cover neu. Alte englische Cover (CVE/CVBE, RANDOM, Truth or Dare) raus, dafür die deutschen Bilder mit
   englischem Schriftzug im selben Look (Bilder: docs/cover-entwuerfe/en-v235). Circle, Old Nick, Boom, Pass the Phone brauchen keins (cvg nimmt sonst das deutsche).
   node scripts/patch-v235.js [--datei pfad]. Zweiter Lauf ändert nichts. */
const fs = require('fs'), path = require('path'), i = process.argv.indexOf('--datei'), F = i > 0 ? process.argv[i + 1] : path.join(__dirname, '..', 'index.html');
const D = path.join(__dirname, '..', 'docs', 'cover-entwuerfe', 'en-v235');
let s = fs.readFileSync(F, 'utf8').replace(/\r\n/g, '\n');
if (s.includes('<script id="v235js">')) { console.log('v235 ist schon drin'); process.exit(0) }
const vor = s.length;
/* re muss genau einmal passen */
const r = (re, b) => { const n = (s.match(new RegExp(re.source, 'g')) || []).length; if (n != 1) { console.log(`ABBRUCH: ${n}× gefunden: ${re}`); process.exit(1) } s = s.replace(re, () => b) };
const IMG = 'data:image/webp;base64,[A-Za-z0-9+/=]+', T = '`<img src="' + IMG + '" alt="" draggable="false">`';
r(new RegExp('const CVE=\\{(?:\\d+:(?:' + T + '|CV\\[\\d+\\]),?)+\\};'), 'const CVE={};');
r(new RegExp('CVBE=\\{(?:\\d+:(?:' + T + '|CV\\[\\d+\\]),?)+\\};'), 'CVBE={};');
r(new RegExp('CVE\\[13\\]=' + T + ';'), '');
r(new RegExp('CVBE\\[13\\]=' + T + ';'), '');
r(new RegExp(",CV_EN='" + IMG + "';"), ';');
r(/CVE\[ZI\]=CVBE\[ZI\]=im\(CV_EN\);/, '');
r(new RegExp(" CVBE\\[20\\]='<img src=\"" + IMG + "\" alt=\"\" draggable=\"false\">';\\n"), '');
r(/ CVE\[20\]=CVBE\[20\];[^\n]*\n/, '');
const rows = fs.readdirSync(D).filter(f => /^\d+-.*\.webp$/.test(f)).sort().map(f => `${parseInt(f)}:'${fs.readFileSync(path.join(D, f)).toString('base64')}'`);
if (rows.length != 11) { console.log('ABBRUCH: 11 Bilder erwartet, ' + rows.length); process.exit(1) }
r(/<\/body><\/html>/, `<script id="v235js">/* v235 (25.12.2026): englische Cover = deutsche Bilder mit englischem Schriftzug (Nr. = Spiel-Nr. in G). Ohne Eintrag zeigt cvg() das deutsche Cover. */
(function(){try{var E={
${rows.join(',\n')}
};
Object.keys(E).forEach(function(k){CVE[k]=CVBE[k]='<img src="data:image/webp;base64,'+E[k]+'" alt="" draggable="false">'});
/* App startet schon auf Englisch: Startseite wurde vorher mit den deutschen Bildern gezeichnet -> neu zeichnen (wie setLang) */
if(LANG=='en'){hmDraw();if(typeof tp0!='undefined'&&tp0)tp0.innerHTML=hSp()}
}catch(e){console.error('v235',e)}})();
</script>
</body></html>`);
fs.writeFileSync(F, s); console.log('v235 eingebaut, Größe ' + (vor / 1e6).toFixed(2) + ' → ' + (s.length / 1e6).toFixed(2) + ' MB');

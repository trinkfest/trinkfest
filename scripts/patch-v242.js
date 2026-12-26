/* patch v242 (26.12.2026): Markennamen raus, Lizenzseite vollständig, alte Bilder weg.
   - Zufall: Modus „Pickr“ heißt „Choose“ (Pickr ist eine fremde App mit derselben Funktion; „Choos“ ist eine EU-Marke auch für Apps).
   - Duell: „Simon Says“ heißt „Farbfolge“ / „Color sequence“ (eingetragene Marke). Kennung `simon` im Code bleibt (Speicherstände, Tests).
   - Lizenzen & Quellen: @capgo/native-purchases (MPL-2.0, Hinweis auf den Quellcode ist Pflicht) und @capacitor/haptics (MIT).
   - IM: fünf alte Bilder unklarer Herkunft gelöscht (wurden nie mehr angezeigt), Ersatz = Emojis wie bei den anderen Spielen.
   Aufruf: node scripts/patch-v242.js [index.html]   (zweiter Lauf ändert nichts) */
const fs = require('fs'), path = require('path');
const F = path.resolve(process.argv[2] || path.join(__dirname, '..', 'index.html'));
let s = fs.readFileSync(F, 'utf8'), bad = 0, n = 0;
const rep = (name, a, b) => {
  if (s.includes(b)) { console.log('  schon drin: ' + name); return }
  const c = s.split(a).length - 1;
  if (c == 1) { s = s.replace(a, () => b); n++; console.log('  ok: ' + name); return }
  console.log('  NICHT GEFUNDEN (' + c + '×): ' + name); bad++;
};
/* Zufall */
rep('Modus', "</svg>','Pickr','Pickr']];", "</svg>','Choose','Choose']];");
rep('Untertitel', "T('Glücksrad oder Pickr – der Zufall wählt jemanden aus.','Wheel or Pickr – chance picks someone.')", "T('Glücksrad oder Choose – der Zufall wählt jemanden aus.','Wheel or Choose – chance picks someone.')");
rep('Suchwörter', 'wheel spin pickr finger auswahl', 'wheel spin choose finger auswahl');
rep('Hilfe DE 1', 'Im Menü wählst du Glücksrad oder Pickr.', 'Im Menü wählst du Glücksrad oder Choose.');
rep('Hilfe DE 2', '<li><b>Pickr:</b> Jeder legt', '<li><b>Choose:</b> Jeder legt');
rep('Hilfe EN 1', 'Choose Wheel or Pickr in the menu.', 'Tap Wheel or Choose in the menu.');
rep('Hilfe EN 2', '<li><b>Pickr:</b> Everyone puts', '<li><b>Choose:</b> Everyone puts');
/* Duell */
rep('Farbfolge', "{id:'simon',e:'🎨',n:'Simon Says',en:'Simon says',", "{id:'simon',e:'🎨',n:'Farbfolge',en:'Color sequence',");
/* Kommentare im Code */
s = s.replace('/* ---------- 6. Simon Says ---------- */', '/* ---------- 6. Farbfolge ---------- */').replace(/Pickr/g, 'Choose');
/* Lizenzen */
const Q = 'github.com/Cap-go/capacitor-native-purchases';
rep('Lizenz DE', '<b>@capacitor-community/admob<\\/b>, Lizenz: MIT.<br>', '<b>@capacitor/haptics<\\/b> (Ionic), Lizenz: MIT.<br><b>@capacitor-community/admob<\\/b>, Lizenz: MIT.<br><b>@capgo/native-purchases<\\/b> (Capgo), Lizenz: Mozilla Public License 2.0 (mozilla.org/MPL/2.0), unverändert genutzt. Quellcode: ' + Q + '<br>');
rep('Lizenz EN', '<b>@capacitor-community/admob<\\/b>, licence: MIT.<br>', '<b>@capacitor/haptics<\\/b> (Ionic), licence: MIT.<br><b>@capacitor-community/admob<\\/b>, licence: MIT.<br><b>@capgo/native-purchases<\\/b> (Capgo), licence: Mozilla Public License 2.0 (mozilla.org/MPL/2.0), used unmodified. Source code: ' + Q + '<br>');
/* Alte Bilder */
const im = s.match(/const IM=\["data:image[^\n]*\n/);
if (im) { s = s.replace(im[0], () => ''); n++; console.log('  ok: alte Bilder, ' + im[0].length + ' Zeichen weg') } else console.log('  schon weg: alte Bilder');
[['0', '🎴', 'Circle'], ['1', '🚌', 'Busfahren'], ['2', '🐎', 'Pferderennen'], ['3', '😈', 'Old Nick'], ['4', '🂡', 'Ass ziehen']].forEach(([i, e, g]) => rep('Liste ' + g, `[IM[${i}],"${g}"]`, `["${e}","${g}"]`));
if (bad) { console.log(bad + ' Stelle(n) nicht gefunden, nichts geschrieben'); process.exit(1) }
fs.writeFileSync(F, s); console.log(n + ' Änderungen, Datei ' + (Buffer.byteLength(s) / 1e6).toFixed(2) + ' MB');

/* patch v199 (20.12.2026): neue Cover für „Zufall“ und „Pass the Phone“ (Bilder von Timon),
   „Zufall“ ohne Slot-Maschine und ohne Trinken: Glücksrad und Pickr wählen einfach jemanden aus.
   node scripts/patch-v199.js index.html [weitere.html …] [--zufall zufall.webp] [--pass pass.webp]
   Standard-Bilder: docs/cover-entwuerfe/zufall-v199.webp und pass-the-phone-v199.webp.
   Idempotent: ein zweiter Lauf ändert nichts. Fehlt eine Stelle, meldet das Skript „NICHT GEFUNDEN“ und schreibt die Datei nicht. */
const fs = require('fs'), path = require('path');
const argv = process.argv.slice(2), files = [], opt = {};
for (let i = 0; i < argv.length; i++) { if (argv[i].startsWith('--')) opt[argv[i].slice(2)] = argv[++i]; else files.push(argv[i]) }
const D = path.join(__dirname, '..', 'docs', 'cover-entwuerfe');
const b64 = f => 'data:image/webp;base64,' + fs.readFileSync(f).toString('base64');
const ZUF = b64(opt.zufall || path.join(D, 'zufall-v199.webp')), PASS = b64(opt.pass || path.join(D, 'pass-the-phone-v199.webp'));

/* [Name, alt, neu] – alt muss genau einmal vorkommen (oder neu ist schon drin) */
const R = [
  ['Kommentar v197', '/* v197 (Block 48, 18.12.2026): neues Spiel „Zufall“ (#gm18) – Glücksrad, Slot-Maschine, Pickr. Alles auf #gm18 begrenzt. */',
    '/* v197 (Block 48, 18.12.2026): neues Spiel „Zufall“ (#gm18) – Glücksrad, Pickr (Slot-Maschine seit v199 entfernt). Alles auf #gm18 begrenzt. */'],
  ['Kommentar v197js', '   Glücksrad (Spielernamen oder eigene Felder), Slot-Maschine (Wer / Was / Wie viele), Pickr (alle Finger aufs Display).',
    '   Glücksrad (Spielernamen oder eigene Felder), Pickr (alle Finger aufs Display). Seit v199 kein Trinkspiel mehr: es wird nur jemand ausgewählt.'],
  ['Suchwörter', "spin slot maschine automat jackpot pickr finger auswahl chooser wer trinkt'", "spin pickr finger auswahl auswaehlen chooser picker wer ist dran entscheidung'"],
  ['Deko ohne Slot', "var em=['🎡','🎰','☝️','🍀','✨']", "var em=['🎡','🎯','☝️','🍀','✨']"],
  ['gespeicherter Modus', "Z={m:/^[wsp]$/.test(LS('tf_zf_m')||'')", "Z={m:/^[wp]$/.test(LS('tf_zf_m')||'')"],
  ['Modi ohne Slot', "var MODES=[['w','🎡','Glücksrad','Wheel'],['s','🎰','Slot-Maschine','Slot machine'],['p','☝️','Pickr','Pickr']];",
    "var MODES=[['w','🎡','Glücksrad','Wheel'],['p','☝️','Pickr','Pickr']];"],
  ['eigene Felder: neutrale Vorgaben',
    "var DEFF={de:['1 Schluck','2 Schlücke','3 Schlücke','Verteilen','Wasserfall','Alle trinken','Regel aufstellen','Nochmal drehen'],en:['1 sip','2 sips','3 sips','Give out','Waterfall','Everyone drinks','Make a rule','Spin again']};",
    "var DEFF={de:['Ja','Nein','Vielleicht','Auf jeden Fall','Lieber nicht','Frag später nochmal'],en:['Yes','No','Maybe','Definitely','Better not','Ask again later']};"],
  ['Einheit (nur Slot) weg', "function unit(n){return NRM()?T(n==1?'Strafpunkt':'Strafpunkte',n==1?'penalty point':'penalty points'):T(n==1?'Schluck':'Schlücke',n==1?'sip':'sips')}\n", ''],
  ['Untertitel', " $('zfOne').textContent=T('Glücksrad, Slot-Maschine oder Pickr – der Zufall entscheidet, wer trinkt.','Wheel, slot machine or Pickr – chance decides who drinks.');\n if(NRM())$('zfOne').textContent=T('Glücksrad, Slot-Maschine oder Pickr – der Zufall entscheidet, wer dran ist.','Wheel, slot machine or Pickr – chance decides who is up.');",
    " $('zfOne').textContent=T('Glücksrad oder Pickr – der Zufall wählt jemanden aus.','Wheel or Pickr – chance picks someone.');"],
  ['Modus-Text', "{w:T('Dreh am Rad – wo es stehen bleibt, wird getrunken.','Spin the wheel – wherever it stops, someone drinks.'),s:T('Drei Walzen: wer, was und wie viele Schlücke.','Three reels: who, what and how many sips.'),p:",
    "{w:T('Dreh am Rad – bei wem es stehen bleibt, der ist dran.','Spin the wheel – whoever it stops at is up.'),p:"],
  ['Modus-Text Slot (Normal) weg', " if(NRM()&&Z.m=='s')$('zfMn').textContent=T('Drei Walzen: wer, was und wie viele Strafpunkte.','Three reels: who, what and how many penalty points.');\n", ''],
  ['Umschalter', "(m[0]=='s'?'Slot':T(m[2],m[3]))", 'T(m[2],m[3])'],
  ['stage ohne Slot', "if(Z.m=='w')wheelBuild();else if(Z.m=='s')slotBuild();else pkBuild();", "if(Z.m=='w')wheelBuild();else pkBuild();"],
  ['layout ohne Slot', "\n if(Z.m=='s'){var ih=Math.max(38,Math.min(60,Math.floor((h-58-46-16-44-3*22)/3)));st.querySelector('.zfin').style.setProperty('--IH',ih+'px');bulbs()}}", '}'],
  ['Glücksrad: Frage', "(NRM()?T('Wer ist dran?','Who is up?'):T('Wer trinkt?','Who drinks?'))", "T('Wer ist dran?','Who is up?')"],
  ['Glücksrad: Ergebnis', "(NRM()?T('ist dran!','is up!'):T('trinkt! 🍺','drinks! 🍺'))", "T('ist dran!','is up!')"],
  ['Pickr: Ergebnis', "lb.textContent=NRM()?T('Du bist dran!','You are up!'):T('Du trinkst! 🍺','You drink! 🍺');", "lb.textContent=T('Du bist dran!','You are up!');"],
  ['Code-Karte', "'Zufall (Glücksrad, Slot, Pickr)'", "'Zufall (Glücksrad, Pickr)'"],
];
/* ganze Zeilen ersetzen (Hilfe DE/EN): [Name, Zeilenanfang, neue Zeile] */
const LINES = [
  ['Hilfe DE', "HELP.zf={get t(){return T('Zufall','Random')},",
    "HELP.zf={get t(){return T('Zufall','Random')},g:'Ziel: Der Zufall wählt jemanden aus.',h:'<ol><li><b>Modus:</b> Oben schaltest du jederzeit zwischen Glücksrad und Pickr um.</li><li><b>Glücksrad:</b> Auf dem Rad stehen eure Namen. Tippe auf „Drehen“ oder die Mitte. Bei wem der Zeiger stehen bleibt, der ist dran. Mit „Eigene Felder“ schreibst du selbst, was auf dem Rad steht (z. B. Ja/Nein, Essen oder Aufgaben). Der Stift ✎ öffnet die Spieler bzw. die Felder.</li><li><b>Pickr:</b> Jeder legt einen Finger aufs Display und lässt ihn liegen. Nach ein paar Sekunden wird einer ausgewählt. Hebt jemand vorher den Finger, beginnt die Zeit neu.</li><li><b>Dreh-Knopf:</b> Neben dem „?“ drehst du das Rad für die Leute gegenüber.</li></ol>'};"],
  ['Hilfe EN', "try{(I18N.help||(I18N.help={})).zf={",
    "try{(I18N.help||(I18N.help={})).zf={g:'Goal: Let chance pick someone.',h:'<ol><li><b>Mode:</b> Switch between Wheel and Pickr at the top at any time.</li><li><b>Wheel:</b> Your names are on the wheel. Tap “Spin” or the center. Whoever the pointer stops at is up. With “Own fields” you write what is on the wheel yourself (e.g. yes/no, food or tasks). The pencil ✎ opens the players or the fields.</li><li><b>Pickr:</b> Everyone puts a finger on the screen and keeps it there. After a few seconds one is picked. If someone lifts their finger early, the timer starts again.</li><li><b>Rotate button:</b> Next to the “?” you turn the wheel for the people opposite you.</li></ol>'}}catch(e){}"],
];
/* Abschnitte löschen: [Name, Anfang (inkl.), Ende (exkl.)] */
const CUT = [
  ['Slot-CSS', '/* Slot-Maschine */\n#gm18 .zfsrow', '/* Pickr */\n#gm18 .zfpk'],
  ['Slot-Code', '/* ===== Slot-Maschine ===== */', '/* ===== Pickr ===== */'],
];
const CSS = `<style id="v199">
/* v199 (20.12.2026): „Zufall“ nur noch Glücksrad + Pickr (Slot-Maschine gelöscht, kein Trinkspiel: es wird nur jemand ausgewählt);
   neue Cover für Zufall + Pass the Phone (Timons Bilder, eigener Neon-Rahmen abgeschnitten, Rahmen macht v150). */
#gm18 .zfmg{grid-template-columns:repeat(2,1fr)}
#gm18 .zfseg u{width:calc((100% - 6px)/2)}
#gm18 [data-t]::before{content:attr(data-t)} /* stand im alten Slot-CSS, braucht das Glücksrad-Ergebnis */
</style>
`;

let bad = 0;
const once = (s, a) => s.split(a).length - 1;
for (const f of files) {
  let s = fs.readFileSync(f, 'utf8'); const s0 = s; bad = 0;
  console.log('== ' + f);
  const isCodemap = /codemap\.js$/.test(f);
  for (const [name, a, b] of R) {
    if (isCodemap != (name == 'Code-Karte')) continue;
    const n = once(s, a);
    if (n === 0 && (b === '' || s.includes(b))) { console.log('  schon drin: ' + name); continue }
    if (n !== 1) { console.log(`  NICHT GEFUNDEN (${n}×): ${name}`); bad++; continue }
    s = s.replace(a, () => b); console.log('  ok: ' + name);
  }
  if (!isCodemap) {
    for (const [name, start, line] of LINES) {
      if (s.includes(line)) { console.log('  schon drin: ' + name); continue }
      if (once(s, start) !== 1) { console.log(`  NICHT GEFUNDEN (${once(s, start)}×): ${name}`); bad++; continue }
      const i = s.indexOf(start), e = s.indexOf('\n', i);
      s = s.slice(0, i) + line + s.slice(e); console.log('  ok: ' + name);
    }
    for (const [name, a, z] of CUT) {
      const n = once(s, a);
      if (n === 0) { console.log('  schon drin: ' + name + ' (gelöscht)'); continue }
      const i = s.indexOf(a), e = s.indexOf(z, i);
      if (n !== 1 || e < 0 || once(s, z) !== 1) { console.log('  NICHT GEFUNDEN: ' + name); bad++; continue }
      s = s.slice(0, i) + s.slice(e); console.log(`  ok: ${name} (${e - i} Zeichen gelöscht)`);
    }
    /* Cover: Zufall (CV_DE/CV_EN in v197js), Pass the Phone (CVB/CVBE[19] in v198js) */
    const COV = [
      ['Cover Zufall DE', /CV_DE='data:image\/webp;base64,[A-Za-z0-9+\/=]+'/, "CV_DE='" + ZUF + "'"],
      ['Cover Zufall EN', /CV_EN='data:image\/webp;base64,[A-Za-z0-9+\/=]+'/, "CV_EN='" + ZUF + "'"],
      ['Cover Pass DE', /CVB\[19\]='<img src="data:image\/webp;base64,[A-Za-z0-9+\/=]+"/, `CVB[19]='<img src="${PASS}"`],
      ['Cover Pass EN', /CVBE\[19\]='<img src="data:image\/webp;base64,[A-Za-z0-9+\/=]+"/, `CVBE[19]='<img src="${PASS}"`],
    ];
    for (const [name, re, b] of COV) {
      const m = s.match(new RegExp(re.source, 'g')) || [];
      if (m.length !== 1) { console.log(`  NICHT GEFUNDEN (${m.length}×): ${name}`); bad++; continue }
      if (m[0] === b) { console.log('  schon drin: ' + name); continue }
      s = s.replace(re, () => b); console.log('  ok: ' + name);
    }
    if (s.includes('<style id="v199">')) console.log('  schon drin: v199');
    else {
      const i = s.lastIndexOf('</body>');
      if (i < 0) { console.log('  NICHT GEFUNDEN: </body>'); bad++ }
      else { s = s.slice(0, i) + CSS + s.slice(i); console.log('  ok: v199') }
    }
    for (const w of ['slotBuild', "'🎰'", 'Trink-Automat', 'TRINK-AUTOMAT', "T('Wer trinkt?'"]) {
      const k = s.indexOf(w, s.indexOf('<script id="v197js">')), e = s.indexOf('</script>', s.indexOf('<script id="v197js">'));
      if (k >= 0 && k < e) { console.log('  WARNUNG: noch im Zufall-Code: ' + w); bad++ }
    }
  }
  if (bad) { console.log('  Datei NICHT geschrieben (' + bad + ' Fehler).'); process.exitCode = 1; continue }
  if (s !== s0) { fs.writeFileSync(f, s); console.log('  geschrieben.') } else console.log('  unverändert.');
}

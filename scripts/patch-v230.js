/* v230 (25.12.2026): Datenschutzerklärung DE/EN ergänzt, in index.html (PRIV) und datenschutz.html gleich.
   Punkt 3: lokale Absturz-Erkennung (tf_alive, tf_crash, tf_adon) · Punkt 3: „Profil zurücksetzen“ löscht nur Name und Avatar (pfDel) · Punkt 4: alle Online-Spiele mit ihren Namen aus der App · Stand 25.12.2026
   node scripts/patch-v230.js. Zweiter Lauf ändert nichts, bricht ab, wenn eine Stelle nicht genau einmal vorkommt. */
const fs = require('fs'), path = require('path');
const P = [
  ['und die Namen der Mitspieler, die du in den Spielen eingibst. Diese Daten senden wir nicht',
    'und die Namen der Mitspieler, die du in den Spielen eingibst. Damit du nach einem Absturz weiterspielen kannst und sich Fehler leichter finden lassen, merkt sich die App außerdem, wann sie zuletzt lief, welches Spiel dabei offen war und ob gerade Werbung angezeigt wurde, dazu eine Liste der letzten Abstürze (höchstens 20). Diese Daten senden wir nicht'],
  ['4. Online-Spiele (Schätzfragen, Emoji-Raten, Busfahren)', '4. Online-Spiele (Schätzfragen, Emoji-Raten, Busfahren, Pferderennen, Sekundenschätzen)'],
  ['Du kannst alles jederzeit löschen (Einstellungen, Profil zurücksetzen) oder indem du die App entfernst.', 'Name und Avatar deines Profils kannst du jederzeit in der App löschen (Einstellungen, Profil, Profil zurücksetzen). Alle Daten löschst du, indem du die App vom Gerät entfernst.'],
  ['You can delete everything anytime (Settings, reset profile) or by removing the app.', 'You can delete your profile name and avatar anytime in the app (Settings, Profile, Reset profile). You delete all data by removing the app from your device.'],
  ['and the names of the players you enter in the games. We do not send this data',
    'and the names of the players you enter in the games. So that you can continue after a crash and errors are easier to find, the app also remembers when it was last running, which game was open and whether an ad was being shown, plus a list of the most recent crashes (20 at most). We do not send this data'],
  ['4. Online games (Estimation, Emoji Guess, Bus Driver, Card Chaos)', '4. Online games (Guesstimate, Guess the Emoji, Ride the Bus, Horse Race, Guess the Seconds)'],
];
const DAT = { 'index.html': [['const PRIV={"de": "<p><i>Stand: 14.11.2026</i></p>', 'const PRIV={"de": "<p><i>Stand: 25.12.2026</i></p>']], 'datenschutz.html': [['<p><i>Stand: 14.11.2026</i></p>', '<p><i>Stand: 25.12.2026</i></p>']] };
const neu = {};
for (const f of Object.keys(DAT)) {
  let s = fs.readFileSync(path.join(__dirname, '..', f), 'utf8').replace(/\r\n/g, '\n');
  if (s.includes(P[1][1])) { console.log(f + ': v230 ist schon drin'); continue }
  /* englisches Datum nur im Datenschutz: in index.html steht es auch bei den Nutzungsbedingungen */
  const en = '<p><i>Last updated: 14 Nov 2026</i></p><h4>1. Controller', en2 = '<p><i>Last updated: 14 Nov 2026</i></p>\n<h4>1. Controller';
  const E = [s.includes(en) ? en : en2]; E[1] = E[0].replace('14 Nov', '25 Dec');
  for (const [a, b] of [...P, ...DAT[f], E]) { const n = s.split(a).length - 1; if (n != 1) { console.log(`ABBRUCH ${f}: ${n}× gefunden: ${a.slice(0, 70)}`); process.exit(1) } s = s.replace(a, () => b) }
  neu[f] = s;
}
for (const f in neu) { fs.writeFileSync(path.join(__dirname, '..', f), neu[f]); console.log(f + ': fertig') }

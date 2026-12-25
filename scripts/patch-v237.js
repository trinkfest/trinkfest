/* v237 (25.12.2026): Toten Code entfernen, Liste in patch-v237.json. node scripts/patch-v237.js [--dry]
   - alte Fassungen von Funktionen, die ein späterer Block komplett ersetzt (ohne die alte noch aufzurufen)
   - Duell-Auslosung als Slotmaschine (v216js), ersetzt durch den Boxring (v218); die gemeinsamen Stile .s216b/.s216ch/.s216two bleiben
   - Funktionen, Werte und Stilregeln, die nirgends mehr vorkommen
   Es bleiben bewusst: sqSolo/bpSolo/bxprev (nur für Tests und Aufnahmen), alte Hilfetexte (spätere Blöcke bauen darauf auf).
   Jeder Eintrag: Anfang des Stücks (genau einmal in der Datei), Länge, Prüfsumme. Passt etwas nicht, wird nichts geschrieben. */
const fs = require('fs'), path = require('path'), F = path.join(__dirname, '..', 'index.html');
let s = fs.readFileSync(F, 'utf8').replace(/\r\n/g, '\n'); const vor = s.length;
if (!s.includes('<script id="v216js">')) { console.log('v237 ist schon drin'); process.exit(0) }
const stop = t => { console.log('ABBRUCH: ' + t); process.exit(1) };
const L = JSON.parse(fs.readFileSync(path.join(__dirname, 'patch-v237.json'), 'utf8'));
for (const x of L) {
  const a = (x.vor || '') + x.anfang, n = s.split(a).length - 1; if (n != 1) stop(`${n}× gefunden: ${x.name}`);
  const i = s.indexOf(a) + (x.vor || '').length, t = s.substr(i, x.laenge);
  if (require('crypto').createHash('sha1').update(t).digest('hex').slice(0, 12) != x.sha) stop('Inhalt hat sich geändert: ' + x.name);
  s = s.slice(0, i) + s.slice(i + x.laenge);
}
for (const m of s.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*json)[^>]*>([\s\S]*?)<\/script>/g)) try { new (require('vm').Script)(m[1]) } catch (e) { stop('Schreibfehler: ' + e.message) }
if (!process.argv.includes('--dry')) fs.writeFileSync(F, s);
console.log(`v237: ${L.length} Stücke, ${Math.round((vor - s.length) / 1024)} KB weniger (${(vor / 1e6).toFixed(2)} → ${(s.length / 1e6).toFixed(2)} MB)`);

/* „Wer würde eher?“ – prüft ALLE Fragen auf der Karte (Block v206).
   Startet das Spiel mit 3 Spielern, setzt jede Frage nacheinander auf die Karte (wie wrnext + fitW)
   und misst, ob ein Wort über den Kartenrand ragt oder die Schrift zu klein wird.
   Zusätzlich: doppelte/fast gleiche Fragen, fehlende Übersetzungen, 60 Runden ohne Wiederholung.
   npm run -s wer [-- --lang en --size 375 --min 14]
   Ausgabe: nur Probleme + Zusammenfassung (Zahlen). */
const { open, args } = require('./tf-pw');
const a = args();
const SIZE = a.size == 375 ? [375, 667] : [390, 844];
const LANGS = a.lang ? [a.lang] : ['de', 'en'];
const MIN = +(a.min || 14); /* 14 px im Entwurf = ca. 17–19 px auf dem iPhone (fit() vergrößert) */

(async () => {
  let bad = 0;
  for (const lang of LANGS) {
    const { page, errs, close } = await open({ lang });
    await page.setViewportSize({ width: SIZE[0], height: SIZE[1] });
    await page.waitForTimeout(300);
    const r = await page.evaluate(async ([MIN]) => {
      const out = { probs: [], n: 0, minFont: 99, noEn: [], dup: [], rep: 0 };
      openW(); WRP = ['Anna', 'Ben', 'Cem']; WRQ.forEach(c => wrSel.add(c.k)); wrstart();
      await new Promise(r => setTimeout(r, 600));
      const q = document.getElementById('wQ'), card = document.querySelector('#w-pl .wrq'), mid = document.querySelector('#w-pl .wrmid');
      const all = [];
      WRQ.forEach(c => c.p.forEach(t => all.push([c.k, t])));
      /* doppelt / fast gleich (gleiche Wörter ohne Füllwörter) */
      const norm = t => t.toLowerCase().replace(/[^a-zäöüß ]/g, '').split(' ').filter(w => w.length > 3).sort().join(' ');
      const seen = new Map();
      all.forEach(([k, t]) => { const n = norm(t); if (seen.has(n)) out.dup.push(seen.get(n) + ' ≈ ' + t); else seen.set(n, t) });
      for (const [k, t] of all) {
        let s = (/^sich /.test(t) ? 'Wer würde sich eher ' + t.slice(5) : 'Wer würde eher ' + t) + '?';
        if (LANG == 'en') { const e = i18T(s); if (e == s || /Wer würde/.test(e) || /[äöüß]/.test(e)) out.noEn.push(t); s = e }
        q.textContent = s; (window.fitWr || fitW)();
        const cr = card.getBoundingClientRect(), f = parseFloat(q.style.fontSize || getComputedStyle(q).fontSize);
        out.minFont = Math.min(out.minFont, f); out.n++;
        /* jedes Wort einzeln vermessen */
        const tn = q.firstChild, rg = document.createRange(); let worst = 0;
        const words = [...s.matchAll(/[^\s-]+-?/g)];
        for (const w of words) {
          rg.setStart(tn, w.index); rg.setEnd(tn, w.index + w[0].length);
          for (const b of rg.getClientRects()) worst = Math.max(worst, cr.left + 6 - b.left, b.right - (cr.right - 6), cr.top + 4 - b.top, b.bottom - (cr.bottom - 4));
        }
        const split = words.some(w => { rg.setStart(tn, w.index); rg.setEnd(tn, w.index + w[0].length); const rs = [...rg.getClientRects()].filter(b => b.width > 1); return rs.length > 1 && new Set(rs.map(b => Math.round(b.top))).size > 1 });
        const over = mid.scrollHeight > mid.clientHeight + 1 || mid.classList.contains('v148t');
        if (worst > 0.5 || f < MIN || over || split) out.probs.push(`${k} | ${Math.round(f)}px | ${worst > 0.5 ? 'ragt ' + worst.toFixed(1) + 'px raus' : ''}${split ? ' Wort getrennt' : ''}${over ? ' zu hoch' : ''} | ${s}`);
      }
      /* 60 Runden spielen: keine Frage doppelt */
      const got = new Set();
      for (let i = 0; i < 60; i++) { const p = wrpick(); if (got.has(p.t)) out.rep++; got.add(p.t) }
      return out;
    }, [MIN]);
    console.log(`\n== ${lang.toUpperCase()} ${SIZE.join('x')}: ${r.n} Fragen, kleinste Schrift ${r.minFont}px, Probleme ${r.probs.length}, Wiederholungen in 60 Runden ${r.rep}`);
    r.probs.forEach(p => console.log('  ' + p));
    if (lang == 'de' && r.dup.length) { console.log(`  fast gleich: ${r.dup.length}`); r.dup.forEach(d => console.log('   ≈ ' + d)) }
    if (r.noEn.length) { console.log(`  ohne Übersetzung: ${r.noEn.length}`); r.noEn.forEach(d => console.log('   – ' + d)) }
    if (errs.length) console.log('  JS-Fehler: ' + errs.slice(0, 5).join(' | '));
    bad += r.probs.length + r.rep + errs.length + r.noEn.length + (lang == 'de' ? r.dup.length : 0);
    await close();
  }
  console.log(bad ? `\nFEHLER: ${bad}` : '\nALLES OK');
  process.exit(bad ? 1 : 0);
})();

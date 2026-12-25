/* Lichterkette (v231, v232): jedes Spiel hat eine eigene, sie liegt in jedem Spiel hinter Titel und Knöpfen, geht über die ganze Breite, höchstens 60px hoch (Kabel und Birnen darin), Zurück/„?“ tippbar.
   node scripts/tf-kette.js */
const { open } = require('./tf-pw'); let bad = 0;
const ok = (n, v, x) => { if (!v) bad++; console.log((v ? 'ok    ' : 'FEHLT ') + n + (v || x == null ? '' : ' ' + JSON.stringify(x))) };
(async () => {
  await Promise.all([[375, 667], [390, 844], [768, 1024], [1280, 720]].map(async ([width, height]) => {
    const t = await open({ lang: 'de' }), p = t.page; await p.setViewportSize({ width, height });
    const r = await p.evaluate(async () => {
      tfWinter('xmas'); const B = new Map(), w = ms => new Promise(r => setTimeout(r, ms)), o = [], F = [0, 1, 2, 3, 4, 7, 8, 9, 10, 11, 12, 13].map(i => () => pick(i)).concat([() => openZF(), () => openPP(), () => openWO(), () => openSet()]);
      for (const f of F) {
        document.querySelectorAll('.gm.on,.md.on').forEach(x => x.classList.remove('on')); f(); await w(500); for (let n = 0, a = -1; n < 40; n++) { const y = document.querySelector('.gm.on').getBoundingClientRect().top; if (y == a && y < 5) break; a = y; await w(120) } /* Einblenden abwarten */
        const g = document.querySelector('.gm.on'), fo = g.querySelector(':scope>.foam'), k = fo.querySelector(':scope>.w226l'), l = fo.querySelector(':scope>.logo'), c = getComputedStyle(k), K = k.getBoundingClientRect(), G = g.getBoundingClientRect();
        const z = e => +getComputedStyle(e).zIndex || 0, vor = e => z(e) > z(k) || (z(e) == z(k) && !!(k.compareDocumentPosition(e) & 4)), feh = [];
        if (c.display == 'none') { if (g.querySelector(':scope>.vw.su.on')) feh.push('Kette fehlt'); }
        else {
          if (!vor(l)) feh.push('Kette vor dem Titel');
          if (K.width < G.width - 2) feh.push('Kette zu kurz ' + Math.round(K.width) + '/' + Math.round(G.width));
          if (k.offsetHeight > 60.5) feh.push('Kette zu hoch ' + k.offsetHeight);
        }
        for (const b of fo.querySelectorAll('.sr')) { const R = b.getBoundingClientRect(); if (!R.width) continue; if (!vor(b) && z(b) <= 0) feh.push('Kette vor Knopf'); const e = document.elementFromPoint(R.x + R.width / 2, R.y + R.height / 2); if (!e || !b.contains(e)) feh.push('Knopf verdeckt: ' + (e && e.className)) }
        const bild = c.backgroundImage; if (!/^url/.test(bild) || !/^url/.test(getComputedStyle(k, '::before').backgroundImage) || !/^url/.test(getComputedStyle(k, '::after').backgroundImage)) feh.push('Bild fehlt'); if (B.has(bild)) feh.push('gleiche Kette wie ' + B.get(bild)); B.set(bild, g.id);
        o.push([g.id + ' ' + l.textContent.trim(), feh]);
      } return o;
    });
    const f = r.filter(x => x[1].length); ok(`${width}x${height}: ${r.length} Seiten`, !f.length, f); ok(`${width}x${height}: keine Fehler`, !t.errs.length, t.errs); await t.close();
  }));
  console.log(bad ? 'FEHLER: ' + bad : 'ALLES OK'); process.exit(bad ? 1 : 0);
})();

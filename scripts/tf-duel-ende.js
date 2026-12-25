/* Duell-Endstand (v234) prüfen: jeder Spieler und seine Schlücke ganz sichtbar, nichts abgeschnitten, kein Scrollen, Summen stimmen, keine Fehler.
   node scripts/tf-duel-ende.js [--pl 2,4,7,10] [--lang en] [--mode normal] [--size 390x844,375x667] [--namen lang] [--shot ordner] [--film] */
const { open, args } = require('./tf-pw');
const KURZ = ['Anna', 'Ben', 'Clara', 'Maximilian', 'Eva', 'Finn', 'Greta', 'Hannes', 'Ida', 'Jonas'], LANG_ = KURZ.map((n, i) => i % 2 ? n : ['Maximiliane-Sophie', 'Christopher-Alex', 'Annalena-Marie'][i % 3] + (i || ''));
(async () => {
  const a = args(), NM = a.namen == 'lang' ? LANG_ : KURZ, t = await open({ lang: a.lang, mode: a.mode }), p = t.page; let bad = 0;
  for (const sz of String(a.size || '390x844,375x667').split(',')) {
    const [w, h] = sz.split('x').map(Number); await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(300);
    for (const n of String(a.pl || '2,4,7,10').split(',').map(Number)) {
      /* ganzes Turnier über die echte Zählung (dlRound), Ergebnisse zufällig */
      await p.evaluate(nm => { N = nm; openD(); DLP = nm.slice(); DLRN = Math.max(3, dlMin(nm.length)); dlStart(); for (let r = 0; ; r++) { DLS.res = [0, 0, 0].map(() => Math.random() < .5 ? DLS.a : DLS.b); DLS.gi = 2; dlBettors().forEach(i => DLS.tips[i] = Math.random() < .5 ? DLS.a : DLS.b); dlRound(); if (DLS.rnd >= DLS.R) break; dlNext() } dlClr() }, NM.slice(0, n));
      await p.waitForTimeout(400);
      await p.evaluate(() => dlV('en'));
      if (a.film && a.shot) for (let k = 0; k < 7; k++) { await p.screenshot({ path: `${a.shot}/film-${n}-${k}.png` }); await p.waitForTimeout(120) }
      await p.waitForTimeout(a.shot ? 3600 : 1300);
      const o = await p.evaluate(() => { const e = dlEl('en'), V = e.getBoundingClientRect(), P = [], rows = [...e.querySelectorAll('.e2r')], ov = x => { const r = x.getBoundingClientRect(); return r.top < V.top - 1 || r.bottom > V.bottom + 1 || r.left < V.left - 1 || r.right > V.right + 1 };
        if (rows.length != DLS.pl.length) P.push('Zeilen ' + rows.length);
        if (e.scrollHeight > e.clientHeight + 1) P.push('scrollt ' + (e.scrollHeight - e.clientHeight));
        rows.forEach(r => { const nm = r.querySelector('.e2n b'), i = DLS.pl.indexOf(nm.textContent), s = DLS.st[i], R = r.getBoundingClientRect(); if (i < 0) return P.push('Name? ' + nm.textContent);
          if (+r.querySelector('.e2z b').textContent != s.dr) P.push(nm.textContent + ' Zahl falsch');
          r.querySelectorAll('b,small').forEach(x => { const q = x.getBoundingClientRect(); if (q.top < R.top - .5 || q.bottom > R.bottom + .5) P.push(nm.textContent + ' Text höher als Zeile'); if (x.scrollWidth > x.clientWidth + 1 && getComputedStyle(x).display == 'block') P.push(nm.textContent + ' abgeschnitten') }) });
        [...rows, ...e.querySelectorAll('.bt,.e2k,h3')].forEach(x => { if (ov(x)) P.push('ausserhalb: ' + x.className) }); e.querySelectorAll('.e2k b,.e2k small,.bt').forEach(x => { if (x.scrollWidth > x.clientWidth + 1) P.push('zu breit: ' + x.textContent) });
        const f = rows[0].getBoundingClientRect().height / (V.width / e.offsetWidth); return { P, zeile: Math.round(f), schrift: rows.map(r => parseFloat(getComputedStyle(r.querySelector('.e2n b')).fontSize)).sort((x, y) => x - y)[0], cls: e.className } });
      bad += o.P.length; console.log(sz, n + ' Spieler', o.P.length ? 'PROBLEM ' + [...new Set(o.P)].join(', ') : 'ok', 'Zeile ' + o.zeile + ', kleinste Schrift ' + o.schrift);
      if (a.shot) await p.screenshot({ path: `${a.shot}/${a.lang || 'de'}-${a.mode || 'party'}-${w}-${n}.png` });
    }
  }
  console.log(t.errs.length ? 'FEHLER: ' + t.errs.slice(0, 5).join(' | ') : 'keine Fehler', '·', bad, 'Probleme'); await t.close(); process.exit(t.errs.length || bad ? 1 : 0);
})();

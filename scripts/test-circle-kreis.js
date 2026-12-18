/* Circle (#gm) testen: Lücken im Kartenkreis messen und Kreis-Bruch durchspielen.
   node scripts/test-circle-kreis.js [--n 300] [--lang en] [--mode normal] [--vp 375x667] [--shot x.png]
   Ausgabe: kritische Karten (Ziehen allein bricht den Kreis), Lücken zwischen Nachbarn,
   Züge bis zum Bruch (zufällige Reihenfolge), danach Ende-Bildschirm nach dem Bruch. */
const { open, args } = require('./tf-pw');
(async () => {
  const a = args(), n = +(a.n || 300), vp = (a.vp || '390x844').split('x').map(Number);
  const t = await open({ lang: a.lang, mode: a.mode }), p = t.page;
  await p.setViewportSize({ width: vp[0], height: vp[1] });
  await p.evaluate(() => { openG(); N = ['Anna', 'Maximilian-Alexander', 'Ben']; start() });
  await t.run(300);
  const m = await p.evaluate(n => {
    const S0 = window.v183S, R = window.v183ring, NC = 32;
    let crit = 0, gaps = 0, draws = 0, dmin = 99, dmax = 0, dist = 0, ok = 0;
    for (let k = 0; k < n; k++) {
      start(); const S = S0(); if (!R()) continue; ok++;
      for (let i = 0; i < NC; i++) { up[i] = true; if (!R()) crit++; up[i] = false }
      const o = S.c.map((c, i) => [((c.a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI), i]).sort((x, y) => x[0] - y[0]);
      for (let i = 0; i < NC; i++) if (S.A[o[i][1]].indexOf(o[(i + 1) % NC][1]) < 0) gaps++;
      dist += S.c.reduce((s, c) => s + Math.hypot(c.x, c.y), 0) / NC;
      const ord = [...Array(NC).keys()].sort(() => Math.random() - .5); let d = 0;
      for (const i of ord) { up[i] = true; d++; if (!R()) break }
      draws += d; dmin = Math.min(dmin, d); dmax = Math.max(dmax, d);
      up.fill(false);
    }
    const f = x => +(x / ok).toFixed(2);
    return { runden: n, geschlossen: ok, kritischeKarten: f(crit), luecken: f(gaps), radius: f(dist), zuegeBisBruch: f(draws), min: dmin, max: dmax };
  }, n);
  console.log(JSON.stringify(m));
  /* Bruch durchspielen: Karten ziehen, bis der Kreis bricht */
  const e = await p.evaluate(async () => {
    start(); const w = ms => new Promise(r => setTimeout(r, ms));
    for (let k = 0; k < 32; k++) {
      const i = up.findIndex(x => !x); flip(i); await w(750);
      const br = document.getElementById('v183br');
      if (br && br.classList.contains('on')) {
        const who = br.querySelector('.v183nm').textContent, txt = br.querySelector('p').textContent, bt = br.querySelector('.bt');
        const btT = bt.textContent; bt.click(); await w(200);
        return { zug: k + 1, who, txt, btT, view: document.querySelector('#gm .vw.on')?.id, md: md.classList.contains('on'), lo: lo.textContent, why: why.textContent, h3: document.querySelector('#v-en h3').textContent };
      }
      if (md.classList.contains('on')) ok();
      if (document.querySelector('#gm .vw.on')?.id == 'v-en') return { zug: k + 1, ende: 'ohne Bruch' };
    }
    return { fehler: 'kein Bruch' };
  });
  console.log(JSON.stringify(e));
  /* Schrift über Rand? (Ende-Bildschirm und Bruch-Anzeige) */
  const ov = await p.evaluate(() => [...document.querySelectorAll('#gm #v-en *, #gm #v183br *')].filter(x => x.offsetWidth && x.scrollWidth > x.clientWidth + 1 && getComputedStyle(x).overflow != 'visible').map(x => x.className || x.tagName));
  console.log('Ueberlauf:', JSON.stringify(ov));
  if (a.shot) await p.screenshot({ path: a.shot, scale: 'css' });
  console.log('Fehler:', JSON.stringify(t.errs));
  await t.close();
})();

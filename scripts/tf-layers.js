/* Grafikspeicher-Schätzung: laufende Animationen und Compositing-Ebenen je Bildschirm (Handy 390x844, Faktor 3).
   npm run -s layers   – Ebenen-Speicher = Breite x Höhe x 4 Byte x 9 (Retina). */
const { open } = require('./tf-pw');
(async () => {
  const t = await open({ dpr: 3 });
  const { page } = t;
  const cdp = await page.context().newCDPSession(page);
  let layers = [];
  cdp.on('LayerTree.layerTreeDidChange', e => { if (e.layers) layers = e.layers });
  await cdp.send('LayerTree.enable');
  async function probe(label) {
    await page.waitForTimeout(1200);
    const a = await page.evaluate(() => {
      const an = document.getAnimations().filter(x => x.playState == 'running');
      const inf = an.filter(x => x.effect && x.effect.getTiming().iterations == Infinity);
      const names = {}; inf.forEach(x => { const n = (x.animationName || 'js') + ''; names[n] = (names[n] || 0) + 1 });
      return { laufend: an.length, endlos: inf.length, top: Object.entries(names).sort((a, b) => b[1] - a[1]).slice(0, 6).map(x => x.join('×')).join(' ') };
    });
    const vis = layers.filter(l => l.drawsContent);
    const mb = vis.reduce((s, l) => s + l.width * l.height * 4 * 9, 0) / 1048576;
    console.log(JSON.stringify({ label, ebenen: vis.length, ebenenMB: Math.round(mb), ...a }));
  }
  await probe('Startseite');
  const n = await page.evaluate(() => [0, 1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15]);
  for (const i of n) {
    const name = await page.evaluate(i => { pick(i); const g = document.querySelector('.gm.on'); return g ? g.id : '?' }, i);
    await probe('Spiel ' + i + ' #' + name);
    await page.evaluate(() => { const g = document.querySelector('.gm.on'); const b = g && g.querySelector('.foam .sr'); if (b) b.click(); document.querySelectorAll('.gm.on,.md.on').forEach(g => g.classList.remove('on')) });
  }
  for (const f of ['openZF', 'openPP']) { await page.evaluate(f => window[f] && window[f](), f); await probe(f); await page.evaluate(() => document.querySelectorAll('.gm.on').forEach(g => g.classList.remove('on'))) }
  await page.evaluate(() => { N = ['Anna', 'Ben']; openD(); DLP = ['Anna', 'Ben']; dlStart(); DLS.gl = ['hockey', 'ttt', 'tug']; DLS.gi = 0; dlPlay() });
  await page.waitForTimeout(5000); await probe('Duell Hockey');
  await page.evaluate(() => document.querySelectorAll('.gm.on,.tfov').forEach(g => g.classList ? g.classList.remove('on') : 0));
  await probe('zurück Startseite');
  console.log(t.errs.length ? 'FEHLER: ' + [...new Set(t.errs)].slice(0, 5).join(' | ') : 'keine Fehler');
  await t.close();
})();

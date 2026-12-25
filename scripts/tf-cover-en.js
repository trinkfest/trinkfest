/* Cover-Test: Jedes Spiel der Startseite in DE/EN (Party; Normal gibt es seit v157 nicht mehr). Meldet Nummer, Namen, eigenes EN-Bild ja/nein, Bild lädt ja/nein.
   node scripts/tf-cover-en.js [--shot en.png] */
const { open, args } = require('./tf-pw');
(async () => {
  const a = args(), t = await open();
  const o = await t.page.evaluate(async () => {
    const src = h => ((h || '').match(/src="([^"]+)/) || [])[1] || '', out = [];
    const ok = u => new Promise(r => { const i = new Image(); i.onload = () => r(i.naturalWidth + 'x' + i.naturalHeight); i.onerror = () => r('FEHLER'); i.src = u });
    for (const m of ['beer']) for (const i of HALLA) { MODE = m; LANG = 'de'; const d = src(cvg(i)); LANG = 'en'; const e = src(cvg(i)); out.push([m, i, GN(i), d == e ? 'wie DE' : 'eigenes EN', await ok(e)].join(' | ')) }
    MODE = 'beer'; LANG = 'de'; return out });
  console.log(o.join('\n'));
  await t.page.evaluate(() => { setLang('en') }); await t.run(1200);
  const n = () => t.page.evaluate(() => [...document.querySelectorAll('.ht')].map(x => { const s = (x.querySelector('img') || {}).src || '', k = Object.keys(CVE).find(k => CVE[k].includes(s)); return x.getAttribute('aria-label') + (s && k ? ':EN' : '') }).join(', '));
  console.log('Startseite EN:', await n());
  /* Neustart mit gespeicherter Sprache Englisch */
  await t.page.reload(); await t.run(4500); await t.page.evaluate(() => document.querySelectorAll('.tfov,.md.on').forEach(x => x.remove())); console.log('Neustart EN:', await t.page.evaluate(() => LANG), await n());
  if (a.shot) { await t.page.screenshot({ path: a.shot, fullPage: true, scale: 'css' }) }
  await t.page.evaluate(() => { setLang('de') }); await t.run(1200); console.log('Startseite DE:', await n());
  console.log(t.errs.length ? 'FEHLER: ' + t.errs.join(' | ') : 'keine Fehler'); await t.close();
})();

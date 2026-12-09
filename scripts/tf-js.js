/* Beliebige Schritte in der App headless ausführen (Zeit wird vorgespult).
   node scripts/tf-js.js "<js 1>" "<js 2>" … [--ms 700] [--lang en] [--vp 375x667] [--shot datei.png]
   Jeder Schritt wird im Browser ausgewertet, danach läuft die Zeit --ms weiter (Standard 700 ms).
   Ausgabe: Ergebnis jedes Schritts (JSON, gekürzt) und Konsolenfehler.
   Beispiel: node scripts/tf-js.js "N=['Anna','Ben'];openD();DLP=['Anna','Ben'];dlStart();gm15.dataset.v" */
const { open, args } = require('./tf-pw');
(async () => {
  const a = args();
  const t = await open({ clock: true, lang: a.lang, mode: a.mode });
  if (a.vp) { const [w, h] = String(a.vp).split('x').map(Number); await t.page.setViewportSize({ width: w, height: h }); await t.run(500) }
  for (const js of a._) {
    let r;
    try { r = await t.page.evaluate(js => { try { const v = (0, eval)(js); return v === undefined ? 'ok' : v } catch (e) { return 'Fehler: ' + e.message } }, js) }
    catch (e) { r = 'Fehler: ' + e.message }
    console.log('>', JSON.stringify(r).slice(0, +(a.max || 1500)));
    await t.run(+(a.ms || 700));
  }
  if (a.shot) { await t.page.screenshot({ path: a.shot, scale: 'css' }); console.log('Bild:', a.shot) }
  console.log(t.errs.length ? 'FEHLER: ' + t.errs.slice(0, 5).join(' | ') : 'keine Fehler');
  await t.close();
})();

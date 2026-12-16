/* Pferderennen-Startmenü testen: node scripts/test-hr.js [--lang en] [--mode normal] [--shot x.png]
   Prüft: erstes Menü = Online-Menü, „Auf einem Handy“ → Setzen, Zurück-Wege, Online-Host bis Setzen, Text über Rand. */
const { open, args } = require('./tf-pw.js');
(async () => {
  const a = args(), o = await open({ lang: a.lang, mode: a.mode }), { page, errs } = o;
  if (a.w) await page.setViewportSize({ width: +a.w, height: +a.h || 667 });
  const st = () => page.evaluate(() => ({ on: gm2.classList.contains('on'), v: gm2.dataset.v,
    btns: [...document.querySelectorAll('#gm2>.vw.on .bt')].filter(b => b.offsetHeight).map(b => b.textContent.trim()),
    txt: (document.querySelector('#gm2>.vw.on p.one:not([style*=none])') || {}).textContent,
    over: [...document.querySelectorAll('#gm2>.vw.on .bt,#gm2>.vw.on p.one')].filter(b => b.offsetHeight && b.scrollWidth > b.clientWidth + 1).length,
    scroll: (() => { const v = document.querySelector('#gm2>.vw.on'); return v ? v.scrollHeight - v.clientHeight : 0 })() }));
  const log = async (t) => console.log(t.padEnd(22), JSON.stringify(await st()));
  await page.evaluate(() => pick(2)); await o.run(600); await log('1 öffnen');
  if (a.shot) await page.screenshot({ path: a.shot, scale: 'css' });
  await page.click('#hrLcB'); await o.run(300); await log('2 auf einem Handy');
  await page.evaluate(() => closeR()); await o.run(300); await log('3 zurück (Setzen)');
  await page.evaluate(() => closeR()); await o.run(300); await log('4 zurück (Menü)');
  await page.evaluate(() => pick(2)); await o.run(300); await log('5 wieder öffnen');
  await page.click('#hrLcB'); await page.click('#rgo'); await o.run(300); await log('6 lokal: Weiter');
  await page.evaluate(() => { closeR(); pick(2) }); await o.run(300);
  await page.click('#hrJoinB'); await o.run(300); await log('7 beitreten');
  await page.evaluate(() => closeR()); await o.run(300); await log('8 zurück');
  await page.fill('#hrNm', 'Timon'); await page.click('#hrHostB'); await o.run(2500); await log('9 Raum erstellen');
  console.log('  Hinweis:', await page.evaluate(() => hrNote.textContent));
  /* ohne Internet: Raum mit Schein-Verbindung öffnen (gleicher Weg wie hostGo danach) */
  const ok = await page.evaluate(() => { if (!HR168.mode) HR168.begin('host', 'ABCD', 'Timon', { send() { }, close() { } }); return !!HR168.mode });
  await o.run(500); await log('9b Lobby');
  if (ok) { await page.click('#hrBot'); await o.run(400); await page.click('#hrGo'); await o.run(600); await log('10 Spiel starten');
    await page.evaluate(() => closeR()); await o.run(300); await log('11 zurück im Raum');
    await page.click('#hrLvOk').catch(() => {}); await o.run(600); await log('12 Raum verlassen'); }
  console.log('Fehler:', errs.length ? errs : 'keine'); await o.close();
})();

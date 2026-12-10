/* Emoji-Raten an einem Handy (lokal) testen: Spiel starten, N Sekunden vorspulen.
   node scripts/tf-emoji-pl.js [--sek N] [--lang en] [--js "code"] [--shot x.png]
   Gibt Karte (umgedreht?), Hinweis-Text, Countdown und Maße (Scrollen nötig?) aus. */
const { open, args } = require('./tf-pw');
(async () => {
  const a = args();
  const { page, errs, run, close } = await open({ clock: true, lang: a.lang });
  await page.evaluate(() => { openE(); EMP = ['Anna', 'Ben']; estart() });
  await run(600); await page.waitForTimeout(1200);
  if (a.sek) await run(+a.sek * 1000);
  if (a.js) console.log('js:', JSON.stringify(await page.evaluate(a.js)));
  const r = await page.evaluate(() => {
    const R = e => { if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom)] };
    const pl = document.getElementById('e-pl'), h = document.querySelector('#e-pl .v175lh');
    return { view: gm6.dataset.v, cls: gm6.className, flip: emFlip, sol: EMQ[emCur][2], card: R(ecd), hint: R(h), hintText: h ? h.innerText : null,
      names: R(document.getElementById('enm')), scroll: [pl.scrollHeight, pl.clientHeight], vh: innerHeight }
  });
  console.log(JSON.stringify(r));
  if (a.shot) await page.screenshot({ path: a.shot, scale: 'css' });
  console.log('Fehler:', errs.length ? errs : 'keine');
  await close();
})();

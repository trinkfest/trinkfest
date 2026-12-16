/* Startseite prüfen (Playwright, headless).
   node scripts/tf-home.js [--lang en] [--mode normal] [--w 375 --h 667] [--js "code"] [--js2 "code"] [--wait ms] [--shot x.png]
   --js läuft auf der Startseite, das Ergebnis wird als JSON ausgegeben; --js2 läuft nach --wait ms (Standard 1500).
   Am Ende: JS-Fehler der Konsole. */
const { open, args } = require('./tf-pw');
(async () => {
  const a = args();
  const { page, errs, run, close } = await open({ lang: a.lang, mode: a.mode });
  if (a.w) await page.setViewportSize({ width: +a.w, height: +(a.h || 844) });
  if (a.mode) await page.evaluate(m => { try { setMode(m == 'normal' ? 'cards' : 'beer') } catch (e) { } }, a.mode);
  if (a.lang) await page.evaluate(l => { try { setLang(l) } catch (e) { } }, a.lang);
  await run(400);
  const ev = async c => { try { return await page.evaluate(c) } catch (e) { return 'FEHLER: ' + e.message } };
  if (a.js) console.log(JSON.stringify(await ev(a.js), null, 1));
  if (a.js2) { await run(+(a.wait || 1500)); console.log(JSON.stringify(await ev(a.js2), null, 1)) }
  if (a.shot) await page.screenshot({ path: a.shot, scale: 'css' });
  console.log(errs.length ? 'JS-Fehler:\n' + errs.join('\n') : 'Keine JS-Fehler');
  await close();
})();

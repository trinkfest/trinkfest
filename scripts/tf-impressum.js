/* Impressum mit genau zwei Klicks erreichbar (§ 5 DDG): Zahnrad → Impressum, Zurück → Einstellungen. node scripts/tf-impressum.js [--shot ordner] */
const { open, args } = require('./tf-pw'); const A = args(); let bad = 0;
(async () => {
  await Promise.all([['de', 390, 844], ['en', 390, 844], ['de', 375, 667], ['en', 375, 667]].map(async ([lang, w, h]) => {
    const t = await open({ lang }), p = t.page, ok = (n, v) => { if (!v) bad++; console.log((v ? 'ok    ' : 'FEHLT ') + `${lang} ${w}x${h} ${n}`) };
    await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(600);
    await p.locator('[onclick*="openSet()"]:visible').first().click(); await p.waitForTimeout(900);
    const z = p.locator('#s11-main [onclick="view11(\'im\')"]'); ok('eine Zeile in den Einstellungen', await z.count() == 1 && await p.locator('[onclick="view11(\'im\')"]').count() == 1);
    ok('steht direkt über Rechtliches', await z.evaluate(e => /'rc'/.test(e.nextElementSibling.getAttribute('onclick'))));
    await z.scrollIntoViewIfNeeded(); await p.waitForTimeout(400); if (A.shot) await p.screenshot({ path: `${A.shot}/imp-${lang}-${h}-1.png`, scale: 'css' });
    await z.click(); await p.waitForTimeout(700);
    ok('zweiter Klick zeigt das Impressum', await p.evaluate(() => { const e = document.getElementById('s11-im'); return gm11.dataset.v == 'im' && e.checkVisibility() && /DDG/.test(e.innerText) && /65197 Wiesbaden/.test(e.innerText) }));
    if (A.shot) await p.screenshot({ path: `${A.shot}/imp-${lang}-${h}-2.png`, scale: 'css' });
    await p.evaluate(() => document.querySelector('#gm11 .foam .sr').click()); await p.waitForTimeout(500);
    ok('Zurück führt in die Einstellungen', await p.evaluate(() => gm11.dataset.v == 'main' && gm11.classList.contains('on')));
    ok('keine Fehler ' + t.errs.join(' | '), !t.errs.length); await t.close();
  }));
  console.log(bad ? 'FEHLER: ' + bad : 'ALLES OK'); process.exit(bad ? 1 : 0);
})();

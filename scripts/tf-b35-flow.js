const { open } = require('./tf-pw');
(async () => {
  for (const [lang, mode, w, h] of [['de', null, 390, 844], ['en', null, 375, 667], ['de', 'normal', 375, 667], ['en', 'normal', 390, 844]]) {
    const t = await open({ lang, mode }), p = t.page;
    await p.setViewportSize({ width: w, height: h });
    await p.evaluate(() => { PLY.length = 0; PLY.push('Anna', 'Maximilian-Alexander', 'Cem'); gm3.classList.add('on'); BP = PLY.slice(); bstart() });
    await t.run(1200);
    const st = () => p.evaluate(() => ({ glow: document.querySelectorAll('#gm3 .sc.act').length, wer: BP[bcur], txt: bctr.innerText.replace(/\n+/g, ' | '),
      raus: [...bctr.querySelectorAll('button')].filter(b => { const r = b.getBoundingClientRect(), c = bctr.getBoundingClientRect(); return r.bottom > c.bottom + 1 || r.right > c.right + 1 || b.scrollWidth > b.clientWidth }).length }));
    const three = async () => { for (let i = 0; i < 3; i++) {
      await p.evaluate(() => { document.querySelector('#gm3 .sc.act').click(); const [A, B] = bnb(); const c = bdeck[bt];
        if (A >= 0 && B >= 0) { bdeck[A].v = 2; bdeck[B].v = 14; c.v = 8; bguess('in') } else { bdeck[A >= 0 ? A : B].v = 5; c.v = 9; bguess('h') } });
      await t.run(900);
      /* seit Block 45 kommt die Wahl ab Serie 3 nach JEDER Karte: dazwischen weiterspielen */
      if (i < 2) await p.evaluate(() => document.querySelector('#gm3 .v184go')?.click()); await t.run(300) } };
    console.log('==', lang, mode || 'party', w);
    await three(); console.log('nach 3', JSON.stringify(await st())); if (process.argv[2] && lang == 'de' && !mode) await p.screenshot({ path: process.argv[2], scale: 'css' });
    await p.click('#gm3 .v184go', { force: true }); await t.run(400); console.log('weiterspielen', JSON.stringify(await st()));
    await three(); console.log('nochmal 3', JSON.stringify(await st()));
    await p.click('#gm3 #bctr .bt2', { force: true }); await t.run(400); console.log('abgeben', JSON.stringify(await st()));
    await p.evaluate(() => { bbusy = true; blast = 12; bt = 1; bmodal(bdeck[1], 'Falsch!', 'x, trinke <b>12 Schlücke</b>.<br><small>y</small>', 'redeal', true) });
    await t.run(600);
    console.log('fenster', JSON.stringify(await p.evaluate(() => [b3b, b3e].map(b => [b.innerText, b.scrollWidth <= b.clientWidth]))));
    await p.click('#b3e', { force: true }); await t.run(500);
    console.log('exen', await p.evaluate(() => brm.textContent + ' | ' + brm.innerText + ' -> ' + BP[bcur]));
    console.log('Fehler', t.errs); await t.close();
  }
})();

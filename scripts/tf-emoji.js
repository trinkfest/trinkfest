/* Emoji-Raten online ohne Netz testen: Host + 1 Fake-Mitspieler, Runde starten.
   node scripts/tf-emoji.js [--sek N] [--lang en] [--guess "text"] [--focus] [--shot x.png] [--js "code"]
   Gibt Ansicht, Hinweise, Chat und Maße (Emoji-Karte sichtbar? Scrollen nötig?) als Zahlen aus. */
const { open, args } = require('./tf-pw');
(async () => {
  const a = args();
  const { page, errs, run, close } = await open({ clock: true, lang: a.lang });
  await page.evaluate(() => {
    openE(); emBegin('host', 'ABCD', 'Timon', null);
    emAdd('p2', 'Lena'); setInterval(() => { const p = EMH && EMH.pl.find(x => x.id == 'p2'); if (p) p.seen = Date.now() }, 1000);
    emStartO();
  });
  await run(600); await page.waitForTimeout(1200);
  if (a.guess) for (const g of String(a.guess).split('|')) {
    await page.evaluate(g => emMsg({ k: 'g', f: 'p2', qi: EMH.qi, t: g }), g); await run(500);
  }
  if (a.sek) await run(+a.sek * 1000);
  if (a.focus) {
    /* Tastatur simulieren: Feld fokussieren, Fensterhöhe wie mit iOS-Tastatur (ca. 844-336) */
    await page.focus('#eoIn'); await page.setViewportSize({ width: 390, height: 508 }); await run(800); await page.waitForTimeout(800);
  }
  if (a.js) console.log('js:', JSON.stringify(await page.evaluate(a.js)));
  const r = await page.evaluate(() => {
    const v = gm6.dataset.v, R = e => { if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom)] };
    const vh = (window.visualViewport ? visualViewport.height : innerHeight);
    const sc = document.getElementById('e-oa');
    return {
      view: v, ph: emS && emS.ph, hl: EMH && EMH.hl, vh: Math.round(vh),
      emoji: R(document.getElementById('eoEm')), hint: R(document.getElementById('eoHint')), input: R(document.getElementById('eoIn')),
      feed: R(document.getElementById('eoFeed')), skip: R(document.getElementById('eoSk')),
      hintText: (document.getElementById('eoHint') || {}).innerText, feedN: document.querySelectorAll('#eoFeed .emfd').length,
      scroll: sc ? [sc.scrollHeight, sc.clientHeight] : null, sol: EMH && EMH.cur && EMH.cur[2]
    }
  });
  console.log(JSON.stringify(r));
  if (a.shot) await page.screenshot({ path: a.shot, scale: 'css' });
  console.log('Fehler:', errs.length ? errs : 'keine');
  await close();
})();

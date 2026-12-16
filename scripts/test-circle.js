/* Test Circle (Block 34): chaotischer Kreis, Stapel, Kreis aufbrechen.
   npm run -s test-circle -- [--lang en] [--mode normal] [--w 375 --h 667] [--shot x.png] [--zug N] */
const { open, args } = require('./tf-pw.js');
(async () => {
  const a = args(), { page, errs, close } = await open({ lang: a.lang, mode: a.mode });
  if (a.w) await page.setViewportSize({ width: +a.w, height: +(a.h || 844) });
  await page.waitForTimeout(300);
  const r0 = await page.evaluate(() => { openG(); N = ['Anna', 'Maximilian-Alexander', 'Cleo']; start();
    const S = v183S(), ov = []; for (let i = 0; i < 32; i++) { const t = document.getElementById('c' + i).style.transform; if (!/translate/.test(t)) ov.push(i) }
    const ci = document.getElementById('cir').getBoundingClientRect();
    return { geschlossen: v183ring(), cards: S.c.length, ohneLage: ov.length, cir: [Math.round(ci.width), Math.round(ci.height)] } });
  console.log('Start:', JSON.stringify(r0));
  await page.waitForTimeout(900);
  /* reihum ziehen, bis der Kreis bricht (zufällige Karten) */
  let n = 0, br = null;
  for (; n < +(a.zug || 32); n++) {
    const res = await page.evaluate(() => { const al = []; for (let i = 0; i < 32; i++) if (!up[i]) al.push(i); const i = al[Math.floor(Math.random() * al.length)]; flip(i); return i });
    await page.waitForTimeout(800);
    br = await page.evaluate(() => { const o = document.getElementById('v183br'); return o && o.classList.contains('on') ? { tt: o.querySelector('.v183tt').textContent, nm: o.querySelector('.v183nm').textContent, p: o.querySelector('p').textContent, bt: o.querySelector('.bt').textContent, md: md.classList.contains('on') } : null });
    if (br) break;
    const st = await page.evaluate(() => ({ md: md.classList.contains('on'), en: document.getElementById('v-en').classList.contains('on') }));
    if (st.en) break;
    await page.evaluate(() => ok());
  }
  console.log('Bruch nach Zug', n + 1, JSON.stringify(br));
  const geo = await page.evaluate(() => {
    /* Stapel-Karten: liegen sie im #cir und überlappen sie keine Karte im Kreis? */
    const ci = document.getElementById('cir').getBoundingClientRect(), pile = [], ring = [];
    for (let i = 0; i < 32; i++) { const e = document.getElementById('c' + i), b = e.getBoundingClientRect(); (up[i] ? pile : ring).push(b) }
    const ins = pile.every(b => b.left >= ci.left - 1 && b.right <= ci.right + 1 && b.top >= ci.top - 1 && b.bottom <= ci.bottom + 1);
    const hitR = pile.some(p => ring.some(r => !(p.right < r.left || p.left > r.right || p.bottom < r.top || p.top > r.bottom)));
    const o = document.getElementById('v183br'), bx = o && o.querySelector('.v183bx').getBoundingClientRect(), nm = o && o.querySelector('.v183nm');
    return { stapel: pile.length, stapelImFeld: ins, stapelBeruehrtKreis: hitR, gap: document.querySelectorAll('#cir .v183gap').length,
      nameUeberRand: nm ? nm.scrollWidth > nm.clientWidth + 1 : null, boxImBild: bx ? bx.left >= 0 && bx.right <= innerWidth && bx.top >= 0 && bx.bottom <= innerHeight : null };
  });
  console.log('Lage:', JSON.stringify(geo));
  if (a.shot) { await page.waitForTimeout(1000); await page.screenshot({ path: a.shot, scale: 'css' }) }
  if (br) { await page.evaluate(() => document.querySelector('#v183br .bt').click()); await page.waitForTimeout(300);
    console.log('nach Bestätigen: Regel-Fenster', await page.evaluate(() => md.classList.contains('on') + ' | ' + mx.textContent.slice(0, 80) + ' | Becher ' + fl.style.height)) }
  await page.evaluate(() => showHelp('circle'));
  console.log('Hilfe:', await page.evaluate(() => document.querySelector('#hlx ol').children[2].textContent.slice(0, 90)));
  console.log('Fehler:', errs.length ? errs : 'keine');
  await close();
})();

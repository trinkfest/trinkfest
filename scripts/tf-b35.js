/* Block 35: Old Nick (Chips, Halt nach 3, Ab-10-Fenster) und Ass ziehen messen. npm-frei: node scripts/tf-b35.js [--lang en] [--shot ordner] */
const { open, args } = require('./tf-pw');
(async () => {
  const a = args();
  const t = await open({ lang: a.lang }), p = t.page;
  for (const [w, h] of [[390, 844], [375, 667]]) for (const n of [4, 10, 16]) {
    await p.setViewportSize({ width: w, height: h });
    await p.evaluate(n => {
      const names = Array.from({ length: n }, (_, i) => i % 3 ? 'Spieler ' + (i + 1) : 'Maximilian-Alexander' + i);
      document.querySelectorAll('.gm,.md').forEach(x => x.classList.remove('on'));
      PLY.length = 0; PLY.push(...names);
      gm3.classList.add('on'); BP = names.slice(); bstart();
    }, n);
    await t.run(900);
    const nick = await p.evaluate(() => {
      const pl = document.getElementById('b-pl').getBoundingClientRect(), ch = [...bch.children];
      return { cut: ch.filter(c => { const r = c.getBoundingClientRect(); return r.bottom > Math.min(pl.bottom, innerHeight) + 1 || r.top < pl.top - 1 || r.left < pl.left - 1 || r.right > pl.right + 1 }).length, unten: Math.round(Math.max(...ch.map(c => c.getBoundingClientRect().bottom))), h: innerHeight };
    });
    console.log(w + 'x' + h, n, 'Spieler · Old Nick', JSON.stringify(nick));
    if (a.shot && n == 16) await p.screenshot({ path: `${a.shot}/nick-${w}.png`, scale: 'css' });
    await p.evaluate(n => { document.querySelectorAll('.gm').forEach(x => x.classList.remove('on')); gm4.classList.add('on'); AP = PLY.slice(); astart() }, n);
    await t.run(500);
    await p.evaluate(() => { adk.push({ s: 0, v: 13 }); adraw() });
    await t.run(1500);
    const ass = await p.evaluate(() => {
      const r = e => e.getBoundingClientRect(), pl = document.getElementById('a-pl');
      const k = [...pl.children].map(c => [c.id || c.className, Math.round(r(c).top), Math.round(r(c).bottom)]);
      return { stapel: [apk.offsetWidth, apk.offsetHeight], karte: [adc.offsetWidth, adc.offsetHeight], scroll: pl.scrollHeight - pl.clientHeight, unten: Math.round(r(ach).bottom), h: innerHeight, k: JSON.stringify(k) };
    });
    console.log(w + 'x' + h, n, 'Spieler · Ass', JSON.stringify(ass));
    if (a.shot && n != 4) await p.screenshot({ path: `${a.shot}/ass-${w}-${n}.png`, scale: 'css' });
  }
  console.log('Fehler:', t.errs);
  await t.close();
})();

/* Block 39: Duell-Minispiele prüfen (rps, four, ttt, cap, trace) in 2 Größen, DE/EN, lange Namen.
   node scripts/tf-duel39.js [shotordner] */
const { open } = require('./tf-pw');
(async () => {
  const dir = process.argv[2];
  for (const [w, h, lang, names] of [[390, 844, 'de', ['David', 'Ben']], [375, 667, 'en', ['Maximiliane-Sophie', 'Christopher-Alexander']]]) {
    for (const id of ['rps', 'four', 'ttt', 'cap', 'trace']) {
      const t = await open({ clock: true, lang });
      await t.page.setViewportSize({ width: w, height: h });
      await t.page.evaluate(([id, n]) => { dispatchEvent(new Event('resize')); N = n.slice(); openD(); DLP = n.slice(); dlStart(); DLS.gl = [id, 'ttt', 'tug']; DLS.gi = 0; dlPlay() }, [id, names]);
      await t.run(3000);
      const ev = (f, a) => t.page.evaluate(f, a);
      const tap = s => ev(s => { const b = document.querySelector(s); b && b.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })) }, s);
      const shot = async n => dir && t.page.screenshot({ path: `${dir}/${n}-${w}.png`, scale: 'css' });
      /* Elemente, die aus dem Bild ragen oder sich überlappen */
      const check = async () => (await t.page.waitForTimeout(1200), ev(() => {
        const q = s => [...document.querySelectorAll(s)].filter(e => e.getClientRects().length).map(e => [s.split(' ').pop(), e.getBoundingClientRect(), e]);
        const all = [...q('#gm15 .dqp'), ...q('#gm15 .drb'), ...q('#gm15 .dqj'), ...q('#gm15 .dqc'), ...q('#gm15 .dqa'), ...q('#gm15 .dqf'), ...q('#gm15 .d13rot'), ...q('#gm15 .dside.turn .dsn'), ...q('#gm15 .dxq'), ...q('#gm15 .dxr'), ...q('#gm15 .dmsg')];
        const bad = [];
        all.forEach(([n, r, e], i) => {
          if (r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1) bad.push(n + ' raus');
          if (e.scrollWidth > e.clientWidth + 1 && !n.includes('dsn')) bad.push(n + ' Text zu breit');
          all.slice(i + 1).forEach(([m, s, f]) => { if (n == '.dsn' || m == '.dsn' || e.contains(f) || f.contains(e)) return; if (Math.min(r.right, s.right) - Math.max(r.left, s.left) > 2 && Math.min(r.bottom, s.bottom) - Math.max(r.top, s.top) > 2) bad.push(n + '×' + m) });
        });
        return bad.join(', ') || 'passt';
      }));
      if (id == 'rps') { await t.run(2000); console.log(w, id, await ev(() => document.querySelector('#gm15 .dxq')?.textContent), await check()); await shot('rps') }
      if (id == 'four') {
        await t.run(3000);
        const st = () => ev(() => { const s = document.querySelector('#gm15 .dside.turn'), n = s.querySelector('.dsn'); return { oben: s.getBoundingClientRect().top < innerHeight / 3, gedreht: dxD4.classList.contains('d13flip'), name: n.textContent, px: getComputedStyle(n).fontSize, abgeschnitten: n.scrollWidth > n.clientWidth } });
        console.log(w, id, JSON.stringify(await st()), await check()); await shot('four');
        /* linken Bildrand-Spalte antippen: Stein muss dort erscheinen, wo getippt wurde */
        const r = await ev(() => { const r = d4b.getBoundingClientRect(); return [r.left, r.top, r.width, r.height] });
        await t.page.mouse.click(r[0] + r[2] * .1, r[1] + r[3] / 2); await t.run(1500);
        console.log(w, id, 'Stein bei', await ev(() => { const d = document.querySelector('.d4disc').getBoundingClientRect(), r = d4b.getBoundingClientRect(); return ((d.left + d.width / 2 - r.left) / r.width).toFixed(2) }), 'getippt bei 0.10; Brett bleibt:', JSON.stringify(await st()));
      }
      if (id == 'ttt') {
        await t.run(3000);
        for (const i of [0, 1, 2, 4, 3, 5, 7, 6, 8]) { await tap(`.dxc[data-i="${i}"]`); await t.run(150) }
        await t.run(200); console.log(w, id, await ev(() => document.querySelector('#dxT .dmsg')?.innerText.replace(/\s+/g, ' ')), await check()); await shot('ttt');
        await t.run(2000); console.log(w, id, 'danach neue Runde:', await ev(() => !document.querySelector('#dxT .dmsg') && !document.querySelector('.dxc svg')));
      }
      if (id == 'cap') {
        await t.run(2000); console.log(w, id, 'bereit', await check());
        await tap('#gm15 [data-q=rdy]'); await t.run(200); await tap('#gm15 [data-q=rdy]'); await t.run(4000); console.log(w, id, 'frage', await check()); await shot('cap');
        await tap('#gm15 [data-q=know]'); await t.run(300); console.log(w, id, 'prüfen', await check()); await shot('cap2');
        await tap('#gm15 [data-q=yes]'); await t.run(300); console.log(w, id, 'ergebnis', await check());
      }
      if (id == 'trace') {
        const seen = {};
        for (let i = 0; i < 40; i++) {
          const x = await ev(() => document.querySelector('#gm15 .dnt b')?.textContent);
          const l = await ev(() => document.querySelector('#gm15 .dnt small')?.textContent);
          if (l) seen[l] = Math.max(seen[l] || 0, +x || 0); await t.run(500);
        }
        console.log(w, id, JSON.stringify(seen), await ev(() => TRS.filter(s => s.h).length + ' von ' + TRS.length + ' Formen schwer'));
      }
      if (t.errs.length) console.log('FEHLER', t.errs.slice(0, 3).join(' | '));
      await t.close();
    }
  }
})();

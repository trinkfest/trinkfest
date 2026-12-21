/* Test v222: Titel von Wer würde eher (#gm9), Pass the Phone (#gm19), Wahrheit oder Pflicht (#gm20) – Playwright headless.
   node scripts/tf-titel.js
   Je Größe (390×844, 375×667) und Sprache, im Menü und im Spiel, VOR und NACH einem echten Fingertipp:
   Titel einzeilig, berührt keinen Knopf (≥ 6 px Abstand), Mitte auf Höhe des Zurück-Knopfs (±3 px).
   Dazu Pass the Phone: Frage-Karte mit Luft zum Rand (≥ 12 px). */
const { open } = require('./tf-pw');
const GAMES = [
  ['gm9', 'Wer würde eher', () => { openW() }, () => { WRQ.forEach(c => wrSel.add(c.k)); wrstart() }],
  ['gm19', 'Pass the Phone', () => { hsGo(19) }, () => { ['spi', 'lus', 'pei'].forEach(k => { if (!document.querySelector('#ppcg .bxc.on')) ppTc(k) }); ppStart() }],
  ['gm20', 'Wahrheit oder Pflicht', () => { hsGo(20) }, () => { woStart(); woPick('p') }],
];
(async () => {
  let bad = 0; const say = (ok, m) => { if (!ok) bad++; console.log((ok ? '  ok  ' : '  !!  ') + m) };
  for (const [W, H] of [[390, 844], [375, 667]]) for (const lang of ['de', 'en']) {
    const t = await open({ lang }), p = t.page; console.log(`== ${W}×${H} ${lang}`);
    await p.setViewportSize({ width: W, height: H });
    await p.evaluate(l => { PLY.length = 0; PLY.push('Maximilian-Alexander', 'Anna', 'Bo', 'Cem'); try { setLang(l) } catch (e) { } }, lang);
    await t.run(800);
    for (const [id, nm, go, start] of GAMES) {
      await p.evaluate(go); await t.run(900);
      const m = (st) => p.evaluate(([id, st]) => {
        const g = document.getElementById(id), f = g.querySelector(':scope>.foam'), lg = f.querySelector('.logo'), rg = document.createRange(); rg.selectNodeContents(lg);
        const tb = rg.getBoundingClientRect(), lh = parseFloat(getComputedStyle(lg).fontSize) * 1.6;
        const bs = [...f.querySelectorAll('.sr')].filter(b => b.offsetWidth && getComputedStyle(b).display != 'none').map(b => b.getBoundingClientRect());
        const gap = Math.min(...bs.map(b => b.right <= tb.left ? tb.left - b.right : b.left >= tb.right ? b.left - tb.right : -1));
        const bk = f.querySelector('.sr:not(.qm):not(.rt)').getBoundingClientRect();
        let card = null; if (id == 'gm19' && st == 'Spiel') { const c = document.getElementById('ppCard').getBoundingClientRect(); card = Math.round(Math.min(c.left, innerWidth - c.right)) }
        return { fs: getComputedStyle(lg).fontSize, one: new Set([...rg.getClientRects()].filter(r => r.width > 1).map(r => Math.round(r.bottom / 4))).size == 1, h: Math.round(tb.height), gap: Math.round(gap), dy: Math.round((tb.top + tb.height / 2) - (bk.top + bk.height / 2)), card };
      }, [id, st]);
      for (const st of ['Menü', 'Spiel']) {
        if (st == 'Spiel') { await p.evaluate(start); await t.run(900) }
        const a = await m(st);
        await p.mouse.click(Math.round(W / 2), Math.round(H * .45)); await t.run(700);
        const b = await m(st);
        say(a.one && b.one && a.gap >= 6 && b.gap >= 6 && Math.abs(a.dy) <= 3 && Math.abs(b.dy) <= 3 && a.fs == b.fs,
          `${nm} ${st}: Titel ${a.fs} einzeilig (Höhe ${a.h} px), Abstand zu Knöpfen ${a.gap}/${b.gap} px, Höhe ${a.dy}/${b.dy} px (vor/nach Tipp, nachher ${b.fs})`);
        if (a.card != null) say(a.card >= 12, `${nm}: Karte ${a.card} px vom Rand`);
      }
      await p.evaluate(id => { document.querySelectorAll('.md.on').forEach(x => x.remove()); document.getElementById(id).classList.remove('on') }, id); await t.run(300);
    }
    if (t.errs.length) { bad++; console.log('  !!  JS-Fehler: ' + t.errs.join(' | ')) }
    await t.close();
  }
  console.log(bad ? bad + ' Fehler' : 'Alles ok'); process.exit(bad ? 1 : 0);
})();

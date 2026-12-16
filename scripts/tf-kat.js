// Block 32: Kategorie-Menüs (Boom, Wer würde eher, Emoji-Lobby) prüfen. node scripts/tf-kat.js [--shot ordner]
const { open, args } = require('./tf-pw.js');
(async () => {
  const a = args();
  for (const [w, h] of [[390, 844], [375, 667]]) for (const lang of ['de', 'en']) {
    const t = await open({ lang }), p = t.page; await p.setViewportSize({ width: w, height: h });
    const over = sel => p.evaluate(sel => [...document.querySelectorAll(sel)].filter(e => e.offsetParent && (e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 2)).map(e => e.textContent), sel);
    const shot = async n => { if (a.shot && w == 390 && lang == 'de') await p.screenshot({ path: `${a.shot}/${n}.png`, scale: 'css' }) };
    await p.evaluate(() => { openT(); BXP = ['A', 'B']; bxsetup() }); await t.run(900);
    const boom = await p.evaluate(() => ({ kat: [...bxcg.children].map(b => b.textContent), sel: bxSel.size, gesperrt: bxgo.disabled, hinweis: bxn.textContent }));
    console.log(w, lang, 'BOOM', JSON.stringify(boom), 'über Rand', await over('#gm8 .bxc'));
    await p.click('#bxcg .bxc >> nth=0'); await t.run(400); console.log(' nach 1 Wahl gesperrt', await p.evaluate(() => bxgo.disabled)); await shot('boom');
    await p.evaluate(() => { closeT(); openW(); wrsetup() }); await t.run(900); await p.click('#wrcg .bxc >> nth=1'); await t.run(400); await shot('wer');
    console.log(' WER über Rand', await over('#gm9 .bxc'));
    await p.evaluate(() => {
      closeW(); openE(); emMode = 'host'; emIsH = true; emMe = { id: 'a', n: 'Alex' }; emCode = 'ABCD';
      EMH = { code: 'ABCD', host: 'a', pl: [], ph: 'lobby', qi: 0, qs: [], cur: null, win: null, gl: [], tot: {}, hl: 0, tm: [], cfg: { n: 10, c: [] } };
      emAdd('a', 'Alex'); emAdd('b', 'Maximiliane1'); EMH.pl[1].seen = Date.now() + 1e7; emBc()
    }); await t.run(900);
    const em = () => p.evaluate(() => ({ chips: [...eoOpt.querySelectorAll('.bxc')].map(b => b.textContent + (b.classList.contains('on') ? '*' : '')), gesperrt: eoGo.disabled, hinweis: eoLn.textContent }));
    console.log(' EMOJI', JSON.stringify(await em()), 'über Rand', await over('#eoOpt .bxc'));
    await p.evaluate(() => { emCfgCat('Film'); emCfgSet(3) }); await t.run(500); console.log(' EMOJI Film+3', JSON.stringify(await em()));
    await p.evaluate(() => eoGo.scrollIntoView()); await shot('emoji');
    console.log(' Runden gespielt', await p.evaluate(() => { emStartO(); return EMH.qs.length }), 'Fehler', t.errs);
    await t.close();
  }
})();

// Emoji-Raten an einem Handy: Auswahl, Rundenzahl, Ende
(async () => {
  const a = args();
  for (const [w, h] of [[390, 844], [375, 667]]) for (const lang of ['de', 'en']) {
    const t = await open({ lang }), p = t.page; await p.setViewportSize({ width: w, height: h });
    await p.evaluate(() => { openE(); view6('su'); EMP = ['Anna', 'Maximiliane1']; erows(); EMP = ['Anna', 'Maximiliane1']; echk() }); await t.run(900);
    const vor = await p.evaluate(() => ({ gesperrt: ego.disabled, an: document.querySelectorAll('#e-su .bxc.on').length }));
    await p.click('#e-su .bxc >> text=3'); await p.click('#e-su .bxc >> nth=4'); await t.run(400);
    if (a.shot && w == 375 && lang == 'de') await p.screenshot({ path: `${a.shot}/einhandy.png`, scale: 'css' });
    const r = await p.evaluate(() => {
      const gesperrt = ego.disabled; estart(); const k = [], z = [];
      for (let i = 0; i < 6 && gm6.dataset.v == 'pl'; i++) { k.push(EMQ[emCur][0]); z.push(emRc.textContent); if (i == 0) { ewin(1); edone() } else { eflip(); eflip() } }
      return { gesperrt, k, z, view: gm6.dataset.v, ende: document.getElementById('e-le').innerText.replace(/\n+/g, ' | ') };
    });
    const over = await p.evaluate(() => [...document.querySelectorAll('#gm6 #e-le button, #gm6 #e-su .bxc')].filter(e => e.offsetParent && e.scrollWidth > e.clientWidth + 1).length);
    await t.run(600); await p.evaluate(() => emBack());
    console.log(w, lang, 'EIN HANDY', JSON.stringify(vor), JSON.stringify(r), 'über Rand', over, 'zurück', await p.evaluate(() => gm6.dataset.v), 'Fehler', t.errs);
    await t.close();
  }
})();

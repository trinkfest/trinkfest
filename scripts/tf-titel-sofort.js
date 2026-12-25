/* Jedes Spiel zeigt schon beim Öffnen den richtigen Titel (DE und EN, auch nach Sprachwechsel). node scripts/tf-titel-sofort.js */
const { open } = require('./tf-pw');
(async () => {
  const t = await open({ lang: 'de' }), p = t.page;
  const f = await p.evaluate(async () => {
    const w = ms => new Promise(r => setTimeout(r, ms)), bad = [], F = [0, 1, 2, 3, 4, 7, 8, 9, 10, 11, 12, 13].map(i => () => pick(i)).concat([() => openZF(), () => openPP(), () => openWO()]);
    const T = () => { const l = document.querySelector('.gm.on>.foam>.logo'); return l ? l.textContent.trim() + ' | ' + getComputedStyle(l).fontSize : '-' };
    for (const l of ['de', 'en', 'de']) { setLang(l); await w(200); for (const o of F) { document.querySelectorAll('.gm.on,.md.on').forEach(x => x.classList.remove('on')); o(); const a = T(); await w(600); const b = T(); if (a.split(' | ')[0] != b.split(' | ')[0]) bad.push(l + ': ' + a + ' → ' + b) } }
    return bad;
  });
  const e = t.errs; await t.close(); f.forEach(x => console.log('FEHLT ' + x)); if (e.length) console.log(e); console.log(f.length || e.length ? 'FEHLER: ' + (f.length + e.length) : 'ALLES OK'); process.exit(f.length || e.length ? 1 : 0);
})();

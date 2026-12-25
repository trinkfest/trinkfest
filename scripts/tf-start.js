/* Start-Animation (Bier): steigt nur nach oben (kein Zurückspringen) und unten bleibt kein Spalt. node scripts/tf-start.js */
const { open } = require('./tf-pw');
(async () => {
  const t = await open({ init: () => { window.__b = []; const f = () => { const e = document.querySelector('#tfb .bf'); if (e) { const r = e.getBoundingClientRect(); __b.push([r.top, r.bottom - innerHeight]) } requestAnimationFrame(f) }; requestAnimationFrame(f) } });
  const b = await t.page.evaluate(() => __b), e = t.errs; await t.close();
  let back = 0; for (let i = 1; i < b.length; i++) back = Math.max(back, b[i][0] - b[i - 1][0]);
  const gap = Math.max(0, ...b.map(x => -x[1])), top = Math.min(...b.map(x => x[0]));
  console.log(`Bilder ${b.length}, Start oben ${b[0] && b[0][0].toFixed(0)}, höchster Stand ${top.toFixed(1)}, Spalt unten ${gap.toFixed(1)} px, Rücksprung je Bild ${back.toFixed(2)} px`);
  if (e.length) console.log(e); const ok = b.length > 30 && top <= -29 && gap < .1 && back < .1 && !e.length;
  console.log(ok ? 'ALLES OK' : 'FEHLER'); process.exit(ok ? 0 : 1);
})();

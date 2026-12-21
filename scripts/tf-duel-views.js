/* Duell-Ansichten ausserhalb der Minispiele headless ansehen (VS, Erklaerung, Runden-Siegeranzeige).
   node scripts/tf-duel-views.js [--lang en] [--pl 4] [--at 300,700,1200] [--js "code"] [--shot bild.png]
   Ablauf in echter Zeit (CSS-Animationen laufen mit): Duell starten (VS-Animation, Bilder zu den Zeiten --at)
   → Erklaerung Spiel 1 → Erklaerung Spiel 2 (Spiel 1 hat A gewonnen) → Runden-Ergebnis.
   --shot macht EIN Bild mit allen Stationen nebeneinander. Ausgabe sonst: Zahlen (Scrollen, Fehler). */
const { open, args } = require('./tf-pw');
(async () => {
  const a = args(), n = +(a.pl || 2);
  const t = await open({ lang: a.lang, mode: a.mode }), p = t.page, shots = [], info = [];
  const names = ['Anna', 'Ben', 'Clara', 'Dominik', 'Eva', 'Finn', 'Greta', 'Hannes', 'Ida', 'Jonas'].slice(0, n);
  const snap = async (lbl) => {
    const o = await p.evaluate(() => { const v = gm15.dataset.v, e = dlEl(v); return { v, scroll: e ? e.scrollHeight - e.clientHeight : 0, fit: e ? e.className.match(/dlfit\d/g) : null } });
    info.push(lbl + ': Ansicht ' + o.v + ', zu hoch um ' + o.scroll + ' px' + (o.fit ? ', verdichtet ' + o.fit.join(' ') : ''));
    if (a.shot) shots.push({ lbl, b64: (await p.screenshot({ scale: 'css' })).toString('base64') });
  };
  await p.evaluate(() => { const g = document.getElementById('gm15'); g.style.transition = 'none' });
  await p.evaluate(nm => { N = nm; openD(); DLP = nm.slice(); dlStart(); }, names);
  const at = (a.at || '300,700,1200').split(',').map(Number), t0 = Date.now();
  for (const ms of at) { const w = ms - (Date.now() - t0); if (w > 0) await p.waitForTimeout(w); await snap('VS ' + ms + 'ms') }
  /* seit v218 geht es erst mit „Los geht's“ weiter (während der Animation spult v218Go nur vor) */
  await p.waitForFunction(() => { if (gm15.dataset.v != 'ro') return true; v218Go(); return false }, null, { timeout: 8000, polling: 300 });
  if (await p.evaluate(() => gm15.dataset.v == 'tp')) await p.evaluate(() => dlV('gs'));
  await p.waitForTimeout(350); await snap('Erklärung 1 (Flug)'); await p.waitForTimeout(1200); await snap('Erklärung 1');
  await p.evaluate(() => { DLS.res[0] = DLS.a; DLS.gi = 1; dlV('gs') }); await p.waitForTimeout(1500); await snap('Erklärung 2');
  if (a.js) { console.log('js:', JSON.stringify(await p.evaluate(a.js))); await p.waitForTimeout(800); await snap('nach --js') }
  await p.evaluate(() => { DLS.res = [DLS.a, DLS.b, DLS.a]; DLS.gi = 2; dlRound() }); await p.waitForTimeout(1500); await snap('Runden-Sieger');
  console.log(info.join('\n'));
  if (a.shot) {
    const html = '<body style="margin:0;display:flex;gap:6px;background:#222;font:12px sans-serif;color:#fff">' + shots.map(s => `<div><div>${s.lbl}</div><img src="data:image/png;base64,${s.b64}" style="width:195px"></div>`).join('') + '</body>';
    await p.setViewportSize({ width: shots.length * 201, height: 440 }); await p.setContent(html); await p.screenshot({ path: a.shot }); console.log('Bild:', a.shot);
  }
  console.log(t.errs.length ? 'FEHLER: ' + t.errs.slice(0, 5).join(' | ') : 'keine Fehler');
  await t.close();
})();

/* Belastungstest gegen Abstürze (Speicher/CPU), headless Chromium mit CDP.
   npm run -s stress -- [--runden 5] [--duell 1] [--warte 1500]
   Öffnet jede Runde alle Spiele nacheinander, wartet, geht zurück zur Startseite,
   spielt optional ein paar Duell-Minispiele an und misst danach (nach Aufräumen des Speichers):
   JS-Speicher, DOM-Knoten, Ereignis-Listener, laufende Intervalle, rAF-Schleifen, Observer.
   Wächst eine Zahl von Runde zu Runde immer weiter, ist das ein Leck. */
const { open, args } = require('./tf-pw');
(async () => {
  const a = args(), R = +(a.runden || 5), W = +(a.warte || 1500), DU = a.duell != null ? +a.duell : 1;
  const t = await open({ lang: a.lang, init: () => {
    /* Zähler für Timer, rAF und Observer */
    const C = window.__tfc = { iv: new Set(), raf: 0, rafPeak: 0, mo: 0, rafCalls: 0 };
    const si = window.setInterval, ci = window.clearInterval;
    window.setInterval = function (f, ms) { const id = si.apply(this, arguments); C.iv.add(id); return id };
    window.clearInterval = function (id) { C.iv.delete(id); return ci.apply(this, arguments) };
    const r = window.requestAnimationFrame; let pend = new Set();
    window.requestAnimationFrame = function (f) { C.rafCalls++; const id = r.call(window, function (ts) { pend.delete(id); f(ts) }); pend.add(id); return id };
    const car = window.cancelAnimationFrame; window.cancelAnimationFrame = function (id) { pend.delete(id); return car.call(window, id) };
    C.pend = () => pend.size;
    const MO = window.MutationObserver;
    window.MutationObserver = function (cb) { C.mo++; return new MO(cb) }; window.MutationObserver.prototype = MO.prototype;
  } });
  const { page } = t;
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Performance.enable');
  async function messen(label) {
    await cdp.send('HeapProfiler.collectGarbage');
    await page.waitForTimeout(300);
    const m = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value]));
    const c = await page.evaluate(() => { const C = window.__tfc; const a = C.rafCalls; C.rafCalls = 0; return { iv: C.iv.size, rafJeSek: a, mo: C.mo, canvas: document.querySelectorAll('canvas').length, tfov: document.querySelectorAll('.tfov').length, imgs: document.images.length, i18N: typeof i18N != 'undefined' ? i18N.size : -1, adlog: (document.getElementById('adlg') || { innerHTML: '' }).innerHTML.length } });
    const z = { label, heapMB: +(m.JSHeapUsedSize / 1048576).toFixed(1), nodes: m.Nodes, listener: m.JSEventListeners, ...c };
    console.log(JSON.stringify(z)); return z;
  }
  /* rAF-Aufrufe pro Sekunde im Leerlauf auf der Startseite */
  async function leerlauf(label) { await page.evaluate(() => window.__tfc.rafCalls = 0); await page.waitForTimeout(1000); return messen(label) }
  await leerlauf('start');
  const spiele = await page.evaluate(() => {
    const L = []; for (let i = 0; i <= 15; i++) L.push('p' + i);
    if (typeof openZF == 'function') L.push('openZF'); if (typeof openPP == 'function') L.push('openPP');
    return L;
  });
  for (let r = 1; r <= R; r++) {
    for (const s of spiele) {
      await page.evaluate(s => { try { if (s[0] == 'p') pick(+s.slice(1)); else window[s]() } catch (e) { console.error('open ' + s + ': ' + e.message) } }, s);
      await page.waitForTimeout(W);
      /* Spiel starten, wenn es einen „Spiel starten“-Knopf gibt */
      await page.evaluate(() => { const g = document.querySelector('.gm.on'); if (!g) return; const b = [...g.querySelectorAll('button')].find(b => b.offsetParent && /starten|start/i.test(b.textContent)); if (b) try { b.click() } catch (e) { } });
      await page.waitForTimeout(W);
      await page.evaluate(() => { document.querySelectorAll('.tfov').forEach(x => x.remove()); document.querySelectorAll('.md.on').forEach(x => x.classList.remove('on')); const g = document.querySelector('.gm.on'); if (g) { const b = g.querySelector('.foam .sr'); if (b) b.click(); else g.classList.remove('on') } document.querySelectorAll('.gm.on').forEach(g => g.classList.remove('on')) });
      await page.waitForTimeout(300);
    }
    if (DU) {
      for (const id of ['hockey', 'trace', 'circle', 'tug', 'react', 'four']) {
        await page.evaluate(id => { try { N = ['Anna', 'Ben']; openD(); DLP = ['Anna', 'Ben']; dlStart(); DLS.gl = [id, 'ttt', 'tug']; DLS.gi = 0; dlPlay() } catch (e) { console.error('duell ' + id + ': ' + e.message) } }, id);
        await page.waitForTimeout(6000);
        await page.evaluate(() => { document.querySelectorAll('.tfov').forEach(x => x.remove()); document.querySelectorAll('.md.on').forEach(x => x.classList.remove('on')); try { closeD && closeD() } catch (e) { } document.querySelectorAll('.gm.on').forEach(g => g.classList.remove('on')) });
        await page.waitForTimeout(300);
      }
    }
    await leerlauf('runde ' + r);
  }
  console.log(t.errs.length ? 'FEHLER (' + t.errs.length + '): ' + [...new Set(t.errs)].slice(0, 8).join(' | ') : 'keine Fehler');
  await t.close();
})();

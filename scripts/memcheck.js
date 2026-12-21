/* Speicher-Messung: Start + jedes Spiel öffnen/schließen (mehrere Runden).
   npm run -s memcheck [-- --runden 3]
   Misst JS-Speicher, DOM-Knoten, laufende Timer und Bild-Speicher (entpackte Bilder). */
const { open, args } = require('./tf-pw');
const a = args(), RUNDEN = +a.runden || 3;
const MB = b => (b / 1048576).toFixed(1);

(async () => {
  const { page, errs, close } = await open();
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Performance.enable');
  const metr = async () => {
    await cdp.send('HeapProfiler.collectGarbage');
    const m = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(x => [x.name, x.value]));
    const t = await page.evaluate(() => ({ iv: window.__tfIv.size, raf: window.__tfRaf.n, au: document.querySelectorAll('audio,video').length, cv: document.querySelectorAll('canvas').length }));
    return { heap: m.JSHeapUsedSize, nodes: m.Nodes, listeners: m.JSEventListeners, ...t };
  };
  const zeile = (name, m) => console.log(`${name.padEnd(22)} JS ${MB(m.heap).padStart(6)} MB  Knoten ${String(m.nodes).padStart(6)}  Listener ${String(m.listeners).padStart(5)}  Intervalle ${String(m.iv).padStart(3)}  rAF/s ${String(m.raf).padStart(4)}  Canvas ${m.cv}  Audio ${m.au}`);

  // Bilder: wie viel Speicher brauchen sie entpackt (Breite x Höhe x 4)?
  const img = await page.evaluate(async () => {
    const srcs = new Set();
    document.querySelectorAll('img').forEach(i => i.src && srcs.add(i.src));
    for (const s of document.styleSheets) { try { for (const r of s.cssRules) { const b = r.style && r.style.backgroundImage; if (b) (b.match(/url\(["']?([^"')]+)/g) || []).forEach(u => srcs.add(u.replace(/url\(["']?/, ''))) } } catch (e) { } }
    document.querySelectorAll('[style*="url("]').forEach(e => (e.getAttribute('style').match(/url\(["']?([^"')]+)/g) || []).forEach(u => srcs.add(u.replace(/url\(["']?/, ''))));
    let raw = 0, dec = 0, n = 0; const big = [];
    for (const s of srcs) {
      const im = new Image(); im.src = s;
      try { await im.decode() } catch (e) { continue }
      n++; raw += s.length; const d = im.naturalWidth * im.naturalHeight * 4; dec += d;
      big.push([im.naturalWidth + 'x' + im.naturalHeight, d, s.slice(0, 30)]);
    }
    big.sort((x, y) => y[1] - x[1]);
    return { n, raw, dec, top: big.slice(0, 8) };
  });
  console.log(`Bilder: ${img.n} Stück, im Code ${MB(img.raw)} MB, entpackt ${MB(img.dec)} MB`);
  img.top.forEach(t => console.log(`   ${t[0].padEnd(10)} ${MB(t[1])} MB  ${t[2]}`));

  // Timer zählen (Init-Skript wirkt erst ab jetzt -> neu laden)
  await page.addInitScript(() => {
    const iv = window.__tfIv = new Set(), si = setInterval, ci = clearInterval;
    window.setInterval = (...x) => { const id = si(...x); iv.add(id); return id };
    window.clearInterval = id => { iv.delete(id); ci(id) };
    const r = window.__tfRaf = { n: 0, c: 0 }, ra = requestAnimationFrame;
    window.requestAnimationFrame = f => { r.c++; return ra(f) };
    si(() => { r.n = r.c; r.c = 0 }, 1000);
  });
  await page.reload(); await page.waitForTimeout(4500);
  await page.evaluate(() => document.querySelectorAll('.tfov,.md.on').forEach(x => x.remove()));
  const start = await metr(); zeile('Start', start);

  const SPIELE = { 0: 'Circle', 2: 'Pferderennen', 3: 'Old Nick', 4: 'Ass ziehen', 11: 'Zungenbrecher', 10: 'Emoji', 12: 'Sekunden', 7: 'Tick Tac Boom', 9: 'Wer würde eher', 5: 'Kartensaufen', 8: 'Schätzfragen', 1: 'Busfahren', 13: 'Duell', 14: 'Würfelfieber', 15: 'Kartenchaos' };
  let letzte;
  for (let r = 1; r <= RUNDEN; r++) {
    for (const [i, name] of Object.entries(SPIELE)) {
      await page.evaluate(i => { try { pick(+i) } catch (e) { console.error('pick ' + i + ': ' + e.message) } }, i);
      await page.waitForTimeout(1500);
      // Startknopf im Setup drücken, falls vorhanden (Spiel wirklich laufen lassen)
      await page.evaluate(() => {
        const p = [...document.querySelectorAll('[id^=gm].on')].pop(); if (!p) return;
        const b = [...p.querySelectorAll('button,.btn,[onclick]')].find(e => e.offsetParent && /start|los|spielen/i.test(e.textContent + (e.getAttribute('onclick') || '')) && !/online|host|join/i.test(e.getAttribute('onclick') || ''));
        try { b && b.click() } catch (e) { }
      });
      await page.waitForTimeout(2500);
      const im = await metr();
      if (r == 1) zeile('  in ' + name, im);
      // zurück zur Startseite wie mit dem Zurück-Knopf
      await page.evaluate(() => {
        document.querySelectorAll('[id^=gm].on').forEach(p => {
          const b = [...p.querySelectorAll('[onclick]')].find(e => /close|hub\(|back/i.test(e.getAttribute('onclick')));
          try { b ? b.click() : p.classList.remove('on') } catch (e) { p.classList.remove('on') }
          p.classList.remove('on');
        });
        document.querySelectorAll('.tfov,.md.on').forEach(x => x.classList.remove('on'));
      });
      await page.waitForTimeout(500);
    }
    letzte = await metr(); zeile(`Nach Runde ${r}`, letzte);
  }
  // Duell-Minispiele (Canvas/Animationen) je 8 s echt laufen lassen
  const ids = await page.evaluate(() => DLM.map(g => g.id));
  for (const id of ids) {
    await page.evaluate(id => { try { N = ['Anna', 'Ben']; openD(); DLP = ['Anna', 'Ben']; dlStart(); DLS.gl = [id, 'ttt', 'tug']; DLS.gi = 0; dlPlay() } catch (e) { console.error('duell ' + id + ': ' + e.message) } }, id);
    await page.waitForTimeout(8000);
    zeile('  Duell ' + id, await metr());
    await page.evaluate(() => { document.querySelectorAll('[id^=gm].on').forEach(p => p.classList.remove('on')); document.querySelectorAll('.tfov,.md.on').forEach(x => x.classList.remove('on')) });
    await page.waitForTimeout(1500);
  }
  const ende = await metr(); zeile('Nach allen Duellen', ende);
  console.log(`\nZuwachs Duelle: JS +${MB(ende.heap - letzte.heap)} MB, Knoten +${ende.nodes - letzte.nodes}, Intervalle +${ende.iv - letzte.iv}, rAF/s ${ende.raf}`);
  console.log(`\nZuwachs nach ${RUNDEN} Runden: JS +${MB(letzte.heap - start.heap)} MB, Knoten +${letzte.nodes - start.nodes}, Listener +${letzte.listeners - start.listeners}, Intervalle +${letzte.iv - start.iv}, rAF/s ${start.raf} -> ${letzte.raf}`);
  console.log(`Fehler: ${errs.length}`); errs.slice(0, 10).forEach(e => console.log('  ' + e.slice(0, 160)));
  await close();
})();

/* Test „Zufall“ (#gm18): öffnet Glücksrad bzw. Choose und misst Kopfzeile, Umschalter, Überschneidungen mit dem Zurück-Knopf.
   node scripts/tf-zufall-kopf.js [--mode w|p] [--lang en] [--pick] [--shot x.png]
   --pick: Choose mit 3 Fingern durchspielen, misst Text über dem Gewinner und wann der Punkt verschwindet. */
const { open, args } = require('./tf-pw.js');
(async () => {
  const a = args(), m = a.mode || 'w';
  const { page, errs, run, close } = await open({ lang: a.lang, clock: !a.real });
  await page.evaluate(m => { localStorage.setItem('tf_zf_m', m); openZF() }, m);
  await run(800);
  await page.evaluate(m => { const b = document.querySelector('#zfMg [data-m="' + m + '"]'); if (b) b.click(); zfStart() }, m);
  await run(900);
  const r = await page.evaluate(() => {
    const gm = document.querySelector('#gm18'), R = e => { if (!e || !e.offsetWidth) return null; const b = e.getBoundingClientRect(); return [Math.round(b.left), Math.round(b.top), Math.round(b.right), Math.round(b.bottom)] };
    const vis = e => e && e.offsetWidth && getComputedStyle(e).visibility != 'hidden' && +getComputedStyle(e).opacity > 0.05;
    const back = gm.querySelector('.foam .sr'), logo = gm.querySelector('#zfLogo'), qm = gm.querySelector('.foam .qm'), rt = gm.querySelector('#zfRt');
    const hit = (x, y) => { const b = R(x), c = R(y); return b && c && b[0] < c[2] && c[0] < b[2] && b[1] < c[3] && c[1] < b[3] };
    const bb = R(back), over = [];
    gm.querySelectorAll('#zfSt *').forEach(e => { if (vis(e) && e.children.length == 0 && hit(e, back)) over.push((typeof e.className=="string"&&e.className)||e.tagName) });
    const sg = [...gm.querySelectorAll('.zfsg button')].map(b => { const t = document.createRange(); t.selectNodeContents(b); const tr = t.getBoundingClientRect(), br = b.getBoundingClientRect(); return { t: b.textContent, links: Math.round(tr.left - br.left), rechts: Math.round(br.right - tr.right) } });
    return { zurueck: bb, logo: vis(logo) ? R(logo) : 'weg', frage: vis(qm) ? R(qm) : 'weg', drehen: vis(rt) ? R(rt) : 'weg', umschalter: R(gm.querySelector('.zfsg')), buttons: sg, stage: R(gm.querySelector('#zfSt')), ueberZurueck: over.slice(0, 8), kopfUeberlappt: [['Umschalter', gm.querySelector('.foam .zfsrc')], ['Drehen', vis(rt) ? rt : null]].filter(([n, e]) => e && (hit(e, back) || (e != rt && vis(rt) && hit(e, rt)))).map(x => x[0]), textPasst: [...gm.querySelectorAll('.zfsg button')].every(b => b.scrollWidth <= b.clientWidth + 1) };
  });
  console.log(JSON.stringify(r));
  if (a.pick) {
    const p = await page.$('#zfPk'), b = await p.boundingBox();
    const cdp = await page.context().newCDPSession(page);
    const pts = [[.3, .4], [.7, .4], [.5, .75]].map(([x, y], i) => ({ x: b.x + b.width * x, y: b.y + b.height * y, id: i }));
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pts });
    await run(5200);
    const s1 = await page.evaluate(() => ({ text: (document.querySelector('.zfwl') || {}).textContent || '', cnt: document.querySelector('#zfCnt').textContent, punkte: document.querySelectorAll('#zfPk .zff:not(.out)').length }));
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await run(2000);
    const s2 = await page.evaluate(() => ({ punkte: document.querySelectorAll('#zfPk .zff:not(.out)').length }));
    await run(1500);
    const s3 = await page.evaluate(() => ({ punkte: document.querySelectorAll('#zfPk .zff:not(.out)').length }));
    console.log('nach Auswahl:', JSON.stringify(s1), '| +2 s:', JSON.stringify(s2), '| +3,5 s:', JSON.stringify(s3));
  }
  if (a.shot) { await run(1200); await page.screenshot({ path: a.shot, scale: 'css' }) }
  console.log('Fehler:', errs.length ? errs : 'keine');
  await close();
})();

/* Flaggen/Hauptstädte headless prüfen: Phasen Frage → „Ich wusste es“ → Ergebnis, mit Maßen statt Bildern.
   npm run -s node scripts/tf-quiz.js -- [flag|cap] [--lang en] [--who 0|1] [--btn skip|same] [--land AE] [--shot ordner]
   Gibt pro Phase die Rechtecke (x,y,b,w,h im 390x844-Raum) der wichtigen Teile aus und meldet Überlappungen. */
const { open, args } = require('./tf-pw');
(async () => {
  const a = args(), id = a._[0] || 'flag', who = +(a.who || 0), dir = a.shot;
  const t = await open({ clock: true, lang: a.lang });
  if (a.land) await t.page.evaluate(l => { const k = CTY.filter(c => c.i == l); if (k.length) CTY.splice(0, CTY.length, ...k) }, a.land);
  await t.page.evaluate(id => { N = ['Anna', 'Ben']; openD(); DLP = ['Anna', 'Ben']; dlStart(); DLS.gl = [id, 'ttt', 'tug']; DLS.gi = 0; dlPlay() }, id);
  for (let s = 0; s < 4; s++) await t.run(1000);
  const click = q => t.page.evaluate(q => { const e = document.querySelector(q); if (e) e.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); return !!e }, q);
  const measure = async () => { await t.page.waitForTimeout(1300); return t.page.evaluate(() => {
    const R = e => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.bottom), Math.round(r.width), Math.round(r.height)] };
    const vis = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility != 'hidden' };
    const dar = document.querySelector('#d-pl .dar'), o = { dar: R(dar) };
    const sel = { zurueck: '.dlbk', flagge: '.dqf', haupt: '.dqc', name: '.dqa', stand: '.dsco', knopf: '#d-pl button:not(.dlbk)', text: '.dnt,.dqw' };
    const parts = [];
    for (const [k, q] of Object.entries(sel)) dar.querySelectorAll(q).forEach(e => { if (!vis(e)) return; const r = R(e); (o[k] = o[k] || []).push(r.concat((e.innerText || '').replace(/\s+/g, ' ').trim().slice(0, 18))); parts.push([k + ':' + (e.innerText || '').trim().slice(0, 12), e.getBoundingClientRect()]) });
    const ov = [];
    for (let i = 0; i < parts.length; i++) for (let j = i + 1; j < parts.length; j++) {
      const [n1, r1] = parts[i], [n2, r2] = parts[j];
      const x = Math.min(r1.right, r2.right) - Math.max(r1.left, r2.left), y = Math.min(r1.bottom, r2.bottom) - Math.max(r1.top, r2.top);
      if (x > 1 && y > 1 && !(n1.startsWith('knopf') && n2.startsWith('knopf') && r1.left == r2.left && r1.top == r2.top)) ov.push(n1 + ' × ' + n2);
    }
    o.ueberlappt = ov;
    const r = dar.getBoundingClientRect(); o.mitteY = Math.round((r.top + r.bottom) / 2); o.mitteX = Math.round((r.left + r.right) / 2);
    return o;
  }) };
  const shot = async n => { if (dir) await t.page.screenshot({ path: dir + '/' + id + '-' + n + '.png', scale: 'css' }) };
  await click('[data-q=rdy][data-p="0"]'); await click('[data-q=rdy][data-p="1"]');
  for (let s = 0; s < 4; s++) await t.run(1000);
  console.log('FRAGE', JSON.stringify(await measure())); await shot('1-frage');
  if (a.btn) {
    console.log('Knopf', a.btn, await click(`[data-q=${a.btn}]`)); await t.run(400);
    console.log('ERGEBNIS', JSON.stringify(await measure())); await shot('3-ergebnis');
  } else {
    await click(`[data-q=know][data-p="${who}"]`); await t.run(400);
    console.log('PRUEFEN', JSON.stringify(await measure())); await shot('2-pruefen');
    await click(`[data-q=yes][data-p="${who}"]`); await t.run(400);
    console.log('ERGEBNIS', JSON.stringify(await measure())); await shot('3-ergebnis');
  }
  await t.run(3000);
  console.log('WEITER', JSON.stringify(await t.page.evaluate(() => (document.querySelector('#d-pl .dar') || {}).innerText?.replace(/\s+/g, ' ').slice(0, 120))));
  console.log(t.errs.length ? 'FEHLER: ' + t.errs.slice(0, 5).join(' | ') : 'keine Fehler');
  await t.close();
})();

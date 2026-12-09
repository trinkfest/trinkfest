/* Pferderennen online (v168) ohne Server testen: zwei Browser (Host + Gast) werden direkt verbunden,
   dazu ein Testspieler (Bot). Spielt Lobby → Einsätze → Rennen bis zum Ziel und vergleicht beide Handys.
   npm run -s horse-online [-- --lang en] [--shot-dir ordner] */
const { open, args } = require('./tf-pw');
(async () => {
  const a = args(), A = await open({ lang: a.lang }), B = await open({ lang: a.lang });
  const pages = [A.page, B.page];
  /* Brücke: was ein Handy sendet, kommt beim anderen an */
  for (let i = 0; i < 2; i++) {
    const other = pages[1 - i];
    await pages[i].exposeFunction('hrBridge', s => other.evaluate(s => {
      const d = JSON.parse(s), H = window.HR168; if (!H.me || d.f === H.me.id) return;
      if (H.isH) H.msg(d); else if (d.k == 'st' && d.code == H.code) H.got(d);
    }, s).catch(() => { }));
  }
  const net = () => ({ send: d => window.hrBridge(JSON.stringify(d)), close: () => { } });
  await A.page.evaluate(n => { openR(); document.getElementById('hrOnB').click(); HR168.begin('host', 'TEST', 'Timon', (0, eval)('(' + n + ')')()) }, net.toString());
  await B.page.evaluate(n => { openR(); HR168.begin('join', 'TEST', 'Lea', (0, eval)('(' + n + ')')()) }, net.toString());
  await A.page.waitForTimeout(2500);
  const lob = await pages.map(p => p.evaluate(() => [gm2.dataset.v, document.getElementById('hrPl').children.length].join(' ')));
  console.log('Lobby (Host, Gast):', await Promise.all(lob));
  await A.page.click('#hrBot'); await A.page.click('#hrGo'); await A.page.waitForTimeout(400);
  await B.page.click('#hrSu [data-s="2"]'); await B.page.click('#hrP'); await B.page.click('#hrP'); await B.page.click('#hrRdy');
  await A.page.click('#hrRdy'); await A.page.waitForTimeout(500);
  console.log('Einsätze Host:', await A.page.evaluate(() => [gm2.dataset.v, document.getElementById('hrStart').disabled, document.getElementById('hrBl').innerText.replace(/\n+/g, ' | ')].join(' · ')));
  if (a['shot-dir']) await B.page.screenshot({ path: a['shot-dir'] + '/bet.png', scale: 'css' });
  await A.page.click('#hrStart'); await A.page.waitForTimeout(500);
  let n = 0, shot = false;
  for (; n < 120; n++) {
    const st = await Promise.all(pages.map(p => p.evaluate(() => [gm2.dataset.v, gm2.classList.contains('hrmy')])));
    if (st.every(x => x[0] == 'en')) break;
    for (let i = 0; i < 2; i++) if (st[i][1]) await pages[i].evaluate(() => document.getElementById('pile').click());
    if (n == 8 && a['shot-dir'] && !shot) { shot = true; await B.page.screenshot({ path: a['shot-dir'] + '/race.png', scale: 'css' }) }
    await A.page.waitForTimeout(700);
  }
  const res = await Promise.all(pages.map(p => p.evaluate(() => ({ v: gm2.dataset.v, pos: rpos.join(','), win: document.getElementById('rwn').textContent, cards: HR168.ap, sc: (gm2.querySelector(':scope>.vw.on') || {}).scrollHeight - (gm2.querySelector(':scope>.vw.on') || {}).clientHeight }))));
  console.log('Ende Host:', JSON.stringify(res[0])); console.log('Ende Gast:', JSON.stringify(res[1]));
  console.log(res[0].pos == res[1].pos && res[0].win == res[1].win && res[0].v == 'en' ? 'GLEICH ✓' : 'UNTERSCHIED ✗', 'Runden:', n);
  if (a['shot-dir']) await B.page.screenshot({ path: a['shot-dir'] + '/end.png', scale: 'css' });
  /* Neue Runde */
  await A.page.click('#hrEn [data-a="again"]'); await A.page.waitForTimeout(2500);
  console.log('Neue Runde:', await Promise.all(pages.map(p => p.evaluate(() => gm2.dataset.v + ' ' + HR168.my.r))));
  console.log('Fehler Host:', A.errs.length, A.errs.slice(0, 3), 'Gast:', B.errs.length, B.errs.slice(0, 3));
  await A.close(); await B.close();
})();

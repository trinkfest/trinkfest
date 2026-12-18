/* Block 45: Old Nick (nach "Weiterspielen" nach jeder richtigen Karte fragen) + Ass ziehen (Rand fürs Leuchten).
   node scripts/tf-b45.js [--shot ordner] */
const { open, args } = require('./tf-pw');
const NAMES = ['Maximilian-Alexander', 'Christina-Sophie', 'Cem', 'Dana'];
(async () => {
  const a = args();
  let bad = 0;
  const check = (ok, what) => { if (!ok) bad++; console.log((ok ? 'ok    ' : 'FEHLER ') + what) };
  for (const lang of ['de', 'en']) for (const [w, h] of [[390, 844], [375, 667]]) {
    console.log('==', lang, w + 'x' + h);
    const t = await open({ lang }), p = t.page;
    await p.setViewportSize({ width: w, height: h });
    await p.evaluate(n => { PLY.length = 0; PLY.push(...n); gm3.classList.add('on'); BP = n.slice(); bstart() }, NAMES);
    await t.run(1200);
    const st = () => p.evaluate(() => ({ bph, bstreak, wer: BP[bcur], txt: bctr.innerText.replace(/\n+/g, ' | '), rm: brm.innerText,
      /* Schrift ragt über Knopf/Kachel hinaus */
      over: [...document.querySelectorAll('#gm3 button, #gm3 #bch .ch, #gm3 .nn2')].filter(e => e.offsetParent && e.scrollWidth > e.clientWidth + 1).map(e => e.innerText) }));
    const card = async right => {
      await p.evaluate(ok => {
        document.querySelector('#gm3 .sc.act').click(); const [A, B] = bnb(), c = bdeck[bt];
        if (A >= 0 && B >= 0) { bdeck[A].v = 2; bdeck[B].v = 14; c.v = ok ? 8 : 2; bguess('in') }
        else { bdeck[A >= 0 ? A : B].v = 5; c.v = ok ? 9 : 3; bguess('h') }
      }, right);
      await t.run(900);
      return st();
    };
    const tap = async sel => { await p.click(sel, { force: true }); await t.run(500); return st() };
    let s;
    await card(true); s = await card(true); check(s.bph == 'pick' && /2\/3/.test(s.txt), 'nach 2 Karten noch keine Frage: ' + s.txt);
    s = await card(true); check(s.bph == 'hold', 'nach 3 Karten Abgeben/Weiterspielen: ' + s.txt);
    const who = s.wer;
    for (let n = 4; n <= 6; n++) {
      s = await tap('#gm3 .v184go'); check(s.bph == 'pick' && s.wer == who && s.txt.includes((n - 1) + ' ✓') && !s.txt.includes('/'), 'weiterspielen: ' + s.txt);
      s = await card(true); check(s.bph == 'hold' && s.wer == who && s.bstreak == n && s.txt.includes(n + ' ✓') && s.rm.includes(String(n)), `Karte ${n} -> wieder Frage: ${s.txt} / ${s.rm}`);
      check(!s.over.length, 'Schrift in den Kacheln ' + JSON.stringify(s.over));
      if (a.shot && n == 4) await p.screenshot({ path: `${a.shot}/nick-${lang}-${w}.png`, scale: 'css' });
    }
    s = await tap('#gm3 #bctr .bt2'); check(s.bph == 'pick' && s.wer != who && s.bstreak == 0, 'Abgeben -> nächster Spieler: ' + s.txt);
    s = await card(true); check(s.bph == 'pick' && /1\/3/.test(s.txt), 'nächster Spieler braucht wieder 3: ' + s.txt);
    await card(true); await card(true); await tap('#gm3 .v184go');
    s = await card(false); check(s.bph != 'hold', 'falsche Karte nach Weiterspielen -> Trink-Fenster');
    await tap('#b3b');
    s = await card(true); check(s.bph == 'pick' && /1\/3/.test(s.txt), 'nach Fehler wieder 1/3: ' + s.txt);

    /* Ass ziehen */
    for (const n of [4, 10, 16]) {
      await p.evaluate(([names, n]) => {
        document.querySelectorAll('.gm,.md').forEach(x => x.classList.remove('on'));
        PLY.length = 0; PLY.push(...Array.from({ length: n }, (_, i) => names[i] || 'Spieler ' + (i + 1)));
        gm4.classList.add('on'); AP = PLY.slice(); astart();
      }, [NAMES, n]);
      await t.run(800);
      await p.evaluate(() => { adk.push({ s: 0, v: 13 }); adraw() });
      await t.run(1500);
      const r = await p.evaluate(() => {
        const R = e => e.getBoundingClientRect(), pl = document.getElementById('a-pl');
        return { links: Math.round(R(apk).left), rechts: Math.round(innerWidth - R(adc).right), breit: Math.round(R(apk).width), scroll: pl.scrollHeight - pl.clientHeight,
          over: [...document.querySelectorAll('#gm4 #ach .ch, #gm4 #atn b')].filter(e => e.scrollWidth > e.clientWidth + 1).length };
      });
      check(r.links >= 24 && r.rechts >= 24 && r.scroll <= 1 && !r.over, `Ass ${n} Spieler: ${JSON.stringify(r)}`);
      if (a.shot && n == 16) await p.screenshot({ path: `${a.shot}/ass-${lang}-${w}.png`, scale: 'css' });
    }
    check(!t.errs.length, 'Konsole ' + t.errs.join(' | '));
    await t.close();
  }
  console.log(bad ? bad + ' Fehler' : 'Alles ok');
  process.exit(bad ? 1 : 0);
})();

/* Block 43 (v192): Schätzfragen auf einem Handy + Busfahren-Sperre.
   node scripts/tf-b43.js [--shot ordner]  – 390×844 und 375×667, DE/EN, lange Namen. */
const { open, args } = require('./tf-pw');
const NAMES = ['Maximiliane-Sophie', 'Bartholomäus', 'Wolfgangamadeus', 'Jo'];

/* Text, der über den Rand seiner Kachel / seines Knopfs ragt */
const spill = sel => {
  const out = [];
  document.querySelectorAll(sel).forEach(el => {
    if (!el.offsetParent) return;
    const r = el.getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(el);
    const t = g.getBoundingClientRect();
    if (el.scrollWidth > el.clientWidth + 1 || t.left < r.left - 1 || t.right > r.right + 1) out.push(el.textContent.slice(0, 40));
  });
  return out;
};

(async () => {
  const a = args();
  let bad = 0;
  const ok = (c, txt) => { if (!c) { bad++; console.log('  FEHLT:', txt) } };
  for (const [w, h] of [[390, 844], [375, 667]]) for (const lang of ['de', 'en']) {
    const t = await open({ lang, clock: true }), p = t.page, tag = `${w}x${h}-${lang}`;
    console.log(tag);
    await p.setViewportSize({ width: w, height: h });
    await p.evaluate(n => { PLY = n.slice(); PLC = n.map(() => -1); plSave(); window.dispatchEvent(new Event('resize')); openQ() }, NAMES);
    await t.run(1500);
    await p.click('#q-su button[onclick="sqLcOpen()"]');
    await t.run(1200);

    /* --- Schätzfragen --- */
    const s = await p.evaluate(() => ({
      v: gm13.dataset.v, pl: SQH.pl.map(x => x.n), chips: getComputedStyle(sqPl).display,
      head: [...document.querySelectorAll('#q-lb>.bxh')].map(e => getComputedStyle(e).display),
      btn: v192pl.innerText.replace(/\s+/g, ' '), leave: document.querySelector('#q-lb>button.bt.g').innerText,
      blue: getComputedStyle(sqOpt.querySelector('.bxcg:not(.ctg) .bxc.on')).borderColor,
      cat: getComputedStyle(sqOpt.querySelector('.ctg .bxc.on')).borderColor,
      go: sqGo.disabled, order: v192pl.getBoundingClientRect().top < sqOpt.getBoundingClientRect().top
    }));
    ok(s.v == 'lb', 'direkt in der Lobby, ist ' + s.v);
    ok(s.chips == 'none' && s.head.every(d => d == 'none'), 'alte Namens-Chips versteckt');
    ok(/4/.test(s.btn) && s.order, 'Spieler-Knopf oben: ' + s.btn);
    ok(s.pl.length == 4, 'Spieler ' + s.pl);
    ok(s.blue == s.cat && /79, 195, 255/.test(s.blue), 'Anzahl blau: ' + s.blue);
    ok(!s.go, 'Start aktiv');
    ok(lang == 'en' ? s.leave == 'Back' : s.leave == 'Zurück', 'Knopf unten: ' + s.leave);
    ok(!(await p.evaluate(spill, '#gm13 .bt,#gm13 .bxc,#gm13 .plb')).length, 'Text ragt raus (Lobby)');
    if (a.shot) await p.screenshot({ path: `${a.shot}/sq-${tag}.png`, scale: 'css' });

    /* Auswahl ändern, Spieler ändern, Auswahl bleibt */
    await p.click('#sqOpt button[onclick="sqCfgSet(\'n\',5)"]');
    await p.click('#v192pl .plb');
    await t.run(600);
    await p.click('#pxm [data-px=add]');
    await p.evaluate(() => plxClose());
    await t.run(600);
    const s2 = await p.evaluate(() => ({ v: gm13.dataset.v, n: SQH.pl.length, c: SQH.cfg.n, btn: v192pl.innerText.replace(/\s+/g, ' '), on: sqOpt.querySelector('.bxcg .bxc.on').textContent }));
    ok(s2.v == 'lb' && s2.n == 5 && /5/.test(s2.btn) && s2.c == 5 && s2.on == '5', 'nach Spielerliste: ' + JSON.stringify(s2));

    /* Zurück → Vorseite, nochmal rein */
    await p.click('#q-lb>button.bt.g'); await t.run(600);
    ok((await p.evaluate(() => gm13.dataset.v + sqMode)) == 'su', 'Zurück-Knopf → Vorseite');
    await p.click('#q-su button[onclick="sqLcOpen()"]'); await t.run(600);
    await p.click('#gm13 .foam .sr:not(.qm)'); await t.run(600);
    ok((await p.evaluate(() => gm13.dataset.v)) == 'su', 'Pfeil oben → Vorseite');
    await p.click('#q-su button[onclick="sqLcOpen()"]'); await t.run(600);
    await p.click('#sqGo'); await t.run(600);
    ok((await p.evaluate(() => gm13.dataset.v + '/' + SQH.qs.length + '/' + SQH.pl.length)) == 'hd/10/5', 'Spiel startet');

    /* Online/Solo-Lobby unverändert */
    await p.evaluate(() => { sqStop(); view13('su'); sqNm.value = 'Timon'; sqSolo() }); await t.run(600);
    const s3 = await p.evaluate(() => [getComputedStyle(sqPl).display, getComputedStyle(v192pl).display, document.querySelector('#q-lb>button.bt.g').innerText]);
    ok(s3[0] != 'none' && s3[1] == 'none' && s3[2] == (lang == 'en' ? 'Leave room' : 'Raum verlassen'), 'Solo-Lobby: ' + s3);

    /* --- Busfahren --- */
    await p.evaluate(() => { sqStop(); gm13.classList.remove('on'); openBus(); bnNm.value = 'Timon'; bpSolo() });
    await t.run(600);
    await p.evaluate(() => { bpStartO(); BPH.pl.forEach(x => x.rdy = true); bpPyStart() });
    await t.run(1200);
    const btn = () => p.evaluate(() => { const b = bnP.querySelector('button[onclick="bpNextCard()"]'); return { pn: BPH.pn, dis: b.disabled, lk: b.classList.contains('v192lk'), n: b.dataset.v192 || '', txt: b.textContent } });
    const free = () => p.evaluate(() => { BPH.pl.forEach(x => { x.g = 0; x.q = [] }); bnGv.classList.remove('on'); bnDr.classList.remove('on'); bpBc() });
    let b = await btn();
    ok(!b.dis && !b.lk && b.pn == 0, 'vor der ersten Karte frei: ' + JSON.stringify(b));
    await p.evaluate(() => bpNextCard()); await t.run(100);
    const seen = [];
    for (let i = 0; i < 5; i++) {
      b = await btn(); seen.push(b.n);
      ok(b.dis && b.lk, 'gesperrt bei ' + i + ' s: ' + JSON.stringify(b));
      if (i == 1) {
        await free(); await p.evaluate(() => bpNextCard()); await t.run(50);
        ok((await btn()).pn == 1, 'während der Sperre keine neue Karte');
        ok(!(await p.evaluate(spill, '#gm14 #bnP>.bt')).length, 'Text ragt raus (Knopf)');
        if (a.shot) { await p.evaluate(() => bnP.querySelector('button[onclick="bpNextCard()"]').scrollIntoView({ block: 'center' })); await p.screenshot({ path: `${a.shot}/bus-${tag}.png`, scale: 'css' }) }
      }
      await t.run(1000);
    }
    ok(seen.join('') == '54321', 'Countdown ' + seen.join(','));
    await free(); await t.run(300);
    b = await btn(); ok(!b.dis && !b.lk && !b.n, 'nach 5 s wieder frei: ' + JSON.stringify(b));
    await p.evaluate(() => bnP.querySelector('button[onclick="bpNextCard()"]').click()); await t.run(100);
    b = await btn(); ok(b.pn == 2 && b.n == '5', 'zweite Karte sperrt wieder: ' + JSON.stringify(b));
    /* offene Schlücke: nach der Sperre weiter gesperrt */
    await p.evaluate(() => { BPH.pl[0].g = 2; bpBc() }); await t.run(5300);
    await p.evaluate(() => bnGv.classList.remove('on'));
    b = await btn(); ok(b.dis && !b.lk, 'offene Schlücke halten die Sperre: ' + JSON.stringify(b));
    /* nach Karte 10: „Busfahrer ermitteln“ ebenfalls erst nach 5 s */
    await free(); await p.evaluate(() => { BPH.pn = 9; bpBc() }); await free(); await p.evaluate(() => bpNextCard()); await t.run(100);
    b = await btn(); ok(b.pn == 10 && b.n == '5', 'nach Karte 10 gesperrt: ' + JSON.stringify(b));
    await free(); await p.evaluate(() => bpNextCard()); await t.run(100);
    ok((await p.evaluate(() => BPH.ph)) == 'pyr', 'Busfahrer erst nach der Sperre');
    await t.run(5200); await free(); await p.evaluate(() => bpNextCard()); await t.run(100);
    ok((await p.evaluate(() => BPH.ph)) != 'pyr', 'danach Busfahrer');

    ok(!t.errs.length, 'Konsole: ' + t.errs.slice(0, 3));
    await t.close();
  }
  console.log(bad ? bad + ' Fehler' : 'Alles ok');
  process.exit(bad ? 1 : 0);
})();

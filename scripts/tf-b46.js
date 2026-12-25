/* Block 46: Blinzel-Verbot + Wett-Bildschirm. 390x844 und 375x667, DE/EN, lange Namen.
   node scripts/tf-b46.js [bild-ordner]   (Ausgabe: Zahlen; mit Ordner auch Bilder von 390x844 DE) */
const { open } = require('./tf-pw');
const out = process.argv[2];
(async () => {
  let fail = 0;
  for (const [vw, vh] of [[390, 844], [375, 667]]) for (const lang of ['de', 'en']) for (const [n, names] of [[2, ['Anna', 'Ben']], [4, ['Maximilian-Alexander', 'Ben', 'Clara', 'David']], [10, Array.from({ length: 10 }, (_, i) => 'Christopher ' + (i + 1))]]) {
    const t = await open({ clock: true, lang }), p = t.page, tag = `${vw}x${vh} ${lang} ${n}`;
    await p.setViewportSize({ width: vw, height: vh });
    const shot = async name => { if (out && vw == 390 && lang == 'de' && n == 4) await p.screenshot({ path: `${out}/${name}.png`, scale: 'css' }) };
    /* Text ragt aus seinem Knopf / seiner Kachel? */
    const over = sel => p.evaluate(sel => [...document.querySelectorAll(sel)].filter(e => e.offsetParent && (e.scrollWidth > e.clientWidth + 1)).map(e => e.textContent.slice(0, 30)), sel);
    const check = (c, m) => { if (!c) { fail++; console.log('FEHLT', tag, m) } };
    await p.evaluate(names => { N = names; openD(); }, names); await t.run(600);
    /* Übersicht: 17 Spiele, ohne Scrollen, Erklärung */
    await p.evaluate(() => dlGames()); await t.run(900);
    const pop = await p.evaluate(() => { const b = document.querySelector('#dgPop .dgb'); const ids = [...b.querySelectorAll('.dgt')].map(x => x.dataset.g); return { n: ids.length, after: ids[ids.indexOf('blink') - 1], scroll: b.scrollHeight - b.clientHeight } });
    check(pop.n == 17 && pop.after == 'arm' && pop.scroll <= 1, 'Übersicht ' + JSON.stringify(pop));
    let o = await over('#dgPop .dgt small'); check(!o.length, 'Kachelname ragt raus: ' + o);
    await shot('pop');
    await p.evaluate(() => dlGameInfo('blink')); await t.run(600);
    check(await p.evaluate(() => /3 (Schlücke|sips)/.test(document.querySelector('.dgi').innerText) && /(In echt|For real)/.test(document.querySelector('.dgi').innerText)), 'Erklärung');
    await shot('info');
    /* Wett-Bildschirm */
    await p.evaluate(names => { dlPopClose(); DLP = names.slice(); dlStart(); DLS.gl = ['blink', 'ttt', 'tug']; DLS.gi = 0; dlV(dlBettors().length ? 'tp' : 'gs') }, names); await t.run(900);
    if (n > 2) {
      await p.evaluate(() => dlBettors().forEach(i => dlTip(i, DLS.a))); await t.run(600);
      const g = await p.evaluate(() => { const e = document.getElementById('d-tp'), r = x => e.querySelector(x).getBoundingClientRect(), E = e.getBoundingClientRect(), b = r('#dlTpGo'); return { gap: Math.round(r('h3').top - r('.dbm').bottom), unten: Math.round(E.bottom - b.bottom), seite: Math.round(b.left - E.left), scroll: e.scrollHeight - e.clientHeight, k: E.width / e.offsetWidth, anim: getComputedStyle(e.querySelector('#dlTpGo'), '::before').animationName } });
      /* Leuchten reicht höchstens 20 px (unten) / 17 px (Seite) im 280er-Raum */
      check(g.gap >= 0 && g.gap < 30 && g.unten >= 20 * g.k - 1 && g.seite >= 17 * g.k - 1 && g.scroll <= 1 && g.anim == 'v225o' /* seit v225 liegt das Leuchten auf ::before */, 'Wetten ' + JSON.stringify(g));
      if (n == 4 && lang == 'de') console.log(tag, 'Wetten', JSON.stringify(g));
      o = await over('#d-tp .dsb, #d-tp .dxh b, #d-tp h3, #d-tp .bt'); check(!o.length, 'Wetten Text ragt raus: ' + o);
      await shot('tp');
      await p.evaluate(() => dlV('gs')); await t.run(1800);
    }
    o = await over('#d-gs .v160big>b, #d-gs .v160t small, #d-gs .v160t b'); check(!o.length, 'Erklärseite Text ragt raus: ' + o);
    await shot('gs');
    /* Spielen: Bereit, Countdown, Verlierer antippen */
    await p.evaluate(() => dlPlay()); await t.run(800);
    const tap = s => p.evaluate(s => document.querySelectorAll(s).forEach(e => e.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))), s);
    await shot('ready');
    await tap('#d-pl [data-r]'); await t.run(5000);
    await tap('#d-pl [data-l]'); /* zu früh wäre gesperrt – hier schon nach 1 s */
    await t.run(100);
    let st = await p.evaluate(() => ({ res: DLS.res[0], a: DLS.a, b: DLS.b }));
    if (st.res == null) { await t.run(1500); await shot('go'); o = await over('#d-pl .dxr button, #d-pl .dirp h4, #d-pl .dxq'); check(!o.length, 'Spiel Text ragt raus: ' + o); await p.evaluate(() => document.querySelector(`#d-pl [data-l="${DLS.a}"]`).dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))); await t.run(900); st = await p.evaluate(() => ({ res: DLS.res[0], a: DLS.a, b: DLS.b })) }
    check(st.res == st.b, 'Verlierer a -> Sieger b ' + JSON.stringify(st));
    check(await p.evaluate(() => /(Geblinzelt|You blinked)/.test(document.querySelector('#d-pl .dxr3 .rh.l').innerText)), 'Ergebnistext');
    await shot('res');
    /* Runde zu Ende: a verliert nur Blinzeln (= 3), b verliert zwei (= 4) */
    const rs = await p.evaluate(() => { DLS.res = [DLS.b, DLS.a, DLS.a]; DLS.gi = 3; dlRound(); const a = DLS.a, b = DLS.b; return { a: DLS.st[a].dr, b: DLS.st[b].dr, tip: DLS.tipRes.map(x => x.n), em: [...document.querySelectorAll('#d-rs .rbd em')].map(x => x.textContent) } });
    check(rs.a == 3 && rs.b == 4 && rs.tip.every(x => x == 0 || x == 3), 'Wertung ' + JSON.stringify(rs));
    check(/3 (Schlücke|sips)/.test(rs.em[0]), 'Anzeige ' + rs.em);
    if (n == 4 && vw == 390) console.log(tag, 'Wertung', JSON.stringify(rs));
    /* Verlierer des Blinzelns gewinnt nicht: falsche Tipper trinken dessen Summe */
    const rs2 = await p.evaluate(() => { dlNext(); DLS.gl = ['blink', 'ttt', 'tug']; const a = DLS.a, b = DLS.b; DLS.res = [a, a, b]; DLS.gi = 3; DLS.tips = {}; dlBettors().forEach(i => DLS.tips[i] = b); dlRound(); return { sp: [DLS.rr.sp[a], DLS.rr.sp[b]], tip: DLS.tipRes.map(x => x.n) } });
    check(rs2.sp[0] == 2 && rs2.sp[1] == 5 && rs2.tip.every(x => x == 5), 'Wertung 2 ' + JSON.stringify(rs2));
    check(!t.errs.length, 'Konsole: ' + t.errs.slice(0, 3));
    await t.close();
  }
  console.log(fail ? fail + ' Fehler' : 'alles ok (12 Läufe)');
})();

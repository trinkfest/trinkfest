/* Test für das Spiel „Zufall“ (#gm18, Block 48 / v197, seit v199 ohne Slot/Trinken, seit v203 ohne Leiste/Knöpfe: Rad antippen; v214: Umschalter oben in der Kopfzeile, kein „Du bist dran!“).
   Öffnet die Kachel auf der Startseite, spielt Glücksrad (Spieler + eigene Felder) und Choose
   (Choose mit simulierten Mehrfach-Touches über CDP) und misst „Schrift über Kachelrand“ wie tf-textrand.js.
   npm run -s test-zufall [-- --only 390 --lang de --mode normal --shot pfad.png] */
const { open, args } = require('./tf-pw');
const fs = require('fs'), path = require('path');
const a = args();
const SIZES = [[390, 844], [375, 667]].filter(s => !a.only || s[0] == +a.only);
const LANGS = a.lang ? [a.lang] : ['de', 'en'], MODES = a.mode ? [a.mode] : ['party'];
const NAMES = ['Maximilian-Alexander', 'Anna', 'Christopher-Sebastian', 'Bo', 'Franziska-Johanna', 'Cem'];
/* Messfunktion aus tf-textrand.js übernehmen (eine Quelle) */
const src = fs.readFileSync(path.join(__dirname, 'tf-textrand.js'), 'utf8');
const MEASURE = src.slice(src.indexOf('function measure(view)'), src.indexOf('\nconst GAMES'));

(async () => {
  const fails = [], finds = [], errsAll = [];
  const ok = (c, m) => { if (!c) fails.push(m) };
  for (const [W, H] of SIZES) for (const lang of LANGS) for (const mode of MODES) {
    const t = await open({ lang, mode }), p = t.page, tag = `${W} ${lang} ${mode}`;
    await p.setViewportSize({ width: W, height: H });
    await p.evaluate(([nm, ms]) => { window.__ms = new Function('return ' + ms)(); if (MODE == 'party') MODE = 'beer'; PLY.length = 0; PLY.push(...nm); hmList(); tp0.innerHTML = hSp() }, [NAMES, MEASURE]);
    await t.run(400);
    const meas = async v => { const r = await p.evaluate(v => __ms(v), v); r.forEach(x => finds.push(tag + ' | ' + x.view + ' | ' + x.box + ' | ' + x.txt + ' | ' + x.d)) };
    /* Startseite: Kachel da? */
    const tile = await p.evaluate(() => { const e = document.querySelector('#tp0 .ht[onclick="hsGo(' + ZF_I + ')"]'); return e ? { l: e.getAttribute('aria-label'), img: !!e.querySelector('img') } : null });
    ok(tile && tile.img && tile.l == (lang == 'en' ? 'Random' : 'Zufall'), tag + ': Kachel fehlt/ohne Cover ' + JSON.stringify(tile));
    await p.evaluate(() => document.querySelector('#tp0 .ht[onclick="hsGo(' + ZF_I + ')"]').click());
    await t.run(700);
    ok(await p.evaluate(() => gm18.classList.contains('on') && gm18.dataset.v == 'su'), tag + ': Panel nicht offen');
    await meas('Zufall Menü');
    /* Hilfe */
    await p.evaluate(() => showHelp('zf')); await t.run(400);
    ok(await p.evaluate(() => { const h = document.getElementById('hlx'); return !!h && /Choose/.test(h.textContent) }), tag + ': Hilfe fehlt');
    await meas('Zufall Hilfe');
    await p.evaluate(() => hlp.classList.remove('on'));
    /* Glücksrad mit Spielern */
    await p.evaluate(() => { document.querySelector('#zfMg [data-m=w]').click(); zfStart() }); await t.run(500);
    await meas('Glücksrad');
    const geo = await p.evaluate(() => { const r = e => e.getBoundingClientRect(), g = r(gm18), wh = r(zfWh), rs = r(zfRes), sc = r(document.querySelector('.zfsg')), bs = [...document.querySelectorAll('.zfsg button')].map(r);
      return { gb: g.bottom, rb: rs.bottom, wt: wh.top, sb: sc.bottom, S: wh.width, mid: Math.abs((sc.left + sc.right) / 2 - (g.left + g.right) / 2), bw: Math.abs(bs[0].width - bs[1].width), weg: !!(window.zfSeg || window.zfGo || window.zfEd) } });
    ok(geo.rb <= geo.gb + 1 && geo.wt > geo.sb && geo.mid < 1.5 && !geo.weg && geo.S >= 200, tag + ': Glücksrad passt nicht ' + JSON.stringify(geo));
    /* v221: Zurück-Knopf/Umschalter dürfen Rad, Zeiger und Choose-Fläche nicht überschneiden */
    const kopf = () => p.evaluate(() => { const R = e => e.getBoundingClientRect(), s = R(gm18.querySelector('.foam .sr')), g = gm18.querySelector('.foam .zfsg'), c = document.querySelector('#zfPtr path'), k = document.getElementById('zfPk');
      return { sr: s.bottom, st: R(zfSt).top, sg: g && Math.abs((R(g).top + R(g).bottom) / 2 - (s.top + s.bottom) / 2), sgb: g && R(g).bottom, ptr: c && R(c).top, pk: k && R(k).top, clip: c && getComputedStyle(c.closest('svg')).overflow } });
    const kw = await kopf();
    const mit = await p.evaluate(() => { const g = gm18.getBoundingClientRect(), w = zfWh.getBoundingClientRect(), r = zfRes.getBoundingClientRect(); return { ab: Math.abs((w.top + w.bottom) / 2 - (g.top + g.bottom) / 2), frei: r.top - w.bottom } });
    ok(mit.ab < 2 && mit.frei > 0, tag + ': Glücksrad nicht in der Bildschirmmitte ' + JSON.stringify(mit));
    ok(kw.st > kw.sr && kw.sg < 3 && kw.ptr > kw.sgb && kw.clip == 'visible', tag + ': Glücksrad überschneidet Kopfzeile ' + JSON.stringify(kw));
    await p.evaluate(() => zfWh.click()); await t.run(5800);
    const r1 = await p.evaluate(() => { const e = document.querySelector('#zfRes .zfpill [data-t]'), sm = document.querySelector('#zfRes .zfpill small'); return e && sm && /^(ausgewählt|selected)$/.test(sm.textContent) && e.dataset.t });
    ok(r1 && NAMES.some(n => r1.includes(n)), tag + ': Glücksrad ohne Ergebnis ' + r1);
    const nmW = await p.evaluate(() => document.querySelector('#zfRes .zfpn').offsetWidth);
    ok(nmW > 20, tag + ': Name im Ergebnis unsichtbar (Breite ' + nmW + ')');
    await meas('Glücksrad Ergebnis');
    /* eigene Felder */
    await p.evaluate(() => document.querySelector('.zfsg [data-s=c]').click()); await t.run(300);
    await p.evaluate(() => document.querySelector('.zfsg [data-s=c]').click()); await t.run(300); // zweites Tippen öffnet Editor
    ok(await p.evaluate(() => zfMd.classList.contains('on')), tag + ': Felder-Editor geht nicht auf');
    await meas('Felder-Editor');
    await p.evaluate(() => { zfAdd.click(); const l = zfFl.querySelectorAll('input'), i = l[l.length - 1]; i.value = 'Exen mit Partner'; i.dispatchEvent(new Event('input', { bubbles: true })); zfOk.click() }); await t.run(300);
    await p.evaluate(() => zfWh.click()); await t.run(5800);
    const r2 = await p.evaluate(() => ({ t: (document.querySelector('#zfRes .zfpill [data-t]') || { dataset: {} }).dataset.t, n: zfRot.querySelectorAll('.zfseg2').length }));
    ok(r2.t && r2.n == 7, tag + ': Eigene Felder ' + JSON.stringify(r2));
    await meas('Glücksrad Felder');
    /* Dreh-Knopf */
    await p.evaluate(() => zfRt.click()); await t.run(700); /* Übergang läuft in echter Zeit */ await p.waitForFunction(() => /matrix\(-1/.test(getComputedStyle(document.querySelector('#zfSt .zfin')).transform), null, { timeout: 3000 }).catch(() => { });
    ok(await p.evaluate(() => /matrix\(-1/.test(getComputedStyle(document.querySelector('#zfSt .zfin')).transform)), tag + ': Dreh-Knopf dreht nicht');
    const rtPos = await p.evaluate(() => { const q = document.querySelector('#gm18 .foam .qm').getBoundingClientRect(), b = zfRt.getBoundingClientRect(); return Math.abs(q.top - b.top) < 1.5 && Math.abs(b.left - q.left) < 1.5 && b.width > 10 });
    ok(rtPos, tag + ': Dreh-Knopf nicht an der Stelle des ? (v214)');
    await p.evaluate(() => zfRt.click()); await t.run(600);
    /* v199: kein Slot, keine Trink-Texte, neues Cover */
    const v199 = await p.evaluate(() => { const t = gm18.textContent + document.getElementById('zfMn').textContent; const im = new Image(); im.src = document.querySelector('#tp0 .ht[onclick="hsGo(' + ZF_I + ')"] img').src;
      return { pkIc: !!zfMg.querySelector('[data-m=p] svg'), mg: [...zfMg.querySelectorAll('[data-m]')].map(b => b.dataset.m).join(''), drink: /trink|drink|schluck|sip|🍺/i.test(t), cov: im.src.length } });
    ok(v199.pkIc && v199.mg == 'wp' && !v199.drink && v199.cov > 100000, tag + ': v199 ' + JSON.stringify(v199));
    /* Choose mit 3 simulierten Fingern */
    await p.evaluate(() => { zfBack(); document.querySelector('#zfMg [data-m=p]').click(); zfStart() }); await t.run(500);
    const kp = await kopf(); ok(kp.pk > kp.sr, tag + ': Choose-Fläche überschneidet Zurück-Knopf ' + JSON.stringify(kp));
    await meas('Choose');
    const c = await p.context().newCDPSession(p);
    await c.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
    const pk = await p.evaluate(() => { const r = zfPk.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height } });
    const P = [[.25, .3], [.7, .45], [.4, .75]].map(([fx, fy], i) => ({ x: pk.x + pk.w * fx, y: pk.y + pk.h * fy, id: i + 1 }));
    await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [P[0]] });
    await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: P.slice(0, 2) });
    await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: P });
    await t.run(300);
    const n3 = await p.evaluate(() => zfPk.querySelectorAll('.zff').length);
    ok(n3 == 3, tag + ': Choose erkennt nicht 3 Finger, sondern ' + n3);
    ok(await p.evaluate(() => !!document.querySelector('#zfPk .zfph svg') && !/☝/.test(document.querySelector('#zfPk .zfph').textContent)), tag + ': Choose-Hinweis ohne Handy-Symbol');
    /* ein Finger hebt ab während des Countdowns -> Zeit neu */
    await t.run(1500);
    await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [P[2]] });
    await t.run(1800);
    const mid = await p.evaluate(() => ({ live: zfPk.querySelectorAll('.zff:not(.out)').length, win: zfPk.querySelectorAll('.zff.win').length }));
    ok(mid.live == 2 && mid.win == 0, tag + ': Choose nach Abheben ' + JSON.stringify(mid));
    await t.run(2600);
    const pr = await p.evaluate(() => ({ win: zfPk.querySelectorAll('.zff.win').length, out: zfPk.querySelectorAll('.zff.out').length, lbl: (zfPk.querySelector('.zfwl') || {}).textContent, spot: zfSpot.classList.contains('on') }));
    ok(pr.win == 1 && pr.out == 1 && !pr.lbl && pr.spot /* v214: kein „Du bist dran!“ */, tag + ': Choose wählt nicht aus ' + JSON.stringify(pr));
    await meas('Choose Ergebnis');
    if (a.shot && W == 390 && lang == 'de') await p.screenshot({ path: a.shot.replace('.png', '-pickr.png') });
    await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await t.run(3000);
    ok(await p.evaluate(() => !zfPk.querySelector('.zff')), tag + ': Choose setzt nicht zurück');
    /* zurück: Spiel -> Menü -> Startseite */
    await p.evaluate(() => zfBack()); await t.run(300);
    ok(await p.evaluate(() => gm18.dataset.v == 'su'), tag + ': Zurück ins Menü geht nicht');
    await p.evaluate(() => zfBack()); await t.run(500);
    ok(await p.evaluate(() => !gm18.classList.contains('on')), tag + ': Schließen geht nicht');
    if (t.errs.length) errsAll.push(tag + ': ' + t.errs.slice(0, 3).join(' | '));
    console.log(tag, 'fertig');
    await t.close();
  }
  console.log(finds.length ? 'Schrift über Rand:\n' + finds.join('\n') : 'Keine Schrift über Kachelrand');
  console.log(fails.length ? 'FEHLER:\n' + fails.join('\n') : 'Alle Prüfungen ok');
  console.log(errsAll.length ? 'JS-Fehler:\n' + errsAll.join('\n') : 'Keine JS-Fehler');
  process.exit(fails.length || errsAll.length ? 1 : 0);
})();

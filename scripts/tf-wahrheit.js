/* Test „Wahrheit oder Pflicht“ (#gm20, v207) – Playwright headless.
   node scripts/tf-wahrheit.js [--only 390] [--lang en] [--shot pfad-ohne-endung]  (--shot: Wahl/Karte/Weitergeben/Ergebnis, nur erste Größe/Sprache)
   Prüft je Größe (390×844, 375×667) und Sprache: Kachel + Suche, Menü und alle Spielzustände ohne Scrollen, Schrift im Rand,
   alle Fragen passen in die Karte, Verdoppeln 1→2→4→8→Exen mit richtigem Trinker, Ablehnen bei Exen, ?, Zurück; v215: Titel einzeilig auf Höhe des Zurück-Knopfs. */
const fs = require('fs'), path = require('path');
const { open, args } = require('./tf-pw');
const a = args();
const SIZES = [[390, 844], [375, 667]].filter(s => !a.only || s[0] == +a.only);
const LANGS = a.lang ? [a.lang] : ['de', 'en'];
const NAMES = ['Maximilian-Alexander', 'Anna', 'Christopher-Sebastian', 'Bo', 'Franziska-Johanna', 'Cem'];
const src = fs.readFileSync(path.join(__dirname, 'tf-textrand.js'), 'utf8');
const measure = src.slice(src.indexOf('function measure'), src.indexOf('const GAMES'));

(async () => {
  let bad = 0; const errsAll = [];
  const say = (ok, msg) => { if (!ok) bad++; console.log((ok ? '  ok  ' : '  !!  ') + msg) };
  for (const [W, H] of SIZES) for (const lang of LANGS) {
    const t = await open({ lang }), p = t.page; console.log(`== ${W}×${H} ${lang}`);
    const shot = async n => { if (a.shot && W == SIZES[0][0] && lang == LANGS[0]) await p.screenshot({ path: a.shot + '-' + n + '.png', scale: 'css' }) };
    await p.setViewportSize({ width: W, height: H });
    await p.evaluate(([nm, l]) => { PLY.length = 0; PLY.push(...nm); try { setLang(l) } catch (e) { } }, [NAMES, lang]);
    await t.run(800);
    await p.evaluate(m => { window.__measure = eval('(' + m + ')') }, measure);
    const ev = c => p.evaluate(c);
    const tile = await ev(() => { const e = document.querySelector('.ht[onclick="hsGo(20)"]'), im = e && e.querySelector('img'); return e ? { name: e.getAttribute('aria-label'), img: im ? im.naturalWidth : 0 } : null });
    say(tile && tile.img > 0, 'Kachel auf der Startseite: ' + JSON.stringify(tile));
    const sr = await ev(() => { hsIn.value = LANG == 'en' ? 'dare' : 'pflicht'; hsRun(); return hsList.includes(20) });
    say(sr, 'Suche findet das Spiel');
    if (lang == LANGS[0] && W == SIZES[0][0]) await shot('0-start');
    await ev(() => hsGo(20)); await t.run(800);
    const st = () => ev(() => { const g = gm20, v = g.querySelector('.vw.on'); return { v: g.dataset.v, st: document.getElementById('wo-pl').dataset.st, sh: v.scrollHeight, ch: v.clientHeight, m: woMid.scrollHeight - woMid.clientHeight } });
    let s = await st(); say(s.v == 'su' && s.sh <= s.ch + 1, `Menü offen, ohne Scrollen (${s.sh}/${s.ch})`);
    const su = await ev(() => ({ cats: [...document.querySelectorAll('#wocg .bxc')].map(b => b.textContent + (b.classList.contains('on') ? '*' : '')), dis: wogo.disabled, logo: gm20.querySelector('.logo').textContent }));
    say(su.cats.length == 3 && !su.dis && !/Scharf/.test(su.cats.join()), 'Stufen ' + su.cats.join(', ') + ' · Titel ' + su.logo);
    let tr = await ev(() => __measure('Menü')); say(!tr.length, 'Menü Schrift im Rand ' + JSON.stringify(tr));
    await ev(() => { woTc('sc'); woTc('hc') });
    await ev(() => woStart()); await t.run(700);
    s = await st(); say(s.st == 'ch' && s.sh <= s.ch + 1, `Wahl Wahrheit/Pflicht ohne Scrollen (${s.sh}/${s.ch})`); await shot('1-wahl');
    tr = await ev(() => __measure('Wahl')); say(!tr.length, 'Wahl Schrift im Rand ' + JSON.stringify(tr));
    // Kette: verdoppeln bis Exen – geht immer an den nächsten Spieler der Liste (Sitznachbar), mit Weitergeben-Bildschirm
    const chainR = await ev(async () => {
      const sl = ms => new Promise(r => setTimeout(r, ms)), out = [], P = plNames(), nmOf = () => woTn.querySelector('b').textContent.replace(/ ist dran|’s turn/, '');
      woPick('p'); await sl(500);
      let who = nmOf(), ok = true; const pv = document.getElementById('wo-pl');
      for (let k = 0; k < 4; k++) {
        out.push(document.querySelector('#woLad .on').textContent); woDbl(); await sl(80);
        const exp = P[(P.indexOf(who) + 1) % P.length], got = woPn.textContent, fitP = pv.scrollHeight <= pv.clientHeight + 1;
        if (pv.dataset.st != 'pass' || got != exp || !fitP) ok = false; out.push('→' + got);
        woDo(); await sl(450); who = nmOf(); if (who != exp) ok = false;
      }
      const ex = { lad: document.querySelector('#woLad .on').textContent, dbl: document.getElementById('woDbl').textContent, by: woBy.textContent, tn: woTn.textContent, sh: pv.scrollHeight, ch: pv.clientHeight };
      return { ok, out, ex };
    });
    console.log('       Kette ' + chainR.out.join(' ') + ' · ' + chainR.ex.tn + ' · ' + chainR.ex.by);
    say(chainR.ok && /^1 /.test(chainR.out.join(' ')) && /EX|🍺/.test(chainR.ex.lad) && chainR.ex.sh <= chainR.ex.ch + 1, 'Verdoppeln 1→2→4→8→Exen immer an den Nachbarn, Weitergeben + Karte ohne Scrollen; Knopf: ' + chainR.ex.dbl);
    const ket = await ev(() => { const k = document.getElementById('woKet'); return { on: k.querySelector('span.on b')?.textContent, dn: k.querySelectorAll('span.dn').length, vis: getComputedStyle(k).display != 'none', chips: k.querySelectorAll('.pcn').length, hint: getComputedStyle(document.querySelector('#gm20 .wohint')).display } });
    say(ket.vis && ket.dn == 3 && ket.on == chainR.ex.by.split(' ')[0] && !ket.chips && ket.hint == 'none', 'Kette unter der Leiste: ' + ket.dn + ' frühere Verdoppler, trinkt: ' + ket.on + ' · „Wähle eine Karte“ weg');
    await shot('2-karte-ex');
    const res = await ev(async () => { woDo(); await new Promise(r => setTimeout(r, 300)); return { res: woRes.textContent, st: document.getElementById('wo-pl').dataset.st, btn: document.getElementById('woDo').textContent } });
    const dbr = chainR.ex.by.split(' ')[0];
    say(res.st == 'res' && res.res.includes(dbr) && /exen|chug/i.test(res.res), 'Ergebnis: ' + res.res + ' [' + res.btn + ']');
    await shot('3-ergebnis');
    tr = await ev(() => __measure('Ergebnis')); say(!tr.length, 'Ergebnis Schrift im Rand ' + JSON.stringify(tr));
    // nächster Zug: einfach machen → verteilt 1 Schluck; dann 1× verdoppeln → Verdoppler trinkt 2
    const r2 = await ev(async () => {
      const sl = ms => new Promise(r => setTimeout(r, ms)), nmOf = () => woTn.querySelector('b').textContent.replace(/ ist dran|’s turn/, ''); woDo(); await sl(300);
      const rnd = woCnt.textContent; woPick('w'); await sl(400); woDo(); await sl(200); const a1 = woRes.textContent; woDo(); await sl(300);
      const who = nmOf(); woPick('w'); await sl(300); woDbl(); await sl(80); woDo(); await sl(400); woDo(); await sl(200); const a2 = woRes.textContent;
      return { rnd, a1, who, a2 } });
    say(/1 (Schluck|sip)/.test(r2.a1) && /2 (Schlücke|sips)/.test(r2.a2) && r2.a2.includes(r2.who), `${r2.rnd}: ${r2.a1} · ${r2.a2}`);
    // Ablehnen bei Exen
    const rf = await ev(async () => { const sl = ms => new Promise(r => setTimeout(r, ms)); woDo(); await sl(300); woPick('p'); await sl(300);
      for (let k = 0; k < 4; k++) { woDbl(); await sl(30); woDo(); await sl(420) }
      const h = woTn.querySelector('b').textContent.replace(/ ist dran|’s turn/, ''); woDbl(); await sl(200); return { h, r: woRes.textContent } });
    say(rf.r.includes(rf.h) && /exen|chug/i.test(rf.r), 'Ablehnen bei Exen: ' + rf.r);
    // Weitergeben-Ansicht + Titel nicht über den Knöpfen
    const wv = await ev(async () => { const sl = ms => new Promise(r => setTimeout(r, ms)); woDo(); await sl(300); woPick('w'); await sl(300); woDbl(); await sl(100); const v = document.getElementById('wo-pl');
      const f = gm20.querySelector('.foam'), lg = f.querySelector('.logo'), rg = document.createRange(); rg.selectNodeContents(lg); const tb = rg.getBoundingClientRect();
      const hit = [...f.querySelectorAll('.sr')].filter(b => b.offsetWidth).map(b => b.getBoundingClientRect()).some(b => tb.right > b.left - 2 && tb.left < b.right + 2);
      const tn = woTn.getBoundingClientRect(), bk = f.querySelector('.sr:not(.qm):not(.rt)').getBoundingClientRect(), lh = parseFloat(getComputedStyle(lg).lineHeight) * (tb.height / (lg.offsetHeight || 1) || 1); return { st: v.dataset.st, sh: v.scrollHeight, ch: v.clientHeight, hit, below: tb.bottom <= tn.top + 4, one: tb.height < lh * 1.5, dy: Math.round((tb.top + tb.height / 2) - (bk.top + bk.height / 2)), fs: lg.style.fontSize } });
    say(wv.st == 'pass' && wv.sh <= wv.ch + 1, `Weitergeben-Ansicht ohne Scrollen (${wv.sh}/${wv.ch})`); await shot('4-weitergeben');
    say(!wv.hit && wv.below, 'Titel berührt keine Knöpfe und liegt über der Zeile „ist dran“');
    say(wv.one && Math.abs(wv.dy) <= 3, `Titel einzeilig (${wv.fs}) auf Höhe des Zurück-Knopfs (Versatz ${wv.dy}px)`);
    tr = await ev(() => __measure('Weitergeben')); say(!tr.length, 'Weitergeben Schrift im Rand ' + JSON.stringify(tr));
    // alle Fragen in die Karte (mit „verdoppelt“-Zeile, Stufe 8)
    const fitR = await ev(() => {
      const r = { n: 0, small: 0, over: [], split: [], min: 99 }, en = LANG == 'en' ? 1 : 0; woDo();
      document.getElementById('wo-pl').dataset.st = 'card'; woBy.textContent = en ? 'Christopher-Sebastian doubled it – if you do it, Christopher-Sebastian drinks 8 sips.' : 'Christopher-Sebastian hat verdoppelt – schaffst du es, trinkt Christopher-Sebastian 8 Schlücke.';
      Object.keys(WOQ).forEach(k => ['w', 'p'].forEach(t => WOQ[k][t].forEach(x => {
        r.n++; woQ.textContent = x[en]; woFit();
        const f = parseFloat(woQ.style.fontSize || getComputedStyle(woQ).fontSize); r.min = Math.min(r.min, f); if (f < 15) r.small++;
        const m = woMid, qb = woQ.getBoundingClientRect(), cb = woCard.getBoundingClientRect();
        if (m.scrollHeight > m.clientHeight + 1 || qb.right > cb.right + 1 || woQ.scrollWidth > woQ.clientWidth + 1) r.over.push(x[en].slice(0, 40));
        /* v224: kein Wort mitten drin umgebrochen (jedes Wort genau eine Zeile) */
        const tn = woQ.firstChild, rg = document.createRange();
        for (const w of x[en].matchAll(/[^\s\u2013-]+/g)) { rg.setStart(tn, w.index); rg.setEnd(tn, w.index + w[0].length); if (new Set([...rg.getClientRects()].filter(q => q.width > 1).map(q => Math.round(q.top))).size > 1) { r.split.push(w[0]); break } }
      }))); return r });
    say(!fitR.over.length, `Alle ${fitR.n} Fragen passen (kleinste Schrift ${fitR.min}px, ${fitR.small}× unter 15px) ${fitR.over.join(' | ')}`);
    say(!fitR.split.length, `Kein Wort mitten drin umgebrochen ${fitR.split.join(' | ')}`);
    /* v224: dasselbe in der echten Karten-Ansicht (Wahrheit/Pflicht gewählt) – dort war „Nachrichtensprecher“ zerteilt */
    const spl = await ev(() => { woStart(); woPick('p'); return new Promise(res => setTimeout(() => {
      const en = LANG == 'en' ? 1 : 0, out = [];
      Object.keys(WOQ).forEach(k => ['w', 'p'].forEach(t => WOQ[k][t].forEach(x => { woQ.textContent = x[en]; woFit();
        const tn = woQ.firstChild, rg = document.createRange();
        for (const w of x[en].matchAll(/[^\s\u2013-]+/g)) { rg.setStart(tn, w.index); rg.setEnd(tn, w.index + w[0].length); if (new Set([...rg.getClientRects()].filter(q => q.width > 1).map(q => Math.round(q.top))).size > 1) { out.push(w[0]); break } } })));
      res(out) }, 400)) });
    say(!spl.length, 'Karten-Ansicht: kein Wort mitten drin umgebrochen ' + spl.join(' | '));
    const hp = await ev(() => { showHelp('wop'); const r = { on: hlp.classList.contains('on'), t: hlt.textContent, g: hlg.textContent.slice(0, 50) }; hideHelp(); return r });
    say(hp.on && /Wahrheit|Truth/.test(hp.t), 'Spielregeln: ' + hp.t + ' – ' + hp.g);
    const rt = await ev(() => { const r = gm20.querySelector('.rt'); return !!(r && !r.hidden && r.offsetWidth) });
    say(rt, 'Dreh-Knopf im Spiel sichtbar');
    const bk = await ev(async () => { const sl = ms => new Promise(r => setTimeout(r, ms)); woBack(); await sl(50); const d = gm20.querySelector('.tfbq'); const txt = d && d.querySelector('h4').textContent; d.querySelector('[data-a="z"]').click(); await sl(50); return { txt, off: !gm20.classList.contains('on') } });
    say(bk.txt && bk.off, 'Zurück im Spiel fragt „' + bk.txt + '“, dann zu');
    if (t.errs.length) { bad++; errsAll.push(`${W} ${lang}: ` + t.errs.slice(0, 3).join(' | ')) }
    await t.close();
  }
  console.log(errsAll.length ? 'JS-Fehler:\n' + errsAll.join('\n') : 'Keine JS-Fehler');
  console.log(bad ? bad + ' Probleme' : 'Alles ok');
})();

/* Test „Pass the Phone“ (#gm19, Block 49) – Playwright headless.
   node scripts/tf-pass.js [--only 390] [--lang en] [--shot x.png]   (--shot: Spielansicht, nur erste Größe/Sprache)
   Prüft je Größe (390×844, 375×667) und Sprache: Kachel auf der Startseite, Menü und Spiel ohne Scrollen,
   Schrift über Kachelrand (Messung aus tf-textrand.js), alle Fragen passen in die Karte, Getrunken, ?, Dreh-Knopf, Zurück. */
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
    await p.setViewportSize({ width: W, height: H });
    await p.evaluate(([nm, l]) => { PLY.length = 0; PLY.push(...nm); try { setLang(l) } catch (e) { } }, [NAMES, lang]);
    await t.run(800);
    await p.evaluate(m => { window.__measure = eval('(' + m + ')') }, measure);
    const ev = c => p.evaluate(c);
    const tile = await ev(() => { const e = document.querySelector('.ht[onclick="hsGo(19)"]'), im = e && e.querySelector('img'); return e ? { name: e.getAttribute('aria-label'), img: im ? im.naturalWidth : 0, w: Math.round(e.getBoundingClientRect().width) } : null });
    say(tile && tile.img > 0, 'Kachel auf der Startseite: ' + JSON.stringify(tile));
    const sr = await ev(() => { hsIn.value = 'phone'; hsRun(); return hsList.includes(19) });
    say(sr, 'Suche „phone“ findet das Spiel');
    let tr = await ev(() => __measure('Startseite').filter(r => /19|Pass/.test(r.box + r.txt)));
    say(!tr.length, 'Startseite Schrift im Rand ' + JSON.stringify(tr));
    await ev(() => hsGo(19)); await t.run(800);
    const su = await ev(() => { const v = document.getElementById('pp-su'), g = document.getElementById('gm19'); return { on: g.classList.contains('on'), v: g.dataset.v, sh: v.scrollHeight, ch: v.clientHeight, cats: [...document.querySelectorAll('#ppcg .bxc')].map(b => b.textContent), dis: ppgo.disabled, hint: ppn0.textContent, qm: getComputedStyle(gm19.querySelector('.qm')).display, logo: gm19.querySelector('.logo').textContent } });
    say(su.on && su.v == 'su' && su.sh <= su.ch + 1, `Menü offen, ohne Scrollen (${su.sh}/${su.ch})`);
    say(su.cats.length == 3 && su.dis, 'Kategorien ' + su.cats.join(', ') + ' · Start gesperrt: ' + su.hint);
    say(su.qm != 'none', '?-Knopf sichtbar im Menü');
    tr = await ev(() => __measure('Menü')); say(!tr.length, 'Menü Schrift im Rand ' + JSON.stringify(tr));
    await ev(() => { ['spi', 'lus', 'pei'].forEach(k => ppTc(k)) });
    const en = await ev(() => !ppgo.disabled); say(en, 'Start frei mit 3 Kategorien');
    await ev(() => ppStart()); await t.run(900);
    const pl = await ev(() => { const v = document.getElementById('pp-pl'), rt = gm19.querySelector('.rt'); return { v: gm19.dataset.v, sh: v.scrollHeight, ch: v.clientHeight, tn: ppTn.textContent, q: ppPre.textContent + ' ' + ppQ.textContent, btn: ppBtn.textContent, rt: rt ? !rt.hidden && rt.offsetWidth > 0 : false, qm: getComputedStyle(gm19.querySelector('.qm')).display } });
    say(pl.v == 'pl' && pl.sh <= pl.ch + 1, `Spiel ohne Scrollen (${pl.sh}/${pl.ch}) · ${pl.tn}`);
    console.log('       ' + pl.q + ' [' + pl.btn + ']');
    say(pl.rt && pl.qm != 'none', 'Dreh-Knopf und ? im Spiel sichtbar');
    tr = await ev(() => __measure('Spiel')); say(!tr.length, 'Spiel Schrift im Rand ' + JSON.stringify(tr));
    if (a.shot && W == SIZES[0][0] && lang == LANGS[0]) await p.screenshot({ path: a.shot, scale: 'css' });
    // alle Fragen in die Karte (Text wie in show())
    const fitR = await ev(() => {
      const r = { n: 0, small: 0, hidden: 0, over: [] , min: 99 }, en = LANG == 'en' ? 1 : 0;
      PPQ.forEach(c => c.q.forEach(x => {
        r.n++; ppQ.textContent = '… ' + x[en] + (/[.!?]$/.test(x[en]) ? '' : '.'); ppFit();
        const f = parseFloat(ppQ.style.fontSize || getComputedStyle(ppQ).fontSize); r.min = Math.min(r.min, f); if (f < 16) r.small++;
        if (ppMid.classList.contains('ppt')) r.hidden++;
        const m = ppMid, qb = ppQ.getBoundingClientRect(), cb = ppCard.getBoundingClientRect();
        if (m.scrollHeight > m.clientHeight + 1 || qb.right > cb.right + 1 || qb.left < cb.left - 1 || ppQ.scrollWidth > ppQ.clientWidth + 1) r.over.push(x[en].slice(0, 40));
      })); return r });
    say(!fitR.over.length, `Alle ${fitR.n} Fragen passen (kleinste Schrift ${fitR.min}px, ${fitR.small}× unter 16px, Hinweis ausgeblendet ${fitR.hidden}×) ${fitR.over.join(' | ')}`);
    const dr = await ev(async () => { const sl = ms => new Promise(r => setTimeout(r, ms)), seen = new Set(); for (let i = 0; i < 12; i++) { seen.add(ppQ.textContent); ppDrank(); await sl(260) } return { cnt: ppCnt.textContent, uniq: seen.size, nf: document.getElementById('pp-pl').classList.contains('nf') } });
    say(dr.uniq == 12 && dr.nf, `Getrunken ×12 → ${dr.cnt}, ${dr.uniq} verschiedene Fragen, Start-Hinweis weg`);
    // v206: keine Wiederholung in der Sitzung – über neues Spiel und Neuladen hinweg, erst nach allen Fragen neu
    const rp = await ev(async () => { const sl = ms => new Promise(r => setTimeout(r, ms)), tot = PPQ.reduce((n, c) => n + c.q.length, 0), seen = [];
      localStorage.removeItem('tf_pp_seen'); ppStart(); await sl(30);
      for (let i = 0; i < tot; i++) { seen.push(ppQ.textContent); if (i == 40) { ppStart(); await sl(10) } else { ppDrank(); await sl(200) } }
      const dot = seen.filter(t => /[!?]\.$/.test(t)).length;
      return { tot, uniq: new Set(seen).size, dot, store: JSON.parse(localStorage.getItem('tf_pp_seen')).s.length } });
    say(rp.uniq == rp.tot && !rp.dot, `${rp.tot} Fragen am Stück (mit neuem Spiel dazwischen): ${rp.uniq} verschieden, gemerkt ${rp.store}, doppelte Satzzeichen ${rp.dot}`);
    await p.reload(); await t.run(900);
    const rl = await ev(async () => { const sl = ms => new Promise(r => setTimeout(r, ms)); PLY.length = 0; PLY.push('A', 'B'); hsGo(19); await sl(300); ['spi', 'lus', 'pei'].forEach(k => { if (!document.querySelector('#ppcg .bxc.on')) 0 }); ['spi','lus','pei'].forEach(k => ppTc(k)); ppStart(); await sl(50);
      const S = JSON.parse(localStorage.getItem('tf_pp_seen')).s; return { n: S.length } });
    say(rl.n >= 20, 'Nach Neuladen läuft die Sitzung weiter (gemerkt ' + rl.n + ')');
    const hp = await ev(() => { showHelp('pass'); const r = { on: hlp.classList.contains('on'), t: hlt.textContent, g: hlg.textContent.slice(0, 50) }; hideHelp(); return r });
    say(hp.on && /Pass the Phone/.test(hp.t), 'Spielregeln: ' + hp.t + ' – ' + hp.g);
    const bk = await ev(async () => { const sl = ms => new Promise(r => setTimeout(r, ms)); ppBack(); await sl(50); const d = gm19.querySelector('.tfbq'); const txt = d && d.querySelector('h4').textContent; d.querySelector('[data-a="z"]').click(); await sl(50); return { txt, off: !gm19.classList.contains('on') } });
    say(bk.txt && bk.off, 'Zurück im Spiel fragt „' + bk.txt + '“, dann zu');
    if (t.errs.length) { bad++; errsAll.push(`${W} ${lang}: ` + t.errs.slice(0, 3).join(' | ')) }
    await t.close();
  }
  console.log(errsAll.length ? 'JS-Fehler:\n' + errsAll.join('\n') : 'Keine JS-Fehler');
  console.log(bad ? bad + ' Probleme' : 'Alles ok');
})();

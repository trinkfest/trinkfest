/* Block 42: Zurück-Abfrage (Sekunden schätzen, Pferderennen), Pferde-?, Emoji-Raten ohne Scrollen.
   node scripts/tf-b42.js [--shot ordner] [--lang de] [--size 390x844]  (alles zusammen > 6 min, am besten aufteilen) */
const { open, args } = require('./tf-pw.js');
const A = args();
const NAMES = ['Maximilian', 'Christopher', 'Alexandra', 'Dana', 'Eli', 'Finn', 'Greta', 'Hannah-Sophie', 'Ida', 'Jonas'];
let bad = 0;
const check = (ok, t, x) => { if (!ok) { bad++; console.log('FEHLER', t, x === undefined ? '' : JSON.stringify(x)) } };

(async () => {
  for (const lang of A.lang ? [A.lang] : ['de', 'en']) for (const [w, h] of A.size ? [String(A.size).split('x').map(Number)] : [[390, 844], [375, 667], [390, 740]]) {
    const t = await open({ lang, clock: true }), p = t.page, tag = `${lang} ${w}x${h}`;
    /* CSS-Übergänge laufen in echter Zeit: nach dem Vorspulen kurz wirklich warten */
    const spul = t.run; t.run = async ms => { await spul(ms); await p.waitForTimeout(600) };
    await p.setViewportSize({ width: w, height: h });
    await p.evaluate(() => { try { refreshText() } catch (e) { } });
    await t.run(1000);
    const shot = async n => { if (A.shot) await p.screenshot({ path: `${A.shot}/b42-${lang}-${w}x${h}-${n}.png`, scale: 'css' }) };

    /* ---- Zurück ---- */
    const back = async (g, label, wantAsk, wantState) => {
      await p.evaluate(g => document.querySelector('#' + g + '>.foam .sr:not(.qm):not(.rt)').click(), g);
      await t.run(800);
      const r = await p.evaluate(g => {
        const e = document.getElementById(g), ask = !!e.querySelector(':scope>.tfbq'), lv = !!document.querySelector('#hrLv.on');
        const s = { ask, lv, on: e.classList.contains('on'), v: e.dataset.v };
        e.querySelectorAll(':scope>.tfbq').forEach(x => x.remove()); document.querySelector('#hrLv')?.classList.remove('on'); return s;
      }, g);
      const asked = r.ask || r.lv;
      check(asked == wantAsk && !(r.ask && r.lv), `${tag} Zurück ${label}`, r);
      if (wantState) check(wantState === 'zu' ? !r.on : r.on && r.v === wantState, `${tag} Zurück ${label} Ziel`, r);
    };
    const open7 = v => p.evaluate(v => { openS(); gm7.dataset.v = v; gm7.querySelectorAll(':scope>.vw').forEach(e => e.classList.toggle('on', e.id == 's-' + v)) }, v).then(() => t.run(800));
    await p.evaluate(n => { PLY.length = 0; n.slice(0, 3).forEach(x => PLY.push(x)) }, NAMES);
    await open7('msu'); await back('gm7', 'Sek Menü', false, 'zu');
    await open7('su'); await back('gm7', 'Sek Spieler', false, 'msu');
    await open7('jsu'); await back('gm7', 'Sek Beitreten', false, 'msu');
    await open7('lsu'); await back('gm7', 'Sek Lobby', false, 'msu');
    await open7('su'); await p.evaluate(() => sstart()); await t.run(800); await back('gm7', 'Sek Runde läuft', true, 'pl');
    await p.evaluate(() => gm7.classList.remove('on')); await t.run(800);

    const open2 = () => p.evaluate(() => openR()).then(() => t.run(1000));
    await open2();
    const q = await p.evaluate(() => { const q = document.querySelector('#gm2>.foam .qm'), r = q.getBoundingClientRect(), top = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return { v: gm2.dataset.v, ok: r.width > 20 && r.right <= innerWidth && r.y >= 0 && top === q } });
    check(q.v == 'om' && q.ok, `${tag} Pferd ? im Menü`, q);
    await shot('pferd-menue');
    await p.evaluate(() => document.querySelector('#gm2>.foam .qm').click()); await t.run(800);
    const help = await p.evaluate(() => { const e = document.getElementById('hlt'); const md = e.closest('.md,.ov,[id]'); return { t: e.textContent, vis: e.offsetParent !== null || e.getClientRects().length > 0, li: document.querySelectorAll('#hlx li').length } });
    check(help.vis && help.li > 2, `${tag} Pferd Erklärung`, help);
    await shot('pferd-hilfe');
    await p.evaluate(() => [...document.querySelectorAll('button')].find(b => /^(Verstanden|Got it)/.test(b.textContent.trim()) && b.getClientRects().length).click()); await t.run(500);
    await back('gm2', 'Pferd Menü', false, 'zu');
    await open2(); await p.evaluate(() => $('hrLcB').click()).catch(() => p.evaluate(() => document.getElementById('hrLcB').click())); await t.run(800);
    await back('gm2', 'Pferd Setzen', false, 'om');
    await p.evaluate(() => { document.getElementById('hrLcB').click(); rpay() }); await t.run(800);
    check(await p.evaluate(() => gm2.dataset.v) == 'pay', `${tag} Pferd Einsatzseite`);
    await back('gm2', 'Pferd Einsatz (vor Start)', false, 'zu');
    await open2(); await p.evaluate(() => { document.getElementById('hrLcB').click(); rpay(); rstart() }); await t.run(1500);
    await back('gm2', 'Pferd Rennen', true, 'pl');
    await p.evaluate(() => gm2.classList.remove('on')); await t.run(800);
    /* online nachgestellt (ohne Netz) */
    for (const [ph, v, ask] of [['lobby', 'ol', false], ['bet', 'ob', true], ['race', 'pl', true], ['end', 'en', false]]) {
      for (const host of [true, false]) {
        if (!host && ph == 'lobby') { }
        await open2(); await p.evaluate(([ph, v, host]) => { const H = window.HR168; H.mode = host ? 'host' : 'join'; H.isH = host; H.me = { id: 'x', n: 'x' }; H.S = { ph, pl: [] }; gm2.dataset.v = v; gm2.querySelectorAll(':scope>.vw').forEach(e => e.classList.toggle('on', e.id == 'r-' + v)) }, [ph, v, host]);
        await t.run(300);
        await back('gm2', `Pferd online ${ph} ${host ? 'Host' : 'Gast'}`, ask, ask ? v : 'om');
        await p.evaluate(() => { const H = window.HR168; H.mode = ''; H.S = null; H.isH = false; gm2.classList.remove('on', 'hron') }); await t.run(800);
      }
    }

    /* ---- Emoji-Raten an einem Handy ---- */
    const layout = async (label, opt = {}) => {
      /* erst messen, wenn das Fenster ganz hereingefahren ist */
      await p.waitForFunction(() => { const r = document.getElementById('gm6').getBoundingClientRect(); return Math.abs(r.top) < 1 }, null, { timeout: 8000 }).catch(() => { });
      const r = await p.evaluate(() => {
        const v = document.querySelector('#gm6>.vw.on'), vr = v.getBoundingClientRect(), out = { id: v.id, sh: v.scrollHeight, ch: v.clientHeight, e: v.classList.contains('v191e'), over: [], cut: [] };
        const k = [...v.children].filter(e => getComputedStyle(e).display != 'none' && getComputedStyle(e).position == 'static' && e.offsetHeight);
        for (let i = 1; i < k.length; i++) { const a = k[i - 1].getBoundingClientRect(), b = k[i].getBoundingClientRect(); if (b.top < a.bottom - 1) out.over.push((k[i - 1].id || k[i - 1].className) + '/' + (k[i].id || k[i].className)) }
        v.querySelectorAll('*').forEach(x => { if (x.offsetHeight && getComputedStyle(x).textOverflow == 'ellipsis' && x.scrollWidth > x.clientWidth + 1) out.cut.push('…' + x.textContent.slice(0, 20)) });
        v.querySelectorAll('button,.ch').forEach(b => { if (!b.offsetHeight) return; const r = b.getBoundingClientRect(); if (r.bottom > innerHeight + 1 || b.scrollWidth > b.clientWidth + 1) out.cut.push(b.textContent.slice(0, 20)) });
        const c = v.querySelector('.ecd'); if (c) out.card = c.offsetHeight;
        const z = [...v.children].filter(e => e.matches('button.bt') && e.offsetHeight).pop();
        if (z) out.last = [z.textContent, Math.round(z.getBoundingClientRect().bottom), innerHeight];
        return out;
      });
      check(r.sh <= r.ch + 1 && !r.over.length && !r.cut.length, `${tag} ${label}`, r);
      if (r.card !== undefined) check(r.card >= 100, `${tag} ${label} Karte zu klein`, r.card);
      if (A.v) console.log(tag, label, JSON.stringify(r));
    };
    for (const n of [2, 6, 7, 10]) {
      await p.evaluate(([n, names]) => { PLY.length = 0; names.slice(0, n).forEach(x => PLY.push(x)); openE(); view6('su') }, [n, NAMES]); await t.run(1000);
      await layout(`Emoji Setzen ${n}`);
      if (n == 2) await shot('emoji-setzen');
      await p.evaluate(() => estart()); await t.run(1000);
      await layout(`Emoji Spiel ${n}`);
      let maxH = 0; /* Hinweise kommen nach und nach; nach jedem Schritt messen */
      for (let i = 0; i < 12; i++) {
        await t.run(3000);
        const st = await p.evaluate(() => ({ flip: document.getElementById('ecd').classList.contains('flip') || document.getElementById('ecd').classList.contains('on'), h: document.querySelector('#e-pl .v175lh').textContent.length }));
        if (st.h < maxH) break; maxH = st.h;
        await layout(`Emoji Spiel ${n} Hinweis-Schritt ${i}`);
        if (i == 5 && (n == 10 || n == 6)) await shot('emoji-hinweise' + n);
      }
      await p.evaluate(() => eflip()); await t.run(1500);
      await layout(`Emoji Spiel ${n} umgedreht`);
      const back = await p.evaluate(() => { const b = document.querySelector('#gm6>.foam .sr').getBoundingClientRect(); return b.width > 20 && b.top >= 0 });
      check(back, `${tag} Emoji Zurück-Pfeil ${n}`);
      if (n == 10) { /* alle Runden durchklicken bis zum Endstand */
        for (let i = 0; i < 14 && await p.evaluate(() => gm6.dataset.v == 'pl'); i++) {
          await p.evaluate(() => document.querySelector('#enm button').click()); await t.run(400);
          await p.evaluate(() => { if (md6.classList.contains('on')) edone() }); await t.run(400);
        }
        await t.run(2500);
        const end = await p.evaluate(() => { const o = gm6.querySelector(':scope>.tfov') || document.querySelector('#gm6>.vw.on'); const b = [...o.querySelectorAll('button')].filter(x => x.offsetHeight); return { id: o.id || o.className, sh: o.scrollHeight, ch: o.clientHeight, b: b.map(x => [x.textContent, Math.round(x.getBoundingClientRect().bottom)]) } });
        check(end.sh <= end.ch + 1 && end.b.every(x => x[1] <= h), `${tag} Emoji Endstand`, end);
        await shot('emoji-ende');
      }
      await p.evaluate(() => gm6.classList.remove('on')); await t.run(800);
    }
    if (t.errs.length) { bad++; console.log('KONSOLE', tag, t.errs) }
    console.log(tag, 'fertig');
    await t.close();
  }
  console.log(bad ? bad + ' Fehler' : 'alles ok');
  process.exit(bad ? 1 : 0);
})();

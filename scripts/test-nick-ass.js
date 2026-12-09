/* Old Nick + Ass ziehen headless prüfen (390x844), Ausgabe als Zahlen.
   node scripts/test-nick-ass.js [--lang en] [--shot x.png] [--game nick|ass] [--n 2,6,10] */
const { open } = require('./tf-pw');
const A = process.argv.slice(2), arg = (k, d) => { const i = A.indexOf('--' + k); return i > -1 ? A[i + 1] : d };
(async () => {
  const lang = arg('lang', 'de'), shot = arg('shot'), game = arg('game', 'both'), ns = arg('n', '2,6,10').split(',').map(Number);
  const { page, errs, close } = await open({ lang });
  const NAMES = ['Anna', 'Ben', 'Christina', 'Dominik', 'Emil', 'Fiona', 'Gustav', 'Hanna', 'Ida', 'Jonas'];
  for (const n of ns) {
    if (game != 'ass') {
      const r = await page.evaluate(async ([nm]) => {
        const w = ms => new Promise(r => setTimeout(r, ms));
        const sc = () => { const g = gm3, v = document.getElementById('b-pl'), d = [g, v].map(e => e.scrollHeight - e.clientHeight); return { over: Math.max(...d), oy: getComputedStyle(v).overflowY } };
        gm3.classList.add('on'); BP = nm.slice(); bstart(); await w(300);
        const o = { pick: sc() };
        /* Karte wählen, die zwei Nachbarn hat (Innerhalb/Außerhalb), sonst irgendeine */
        let k = -1; for (let i = 0; i < 24; i++) if (bel(i)) { bt = i; const [a, b] = bnb(); if (a >= 0 && b >= 0) { k = i; break } }
        if (k < 0) for (let i = 0; i < 24; i++) if (bel(i)) { k = i; break }
        bclick(k); await w(200); o.guess = sc();
        /* Innerhalb/Außerhalb erzwingen (Nachbarn 0 und 12) */
        bctr.insertAdjacentHTML('beforeend', `<div class="hb2"><button style="background:#2f6fd6" onclick="bguess('in')">Innerhalb</button><button style="background:#8a3fc0" onclick="bguess('out')">Außerhalb</button></div>`); await w(100); o.guessIn = sc();
        const ins = [...document.querySelectorAll('#gm3 .hb2 button')].map(b => { const s = getComputedStyle(b); return b.textContent + ':' + s.backgroundColor + '/' + s.borderTopColor });
        o.btns = ins.join(' | ');
        bmet = true; bph = 'pick'; bt = -1; bpanel(); await w(100); const p = document.querySelector('#bctr .bt2');
        o.pass = p ? p.textContent + ' ' + Math.round(p.getBoundingClientRect().width) + 'x' + Math.round(p.getBoundingClientRect().height) : '-';
        o.passOver = sc().over;
        /* Fehler mit vielen Schlücken -> Exen-Knopf */
        blast = 12; bmodal(bdeck[0], 'Falsch!', BP[bcur] + ', trinke <b>12 Schlücke</b>.<br><small>12 zusammenhängende aufgedeckte Karten</small><br>x', 'redeal', true); await w(100);
        o.exBtn = b3e.textContent; const c0 = bcur; bt = 0; bexit(); await w(100);
        o.afterEx = { next: bcur != c0, stillIn: !bout[c0], rm: brm.textContent, tally: btally[c0] };
        bend(); o.end = bwt.innerText.split('\n')[0];
        gm3.classList.remove('on'); return o;
      }, [NAMES.slice(0, n)]);
      console.log(`NICK n=${n}`, JSON.stringify(r));
      if (shot && n == ns[0]) { await page.evaluate(([nm]) => { gm3.classList.add('on'); BP = nm.slice(); bstart(); for (let i = 0; i < 24; i++) if (bel(i)) { bt = i; const [a, b] = bnb(); if (a >= 0 && b >= 0) { bclick(i); break } } }, [NAMES.slice(0, n)]); await page.waitForTimeout(300); await page.screenshot({ path: shot.replace('.png', '-nick.png'), scale: 'css' }); await page.evaluate(() => gm3.classList.remove('on')) }
    }
    if (game != 'nick') {
      const r = await page.evaluate(async ([nm]) => {
        const w = ms => new Promise(r => setTimeout(r, ms));
        gm4.classList.add('on'); AP = nm.slice(); astart(); await w(500);
        const R = e => e.getBoundingClientRect(), logo = R(gm4.querySelector('.foam .logo')), b = gm4.querySelector('#atn .v165nb') || gm4.querySelector('#atn b'), nb = R(b), stg = R(apk);
        const o = { gapTop: Math.round(nb.top - logo.bottom), gapBot: Math.round(stg.top - nb.bottom), name: getComputedStyle(b).borderRadius + ' ' + getComputedStyle(b).backgroundColor, pk: getComputedStyle(apk).boxShadow.slice(0, 40) };
        /* Asse in Reihenfolge ziehen lassen: Karo-Ass, dann Herz-Ass */
        const order = []; for (const s of [3, 0, 2]) { const i = adk.findIndex(c => c.v == 14 && c.s == s); const c = adk.splice(i, 1)[0]; adk.push(c); abusy = false; adraw(); await w(700); order.push(s); aok(); await w(50) }
        o.aces = [...aas.children].map(s => s.textContent.trim() || '?').join(',');
        o.over = Math.max(gm4.scrollHeight - gm4.clientHeight, document.getElementById('a-pl').scrollHeight - document.getElementById('a-pl').clientHeight);
        gm4.classList.remove('on'); return o;
      }, [NAMES.slice(0, n)]);
      console.log(`ASS n=${n}`, JSON.stringify(r));
      if (shot && n == ns[0]) { await page.evaluate(([nm]) => { gm4.classList.add('on'); AP = nm.slice(); astart(); const i = adk.findIndex(c => c.v == 14); adk.push(adk.splice(i, 1)[0]); adraw(); setTimeout(() => { aok() }, 700) }, [NAMES.slice(0, n)]); await page.waitForTimeout(1300); await page.screenshot({ path: shot.replace('.png', '-ass.png'), scale: 'css' }); await page.evaluate(() => gm4.classList.remove('on')) }
    }
  }
  console.log('Fehler:', errs.length ? errs.join(' | ') : 'keine');
  await close();
})();

/* Kaputte Daten im Gerätespeicher (localStorage): Die App muss trotzdem starten und jedes Spiel öffnen.
   node scripts/tf-speicher.js [--chrome]   (jeder Schlüssel mit mehreren kaputten Werten, mehrere Seiten gleichzeitig) */
const { open } = require('./tf-pw');
const OPEN = ['openG', 'openR', 'openB', 'openA', 'openE', 'openS', 'openT', 'openW', 'openK', 'openQ', 'openBus', 'openD', 'openZF', 'openPP', 'openWO'];
const BAD = ['null', '{}', '5', '"x"', '[null,{},5]', '{kaputt', ''];
(async () => {
  /* alle Schlüssel einsammeln, die die App benutzt */
  const src = require('fs').readFileSync(process.env.TF_HTML || require('path').join(__dirname, '..', 'index.html'), 'utf8');
  const keys = [...new Set(src.match(/['"]tf_[a-z0-9_]{2,14}['"]/g).map(x => x.slice(1, -1)))].filter(k => k != 'tf_age');
  let bad = 0; const q = BAD.slice();
  await Promise.all([0, 1, 2].map(async () => { while (q.length) { const v = q.shift();
    const T = await open({ init: `try{if(!sessionStorage.x){sessionStorage.x=1;${JSON.stringify(keys)}.forEach(k=>localStorage.setItem(k,${JSON.stringify(v)}))}}catch(e){}` });
    const n0 = T.errs.length;
    const r = await T.page.evaluate(async O => { const f = []; for (const o of O) { try { if (typeof window[o] != 'function') continue; window[o](); await new Promise(r => setTimeout(r, 120)); if (!document.querySelector('.gm.on')) f.push(o + ': öffnet nicht') } catch (e) { f.push(o + ': ' + e.message) } document.querySelectorAll('.gm.on').forEach(g => g.classList.remove('on')) }
      return { f, home: document.querySelectorAll('.ht').length, ply: Array.isArray(PLY) && PLY.every(x => typeof x == 'string') } }, OPEN);
    const ok = !r.f.length && !T.errs.length && r.home > 5 && r.ply; if (!ok) bad++;
    console.log((ok ? 'ok    ' : 'FEHLER') + ' Wert ' + JSON.stringify(v) + ' | Karten ' + r.home + ' | Start-Fehler ' + n0 + ' | ' + [...new Set([...r.f, ...T.errs])].slice(0, 5).join(' ; '));
    await T.close() } }));
  console.log(bad ? bad + ' Prüfungen fehlgeschlagen' : 'ALLES OK (' + keys.length + ' Schlüssel)'); process.exit(bad ? 1 : 0);
})();

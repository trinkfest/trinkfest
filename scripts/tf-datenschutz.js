/* Datenschutzerklärung: App und datenschutz.html gleich, alle Online-Spiele mit App-Namen genannt, lesbar auf dem Handy. node scripts/tf-datenschutz.js [--shot ordner] */
const { open, args } = require('./tf-pw'), fs = require('fs'), path = require('path'); const A = args(); let bad = 0;
const ok = (n, v, x) => { if (!v) bad++; console.log((v ? 'ok    ' : 'FEHLT ') + n + (v || x == null ? '' : ' ' + JSON.stringify(x))) };
(async () => {
  const t = await open({ lang: 'de' }), p = t.page, web = fs.readFileSync(path.join(__dirname, '..', 'datenschutz.html'), 'utf8');
  for (const l of ['de', 'en']) {
    await p.evaluate(l => { setLang(l); openSet(); view11('dp') }, l); await p.waitForTimeout(700);
    const r = await p.evaluate(([l, web]) => {
      const txt = h => { const d = new DOMParser().parseFromString(h, 'text/html'); d.querySelectorAll('script,style').forEach(x => x.remove()); return d.body.textContent.replace(/\s+/g, '').replace(/TrinkFestPremium-?[Ss]tatus/g, 'Premium-Status').replace(/Premiumstatus/g, 'Premium-Status') };
      const a = txt(PRIV[l]), w = txt(web), T = PRIV[l].match(/<h4>4\.[^<]*/)[0], e = document.getElementById('s11-dp');
      return { gleich: w.includes(a), abs: PRIV[l].split(/(?=<h4>)/).filter(x => !w.includes(txt(x))).map(x => x.slice(4, 40)), T, namen: [8, 10, 1, 2, 12].map(i => GN(i)), breit: e.scrollWidth <= e.clientWidth + 1, crash: e.innerText.includes(l == 'de' ? 'Liste der letzten Abstürze' : 'list of the most recent crashes'), datum: /25\.12\.2026|25 Dec 2026/.test(e.innerText) };
    }, [l, web]);
    ok(l + ' App = Webseite', r.gleich, r.abs); r.namen.forEach(n => ok(`${l} nennt „${n}“`, r.T.includes(n), r.T));
    ok(l + ' Absturz-Erkennung', r.crash); ok(l + ' Stand', r.datum); ok(l + ' nicht zu breit', r.breit);
    ok(l + ' Löschen richtig beschrieben', await p.evaluate(() => !/kannst alles jederzeit löschen|delete everything anytime/.test(document.getElementById('s11-dp').innerText)));
    if (A.shot) { await p.evaluate(() => [...document.querySelectorAll('#s11-dp h4')].find(h => /^3\./.test(h.textContent)).scrollIntoView()); await p.waitForTimeout(400); await p.screenshot({ path: `${A.shot}/ds-${l}.png`, scale: 'css' }) }
  }
  ok('keine Fehler', !t.errs.length, t.errs); await t.close(); console.log(bad ? 'FEHLER: ' + bad : 'ALLES OK'); process.exit(bad ? 1 : 0);
})();

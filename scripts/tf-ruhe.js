/* Prüft v225: Ton schläft nach 10 s und wacht beim nächsten Ton wieder auf, Ton aus weckt nichts, Boom-Schleife stoppt,
   Deko ruht nach 30 s und läuft nach Berührung weiter, Schätzfragen-/Emoji-Timer enden beim Schließen. npm run -s ruhe (ca. 45 s) */
const { open } = require('./tf-pw');
/* WebKit unter Windows hat keinen AudioContext: dort mit --chrome starten, Berührung = Mausklick */
const CH = process.argv.includes('--chrome');
(async () => {
  const { page: p, errs, close } = await open(); if (CH) p.touchscreen.tap = (x, y) => p.mouse.click(x, y); let bad = 0;
  const ok = (n, v, x) => { if (!v) bad++; console.log((v ? 'ok   ' : 'FEHLT ') + n + (x != null ? ' (' + x + ')' : '')) };
  const st = () => p.evaluate(() => TFS.ctx().state), idle = () => p.evaluate(() => document.documentElement.classList.contains('tfidle'));
  await p.touchscreen.tap(195, 5); for (let i = 0; i < 12 && await st() != 'running'; i++) await p.waitForTimeout(250); /* langsamer Rechner: bis 3 s */ ok('Ton wach nach Tippen', await st() == 'running', await st());
  await p.evaluate(() => { bxprev(); openQ(); TFS.ctx() }); await p.waitForTimeout(500);
  const lauf = await p.evaluate(() => [bxAC.state, bxSil && !bxSil.paused, sqUT != null].join());
  await p.evaluate(() => gm13.classList.remove('on')); await p.waitForTimeout(400);
  ok('Schätzfragen-Timer endet beim Schließen', await p.evaluate(() => sqUT == null), 'vorher ' + lauf);
  await p.waitForTimeout(11000);
  ok('Ton schläft nach 10 s', await st() == 'suspended', await st());
  ok('Boom-Ton + stumme Schleife schlafen', await p.evaluate(() => bxAC.state == 'suspended' && (!bxSil || bxSil.paused)));
  const w = await p.evaluate(async () => { const c = TFS.ctx(), an = c.createAnalyser(); TFS.out().connect(an); const b = new Float32Array(an.fftSize), t0 = performance.now(); TFSnd('ok'); let max = 0, at = 0;
    while (performance.now() - t0 < 900) { await new Promise(r => setTimeout(r, 8)); an.getFloatTimeDomainData(b); const m = Math.max(...b.map(Math.abs)); if (m > .005 && !at) at = Math.round(performance.now() - t0); max = Math.max(max, m) } return { state: c.state, max: +max.toFixed(3), at } });
  ok('Ton ohne Tippen kommt trotzdem', w.state == 'running' && w.max > .01, JSON.stringify(w));
  await p.evaluate(() => bxtick(true, false)); await p.waitForTimeout(300); ok('Boom tickt wieder', await p.evaluate(() => bxAC.state) == 'running');
  await p.waitForTimeout(18500); ok('Deko ruht nach 30 s', await idle() && await p.evaluate(() => document.getAnimations().filter(a => a.playState == 'running' && a.effect.getTiming().iterations === Infinity && a.effect.target.checkVisibility()).length) == 0);
  await p.evaluate(() => TFS.set(false)); await p.touchscreen.tap(195, 5); await p.waitForTimeout(400);
  ok('Berührung weckt die Deko', !await idle()); ok('Ton aus: Tippen weckt den Ton nicht', await st() == 'suspended', await st());
  await p.evaluate(() => TFS.set(true)); await p.touchscreen.tap(195, 5); for (let i = 0; i < 12 && await st() != 'running'; i++) await p.waitForTimeout(250); ok('Ton wieder an', await st() == 'running');
  ok('keine Fehler', !errs.length, errs.slice(0, 3).join(' | ')); await close(); process.exit(bad ? 1 : 0);
})();

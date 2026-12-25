/* Strom-Messung: npm run -s energie [-- --sek 2] [--nur home,nick] [--ruhe]     (ca. 1 Minute)
   Alte Fassung vergleichen: git show HEAD:index.html > /tmp/alt.html; TF_HTML=/tmp/alt.html npm run -s energie
   Allein laufen lassen (andere Playwright-Tests gleichzeitig verfälschen die CPU-Werte).
   Je Bildschirm, ohne Berührung: CPU % aller WebKit-Prozesse, laufende sichtbare Endlos-Animationen
   (gpu = nur transform/opacity/filter, mal = zeichnet jedes Bild neu, lay = rechnet Layout neu), Timer/rAF je s, wacher Ton (Kontexte+Audio).
   --ruhe = 32 s nichts tun, dann messen: Deko steht (tfidle), Ton schläft. */
const { open, args } = require('./tf-pw');
const { execSync } = require('child_process');
const a = args(), SEK = +a.sek || 2, NUR = a.nur ? String(a.nur).split(',') : null;
const t2s = t => t.split(/[-:]/).reduce((s, x) => s * 60 + parseFloat(x.replace(',', '.')), 0);
/* nur Prozesse, die DIESES Skript gestartet hat: vorher/nachher-Vergleich der PIDs */
const WIN = process.platform == 'win32'; /* Windows: gleiche Werte über Get-Process */
const ps = () => WIN ? execSync(`powershell -NoProfile -Command "Get-Process | Where-Object { $_.Path -like '*ms-playwright*webkit*' } | ForEach-Object { '{0} {1}' -f $_.Id, [int64]$_.TotalProcessorTime.TotalMilliseconds }"`, { encoding: 'utf8' }).split('\n').map(l => l.trim().split(' ')).filter(x => x.length == 2).map(x => [x[0], +x[1] / 1000]) : execSync('ps -Axo pid=,time=,command=', { encoding: 'utf8', maxBuffer: 1e8 }).split('\n').filter(l => /ms-playwright.*webkit|com\.apple\.WebKit/i.test(l) && /ms-playwright/.test(l)).map(l => { const m = l.trim().match(/^(\d+)\s+(\S+)\s+(.*)$/); return [m[1], t2s(m[2])] });
(async () => {
  const alt = new Set(ps().map(x => x[0]));
  const { page, errs, close } = await open({ init: () => {
    const c = window.__c = { t: 0, r: 0, ac: [], au: [] }, si = setInterval, ra = requestAnimationFrame, st = setTimeout;
    window.setInterval = (f, ...x) => si(typeof f == 'function' ? (...y) => { c.t++; return f(...y) } : f, ...x);
    window.setTimeout = (f, ...x) => st(typeof f == 'function' ? (...y) => { c.t++; return f(...y) } : f, ...x);
    window.requestAnimationFrame = f => ra(t => { c.r++; f(t) });
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) window.AudioContext = window.webkitAudioContext = class extends AC { constructor(...x) { super(...x); c.ac.push(this) } };
    const pl = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { if (!c.au.includes(this)) c.au.push(this); return pl.call(this) };
  } });
  const cpu = () => ps().filter(x => !alt.has(x[0])).reduce((s, x) => s + x[1], 0);
  let sum = 0, n = 0;
  const mess = async name => {
    await page.waitForTimeout(1200);
    await page.evaluate(() => { __c.t = __c.r = 0 });
    const c0 = cpu(), t0 = Date.now(); await page.waitForTimeout(SEK * 1000);
    const pc = (cpu() - c0) / ((Date.now() - t0) / 1000) * 100;
    const r = await page.evaluate(() => {
      const o = { gpu: 0, mal: 0, lay: 0, w: {} };
      document.getAnimations().forEach(x => {
        if (x.playState != 'running' || !x.effect || x.effect.getTiming().iterations !== Infinity) return;
        const e = x.effect.target; if (!e || (e.checkVisibility && !e.checkVisibility({ visibilityProperty: true }))) return;
        const p = new Set(); x.effect.getKeyframes().forEach(k => Object.keys(k).forEach(q => { if (!/^(offset|computedOffset|easing|composite)$/.test(q)) p.add(q) }));
        const L = [...p], k = L.some(q => /^(top|left|right|bottom|width|height|margin|padding)/.test(q)) ? 'lay' : L.every(q => /^(transform|opacity|translate|scale|rotate|filter)$/.test(q)) ? 'gpu' : 'mal';
        o[k]++; const nm = (k == 'gpu' ? '' : k + ':') + x.animationName; o.w[nm] = (o.w[nm] || 0) + 1 });
      o.t = __c.t; o.r = __c.r; o.ac = __c.ac.filter(x => x.state == 'running').length; o.au = __c.au.filter(x => !x.paused).length; return o });
    sum += pc; n++;
    console.log(`${name.padEnd(26)} CPU ${pc.toFixed(1).padStart(5)} %  gpu ${String(r.gpu).padStart(2)} mal ${String(r.mal).padStart(2)} lay ${String(r.lay).padStart(2)}  Timer/s ${(r.t / SEK).toFixed(1).padStart(5)} rAF/s ${(r.r / SEK).toFixed(0).padStart(3)}  Ton ${r.ac}+${r.au}  ${Object.entries(r.w).map(([k, v]) => k + (v > 1 ? '×' + v : '')).join(' ')}`);
  };
  await page.touchscreen.tap(195, 5);
  const S = {
    home: () => { }, circle: () => pick(0), boom: () => pick(7), emoji: () => pick(10), zufall: () => openZF(),
    einst: () => { gm11.classList.add('on'); view11('main') },
    nick: () => { pick(3); BP = ['Anna', 'Ben']; bstart() }, ass: () => { pick(4); AP = ['Anna', 'Ben']; astart() },
    pferd: () => { openR(); RP = [{ n: 'Timon', s: 0, b: 2 }, { n: 'Lea', s: 2, b: 3 }]; rpay(); rpaid = rpaid.map(() => true); rstart(); rdraw() },
    bus: () => { openBus(); bnNm.value = 'Timon'; bpSolo(); setTimeout(() => { bpStartO(); BPH.pl.forEach(x => x.rdy = true); bpPyStart() }, 300) },
    duell: () => { N = ['Anna', 'Ben']; openD(); DLP = N.slice(); dlV('su') }, duelltp: () => { N = ['Anna', 'Ben']; openD(); DLP = N.slice(); dlStart(); setTimeout(() => dlV('tp'), 300) }
  };
  for (const n of a.ruhe ? (NUR || ['home']) : Object.keys(S).filter(n => !NUR || NUR.includes(n))) {
    await page.evaluate(S[n]).catch(e => errs.push(n + ': ' + e.message));
    if (!a.ruhe) await page.evaluate(() => document.dispatchEvent(new Event('input'))); /* wie eine Berührung: Ruhemodus aus */
    if (a.ruhe) await page.waitForTimeout(32000);
    if (a.js) await page.evaluate(a.js);
    await mess(n + (a.ruhe ? ' · 32 s Ruhe' : ''));
    await page.evaluate(() => { try { bpStop() } catch (e) { } document.querySelectorAll('.md.on,.gm.on').forEach(x => x.classList.remove('on')) });
    await page.waitForTimeout(600);
  }
  console.log(`Schnitt CPU ${(sum / n).toFixed(1)} %`); if (errs.length) console.log('FEHLER', [...new Set(errs)].slice(0, 8));
  await close();
})();

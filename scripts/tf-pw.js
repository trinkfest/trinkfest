/* Gemeinsamer Test-Helfer (Playwright, headless, 390x844).
   Startet einen eigenen kleinen Webserver für den Projektordner, öffnet index.html
   mit „18+ bestätigt“, schließt Startfenster und sammelt Konsolenfehler.
   Browser fehlt? Einmal: npx playwright-core install chromium-headless-shell
   Standard = wie auf dem iPhone: Safari-Technik (WebKit), Touch/Handy-Modus und iPhone-Ränder
   (oben Notch 47 px + unten Home-Balken 34 px bei Höhe ≥ 800, sonst 20/0 wie iPhone SE).
   --chrome (oder open({chrome:true})) = alter Chrome-Lauf ohne Ränder.  WebKit fehlt? Einmal: npx playwright-core install webkit */
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium, webkit } = require('playwright-core');
const CH = process.argv.includes('--chrome');
const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };

function serve() {
  return new Promise(res => {
    const srv = http.createServer((q, r) => {
      let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]).replace(/^\/+/, '') || 'index.html');
      if (process.env.TF_HTML && f == path.join(ROOT, 'index.html')) { r.writeHead(200, { 'Content-Type': 'text/html' }); return fs.createReadStream(process.env.TF_HTML).pipe(r) } /* andere Fassung zum Vergleich */
      if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end() }
      r.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
    }).listen(0, () => res(srv));
  });
}

/* o.clock = true: Zeit läuft nur mit runFor (Spiele vorspulen) */
async function open(o = {}) {
  const srv = await serve(), port = srv.address().port;
  const wk = !(o.chrome || CH);
  const browser = await (wk ? webkit : chromium).launch();
  const page = await browser.newPage(Object.assign({ viewport: { width: 390, height: 844 }, deviceScaleFactor: o.dpr || 1 }, wk ? { isMobile: true, hasTouch: true } : {}));
  /* iPhone-Ränder: fit() setzt --sat/--sab mit env(safe-area-inset-…), das ist im Testbrowser 0 → hier durch echte iPhone-Werte ersetzen */
  if (wk) await page.addInitScript(() => { const sp = CSSStyleDeclaration.prototype.setProperty;
    CSSStyleDeclaration.prototype.setProperty = function (n, v, p) { if (typeof v == 'string' && (n == '--sat' || n == '--sab')) { const big = innerHeight >= 800;
      v = v.replace('env(safe-area-inset-top,0px)', (big ? 47 : 20) + 'px').replace('env(safe-area-inset-bottom,0px)', (big ? 34 : 0) + 'px') } return sp.call(this, n, v, p) } });
  const errs = [];
  page.on('pageerror', e => errs.push(e.message));
  page.on('console', m => { if (m.type() == 'error' && !/Failed to load resource|navigator\.vibrate/.test(m.text())) errs.push(m.text()) });
  if (o.clock) await page.clock.install();
  if (o.init) await page.addInitScript(o.init);
  await page.addInitScript(() => { try { localStorage.setItem('tf_age', '1'); localStorage.setItem('tf18', '1') } catch (e) { } });
  await page.goto(`http://localhost:${port}/index.html`);
  if (o.clock) await page.clock.runFor(5000); else await page.waitForTimeout(4500);
  await page.evaluate(([lang, mode]) => {
    document.querySelectorAll('.tfov,.md.on').forEach(x => x.remove());
    if (lang) LANG = lang; if (mode) MODE = mode == 'normal' ? 'cards' : 'beer';
  }, [o.lang, o.mode]);
  const run = ms => o.clock ? page.clock.runFor(ms) : page.waitForTimeout(ms);
  const close = async () => { await browser.close(); srv.close() };
  return { page, errs, run, close };
}

/* einfache Argumente: --name wert / --flag */
function args(argv = process.argv.slice(2)) {
  const a = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k == '--chrome') { a.chrome = true; continue }
    if (k.startsWith('--')) { const n = argv[i + 1]; if (n == null || n.startsWith('--')) a[k.slice(2)] = true; else { a[k.slice(2)] = n; i++ } }
    else a._.push(k);
  }
  return a;
}
module.exports = { open, args, ROOT };

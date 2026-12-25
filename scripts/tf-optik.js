/* Optik + Barrierefreiheit messen: Startseite, alle Spiele (Menü + erste Spielansicht), Einstellungen, Hilfe.
   node scripts/tf-optik.js [--only 390|375] [--lang de|en] [--mode party|normal] [--art lap,mitte,kontrast,name,klein]
   lap = zwei Texte liegen übereinander · mitte = Beschriftung im Knopf nicht mittig · kontrast = unter WCAG AA
   name = antippbar ohne Namen für VoiceOver · klein = Tippfläche unter 32 px
   Die 8 Kombinationen laufen zu viert gleichzeitig (ca. 1 Minute). */
const { open, args } = require('./tf-pw');
const a = args(), ART = a.art ? a.art.split(',') : null;
const NAMES = ['Maximilian-Alexander', 'Anna', 'Christopher-Sebastian', 'Bo'];

function messen(view) {
  const out = [], vw = innerWidth, vh = innerHeight, add = (art, el, txt, d) => out.push({ view, art, el, txt: (txt || '').trim().replace(/\s+/g, ' ').slice(0, 34), d });
  const sel = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className == 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
  const da = e => e.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  /* wirklich zu sehen? Das oberste Element an der Stelle muss dazugehören */
  const oben = (el, x, y) => { if (x < 0 || y < 0 || x >= vw || y >= vh) return false; const h = document.elementsFromPoint(x, y).find(q => getComputedStyle(q).pointerEvents != 'none') || document.elementFromPoint(x, y); return h && (h == el || el.contains(h) || h.contains(el)) };
  const rgb = s => { const m = s.match(/[\d.]+/g); return m ? m.map(Number) : [0, 0, 0, 0] };
  const lum = c => { const f = c.slice(0, 3).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4 }); return .2126 * f[0] + .7152 * f[1] + .0722 * f[2] };
  const T = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) {
    if (!n.nodeValue.trim()) continue; const el = n.parentElement;
    if (!el || /^(SCRIPT|STYLE|OPTION)$/.test(el.tagName) || !da(el)) continue;
    const r = document.createRange(); r.selectNodeContents(n);
    for (const q of r.getClientRects()) {
      if (q.width < 2 || q.height < 2) continue; const x = q.left + q.width / 2, y = q.top + q.height / 2;
      if (!oben(el, x, y)) continue;
      T.push({ el, n, t: n.nodeValue, q, fs: parseFloat(getComputedStyle(el).fontSize) * (q.height / Math.max(1, parseFloat(getComputedStyle(el).lineHeight) || q.height)) });
    }
  }
  const seen = new Set(), einmal = k => seen.has(k) ? false : (seen.add(k), true);
  for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) {
    const A = T[i], B = T[j]; if (A.n == B.n) continue;
    const ix = Math.min(A.q.right, B.q.right) - Math.max(A.q.left, B.q.left), iy = Math.min(A.q.bottom, B.q.bottom) - Math.max(A.q.top, B.q.top);
    if (ix > 3 && iy > Math.min(A.q.height, B.q.height) * .35 && einmal(sel(A.el) + sel(B.el))) add('lap', sel(A.el) + ' × ' + sel(B.el), A.t.trim().slice(0, 16) + ' × ' + B.t.trim().slice(0, 16), Math.round(ix) + 'x' + Math.round(iy));
  }
  const knopf = [...document.querySelectorAll('button,a[href],[role=button],[onclick]')].filter(e => { if (!da(e)) return false; const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && oben(e, r.left + r.width / 2, r.top + r.height / 2) });
  for (const e of knopf) {
    const r = e.getBoundingClientRect(), name = (e.getAttribute('aria-label') || e.getAttribute('title') || e.textContent || '').trim() || [...e.querySelectorAll('img[alt],[aria-label]')].map(x => x.alt || x.getAttribute('aria-label')).join('');
    if (!/[\p{L}\p{N}]/u.test(name)) add('name', sel(e), e.textContent, 'Zeichen „' + name.slice(0, 6) + '“');
    if (Math.min(r.width, r.height) < 32) add('klein', sel(e), name, Math.round(r.width) + 'x' + Math.round(r.height));
    const cs = getComputedStyle(e), box = e.tagName == 'BUTTON' || cs.backgroundImage != 'none' || rgb(cs.backgroundColor)[3] !== 0;
    const mine = T.filter(t => e.contains(t.el)); if (!box || !mine.length || e.querySelector('svg,img,canvas')) continue;
    const l = Math.min(...mine.map(t => t.q.left)), re = Math.max(...mine.map(t => t.q.right)), o = Math.min(...mine.map(t => t.q.top)), u = Math.max(...mine.map(t => t.q.bottom));
    const dx = (l + re) / 2 - (r.left + r.right) / 2, dy = (o + u) / 2 - (r.top + r.bottom) / 2;
    if ((cs.textAlign == 'center' || cs.justifyContent == 'center') && Math.abs(dx) > 2) add('mitte', sel(e), name, 'x ' + dx.toFixed(1));
    if (r.height < 90 && Math.abs(dy) > 2.5) add('mitte', sel(e), name, 'y ' + dy.toFixed(1));
  }
  for (const t of T) {
    if (!/[\p{L}\p{N}]/u.test(t.t)) continue; const cs = getComputedStyle(t.el), f = rgb(cs.webkitTextFillColor || cs.color); if (f[3] === 0) continue;
    let b = t.el, bg = null; while (b) { const c = getComputedStyle(b); if (c.backgroundImage != 'none') { const st = c.backgroundImage.match(/rgba?\([^)]+\)/g); if (!st || /url\(/.test(c.backgroundImage)) { bg = 0; break } const zu = st.map(rgb).filter(x => x[3] === undefined || x[3] > .95); if (zu.length) { bg = zu; break } } const k = rgb(c.backgroundColor); if (k[3] === undefined || k[3] > .95) { bg = [k]; break } b = b.parentElement }
    if (!bg || (f[3] !== undefined && f[3] < .3)) continue;
    const al = f[3] === undefined ? 1 : f[3], mitte = [0, 1, 2].map(i => bg.reduce((s, c) => s + c[i], 0) / bg.length), vg = [0, 1, 2].map(i => f[i] * al + mitte[i] * (1 - al));
    const x = lum(vg), y = lum(mitte), k = (Math.max(x, y) + .05) / (Math.min(x, y) + .05), gross = t.q.height > 28;
    if (k < (gross ? 3 : 4.5) && einmal('k' + sel(t.el))) add('kontrast', sel(t.el), t.t, k.toFixed(2) + (gross ? ' groß' : ''));
  }
  return out;
}

const SPIELE = { 0: ['Circle', 'N=__NM.slice();start()'], 2: ['Pferderennen', ''], 3: ['OldNick', 'BP=__NM.slice();bstart()'], 4: ['Ass', 'astart()'], 11: ['Zungenbrecher', 'zstart()'], 10: ['Emoji', ''], 12: ['Sekunden', ''],
  7: ['Boom', 'bxstart()'], 9: ['WerWuerde', 'wrstart()'], 8: ['Schaetzfragen', ''], 1: ['Busfahren', ''], 13: ['Duell', ''] };

async function lauf([W, H, lang, mode]) {
  const t = await open({ lang, mode }), p = t.page, res = [];
  const m = async v => { try { res.push(...await p.evaluate(messen, v)) } catch (e) { res.push({ view: v, art: 'TESTFEHLER', el: '', txt: e.message.slice(0, 90), d: '' }) } };
  const js = (c, x) => p.evaluate(([c, x]) => { try { eval(c) } catch (e) { return e.message } }, [c, x]);
  const zu = () => p.evaluate(() => document.querySelectorAll('.gm.on,.md.on').forEach(x => x.classList.remove('on')));
  await p.setViewportSize({ width: W, height: H });
  await p.evaluate(nm => { window.__NM = nm; PLY.length = 0; PLY.push(...nm); try { localStorage.setItem('tf_ply', JSON.stringify(nm)); hub(); refreshText() } catch (e) { } dispatchEvent(new Event('resize')) }, NAMES);
  await t.run(700); await m('Startseite');
  for (const [i, [name, st]] of Object.entries(SPIELE)) {
    await zu(); await js(`pick(${i})`); await t.run(650); await m(name + ' Menü');
    if (st) { await js(st); await t.run(800); await m(name + ' Spiel') }
  }
  for (const [name, c] of [['Zufall', 'openZF()'], ['PassThePhone', 'openPP()'], ['Wahrheit', 'openWO()'], ['Einstellungen', 'openG(11)'], ['Premium', 'openPW()']]) { await zu(); const f = await js(c); await t.run(700); if (f) res.push({ view: name, art: 'TESTFEHLER', el: c, txt: f, d: '' }); else await m(name) }
  const tag = `${W} ${lang} ${mode}`; res.forEach(r => r.tag = tag); if (t.errs.length) res.push(...t.errs.slice(0, 3).map(e => ({ view: tag, art: 'JS-FEHLER', el: '', txt: e.slice(0, 120), d: '', tag })));
  await t.close(); return res;
}

(async () => {
  const q = []; for (const [W, H] of [[390, 844], [375, 667]]) for (const l of ['de', 'en']) for (const m of ['party', 'normal']) if ((!a.only || a.only == W) && (!a.lang || a.lang == l) && (!a.mode || a.mode == m)) q.push([W, H, l, m]);
  const all = []; await Promise.all([0, 1, 2, 3].map(async () => { while (q.length) all.push(...await lauf(q.shift())) }));
  const g = {}; for (const r of all) { if (ART && !ART.includes(r.art) && !/FEHLER/.test(r.art)) continue; const k = r.art + ' | ' + r.view + ' | ' + r.el + ' | ' + r.txt; (g[k] = g[k] || []).push(r.tag + ' ' + r.d) }
  Object.keys(g).sort().forEach(k => console.log(k + ' → ' + g[k][0] + (g[k].length > 1 ? ' +' + (g[k].length - 1) : '')));
  const z = {}; Object.keys(g).forEach(k => { const x = k.split(' | ')[0]; z[x] = (z[x] || 0) + 1 }); console.log('Summe', JSON.stringify(z));
  process.exit(z.lap || z.mitte || z['JS-FEHLER'] || z.TESTFEHLER ? 1 : 0);
})();

/* Gesamtprüfung „Schrift über Kachelrand“ (Block 41).
   Öffnet Startseite, jedes Spiel (Menü + erste Spielansicht) und die Duell-Seiten
   und misst, ob ein Text über den Rand seiner Kachel/seines Knopfs ragt.
   npm run -s textrand [-- --only 390 --lang de --mode party --all]
   Ausgabe: Ansicht | Größe Sprache Modus | Element | Text | Pixel zu viel (l/r/o/u) */
const { open, args } = require('./tf-pw');
const a = args();
const SIZES = [[390, 844], [375, 667]].filter(s => !a.only || s[0] == +a.only);
const LANGS = a.lang ? [a.lang] : ['de', 'en'], MODES = a.mode ? [a.mode] : ['party', 'normal'];
const NAMES = ['Maximilian-Alexander', 'Anna', 'Christopher-Sebastian', 'Bo', 'Franziska-Johanna', 'Cem'];

/* läuft im Browser: misst alle sichtbaren Texte */
function measure(view) {
  const out = [], seen = new Set(), vw = innerWidth, vh = innerHeight;
  const hasBox = b => {
    if (b.tagName == 'BUTTON' || b.tagName == 'INPUT') return true;
    const cs = getComputedStyle(b);
    const bord = ['Top', 'Right', 'Bottom', 'Left'].some(s => parseFloat(cs['border' + s + 'Width']) > 0 && cs['border' + s + 'Style'] != 'none' && !/rgba\([^)]*,\s*0\)$/.test(cs['border' + s + 'Color']));
    const bg = !/^(rgba\(0, 0, 0, 0\)|transparent)$/.test(cs.backgroundColor) || cs.backgroundImage != 'none';
    return bord || bg || cs.boxShadow != 'none';
  };
  const sel = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className == 'string' && e.className.trim() ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '');
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n;
  while ((n = w.nextNode())) {
    const txt = n.nodeValue.trim(); if (!txt) continue;
    const el = n.parentElement; if (!el || /^(SCRIPT|STYLE|OPTION)$/.test(el.tagName)) continue;
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const rg = document.createRange(); rg.selectNodeContents(n);
    const rs = [...rg.getClientRects()].filter(r => r.width > 0 && r.height > 0); if (!rs.length) continue;
    const t = { l: Math.min(...rs.map(r => r.left)), r: Math.max(...rs.map(r => r.right)), t: Math.min(...rs.map(r => r.top)), b: Math.max(...rs.map(r => r.bottom)) };
    if (t.r < 0 || t.l > vw || t.b < 0 || t.t > vh) continue; // außerhalb des Bildschirms
    let b = el; while (b && b != document.body && !hasBox(b)) b = b.parentElement;
    if (!b || b == document.body || /^(s0|home)$/.test(b.id) || b.classList.contains('gm')) continue;
    // abgeschnitten: ein Vorfahr (bis zur Kachel) mit overflow hidden schneidet die Schrift ab (z. B. „…“)
    for (let c = el; c && c != document.body && !c.classList.contains('gm'); c = c.parentElement) {
      if (getComputedStyle(c).overflowX == 'visible') continue;
      const cr = c.getBoundingClientRect(), cut = Math.round(Math.max(t.r - cr.right, cr.left - t.l));
      if (cut > 1 && c.clientWidth > 0) {
        const k = sel(c) + '|cut|' + txt.slice(0, 30); if (!seen.has(k)) { seen.add(k); out.push({ view, box: sel(c), txt: txt.slice(0, 40), d: 'abgeschnitten ' + cut }) }
        break;
      }
    }
    const br = b.getBoundingClientRect();
    if (br.width < 8 || br.height < 8) continue;
    // Box-Kante mit Rundung: Schrift darf horizontal 1 px, vertikal 4 px (Zeilenhöhe) überstehen
    const d = { l: Math.round(br.left - t.l), r: Math.round(t.r - br.right), o: Math.round(br.top - t.t), u: Math.round(t.b - br.bottom) };
    if (d.l > 1 || d.r > 1 || d.o > 4 || d.u > 4) {
      const k = sel(b) + '|' + txt.slice(0, 30); if (seen.has(k)) continue; seen.add(k);
      out.push({ view, box: sel(b), txt: txt.slice(0, 40), d: Object.entries(d).filter(([, v]) => v > (v === d.l || v === d.r ? 1 : 4)).map(([k, v]) => k + v).join(' ') });
    }
  }
  return out;
}

const GAMES = { // pick-Nummer: [Name, Start der ersten Spielansicht]
  0: ['Circle', 'N=__NM.slice();start()'], 2: ['Pferderennen', ''], 3: ['OldNick', 'BP=__NM.slice();bstart()'],
  4: ['Ass', 'astart()'], 11: ['Zungenbrecher', 'zstart()'], 10: ['Emoji', ''], 12: ['Sekunden', ''],
  7: ['Boom', 'bxstart()'], 9: ['WerWuerde', 'wrstart()'], 5: ['Kartensaufen', 'ksstart()'], 8: ['Schaetzfragen', ''],
  1: ['Busfahren', ''], 13: ['Duell', ''], 14: ['Wuerfelfieber', 'wfStart()'], 15: ['Kartenchaos', '']
};

(async () => {
  let all = [], errsAll = [];
  for (const [W, H] of SIZES) for (const lang of LANGS) for (const mode of MODES) {
    const t = await open({ lang, mode }), p = t.page, tag = `${W} ${lang} ${mode}`;
    await p.setViewportSize({ width: W, height: H });
    await p.evaluate(nm => { window.__NM = nm; PLY.length = 0; PLY.push(...nm); try { localStorage.setItem('tf_ply', JSON.stringify(nm)) } catch (e) { } if (typeof hub == 'function') try { hub() } catch (e) { } if (typeof refreshText == 'function') try { refreshText() } catch (e) { } }, NAMES);
    await t.run(600);
    const res = [];
    res.push(...await p.evaluate(measure, 'Startseite'));
    for (const [i, [name, st]] of Object.entries(GAMES)) {
      try {
        await p.evaluate(i => { document.querySelectorAll('.gm.on,.md.on,.tfov').forEach(x => x.classList ? x.classList.remove('on') : 0); pick(+i) }, i);
        await t.run(700);
        res.push(...await p.evaluate(measure, name + ' Menü'));
        if (st) {
          await p.evaluate(st => { try { eval(st) } catch (e) { window.__st = e.message } }, st);
          await t.run(900);
          res.push(...await p.evaluate(measure, name + ' Spiel'));
        }
        if (i == 13) { // Duell: alle Seiten wie im overflow-Skript
          for (const v of ['rn', 'tp', 'gs', 'rs', 'en']) {
            await p.evaluate(async v => {
              const sl = ms => new Promise(r => setTimeout(r, ms));
              if (v == 'rn') { DLP = __NM.slice(0, 4); dlToRn() }
              else if (v == 'tp') { dlStart(); await sl(50); if (dlBettors().length) dlV('tp') }
              else if (v == 'gs') { DLS.gl[0] = dlList()[0].id; DLS.gi = 0; dlV('gs') }
              else if (v == 'rs') { DLS.res = [DLS.a, DLS.a, DLS.b]; DLS.rr = { lc: { [DLS.a]: 1, [DLS.b]: 2 }, rw: DLS.a }; DLS.tipRes = dlBettors().map(i => ({ i, h: DLS.a, n: 2, ok: false })); DLS.rnd = 1; dlV('rs') }
              else dlV('en');
            }, v);
            await t.run(400);
            res.push(...await p.evaluate(measure, 'Duell ' + v));
          }
          await p.evaluate(() => closeD());
        }
      } catch (e) { res.push({ view: name, box: 'TESTFEHLER', txt: e.message.slice(0, 80), d: '' }) }
    }
    res.forEach(r => r.tag = tag);
    all.push(...res);
    if (t.errs.length) errsAll.push(tag + ': ' + t.errs.slice(0, 3).join(' | '));
    await t.close();
  }
  // zusammenfassen: gleiche Fundstelle in mehreren Größen/Sprachen nur einmal
  const g = {};
  for (const r of all) { const k = r.view + ' | ' + r.box + ' | ' + r.txt; (g[k] = g[k] || []).push(r.tag + (r.d ? ' (' + r.d + ')' : '')) }
  for (const [k, v] of Object.entries(g)) console.log(k, '→', a.all ? v.join('; ') : v[0] + (v.length > 1 ? ` +${v.length - 1}` : ''));
  console.log(Object.keys(g).length ? Object.keys(g).length + ' Fundstellen' : 'Keine Schrift über Kachelrand');
  console.log(errsAll.length ? 'JS-Fehler:\n' + errsAll.join('\n') : 'Keine JS-Fehler');
})();

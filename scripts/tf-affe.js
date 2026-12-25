/* Affentest: tippt zufällig durch jedes Spiel und meldet jeden Skriptfehler mit den letzten Tipps davor.
   node scripts/tf-affe.js [--seed 1] [--tipps 45] [--nur 3,13] [--lang de|en]
   4 Browser gleichzeitig, Zeit wird vorgespult (page.clock), ca. 1 Minute. Gleicher Seed = gleiche Tipps. */
const { open, args } = require('./tf-pw');
const a = args(), SEED = +a.seed || 1, TIPPS = +a.tipps || 45, NUR = a.nur ? String(a.nur).split(',') : null;
/* gleich ins laufende Spiel springen, sonst bleibt der Zufall in den Menüs hängen */
const S = { 0: 'N=PLY.slice();start()', 2: "RP=[{n:'Anna',s:0,b:2},{n:'Ben',s:2,b:3}];rpay();rpaid=rpaid.map(()=>true);rstart()", 3: 'BP=PLY.slice();bstart()', 4: 'AP=PLY.slice();astart()', 11: 'zstart()', 7: 'BXP=PLY.slice();BXC.forEach(c=>bxSel.add(c.k));bxstart()', 9: 'WRP=PLY.slice();WRQ.forEach(c=>wrSel.add(c.k));wrstart()', 1: "bnNm.value='Anna';bpSolo();setTimeout(()=>{bpStartO();BPH.pl.forEach(x=>x.rdy=true);bpPyStart()},300)", 13: 'N=PLY.slice();DLP=PLY.slice();dlStart()' };
const ZIELE = [...[0, 2, 3, 4, 11, 10, 12, 7, 9, 8, 1, 13].flatMap(i => [['pick' + i, `pick(${i})`]].concat(S[i] ? [['pick' + i + '-spiel', `pick(${i});${S[i]}`]] : [])), ['zufall', 'openZF()'], ['pass', 'openPP()'], ['wahrheit', 'openWO()'], ['einstellungen', 'openSet()'], ['start', '1']].filter(z => !NUR || NUR.includes(z[0].replace(/pick|-spiel/g, '')) || NUR.includes(z[0]));

const stat = { tipps: 0, nach: 0 };
/* ein Bereich darf höchstens 60 s dauern, sonst wird er als Hänger gemeldet */
const GRENZE = 60e3;
async function arbeiter(nr, q, funde) {
  const lang = a.lang || (nr % 2 ? 'en' : 'de'), mode = nr > 1 ? 'normal' : 'party';
  const t = await open({ clock: true, lang, mode }), p = t.page; let s = SEED * 7919 + nr * 104729 + 1, letzte = [];
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  /* keine echten Verbindungen und keine Seitenwechsel im Test */
  await p.route(/supabase\.co|apple\.com|google/, r => r.abort());
  await p.evaluate(() => { window.__kl = 0; addEventListener('click', () => __kl++, true); window.open = () => null; PLY.length = 0; PLY.push('Anna', 'Ben', 'Cem', 'Dora'); try { localStorage.setItem('tf_ply', JSON.stringify(PLY)) } catch (e) { } });
  while (q.length) {
    const [name, start] = q.shift(); letzte = [];
    const pruef = wo => { while (t.errs.length) funde.push({ name, tag: lang + ' ' + mode, e: t.errs.shift(), wo: wo + ': ' + letzte.slice(-5).join(' > ') }) };
    const wache = setTimeout(() => { funde.push({ name, tag: lang + ' ' + mode, e: 'HÄNGT länger als 60 s', wo: letzte.slice(-5).join(' > ') + ' | ' + p.url().slice(0, 80) }); p.context().browser().close().catch(() => { }) }, GRENZE);
    try {
      await p.evaluate(c => { document.querySelectorAll('.gm.on,.md.on').forEach(x => x.classList.remove('on')); eval(c) }, start); await t.run(900); pruef('Öffnen');
      for (let i = 0; i < TIPPS; i++) {
        const z = await p.evaluate(r => {
          const L = [...document.querySelectorAll('button,[role=button],[onclick],canvas,.sc,.card,.dar *')].filter(e => { if (e.closest('a[href]') || e.disabled || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false; const b = e.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2; if (b.width < 6 || b.height < 6 || x < 0 || y < 0 || x > innerWidth || y > innerHeight) return false; const h = document.elementFromPoint(x, y); return h && (h == e || e.contains(h)) });
          const zu = e => /back|zurück|✕|×/i.test((e.getAttribute('aria-label') || '') + e.textContent) || e.classList.contains('x'); const M = L.filter(e => !zu(e)), P = M.length && r[1] < .93 ? M : L; if (!P.length) return null;
          const H = P.filter(x => x.matches('.bt,.bgo,.sc,.card')), W = H.length && r[4] < .5 ? H : P, e = W[Math.floor(r[0] * W.length)], b = e.getBoundingClientRect(); return { x: b.left + b.width * (.2 + .6 * r[2]), y: b.top + b.height * (.2 + .6 * r[3]), n: (e.id ? '#' + e.id : e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0]) + ' „' + (e.textContent || '').trim().slice(0, 16) + '“' };
          }, [rnd(), rnd(), rnd(), rnd(), rnd()]);
        if (!z) { await t.run(1500); pruef('Warten'); continue }
        letzte.push(z.n); const k0 = await p.evaluate(() => __kl); await p.touchscreen.tap(z.x, z.y); await t.run(40); stat.tipps++;
        /* Tipp kam nicht als Klick an (Eigenheit des Testbrowsers unter Windows): Klick nachholen */
        if (await p.evaluate(() => __kl) == k0) { stat.nach++; await p.evaluate(z => { const e = document.elementFromPoint(z.x, z.y); if (e && !e.closest(':disabled')) e.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, clientX: z.x, clientY: z.y })) }, z) } await t.run(rnd() < .15 ? 5200 : 260 + rnd() * 900); pruef('Tipp ' + i);
      }
      const rot = await p.evaluate(() => !!document.getElementById('tferr')); if (rot) { funde.push({ name, tag: lang + ' ' + mode, e: 'Roter Fehlerkasten sichtbar', wo: '' }); await p.evaluate(() => document.getElementById('tferr').remove()) }
      if (a.zeig) console.log(name + ' (' + lang + ' ' + mode + '): ' + letzte.join(' > '));
    } catch (e) { funde.push({ name, tag: lang + ' ' + mode, e: 'TEST: ' + e.message.split('\n')[0].slice(0, 140), wo: letzte.slice(-4).join(' > ') }) } finally { clearTimeout(wache) }
    if (!p.context().browser()?.isConnected()) return; /* nach einem Hänger übernehmen die anderen Browser den Rest */
  }
  await t.close().catch(() => { });
}

(async () => {
  const q = ZIELE.slice(), funde = [], t0 = Date.now();
  await Promise.all([0, 1, 2, 3].slice(0, Math.max(1, Math.min(4, q.length))).map(n => arbeiter(n, q, funde)));
  const g = {}; funde.forEach(f => (g[f.name + ' | ' + f.e.slice(0, 160)] = g[f.name + ' | ' + f.e.slice(0, 160)] || []).push(f));
  Object.entries(g).forEach(([k, v]) => console.log(k + ' (' + v.length + '×, ' + v[0].tag + ')\n     ' + v[0].wo));
  console.log(`${ZIELE.length} Bereiche, ${TIPPS} Tipps je Bereich, Seed ${SEED}, ${stat.tipps} Klicks (${stat.nach} nachgeholt), ${Object.keys(g).length} verschiedene Fehler, ${Math.round((Date.now() - t0) / 1000)} s`);
  process.exit(Object.keys(g).length ? 1 : 0);
})();

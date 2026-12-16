/* Online-Lobbys prüfen: Host + Gast (zwei Seiten), beide mit Profilbild.
   Zählt in jeder Lobby die Profilbilder (.sqdot.av) und Spieler.
   Aufruf: node scripts/test-lobby.js [--only sk] [--lang en] [--sat 42]
   Braucht Internet (Supabase Realtime). */
const { open, args } = require('./tf-pw');
const a = args();
const G = [ // id, Panel, Name-Feld Host, Name-Feld Gast, Code-Feld, Host-Start, Gast-Start
  ['em', 'gm6', 'eoNm', 'eoNj', 'eoCd', 'emHostGo()', 'emJoinGo()'],
  ['sk', 'gm7', 'skNm', 'skNj', 'skCd', 'enter:skNm', 'enter:skCd'],
  ['sq', 'gm13', 'sqNm', 'sqNj', 'sqCd', 'sqHostGo()', 'sqJoinGo()'],
  ['bp', 'gm14', 'bnNm', 'bnNj', 'bnCd', 'bpHostGo()', 'bpJoinGo()'],
  ['kc', 'gm17', 'kcNm', 'kcNj', 'kcCd', 'kcHostGo()', 'kcJoinGo()'],
  ['hr', 'gm2', 'hrNm', 'hrNj', 'hrCd', 'enter:hrNm', 'enter:hrCd'],
];
async function side(prof) {
  const s = await open({ lang: a.lang });
  await s.page.evaluate(([p, sat]) => {
    localStorage.setItem('tf_prof', JSON.stringify(p)); PF = p;
    if (sat) document.querySelector('.ph').style.setProperty('--sat', sat + 'px'); /* Kamera-Abstand im 280-px-Raum (iPhone 15: ca. 42) */
  }, [prof, a.sat]);
  return s;
}
/* Ohne Server: was ein Handy sendet, kommt direkt beim anderen an */
async function bridge(A, B) {
  for (const [p, q] of [[A.page, B.page], [B.page, A.page]]) {
    await p.exposeFunction('tfBridge', (pre, d) => q.evaluate(([pre, d]) => { const r = window.__rv && window.__rv[pre]; if (r) r(JSON.parse(d)) }, [pre, d]).catch(() => { }));
    await p.evaluate(() => {
      window.__rv = {};
      sqNetInit = async () => 'supa';
      sqConnect = async (code, pre, recv) => { pre = pre || 'sq'; window.__rv[pre] = recv || sqNetRecv; return { send: d => window.tfBridge(pre, JSON.stringify(d)), close: () => { } } };
    });
  }
}
function go(page, g, nameId, val, call) {
  return page.evaluate(([pid, nameId, val, call]) => {
    document.querySelectorAll('.gm.on').forEach(x => x.classList.remove('on'));
    document.getElementById(pid).classList.add('on');
    const i = document.getElementById(nameId); if (i) i.value = val;
    if (call.startsWith('enter:')) document.getElementById(call.slice(6)).dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter' }));
    else (0, eval)(call);
  }, [g[1], nameId, val, call]);
}
const count = (page, pid) => page.evaluate(pid => {
  const p = document.getElementById(pid), vis = e => e.getClientRects().length > 0;
  const code = [...p.querySelectorAll('.sqcode b,b')].map(b => b.textContent.trim()).find(t => /^[A-Z]{4}$/.test(t)) || '';
  return { code, av: [...p.querySelectorAll('.sqdot.av')].filter(vis).length, dot: [...p.querySelectorAll('.sqdot,.sk138d')].filter(vis).length };
}, pid);
/* --sek: Sekunden schätzen online eine Runde spielen: Knopf-Text, Auflösung (Abstand zur Kamera), Zurück-Knopf */
const btn = p => p.evaluate(() => { const b = document.getElementById('skBtn'); return b.textContent + '/' + getComputedStyle(b).fontSize + '/' + b.className });
const resInfo = p => p.evaluate(() => {
  const w = document.querySelector('#gm7>.tfov.pod'); if (!w) return 'keine Auflösung';
  const k = parseFloat(getComputedStyle(w).getPropertyValue('--sat')) || 0, sc = w.getBoundingClientRect().height / w.offsetHeight;
  const h = w.querySelector('h3'), bk = w.querySelector('.sk180bk'), x = w.querySelector('[data-a=x]');
  const top = (h.getBoundingClientRect().top - w.getBoundingClientRect().top) / sc, bkr = bk && bk.getBoundingClientRect();
  return { titel: h.textContent, titelOben: Math.round(top), kamera: k, zurueck: !!bk, zurueckUnten: bkr ? Math.round((bkr.bottom - w.getBoundingClientRect().top) / sc) : null, exitSichtbar: !!x && x.getClientRects().length > 0, scroll: w.scrollHeight - w.clientHeight };
});
async function sek(H, J, shot) {
  await H.page.evaluate(() => document.getElementById('skGo').click()); await H.run(800);
  console.log('  Knopf vor Start  Host/Gast:', await btn(H.page), '|', await btn(J.page));
  for (const s of [H, J]) await s.page.evaluate(() => stap()); await H.run(300);
  console.log('  Knopf läuft      Host/Gast:', await btn(H.page), '|', await btn(J.page));
  for (const s of [H, J]) await s.page.evaluate(() => stap()); await H.run(2500); await J.run(500);
  console.log('  Auflösung Host:', JSON.stringify(await resInfo(H.page)));
  console.log('  Auflösung Gast:', JSON.stringify(await resInfo(J.page)));
  if (shot) await J.page.screenshot({ path: shot, scale: 'css' });
  await J.page.evaluate(() => document.querySelector('#gm7 .sk180bk').click()); await J.run(1200);
  console.log('  Gast nach Zurück:', await J.page.evaluate(() => ({ spielOffen: gm7.classList.contains('on'), ansicht: gm7.dataset.v, overlay: !!document.querySelector('#gm7>.tfov') })));
}
(async () => {
  const H =await side({ n: 'Anna', a: 2 }), J = await side({ n: 'Ben', a: 5 });
  await bridge(H, J);
  let bad = 0;
  for (const g of G) {
    if (a.only && a.only != g[0]) continue;
    for (const s of [H, J]) await s.page.evaluate(() => { AVM = {}; AVH = {} });
    await go(H.page, g, g[2], 'Anna', g[5]); await H.run(3500);
    const c0 = await count(H.page, g[1]);
    if (!c0.code) { console.log(g[0], 'kein Raumcode', c0); bad++; continue }
    await J.page.evaluate(([cd, v]) => { document.getElementById(cd).value = v }, [g[4], c0.code]);
    await go(J.page, g, g[3], 'Ben', g[6]); await J.run(5000); await H.run(500);
    const h = await count(H.page, g[1]), j = await count(J.page, g[1]);
    const ok = h.av >= 2 && j.av >= 2; if (!ok) bad++;
    console.log(g[0].padEnd(3), 'Code', c0.code, '| Host: Bilder', h.av, 'Punkte', h.dot, '| Gast: Bilder', j.av, 'Punkte', j.dot, ok ? 'OK' : 'FEHLT');
    if (g[0] == 'sk' && a.sek) await sek(H, J, a.shot);
    for (const s of [J, H]) await s.page.evaluate(() => { try { document.querySelector('.gm.on .foam .sr').click() } catch (e) { } });
    await H.run(800);
  }
  const errs = [...H.errs, ...J.errs];
  console.log('Fehler:', errs.length ? errs : 'keine');
  await H.close(); await J.close(); process.exit(bad || errs.length ? 1 : 0);
})();

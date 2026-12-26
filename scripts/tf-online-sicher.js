/* Online-Räume gegen kaputte und böswillige Nachrichten testen (ohne Server, Verbindung wird nachgestellt).
   node scripts/tf-online-sicher.js [--chrome]
   1. fremdes Handy schickt HTML/JavaScript in Kennung, Name oder Zahlen  -> darf nie ausgeführt werden
   2. fremdes Handy schickt unvollständige Nachrichten                    -> keine JS-Fehler
   3. normale Namen mit Sonderzeichen                                    -> kommen unverändert an
   4. Verbindung klappt erst, wenn das Spiel schon zu ist / doppelt getippt -> kein Raum bleibt im Hintergrund offen */
const { open } = require('./tf-pw');
const NET = () => {
  const N = window.__net = { rooms: [], open: 0, sent: [], delay: 0 };
  window.claude = { use: async () => ({ join: async code => {
    if (N.delay) await new Promise(r => setTimeout(r, N.delay));
    const r = { code, cb: null }; N.rooms.push(r); N.open++;
    return { on: (p, cb) => { r.cb = m => cb({ data: m }); return () => { r.cb = null } }, emit: async (p, d) => { N.sent.push(d) }, leave: async () => { N.open-- } } } }) };
  /* ausgeführt ODER als on…-Attribut im Bild gelandet (würde erst beim Tippen laufen) */
  N.schau = () => { if (document.evaluate("//@*[starts-with(name(),'on') and contains(.,'__xss')]", document.body, null, 9, null).singleNodeValue) window.__xss = (window.__xss || 0) + 1 };
  N.push = d => { const r = N.rooms[N.rooms.length - 1]; if (r && r.cb) r.cb(JSON.parse(JSON.stringify(d))) };
  N.last = () => N.sent.filter(d => d.k == 'st').pop();
};
const GAMES = {
  sq: { p: 'gm13', open: 'openQ()', host: "sqNm.value='Ich';sqHostGo()", join: "sqNj.value='Ich';sqCd.value='ABCD';sqJoinGo()", close: 'sqMenu()', id: 'sqMe.id' },
  em: { p: 'gm6', open: 'openE()', host: "eoNm.value='Ich';emHostGo()", join: "eoNj.value='Ich';eoCd.value='ABCD';emJoinGo()", close: 'emMenu()', id: 'emMe.id' },
  bp: { p: 'gm14', open: 'openBus()', host: "bnNm.value='Ich';bpHostGo()", join: "bnNj.value='Ich';bnCd.value='ABCD';bpJoinGo()", close: 'bpMenu()', id: 'bpMe.id' },
  sk: { p: 'gm7', open: 'openS()', host: "skNm.value='Ich';skHb.click()", join: "skNj.value='Ich';skCd.value='ABCD';skJg.click()", close: "(skLv.click(),gm7.classList.remove('on'))" },
  hr: { p: 'gm2', open: "openR();hrOnB.click()", host: "hrNm.value='Ich';hrHostB.click()", join: "hrNj.value='Ich';hrCd.value='ABCD';hrJgo.click()", close: "(hrLvOk.click(),gm2.classList.remove('on'))", id: 'HR168.me.id' }
};
const X = 'window.__xss=(window.__xss||0)+1', IMG = `<img src=x onerror="${X}">`;
const EVIL = [IMG, `x',0);${X};('`, `"><svg onload="${X}">`, `' onfocus='${X}' autofocus='`, `5" onclick="${X}" x="`];
const nur = (process.argv.find(x => x.startsWith('--nur=')) || '').slice(6).split(',').filter(Boolean);
(async () => {
  let bad = 0;
  /* alle Spiele gleichzeitig, jedes in einem eigenen Browser */
  await Promise.all(Object.entries(GAMES).filter(([k]) => !nur.length || nur.includes(k)).map(async ([k, g]) => {
    const out = [], say = (ok, t) => { if (!ok) bad++; out.push((ok ? 'ok    ' : 'FEHLER') + ' ' + t) };
    try {
    const T = await open({ init: NET }), { page, errs } = T, ev = c => page.evaluate(c => { (0, eval)(c) }, c), w = ms => page.waitForTimeout(ms);
    const xss = () => page.evaluate(() => { __net.schau(); const v = window.__xss || 0; window.__xss = 0; return v });
    /* --- Host, fremde Gäste --- */
    await ev(g.open); await w(300); await ev(g.host); await w(400);
    await page.evaluate(E => { E.forEach((e, i) => { __net.push({ k: 'join', f: e, n: e, a: e }); __net.push({ k: 'join', f: 'gast' + i, n: e, a: i }) }) }, EVIL); await w(400);
    if (k == 'bp') { /* Schlücke verteilen: Kennung landet im Knopf */
      await ev("BPH.pl.forEach(p=>{p.c=[{r:2,s:0,up:true},{r:3,s:1,up:false}]});BPH.py=bpNew().slice(0,10);BPH.pn=1;BPH.ph='pyr';BPH.pl[0].g=5;bpBc();bpGiveOpen()"); await w(200);
      await page.evaluate(() => { document.querySelectorAll('#bnGvL button').forEach(b => { try { b.click() } catch (e) { } }) }); await w(200) }
    say(!(await xss()), k + ' Host: fremde Kennungen/Namen werden nicht ausgeführt');
    /* kaputte Nachrichten */
    await page.evaluate(() => { [null, 1, 'x', [], {}, { k: 'join' }, { k: 'join', f: {}, n: {} }, { k: 'join', f: 'q', n: null }, { f: 'gast0' }, { k: 'g', f: 'gast0', qi: 'x', v: {}, t: {} }, { k: 'tap', f: 'gast0', i: {} }, { k: 'give', f: 'gast0', to: { a: 'b' } }, { k: 'bet', f: 'gast0', s: {}, b: [] }, { k: 'dr', f: 'gast0' }, { k: 't', f: 'gast0', v: 'x' }, { k: 'rd', f: 'gast0' }, { k: 'bye', f: 'gast0' }].forEach(m => { try { __net.push(m) } catch (e) { setTimeout(() => { throw e }) } }) }); await w(300);
    say(!errs.length, k + ' Host: kaputte Nachrichten ohne Fehler ' + errs.splice(0).slice(0, 2).join(' | '));
    /* normale Namen */
    const nm = ['Müller & Co', 'A<B>"C"', "O'Neil", '😀Zoë', 'ab', 'x<y'];
    await ev(g.close); await w(700); await ev(g.open); await w(200); await ev(g.host); await w(400);
    await page.evaluate(nm => nm.forEach((n, i) => __net.push({ k: 'join', f: 'ok' + i + 'abc', n, a: i })), nm); await w(400);
    const got = await page.evaluate(([p]) => document.getElementById(p).innerText.replace(/\u200b/g, ''), [g.p]);
    const miss = nm.filter(n => !got.includes(n)); say(!miss.length, k + ' Host: normale Namen werden richtig angezeigt ' + miss.join(', '));
    await ev(g.close); await w(700); await xss();
    /* --- Gast, böser Host: echter Zustand des eigenen Hosts, jede Zahl/jeder Text wird nacheinander vergiftet --- */
    const base = await page.evaluate(() => __net.last());
    await ev(g.open); await w(200); await ev(g.join); await w(1300);
    const me = await page.evaluate(() => (__net.sent.filter(d => d.k == 'join').pop() || {}).f);
    const states = STATES(k, me, await page.evaluate(() => Object.keys(SQK)[0]));
    await page.evaluate(([states, E]) => {
      const code = 'ABCD', paths = (o, p = []) => o && typeof o == 'object' ? Object.keys(o).flatMap(k => paths(o[k], [...p, k])) : [p];
      for (const s of states) { s.code = code; s.k = 'st'; try { __net.push(s) } catch (x) { setTimeout(() => { throw x }) }
        for (const p of paths(s)) { if (/^(k|code|ph)$/.test(p[0])) continue; for (const e of [E[0], E[2], E[4]]) { const c = JSON.parse(JSON.stringify(s)); let o = c; p.slice(0, -1).forEach(k => o = o[k]); if (o[p[p.length - 1]] === undefined) continue; o[p[p.length - 1]] = e; c.qi = p[0] == 'qi' ? c.qi : (window.__q = (window.__q || 0) + 1); if ('r' in c && p[0] != 'r') c.r = window.__q; try { __net.push(c) } catch (x) { setTimeout(() => { throw x }) } __net.schau() } } }
    }, [states, EVIL]); await w(900);
    say(!(await xss()), k + ' Gast: Zustand eines bösen Hosts wird nicht ausgeführt'); const e1 = errs.splice(0);
    say(!e1.length, k + ' Gast: vergiftete Werte ohne Fehler (' + e1.length + ') ' + [...new Set(e1)].slice(0, 3).join(' | '));
    await page.evaluate(() => { [{ k: 'st', code: 'ABCD' }, { k: 'st', code: 'ABCD', ph: 'lobby' }, { k: 'st', code: 'ABCD', ph: 'ask', pl: [] }, { k: 'st', code: 'ABCD', ph: 'xx', pl: 5 }, { k: 'st', code: 'ABCD', ph: 'end', pl: [null, 3] }].forEach(m => { try { __net.push(m) } catch (e) { setTimeout(() => { throw e }) } }) }); await w(300);
    say(!errs.length, k + ' Gast: unvollständiger Zustand ohne Fehler ' + [...new Set(errs.splice(0))].slice(0, 2).join(' | '));
    await ev(g.close); await w(900);
    /* --- Verbindung kommt zu spät / doppelt getippt --- */
    const o0 = await page.evaluate(() => { __net.delay = 600; return __net.open });
    say(o0 == 0, k + ' nach dem Verlassen ist kein Raum mehr offen (' + o0 + ')');
    await ev(g.open); await w(200); await ev(g.host); await w(100); await ev(`document.getElementById('${g.p}').classList.remove('on')`); await w(1500);
    const o1 = await page.evaluate(() => __net.open); say(o1 == 0, k + ' Spiel vor dem Verbinden geschlossen: kein Raum im Hintergrund (' + o1 + ')');
    await ev(g.close); await w(900);
    await ev(g.open); await w(200); await ev(g.host); await ev(g.host); await w(1800);
    const o2 = await page.evaluate(() => __net.open); say(o2 == 1, k + ' doppelt getippt: genau ein Raum (' + o2 + ')');
    say(!errs.length, k + ' sonst keine Fehler ' + errs.slice(0, 2).join(' | '));
    await T.close();
    } catch (e) { say(false, k + ' Test abgebrochen: ' + e.message.slice(0, 300)) }
    console.log(out.join('\n'));
  }));
  console.log(bad ? bad + ' Prüfungen fehlgeschlagen' : 'ALLES OK'); process.exit(bad ? 1 : 0);
})();
/* Beispiel-Zustände je Spiel und Phase, so wie der Host sie schickt */
function STATES(k, me, KAT) {
  const av = { h: 1, [me]: 2 };
  if (k == 'sq') { const b = { f: 'h', av, pl: [['h', 'Host'], [me, 'Ich']], fl: false, cfg: { n: 10, t: 20, c: [KAT] }, qi: 0, nq: 5, tot: { h: 2, [me]: 1 } };
    return [{ ...b, ph: 'lobby' }, { ...b, ph: 'ask', q: ['Wie hoch?', 'm', KAT, 0], rem: 9000, got: ['h'], act: ['h', me] }, { ...b, ph: 'reveal', q: ['Wie hoch?', 'm', KAT, 0], ans: 10, res: [['h', 5, 2], [me, 9, 0]] }, { ...b, ph: 'end' }] }
  if (k == 'em') { const b = { f: 'h', av, pl: [['h', 'Host', 2, 1], [me, 'Ich', 1, 1]], cfg: { n: 10, c: ['Film'] }, qi: 0, nq: 5, fl: 0, cat: 'Film', em: '🚢', hp: '', gl: [['h', 'Boot']], win: null, sol: '' };
    return [{ ...b, ph: 'lobby' }, { ...b, ph: 'ask', hp: 'T _ _' }, { ...b, ph: 'win', win: { id: 'h' }, sol: 'Titanic' }, { ...b, ph: 'end' }] }
  if (k == 'bp') { const P = (i, n) => ({ i, n, o: 1, b: 0, r: 0, g: 2, d: 3, q: [[1, 'h', 2]], u: [[5, 1], 0] }), b = { f: 'h', lk: 0, fl: 0, pl: [P('h', 'Host'), P(me, 'Ich')], pn: 1, pr: [[5, 1]], ev: [[1, 'ok', me, 2, 5]], es: 1, bd: null, bus: null, av };
    return [{ ...b, ph: 'lobby' }, { ...b, ph: 'peek' }, { ...b, ph: 'pyr' }, { ...b, ph: 'bd', bd: { p: 'h', n: 2, t: 0 } }, { ...b, ph: 'bus', bus: { p: 'h', stg: 1, try: 1, sips: 2, cs: [[4, 1]], res: '', n: 0 } }, { ...b, ph: 'end', bus: { p: 'h', stg: 3, try: 2, sips: 4, cs: [[4, 1]], res: 'ok', n: 0 } }] }
  if (k == 'sk') { const b = { f: 'h', av, pl: [['h', 'Host'], [me, 'Ich']], fl: 0, r: 1, tg: 9, act: ['h', me], got: ['h'], rd: ['h'], nd: [me] };
    return [{ ...b, ph: 'lobby' }, { ...b, ph: 'run' }, { ...b, ph: 'res', res: { h: 8.5, [me]: 9.2 } }] }
  const P = (i, n, s) => ({ i, n, o: 1, b: 0, s, e: 3, r: 1 }), b = { f: 'h', lk: 0, fl: 0, rid: 0, br: 1, pl: [P('h', 'Host', 0), P(me, 'Ich', 1)], obs: [], cs: [], ord: [], t: '', w: -1, av };
  return [{ ...b, ph: 'lobby' }, { ...b, ph: 'bet' }, { ...b, ph: 'race', lk: 1, rid: 1, obs: [[2, 0], [3, 1], [4, 2], [5, 3], [6, 0]], cs: [[7, 1]], ord: ['h', me], t: 'h' }]
}

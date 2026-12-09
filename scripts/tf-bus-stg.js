/* Busfahren-Stufen (Block 17): Stufe anspringen, Text ausgeben, optional Bild.
   node scripts/tf-bus-stg.js <stufe 1-4> [--res ok|no] [--other] [--lang en] [--shot x.png] [--js "code"]
   --other = Ansicht der anderen (Busfahrer ist jemand anderes, kein Bot) */
const { open, args } = require('./tf-pw');
(async () => {
  const a = args(), st = (+a._[0] || 1) - 1;
  const t = await open({ lang: a.lang });
  const p = t.page;
  await p.evaluate(() => { openBus(); bnNm.value = 'Timon'; bpSolo() });
  await p.waitForTimeout(400);
  await p.evaluate(([st, res, other]) => {
    bpStartO(); BPH.pl.forEach(x => x.rdy = true); bpPyStart(); BPH.pn = 10; bpNextCard();
    BPH.bd.p = BPH.host; bpBusGo();
    const b = BPH.bus;
    for (let i = 0; i < st; i++) { const c = BPH.bdk.pop(); b.cs.push([c.r, c.s]); b.stg = i + 1 }
    if (res) { bpBusAns(0); b.res = res; if (res == 'no') { b.n = 2 } }
    if (other) { const o = BPH.pl.find(x => x.id != BPH.host); o.bot = false; b.p = o.id }
    bpBc();
  }, [st, a.res || '', !!a.other]);
  await p.waitForTimeout(a.wait ? +a.wait : 700);
  if (a.js) console.log(await p.evaluate(a.js));
  console.log(await p.evaluate(() => bnBsB.innerText.replace(/\n+/g, ' / ').slice(0, 400)));
  console.log('Fehler:', t.errs.length, t.errs.slice(0, 3));
  if (a.shot) await p.screenshot({ path: a.shot, scale: 'css' });
  await t.close();
})();

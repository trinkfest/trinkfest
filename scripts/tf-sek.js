/* Test Sekunden schätzen online (ohne Internet): zwei Handys (Host + Gast),
   Supabase wird durch eine direkte Weiterleitung zwischen den Seiten ersetzt.
   npm run -s test-sek -- [--gast 2] [--lang en] [--shot lobby.png] [--shot2 res.png]
   Gibt Zahlen aus: Lobby-Maße, Knopftexte, Bereit-Ablauf, Fehler. */
const { open, args } = require('./tf-pw');
const a = args();
const N = +(a.gast || 1);

async function phone(name, isHost) {
  const p = await open({ lang: a.lang });
  p.name = name;
  return p;
}

(async () => {
  const H = await phone('Anna', true), G = [];
  for (let i = 0; i < N; i++) G.push(await phone(['Ben', 'Cem', 'Dora', 'Eli'][i] || 'G' + i));
  const all = [H, ...G];
  // Netz ersetzen: jede Nachricht geht an alle anderen Seiten
  for (const p of all) {
    await p.page.exposeFunction('tfRelay', d => Promise.all(all.filter(x => x != p).map(x => x.page.evaluate(d => window.__rcv && window.__rcv(d), d).catch(() => { }))));
    await p.page.evaluate(() => {
      window.sqNetInit = async () => true;
      window.sqConnect = async (code, pre, recv) => { window.__rcv = recv; return { send: d => window.tfRelay(JSON.parse(JSON.stringify(d))), close() { } } };
    });
  }
  const ev = (p, f, x) => p.page.evaluate(f, x);
  const wait = ms => new Promise(r => setTimeout(r, ms));
  // Host erstellt Raum
  await ev(H, () => { openS(); skNm.value = 'Anna'; skHb.click() });
  await wait(600);
  const code = await ev(H, () => document.querySelector('#skTop .sqcode b').textContent);
  for (const g of G) { await ev(g, ([c, n]) => { openS(); skJb.click(); skNj.value = n; skCd.value = c; skJg.click() }, [code, g.name]); }
  await wait(2500);
  const lob = async p => ev(p, () => {
    const v = document.getElementById('s-lsu'), r = e => e ? e.getBoundingClientRect() : null, k = 1;
    const out = { sichtbar: getComputedStyle(v).display != 'none', scroll: v.scrollHeight > v.clientHeight + 1 };
    const ids = ['skTop', 'skPh', 'skPl', 'skLn', 'skGo', 'skLv'];
    ids.forEach(id => { const b = r(document.getElementById(id)); out[id] = b && b.height ? Math.round(b.top) + '-' + Math.round(b.bottom) : 'weg' });
    out.vw = Math.round(r(v).top) + '-' + Math.round(r(v).bottom); out.fenster = innerHeight;
    out.text = skLn.textContent;
    return out;
  });
  console.log('LOBBY Host', JSON.stringify(await lob(H)));
  console.log('LOBBY Gast', JSON.stringify(await lob(G[0])));
  if (a.shot) await G[0].page.screenshot({ path: a.shot, scale: 'css' });
  if (a.shotH) await H.page.screenshot({ path: a.shotH, scale: 'css' });
  // Runde 1
  const btn = p => ev(p, () => skBtn.textContent + (skBtn.disabled ? ' (aus)' : '') + ' ' + getComputedStyle(skBtn).backgroundImage.match(/rgb\(\d+, \d+, \d+\)/)[0]);
  await ev(H, () => skGo.click()); await wait(800);
  console.log('Knopf vor Start:', await btn(G[0]));
  for (const p of all) await ev(p, () => stap()); await wait(300);
  console.log('Knopf läuft:', await btn(G[0]));
  await wait(700);
  for (const p of all) await ev(p, () => stap()); await wait(1500);
  const res = p => ev(p, () => { const o = document.querySelector('#gm7>.tfov'); if (!o) return 'kein Ergebnis'; const b = o.querySelector('#skRdB') || o.querySelector('.tfbtns .bt'); const s = o.querySelector('.sk171r');
    return { titel: o.querySelector('h3').textContent, unterzeile: (o.querySelector('.tfsub') && o.querySelector('.tfsub').offsetHeight) ? o.querySelector('.tfsub').textContent : 'weg', knopf: b.textContent + (b.disabled ? ' (aus)' : ''), status: s ? s.textContent : '–' } });
  console.log('ERGEBNIS Host', JSON.stringify(await res(H)));
  console.log('ERGEBNIS Gast', JSON.stringify(await res(G[0])));
  if (a.shot2) await G[0].page.screenshot({ path: a.shot2, scale: 'css' });
  // Host versucht zu früh zu starten
  await ev(H, () => { const b = document.getElementById('skRdB'); if (b && !b.disabled) b.click() }); await wait(600);
  console.log('Host drückt zu früh → Phase', await ev(H, () => document.querySelector('#gm7>.tfov') ? 'noch Ergebnis' : 'neue Runde'));
  for (const g of G) { await ev(g, () => { const b = document.getElementById('skRdB'); if (b) b.click() }); await wait(300); console.log(g.name, 'bereit → Host', JSON.stringify(await res(H)), '| Gast', JSON.stringify(await res(g))) }
  await wait(2500);
  console.log('nach Bereit: Host', JSON.stringify(await res(H)));
  await ev(H, () => { const b = document.getElementById('skRdB'); if (b && !b.disabled) b.click() }); await wait(1200);
  console.log('Host startet → Host', await ev(H, () => document.querySelector('#gm7>.tfov') ? 'noch Ergebnis' : 'Runde ' + skTn.querySelector('small').textContent), '| Gast', await ev(G[0], () => document.querySelector('#gm7>.tfov') ? 'noch Ergebnis' : 'Runde ' + skTn.querySelector('small').textContent));
  for (const p of all) if (p.errs.length) console.log('FEHLER', p.name, p.errs.slice(0, 5));
  console.log(all.every(p => !p.errs.length) ? 'Konsole: keine Fehler' : '');
  for (const p of all) await p.close();
})().catch(e => { console.error(e); process.exit(1) });

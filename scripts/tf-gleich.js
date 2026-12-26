/* Sieht die neue Fassung genauso aus wie die alte? Gleicher Zufall, gleiche Uhr, Bild für Bild verglichen.
   git show HEAD:index.html > alt.html; node scripts/tf-gleich.js alt.html [--dir bilder] [--chrome]
   --neu datei.html = andere neue Fassung; zweimal dieselbe Datei zeigt, wie viel der Browser von selbst schwankt.
   --nur duellspiel,start = nur diese Bildschirme.
   Meldet je Bildschirm die Zahl abweichender Bildpunkte. Bis 200 von 329.160 gelten als Flimmern (so viel schwankt auch
   zweimal dieselbe Datei), das Duell läuft länger, bis die Namensauslosung steht;
   dort wackeln Fäuste und Stern dauernd, darum zählt es nicht als Fehler (Bilder mit --dir ansehen). */
const { open, args } = require('./tf-pw'), fs = require('fs'), path = require('path');
const a = args(), ALT = path.resolve(a._[0]), NEU = a.neu ? path.resolve(a.neu) : path.join(__dirname, '..', 'index.html');
const P4 = "PLY.length=0;PLY.push('Anna','Ben','Cem','Dora');";
const S = { start: '1', einstellungen: 'openSet()', circle: 'openG()', nick: 'pick(3)', nickspiel: P4 + 'pick(3);BP=PLY.slice();bstart()', ass: 'pick(4)', assspiel: P4 + 'pick(4);AP=PLY.slice();astart()', zunge: 'openZ()', emoji: 'openE()', sekunden: 'openS()', boom: 'pick(7)', wer: 'pick(9)', werspiel: P4 + 'pick(9);WRP=PLY.slice();WRQ.forEach(c=>wrSel.add(c.k));wrstart()', schaetz: 'openQ()', bus: 'openBus()', busspiel: "openBus();bnNm.value='Anna';bpSolo();bpStartO();BPH.pl.forEach(x=>x.rdy=true);bpPyStart();bpNextCard()",
  pferd: 'openR()', pferdspiel: P4 + 'openR();RP=PLY.map((n,i)=>({n,s:i%4,b:2}));rpay();rpaid=rpaid.map(()=>true);rstart();rdraw()', duell: 'openD()', duellspiel: P4 + 'openD();DLP=PLY.slice();dlStart()', zufall: 'openZF()', pass: 'openPP()', wahrheit: 'openWO()', regeln: "openG();showHelp('circle')", zurueck: "openE();closeE()" };
const INIT = () => { let s = 12345; Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647; window.__saat = () => { s = 12345 } };
const runde = async (html, lang, namen) => { process.env.TF_HTML = html; const T = await open({ clock: true, lang, init: INIT }), out = {};
  for (const n of namen) { await T.page.evaluate(c => { document.querySelectorAll('.md.on,.gm.on').forEach(x => x.classList.remove('on')); __saat(); try { (0, eval)(c) } catch (e) { console.error(e.message) } }, S[n]); await T.run(n == 'duellspiel' ? 16000 : 1500);
    await T.page.evaluate(() => document.getAnimations().forEach(x => { try { const t = x.effect.getComputedTiming(); if (t.endTime === Infinity) { x.pause(); x.currentTime = 0 } else x.finish() } catch (e) { } })); await T.run(100);
    out[n] = await T.page.screenshot({ scale: 'css' }) }
  out.__f = T.errs.slice(); await T.close(); return out };
/* Kindprozess: eine Fassung in einer Sprache fotografieren (je Fassung ein Prozess, weil der Testserver die Datei über TF_HTML wählt) */
if (a.kind) { runde(a._[0], a.kind, a.nur ? a.nur.split(',') : Object.keys(S)).then(o => { for (const k in o) if (k != '__f') o[k] = o[k].toString('base64'); process.stdout.write(JSON.stringify(o), () => process.exit(0)) }) } else (async () => {
  let bad = 0; const N = a.nur ? a.nur.split(',') : Object.keys(S);
  const kind = (html, lang) => new Promise((ok, no) => { const p = require('child_process').spawn(process.execPath, [__filename, html, '--kind', lang, ...(a.nur ? ['--nur', a.nur] : [])].concat(process.argv.includes('--chrome') ? ['--chrome'] : []), { windowsHide: true }), o = []; p.stdout.on('data', d => o.push(d)); p.stderr.pipe(process.stderr); p.on('close', c => { try { const j = JSON.parse(Buffer.concat(o)); for (const k in j) if (k != '__f') j[k] = Buffer.from(j[k], 'base64'); ok(j) } catch (e) { no(new Error('Kindprozess ' + c + ': ' + e.message)) } }) });
  const alle = await Promise.all([[ALT, 'de'], [NEU, 'de'], [ALT, 'en'], [NEU, 'en']].map(x => kind(...x)));
  const V = await open({ chrome: true }); await V.page.goto('about:blank');
  for (const lang of ['de', 'en']) { const [A, B] = lang == 'de' ? alle.slice(0, 2) : alle.slice(2);
    for (const n of N) { let d = 0; if (!A[n].equals(B[n])) d = await V.page.evaluate(async ([x, y]) => { const L = async b => { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, c.width, c.height).data }; const p = await L(x), q = await L(y); let k = 0; for (let i = 0; i < p.length; i += 4) if (Math.abs(p[i] - q[i]) + Math.abs(p[i + 1] - q[i + 1]) + Math.abs(p[i + 2] - q[i + 2]) > 24) k++; return k }, [A[n].toString('base64'), B[n].toString('base64')]);
      if (d) { const w = n == 'duellspiel'; if (d > 200 && !w) bad++; console.log((w ? 'bewegt, selbst ansehen ' : d > 200 ? 'ANDERS ' : 'flimmert ')  + lang + ' ' + n + ': ' + d + ' Bildpunkte'); if (a.dir) { fs.mkdirSync(a.dir, { recursive: true }); fs.writeFileSync(`${a.dir}/${lang}-${n}-alt.png`, A[n]); fs.writeFileSync(`${a.dir}/${lang}-${n}-neu.png`, B[n]) } } }
    console.log(lang + ': ' + N.length + ' Bildschirme verglichen, Fehler alt ' + A.__f.length + ' neu ' + B.__f.length + ' ' + [...new Set(B.__f)].slice(0, 3).join(' | ')) }
  await V.close(); console.log(bad ? bad + ' Bildschirme weichen ab' : 'ALLES GLEICH'); process.exitCode = bad ? 1 : 0;
})();

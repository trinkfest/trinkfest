/* Übergangscover „Wahrheit oder Pflicht“ / „Truth or Dare“ (v207, 21.12.2026) – Platzhalter, bis Timon das echte Cover schickt.
   node docs/cover-entwuerfe/wahrheit-cover-v207.js  → docs/cover-entwuerfe/wahrheit-de.png + wahrheit-en.png (720×973) */
const path = require('path');
const { chromium } = require('playwright-core');
const OUT = __dirname;
const page = (a, b, mid) => `<!doctype html><html><body style="margin:0">
<div style="width:720px;height:973px;position:relative;overflow:hidden;font-family:'Arial Black',Impact,sans-serif;background:#1b1b3a">
 <div style="position:absolute;left:0;top:0;width:720px;height:540px;background:linear-gradient(160deg,#4a63ff,#2233b8);clip-path:polygon(0 0,100% 0,100% 78%,0 100%)"></div>
 <div style="position:absolute;left:0;bottom:0;width:720px;height:540px;background:linear-gradient(160deg,#ff3b5c,#a10f3a);clip-path:polygon(0 22%,100% 0,100% 100%,0 100%)"></div>
 <div style="position:absolute;left:70px;top:70px;width:230px;height:300px;border-radius:30px;background:#dfe6ff;border:10px solid #fff;transform:rotate(-10deg);box-shadow:0 18px 0 rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;font-size:220px;color:#2233b8">?</div>
 <div style="position:absolute;right:70px;bottom:90px;width:230px;height:300px;border-radius:30px;background:#ffe0e6;border:10px solid #fff;transform:rotate(10deg);box-shadow:0 18px 0 rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;font-size:190px;color:#d4163f">⚡</div>
 <div style="position:absolute;right:50px;top:150px;width:360px;text-align:center;color:#fff;font-size:${a.length > 6 ? 70 : 92}px;line-height:1;text-shadow:0 6px 0 #10195e;transform:rotate(-6deg)">${a}</div>
 <div style="position:absolute;left:300px;top:440px;width:120px;height:120px;border-radius:50%;background:#ffd23f;border:8px solid #fff;display:flex;align-items:center;justify-content:center;font-size:${mid.length > 2 ? 34 : 44}px;color:#1b1b3a;box-shadow:0 8px 0 rgba(0,0,0,.3)">${mid}</div>
 <div style="position:absolute;left:50px;bottom:250px;width:360px;text-align:center;color:#fff;font-size:${b.length > 6 ? 76 : 92}px;line-height:1;text-shadow:0 6px 0 #5e0820;transform:rotate(-6deg)">${b}</div>
</div></body></html>`;
(async () => {
  const br = await chromium.launch(), p = await br.newPage({ viewport: { width: 720, height: 973 } });
  for (const [f, a, b, m] of [['wahrheit-de.png', 'WAHR-<br>HEIT', 'PFLICHT', 'ODER'], ['wahrheit-en.png', 'TRUTH', 'DARE', 'OR']]) {
    await p.setContent(page(a, b, m)); await p.screenshot({ path: path.join(OUT, f) }); console.log(f);
  }
  await br.close();
})();

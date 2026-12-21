/* v220: Lichtschein der VS-Animation ohne filter:blur. Anwenden: node scripts/patch-v220.js */
const fs=require('fs'),f=require('path').join(__dirname,'..','index.html');
const css="<style id=\"v220\">/* v220 (21.12.2026): VS-Animation – Lichtschein hinter den Namen als weicher Schatten statt filter:blur (Safari/iPhone zeichnete den Weichzeichner nur im Rechteck um den Namen neu → kurz ein dunkler Kasten).\n   Das Element selbst liegt unsichtbar 350 px höher und wirft nur den Schatten; Schatten zählt nicht zur Seitenhöhe (kein Scrollen). */\n#gm15 .s218gw.r,#gm15 .s218gw.b{filter:none;background:none}\n#gm15 .s218gw.r{top:-390px;box-shadow:0 350px 68px rgba(234,51,73,.6)}\n#gm15 .s218gw.b{top:0;box-shadow:0 350px 68px rgba(49,87,230,.65)}\n</style>\n";
let h=fs.readFileSync(f,'utf8');if(h.includes('id="v220"')){console.log('v220 schon drin');process.exit()}
const i=h.lastIndexOf('</body>');fs.writeFileSync(f,h.slice(0,i)+css+h.slice(i));console.log('v220 angehängt');

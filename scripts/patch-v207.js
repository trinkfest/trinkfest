/* patch v207 (21.12.2026): neues Spiel „Wahrheit oder Pflicht“ / „Truth or Dare“ (#gm20, Spiel-Nr. 20).
   Regeln nach Timons Vorlage-Video (Spiel „Double It“): Wer dran ist, wählt Wahrheit oder Pflicht.
   MACH ES = Aufgabe machen und 1 Schluck verteilen. DOPPELT = an einen anderen Spieler weitergeben, Einsatz verdoppelt sich
   (1 → 2 → 4 → 8 → Exen). Wer es dann macht: Wer zuletzt verdoppelt hat, trinkt den Einsatz. Bei „Exen“ kein Verdoppeln mehr
   (nur dort: „Ablehnen“ = selbst exen). Stufen Locker / Scharf / Hardcore, je 16 Wahrheiten + 16 Pflichten, DE/EN.
   Aufbau wie Pass the Phone (v198js). Übergangscover (Platzhalter) aus docs/cover-entwuerfe/wahrheit-de.webp / -en.webp.
   node scripts/patch-v207.js index.html [weitere.html …]  – idempotent, meldet „NICHT GEFUNDEN“. */
const fs = require('fs'), path = require('path');
const CV = l => fs.readFileSync(path.join(__dirname, '..', 'docs', 'cover-entwuerfe', 'wahrheit-' + l + '.webp')).toString('base64');

const REP = [
  ['v205js Neustart-Liste', "gm18:'openZF',gm19:'openPP'};", "gm18:'openZF',gm19:'openPP',gm20:'openWO'};"]
];

/* [Wahrheit/Pflicht][de, en] je Stufe */
const QD = {
  lo: {
    w: [
      ['Was war das Peinlichste, das dir in der Schule passiert ist?', 'What was the most embarrassing thing that happened to you at school?'],
      ['Wen aus dieser Runde würdest du auf eine einsame Insel mitnehmen?', 'Who from this group would you take to a desert island?'],
      ['Was ist das Kindischste, das du heute noch machst?', 'What is the most childish thing you still do?'],
      ['Was war deine schlimmste Frisur?', 'What was your worst haircut?'],
      ['Was ist die größte Lüge, die du deinen Eltern erzählt hast?', 'What is the biggest lie you told your parents?'],
      ['Bei welchem Film hast du zuletzt geweint?', 'Which movie made you cry most recently?'],
      ['Welcher Song ist dein heimlicher Lieblingssong, für den du dich schämst?', 'What is your guilty-pleasure song?'],
      ['Wer hier hat den schlechtesten Musikgeschmack?', 'Who here has the worst taste in music?'],
      ['Was kaufst du dir als Erstes, wenn du eine Million Euro gewinnst?', 'What is the first thing you buy if you win a million?'],
      ['Wen aus der Runde kennst du am wenigsten – und was willst du über ihn oder sie wissen?', 'Who here do you know the least – and what do you want to know about them?'],
      ['Was ist das Seltsamste, das du je gegessen hast?', 'What is the weirdest thing you have ever eaten?'],
      ['Was war dein peinlichster Moment beim Feiern?', 'What was your most embarrassing moment at a party?'],
      ['Wovor hast du heimlich Angst?', 'What are you secretly afraid of?'],
      ['Wer aus der Runde wird am ehesten berühmt – und wofür?', 'Who here is most likely to become famous – and for what?'],
      ['Wofür hast du das dümmste Geld deines Lebens ausgegeben?', 'What is the dumbest thing you have ever spent money on?'],
      ['Wie viele Stunden Bildschirmzeit hattest du gestern? Zeig es!', 'How many hours of screen time did you have yesterday? Show it!']
    ],
    p: [
      ['Mach 10 Sekunden lang deine beste Tier-Imitation.', 'Do your best animal impression for 10 seconds.'],
      ['Sprich bis zu deinem nächsten Zug nur mit Akzent.', 'Speak only with an accent until your next turn.'],
      ['Lass die Person links von dir deine Haare stylen.', 'Let the person on your left style your hair.'],
      ['Sing den Refrain eines Songs, den die Runde aussucht.', 'Sing the chorus of a song the group picks.'],
      ['Mach 15 Kniebeugen.', 'Do 15 squats.'],
      ['Zeig allen das letzte Foto in deiner Galerie.', 'Show everyone the last photo in your gallery.'],
      ['Tanz 20 Sekunden lang ohne Musik.', 'Dance for 20 seconds without music.'],
      ['Mach ein Selfie mit deiner hässlichsten Grimasse und zeig es allen.', 'Take a selfie with your ugliest face and show everyone.'],
      ['Mach jedem in der Runde ein ehrliches Kompliment.', 'Give everyone in the group an honest compliment.'],
      ['Versuch 30 Sekunden lang nicht zu lachen – die Runde darf alles versuchen.', 'Try not to laugh for 30 seconds – the group may try anything.'],
      ['Erzähl wie ein Nachrichtensprecher, was heute passiert ist.', 'Report what happened today like a news anchor.'],
      ['Trink deinen nächsten Schluck ohne Hände.', 'Take your next sip without using your hands.'],
      ['Lass dir von der Runde einen Spitznamen für heute Abend geben.', 'Let the group give you a nickname for tonight.'],
      ['Mach 20 Sekunden Werbung für das Getränk in deiner Hand.', 'Do a 20-second commercial for the drink in your hand.'],
      ['Steh 30 Sekunden lang auf einem Bein.', 'Stand on one leg for 30 seconds.'],
      ['Erzähl einen Witz. Lacht keiner, erzählst du noch einen.', 'Tell a joke. If nobody laughs, tell another one.']
    ]
  },
  sc: {
    w: [
      ['Wer aus dieser Runde ist am attraktivsten?', 'Who in this group is the most attractive?'],
      ['Wann hattest du deinen letzten Kuss – und mit wem?', 'When was your last kiss – and with whom?'],
      ['Was war dein schlimmstes Date?', 'What was your worst date?'],
      ['Hattest du schon mal einen Crush auf jemanden hier?', 'Have you ever had a crush on someone here?'],
      ['Was ist dein größter Turn-off?', 'What is your biggest turn-off?'],
      ['Was ist die peinlichste Nachricht, die du je an einen Crush geschickt hast?', 'What is the most embarrassing text you ever sent a crush?'],
      ['Hast du schon mal jemanden geghostet? Warum?', 'Have you ever ghosted someone? Why?'],
      ['Mit wem aus der Runde würdest du am ehesten auf ein Date gehen?', 'Who here would you most likely go on a date with?'],
      ['Was war der schlimmste Kuss deines Lebens?', 'What was the worst kiss of your life?'],
      ['Was findest du an dir selbst am heißesten?', 'What do you find hottest about yourself?'],
      ['Hast du schon mal mit dem Partner von jemand anderem geflirtet?', 'Have you ever flirted with someone else’s partner?'],
      ['Welche Dating-App hast du – und wie viele Matches gerade?', 'Which dating app do you use – and how many matches right now?'],
      ['Was ist das Verrückteste, das du für einen Crush getan hast?', 'What is the craziest thing you have done for a crush?'],
      ['Wie viele Leute hast du schon geküsst – ungefähr?', 'How many people have you kissed – roughly?'],
      ['Würdest du den Ex von jemandem hier daten?', 'Would you date the ex of someone here?'],
      ['Was war deine längste Zeit ohne Kuss?', 'What is the longest you have gone without a kiss?']
    ],
    p: [
      ['Küss die Person rechts von dir auf die Wange.', 'Kiss the person on your right on the cheek.'],
      ['Zeig allen deine letzte Nachricht mit deinem Ex.', 'Show everyone your last text with your ex.'],
      ['Flirte 30 Sekunden lang mit der Person gegenüber.', 'Flirt with the person across from you for 30 seconds.'],
      ['Schick deinem Crush ein 😏 – ohne Erklärung.', 'Send your crush a 😏 – no explanation.'],
      ['Gib der Person links von dir eine 20-Sekunden-Schultermassage.', 'Give the person on your left a 20-second shoulder massage.'],
      ['Probier deinen besten Anmachspruch an einer Person deiner Wahl.', 'Try your best pickup line on someone of your choice.'],
      ['Zeig allen das letzte Selfie, das du gemacht hast.', 'Show everyone the last selfie you took.'],
      ['Setz dich bis zu deinem nächsten Zug auf den Schoß der Person links von dir.', 'Sit on the lap of the person on your left until your next turn.'],
      ['Zeig der Runde deinen Instagram-Suchverlauf.', 'Show the group your Instagram search history.'],
      ['Sag jedem hier, was du an ihm oder ihr attraktiv findest.', 'Tell everyone here what you find attractive about them.'],
      ['Tanz 20 Sekunden lang sexy für die Runde.', 'Dance sexy for the group for 20 seconds.'],
      ['Halte 1 Minute lang Händchen mit einer Person deiner Wahl.', 'Hold hands with someone of your choice for 1 minute.'],
      ['Lies die letzte Nachricht vor, die du bekommen hast.', 'Read out the last message you received.'],
      ['Flüstere der Person links von dir etwas Freches ins Ohr.', 'Whisper something cheeky into the ear of the person on your left.'],
      ['Zeig deine letzten 5 Google-Suchen.', 'Show your last 5 Google searches.'],
      ['Mach mit einer Person deiner Wahl ein Pärchen-Selfie.', 'Take a couple selfie with someone of your choice.']
    ]
  },
  hc: {
    w: [
      ['Was ist das Schlimmste, das du je getan hast, ohne erwischt zu werden?', 'What is the worst thing you have done without getting caught?'],
      ['Bist du schon mal fremdgegangen?', 'Have you ever cheated on someone?'],
      ['Mit wem aus der Runde würdest du eine Nacht verbringen?', 'Who here would you spend a night with?'],
      ['Was ist deine wildeste Fantasie, die du dich nie zu sagen getraut hast?', 'What is your wildest fantasy you never dared to say?'],
      ['Was ist der verrückteste Ort, an dem du schon Sex hattest?', 'What is the craziest place you have had sex?'],
      ['Hast du schon mal jemanden hier angelogen – wen und worüber?', 'Have you ever lied to someone here – who and about what?'],
      ['Was sollen deine Eltern nie über dich erfahren?', 'What should your parents never find out about you?'],
      ['Wie hoch ist dein Bodycount?', 'What is your body count?'],
      ['Was war dein peinlichster Moment im Bett?', 'What was your most embarrassing moment in bed?'],
      ['Über wen hier hast du schon mal gelästert?', 'Who here have you talked about behind their back?'],
      ['Mit wem hattest du schon was, von dem hier keiner weiß?', 'Who have you hooked up with that nobody here knows about?'],
      ['Welches Geheimnis eines Freundes hast du weitererzählt?', 'Which friend’s secret have you told someone else?'],
      ['Wer aus der Runde nervt dich am meisten – und warum?', 'Who in this group annoys you the most – and why?'],
      ['Was ist das Teuerste, das du kaputt gemacht und verschwiegen hast?', 'What is the most expensive thing you broke and kept quiet about?'],
      ['Was ist das Schlimmste, das du betrunken gemacht hast?', 'What is the worst thing you have done while drunk?'],
      ['Hast du schon mal Nacktbilder verschickt?', 'Have you ever sent nudes?']
    ],
    p: [
      ['Lass die Runde 30 Sekunden lang durch deine Galerie scrollen.', 'Let the group scroll through your gallery for 30 seconds.'],
      ['Ruf die letzte Person in deiner Anrufliste an und sag: „Ich vermisse dich.“', 'Call the last person in your call log and say: “I miss you.”'],
      ['Lass die Person rechts von dir eine Story auf deinem Instagram posten.', 'Let the person on your right post a story on your Instagram.'],
      ['Küss eine Person deiner Wahl.', 'Kiss someone of your choice.'],
      ['Schreib deinem Ex „Ich denk an dich“ und zeig die Antwort.', 'Text your ex “I’m thinking about you” and show the reply.'],
      ['Zieh ein Kleidungsstück aus – bis das Spiel vorbei ist.', 'Take off one piece of clothing – until the game is over.'],
      ['Die Runde schreibt eine Nachricht an jemanden aus deinen Kontakten – du schickst sie ab.', 'The group writes a message to someone in your contacts – you send it.'],
      ['Tausch ein Kleidungsstück mit der Person links von dir.', 'Swap one piece of clothing with the person on your left.'],
      ['Lies deinen letzten Chat mit deinem Crush laut vor.', 'Read your last chat with your crush out loud.'],
      ['Gib einer Person deiner Wahl einen 20-Sekunden-Lapdance.', 'Give someone of your choice a 20-second lap dance.'],
      ['Die Runde sucht dein Profilbild für die nächsten 24 Stunden aus.', 'The group picks your profile picture for the next 24 hours.'],
      ['Zeig deinen Browserverlauf der letzten Woche.', 'Show your browser history from the past week.'],
      ['Ruf deine Mutter an und sag ihr, dass du verliebt bist.', 'Call your mum and tell her you are in love.'],
      ['Like das älteste Foto auf dem Instagram deines Ex.', 'Like the oldest photo on your ex’s Instagram.'],
      ['Lass dir von der Runde mit einem Stift etwas ins Gesicht malen.', 'Let the group draw something on your face with a pen.'],
      ['Sing einer Person deiner Wahl auf Knien ein Liebeslied.', 'Sing a love song on your knees to someone of your choice.']
    ]
  }
};

const CSS = `<style id="v207">
/* v207 (21.12.2026): Wahrheit oder Pflicht (#gm20) – Blau (Wahrheit) / Rot (Pflicht) wie das Übergangscover */
#gm20{--gtc:#ffd23f;--gr:255,210,63;--bg:linear-gradient(165deg,#3046d9,#8a0f3c)}
#gm20 .foam .logo{font-family:"Lilita One",var(--fn),system-ui,sans-serif;font-weight:400;font-size:27px;letter-spacing:.4px;text-transform:none;color:var(--tc);-webkit-text-stroke:0;--tc:#fff;--to:#2233b8;--ts:#5e0820;
 text-shadow:2px 0 0 var(--to),-2px 0 0 var(--to),0 2px 0 var(--to),0 -2px 0 var(--to),1.5px 1.5px 0 var(--to),-1.5px 1.5px 0 var(--to),1.5px -1.5px 0 var(--to),-1.5px -1.5px 0 var(--to),0 4.5px 0 var(--ts),2px 4px 0 var(--ts),-2px 4px 0 var(--ts)}
#gm20 .foam .qm{display:grid}
#gm20 #wo-su .wrcg .bxc.on{background:#ffd23f;border-color:#fff1b0;color:#1b1b3a;box-shadow:0 0 0 1px #fff1b0 inset,0 0 12px rgba(255,210,63,.85)}
#gm20 #wo-pl .wrtop{flex:0 0 auto}
#gm20 #wo-pl .wrmid{display:flex;flex-direction:column;justify-content:center;align-items:stretch;overflow:hidden;min-height:0;flex:1 1 0;padding-top:8px;gap:10px}
#gm20 #wo-pl .wrmid>*{flex:0 0 auto}
#gm20 #wo-pl .wrn{flex:0 0 auto}
#gm20 #wo-pl>.wobs{flex:0 0 auto;display:flex;flex-direction:column;gap:8px}
#gm20 #wo-pl>.wobs .bt{margin:0}
#gm20 #wo-pl:not([data-st=card]) #woCard,#gm20 #wo-pl:not([data-st=card]):not([data-st=res]) #woLad{display:none}
#gm20 #wo-pl[data-st=res] #woCard{display:flex}
#gm20 #wo-pl:not([data-st=ch]) .woch,#gm20 #wo-pl:not([data-st=who]) .wowho,#gm20 #wo-pl:not([data-st=res]) .wores{display:none}
#gm20 #wo-pl[data-st=ch] .wobs,#gm20 #wo-pl[data-st=ch] .wrn{visibility:hidden}
#gm20 .woch{display:flex;flex-direction:column;gap:12px}
#gm20 .wob{display:flex;align-items:center;gap:12px;width:100%;padding:16px 16px;border-radius:22px;border:3px solid #fff;color:#fff;font:900 24px/1 "Lilita One",var(--fn);letter-spacing:.5px;text-align:left;cursor:pointer;box-shadow:0 5px 0 rgba(0,0,0,.28);animation:v148in .42s cubic-bezier(.2,1.2,.4,1) both}
#gm20 .wob i{font-style:normal;display:grid;place-items:center;width:52px;height:64px;border-radius:12px;background:#fff;font-size:34px;flex:0 0 auto;transform:rotate(-6deg)}
#gm20 .wob small{display:block;font:700 10px/1.25 var(--fn);opacity:.85;margin-top:4px;letter-spacing:0}
#gm20 .wob.w{background:linear-gradient(160deg,#4a63ff,#2233b8)}#gm20 .wob.w i{color:#2233b8}
#gm20 .wob.p{background:linear-gradient(160deg,#ff3b5c,#a10f3a);animation-delay:.06s}#gm20 .wob.p i{color:#d4163f;transform:rotate(6deg)}
#gm20 .wob:active{transform:scale(.97)}
#gm20 #woCard{display:flex;flex-direction:column;align-items:center;gap:0;border-width:3px}
#gm20 #woCard.w{border-color:#4a63ff}#gm20 #woCard.p{border-color:#ff3b5c}
#gm20 #woCard.woo{animation:v148out .18s ease-in forwards}
#gm20 .wotag{display:inline-block;margin:0 0 8px;padding:3px 10px;border-radius:99px;font:800 10px var(--fn);letter-spacing:.4px;white-space:nowrap;background:#e3e8ff;color:#2233b8}
#gm20 #woCard.p .wotag{background:#ffe1e7;color:#b0102f}
#gm20 #woBy{display:block;font:800 12px/1.3 var(--fn);color:#b0102f;margin:0 0 6px;overflow-wrap:break-word}
#gm20 #woBy:empty{display:none}
#gm20 #woQ{font:900 20px/1.28 var(--fn);color:#1a1a1a;overflow-wrap:break-word;hyphens:auto}
#gm20 .wolad{display:flex;justify-content:center;gap:6px}
#gm20 .wolad span{min-width:34px;padding:5px 6px;border-radius:10px;background:rgba(255,255,255,.14);color:rgba(255,255,255,.55);font:900 13px var(--fn);text-align:center;border:2px solid transparent}
#gm20 .wolad span.dn{text-decoration:line-through;opacity:.6}
#gm20 .wolad span.on{background:#ffd23f;color:#1b1b3a;border-color:#fff;transform:scale(1.12);box-shadow:0 0 14px rgba(255,210,63,.8)}
#gm20 .wolad span.on.ex{background:#ff3b5c;color:#fff;animation:wo207 .7s ease-in-out infinite alternate}
@keyframes wo207{to{transform:scale(1.22)}}
#gm20 .wowho h5{margin:0 0 4px;text-align:center;color:#fff;font:900 17px/1.25 var(--fn)}
#gm20 .wowho p{margin:0 0 10px;text-align:center;color:rgba(255,255,255,.8);font:700 11px/1.3 var(--fn)}
#gm20 .wowho .wog{display:grid;grid-template-columns:1fr 1fr;gap:8px;max-height:46vh;overflow:auto}
#gm20 .wowho .wog button{padding:12px 6px;border-radius:14px;border:2px solid #fff;background:rgba(255,255,255,.16);color:#fff;font:800 14px var(--fn);overflow-wrap:anywhere;cursor:pointer}
#gm20 .wowho .wog button:active{background:#ffd23f;color:#1b1b3a}
#gm20 .wores{text-align:center;color:#fff}
#gm20 .wores i{display:block;font-style:normal;font-size:46px;line-height:1.1;margin-bottom:4px;animation:v148in .42s cubic-bezier(.2,1.2,.4,1)}
#gm20 .wores b{display:block;font:900 22px/1.2 "Lilita One",var(--fn);letter-spacing:.3px;overflow-wrap:break-word}
#gm20 .wores small{display:block;margin-top:6px;font:700 12px/1.3 var(--fn);opacity:.85}
#gm20 #woDbl{background:linear-gradient(160deg,#ff3b5c,#a10f3a);color:#fff;border:2px solid #fff}
#gm20 #woDbl.ex{background:transparent}
#gm20 #woDbl[hidden],#gm20 #woDo[hidden]{display:none}
@media (prefers-reduced-motion:reduce){#gm20 .wolad span.on.ex{animation:none}}
</style>`;

const JS = `<script id="v207js">
/* v207js (21.12.2026): neues Spiel „Wahrheit oder Pflicht“ – Panel #gm20, Spiel-Nr. 20 (G/GEN/CVB/HMS/HBO/HALLA/HR).
   Regel wie „Double It“: Wahrheit oder Pflicht wählen → MACH ES (1 Schluck verteilen) oder DOPPELT (an jemand anderen,
   Einsatz ×2: 1 → 2 → 4 → 8 → Exen). Wer es macht: wer zuletzt verdoppelt hat, trinkt. Bei Exen kein Verdoppeln, nur „Ablehnen“ = selbst exen.
   Aufbau wie Pass the Phone (v198js), Kachel + Cover per JS, hsGo umhüllt. */
(function(){try{
var $=function(i){return document.getElementById(i)};
var L=function(d,e){return LANG=='en'?e:d};
var H=function(a){try{TFH(a)}catch(e){}};
var esc=function(s){try{return skEsc(String(s))}catch(e){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}};
var rnd=function(n){return Math.floor(Math.random()*n)};
var QD=${JSON.stringify(QD)};
var WOC=[{k:'lo',e:'😇',n:['Locker','Easy']},{k:'sc',e:'🌶️',n:['Scharf','Spicy']},{k:'hc',e:'🔥',n:['Hardcore','Hardcore']}];
window.WOQ=QD;window.WOC=WOC;
var LAD=[1,2,4,8,0];/* 0 = Exen */
var sel=new Set(['lo']),used={},P=[],ti=0,N=0,st='ch',ty='w',cur=null,chain=[],lv=0,busy=false;

/* ---------- Panel anlegen (Kopfzeile + Deko wie bei #gm9 geklont) ---------- */
function build(){if($('gm20'))return $('gm20');var w=$('gm9');
 var g=document.createElement('div');g.className='gm';g.id='gm20';
 var dc=w&&w.querySelector(':scope>.dcr');if(dc){dc=dc.cloneNode(true);var em=['❓','⚡','🍻','😏','🔥'];dc.querySelectorAll('i').forEach(function(x,k){x.textContent=em[k%em.length]});g.appendChild(dc)}
 var f=w?w.querySelector(':scope>.foam').cloneNode(true):document.createElement('div');if(!w)f.className='foam';
 var bk=f.querySelector('.sr:not(.qm):not(.rt)'),qm=f.querySelector('.qm');
 if(bk)bk.setAttribute('onclick','woBack()');if(qm)qm.setAttribute('onclick',"showHelp('wop')");
 g.appendChild(f);
 g.insertAdjacentHTML('beforeend',
  '<div class="vw su on" id="wo-su"><p class="one" id="woOne"></p><div id="rows20"></div>'
 +'<div class="bxh" id="woKh"></div><div class="wrcg" id="wocg"></div><div class="bxn" id="won0"></div><button class="bt" id="wogo" onclick="woStart()"></button></div>'
 +'<div class="vw" id="wo-pl" data-st="ch"><div class="wrtop"><div class="tn" id="woTn"></div></div>'
 +'<div class="wrmid" id="woMid">'
 +'<div class="woch"><button class="wob w" onclick="woPick(\\'w\\')"><i>?</i><span><span id="woW"></span><small id="woWs"></small></span></button>'
 +'<button class="wob p" onclick="woPick(\\'p\\')"><i>⚡</i><span><span id="woP"></span><small id="woPs"></small></span></button></div>'
 +'<div class="wrq" id="woCard"><span class="wotag" id="woTag"></span><small id="woBy"></small><b id="woQ"></b></div>'
 +'<div class="wolad" id="woLad"></div>'
 +'<div class="wowho"><h5 id="woWh"></h5><p id="woWp"></p><div class="wog" id="woG"></div></div>'
 +'<div class="wores" id="woRes"></div>'
 +'</div><div class="wrn" id="woCnt"></div>'
 +'<div class="wobs"><button class="bt" id="woDo" onclick="woDo()"></button><button class="bt" id="woDbl" onclick="woDbl()"></button></div></div>');
 if(w&&w.parentNode)w.parentNode.insertBefore(g,w.nextSibling);else document.body.appendChild(g);
 try{if(typeof RTG!='undefined'&&RTG.indexOf('gm20')<0){RTG.push('gm20');rtInit()}}catch(e){}
 return g}

function texts(){var g=build(),lg=g.querySelector('.foam .logo');if(lg)lg.textContent=L('Wahrheit oder Pflicht','Truth or Dare');
 $('woOne').textContent=L('Wahrheit oder Pflicht – machst du es, verteilst du 1 Schluck. Oder du verdoppelst und gibst es weiter: Wer zuletzt verdoppelt hat, trinkt.','Truth or dare – do it and give out 1 sip. Or double it and pass it on: whoever doubled last drinks.');
 $('woKh').textContent=L('STUFEN','LEVELS');$('wogo').textContent=L('Spiel starten','Start game');
 $('woW').textContent=L('WAHRHEIT','TRUTH');$('woWs').textContent=L('Beantworte eine Frage ehrlich','Answer a question honestly');
 $('woP').textContent=L('PFLICHT','DARE');$('woPs').textContent=L('Mach eine Aufgabe','Do a task');
 var qm=g.querySelector('.foam .qm');if(qm)qm.setAttribute('aria-label',L('Spielregeln','Rules'))}

function view(v){var g=build();g.dataset.v=v;g.querySelectorAll(':scope>.vw').forEach(function(e){e.classList.toggle('on',e.id=='wo-'+v)});if(v=='su')setup();try{rtUpd()}catch(e){}requestAnimationFrame(logo)}
/* Titel mittig zwischen den Knöpfen und so klein, dass er passt (wie v198) */
function logo(){var g=$('gm20');if(!g||!g.classList.contains('on'))return;var f=g.querySelector('.foam'),lg=f&&f.querySelector('.logo'),q=f&&f.querySelector('.qm'),rt=f&&f.querySelector('.rt');if(!lg||!q)return;
 lg.style.left=lg.style.right=lg.style.fontSize='';
 var bx=[q];if(rt&&!rt.hidden&&rt.offsetWidth)bx.push(rt);var mn=Math.min.apply(null,bx.map(function(b){return b.offsetLeft}));
 var ins=Math.max(lg.offsetLeft,f.clientWidth-mn+8);lg.style.left=lg.style.right=ins+'px';
 var rg=document.createRange();rg.selectNodeContents(lg);var fs=parseFloat(getComputedStyle(lg).fontSize)||27,k=0,sc=lg.getBoundingClientRect().width/(lg.offsetWidth||1)||1;
 while(rg.getBoundingClientRect().width/sc>lg.clientWidth+1&&fs>10&&k++<40){fs-=.5;lg.style.fontSize=fs+'px'}}
window.woLogo=logo;

/* ---------- Menü ---------- */
function players(){try{return plNames().map(function(x){return String(x||'').trim()}).filter(Boolean)}catch(e){return[]}}
function setup(){$('rows20').innerHTML=plBtn('woRows');cats()}
window.woRows=function woRows(){setup()};
function cats(){var en=LANG=='en'?1:0;$('wocg').innerHTML=WOC.map(function(c){return '<button class="bxc wrc'+(sel.has(c.k)?' on':'')+'" onclick="woTc(\\''+c.k+'\\')"><i>'+c.e+'</i>'+c.n[en]+'</button>'}).join('');chk()}
window.woTc=function woTc(k){sel.has(k)?sel.delete(k):sel.add(k);H('tap');cats()};
function chk(){var pl=players().length>=2,ca=sel.size>0;$('wogo').disabled=!(pl&&ca);
 $('won0').textContent=!pl?L('Mindestens 2 Spieler eintragen','Add at least 2 players'):!ca?L('Wähle mindestens eine Stufe','Choose at least one level'):''}

/* ---------- Spiel ---------- */
function sips(n){return n?(n==1?L('1 Schluck','1 sip'):n+' '+L('Schlücke','sips')):L('Exen','Chug')}
function pick(t){var cs=WOC.filter(function(c){return sel.has(c.k)});if(!cs.length)cs=WOC;var all=[];
 cs.forEach(function(c){var u=used[c.k+t]||(used[c.k+t]=[]);QD[c.k][t].forEach(function(x,i){if(u.indexOf(i)<0)all.push({c:c,i:i})})});
 if(!all.length){cs.forEach(function(c){used[c.k+t]=[];QD[c.k][t].forEach(function(x,i){all.push({c:c,i:i})})})}
 var p=all[rnd(all.length)];used[p.c.k+t].push(p.i);return p}
function holder(){return chain[chain.length-1]}
function fit(){var m=$('woMid'),q=$('woQ');if(!m||!q||!m.clientHeight)return;q.style.fontSize='';
 var f=parseFloat(getComputedStyle(q).fontSize)||20;while(m.scrollHeight>m.clientHeight+1&&f>12){f-=1;q.style.fontSize=f+'px'}}
window.woFit=fit;
function pop(el){el.style.animation='none';void el.offsetWidth;el.style.animation=''}
function render(){var pl=$('wo-pl'),en=LANG=='en'?1:0;pl.dataset.st=st;
 var h=holder()||P[ti],by=chain.length>1?chain[chain.length-2]:'';
 $('woTn').innerHTML='<small>'+(by&&st!='ch'?esc(L('VERDOPPELT VON ','DOUBLED BY ')+by.toUpperCase()):L('RUNDE ','ROUND ')+N)+'</small><b>'+esc(h)+L(' ist dran','’s turn')+'</b>';
 $('woCnt').textContent=L('Runde ','Round ')+N;
 var dB=$('woDbl'),dO=$('woDo');dB.hidden=dO.hidden=false;dB.classList.remove('ex');
 if(cur){var c=$('woCard');c.className='wrq '+ty;
  $('woTag').textContent=(ty=='w'?'❓ '+L('Wahrheit','Truth'):'⚡ '+L('Pflicht','Dare'))+' · '+cur.c.e+' '+cur.c.n[en];
  $('woQ').textContent=QD[cur.c.k][ty][cur.i][en];
  $('woBy').textContent=by?L(by+' hat verdoppelt – schaffst du es, '+(LAD[lv]?'trinkt '+by+' '+sips(LAD[lv]):'muss '+by+' exen')+'.',by+' doubled it – if you do it, '+by+' drinks '+(LAD[lv]?sips(LAD[lv]):'a whole drink')+'.'):''}
 $('woLad').innerHTML=LAD.map(function(n,i){return '<span class="'+(i<lv?'dn':i==lv?'on'+(n?'':' ex'):'')+'">'+(n||L('EX','CHUG'))+'</span>'}).join('');
 if(st=='card'){dO.textContent=L('MACH ES','DO IT');
  if(LAD[lv]){var nx=LAD[lv+1];dB.textContent=L('DOPPELT ×2 – weitergeben','DOUBLE IT ×2 – pass it on')}
  else{dB.textContent=L('Ablehnen – selbst exen','Refuse – chug yourself');dB.classList.add('ex')}}
 else if(st=='who'){var nx=LAD[lv+1];$('woWh').textContent=L('An wen gibst du weiter?','Who do you pass it to?');
  $('woWp').textContent=nx?L('Macht die Person es, trinkst du '+sips(nx)+'.','If they do it, you drink '+sips(nx)+'.'):L('Macht die Person es, musst du exen!','If they do it, you have to chug!');
  $('woG').innerHTML=P.map(function(n,i){return n==h?'':'<button onclick="woTo('+i+')">'+esc(n)+'</button>'}).join('');
  dO.hidden=true;dB.textContent=L('Doch nicht','Never mind');dB.classList.add('ex')}
 else if(st=='res'){dB.hidden=true;dO.textContent=L('Weiter','Next')}
 if(st=='card'||st=='res')requestAnimationFrame(fit)}
function nextTurn(first){if(!first)ti=(ti+1)%P.length;N++;chain=[P[ti]];lv=0;cur=null;st='ch';render()}
window.woStart=function woStart(){P=players();if(P.length<2||!sel.size)return;N=0;used={};busy=false;ti=rnd(P.length);H('tap');view('pl');nextTurn(true)};
window.woPick=function woPick(t){if(st!='ch')return;ty=t;cur=pick(t);st='card';H('tap');render();pop($('woCard'))};
window.woDo=function woDo(){if(busy)return;
 if(st=='res'){H('tap');try{tfRound(.2)}catch(e){}return nextTurn()}
 if(st!='card')return;H('success');var h=holder(),by=chain.length>1?chain[chain.length-2]:'',n=LAD[lv],r=$('woRes');
 if(!by)r.innerHTML='<i>🍻</i><b>'+esc(L(h+' verteilt '+sips(1),h+' gives out '+sips(1)))+'</b><small>'+esc(L('Erst die Aufgabe, dann den Schluck an jemanden verteilen.','Do it first, then give the sip to someone.'))+'</small>';
 else r.innerHTML='<i>'+(n?'🍺':'💥')+'</i><b>'+esc(n?L(by+' trinkt '+sips(n),by+' drinks '+sips(n)):L(by+' muss exen!',by+' has to chug!'))+'</b><small>'+esc(L(h+' macht es – '+by+' hat zuletzt verdoppelt.',h+' does it – '+by+' doubled last.'))+'</small>';
 st='res';render()};
window.woDbl=function woDbl(){if(busy)return;
 if(st=='who'){st='card';H('tap');return render()}
 if(st!='card')return;
 if(!LAD[lv]){var h=holder();H('error');$('woRes').innerHTML='<i>💥</i><b>'+esc(L(h+' muss exen!',h+' has to chug!'))+'</b><small>'+esc(L('Abgelehnt – wer ablehnt, ext selbst.','Refused – whoever refuses chugs.'))+'</small>';st='res';return render()}
 st='who';H('tap');render()};
window.woTo=function woTo(i){if(st!='who'||!P[i]||P[i]==holder())return;busy=true;H('heavy');var c=$('woCard');
 chain.push(P[i]);lv++;st='card';render();c.classList.add('woo');
 setTimeout(function(){c.classList.remove('woo');pop(c);busy=false},10)};

/* ---------- Zurück: im Spiel erst fragen ---------- */
function close(){var g=$('gm20');if(g)g.classList.remove('on')}
window.woBack=function woBack(){var g=$('gm20');if(!g)return;if(g.dataset.v!='pl')return close();
 var m=g.querySelector(':scope>.tfbq');if(m)m.remove();
 m=document.createElement('div');m.className='md on tfbq';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');
 m.innerHTML='<div class="mb"><h4>'+L('Weiter oder zurück?','Continue or go back?')+'</h4><p>'+L('Gehst du zurück, ist das Spiel beendet.','If you go back, the game ends.')+'</p><button class="bt" data-a="w">'+L('Weiterspielen','Keep playing')+'</button><button class="bt g" data-a="z">'+L('Zurück zum Menü','Back to menu')+'</button></div>';
 m.addEventListener('click',function(e){var a=e.target.closest('[data-a]');if(!a&&e.target!==m)return;m.remove();if(a&&a.getAttribute('data-a')=='z'){close()}});
 g.appendChild(m);H('light')};

window.openWO=function openWO(){var g=build();texts();try{if(typeof palSet=='function')palSet(g)}catch(e){}g.classList.add('on');view('su')};

/* ---------- Spielregeln (?) ---------- */
try{HELP.wop={get t(){return LANG=='en'?'Truth or Dare':'Wahrheit oder Pflicht'},g:'Ziel: Mach die Aufgabe – oder verdopple sie und gib sie weiter. Wer zuletzt verdoppelt hat, trinkt.',h:'<ol><li>Tragt mindestens 2 Spieler ein und wählt eine oder mehrere Stufen: Locker, Scharf oder Hardcore.</li><li>Wer dran ist, wählt <b>Wahrheit</b> (Frage ehrlich beantworten) oder <b>Pflicht</b> (Aufgabe machen).</li><li><b>Mach es:</b> Du beantwortest die Frage bzw. machst die Aufgabe und verteilst 1 Schluck.</li><li><b>Doppelt:</b> Du willst nicht? Gib dieselbe Frage an einen anderen Spieler weiter. Der Einsatz verdoppelt sich: 1 → 2 → 4 → 8 Schlücke → Exen.</li><li>Wer sie bekommt, kann sie machen oder wieder verdoppeln. <b>Wer es am Ende macht, gewinnt – wer zuletzt verdoppelt hat, trinkt den Einsatz.</b></li><li>Bei „Exen“ ist Schluss mit Verdoppeln: machen – oder ablehnen und selbst exen.</li><li>Danach ist der nächste Spieler dran. Es gibt kein Ende, hört auf, wann ihr wollt.</li></ol>'};
 I18N.help.wop={g:'Goal: Do the task – or double it and pass it on. Whoever doubled last drinks.',h:'<ol><li>Add at least 2 players and choose one or more levels: Easy, Spicy or Hardcore.</li><li>Whoever’s turn it is picks <b>Truth</b> (answer a question honestly) or <b>Dare</b> (do a task).</li><li><b>Do it:</b> Answer the question or do the task and give out 1 sip.</li><li><b>Double it:</b> Don’t want to? Pass the same one to another player. The stake doubles: 1 → 2 → 4 → 8 sips → chug.</li><li>Whoever gets it can do it or double it again. <b>Whoever finally does it wins – whoever doubled last drinks the stake.</b></li><li>At “chug” there is no more doubling: do it – or refuse and chug yourself.</li><li>Then it’s the next player’s turn. There is no end, stop whenever you like.</li></ol>'};}catch(e){console.error('v207 Hilfe',e)}

/* ---------- Startseite: Kachel + Cover + Suche ---------- */
try{
 GCOL[20]=['#3046d9','#8a0f3c'];GMI.gm20=20;
 G[20]=['🎭','Wahrheit oder Pflicht'];GEN[20]='Truth or Dare';
 CVB[20]='<img src="data:image/webp;base64,@CVDE@" alt="" draggable="false">';
 CVBE[20]='<img src="data:image/webp;base64,@CVEN@" alt="" draggable="false">';
 HK[20]='wahrheit oder pflicht truth or dare double it doppelt verdoppeln fragen aufgaben spicy scharf hardcore locker party';
 if(HMS.beer.indexOf(20)<0)HMS.beer.push(20);if(HALLA.indexOf(20)<0)HALLA.push(20);
 if(HBO.indexOf(20)<0){var k9=HBO.indexOf(19);HBO.splice(k9<0?HBO.length:k9+1,0,20)}
 [3,4].forEach(function(k){if(HR[k]&&HR[k][1].indexOf(20)<0)HR[k][1].push(20)});
 try{var fv=JSON.parse(localStorage.getItem('tf_fav')||'[]');if(fv.indexOf(20)>=0&&HF.indexOf(20)<0)HF.push(20)}catch(e){}
 var _hg=window.hsGo;window.hsGo=function hsGo(i){if(i==20){try{if(!HMS[MODE].includes(20))setMode('beer')}catch(e){}return window.openWO()}return _hg.apply(this,arguments)};
 hmList();if(typeof tp0!='undefined'&&tp0)tp0.innerHTML=hSp();try{hFc()}catch(e){}
}catch(e){console.error('v207 Startseite',e)}
build();
addEventListener('resize',function(){setTimeout(function(){fit();logo()},200)});
}catch(e){console.error('v207',e)}})();
</script>`;

const files = process.argv.slice(2);
if (!files.length) { console.log('node scripts/patch-v207.js index.html [weitere.html …]'); process.exit(1) }
for (const f of files) {
  let s = fs.readFileSync(f, 'utf8'), n = 0;
  for (const [name, a, b] of REP) {
    if (s.includes(b)) { console.log(`  = ${name} (schon drin)`); continue }
    const c = s.split(a).length - 1;
    if (c !== 1) { console.log(`  !! ${name}: NICHT GEFUNDEN (${c}×)`); continue }
    s = s.replace(a, b); n++; console.log(`  ok ${name}`);
  }
  if (s.includes('<style id="v207">')) console.log('  = v207-Block (schon drin)');
  else {
    const i = s.lastIndexOf('</body>');
    if (i < 0) console.log('  !! </body> NICHT GEFUNDEN');
    else { const blk = CSS + '\r\n' + JS.replace('@CVDE@', CV('de')).replace('@CVEN@', CV('en')).replace(/\n/g, '\r\n') + '\r\n'; s = s.slice(0, i) + blk + s.slice(i); n++; console.log('  ok v207-Block angehängt') }
  }
  if (n) fs.writeFileSync(f, s);
  console.log(f + ': ' + n + ' Änderung(en)');
}

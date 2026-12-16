/* Gemeinsame Bausteine der Auslosungs-Entwürfe (Block 40). Nur für die Entwürfe, nicht Teil der App.
   In der App würden statt snd()/hap() die vorhandenen TFSnd()/TFH() benutzt:
     hap('light') -> TFH('light')   hap('med') -> TFH('med')   hap('ok') -> TFH('ok')
     snd('tick')  -> kurzer Klick (neu, sehr leise)   snd('sel') -> TFSnd('sel')   snd('ok') -> TFSnd('ok') */

/* Spielerfarben wie DLPAL in index.html (Reihenfolge gleich) */
const PAL = ['#ff3b4e', '#ff8a1f', '#ffd21f', '#35d46a', '#14c8c0', '#44b8ff', '#3a5cff', '#a24dff', '#ff5cbc', '#f4f4f4'];
const NAMES = ['Anna', 'Ben', 'Clara', 'David', 'Emil', 'Fiona', 'Greta', 'Hannes'];
const LONGN = ['Maximilian', 'Ben', 'Anna-Sophie', 'Konstantin', 'Emil', 'Friederike', 'Jo', 'Hannes-Luca'];
/* Farben so gemischt, dass Nachbarn sich gut unterscheiden */
const CORD = [0, 6, 2, 7, 3, 1, 5, 8];

const Q = new URLSearchParams(location.search);
const CFG = {
  n: [2, 4, 8].includes(+Q.get('n')) ? +Q.get('n') : 4,
  lang: Q.get('lang') == 'en' ? 'en' : 'de',
  long: Q.get('long') == '1'
};
const TXT = {
  de: { who: 'Wer duelliert sich?', who2: 'Wer fängt an?', p1: 'SPIELER 1', p2: 'SPIELER 2', go: "Los geht's", again: 'Nochmal auslosen',
        bet: 'Die anderen tippen auf den Sieger', spin: 'Drehen', shuffle: 'Karten mischen', pick2: 'Tippt zwei Karten an', pick1: 'Noch eine Karte',
        pull: 'Ziehen!', auto: 'Zufällig aufdecken', bets: 'tippt', machine: 'DUELL-AUTOMAT', vs: 'gegen', two: 'Nur zwei Spieler – die Auslosung entscheidet, wer Spieler 1 ist.' },
  en: { who: 'Who duels?', who2: 'Who goes first?', p1: 'PLAYER 1', p2: 'PLAYER 2', go: "Let's go", again: 'Draw again',
        bet: 'Everyone else bets on the winner', spin: 'Spin', shuffle: 'Shuffle cards', pick2: 'Tap two cards', pick1: 'One more card',
        pull: 'Pull!', auto: 'Reveal randomly', bets: 'bets', machine: 'DUEL MACHINE', vs: 'vs', two: 'Only two players – the draw decides who is player 1.' }
};
const tr = k => TXT[CFG.lang][k] || k;

function players() {
  const src = CFG.long ? LONGN : NAMES;
  return src.slice(0, CFG.n).map((n, i) => ({ n, c: PAL[CORD[i]], i }));
}
/* dunkle oder helle Schrift je nach Hintergrund */
function ink(c) {
  const h = c.replace('#', ''), r = parseInt(h.substr(0, 2), 16), g = parseInt(h.substr(2, 2), 16), b = parseInt(h.substr(4, 2), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.62 ? '#1a1a1a' : '#fff';
}
const rnd = n => Math.floor(Math.random() * n);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1);[a[i], a[j]] = [a[j], a[i]] } return a };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const wait = ms => new Promise(r => setTimeout(r, ms));

/* Schrift verkleinern, bis sie in ihr Feld passt (Regel: nie über den Rand) */
function fit(el, max, min) {
  let s = max; el.style.fontSize = s + 'px';
  while (s > min && el.scrollWidth > el.clientWidth + 0.5) { s -= 1; el.style.fontSize = s + 'px' }
  return s;
}

/* ---- Ton (WebAudio) ---- */
let AC = null;
function ac() { if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)(); if (AC.state == 'suspended') AC.resume(); return AC }
function tone(f, d, type, v, t0, f2) {
  const a = ac(), o = a.createOscillator(), g = a.createGain(), t = a.currentTime + (t0 || 0);
  o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v || 0.15, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + 0.02);
}
function noise(d, v, f) {
  const a = ac(), n = a.createBuffer(1, a.sampleRate * d, a.sampleRate), x = n.getChannelData(0);
  for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length);
  const s = a.createBufferSource(), bp = a.createBiquadFilter(), g = a.createGain();
  s.buffer = n; bp.type = 'bandpass'; bp.frequency.value = f || 1800; g.gain.value = v || 0.2;
  s.connect(bp).connect(g).connect(a.destination); s.start();
}
let lastTick = 0;
function snd(k) {
  try {
    if (k == 'tick') { const t = performance.now(); if (t - lastTick < 35) return; lastTick = t; tone(2100, 0.025, 'square', 0.035); return }
    if (k == 'sel') { tone(660, 0.09, 'triangle', 0.2); tone(990, 0.14, 'triangle', 0.2, 0.08); return }
    if (k == 'ok') { [523, 659, 784, 1047].forEach((f, i) => tone(f, i == 3 ? 0.35 : 0.16, 'triangle', 0.18, i * 0.09)); return }
    if (k == 'whoosh') { noise(0.22, 0.25, 1400); return }
    if (k == 'flip') { noise(0.08, 0.3, 3200); tone(380, 0.07, 'triangle', 0.08, 0, 760); return }
    if (k == 'lever') { tone(140, 0.18, 'sawtooth', 0.12, 0, 70); noise(0.15, 0.2, 600); return }
    if (k == 'stop') { tone(220, 0.12, 'square', 0.1, 0, 110); tone(880, 0.08, 'triangle', 0.12, 0.02); return }
  } catch (e) { }
}
/* ---- Vibration (auf dem iPhone in der App über TFH) ---- */
let lastHap = 0;
function hap(k) {
  const m = { light: 6, tap: 12, med: 25, ok: [25, 50, 40], boom: [60, 30, 90] };
  const t = performance.now(); if (k == 'light' && t - lastHap < 45) return; lastHap = t;
  try { navigator.vibrate && navigator.vibrate(m[k] || 10) } catch (e) { }
}

/* ---- Kopfleiste ---- */
function header(ph) {
  ph.insertAdjacentHTML('afterbegin', '<div class="hd"><div class="cb">‹</div><div class="tt">' + (CFG.lang == 'en' ? 'Duel' : 'Duell') + '</div><div class="cb">?</div></div>');
}

/* ---- Zuschauer, die tippen ---- */
function betRow(el, others) {
  if (!others.length) { el.innerHTML = '<p style="color:rgba(255,255,255,.7);text-transform:none;letter-spacing:0">' + tr('two') + '</p>'; }
  else el.innerHTML = '<p>' + tr('bet') + '</p>' + others.map(p => '<span class="chip" style="background:' + p.c + ';color:' + ink(p.c) + '">' + esc(p.n) + '</span>').join('');
  requestAnimationFrame(() => el.classList.add('on'));
}

/* ---- VS-Übergang (so geht es in der App danach weiter) ---- */
function showVS(ph, p1, p2, onAgain) {
  const v = document.createElement('div'); v.className = 'vs';
  v.innerHTML = '<div class="hf t"><div><small>' + tr('p2') + '</small><b>' + esc(p2.n) + '</b></div></div>' +
    '<div class="hf b"><div style="text-align:center"><small>' + tr('p1') + '</small><b>' + esc(p1.n) + '</b></div></div>' +
    '<div class="vsx">VS</div><button class="again">↻ ' + tr('again') + '</button>';
  ph.appendChild(v);
  v.querySelectorAll('b').forEach(b => fit(b, 64, 26));
  requestAnimationFrame(() => requestAnimationFrame(() => v.classList.add('on')));
  snd('whoosh'); hap('boom');
  v.querySelector('.again').onclick = () => onAgain ? onAgain() : location.reload();
}

/* ---- Entwurfs-Leiste neben dem Handy ---- */
function toolbar(num, title, desc) {
  const url = o => { const p = new URLSearchParams({ n: CFG.n, lang: CFG.lang, long: CFG.long ? 1 : 0, ...o }); return '?' + p.toString() };
  const files = [['1-gluecksrad.html', 'Entwurf 1 – Glücksrad'], ['2-karten.html', 'Entwurf 2 – Karten ziehen'], ['3-slot.html', 'Entwurf 3 – Slot-Maschine']];
  const q = url({});
  const tb = document.createElement('div'); tb.className = 'tb';
  tb.innerHTML = '<h2>' + title + '</h2><p>' + desc + '</p>' +
    '<div class="row"><span>Spieler</span>' + [2, 4, 8].map(n => '<a class="' + (CFG.n == n ? 'on' : '') + '" href="' + url({ n }) + '">' + n + '</a>').join('') + '</div>' +
    '<div class="row"><span>Sprache</span>' + ['de', 'en'].map(l => '<a class="' + (CFG.lang == l ? 'on' : '') + '" href="' + url({ lang: l }) + '">' + l.toUpperCase() + '</a>').join('') + '</div>' +
    '<div class="row"><span>Namen</span><a class="' + (!CFG.long ? 'on' : '') + '" href="' + url({ long: 0 }) + '">kurz</a><a class="' + (CFG.long ? 'on' : '') + '" href="' + url({ long: 1 }) + '">lang</a>' +
    '<a href="' + q + '">↻</a></div>' +
    '<div class="nav">' + files.map((f, i) => i + 1 == num ? '' : '<a href="' + f[0] + q + '">→ ' + f[1] + '</a>').join('') + '<a href="index.html' + q + '">→ Übersicht</a></div>';
  document.body.appendChild(tb);
}

// Ruhige Hintergrundmusik für die Spiele: wird live erzeugt (keine Musikdatei).
// Fügt unten rechts einen Musik-Knopf ein; die Einstellung wird gemerkt.
(function () {
  const KEY = 'spiele-musik';
  let on = true;
  try { on = localStorage.getItem(KEY) !== 'aus'; } catch (e) {}
  let A = null, master = null, lp = null, timer = null, next = 0, step = 0, mel = 2;
  const BEAT = 60 / 68, EIGHTH = BEAT / 2;
  // C-Dur: C – a-Moll – F – G, jeder Akkord zwei Takte
  const CHORDS = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]];
  const PENTA = [72, 74, 76, 79, 81, 84];
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);

  function tone(m, t, d, type, vol, dest) {
    const o = A.createOscillator(), g = A.createGain();
    o.type = type; o.frequency.value = hz(m);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + Math.min(.05, d * .3));
    g.gain.exponentialRampToValueAtTime(.0005, t + d);
    o.connect(g).connect(dest); o.start(t); o.stop(t + d + .05);
  }
  function pad(ch, t, d) {
    for (const m of ch) {
      const o = A.createOscillator(), g = A.createGain();
      o.type = 'sine'; o.frequency.value = hz(m);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.045, t + 1.5);
      g.gain.setValueAtTime(.045, t + d - 1.2); g.gain.linearRampToValueAtTime(0, t + d);
      o.connect(g).connect(lp); o.start(t); o.stop(t + d + .1);
    }
  }
  function schedule() {
    while (next < A.currentTime + .6) {
      const bar = Math.floor(step / 8), pos = step % 8, ch = CHORDS[Math.floor(bar / 2) % 4];
      if (step % 16 === 0) pad(ch, next, 16 * EIGHTH);
      if (pos === 0 || pos === 4) tone(ch[0] - 12, next, BEAT * 1.9, 'triangle', .06, master);
      // Spieluhr-Melodie: kleine Schritte in der Pentatonik, mit Pausen
      if (Math.random() < .5) {
        mel = Math.max(0, Math.min(PENTA.length - 1, mel + [-2, -1, -1, 0, 1, 1, 2][Math.floor(Math.random() * 7)]));
        const m = pos === 0 && Math.random() < .6 ? ch[Math.floor(Math.random() * 3)] + 12 : PENTA[mel];
        const d = EIGHTH * (Math.random() < .3 ? 3.5 : 1.8);
        tone(m, next, d, 'sine', .055, master);
        tone(m + 12, next, d * .6, 'sine', .01, master);
      }
      next += EIGHTH; step++;
    }
  }
  function start() {
    try {
      A = A || new (window.AudioContext || window.webkitAudioContext)();
      A.resume();
      if (!master) {
        master = A.createGain(); master.gain.value = 0;
        lp = A.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
        lp.connect(master); master.connect(A.destination);
      }
      master.gain.cancelScheduledValues(A.currentTime);
      master.gain.setTargetAtTime(.45, A.currentTime, .8);
      if (!timer) { next = A.currentTime + .15; timer = setInterval(schedule, 120); }
    } catch (e) {}
  }
  function stop() {
    if (!A || !master) return;
    master.gain.cancelScheduledValues(A.currentTime);
    master.gain.setTargetAtTime(0, A.currentTime, .3);
    setTimeout(() => { if ((!on || document.hidden) && timer) { clearInterval(timer); timer = null; } }, 1500);
  }

  // Knopf
  const css = document.createElement('style');
  css.textContent = '#musikBtn{position:fixed;right:12px;bottom:max(12px,env(safe-area-inset-bottom));z-index:60;width:52px;height:52px;border-radius:50%;border:0;background:#fff;box-shadow:0 4px 0 #0003;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center}' +
    '#musikBtn:active{transform:translateY(3px);box-shadow:0 1px 0 #0003}#musikBtn:focus-visible{outline:4px solid #2a1f3d;outline-offset:3px}#musikBtn svg{width:30px;height:30px}';
  document.head.appendChild(css);
  const btn = document.createElement('button');
  btn.id = 'musikBtn';
  const ICON_ON = '<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13" fill="none" stroke="#2a1f3d" stroke-width="2.4" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="3" fill="#ff4f6d" stroke="#2a1f3d" stroke-width="2"/><circle cx="17.5" cy="16" r="3" fill="#ff4f6d" stroke="#2a1f3d" stroke-width="2"/></svg>';
  const ICON_OFF = '<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13" fill="none" stroke="#9aa" stroke-width="2.4" stroke-linejoin="round"/><circle cx="6.5" cy="18" r="3" fill="#ddd" stroke="#9aa" stroke-width="2"/><circle cx="17.5" cy="16" r="3" fill="#ddd" stroke="#9aa" stroke-width="2"/><path d="M3 3l18 18" stroke="#ff4f6d" stroke-width="2.6" stroke-linecap="round"/></svg>';
  const draw = () => { btn.innerHTML = on ? ICON_ON : ICON_OFF; btn.setAttribute('aria-label', on ? 'Musik ausschalten' : 'Musik einschalten'); };
  btn.addEventListener('pointerdown', e => e.stopPropagation());
  btn.addEventListener('click', e => {
    e.stopPropagation();
    on = !on; draw();
    try { localStorage.setItem(KEY, on ? 'an' : 'aus'); } catch (er) {}
    on ? start() : stop();
  });
  draw();
  const mount = () => document.body.appendChild(btn);
  document.body ? mount() : addEventListener('DOMContentLoaded', mount);
  // Browser erlauben Ton erst nach dem ersten Antippen
  // iPad/Safari: Ton darf erst nach einer echten Berührung starten (oft erst beim Loslassen)
  const kick = () => { if (!on || document.hidden) return; if (!timer) start(); else if (A && A.state !== 'running') A.resume(); };
  for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(ev, kick, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else if (on && A) start(); });
})();

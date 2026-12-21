// Natürliche Stimme: vorab erzeugte Sprachclips (freie Stimme „Thorsten“, CC0).
// Jeder Satz hat einen eigenen Clip. Fehlt ein Satz, spricht wie bisher die Stimme des Geräts.
(function () {
  const IDX = window.STIMME;
  if (!IDX || !window.AudioContext && !window.webkitAudioContext) return;
  const BASE = new URL('stimme/', document.currentScript.src).href;
  const HAVE = new Set(IDX.h.split(' '));
  const norm = s => s.replace(/[’']/g, "'").replace(/\s+/g, ' ').trim().toLowerCase();
  const fnv = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(16).padStart(8, '0'); };
  const key = s => fnv(IDX.v + '|' + norm(s));
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function ohneName(t) {
    const n = (window.SPIELER || '').trim(), e = n && n !== 'du' ? esc(n) : 'du';
    t = t.replace(new RegExp(',\\s*' + e + '(?=\\s*[!?.])', 'g'), '');
    if (n && n !== 'du') t = t.replace(new RegExp(e + ',\\s*', 'g'), '').replace(new RegExp('\\s+' + e + '(?![\\wäöüß])', 'g'), '');
    return t;
  }
  const saetze = t => (t.match(/[^.!?]+[.!?]*/g) || []).map(s => s.trim()).filter(s => /[A-Za-zÄÖÜäöüß0-9]/.test(s));

  let ctx = null, gain = null, token = 0, playing = [];
  function audio() {
    if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); gain = ctx.createGain(); gain.gain.value = 1; gain.connect(ctx.destination); }
    return ctx;
  }
  // iPad: Ton erst nach einer Berührung freischalten
  const kick = () => { try { const c = audio(); if (c.state !== 'running') c.resume(); const b = c.createBuffer(1, 1, 22050), s = c.createBufferSource(); s.buffer = b; s.connect(c.destination); s.start(0); } catch (e) {} };
  for (const ev of ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown']) addEventListener(ev, kick, { capture: true, passive: true });

  const BUF = new Map();
  function load(h) {
    if (BUF.has(h)) { const b = BUF.get(h); BUF.delete(h); BUF.set(h, b); return b; }
    const p = fetch(BASE + h + '.mp3').then(r => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
      .then(a => new Promise((ok, no) => audio().decodeAudioData(a, ok, no)));
    p.catch(() => BUF.delete(h));
    BUF.set(h, p); if (BUF.size > 80) BUF.delete(BUF.keys().next().value);
    return p;
  }
  function stop() { token++; for (const s of playing) { try { s.stop(); } catch (e) {} } playing = []; }
  try { const c0 = speechSynthesis.cancel.bind(speechSynthesis); speechSynthesis.cancel = () => { stop(); c0(); }; } catch (e) {}
  window.STIMME_STOP = stop;

  // true = wird mit der natürlichen Stimme gesprochen; false = bitte Gerätestimme nehmen
  window.STIMME_SAY = function (t, mood, hype, fallback) {
    const ss = saetze(ohneName(String(t || ''))), hs = ss.map(key);
    if (!hs.length || hs.some(h => !HAVE.has(h))) return false;
    if (mood === 'hype' && hype && Math.random() < .6) { const p = hype[Math.floor(Math.random() * hype.length)], ph = key(p); if (HAVE.has(ph)) hs.unshift(ph); }
    try { speechSynthesis.cancel(); } catch (e) { stop(); }
    const my = token, c = audio(); if (c.state !== 'running') c.resume();
    Promise.all(hs.map(load)).then(bufs => {
      if (my !== token) return;
      let at = c.currentTime + .03;
      for (const b of bufs) { const s = c.createBufferSource(); s.buffer = b; s.connect(gain); s.start(at); at += b.duration + .12; playing.push(s); }
    }).catch(() => { if (my === token && fallback) fallback(); });
    return true;
  };

  // Alle Clips im Hintergrund in den Offline-Speicher holen (einmalig, danach geht es ohne Internet)
  function vorladen() {
    if (!('caches' in window) || !navigator.serviceWorker || !navigator.serviceWorker.controller) return;
    caches.open('stimme-' + IDX.v).then(async c => {
      const da = new Set((await c.keys()).map(r => r.url.split('/').pop().replace('.mp3', '')));
      const fehlt = [...HAVE].filter(h => !da.has(h));
      let i = 0;
      const lauf = async () => { while (i < fehlt.length) { const h = fehlt[i++]; try { const r = await fetch(BASE + h + '.mp3'); if (r.ok) await c.put(BASE + h + '.mp3', r); } catch (e) { return; } } };
      await Promise.all([lauf(), lauf(), lauf()]);
    }).catch(() => {});
  }
  addEventListener('load', () => setTimeout(vorladen, 5000));
})();

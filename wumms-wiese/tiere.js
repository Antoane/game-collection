// Wumms-Wiese – Zeichnungen: Tiere, Hüte und alles, was fliegt (alles hier im Code gemalt)
(function (root) {
  'use strict';
  const INK = '#2b2140', TAU = 6.283185;
  const E = (c, x, y, a, b, w) => { c.beginPath(); c.ellipse(x, y, a, b == null ? a : b, w || 0, 0, TAU); };
  const F = (c, f, s) => { if (f) { c.fillStyle = f; c.fill(); } if (s !== 0) c.stroke(); };
  const P = (c, d) => { c.beginPath(); const z = d.match(/[MLQCZ]|-?[\d.]+/g); let i = 0, b = 'M'; const n = () => +z[i++]; while (i < z.length) { if (/[A-Z]/.test(z[i])) b = z[i++]; if (b === 'Z') { c.closePath(); continue; } if (b === 'M') { c.moveTo(n(), n()); b = 'L'; } else if (b === 'L') c.lineTo(n(), n()); else if (b === 'Q') c.quadraticCurveTo(n(), n(), n(), n()); else c.bezierCurveTo(n(), n(), n(), n(), n(), n()); } };

  // fell, bauch, dunkel, Ohren innen; Zusatzteile hinten/vorne
  const ARTEN = {
    hase: { n: 'Hasen', f: '#f3ece4', b: '#ffffff', d: '#d9cbbd', i: '#ffb3c4', hinten(c, o) { E(c, -11, 6, 4.5); F(c, '#fff'); }, ohren(c, o) { for (const s of [-1, 1]) { c.save(); c.translate(s * 5, -15); c.rotate(s * .16 + o.wackel * .12 - (o.mut === 'angst' ? s * -.7 : 0)); E(c, 0, -9, 3.6, 10.5); F(c, this.f); E(c, 0, -8, 1.6, 7.5); F(c, this.i, 0); c.restore(); } }, nase: '#ff7f9e', zahn: 1 },
    igel: { n: 'Igel', f: '#f1cfa3', b: '#fbe6c8', d: '#7a5236', i: '#d99a77', hinten(c, o) { c.save(); c.translate(-2, -3); c.beginPath(); for (let k = 0; k <= 15; k++) { const a = 1.9 + k / 15 * 3.75, r = k % 2 ? 19.5 + o.wackel : 13.5; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.closePath(); F(c, this.d); c.restore(); }, ohren(c) { for (const s of [-1, 1]) { E(c, s * 8, -14, 3.2); F(c, this.f); } c.beginPath(); c.moveTo(-10, -11); for (let k = 0; k < 7; k++) { c.lineTo(-8.5 + k * 2.9, k % 2 ? -13 : -20); } c.lineTo(10, -11); c.quadraticCurveTo(0, -17, -10, -11); F(c, this.d); }, nase: '#2b2140', spitz: 1 },
    frosch: { n: 'Frösche', f: '#6fca4d', b: '#e6f7b0', d: '#4a9c33', i: '#6fca4d', hinten() { }, ohren(c) { for (const s of [-1, 1]) { E(c, s * 6.5, -16, 5.6); F(c, this.f); } }, augenY: -16.3, augenX: 6.5, breit: 1, backen: '#ff9fa8' },
    ente: { n: 'Enten', f: '#ffd94a', b: '#fff0a8', d: '#e5b01e', i: '#ffd94a', hinten(c, o) { P(c, 'M-8 6 Q-17 4 -17 -3 Q-12 -1 -7 0Z'); F(c, this.d); }, ohren(c, o) { P(c, 'M-2 -18 Q-6 -25 -1 -26 Q1 -23 1 -19 Q4 -26 7 -23 Q5 -19 3 -17Z'); F(c, this.f); }, schnabel: '#ff9330' },
    waschbaer: { n: 'Waschbären', f: '#a9adb9', b: '#e4e5ea', d: '#4c4a5c', i: '#4c4a5c', hinten(c, o) { c.save(); c.translate(-8, 7); c.rotate(-.5 + o.wackel * .15); for (let k = 0; k < 5; k++) { E(c, -4 - k * 3.1, -k * 1.6, 4.8 - (k > 3 ? 1.2 : 0), 5.2 - (k > 3 ? 1.4 : 0)); F(c, k % 2 ? this.d : this.f); } c.restore(); }, ohren(c) { for (const s of [-1, 1]) { P(c, `M${s * 4} -17 Q${s * 8} -26 ${s * 12} -20 Q${s * 13} -14 ${s * 11} -11Z`); F(c, this.f); E(c, s * 8.8, -17.5, 2, 2.8); F(c, this.d, 0); } }, maske: 1, nase: '#2b2140' },
    fuchs: { n: 'Füchse', f: '#f5853a', b: '#fff3e4', d: '#b8511c', i: '#5a2c1c', hinten(c, o) { c.save(); c.translate(-7, 8); c.rotate(o.wackel * .14); P(c, 'M0 0 Q-10 5 -17 -3 Q-20 -11 -15 -15 Q-13 -6 -3 -7Z'); F(c, this.f); P(c, 'M-15 -15 Q-20 -11 -18 -5 Q-15 -6 -12 -9Z'); F(c, '#fff', 0); c.restore(); }, ohren(c) { for (const s of [-1, 1]) { P(c, `M${s * 3} -16 L${s * 10} -27 L${s * 13} -12Z`); F(c, this.f); P(c, `M${s * 6.5} -17 L${s * 9.7} -23 L${s * 11} -15Z`); F(c, this.i, 0); } }, wangen: 1, nase: '#2b2140', spitz: 1 },
    panda: { n: 'Pandas', f: '#ffffff', b: '#ffffff', d: '#38324a', i: '#38324a', koerper: '#38324a', hinten() { }, ohren(c) { for (const s of [-1, 1]) { E(c, s * 9, -17, 4.6); F(c, this.d); } }, flecken: 1, nase: '#2b2140' },
    pinguin: { n: 'Pinguine', f: '#3e4a75', b: '#ffffff', d: '#2b3353', i: '#3e4a75', hinten(c) { P(c, 'M-7 9 L-14 12 L-7 13Z'); F(c, this.d); }, ohren(c) { P(c, 'M-1 -18 Q0 -25 4 -23 Q2 -20 3 -18Z'); F(c, this.f); }, gesicht: '#fff', schnabel: '#ffa52e', klein: 1, backen: '#ffb3c4' }
  };

  const HUETE = {
    ohne() { },
    helm(c, f) { c.beginPath(); c.arc(0, -13, 11.5, Math.PI, 0); c.closePath(); F(c, f); P(c, 'M-13.5 -13 L13.5 -13 L13.5 -10.5 L-13.5 -10.5Z'); F(c, f); },
    krone(c) { P(c, 'M-9 -14 L-10 -25 L-4.5 -19.5 L0 -27 L4.5 -19.5 L10 -25 L9 -14Z'); F(c, '#ffd23f'); E(c, 0, -17.5, 1.7); F(c, '#ff4f6d', 0); },
    zylinder(c) { P(c, 'M-7 -15 L-7.5 -30 L7.5 -30 L7 -15Z'); F(c, '#3b3357'); P(c, 'M-7 -18 L7 -18 L7 -15 L-7 -15Z'); F(c, '#ff4f6d', 0); E(c, 0, -15, 12, 2.4); F(c, '#3b3357'); },
    pirat(c) { P(c, 'M-15 -13 Q-9 -29 0 -25 Q9 -29 15 -13 Q0 -19 -15 -13Z'); F(c, '#38324a'); E(c, 0, -20, 2.7); F(c, '#fff', 0); },
    party(c) { P(c, 'M-7 -14 L1 -33 L8 -14Q0 -11 -7 -14Z'); F(c, '#35b6ff'); c.save(); c.clip(); c.strokeStyle = '#fff'; c.lineWidth = 2.2; c.beginPath(); c.moveTo(-8, -20); c.lineTo(9, -25); c.moveTo(-9, -14); c.lineTo(10, -19); c.stroke(); c.restore(); c.strokeStyle = INK; E(c, 1, -33, 2.8); F(c, '#ffd23f'); },
    muetze(c, f) { c.beginPath(); c.arc(0, -13, 11, Math.PI, 0); c.closePath(); F(c, f); E(c, 0, -25, 3.6); F(c, '#fff'); c.beginPath(); c.roundRect(-12.5, -15, 25, 5, 2.5); F(c, '#fff'); },
    blume(c) { for (let k = 0; k < 5; k++) { E(c, 8 + Math.cos(k * 1.257) * 3.4, -17 + Math.sin(k * 1.257) * 3.4, 2.8); F(c, '#ff8fc0'); } E(c, 8, -17, 2.2); F(c, '#ffd23f', 0); },
    propeller(c, f, t) { c.beginPath(); c.arc(0, -13.5, 10.5, Math.PI, 0); c.closePath(); F(c, '#ff4f6d'); c.beginPath(); c.moveTo(0, -24); c.lineTo(0, -28); c.stroke(); E(c, 0, -28.5, Math.abs(Math.cos(t * 9)) * 10 + 1.5, 1.8); F(c, '#ffd23f'); },
    zauber(c, f, t) { P(c, 'M-8 -14 Q-2 -24 3 -36 Q4 -24 8 -14Z'); F(c, '#6a4fd0'); E(c, 0, -14, 13, 2.6); F(c, '#6a4fd0'); E(c, 1, -21, 1.4); F(c, '#ffd23f', 0); E(c, -2, -17.5, 1); F(c, '#ffd23f', 0); }
  };

  function auge(c, x, y, o, r) {
    const m = o.mut; if (m === 'aua') { c.lineWidth = 1.7; c.beginPath(); c.moveTo(x - 2.4, y - 2.4); c.lineTo(x + 2.4, y + 2.4); c.moveTo(x + 2.4, y - 2.4); c.lineTo(x - 2.4, y + 2.4); c.stroke(); c.lineWidth = 1.5; return; }
    if (o.blink || m === 'schlaf') { c.beginPath(); c.arc(x, y - .4, r * .75, .15, Math.PI - .15); c.stroke(); return; } if (m === 'jubel') { c.beginPath(); c.arc(x, y + 1.4, r * .8, Math.PI + .15, -.15); c.lineWidth = 1.8; c.stroke(); c.lineWidth = 1.5; return; }
    const w = m === 'angst' ? 1.22 : 1; E(c, x, y, r * w, r * 1.15 * w); F(c, '#fff'); const bx = o.blickX || .8, by = o.blickY || 0; E(c, x + bx * 1.1, y + by * 1.2 + .2, r * .56 / (m === 'angst' ? 1.5 : 1), r * .66 / (m === 'angst' ? 1.5 : 1)); F(c, INK, 0); E(c, x + bx * 1.1 - .7, y + by * 1.2 - 1, r * .22); F(c, '#fff', 0);
  }

  // Ursprung = Mitte der Kollisionskugel (Radius 12), Füße bei y = 12
  function tier(c, art, o) {
    const A = ARTEN[art], t = o.t || 0, geh = o.geh ? Math.sin(o.lauf || 0) : 0; o = Object.assign({ wackel: Math.sin(t * 2.6), mut: 'froh' }, o); c.save(); c.lineJoin = c.lineCap = 'round'; c.strokeStyle = INK; c.lineWidth = 1.5; c.scale(o.dir || 1, 1); if (o.dreh) c.rotate(o.dreh * (o.dir || 1));
    const at = o.geh ? Math.abs(geh) * 1.6 : Math.sin(t * 2.6) * .35, sx = o.quetsch || 0; c.translate(0, 12); c.scale(1 + sx * .25, 1 - sx * .25); c.translate(0, -12 - (o.geh ? at : 0));
    A.hinten(c, o);
    for (const s of [-1, 1]) { E(c, s * 4.8 + (o.geh ? geh * s * 3.4 : 0) + 1, 11.2 - (o.geh ? Math.max(0, geh * s) * 2.6 : 0) + (o.geh ? at : 0), 4.4, 2.5); F(c, A.schnabel || A.d); }
    E(c, 0, 4.5, 9.2, 8.3 + at * .3); F(c, A.koerper || A.f); if (!A.koerper) { E(c, 1.2, 6, 5.9, 5.8); F(c, A.b, 0); }
    // Kopf
    c.save(); c.translate(.4, -at * .4 + (o.geh ? 0 : 0)); A.ohren(c, o); E(c, 0, -8, A.breit ? 13 : 12.2, 10.6); F(c, A.f);
    if (A.gesicht) { P(c, 'M0 -13 Q5 -17 9.5 -12 Q12 -5 7 0 Q0 4 -6 0 Q-10 -6 -7 -12 Q-3 -16 0 -13Z'); F(c, A.gesicht, 0); }
    if (A.wangen) { P(c, 'M-11.4 -6 Q-5 -6 1.8 -3 Q7 -7 11.9 -7 Q11 2 1 2.4 Q-10 2 -11.4 -6Z'); F(c, A.b, 0); }
    if (A.maske) { P(c, 'M-11 -11 Q-4 -13 1 -10 Q6 -13 11.8 -11 Q12.4 -5 7 -4.6 Q3 -5 1 -7.4 Q-2 -4.6 -6 -4.6 Q-11.6 -5 -11 -11Z'); F(c, A.d, 0); }
    if (A.flecken) for (const s of [-1, 1]) { E(c, s * 5.2 + 1.2, -8.4, 4.3, 5, s * .5); F(c, A.d, 0); }
    const ax = A.augenX || 5, ay = A.augenY || -9; auge(c, -ax + 1.4 - (A.augenX ? 1.4 : 0), ay, o, 3.1); auge(c, ax + 1.6 - (A.augenX ? 1.6 : 0), ay, o, 3.1);
    if (o.mut === 'sauer') { c.lineWidth = 2; c.beginPath(); c.moveTo(-ax - 2, ay - 5.2); c.lineTo(-ax + 3.6, ay - 3.2); c.moveTo(ax + 4.6, ay - 5.2); c.lineTo(ax - .8, ay - 3.2); c.stroke(); c.lineWidth = 1.5; }
    if (A.schnabel) { const k = A.klein ? .72 : 1, off = o.mut === 'angst' || o.mut === 'jubel' || o.mut === 'aua' ? 2 : 0; c.save(); c.translate(2, -4); c.scale(k, k); if (off) { E(c, 1.6, 2.6, 5, 2.4); F(c, '#c2462f'); } P(c, 'M-5 0 Q1 -4.6 9 -.6 Q3 3.4 -5 0Z'); F(c, A.schnabel); c.restore(); }
    else {
      const nx = A.spitz ? 3 : 1.6; if (A.nase) { E(c, nx, -5.2, 1.9, 1.4); F(c, A.nase, 0); } c.beginPath(); const mx = nx, my = A.breit ? -3.6 : -3.2, mb = A.breit ? 6 : 2.8;
      if (o.mut === 'angst' || o.mut === 'aua') { E(c, mx, my + 1.9, 2.4, 1.9); F(c, '#8e2f45'); } else if (o.mut === 'jubel') { c.moveTo(mx - mb - .6, my); c.quadraticCurveTo(mx, my + 7, mx + mb + .6, my); c.closePath(); F(c, '#c43a55'); } else if (o.mut === 'sauer') { c.moveTo(mx - 2.6, my + 1.4); c.lineTo(mx + 2.6, my + .8); c.stroke(); } else { c.moveTo(mx - mb, my); c.quadraticCurveTo(mx, my + (A.breit ? 4.6 : 3.2), mx + mb, my); c.stroke(); if (A.zahn) { c.beginPath(); c.rect(mx - 1.4, my + 1.4, 2.8, 2.6); c.lineWidth = .8; F(c, '#fff'); c.lineWidth = 1.5; } }
    }
    c.globalAlpha *= .55; for (const s of [-1, 1]) { E(c, s * 8 + 1, -4.4, 2.1, 1.3); F(c, A.backen || '#ff8aa0', 0); } c.globalAlpha /= .55;
    if (o.hut && HUETE[o.hut]) { c.save(); if (A.augenX) c.translate(0, -5); HUETE[o.hut](c, o.team || '#ff4f6d', t); c.restore(); } c.restore();
    // Halstuch in Teamfarbe
    c.beginPath(); c.moveTo(-9.2, .4); c.quadraticCurveTo(0, 5.2, 9.8, .4); c.lineTo(9.4, 4); c.quadraticCurveTo(0, 9.4, -9, 4); c.closePath(); F(c, o.team || '#ff4f6d'); P(c, `M-6.5 2.6 L${-13 - o.wackel} ${4 + o.wackel} L-10 8Z`); F(c, o.team || '#ff4f6d');
    if (o.ding && DINGE[o.ding]) { c.save(); c.translate(3, 5); const w = o.ziel || 0; c.rotate(w); c.translate(9, 0); c.save(); if (Math.cos(w) < 0) c.scale(1, -1); c.scale(.92, .92); HAND[o.ding] ? HAND[o.ding](c, t) : DINGE[o.ding](c, t); c.restore(); E(c, -4, 1.6, 2.9); F(c, A.koerper || A.f); c.restore(); E(c, -7.2, 6.4, 2.6); F(c, A.koerper || A.f); }
    else for (const s of [-1, 1]) { const hoch = o.mut === 'jubel' || o.mut === 'angst'; E(c, s * 9, hoch ? -1 - Math.abs(Math.sin(t * 9 + s)) * 3 : 6 + s * geh * 2, 2.7, 3.4, s * .4); F(c, A.koerper || A.f); }
    if (o.ring) { c.save(); c.lineWidth = 6.4; c.strokeStyle = INK; E(c, 0, 8, 12.5, 4.4); c.stroke(); c.lineWidth = 4; c.strokeStyle = '#ff5b6e'; c.stroke(); c.strokeStyle = '#fff'; c.setLineDash([5, 7]); c.stroke(); c.restore(); }
    c.restore();
  }

  // ---------- Geschosse und Gegenstände (Mitte 0/0, etwa 16 Einheiten groß, Flugrichtung +x) ----------
  const DINGE = {
    moehre(c) { P(c, 'M-7 -4 Q3 -5.5 11 0 Q3 5.5 -7 4Z'); F(c, '#ff8a24'); c.lineWidth = 1; c.beginPath(); c.moveTo(-3, -3.6); c.lineTo(-2.4, -.6); c.moveTo(2, 3); c.lineTo(2.4, .6); c.stroke(); c.lineWidth = 1.5; P(c, 'M-7 -2 L-14 -6 L-11 -1 L-15 0 L-11 1.4 L-14 6 L-7 2Z'); F(c, '#4fb93f'); },
    nuss(c, t) { E(c, 0, 1, 6.4, 7); F(c, '#b9743a'); P(c, 'M-7.4 -1 Q0 -12 7.4 -1 Q0 -4 -7.4 -1Z'); F(c, '#7b4a24'); c.beginPath(); c.moveTo(0, -7); c.quadraticCurveTo(1, -11, 4, -11.5); c.stroke(); E(c, 5, -11.5, 1.5 + Math.random()); F(c, '#ffd23f', 0); E(c, -2.4, 2, 1.4, 2.2, .3); F(c, '#fff8', 0); },
    popcorn(c) { P(c, 'M-7 -3 L-5 9 L5 9 L7 -3Z'); F(c, '#fff'); c.fillStyle = '#ff4f6d'; for (const x of [-4.8, -.9, 3]) c.fillRect(x, -2.4, 2, 10.6); for (const [x, y] of [[-5, -5], [0, -7], [5, -5], [-2, -10], [3, -10]]) { E(c, x, y, 3.3); F(c, '#ffe89a'); } },
    korn(c) { for (const [x, y] of [[-2, 0], [2, -1], [0, -3], [0, 2]]) { E(c, x, y, 2.9); F(c, '#ffeaa0', 0); } E(c, 0, 0, 1.6); F(c, '#e5a72c', 0); },
    kegel(c) { E(c, 0, 0, 9); F(c, '#3f57c8'); E(c, -3, -4, 3, 2, -.6); F(c, '#fff7', 0); for (const [x, y] of [[2, -3], [5, 0], [1, 1]]) { E(c, x, y, 1.3); F(c, INK, 0); } },
    torte(c, t) { P(c, 'M-10 9 L-10 1 Q0 -3 10 1 L10 9 Q0 12 -10 9Z'); F(c, '#f7a9c4'); P(c, 'M-10 1 Q0 -3 10 1 Q9 5 6 3 Q4 7 1 4 Q-2 7 -5 3.4 Q-8 6 -10 1Z'); F(c, '#fff'); c.beginPath(); c.rect(-1.3, -8, 2.6, 8); F(c, '#35b6ff'); P(c, `M0 -14 Q${3 + Math.sin(t * 20)} -10 0 -8 Q-3 -10 0 -14Z`); F(c, '#ffb020'); for (const x of [-6, 6]) { E(c, x, -1.4, 1.9); F(c, '#e6304b'); } },
    ruebe(c, t) { P(c, 'M12 0 Q4 -7.4 -6 -6 Q-10 0 -6 6 Q4 7.4 12 0Z'); F(c, '#d85a9b'); c.lineWidth = 1.2; c.beginPath(); for (let k = 0; k < 3; k++) { const x = -3 + k * 4 + (t * 14 % 4); c.moveTo(x, -5.6 + k * 1.2); c.lineTo(x + 2.4, 5.4 - k * 1.2); } c.stroke(); c.lineWidth = 1.5; P(c, 'M-7 -1 L-14 -5 L-11 0 L-14 5 L-7 1Z'); F(c, '#4fb93f'); },
    bienen(c, t) { P(c, 'M-8 6 Q-9 -8 0 -9 Q9 -8 8 6Z'); F(c, '#f2b632'); c.lineWidth = 1.1; c.beginPath(); for (const y of [-4, 0, 4]) { c.moveTo(-7.6, y); c.quadraticCurveTo(0, y + 2, 7.6, y); } c.stroke(); c.lineWidth = 1.5; E(c, 0, 2.5, 2.6); F(c, INK, 0); },
    biene(c, t) { c.save(); c.globalAlpha *= .75; const f = Math.sin(t * 60) * .5; E(c, -1, -4.6, 2.6, 4.4, .5 + f); F(c, '#dff4ff'); c.restore(); E(c, 0, 0, 5.4, 4); F(c, '#ffcb2e'); c.fillStyle = INK; c.fillRect(-2.4, -3.6, 1.7, 7.2); c.fillRect(1, -3.6, 1.6, 7.2); E(c, 4, -1, .9); F(c, INK, 0); },
    eier(c) { E(c, 0, 0, 5.6, 7.2); F(c, '#fff6e6'); for (const [x, y] of [[-2, -2], [2, 1], [-1, 4]]) { E(c, x, y, 1.1); F(c, '#f0a35c', 0); } },
    chili(c) { P(c, 'M-4 -4 L-4 -10 L4 -10 L4 -4 Q8 -1 7.4 8 L-7.4 8 Q-8 -1 -4 -4Z'); F(c, '#ff5433'); c.beginPath(); c.rect(-3, -13, 6, 3.4); F(c, '#4fb93f'); P(c, 'M-4 0 L4 0 L4 5 L-4 5Z'); F(c, '#ffe08a', 0); P(c, 'M0 -.4 Q3 2.4 0 5 Q-3 2.4 0 -.4Z'); F(c, '#ff7a1a', 0); },
    magnet(c, t) { E(c, 0, 0, 7.6); F(c, '#6a4fd0'); c.strokeStyle = '#c9b8ff'; for (let k = 0; k < 3; k++) { c.beginPath(); c.arc(0, 0, 2 + k * 1.9, t * 7 + k * 2, t * 7 + k * 2 + 3.4); c.stroke(); } c.strokeStyle = INK; },
    wecker(c, t) { for (const s of [-1, 1]) { E(c, s * 4.6, -7, 3.2, 2.4, s * .6); F(c, '#ffd23f'); } E(c, 0, 0, 7.4); F(c, '#ff4f6d'); E(c, 0, 0, 5); F(c, '#fff', 0); c.beginPath(); c.moveTo(0, -3.4); c.lineTo(0, 0); c.lineTo(2.6, 1.2); c.stroke(); },
    komet(c, t) { P(c, 'M0 -9 L2.6 -3 L9 -2.6 L4 1.6 L5.6 8 L0 4.4 L-5.6 8 L-4 1.6 L-9 -2.6 L-2.6 -3Z'); F(c, '#ffd23f'); },
    konfetti(c) { P(c, 'M-6 -2.4 L6 -5.4 L6 5.4 L-6 2.4Z'); F(c, '#35b6ff'); E(c, 6, 0, 2, 5.4); F(c, '#1f6fb8'); P(c, 'M-6 -2.4 L-9 -2.4 L-9 2.4 L-6 2.4Z'); F(c, '#ffd23f'); for (const [x, y, f] of [[11, -5, '#ff4f6d'], [13, 0, '#ffd23f'], [11, 5, '#2ec95c']]) { E(c, x, y, 1.4); F(c, f, 0); } },
    faust(c) { c.lineWidth = 1.3; c.beginPath(); c.moveTo(-11, 0); for (let k = 0; k < 6; k++) c.lineTo(-10 + k * 2, k % 2 ? 3 : -3); c.stroke(); c.lineWidth = 1.5; P(c, 'M1 -6 Q10 -8 11 0 Q10 8 1 6Z'); F(c, '#ff3b4e'); E(c, 3, -5, 3.2, 2.2, -.4); F(c, '#ff3b4e'); c.beginPath(); c.rect(-1, -5, 3, 10); F(c, '#fff'); },
    seil(c) { c.lineWidth = 3.4; c.strokeStyle = INK; E(c, -1, 2, 6.4, 5); c.stroke(); c.lineWidth = 2; c.strokeStyle = '#e2b06a'; c.stroke(); c.strokeStyle = INK; c.lineWidth = 1.5; P(c, 'M3 -3 L10 -10 M10 -10 L4 -10 M10 -10 L10 -4'); c.lineWidth = 2.4; c.stroke(); },
    ballon(c) { for (const [x, y, f] of [[-5, -7, '#ff4f6d'], [5, -7, '#35b6ff'], [0, -11, '#ffd23f']]) { c.lineWidth = 1; c.beginPath(); c.moveTo(x, y + 4); c.lineTo(0, 7); c.stroke(); c.lineWidth = 1.5; E(c, x, y, 4.6, 5.6); F(c, f); } P(c, 'M-4 5 L4 5 L3 11 L-3 11Z'); F(c, '#a8703c'); },
    hut(c, t) { P(c, 'M-6 6 L-7 -8 L7 -8 L6 6Z'); F(c, '#3b3357'); P(c, 'M-6.2 2 L6.2 2 L6 6 L-6 6Z'); F(c, '#a14bff', 0); E(c, 0, 6.6, 11, 2.6); F(c, '#3b3357'); P(c, 'M9 -12 L10 -9 L13 -8 L10 -7 L9 -4 L8 -7 L5 -8 L8 -9Z'); F(c, '#ffd23f', 0); },
    stamm(c) { c.beginPath(); c.roundRect(-13, -4.4, 26, 8.8, 3); F(c, '#a8703c'); E(c, 12, 0, 2.6, 4.4); F(c, '#e7c08c'); c.lineWidth = 1; c.beginPath(); c.moveTo(-9, -1.4); c.lineTo(3, -1.4); c.moveTo(-5, 1.8); c.lineTo(7, 1.8); c.stroke(); c.lineWidth = 1.5; },
    schaufel(c) { c.lineWidth = 4; c.beginPath(); c.moveTo(-11, 0); c.lineTo(2, 0); c.stroke(); c.lineWidth = 2; c.strokeStyle = '#c08a4e'; c.stroke(); c.strokeStyle = INK; c.lineWidth = 1.5; P(c, 'M1 -5 L7 -5.4 Q13 0 7 5.4 L1 5Z'); F(c, '#b9c3d6'); },
    pause(c) { E(c, 0, 0, 9); F(c, '#fff'); c.fillStyle = INK; c.font = '700 11px Fredoka, sans-serif'; c.textAlign = 'center'; c.fillText('Zz', 0, 4); },
    tonne(c) { c.beginPath(); c.roundRect(-9, -12, 18, 24, 4); F(c, '#f2543d'); c.fillStyle = '#fff'; c.fillRect(-8.2, -4, 16.4, 8); E(c, 0, 0, 2.8, 3.4); F(c, '#ff9330', 0); c.beginPath(); c.moveTo(-9, -7.6); c.lineTo(9, -7.6); c.moveTo(-9, 7.6); c.lineTo(9, 7.6); c.stroke(); },
    paket(c) { c.beginPath(); c.roundRect(-10, -10, 20, 20, 2.5); F(c, '#d99a55'); c.fillStyle = '#ff4f6d'; c.fillRect(-2.2, -9.4, 4.4, 18.8); c.fillRect(-9.4, -2.2, 18.8, 4.4); for (const s of [-1, 1]) { E(c, s * 4, -12.4, 3.8, 2.4, s * .4); F(c, '#ff4f6d'); } },
    herz(c) { c.beginPath(); c.roundRect(-10, -10, 20, 20, 2.5); F(c, '#fff'); P(c, 'M0 7 C-10 0 -7 -7 -3 -6.4 C-1 -6 0 -4 0 -3 C0 -4 1 -6 3 -6.4 C7 -7 10 0 0 7Z'); F(c, '#ff4f6d'); }
  };
  const HAND = { // so wird es in der Pfote gehalten
    moehre(c, t) { c.beginPath(); c.roundRect(-9, -4.5, 21, 9, 3); F(c, '#5fbf4a'); E(c, 12, 0, 2, 5.4); F(c, '#3d8a30'); c.beginPath(); c.rect(-4, -4.5, 3, 9); F(c, '#ffd23f'); },
    ruebe(c, t) { HAND.moehre(c, t); }, seil(c) { c.beginPath(); c.roundRect(-5, -3, 13, 6, 2); F(c, '#b9c3d6'); P(c, 'M8 0 L13 0 M13 0 L10 -4 M13 0 L10 4'); c.lineWidth = 2; c.stroke(); }, eier(c) { c.beginPath(); c.roundRect(-3, -7, 7, 13, 2); F(c, '#5a5f78'); E(c, .5, -2.5, 2.2); F(c, '#8df0a0', 0); c.beginPath(); c.moveTo(2.5, -7); c.lineTo(4, -13); c.stroke(); }, komet(c) { HAND.eier(c); }, pause() { }, ballon() { }
  };
  root.TIERE = { ARTEN, HUETE, DINGE, tier, INK, E, F, P };
})(window);

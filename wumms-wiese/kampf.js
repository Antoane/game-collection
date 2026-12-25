// Wumms-Wiese – Spielregeln: Züge, Waffen, Werkzeuge und die Computer-Gegner (ohne Anzeige)
(function (root) {
  'use strict';
  const { W, H, DT, G, Welt, zufall } = root.PHYSIK, TAU = Math.PI * 2;
  const klemm = (v, a, b) => Math.max(a, Math.min(b, v));

  // ziel: zug = am Tier ziehen, ort = auf die Karte tippen, sofort = Knopf. vorrat: -1 unbegrenzt
  const WAFFEN = {
    moehre: { n: 'Möhren-Rakete', t: 'Fliegt mit dem Wind und knallt beim Aufprall.', ziel: 'zug', kraft: 1, vorrat: -1, r: 46, dmg: 45, stoss: 330 },
    nuss: { n: 'Hüpf-Nuss', t: 'Hüpft herum und knallt nach ein paar Sekunden.', ziel: 'zug', kraft: 1, vorrat: -1, r: 48, dmg: 48, stoss: 350, zuender: 1 },
    konfetti: { n: 'Konfetti-Kanone', t: 'Schießt ganz gerade. Du hast zwei Schüsse.', ziel: 'zug', vorrat: -1, r: 15, dmg: 25, stoss: 230 },
    faust: { n: 'Feder-Faust', t: 'Boxt einen Gegner ganz weit weg.', ziel: 'zug', vorrat: -1, dmg: 25, stoss: 640 },
    popcorn: { n: 'Popcorn-Topf', t: 'Platzt in viele Popcorn-Knaller auf.', ziel: 'zug', kraft: 1, vorrat: 2, r: 36, dmg: 26, stoss: 260, zuender: 1 },
    kegel: { n: 'Bowling-Kugel', t: 'Rollt bergab und schubst alles um.', ziel: 'zug', kraft: 1, vorrat: 2, r: 52, dmg: 42, stoss: 380 },
    ruebe: { n: 'Bohr-Rübe', t: 'Bohrt sich durch die Erde.', ziel: 'zug', kraft: 1, vorrat: 2, r: 54, dmg: 50, stoss: 360 },
    chili: { n: 'Chili-Flasche', t: 'Macht ein heißes Feuer.', ziel: 'zug', kraft: 1, vorrat: 2, r: 24, dmg: 14, stoss: 160 },
    magnet: { n: 'Wirbel-Kugel', t: 'Saugt alles an und pustet es dann weg.', ziel: 'zug', kraft: 1, vorrat: 1, r: 46, dmg: 34, stoss: 560 },
    torte: { n: 'Knall-Torte', t: 'Hinstellen und schnell weglaufen!', ziel: 'sofort', vorrat: 2, r: 82, dmg: 75, stoss: 520 },
    wecker: { n: 'Wecker-Mine', t: 'Klingelt, wenn jemand zu nahe kommt.', ziel: 'sofort', vorrat: 2, r: 50, dmg: 45, stoss: 400 },
    bienen: { n: 'Bienen-Korb', t: 'Tipp auf ein Ziel. Die Bienen finden hin.', ziel: 'ort', vorrat: 1, r: 13, dmg: 11, stoss: 130 },
    eier: { n: 'Eier-Regen', t: 'Tipp auf die Karte. Ein Huhn wirft Eier ab.', ziel: 'ort', vorrat: 1, r: 34, dmg: 28, stoss: 260 },
    komet: { n: 'Sternen-Regen', t: 'Große Sterne fallen vom Himmel!', ziel: 'ort', vorrat: 0, r: 52, dmg: 40, stoss: 380 },
    seil: { n: 'Kletter-Seil', t: 'Tipp über dir auf die Erde und schwing dich!', ziel: 'ort', werkzeug: 1, vorrat: 4 },
    ballon: { n: 'Ballon-Rucksack', t: 'Halte Springen gedrückt und flieg los.', ziel: 'sofort', werkzeug: 1, vorrat: 2 },
    hut: { n: 'Zauber-Hut', t: 'Tipp hin, wo du hingezaubert werden willst.', ziel: 'ort', werkzeug: 1, vorrat: 2 },
    stamm: { n: 'Baumstamm', t: 'Bau dir eine Brücke.', ziel: 'ort', werkzeug: 1, vorrat: 3 },
    schaufel: { n: 'Buddel-Schaufel', t: 'Gräbt einen Gang.', ziel: 'zug', werkzeug: 1, vorrat: 3 },
    pause: { n: 'Aussetzen', t: 'Diese Runde nichts machen.', ziel: 'sofort', vorrat: -1 }
  };
  const VMAX = 900, FARBEN = ['#ff4660', '#2f7bff', '#25bd57', '#ffa51f'];
  const NAMEN = 'Flocke Knuffel Pünktchen Wuschel Keks Mogli Krümel Socke Bommel Purzel Hopsi Mümmel Nuri Pepe Lotti Fips Muffin Tapsi Rudi Ella Momo Zottel Nudel Pixel'.split(' ');

  class Kampf {
    // o: {thema:{g,rutsch,wind,gen}, seed, teams:[{art,ki,n,energie,hut}], zeit, minen, tonnen}
    constructor(o) {
      this.o = o; this.w = new Welt({ g: o.thema.g, rutsch: o.thema.rutsch, seed: o.seed }); this.w.erzeuge(o.thema.gen || {}, o.seed); this.ereignisse = []; this.w.melde = (a, d) => this.melde(a, d); this.rnd = zufall(o.seed * 7 + 13); this.zug = 0; this.zustand = 'vor'; this.warte = 0; this.uhr = 0; this.t = 0; this.eingabe = { x: 0, hoch: false, runter: false }; this.zuender = 3; this.stammW = 0;
    }
    aufstellen() { // erst nachdem das Bild feste Dekoration in die Karte gesetzt hat
      const o = this.o, w = this.w, nam = NAMEN.slice().sort(() => this.rnd() - .5); this.teams = o.teams.map((T, i) => ({ i, art: T.art, ki: T.ki, name: T.name, farbe: FARBEN[i], hut: T.hut, tiere: [], naechstes: 0, vorrat: Object.fromEntries(Object.entries(WAFFEN).map(([k, v]) => [k, T.vorrat && T.vorrat[k] != null ? T.vorrat[k] : v.vorrat])), waffe: 'moehre', maxE: (T.energie || 100) * T.n }));
      const L = []; o.teams.forEach((T, i) => { for (let j = 0; j < T.n; j++) L.push([i, j]); }); const reihe = L.sort((a, b) => a[1] - b[1]), n = reihe.length, felder = [...Array(n).keys()].sort(() => this.rnd() - .5);
      reihe.forEach(([i, j], q) => { const T = this.teams[i], f = felder[q], b = (W - 260) / n; let p = w.platz(12, 130 + f * b, 130 + (f + 1) * b, 60) || w.platz(12, 130, W - 130, 40) || w.platz(12, 130, W - 130, 20); if (!p) p = [W / 2, 200]; const h = o.teams[i].huete;
        const k = { tier: true, team: T, art: T.art, x: p[0], y: p[1], vx: 0, vy: 0, r: 12, masse: 1, e: .3, mu: .55, roll: 260, lw: .05, wf: 0, dir: p[0] < W / 2 ? 1 : -1, energie: o.teams[i].energie || 100, max: o.teams[i].energie || 100, name: nam.pop() || 'Keks', frei: true, hut: h ? h[j % h.length] : T.hut || 'ohne', lauf: 0 };
        k.beiStoss = (k, v) => { if (!k.seil) this.aufprall(k, v); }; T.tiere.push(k); w.koerper.push(k); });
      for (let i = 0; i < (o.minen || 0); i++) { const p = w.platz(8, 100, W - 100, 85); if (p) this.wecker(p[0], p[1], true); }
      for (let i = 0; i < (o.tonnen || 0); i++) { const p = w.platz(12, 100, W - 100, 70); if (p) this.tonne(p[0], p[1]); }
      this.dran = this.teams.length - 1; this.windNeu();
    }
    melde(a, d) { this.ereignisse.push([a, d || {}]); }
    alle() { return this.teams.flatMap(T => T.tiere).filter(k => !k.raus); }
    lebt(T) { return T.tiere.some(k => !k.raus); }
    windNeu() { this.w.wind = Math.round((this.rnd() * 2 - 1) * 10) / 10 * 170 * (this.o.thema.wind == null ? 1 : this.o.thema.wind); }
    aufprall(k, v) { const g = 430; if (v > 170) { this.melde('plumps', { k, v }); k.quetsch = Math.min(1, v / 600); } if (v > g && !k.schirm && !k.sanft) this.w.schaden(k, Math.min(40, (v - g) * .085)); }

    // ---------- Zugablauf ----------
    naechsterZug() {
      const leb = this.teams.filter(T => this.lebt(T)); if (leb.length < 2) { this.zustand = 'ende'; this.sieger = leb[0] || null; this.melde('ende', { sieger: this.sieger }); return; }
      do { this.dran = (this.dran + 1) % this.teams.length; } while (!this.lebt(this.teams[this.dran])); if (this.dran === 0 || this.zug === 0) this.runde = (this.runde || 0) + 1;
      const T = this.teams[this.dran]; let i = T.naechstes; while (T.tiere[i % T.tiere.length].raus) i++; this.k = T.tiere[i % T.tiere.length]; T.naechstes = (i + 1) % T.tiere.length; this.zug++; this.windNeu(); this.gefeuert = false; this.schuesse = 0; this.uhr = this.o.zeit || 60; this.zustand = 'bereit'; this.warte = 0; this.fluchtUhr = 0; this.eingabe.x = 0; this.eingabe.hoch = this.eingabe.runter = false; if (!T.vorrat[T.waffe] || WAFFEN[T.waffe].werkzeug || T.waffe === 'pause') T.waffe = 'moehre'; this.plan = null; this.melde('zug', { team: T, k: this.k });
    }
    los() { if (this.zustand === 'bereit') { this.zustand = 'zug'; this.plan = null; this.denken = this.team.ki != null ? this.kiPlan(this.team.ki) : null; } }
    get team() { return this.teams[this.dran]; }
    darf() { return this.zustand === 'zug' && !this.gefeuert && this.k && !this.k.raus; }
    beenden(flucht) { this.gefeuert = true; this.fluchtUhr = flucht == null ? 3.5 : flucht; }
    verbrauch(id) { const v = this.team.vorrat; if (v[id] > 0) v[id]--; }

    schritt(dt) {
      this.t += dt; const w = this.w, K = this.k;
      if (this.zustand === 'zug') {
        if (this.denken) this.kiSchritt(dt); if (!this.gefeuert) { if (this.o.zeit) this.uhr -= dt; if (this.uhr <= 0) this.beenden(0); if (K.raus || K.offen) this.beenden(0); } else if (!this.geschosse().length || this.fluchtLaeuft) { this.fluchtLaeuft = true; if (!this.halt) this.fluchtUhr -= dt; if (K.raus || K.offen) this.fluchtUhr = 0; }
        if (this.gefeuert && this.fluchtUhr <= 0 && !this.halt) { this.fluchtLaeuft = false; this.zustand = 'ruhe'; this.warte = 0; K.seil = K.ballon = K.graben = null; this.eingabe.x = 0; this.eingabe.hoch = this.eingabe.runter = false; }
      } else if (this.halt) { /* die Kamera zeigt noch, was gerade passiert */ } else if (this.zustand === 'ruhe') { this.warte += dt; if (!this.ruhig()) this.still = 0; else this.still = (this.still || 0) + dt; if (this.still > .45 || this.warte > 14) { this.still = 0; this.abrechnen(); } }
      else if (this.zustand === 'abrechnung') { this.warte -= dt; if (this.warte <= 0) { const f = this.danach; this.danach = null; f ? f() : this.abrechnen(); } }
      if (K && !K.raus && this.zustand === 'zug') this.steuern(K, dt);
      for (const k of w.koerper) this.koerperSchritt(k, dt); for (const f of this.spaeter ? this.spaeter.splice(0) : []) if ((f.t -= dt) <= 0) f.f(); else (this.spaeter = this.spaeter || []).push(f);
      w.brockenSchritt(dt); if (w.geaendert > 0 && (w.geaendert -= dt) <= 0) { w.geaendert = 0; w.einsturz(); }
      if (w.koerper.some(k => k.weg)) w.koerper = w.koerper.filter(k => !k.weg);
    }
    nach(t, f) { (this.spaeter = this.spaeter || []).push({ t, f }); }
    geschosse() { return this.w.koerper.filter(k => k.geschoss && !k.weg); }
    ruhig() { return !this.geschosse().length && !this.w.brocken.length && !(this.w.geaendert > 0) && !(this.spaeter && this.spaeter.length) && !this.w.koerper.some(k => !k.weg && (k.tier && !k.raus ? k.frei : k.klingelt || (!k.tier && !(k.schlaf > .1)))); }
    abrechnen() {
      const L = this.alle().filter(k => k.offen); if (L.length) { const q = L[0], N = L.filter(k => Math.hypot(k.x - q.x, k.y - q.y) < 420); this.melde('zeigen', { L: N }); this.zustand = 'abrechnung'; this.warte = .2; this.danach = () => { for (const k of N) { const s = Math.min(k.offen, k.energie); k.energie -= s; k.offen = 0; if (!k.raus) this.melde('punkte', { k, s }); } this.warte = 1.35; }; return; }
      this.abschied();
    }
    abschied() { // wer keine Kraft mehr hat, macht „Puff“ und schwebt am Ballon nach Hause
      const k = this.alle().find(k => k.energie <= 0); if (k && !k.tschuess) { k.tschuess = true; this.melde('zeigen', { L: [k] }); this.zustand = 'abrechnung'; this.warte = .25; this.danach = () => this.abschied(); return; } if (k) { k.raus = 'heim'; k.weg = true; this.w.knall(k.x, k.y, 24, 14, 210, { art: 'heim', ohne: k }); this.melde('heim', { k }); this.zustand = 'ruhe'; this.warte = 0; this.still = -.7; return; }
      if (!this.nachspiel) { this.nachspiel = true; if (this.teams.filter(T => this.lebt(T)).length > 1) { const r = this.runde || 1; if (r > (this.o.flut || 12) && this.dran === 0) { this.w.wasser -= 34; this.melde('flut'); this.zustand = 'ruhe'; this.warte = 0; this.still = -1.4; return; } if (this.zug > 1 && this.o.pakete !== 0 && this.rnd() < (this.o.pakete || .42)) { this.paket(); this.zustand = 'ruhe'; this.warte = 0; this.still = -.5; return; } } }
      this.nachspiel = false; this.naechsterZug();
    }

    // ---------- Laufen, Springen, Seil, Ballons ----------
    steuern(k, dt) {
      const e = this.eingabe; if (k.seil) return this.seilSchritt(k, dt); if (k.ballon) { k.frei = true; k.schlaf = 0; const b = k.ballon; if (e.hoch && b.sprit > 0) { k.vy -= 1050 * dt; b.sprit -= dt; b.an = true; b.flog = 1; } else b.an = false; if (e.x) { k.vx += e.x * 420 * dt; k.dir = e.x; b.sprit -= dt * .25; } k.vx *= Math.exp(-dt * 1.1); k.vy *= Math.exp(-dt * .9); if (b.sprit <= 0) { k.ballon = null; this.melde('ballonweg', { k }); } else if (k.boden && !e.hoch && b.flog && b.zeit > 1) k.ballon = null; if (k.ballon) b.zeit = (b.zeit || 0) + dt; return; }
      if (k.graben) { const g = k.graben; g.t -= dt; g.n -= dt; if (g.n <= 0) { g.n = .06; this.w.loch(k.x + g.x * 9, k.y + g.y * 9 - 1, 17); this.melde('buddeln', { x: k.x + g.x * 20, y: k.y + g.y * 20 }); } const nx = k.x + g.x * 95 * dt, ny = k.y + g.y * 95 * dt; if (!this.w.ueberlappt(nx, ny, 11)) { k.x = nx; k.y = ny; } k.frei = false; if (g.t <= 0) { k.graben = null; k.frei = true; k.vx = k.vy = 0; } return; }
      if (k.frei) return; if (e.x) { k.dir = e.x < 0 ? -1 : 1; k.weg0 = (k.weg0 || 0) + Math.abs(e.x) * 78 * dt; k.lauf += dt * 13; k.geht = .12; while (k.weg0 >= 1) { k.weg0--; if (!this.gehe(k, k.dir)) { if (!k.frei) k.fest0 = (k.fest0 || 0) + dt; break; } else k.fest0 = 0; } if (this.team.ki == null && k.fest0 > .1) { k.fest0 = -.5; this.springen(false); } } else k.weg0 = k.fest0 = 0;
    }
    gehe(k, d) { // ein Schritt von einer Einheit, Kreis gegen Karte
      const w = this.w, x = k.x + d; if (x < 14 || x > W - 14) return false; let y = k.y, u = 0; while (u <= 3 && w.ueberlappt(x, y - u, k.r)) u++; if (u > 3) return false; y -= u; let n = 0; while (n < 7 && !w.ueberlappt(x, y + 1, k.r)) { y++; n++; } k.x = x; k.y = y; if (n >= 7) { k.y = y - 5; k.frei = true; k.vx = d * 62; k.vy = 20; k.om = 0; return false; } return true;
    }
    springen(salto) {
      const k = this.k; if (this.zustand !== 'zug' || !k || k.raus) return; if (k.seil) { this.seilLos(k); return; } if (k.ballon || k.graben) return;
      if (k.frei) { if (!k.boden && !k.schirm && !k.wucht) { k.schirm = k.fallschirm = true; k.wf = .55; this.melde('schirm', { k }); } else if (k.schirm) { this.schirmZu(k); } return; }
      k.frei = true; k.schlaf = 0; k.y -= 1; if (salto) { k.vx = -k.dir * 62; k.vy = -350; k.salto = 1; } else { k.vx = k.dir * 125; k.vy = -262; } k.om = 0; this.melde('sprung', { k });
    }
    schirmZu(k) { k.schirm = k.fallschirm = false; k.wf = 0; }
    seilSchuss(k, x, y) { const w = this.w, dx = x - k.x, dy = y - k.y, l = Math.hypot(dx, dy) || 1, h = w.strahl(k.x + dx / l * 14, k.y + dy / l * 14, dx / l, dy / l, 470); if (!h) { this.melde('daneben', { k, x: k.x + dx / l * 470, y: k.y + dy / l * 470 }); return false; } this.schirmZu(k); k.frei = true; k.wucht = false; k.schlaf = 0; k.seil = { p: [{ x: h.x, y: h.y, s: 0 }], l: Math.hypot(h.x - k.x, h.y - k.y), n: k.seil ? k.seil.n : 0 }; this.melde('seil', { k, x: h.x, y: h.y }); return true; }
    seilLos(k) { k.seil = null; k.frei = true; k.wucht = false; this.melde('seillos', { k }); }
    seilSchritt(k, dt) { // Pendel: Schwerkraft, Schwungholen, Fadenzwang; das Seil legt sich um Ecken
      const s = k.seil, e = this.eingabe, w = this.w; k.frei = true; k.schlaf = 0; if (e.x) { k.dir = e.x; k.vx += e.x * 330 * dt; } if (e.hoch) s.l = Math.max(18, s.l - 150 * dt); if (e.runter) s.l = Math.min(480, s.l + 150 * dt); let a = s.p[s.p.length - 1];
      if (!w.fest(a.x, a.y) && !w.fest(a.x + 2, a.y) && !w.fest(a.x - 2, a.y) && !w.fest(a.x, a.y - 2) && !w.fest(a.x, a.y + 2) && s.p.length === 1) { this.seilLos(k); return; }
      const dx0 = k.x - a.x, dy0 = k.y - a.y, d0 = Math.hypot(dx0, dy0); if (d0 > 16) { const h = w.strahl(a.x + dx0 / d0 * 5, a.y + dy0 / d0 * 5, dx0 / d0, dy0 / d0, d0 - 16); if (h && h.d > 3 && s.p.length < 12) { const sg = Math.sign((h.x - a.x) * k.vy - (h.y - a.y) * k.vx) || 1; s.l = Math.max(14, s.l - Math.hypot(h.x - a.x, h.y - a.y)); a = { x: h.x - dx0 / d0 * 2, y: h.y - dy0 / d0 * 2, s: sg }; s.p.push(a); } }
      if (s.p.length > 1) { const b = s.p[s.p.length - 2], kr = (a.x - b.x) * (k.y - a.y) - (a.y - b.y) * (k.x - a.x); if (kr * a.s < 0) { s.l += Math.hypot(a.x - b.x, a.y - b.y); s.p.pop(); a = b; } }
      const dx = k.x - a.x, dy = k.y - a.y, d = Math.hypot(dx, dy) || 1; if (d > s.l) { const nx = dx / d, ny = dy / d, zx = a.x + nx * s.l, zy = a.y + ny * s.l; if (!w.ueberlappt(zx, zy, k.r)) { k.x = zx; k.y = zy; } const v = k.vx * nx + k.vy * ny; if (v > 0) { k.vx -= v * nx; k.vy -= v * ny; } }
    }

    // ---------- Körper bewegen ----------
    koerperSchritt(k, dt) {
      if (k.weg) return; const w = this.w; if (k.tick) { k.tick(k, dt); if (k.weg) return; }
      if (k.tier) {
        if (k.geht > 0) k.geht -= dt; if (k.quetsch > 0) k.quetsch = Math.max(0, k.quetsch - dt * 4);
        if (k.frei) {
          w.schritt(k, dt); if (k.salto && k.frei) k.salto = Math.max(.01, k.salto - dt * 1.25); const v = Math.hypot(k.vx, k.vy);
          if (k.boden && !k.seil && !k.ballon && (v < 46 || (!k.wucht && v < 320))) { k.frei = false; k.wucht = false; k.sanft = false; k.vx = k.vy = 0; k.om = 0; k.w = 0; k.salto = 0; if (k.schirm) this.schirmZu(k); let n = 0; while (n++ < 4 && !w.ueberlappt(k.x, k.y + 1, k.r)) k.y++; }
          for (const o of w.koerper) if (o !== k && !o.weg && !o.geschoss && (o.tier ? k.wucht : k.wucht && !o.paket)) { const s = w.stoss(k, o); if (s > 0 && o.tier) { o.frei = true; o.wucht = true; if (s > 200) { w.schaden(o, s * .025); w.schaden(k, s * .015); } this.melde('plumps', { k: o, v: s }); } }
        } else if (!k.graben && !w.ueberlappt(k.x, k.y + 1.5, k.r)) { let n = 0; while (n < 5 && !w.ueberlappt(k.x, k.y + 1, k.r)) { k.y++; n++; } if (n >= 5) { k.frei = true; k.schlaf = 0; k.vx = 0; k.vy = 30; } }
        if (k.y > w.wasser + 6) { k.raus = 'wasser'; k.weg = true; this.melde('nass', { k }); return; } if (k.x < -60 || k.x > W + 60) { k.vx *= .9; }
      } else {
        w.schritt(k, dt); if (k.weg) return; if (k.y > w.wasser + 4 && !k.schwimmt) { this.melde('platsch', { x: k.x, r: k.r }); if (!k.geschoss || !k.taucht) { k.weg = true; return; } }
        if (k.x < -500 || k.x > W + 500 || k.y > H + 50) k.weg = true;
      }
    }

    // ---------- Schießen ----------
    trifft(k, extra) { for (const t of this.w.koerper) if (t !== k && !t.weg && (t.tier || t.tonne || t.mine || t.paket) && !(t === k.von && k.alter < .35) && Math.hypot(t.x - k.x, t.y - k.y) < t.r + k.r + (extra || 1)) return t; return null; }
    geschoss(typ, x, y, vx, vy, o) {
      const D = WAFFEN[typ] || {}, k = Object.assign({ geschoss: true, typ, ding: typ, von: this.k, x, y, vx, vy, r: 5, alter: 0, wf: 1, lw: .02, om: 0, w: Math.atan2(vy, vx), D }, o); const t0 = k.tick; k.tick = (k, dt) => { k.alter += dt; if (t0) t0(k, dt); }; this.w.koerper.push(k); this.melde('schuss', { k }); return k;
    }
    knallen(k, D) { D = D || k.D; if (k.weg) return; k.weg = true; this.w.knall(k.x, k.y, D.r, D.dmg, D.stoss, { art: k.typ }); }
    aufschlag(k) { k.beiKontakt = k => { this.knallen(k); return true; }; k.beiFlug = k => { if (this.trifft(k)) { this.knallen(k); return true; } }; return k; }
    zuendschnur(k, t) { const alt = k.tick; k.zeit = t; k.tick = (k, dt) => { alt(k, dt); const v = Math.ceil(k.zeit); k.zeit -= dt; if (Math.ceil(k.zeit) !== v && k.zeit > 0) this.melde('tick', { k }); if (k.zeit <= 0) { k.endlich ? k.endlich(k) : this.knallen(k); } }; k.beiStoss = (k, v) => this.melde('hupf', { k, v }); return k; }
    hebe(k) { for (const t of this.w.koerper) if (t !== k && t !== k.von && !t.weg && (t.tier || t.tonne)) { const s = this.w.stoss(k, t); if (s > 0) { if (t.tier && s > 60) { t.frei = true; t.wucht = true; if (k.rums) this.w.schaden(t, Math.min(22, s * .045)); this.melde('plumps', { k: t, v: s }); } } } }

    feuern(w, kraft, ohneFlucht) { // zug-Waffen: Winkel in Bogenmaß, Kraft 0..1
      if (!this.darf()) return false; const K = this.k, T = this.team, id = T.waffe, D = WAFFEN[id]; if (!D || D.ziel !== 'zug' || !T.vorrat[id] || K.seil || K.ballon || K.graben) return false; const c = Math.cos(w), s = Math.sin(w); K.dir = c < 0 ? -1 : 1; K.zielW = w; if (this.schuesse === 0) this.verbrauch(id);
      if (id === 'schaufel') { K.graben = { x: c, y: s, t: 1.5, n: 0 }; return true; }
      if (id === 'konfetti') { this.schuesse++; const h = this.w.strahl(K.x + c * 15, K.y - 1 + s * 15, c, s, 1500, (x, y) => this.w.koerper.find(t => t !== K && !t.weg && (t.tier || t.tonne || t.mine || t.paket) && Math.hypot(t.x - x, t.y - y) < t.r)); this.melde('konfetti', { x: K.x + c * 20, y: K.y + s * 20, w, h }); if (h) { this.w.knall(h.x + c * 3, h.y + s * 3, D.r, h.t ? 0 : D.dmg * .5, 60, { art: 'konfetti', ohne: h.t }); const t = h.t; if (t) { this.w.schaden(t, D.dmg); t.vx += c * D.stoss; t.vy += s * D.stoss - 110; t.frei = true; t.wucht = true; t.schlaf = 0; if (t.beiKnall) t.beiKnall(t, 1); } } if (this.schuesse >= 2) this.beenden(); return true; }
      if (id === 'faust') { let n = 0; for (const t of this.w.koerper) if (t !== K && !t.weg && !t.geschoss) { const dx = t.x - K.x, dy = t.y - K.y, d = Math.hypot(dx, dy); if (d < 46 + t.r && (dx * c + dy * s) > d * .45) { n++; t.vx = c * D.stoss; t.vy = s * D.stoss - 200; t.y -= 2; t.frei = true; t.wucht = true; t.schlaf = 0; t.om = c * 9; if (t.tier) this.w.schaden(t, D.dmg); if (t.mine) t.beiKnall(t, 1); } } this.melde('faust', { k: K, w, n }); this.beenden(); return true; }
      const v = VMAX * klemm(kraft, .08, 1), x = K.x + c * 17, y = K.y - 2 + s * 17, frei = !this.w.fest(x, y), X = frei ? x : K.x, Y = frei ? y : K.y - 2; let k;
      if (id === 'moehre') k = this.aufschlag(this.geschoss(id, X, Y, c * v, s * v, { zeigt: true, r: 3 }));
      else if (id === 'nuss') k = this.zuendschnur(this.geschoss(id, X, Y, c * v, s * v, { r: 6, e: .48, mu: .45, roll: 45, wf: 0, om: c * 8, hebt: 1 }), this.zuender);
      else if (id === 'popcorn') { k = this.zuendschnur(this.geschoss(id, X, Y, c * v, s * v, { r: 7, e: .3, mu: .6, roll: 90, wf: 0, om: c * 6 }), this.zuender); k.endlich = k => { this.knallen(k); for (let i = 0; i < 7; i++) this.aufschlag(this.geschoss('korn', k.x, k.y - 6, (i - 3) * 62 + (this.rnd() - .5) * 40, -330 - this.rnd() * 130, { r: 3.5, wf: .5, von: null, om: 9, D: { r: 30, dmg: 22, stoss: 220 } })); }; }
      else if (id === 'kegel') { k = this.zuendschnur(this.geschoss(id, X, Y, c * v * .8, s * v * .8, { r: 9, e: .22, mu: .9, roll: 7, wf: 0, masse: 5, rums: 1, om: 0, ruhV: 9 }), 5.5); const t0 = k.tick; k.tick = (k, dt) => { t0(k, dt); if (k.weg) return; this.hebe(k); if (k.schlaf > .3) this.knallen(k); }; }
      else if (id === 'ruebe') { k = this.geschoss(id, X, Y, c * v, s * v, { zeigt: true, wf: .5, r: 3 }); k.beiFlug = k => { if (!k.bohrt && this.trifft(k)) { this.knallen(k); return true; } }; k.beiKontakt = k => { if (k.bohrt) return true; const v = Math.hypot(k.vx, k.vy) || 1; k.bohrt = { x: k.vx / v, y: k.vy / v, t: 1.15 }; this.melde('bohrt', { k }); k.gf = k.wf = 0; k.vx = k.vy = 0; return true; }; const t0 = k.tick; k.tick = (k, dt) => { t0(k, dt); const b = k.bohrt; if (!b) return; for (let i = 0; i < 2; i++) { k.x += b.x * 260 * dt / 2; k.y += b.y * 260 * dt / 2; } k.w = Math.atan2(b.y, b.x); b.t -= dt; b.n = (b.n || 0) + dt; if (b.n > .04) { b.n = 0; this.w.loch(k.x, k.y, 10); this.melde('buddeln', { x: k.x, y: k.y }); } if (b.t <= 0 || this.trifft(k, 4) || (b.t < 1 && !this.w.fest(k.x + b.x * 14, k.y + b.y * 14) && !this.w.fest(k.x + b.x * 20, k.y + b.y * 20))) this.knallen(k); }; }
      else if (id === 'chili') { k = this.geschoss(id, X, Y, c * v, s * v, { r: 6, wf: .5, om: c * 12 }); const z = k => { const x = k.x, y = k.y; this.knallen(k); this.feuer(x, y, 24); return true; }; k.beiKontakt = z; k.beiFlug = k => this.trifft(k) ? z(k) : false; }
      else if (id === 'magnet') { k = this.zuendschnur(this.geschoss(id, X, Y, c * v, s * v, { r: 7, e: .3, mu: .7, roll: 120, wf: 0 }), 4.4); const t0 = k.tick; k.tick = (k, dt) => { t0(k, dt); if (k.weg || k.zeit > 2.4) return; k.saugt = true; k.vx *= .9; for (const o of this.w.koerper) if (o !== k && !o.weg && !o.geschoss) { const dx = k.x - o.x, dy = k.y - o.y, d = Math.hypot(dx, dy); if (d < 270 && d > 18) { const a = 1500 * (1 - d / 270) + 260; o.vx += dx / d * a * dt; o.vy += (dy / d * a - (o.frei || !o.tier ? 200 : 700)) * dt; o.frei = true; o.wucht = true; o.schlaf = 0; const v = Math.hypot(o.vx, o.vy); if (v > 340) { o.vx *= 340 / v; o.vy *= 340 / v; } } } }; }
      if (!ohneFlucht) this.beenden(id === 'nuss' || id === 'popcorn' ? 3 : 2.5); if (id === 'nuss' || id === 'popcorn' || id === 'magnet' || id === 'kegel') this.fluchtLaeuft = true; return k;
    }
    feuer(x, y, n) { for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (this.rnd() - .5) * 2.7, v = 70 + this.rnd() * 210, k = this.geschoss('flamme', x, y - 4, Math.cos(a) * v, Math.sin(a) * v, { r: 2.5, e: .05, mu: .8, roll: 260, wf: .5, lw: .9, ding: null, von: null, still: true, immer: true, leben: 2.6 + this.rnd() * 2.2, brennt: this.rnd() }); const t0 = k.tick; k.tick = (k, dt) => { t0(k, dt); if (k.alter > k.leben) { k.weg = true; return; } k.brennt -= dt; if (k.brennt <= 0) { k.brennt = .3; if (k.boden && this.rnd() < .5) this.w.loch(k.x, k.y + 2, 4.5); for (const o of this.w.koerper) if (!o.weg && !o.geschoss && Math.hypot(o.x - k.x, o.y - k.y) < o.r + 6) { if (o.tier) { this.w.schaden(o, 1); o.frei = true; o.wucht = true; o.vy -= 38; o.vx += (o.x < k.x ? -1 : 1) * 16; o.schlaf = 0; } else if (o.tonne) o.beiKnall(o, 1); } } }; } }

    sofort() { // Knopf-Waffen
      if (!this.darf()) return false; const K = this.k, T = this.team, id = T.waffe, D = WAFFEN[id]; if (!D || D.ziel !== 'sofort' || !T.vorrat[id] || K.graben) return false;
      if (id === 'pause') { this.melde('pause', { k: K }); this.beenden(.4); return true; } if (id === 'ballon') { if (K.ballon) { K.ballon = null; return true; } if (K.seil) this.seilLos(K); this.verbrauch(id); K.ballon = { sprit: 5.5, max: 5.5 }; this.melde('ballon', { k: K }); return true; }
      if (K.frei) return false; this.verbrauch(id); if (id === 'torte') { this.zuendschnur(this.geschoss(id, K.x + K.dir * 16, K.y - 2, K.dir * 45, -40, { r: 8, e: 0, mu: 1, roll: 900, rollt: false, wf: 0 }), 5); this.beenden(5); this.fluchtLaeuft = true; } else { this.wecker(K.x + K.dir * 14, K.y - 2, false, K.dir * 30); this.beenden(5); this.fluchtLaeuft = true; } return true;
    }
    ortWaehlen(x, y) { // Karten-Waffen
      if (!this.darf()) return false; const K = this.k, T = this.team, id = T.waffe, D = WAFFEN[id]; if (!D || D.ziel !== 'ort' || !T.vorrat[id] || K.graben) return false; const w = this.w;
      if (id === 'seil') { const luft = K.seil || (K.frei && K.seilflug); if (!luft && K.frei) return false; if (y > K.y - 4 && !K.seil && !K.frei) { this.melde('nein', { k: K, warum: 'hoch' }); return false; } if (!this.seilSchuss(K, x, y)) return false; if (!luft) this.verbrauch(id); K.seilflug = true; return true; }
      if (id === 'hut') { if (w.ueberlappt(x, y, 12) || y > w.wasser - 10) { this.melde('nein', { k: K, warum: 'platz' }); return false; } this.verbrauch(id); this.melde('zauber', { x: K.x, y: K.y }); K.x = x; K.y = y; K.vx = K.vy = 0; K.frei = true; K.schlaf = 0; K.wucht = false; K.sanft = true; K.seil = K.ballon = null; this.melde('zauber', { x, y }); return true; }
      if (id === 'stamm') { if (Math.hypot(x - K.x, y - K.y) > 300) { this.melde('nein', { k: K, warum: 'weit' }); return false; } for (const k of w.koerper) { const c = Math.cos(this.stammW), s = Math.sin(this.stammW), dx = k.x - x, dy = k.y - y; if (Math.abs(dx * c + dy * s) < 55 + k.r && Math.abs(-dx * s + dy * c) < 8 + k.r) { this.melde('nein', { k: K, warum: 'platz' }); return false; } } this.verbrauch(id); w.balken(x, y, 110, 15, this.stammW); this.melde('stamm', { x, y, w: this.stammW }); return true; }
      this.verbrauch(id);
      if (id === 'eier') { const d = K.x < x ? 1 : -1; this.melde('huhn', { x, d }); for (let i = 0; i < 6; i++) this.nach(.9 + i * .17, () => this.aufschlag(this.geschoss('eier', x - d * 115 + d * i * 34, -30, d * 95, 130, { wf: .25, om: 3, von: null, y: Math.min(60, -30) }))); this.beenden(3); return true; }
      if (id === 'komet') { this.melde('komet', { x }); for (let i = 0; i < 8; i++) this.nach(.5 + i * .28, () => { const q = x - 170 + this.rnd() * 340; this.aufschlag(this.geschoss('komet', q - 260, -90, 330, 640, { r: 8, wf: 0, om: 7, von: null, gf: .4 })); }); this.beenden(3); return true; }
      if (id === 'bienen') { let z = null, b = 90; for (const t of this.alle()) if (t.team !== T) { const d = Math.hypot(t.x - x, t.y - y); if (d < b) { b = d; z = t; } } for (let i = 0; i < 6; i++) this.nach(i * .13, () => { const k = this.geschoss('biene', K.x, K.y - 16, (this.rnd() - .5) * 160, -230 - this.rnd() * 90, { ding: 'biene', r: 4, gf: 0, wf: .15, lw: 0, e: .8, mu: 0, rollt: false, immer: true, nr: i, schwirrt: true }); const t0 = k.tick; k.tick = (k, dt) => { t0(k, dt); const zx = z && !z.weg ? z.x : x, zy = z && !z.weg ? z.y : y; if (k.alter > 7) { k.weg = true; this.melde('puff', { x: k.x, y: k.y }); return; } const hin = this.weg(k, zx, zy, dt), a = Math.sin(k.alter * 9 + i * 2) * .5, vx = hin[0] * 250, vy = hin[1] * 250, f = 1 - Math.exp(-dt * (k.alter < .4 ? 1 : 5.5)); k.vx += (vx * Math.cos(a) - vy * Math.sin(a) - k.vx) * f; k.vy += (vx * Math.sin(a) + vy * Math.cos(a) - k.vy) * f; const t = k.alter > .5 && this.trifft(k); if (t && !(t === K) || (k.alter > .5 && Math.hypot(k.x - zx, k.y - zy) < 9)) this.knallen(k, WAFFEN.bienen); }; }); this.beenden(3); return true; }
      return false;
    }
    weg(k, zx, zy) { // Bienen umfliegen Hügel: Wegfeld vom Ziel aus auf 20er-Raster
      const C = 20, gw = Math.ceil(W / C), gh = Math.ceil(H / C) + 8, key = (zx / C | 0) + ',' + (zy / C | 0); let f = this._feld; if (!f || f.key !== key || this.t - f.t > .6) { const D = new Uint16Array(gw * gh).fill(65535), q = [], o = 8; const i0 = klemm(zx / C | 0, 0, gw - 1), j0 = klemm((zy / C | 0) + o, 0, gh - 1); D[j0 * gw + i0] = 0; q.push(j0 * gw + i0); for (let h = 0; h < q.length; h++) { const c = q[h], i = c % gw, j = c / gw | 0; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= gw || y >= gh || D[y * gw + x] !== 65535) continue; const X = x * C + 10, Y = (y - o) * C + 10; if (Y > this.w.wasser || this.w.fest(X, Y)) continue; D[y * gw + x] = D[c] + 1; q.push(y * gw + x); } } f = this._feld = { key, D, t: this.t }; }
      const i = klemm(k.x / C | 0, 0, gw - 1), j = klemm((k.y / C | 0) + 8, 0, gh - 1); let b = f.D[j * gw + i], bx = zx - k.x, by = zy - k.y; if (b > 2 && !this.w.sicht(k.x, k.y, zx, zy)) { let mi = b === 65535 ? 65535 : b; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const x = i + a, y = j + c; if (x < 0 || y < 0 || x >= gw || y >= gh) continue; const d = f.D[y * gw + x]; if (d < mi) { mi = d; bx = x * C + 10 - k.x; by = (y - 8) * C + 10 - k.y; } } } const l = Math.hypot(bx, by) || 1; return [bx / l, by / l];
    }
    wecker(x, y, still, vx) { const D = WAFFEN.wecker, k = { mine: true, ding: 'wecker', x, y, vx: vx || 0, vy: 0, r: 7, e: .25, mu: .8, roll: 200, wf: 0, scharf: still ? 0 : 5.5, klingelt: 0, alter: 0 }; k.tick = (k, dt) => { k.alter += dt; if (k.scharf > 0) { k.scharf -= dt; return; } if (k.klingelt) { k.klingelt -= dt; if (k.klingelt <= 0) { k.klingelt = 0; k.weg = true; this.w.knall(k.x, k.y, D.r, D.dmg, D.stoss, { art: 'wecker' }); } } else if (this.zug && this.zustand !== 'bereit') for (const t of this.w.koerper) if (t.tier && !t.weg && Math.hypot(t.x - k.x, t.y - k.y) < 40) { k.klingelt = 2.2; this.melde('klingelt', { k }); break; } }; k.beiKnall = k => { if (!k.klingelt) { k.klingelt = .35; } }; this.w.koerper.push(k); return k; }
    tonne(x, y) { const k = { tonne: true, ding: 'tonne', x, y, vx: 0, vy: 0, r: 12, e: .15, mu: .8, roll: 180, wf: 0, masse: 1.6 }; k.beiKnall = (k) => { if (k.an) return; k.an = true; this.nach(.12 + this.rnd() * .2, () => { if (k.weg) return; k.weg = true; this.w.knall(k.x, k.y, 58, 48, 420, { art: 'tonne' }); this.feuer(k.x, k.y, 12); }); }; this.w.koerper.push(k); return k; }
    paket() { const w = this.w; let p = null; for (let i = 0; i < 30 && !p; i++) { const x = 160 + this.rnd() * (W - 320), y = w.hoehe(x, 60); if (y < w.wasser - 30) p = x; } if (!p) return; const herz = this.rnd() < .4, L = ['popcorn', 'kegel', 'ruebe', 'chili', 'magnet', 'torte', 'bienen', 'eier', 'komet', 'komet', 'ballon', 'hut'], k = { paket: herz ? 'herz' : L[this.rnd() * L.length | 0], ding: herz ? 'herz' : 'paket', x: p, y: -40, vx: 0, vy: 40, r: 10, e: .1, mu: .9, roll: 400, rollt: false, wf: .06, fallschirm: true, masse: .8 }; k.tick = k => { if (k.boden) k.fallschirm = false; for (const t of this.w.koerper) if (t.tier && !t.weg && Math.hypot(t.x - k.x, t.y - k.y) < t.r + k.r + 3) { k.weg = true; if (k.paket === 'herz') t.energie += 25; else t.team.vorrat[k.paket] = Math.max(0, t.team.vorrat[k.paket]) + 1; this.melde('gefunden', { k: t, was: k.paket, x: k.x, y: k.y }); break; } }; k.beiKnall = k => { if (k.weg) return; k.weg = true; this.w.knall(k.x, k.y, 26, 15, 180, { art: 'paket' }); }; w.koerper.push(k); this.melde('paket', { k }); return k; }

    // ---------- Vorschau und Computer-Gegner ----------
    bahn(x, y, w, kraft, o) { // Flugbahn ohne Nebenwirkung; endet am Boden oder an einem Tier
      o = o || {}; const g = G * this.w.g, a = this.w.wind * (o.wf == null ? 1 : o.wf), v = VMAX * kraft * (o.v || 1), P = []; let vx = Math.cos(w) * v, vy = Math.sin(w) * v, px = x + Math.cos(w) * 17, py = y - 2 + Math.sin(w) * 17; if (this.w.fest(px, py)) { px = x; py = y - 2; } const h = o.dt || 1 / 40, q = Math.exp(-.02 * h);
      for (let t = 0; t < (o.t || 6); t += h) { vy += g * h; vx += a * h; vx *= q; vy *= q; const n = Math.max(1, Math.ceil(Math.hypot(vx, vy) * h / 7)); for (let i = 0; i < n; i++) { px += vx * h / n; py += vy * h / n; if (o.r ? this.w.ueberlappt(px, py, o.r) : this.w.fest(px, py)) return { x: px, y: py, t, vx, vy, P }; if (o.tiere && t > .1) for (const k of o.tiere) if ((px - k.x) ** 2 + (py - k.y) ** 2 < 290) return { x: px, y: py, t, k, vx, vy, P }; } if (o.punkte) P.push(px, py); if (py > this.w.wasser + 5 || px < -300 || px > W + 300) return { x: px, y: py, t, weg: true, P }; }
      return { x: px, y: py, weg: true, P };
    }
    wert(x, y, D, ich, ix, iy) { // geschätzter Nutzen einer Explosion
      const R = D.r * 1.9 + 14; let s = 0; for (const k of this.alle()) { const kx = k === ich ? ix : k.x, ky = k === ich ? iy : k.y, d = Math.max(0, Math.hypot(kx - x, ky - y) - 12); if (d >= R) continue; const f = 1 - d / R, p = Math.min(k.energie, D.dmg * Math.min(1, f * 1.25)); let v = p + (p >= k.energie ? 28 : 0); const zx = kx + Math.sign(kx - x) * D.stoss * f * .75; if (this.w.hoehe(klemm(zx, 0, W - 1), Math.max(0, ky - 60)) > this.w.wasser - 6 || zx < 30 || zx > W - 30) v += 34 * f; s += k.team === ich.team ? -v * (k === ich ? 2.1 : 1.5) : v; } return s;
    }
    *kiPlan(stufe) { // sucht Standplatz, Waffe, Winkel und Kraft; gibt zwischendurch die Zeit ab
      const K = this.k, T = this.team, V = T.vorrat, S = [{ x: K.x, y: K.y }], tiere = this.alle().filter(k => k !== K), feinde = tiere.filter(k => k.team !== T), minen = this.w.koerper.filter(k => k.mine && !k.weg); let best = null; const nimm = p => { p.s += this.rnd() * (stufe === 0 ? 14 : stufe === 1 ? 5 : 1); if (!best || p.s > best.s) best = p; };
      for (const d of [-1, 1]) { const g = { x: K.x, y: K.y, r: 12 }; for (let i = 1; i <= (stufe === 0 ? 60 : 170); i++) { if (!this.gehe(g, d) || g.frei || minen.some(m => Math.hypot(m.x - g.x, m.y - g.y) < 62)) break; if (i % 28 === 0) S.push({ x: g.x, y: g.y }); } yield; }
      const M = { moehre: { D: WAFFEN.moehre, wf: 1 }, nuss: { D: WAFFEN.nuss, wf: 0, nuss: 1 }, popcorn: { D: { r: 62, dmg: 58, stoss: 300 }, wf: 0, nuss: 1 }, ruebe: { D: WAFFEN.ruebe, wf: .5, bohr: 1 }, chili: { D: { r: 40, dmg: 34, stoss: 160 }, wf: .5 }, magnet: { D: { r: 62, dmg: 40, stoss: 620 }, wf: 0, nuss: 1 } }, L = Object.keys(M).filter(id => V[id] && (stufe > 0 || id === 'moehre' || id === 'nuss' || id === 'chili')); let n = 0;
      for (const p of S) {
        const geh = -Math.abs(p.x - K.x) * .012; for (const id of L) { if (id !== 'moehre' && p !== S[0] && stufe < 2) continue; const m = M[id], st = id === 'moehre' ? .13 : .2; for (let a = -Math.PI - .5; a < .5; a += st) for (let q = .3; q <= 1.001; q += id === 'moehre' ? .1 : .175) {
          const b = this.bahn(p.x, p.y, a, q, { wf: m.wf, tiere: m.nuss ? null : tiere }); if (!(++n & 15)) yield; if (b.weg) { if (id === 'moehre' && !best) { let d = 1e9; for (const f of feinde) d = Math.min(d, Math.hypot(f.x - b.x, f.y - b.y)); nimm({ s: -60 - d * .02, id, a, q, p }); } continue; } let x = b.x, y = b.y;
          if (m.nuss) { const k = { x: b.x - b.vx * .025, y: b.y - b.vy * .025, vx: b.vx, vy: b.vy, r: 6, e: .48, mu: .45, roll: 45, wf: 0 }, z = Math.max(1, Math.min(5, Math.ceil(b.t + .9))); for (let i = 0, e = (z - b.t) * 60; i < e; i++) this.w.schritt(k, DT); x = k.x; y = k.y; if (y > this.w.wasser) continue; const s = this.wert(x, y, m.D, K, p.x, p.y) + geh - 3 - (V[id] > 0 ? 9 : 0); if (s > 2) nimm({ s, id, a, q, p, z }); continue; }
          if (m.bohr) { const v = Math.hypot(b.vx, b.vy); for (let i = 0; i < 300; i += 8) { x += b.vx / v * 8; y += b.vy / v * 8; if (feinde.some(f => Math.hypot(f.x - x, f.y - y) < 20) || (i > 40 && !this.w.fest(x, y))) break; } }
          let s = this.wert(x, y, m.D, K, p.x, p.y) + geh - (V[id] > 0 ? 9 : 0); if (s <= 0) { let d = 1e9; for (const f of feinde) d = Math.min(d, Math.hypot(f.x - x, f.y - y)); s = s < 0 ? s * 2 - 40 : -22 - d * .03; } nimm({ s, id, a, q, p });
        } }
        for (const f of feinde) { const dx = f.x - p.x, dy = f.y - p.y, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), tot = f.energie; if (d < 50 && V.faust) nimm({ s: 34 + (this.w.hoehe(klemm(f.x + Math.sign(dx) * 330, 0, W - 1), Math.max(0, f.y - 90)) > this.w.wasser - 6 ? 45 : 0) + (tot <= 25 ? 28 : 0) + geh, id: 'faust', a: Math.sign(dx) > 0 ? -.5 : -Math.PI + .5, q: 1, p }); if (d < 750 && d > 26 && this.w.sicht(p.x, p.y - 1, f.x, f.y) && !tiere.some(o => o.team === T && Math.abs(Math.atan2(o.y - p.y, o.x - p.x) - a) < .12 && Math.hypot(o.x - p.x, o.y - p.y) < d)) nimm({ s: (tot <= 25 ? 58 : tot <= 50 ? 62 : 37) - d * .012 + geh, id: 'konfetti', a, q: 1, p }); if (stufe > 0 && d < 48 && V.torte > 0 && S.length > 3 && !tiere.some(o => o.team === T && Math.hypot(o.x - p.x, o.y - p.y) < 150)) nimm({ s: Math.min(72, tot) + (tot <= 70 ? 28 : 0) - 12 + geh, id: 'torte', p }); } yield;
      }
      if (stufe > 0 || !best || best.s < 0) for (const f of feinde) { const oben = this.w.hoehe(f.x, 5) >= f.y - 2; const eig = tiere.concat(K).filter(o => o.team === T && Math.abs(o.x - f.x) < 150).length; if (V.eier > 0 && oben) nimm({ s: 36 + feinde.filter(o => Math.abs(o.x - f.x) < 95).length * 14 - eig * 50, id: 'eier', x: f.x, y: f.y, p: S[0] }); if (V.komet > 0) nimm({ s: 48 + feinde.filter(o => Math.abs(o.x - f.x) < 150).length * 16 - eig * 60, id: 'komet', x: f.x, y: f.y, p: S[0] }); if (V.bienen > 0) nimm({ s: 40 + (f.energie <= 60 ? 14 : 0), id: 'bienen', x: f.x, y: f.y, p: S[0] }); }
      return best || { id: 'pause', p: S[0] };
    }
    kiSchritt(dt) {
      const K = this.k, st = this.team.ki; if (!this.plan) { const t0 = typeof performance !== 'undefined' ? performance.now() : Date.now(); let r; do r = this.denken.next(); while (!r.done && !this.schnell && (typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0 < 5 || !r.done && this.schnell); this.denkt = (this.denkt || 0) + dt; if (!r.done) return; this.plan = Object.assign({ warte: this.schnell ? 0 : .5 }, r.value); this.kiZeit = 0; this.denkt = 0; }
      const p = this.plan, e = this.eingabe; this.kiZeit += dt; if (K.frei && !this.gefeuert) return;
      if (this.gefeuert) { if (this.halt) { e.x = 0; return; } if (p.flucht) { e.x = p.flucht; const v = K.x + e.x * 26; if (this.w.hoehe(klemm(v, 0, W - 1), K.y - 24) > K.y + 90 || v < 40 || v > W - 40) { e.x = 0; if (p.id === 'torte' && !p.sp) { p.sp = 1; } } } return; }
      if (Math.abs(p.p.x - K.x) > 1.5 && this.kiZeit < 7) { const d = p.p.x > K.x ? 1 : -1, x = K.x; if (p.hatte === d * -1) { p.p.x = K.x; e.x = 0; return; } p.hatte = d; e.x = d; p.steht = Math.abs((p.lx == null ? 1e9 : p.lx) - x) < .01 ? (p.steht || 0) + dt : 0; p.lx = x; if (p.steht > .3) { p.p.x = K.x; e.x = 0; } return; } e.x = 0;
      if (!p.fertig) { p.fertig = true; this.team.waffe = p.id; if (p.z) this.zuender = p.z; const gauss = () => (this.rnd() + this.rnd() + this.rnd() - 1.5) / .5, f = [.15, .055, .014][st]; if (p.a != null) { const D = WAFFEN[p.id]; p.a += gauss() * f * (D.kraft ? 1 : .55); if (D.kraft) p.q = klemm(p.q * (1 + gauss() * f * .7), .15, 1); } if (p.x != null) p.x += gauss() * f * 420; K.dir = (p.a != null ? Math.cos(p.a) : (p.x || K.x + K.dir) - K.x) < 0 ? -1 : 1; this.melde('kiwaffe', { id: p.id }); p.los = this.schnell ? 0 : 1.15; p.zeig = 0; }
      p.los -= dt; p.zeig = Math.min(1, p.zeig + dt * 1.2); K.zielW = p.a; if (p.los > 0) return; const D = WAFFEN[p.id]; let ok = false; if (D.ziel === 'zug') { ok = this.feuern(p.a, p.q || 1); if (p.id === 'konfetti' && !this.gefeuert) { p.los = .8; const z = this.alle().filter(k => k.team !== this.team && this.w.sicht(K.x, K.y - 1, k.x, k.y)).sort((a, b) => Math.hypot(a.x - K.x, a.y - K.y) - Math.hypot(b.x - K.x, b.y - K.y))[0]; if (z) p.a = Math.atan2(z.y - K.y, z.x - K.x) + (this.rnd() - .5) * [.2, .08, .02][st]; } } else if (D.ziel === 'ort') ok = this.ortWaehlen(p.x, p.y); else ok = this.sofort(); if (!ok) { this.kiFehl = (this.kiFehl || 0) + 1; if (this.kiFehl > 3) { this.kiFehl = 0; this.beenden(0); } else p.los = .5; } else this.kiFehl = 0; if (this.gefeuert) { p.flucht = p.a != null ? (Math.cos(p.a) > 0 ? -1 : 1) : -K.dir; if (p.id !== 'nuss' && p.id !== 'popcorn' && p.id !== 'torte' && p.id !== 'magnet') p.flucht = 0; }
    }
  }
  root.KAMPF = { Kampf, WAFFEN, FARBEN, VMAX, NAMEN };
})(typeof window !== 'undefined' ? window : globalThis);

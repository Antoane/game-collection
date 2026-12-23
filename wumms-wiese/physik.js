// Wumms-Wiese – Welt und Physik (ohne Anzeige, dadurch auch einzeln testbar)
// Einheiten: 1 Einheit = 1 Bildpunkt der Kollisionskarte, Zeit in Sekunden, y zeigt nach unten.
(function (root) {
  'use strict';
  const W = 2200, H = 1050, DT = 1 / 60, G = 620;

  // ---------- Zufall mit Startwert ----------
  function zufall(s) { s = s >>> 0 || 1; return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function rauschen(rnd) { // glattes 2D-Rauschen
    const P = new Float32Array(65536); for (let i = 0; i < 65536; i++) P[i] = rnd() * 2 - 1;
    const h = (x, y) => P[(x & 255) + ((y & 255) << 8)];
    return (x, y) => { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return (h(i, j) * (1 - u) + h(i + 1, j) * u) * (1 - v) + (h(i, j + 1) * (1 - u) + h(i + 1, j + 1) * u) * v; };
  }

  class Welt {
    constructor(o) { this.W = W; this.H = H; this.m = new Uint8Array(W * H); this.g = o && o.g || 1; this.rutsch = o && o.rutsch || 1; this.wind = 0; this.wasser = H - 95; this.rnd = zufall(o && o.seed || 1); this.koerper = []; this.brocken = []; this.t = 0; this.melde = () => { }; }
    fest(x, y) { x |= 0; y |= 0; return x >= 0 && y >= 0 && x < W && y < H && this.m[y * W + x] !== 0; }

    // ---------- Gelände ----------
    // Dichtefeld auf grobem Raster; es liefert später auch weiche Kanten für das Bild.
    erzeuge(art, seed) {
      const rnd = zufall(seed), n = rauschen(rnd), S = 4, gw = W / S + 2, gh = Math.ceil(H / S) + 2, D = new Float32Array(gw * gh), wl = this.wasser, ph = rnd() * 100;
      const inseln = art.inseln || 1, hoch = art.hoch || 1, hoehlen = art.hoehlen == null ? 1 : art.hoehlen;
      for (let i = 0; i < gw; i++) {
        const x = i * S, u = x / W, rand = Math.min(1, Math.min(u, 1 - u) / .13); let ins = 1;
        if (inseln > 1) { const c = Math.abs(((u * inseln) % 1) - .5) * 2; ins = 1 - Math.max(0, (c - .74) / .26) * 1.05 * (u * inseln > .5 && u * inseln < inseln - .5 ? 1 : 0); }
        const b = Math.sqrt(Math.max(0, rand)) * ins, hh = wl + 60 - b * (250 + 170 * hoch * (n(u * 3.2 + ph, .5) * .9 + .55) + 62 * hoch * n(u * 9 + ph, 7.5) + 20 * n(u * 26, 3.3));
        for (let j = 0; j < gh; j++) {
          const y = j * S; let d = (y - hh) / 60; d = Math.max(-3, Math.min(3, d));
          d += .95 * hoch * n(x / 150 + ph, y / 105 + 9) + .4 * n(x / 60, y / 52 + 40);
          const tief = (y - hh); if (hoehlen && tief > 40) { const c = Math.abs(n(x / 210 + 50, y / 84 + ph)); d -= hoehlen * Math.max(0, .17 - c) * 26 * Math.min(1, (tief - 40) / 40) * Math.min(1, Math.max(0, (wl - 30 - y) / 60)); }
          if (y > wl + 20) d += (y - wl - 20) / 12 * (b > .12 ? 1 : 0); if (x < 40 || x > W - 40) d = -3; if (y < 190) d -= (190 - y) / 25; D[j * gw + i] = d;
        }
      }
      this.D = D; this.gw = gw; this.gh = gh; this.S = S;
      const m = this.m; for (let y = 0; y < H; y++) { const v = y / S, j = v | 0, g = v - j; for (let x = 0; x < W; x++) { const u = x / S, i = u | 0, f = u - i, k = j * gw + i; m[y * W + x] = (D[k] * (1 - f) + D[k + 1] * f) * (1 - g) + (D[k + gw] * (1 - f) + D[k + gw + 1] * f) * g > 0 ? 1 : 0; } }
      // lose Stücke und winzige Löcher weg
      const v = this.verbunden(); let weg = 0; for (let k = 0; k < m.length; k++) if (m[k] && !v[k]) { m[k] = 0; weg++; }
      this.loecherFuellen(260); return weg;
    }
    // Alles, was über Erde mit dem Grund verbunden ist (Flutfüllung von unten, zeilenweise)
    verbunden() {
      const m = this.m, v = new Uint8Array(W * H); let st = this._st || (this._st = new Int32Array(W * H / 2 | 0)), sp = 0;
      for (let x = 0; x < W; x++) { const k = (H - 1) * W + x; if (m[k] && !v[k]) { v[k] = 1; st[sp++] = k; } }
      return this._flut(m, v, st, sp, 1);
    }
    _flut(m, v, st, sp, wert, sammel) {
      while (sp) {
        const k = st[--sp], y = k / W | 0, a0 = y * W, e0 = a0 + W - 1; let a = k, e = k; while (a > a0 && m[a - 1] === m[k] && !v[a - 1]) v[--a] = wert; while (e < e0 && m[e + 1] === m[k] && !v[e + 1]) v[++e] = wert;
        if (sammel) sammel(a, e);
        for (const d of [-W, W]) { const na = a + d; if (na < 0 || na >= W * H) continue; let drin = false; for (let q = na, z = e + d; q <= z; q++) { if (m[q] === m[k] && !v[q]) { if (!drin) { v[q] = wert; st[sp++] = q; drin = true; } } else drin = false; } }
      }
      return v;
    }
    loecherFuellen(min) { // Mini-Höhlen schließen, damit niemand hängen bleibt
      const m = this.m, v = new Uint8Array(W * H), st = this._st || (this._st = new Int32Array(W * H / 2 | 0));
      for (let k = 0; k < m.length; k++) if (!m[k] && !v[k]) { const L = []; let n = 0; v[k] = 1; st[0] = k; this._flut(m, v, st, 1, 1, (a, e) => { n += e - a + 1; if (n < min) L.push(a, e); }); if (n < min) for (let i = 0; i < L.length; i += 2) m.fill(1, L[i], L[i + 1] + 1); }
    }
    loch(x, y, r) { // Krater: liefert Zahl der entfernten Punkte
      let n = 0; const m = this.m, y0 = Math.max(0, Math.ceil(y - r)), y1 = Math.min(H - 1, Math.floor(y + r)); for (let j = y0; j <= y1; j++) { const h = Math.sqrt(r * r - (j - y) * (j - y)), a = Math.max(0, Math.ceil(x - h)), b = Math.min(W - 1, Math.floor(x + h)); for (let k = j * W + a, e = j * W + b; k <= e; k++) if (m[k]) { m[k] = 0; n++; } }
      if (n) this.geaendert = .22; this.melde('loch', { x, y, r, n }); return n;
    }
    balken(x, y, l, d, w) { // Baumstamm einsetzen
      const c = Math.cos(w), s = Math.sin(w), R = l / 2 + d; let n = 0;
      for (let j = Math.floor(-R); j <= R; j++) for (let i = Math.floor(-R); i <= R; i++) { const u = i * c + j * s, v = -i * s + j * c; if (Math.abs(u) > l / 2 || Math.abs(v) > d / 2) continue; const X = Math.round(x + i), Y = Math.round(y + j); if (X >= 0 && Y >= 0 && X < W && Y < H && !this.m[Y * W + X]) { this.m[Y * W + X] = 1; n++; } }
      this.geaendert = .3; return n;
    }
    // Was keine Verbindung zum Boden mehr hat, bricht ab und fällt als Brocken herunter
    einsturz() {
      const v = this.verbunden(), m = this.m, st = this._st, neu = []; const v2 = v;
      for (let k = 0; k < m.length; k++) if (m[k] && !v2[k]) {
        const L = []; let n = 0, x0 = W, x1 = 0, y0 = H, y1 = 0; v2[k] = 1; st[0] = k; this._flut(m, v2, st, 1, 1, (a, e) => { L.push(a, e); n += e - a + 1; const y = a / W | 0; x0 = Math.min(x0, a % W); x1 = Math.max(x1, e % W); y0 = Math.min(y0, y); y1 = Math.max(y1, y); });
        const w = x1 - x0 + 1, h = y1 - y0 + 1, M = new Uint8Array(w * h); for (let i = 0; i < L.length; i += 2) { const y = (L[i] / W | 0) - y0, a = L[i] % W - x0; M.fill(1, y * w + a, y * w + a + L[i + 1] - L[i] + 1); }
        const b = { x: x0, y: y0, w, h, m: M, n, vy: 0, klein: n < 90 }; b.unten = []; for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) if (M[j * w + i] && (j === h - 1 || !M[(j + 1) * w + i])) b.unten.push(i, j);
        this.melde('brocken', b); for (let i = 0; i < L.length; i += 2) m.fill(0, L[i], L[i + 1] + 1); if (!b.klein) neu.push(b);
      }
      this.brocken.push(...neu); return neu.length;
    }
    brockenSchritt(dt) {
      for (const b of this.brocken) {
        b.vy = Math.min(900, b.vy + G * this.g * dt); let r = b.vy * dt + (b.rest || 0), n = Math.floor(r); b.rest = r - n;
        while (n-- > 0) {
          let auf = b.y + 1 + b.h >= H + b.h; for (let i = 0; i < b.unten.length && !auf; i += 2) if (this.fest(b.x + b.unten[i], b.y + b.unten[i + 1] + 1)) auf = true;
          if (auf) { if (b.y < H) for (let j = 0; j < b.h; j++) for (let i = 0; i < b.w; i++) if (b.m[j * b.w + i] && b.y + j < H) this.m[(b.y + j) * W + b.x + i] = 1; b.fertig = true; this.melde('gelandet', b); break; }
          b.y++;
          for (const k of this.koerper) if (!k.weg && k.x > b.x - k.r && k.x < b.x + b.w + k.r && k.y > b.y && k.y - k.r < b.y + b.h) { // was darunter steht, wird mitgerissen
            const i = Math.round(k.x - b.x), j = Math.round(k.y - k.r - b.y); if (i >= 0 && i < b.w && j >= 0 && j < b.h && b.m[j * b.w + i]) { if (k.tier && k.getroffen !== b) { k.getroffen = b; this.schaden(k, Math.min(35, 6 + b.vy * .045 + b.n / 900)); } k.frei = true; k.schlaf = 0; k.vy = Math.max(k.vy, b.vy * .5); k.vx += (k.x < b.x + b.w / 2 ? -1 : 1) * 60; }
          }
        }
      }
      if (this.brocken.some(b => b.fertig)) { this.brocken = this.brocken.filter(b => !b.fertig); this.geaendert = Math.max(this.geaendert || 0, .05); for (const k of this.koerper) if (!k.weg) this.befreien(k); }
    }
    befreien(k) { if (!this.ueberlappt(k.x, k.y, k.r * .8)) return; for (let d = 1; d < 160; d++) for (const [a, b] of [[0, -1], [-.7, -.7], [.7, -.7], [-1, 0], [1, 0]]) if (!this.ueberlappt(k.x + a * d, k.y + b * d, k.r)) { k.x += a * d; k.y += b * d; k.frei = true; k.schlaf = 0; return; } }

    // ---------- Berührung Kreis gegen Gelände ----------
    ueberlappt(x, y, r) { for (let i = 0; i < 16; i++) if (this.fest(x + KR[i * 2] * r, y + KR[i * 2 + 1] * r)) return true; return false; }
    normale(x, y, r) { // zeigt vom Boden weg; aus allen festen Punkten im Kreis
      let a = 0, b = 0, n = 0; const R = Math.max(5, r + 2), s = R > 12 ? 2 : 1; for (let j = -R; j <= R; j += s) for (let i = -R; i <= R; i += s) if (i * i + j * j <= R * R && this.fest(x + i, y + j)) { a -= i; b -= j; n++; }
      const l = Math.hypot(a, b); return l < 1e-6 ? n ? [0, -1, n] : null : [a / l, b / l, n];
    }
    // Ein Zeitschritt für eine rollende, springende Kugel: Stoß mit Rückprall, Coulomb-Reibung und Drall
    schritt(k, dt) {
      if (k.weg) return; if (k.schlaf > .5 && !k.immer) { if (this.fest(k.x, k.y + k.r + 1.5) || this.fest(k.x - k.r * .6, k.y + k.r + .5) || this.fest(k.x + k.r * .6, k.y + k.r + .5)) return; k.schlaf = 0; }
      const nass = k.y > this.wasser; k.vy += G * this.g * (k.gf == null ? 1 : k.gf) * (nass ? .25 : 1) * dt; k.vx += this.wind * (k.wf || 0) * (nass ? 0 : 1) * dt;
      const lw = nass ? 3.2 : k.lw == null ? .02 : k.lw; const q = Math.exp(-lw * dt); k.vx *= q; k.vy *= q; if (k.fallschirm && k.vy > 75) k.vy += (75 - k.vy) * Math.min(1, dt * 7);
      const v = Math.hypot(k.vx, k.vy), n = Math.max(1, Math.ceil(v * dt / Math.max(1.5, Math.min(4, k.r * .5)))), h = dt / n; k.boden = false;
      for (let s = 0; s < n; s++) {
        k.x += k.vx * h; k.y += k.vy * h; k.w = (k.w || 0) + (k.om || 0) * h;
        if (!this.ueberlappt(k.x, k.y, k.r)) { if (k.beiFlug && k.beiFlug(k)) return; continue; }
        const N = this.normale(k.x, k.y, k.r); if (!N) continue; const [nx, ny] = N;
        if (k.beiKontakt && k.beiKontakt(k, nx, ny)) return;
        for (let i = 0; i < 12 && this.ueberlappt(k.x, k.y, k.r); i++) { k.x += nx * .5; k.y += ny * .5; }
        const vn = k.vx * nx + k.vy * ny; if (vn < 0) {
          const e = -vn < 28 ? 0 : k.e == null ? .4 : k.e, J = -(1 + e) * vn; k.vx += J * nx; k.vy += J * ny; if (-vn > 60 && k.beiStoss) k.beiStoss(k, -vn, nx, ny);
          const tx = -ny, ty = nx, vt = k.vx * tx + k.vy * ty - (k.om || 0) * k.r, mu = (k.mu == null ? .5 : k.mu) * this.rutsch, f = k.rollt === false ? 1 : 2 / 7; // Kugel: Trägheitsmoment 2/5·m·r²
          let jt = -vt * f; const g = mu * J; jt = Math.max(-g, Math.min(g, jt)); k.vx += jt * tx; k.vy += jt * ty; if (k.rollt !== false) k.om = (k.om || 0) - jt * 2.5 / k.r; else k.om = 0;
          const roll = (k.roll == null ? 60 : k.roll) * h * (ny < -.3 ? 1 : 0), vv = Math.hypot(k.vx, k.vy); if (vv > 0) { const c = Math.max(0, vv - roll) / vv; k.vx *= c; k.vy *= c; }
        }
        if (ny < -.35) k.boden = true;
      }
      if (Math.hypot(k.vx, k.vy) < (k.ruhV || 16) && (k.boden || this.ueberlappt(k.x, k.y + 1.6, k.r)) && this.ueberlappt(k.x, k.y + 2, k.r)) { k.schlaf = (k.schlaf || 0) + dt; if (k.schlaf > .25) { k.vx = k.vy = 0; k.om = 0; } } else k.schlaf = 0;
    }
    stoss(a, b) { // elastischer Stoß zweier Körper mit Masse
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, R = a.r + b.r; if (d >= R) return 0; const nx = dx / d, ny = dy / d, ma = a.masse || 1, mb = b.masse || 1, v = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny; if (v >= 0) return 0;
      const J = -(1 + .45) * v / (1 / ma + 1 / mb); a.vx -= J / ma * nx; a.vy -= J / ma * ny; b.vx += J / mb * nx; b.vy += J / mb * ny; a.schlaf = b.schlaf = 0; return -v;
    }
    strahl(x, y, dx, dy, l, frei) { for (let i = 0; i < l; i += 1.5) { const a = x + dx * i, b = y + dy * i; if (a < -50 || a > W + 50 || b > H) return null; if (this.fest(a, b)) return { x: a, y: b, d: i }; if (frei) { const t = frei(a, b); if (t) return { x: a, y: b, d: i, t }; } } return null; }
    sicht(x0, y0, x1, y1) { const d = Math.hypot(x1 - x0, y1 - y0), n = Math.ceil(d / 3); for (let i = 1; i < n; i++) if (this.fest(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n)) return false; return true; }

    // ---------- Explosion: Krater, Druckwelle, Schaden ----------
    schaden(k, s) { if (!k.tier || k.raus) return; s = Math.round(s); if (s > 0) { k.offen = (k.offen || 0) + s; this.melde('aua', { k, s }); } }
    knall(x, y, r, dmg, stoss, o) {
      o = o || {}; const n = this.loch(x, y, r), R = r * 1.9 + 14; this.melde('knall', { x, y, r, n, art: o.art });
      for (const k of this.koerper) {
        if (k.weg || k === o.ohne) continue; const dx = k.x - x, dy = k.y - y, d = Math.max(0, Math.hypot(dx, dy) - k.r); if (d >= R) continue; const f = 1 - d / R, l = Math.hypot(dx, dy) || 1;
        if (k.tier) this.schaden(k, dmg * Math.min(1, f * 1.25)); if (k.fest) { if (k.beiKnall) k.beiKnall(k, f); continue; }
        const I = stoss * f / (k.masse || 1); let nx = dx / l, ny = dy / l - .45; const m = Math.hypot(nx, ny) || 1; k.vx += nx / m * I; k.vy += ny / m * I; k.om = (k.om || 0) + nx * f * 12; k.schlaf = 0; k.frei = true; k.wucht = true; if (k.beiKnall) k.beiKnall(k, f);
      }
      return n;
    }
    platz(r, von, bis, abstand) { // Standplatz auf der Oberfläche suchen
      for (let v = 0; v < 400; v++) { const x = Math.round(von + this.rnd() * (bis - von)); let L = []; for (let y = 60; y < this.wasser - 40; y++) if (this.fest(x, y) && !this.fest(x, y - 1)) { let frei = true; for (let q = 2; q < 46 && frei; q += 4) if (this.fest(x, y - q)) frei = false; if (frei) L.push(y); } if (!L.length) continue; const y = L[L.length > 1 && this.rnd() < .35 ? 1 + Math.floor(this.rnd() * (L.length - 1)) : 0] - r - 1; if (this.ueberlappt(x, y - 2, r)) continue; const st = Math.abs(this.hoehe(x - 8, y) - this.hoehe(x + 8, y)); if (st > 15) continue; if (this.koerper.some(k => !k.weg && Math.hypot(k.x - x, k.y - y) < abstand)) continue; return [x, y]; }
      return null;
    }
    hoehe(x, y) { y = Math.max(0, y | 0); while (y < H && !this.fest(x, y)) y++; while (y > 0 && this.fest(x, y - 1)) y--; return y; }
  }
  const KR = []; for (let i = 0; i < 16; i++) KR.push(Math.cos(i / 16 * 6.283185), Math.sin(i / 16 * 6.283185));

  root.PHYSIK = { W, H, DT, G, Welt, zufall, rauschen };
})(typeof window !== 'undefined' ? window : globalThis);

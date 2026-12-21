// Innenansichten der Organe für den Körper-Entdecker.
// Jede Ansicht: Titel, Einleitung, antippbare Teile (data-z), Zeichnung (viewBox 0 0 400 400) und Animation.
(function () {
  const INK = '#2a1f3d', BLUE = '#6f86d9', RED = '#e5484d', MUSC = '#d9534f';
  const Z = id => document.getElementById(id);
  const tube = (d, w, col, id) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 8}" stroke-linecap="round" stroke-linejoin="round"${id ? ` data-z="${id}"` : ''}/>` +
    `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${id ? ` data-z="${id}"` : ''}/>`;
  const label = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" class="zl" text-anchor="${a}">${t}</text>`;
  const ctr = (el, cx, cy, sx, sy = sx) => el && el.setAttribute('transform', `translate(${cx} ${cy}) scale(${sx} ${sy}) translate(${-cx} ${-cy})`);
  const NS = 'http://www.w3.org/2000/svg';
  function dots(groupId, pathId, n, r, fill) {
    const g = Z(groupId), p = Z(pathId), L = p.getTotalLength(), out = [];
    for (let i = 0; i < n; i++) {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', r); c.setAttribute('fill', fill); c.setAttribute('stroke', INK); c.setAttribute('stroke-width', 1.5);
      g.appendChild(c); out.push({ c, p, L, o: i / n });
    }
    return out;
  }
  function moveDots(ds, off) { for (const d of ds) { const q = d.p.getPointAtLength(((off + d.o) % 1) * d.L); d.c.setAttribute('cx', q.x); d.c.setAttribute('cy', q.y); } }
  const lerp = (a, b, k) => a + (b - a) * k;

  // ---------------- HERZ ----------------
  const HEARTO = 'M200 362 C126 322 78 256 86 190 C92 140 120 116 150 118 C172 120 190 134 200 150 C210 134 228 120 250 118 C282 116 312 140 316 190 C322 256 274 322 200 362 Z';
  const herz = {
    n: 'Das Herz von innen', c: '#ffd0d6',
    intro: 'Das ist dein Herz von innen! Es hat vier Räume: zwei Vorhöfe oben und zwei Kammern unten. Die blaue Seite schickt das Blut zur Lunge, die rote Seite in den ganzen Körper. Tipp auf einen Teil!',
    parts: {
      rvorhof: { n: 'Der rechte Vorhof', f: 'Hier kommt das Blut aus dem Körper an. Es hat seinen Sauerstoff unterwegs abgegeben.' },
      rkammer: { n: 'Die rechte Kammer', f: 'Die rechte Kammer pumpt das Blut zur Lunge. Dort holt es sich frischen Sauerstoff.' },
      lvorhof: { n: 'Der linke Vorhof', f: 'Hier kommt das frische Blut aus der Lunge an.' },
      lkammer: { n: 'Die linke Kammer', f: 'Die linke Kammer ist die stärkste. Sie pumpt das frische Blut in den ganzen Körper. Darum ist ihre Wand so dick.' },
      klappen: { n: 'Die Herzklappen', f: 'Die Herzklappen sind wie kleine Türen. Sie gehen nur in eine Richtung auf, damit das Blut nicht zurückfließt. Wenn sie zuklappen, hörst du: Bumbum!' },
      scheidewand: { n: 'Die Herzscheidewand', f: 'Die Wand in der Mitte trennt die blaue Seite von der roten Seite.' },
      muskel: { n: 'Der Herzmuskel', f: 'Das Herz ist ein Muskel. Er arbeitet dein ganzes Leben lang, Tag und Nacht, ohne Pause.' },
      aorta: { n: 'Die Hauptschlagader', f: 'Das ist die dickste Ader in deinem Körper. Durch sie fließt das frische Blut aus dem Herz in den Körper.' },
      hohlvene: { n: 'Die Hohlvenen', f: 'Die Hohlvenen bringen das Blut aus dem ganzen Körper zurück zum Herz.' },
      lungenadern: { n: 'Die Lungenadern', f: 'Diese Adern verbinden das Herz mit der Lunge. Hin fließt das Blut ohne Sauerstoff, zurück kommt es mit frischem Sauerstoff.' }
    },
    svg: () => `
      ${tube('M138 28 L138 140', 24, BLUE, 'hohlvene')}${tube('M108 196 C84 214 66 246 60 292', 24, BLUE, 'hohlvene')}
      ${tube('M176 112 C205 100 240 100 268 104', 18, BLUE, 'lungenadern')}
      <g id="z_whole"><path d="${HEARTO}" fill="#d4606a" stroke="${INK}" stroke-width="5" data-z="muskel"/>
      <path class="zhit" d="M188 140 L214 140 L214 334 L188 334 Z" data-z="scheidewand"/>
      <ellipse id="z_ra" cx="140" cy="172" rx="36" ry="36" fill="${BLUE}" stroke="${INK}" stroke-width="3" data-z="rvorhof"/>
      <ellipse id="z_la" cx="262" cy="172" rx="34" ry="32" fill="${RED}" stroke="${INK}" stroke-width="3" data-z="lvorhof"/>
      <path id="z_rv" d="M112 226 C112 264 140 300 186 328 L188 226 Z" fill="${BLUE}" stroke="${INK}" stroke-width="3" stroke-linejoin="round" data-z="rkammer"/>
      <path id="z_lv" d="M216 226 L214 318 C250 296 270 264 272 226 Z" fill="${RED}" stroke="${INK}" stroke-width="3" stroke-linejoin="round" data-z="lkammer"/>
      <g data-z="klappen">${[['z_v1', 122, 218, 148], ['z_v2', 180, 218, 154], ['z_v3', 220, 218, 244], ['z_v4', 270, 218, 246]].map(([id, x, y, x2]) =>
        `<g id="${id}"><line x1="${x}" y1="${y}" x2="${x2}" y2="${y}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><line x1="${x}" y1="${y}" x2="${x2}" y2="${y}" stroke="#fff4e0" stroke-width="5" stroke-linecap="round"/></g>`).join('')}
        <rect x="112" y="204" width="168" height="30" fill="#000" fill-opacity="0"/></g></g>
      ${tube('M176 222 C176 180 178 140 170 112 C160 92 130 86 100 92', 24, BLUE, 'lungenadern')}
      ${tube('M238 56 L234 24', 8, RED, 'aorta')}${tube('M262 47 L262 16', 8, RED, 'aorta')}${tube('M284 50 L290 22', 8, RED, 'aorta')}
      ${tube('M224 222 C224 170 216 110 228 78 C242 42 296 40 310 80 L316 128', 30, RED, 'aorta')}
      ${tube('M372 152 L294 162', 12, RED, 'lungenadern')}${tube('M372 190 L292 184', 12, RED, 'lungenadern')}
      <path id="z_fb1" d="M138 30 L138 150 C140 190 150 230 150 270 C150 300 172 300 176 262 C176 200 178 140 170 112 C160 92 130 86 100 92" fill="none"/>
      <path id="z_fb2" d="M60 290 C66 246 84 214 112 196 C130 186 140 200 150 240 C152 290 172 300 176 262 C176 200 178 140 170 112 C160 92 130 86 100 92" fill="none"/>
      <path id="z_fr" d="M372 170 L300 170 C270 170 250 190 246 230 C242 280 226 300 224 252 C224 170 216 110 228 78 C242 42 296 40 310 80 L316 130" fill="none"/>
      <g id="z_dots" pointer-events="none"></g>
      ${label(138, 16, 'aus dem Körper')}${label(70, 124, 'zur Lunge')}${label(352, 100, 'in den Körper')}${label(336, 216, 'aus der Lunge')}${label(66, 316, 'aus dem Körper')}`,
    init(s) {
      s.d = [...dots('z_dots', 'z_fb1', 9, 5, '#b7cbff'), ...dots('z_dots', 'z_fb2', 9, 5, '#b7cbff'), ...dots('z_dots', 'z_fr', 14, 5, '#ffb3b3')];
      s.ph = 0; s.off = 0; s.a = 60;
    },
    tick(s, dt, api) {
      s.ph += dt / .9; const p = s.ph % 1, prev = (s.ph - dt / .9) % 1;
      const sA = p < .16 ? 1 - .09 * Math.sin(p / .16 * Math.PI) : 1;
      const sys = p > .2 && p < .52, sV = sys ? 1 - .1 * Math.sin((p - .2) / .32 * Math.PI) : 1;
      ctr(Z('z_ra'), 140, 172, sA); ctr(Z('z_la'), 262, 172, sA);
      ctr(Z('z_rv'), 150, 270, sV); ctr(Z('z_lv'), 244, 266, sV); ctr(Z('z_whole'), 200, 240, 1 - (1 - sV) * .35);
      const target = p > .18 && p < .55 ? 0 : 62; s.a += (target - s.a) * Math.min(1, dt * 18);
      Z('z_v1').setAttribute('transform', `rotate(${s.a} 122 218)`); Z('z_v2').setAttribute('transform', `rotate(${-s.a} 180 218)`);
      Z('z_v3').setAttribute('transform', `rotate(${s.a} 220 218)`); Z('z_v4').setAttribute('transform', `rotate(${-s.a} 270 218)`);
      if (prev < .18 && p >= .18) api.thump();
      s.off += dt * (sys ? .2 : .05); moveDots(s.d, s.off);
    }
  };

  // ---------------- LUNGE ----------------
  function tree() { // Bronchien-Baum, fest vorgegeben (kein Zufall)
    let out = '', tips = [];
    function br(x, y, ang, len, w, depth) {
      const x2 = x + Math.sin(ang) * len, y2 = y + Math.cos(ang) * len;
      out += `<path d="M${x.toFixed(1)} ${y.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${INK}" stroke-width="${w + 4}" stroke-linecap="round"/><path d="M${x.toFixed(1)} ${y.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="#fbe3e3" stroke-width="${w}" stroke-linecap="round"/>`;
      if (depth === 0) { tips.push([x2, y2]); return; }
      br(x2, y2, ang - .45, len * .72, w * .66, depth - 1); br(x2, y2, ang + .4, len * .72, w * .66, depth - 1);
    }
    br(165, 118, -.75, 46, 12, 3); br(165, 118, .7, 46, 12, 3);
    return out + tips.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="#f9c6cf" stroke="${INK}" stroke-width="1.5"/>`).join('');
  }
  const lunge = {
    n: 'Die Lunge von innen', c: '#ffdbe3',
    intro: 'Das ist deine Lunge von innen. Die Luft kommt durch die Luftröhre und verteilt sich wie in einem Baum. Schau, wie sie atmet!',
    parts: {
      luftroehre: { n: 'Die Luftröhre', f: 'Die Luftröhre bringt die Luft von Mund und Nase in die Lunge. Harte Ringe halten sie offen.' },
      bronchien: { n: 'Die Bronchien', f: 'Die Luftröhre teilt sich in immer kleinere Äste. Das sieht aus wie ein Baum, der auf dem Kopf steht.' },
      fluegel: { n: 'Die Lungenflügel', f: 'Du hast zwei Lungenflügel. Sie sind weich wie ein Schwamm und werden beim Einatmen größer.' },
      blaeschen: { n: 'Die Lungenbläschen', f: 'Ganz am Ende der Äste sind winzige Bläschen. Hier wandert der Sauerstoff aus der Luft ins Blut. Das Blut wird dabei hellrot.' },
      zwerchfell: { n: 'Das Zwerchfell', f: 'Das Zwerchfell ist ein Muskel unter der Lunge. Wenn es sich nach unten zieht, strömt Luft in die Lunge. Beim Schluckauf hüpft es!' }
    },
    svg: () => `<defs><linearGradient id="z_cap" x1="0" x2="1"><stop offset="0" stop-color="${BLUE}"/><stop offset="1" stop-color="${RED}"/></linearGradient>
        <clipPath id="z_inclip"><circle cx="335" cy="250" r="56"/></clipPath></defs>
      <g id="z_dia"><path d="M10 400 C40 340 120 336 165 352 C210 336 290 340 320 400 Z" fill="#d9534f" stroke="${INK}" stroke-width="4" data-z="zwerchfell"/>
        <path d="M60 372 Q120 356 165 366 Q210 356 270 372" stroke="#f3a09d" stroke-width="3" fill="none" pointer-events="none"/></g>
      <g id="z_lungs"><g data-z="fluegel"><path d="M150 112 C110 100 48 150 38 240 C32 300 50 332 90 332 C130 332 152 318 154 292 Z" fill="#f6a6b2" stroke="${INK}" stroke-width="4"/>
        <path d="M180 112 C220 100 282 150 292 240 C298 300 280 332 240 332 C214 332 196 320 192 298 C184 300 178 296 176 284 Z" fill="#f6a6b2" stroke="${INK}" stroke-width="4"/></g>
        <g data-z="bronchien">${tree()}</g></g>
      <g data-z="luftroehre"><rect x="153" y="14" width="24" height="108" rx="6" fill="#f6dada" stroke="${INK}" stroke-width="3"/>
        ${[24, 36, 48, 60, 72, 84, 96, 108].map(y => `<path d="M155 ${y} H175" stroke="#d9a3a3" stroke-width="4" stroke-linecap="round"/>`).join('')}</g>
      <path id="z_air" d="M165 14 L165 118 L132 152 L110 186" fill="none"/>
      <g id="z_airdots" pointer-events="none"></g>
      <path d="M252 246 L281 250" stroke="${INK}" stroke-width="3" stroke-dasharray="5 5"/>
      <g data-z="blaeschen"><circle cx="335" cy="250" r="58" fill="#fff" stroke="${INK}" stroke-width="4"/>
        <g clip-path="url(#z_inclip)"><path d="M280 300 C300 200 330 316 352 230 C362 196 372 230 396 210" stroke="url(#z_cap)" stroke-width="12" fill="none"/>
        ${[[318, 232], [342, 222], [330, 256], [356, 250], [312, 262]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="#fde2e7" stroke="${INK}" stroke-width="2.5"/>`).join('')}
        <path d="M300 196 L318 232 M300 196 L342 222" stroke="#fbe3e3" stroke-width="6" stroke-linecap="round"/>
        <g id="z_o2"></g></g></g>
      ${label(335, 330, 'Lungenbläschen')}${label(165, 396, '')}`,
    init(s) {
      s.air = dots('z_airdots', 'z_air', 7, 4, '#e8f6ff'); s.t = 0;
      const g = Z('z_o2'); s.o2 = [];
      for (let i = 0; i < 8; i++) { const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 3.5); c.setAttribute('fill', '#8fd3ff'); c.setAttribute('stroke', INK); c.setAttribute('stroke-width', 1); g.appendChild(c); s.o2.push({ c, o: i / 8, from: [[318, 232], [342, 222], [330, 256], [356, 250], [312, 262]][i % 5] }); }
    },
    tick(s, dt) {
      s.t += dt; const k = .5 - .5 * Math.cos(s.t * Math.PI * 2 / 4);
      ctr(Z('z_lungs'), 165, 220, 1 + .05 * k, 1 + .035 * k); Z('z_dia').setAttribute('transform', `translate(0 ${12 * k})`);
      for (const d of s.air) { const f = d.o * .5 + k * .5, q = d.p.getPointAtLength(f * d.L); d.c.setAttribute('cx', q.x); d.c.setAttribute('cy', q.y); }
      for (const o of s.o2) { const f = (s.t * .35 + o.o) % 1, [x, y] = o.from, tx = x + (x < 335 ? -14 : 12), ty = y + 22;
        o.c.setAttribute('cx', lerp(x, tx, f)); o.c.setAttribute('cy', lerp(y, ty, f)); o.c.setAttribute('opacity', f < .85 ? 1 : (1 - f) / .15); }
    }
  };

  // ---------------- GEHIRN ----------------
  const BR = 'M70 200 C60 130 120 70 200 66 C280 62 340 110 344 180 C348 230 320 262 290 268 C270 290 230 296 200 284 C160 300 100 290 80 260 C70 245 68 220 70 200 Z';
  const badge = (id, x, y, icon) => `<g id="${id}" pointer-events="none"><circle cx="${x}" cy="${y}" r="21" fill="#fff" stroke="${INK}" stroke-width="3"/><g transform="translate(${x - 12} ${y - 12})">${icon}</g></g>`;
  const IC = {
    licht: `<path d="M12 2 C6 2 3 6 3 10 C3 14 6 15 7 18 H17 C18 15 21 14 21 10 C21 6 18 2 12 2Z" fill="#ffd23f" stroke="${INK}" stroke-width="2"/><path d="M8 21 H16" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`,
    hand: `<path d="M6 22 C3 16 3 12 5 11 C6 10.5 7 11.5 8 13 V4 C8 2 11 2 11 4 V11 V3 C11 1 14 1 14 3 V11 V4 C14 2 17 2 17 4 V12 V7 C17 5 20 5 20 7 V15 C20 19 17 22 14 22Z" fill="#f6c9a3" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`,
    auge: `<path d="M1 12 C6 4 18 4 23 12 C18 20 6 20 1 12Z" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="12" cy="12" r="4.5" fill="#4f7cff" stroke="${INK}" stroke-width="1.5"/><circle cx="12" cy="12" r="2" fill="${INK}"/>`,
    ohr: `<path d="M8 20 C4 16 4 4 12 3 C19 2 22 9 18 13 C16 15 15 16 15 18 C15 22 10 23 8 20Z" fill="#f6c9a3" stroke="${INK}" stroke-width="2"/><path d="M11 9 C12 6 16 7 15 10 C14 12 12 12 12 14" stroke="${INK}" stroke-width="1.8" fill="none"/>`,
    gleich: `<circle cx="12" cy="4" r="3" fill="#fff" stroke="${INK}" stroke-width="2"/><path d="M12 7 V15 M12 15 L8 22 M12 15 L17 13 M3 10 L21 10" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`,
    herz: `<path d="M12 21 C3 15 2 9 6 6.5 C9 5 11 7 12 9 C13 7 15 5 18 6.5 C22 9 21 15 12 21Z" fill="#e63946" stroke="${INK}" stroke-width="2"/>`
  };
  const gehirn = {
    n: 'Das Gehirn von innen', c: '#e6dcff',
    intro: 'Das ist dein Gehirn von der Seite. Vorne ist die Stirn, hinten der Hinterkopf. Jeder Teil hat eine andere Aufgabe. Tipp drauf!',
    parts: {
      stirn: { n: 'Der Stirnlappen', f: 'Vorne im Gehirn denkst du nach, planst und überlegst, was du als Nächstes tust.', b: 'z_b1' },
      scheitel: { n: 'Der Scheitellappen', f: 'Hier oben merkt dein Gehirn, was deine Haut fühlt: warm, kalt, weich oder kitzelig.', b: 'z_b2' },
      hinterkopf: { n: 'Der Hinterhauptlappen', f: 'Ganz hinten im Gehirn entstehen die Bilder von dem, was deine Augen sehen.', b: 'z_b3' },
      schlaefe: { n: 'Der Schläfenlappen', f: 'An der Seite versteht dein Gehirn, was deine Ohren hören, zum Beispiel Musik oder Wörter.', b: 'z_b4' },
      kleinhirn: { n: 'Das Kleinhirn', f: 'Das Kleinhirn hilft dir, das Gleichgewicht zu halten. Zum Beispiel beim Radfahren oder wenn du auf einem Bein stehst.', b: 'z_b5' },
      hirnstamm: { n: 'Der Hirnstamm', f: 'Der Hirnstamm passt auf, dass du atmest und dein Herz schlägt. Sogar wenn du schläfst!', b: 'z_b6' },
      zellen: { n: 'Die Nervenzellen', f: 'Dein Gehirn besteht aus ganz, ganz vielen Nervenzellen. Sie schicken sich blitzschnell kleine Nachrichten.' }
    },
    svg: () => `<defs><clipPath id="z_brclip"><path d="${BR}"/></clipPath></defs>
      ${label(70, 46, 'vorne')}${label(345, 46, 'hinten')}
      <path d="M222 270 C226 300 232 330 236 372 L262 372 C258 330 256 300 258 276 Z" fill="#f4a259" stroke="${INK}" stroke-width="4" data-z="hirnstamm"/>
      <g clip-path="url(#z_brclip)">
        <path d="M30 30 L192 30 L204 150 L150 212 L30 232 Z" fill="#7cc6fe" data-z="stirn"/>
        <path d="M192 30 L334 30 L304 172 L204 150 Z" fill="#ffd166" data-z="scheitel"/>
        <path d="M334 30 L390 30 L390 320 L290 268 L304 172 Z" fill="#ef7b9b" data-z="hinterkopf"/>
        <path d="M30 232 L150 212 L204 150 L304 172 L290 268 L30 330 Z" fill="#9be08a" data-z="schlaefe"/>
        <path d="M100 110 q14 -10 22 4 q8 14 22 2 M90 170 q16 -6 20 8 q4 14 20 4 M230 92 q12 -10 22 2 q10 12 22 0 M240 130 q10 10 22 0 M320 140 q12 6 8 20 q-4 14 8 22 M110 250 q14 -8 24 2 q10 10 26 -2 M200 220 q14 -8 24 2 q10 10 26 -2" stroke="#fff" stroke-opacity=".6" stroke-width="4" fill="none" stroke-linecap="round" pointer-events="none"/>
        <path d="M192 30 L204 150 L150 212 M204 150 L304 172 L334 30 M304 172 L290 268" stroke="${INK}" stroke-width="3" fill="none" stroke-opacity=".5" pointer-events="none"/>
      </g>
      <path d="${BR}" fill="none" stroke="${INK}" stroke-width="5" pointer-events="none"/>
      <g data-z="kleinhirn"><ellipse cx="284" cy="290" rx="48" ry="28" fill="#c39bf0" stroke="${INK}" stroke-width="4"/>
        <path d="M244 284 Q284 274 326 284 M246 296 Q284 288 324 296" stroke="${INK}" stroke-width="2.5" fill="none" opacity=".5"/></g>
      ${badge('z_b1', 122, 150, IC.licht)}${badge('z_b2', 262, 102, IC.hand)}${badge('z_b3', 338, 176, IC.auge)}${badge('z_b4', 196, 232, IC.ohr)}${badge('z_b5', 338, 340, IC.gleich)}${badge('z_b6', 200, 350, IC.herz)}
      <g data-z="zellen"><circle cx="68" cy="340" r="50" fill="#2d2a5a" stroke="${INK}" stroke-width="4"/>
        <path id="z_n1" d="M40 320 L68 342 L98 322" stroke="#b9a7ff" stroke-width="3" fill="none"/><path id="z_n2" d="M68 342 L60 378 M68 342 L96 362" stroke="#b9a7ff" stroke-width="3" fill="none"/>
        ${[[40, 320], [68, 342], [98, 322], [60, 378], [96, 362]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#d9cfff" stroke="#fff" stroke-width="1.5"/>`).join('')}
        <path id="z_np" d="M40 320 L68 342 L96 362 L68 342 L98 322 L68 342 L60 378" fill="none"/><g id="z_spark"></g></g>
      ${label(68, 300, 'Nervenzellen')}`,
    init(s) { s.sp = dots('z_spark', 'z_np', 3, 4.5, '#fff59d'); s.off = 0; s.t = 0; },
    tick(s, dt, api) {
      s.t += dt; s.off += dt * .35; moveDots(s.sp, s.off);
      for (let i = 1; i <= 6; i++) { const b = Z('z_b' + i), p = gehirn.parts[api.sel || ''], on = p && p.b === 'z_b' + i;
        const [cx, cy] = [[122, 150], [262, 102], [338, 176], [196, 232], [338, 340], [200, 350]][i - 1]; ctr(b, cx, cy, on ? 1.25 + .1 * Math.sin(s.t * 8) : 1); }
    }
  };

  // ---------------- MAGEN ----------------
  const CAV = 'M164 122 C194 108 214 130 222 160 C238 214 286 236 312 260 C326 274 322 296 306 300 C262 308 204 308 150 282 C100 258 94 200 116 162 C128 142 146 128 164 122 Z';
  const magen = {
    n: 'Der Magen von innen', c: '#ffe0cc',
    intro: 'So sieht dein Magen von innen aus. Er knetet das Essen und mischt es mit Magensaft, bis ein weicher Brei daraus wird.',
    parts: {
      speiseroehre: { n: 'Die Speiseröhre', f: 'Durch die Speiseröhre kommt das Essen in den Magen.' },
      eingang: { n: 'Der Mageneingang', f: 'Der Mageneingang ist wie ein Ring, der sich zumacht. So bleibt das Essen im Magen.' },
      wand: { n: 'Die Magenwand', f: 'Die Magenwand ist ein starker Muskel. Sie knetet das Essen hin und her. Die Falten machen den Magen dehnbar, damit viel hineinpasst.' },
      saft: { n: 'Der Magensaft', f: 'Der Magensaft ist sehr sauer. Er macht das Essen weich und macht viele Keime kaputt.' },
      brei: { n: 'Der Essensbrei', f: 'Aus dem Essen wird hier ein weicher Brei.' },
      pfoertner: { n: 'Der Pförtner', f: 'Der Pförtner ist das Tor zum Darm. Er lässt den Brei nur in kleinen Portionen hinaus.' }
    },
    svg: () => `<defs><clipPath id="z_cav"><path d="${CAV}"/></clipPath></defs>
      ${tube('M140 16 C142 60 150 90 168 114', 34, '#e8a598', 'speiseroehre')}
      ${tube('M318 300 C350 312 368 334 372 384', 22, '#f4b183', 'pfoertner')}
      <g id="z_wall"><path d="M160 100 C200 80 230 110 240 150 C256 200 300 220 330 250 C350 270 344 314 318 320 C270 332 200 332 140 302 C80 272 70 200 100 150 C115 125 135 110 160 100 Z" fill="#f19c79" stroke="${INK}" stroke-width="5" data-z="wand"/>
        <path d="${CAV}" fill="#ffeadf" stroke="#c9705a" stroke-width="3" data-z="brei"/>
        <g clip-path="url(#z_cav)">
          <path d="M110 186 q8 -10 16 0 q8 10 16 0 M104 230 q8 -10 16 0 q8 10 16 0 M212 170 q8 -10 16 0 M240 214 q8 -10 16 0 q8 10 16 0" stroke="#e58f73" stroke-width="5" fill="none" stroke-linecap="round" pointer-events="none"/>
          <path id="z_juice" d="M60 254 Q100 240 140 254 Q180 268 220 254 Q260 240 300 254 Q340 268 380 254 L380 340 L60 340 Z" fill="#cfe06b" fill-opacity=".8" data-z="saft"/>
          <g id="z_chunks" data-z="brei"></g>
        </g></g>
      <ellipse cx="167" cy="117" rx="19" ry="8" fill="none" stroke="#a5523d" stroke-width="7" data-z="eingang"/>
      <ellipse cx="320" cy="297" rx="9" ry="17" transform="rotate(-30 320 297)" fill="none" stroke="#a5523d" stroke-width="7" data-z="pfoertner"/>
      <path id="z_out" d="M306 290 C340 306 364 330 370 384" fill="none"/><g id="z_outdots" pointer-events="none"></g>
      ${label(98, 22, 'vom Mund')}${label(330, 396, 'zum Darm')}`,
    init(s) {
      const g = Z('z_chunks'), cols = ['#e63946', '#ff8c1a', '#e0a35f', '#4cc36a', '#e63946', '#e0a35f', '#ff8c1a'];
      s.ch = cols.map((c, i) => { const el = document.createElementNS(NS, 'path'); el.setAttribute('d', 'M-9 -6 L8 -8 L10 6 L-6 9 Z'); el.setAttribute('fill', c); el.setAttribute('stroke', INK); el.setAttribute('stroke-width', 2); g.appendChild(el); return { el, k: i }; });
      s.out = dots('z_outdots', 'z_out', 3, 6, '#d9a45b'); s.t = 0;
    },
    tick(s, dt) {
      s.t += dt; ctr(Z('z_wall'), 215, 220, 1 + .02 * Math.sin(s.t * 2.4), 1 - .02 * Math.sin(s.t * 2.4));
      Z('z_juice').setAttribute('transform', `translate(${Math.sin(s.t * 1.6) * 24} ${Math.sin(s.t * 2.4) * 4})`);
      for (const c of s.ch) { const a = s.t * .7 + c.k * .9, sz = 1.2 - ((s.t * .06 + c.k * .14) % 1) * .8;
        c.el.setAttribute('transform', `translate(${200 + 70 * Math.cos(a)} ${222 + 34 * Math.sin(a)}) rotate(${a * 60}) scale(${sz})`); }
      const f = (s.t * .12) % 1; for (const d of s.out) { const q = d.p.getPointAtLength(((f + d.o * .12) % 1) * d.L); d.c.setAttribute('cx', q.x); d.c.setAttribute('cy', q.y); }
    }
  };

  // ---------------- DÜNNDARM ----------------
  const VX = [36, 82, 128, 174, 220, 266, 312, 358];
  const villus = (x, top) => top
    ? `<path d="M${x - 14} 120 L${x - 14} 160 A14 14 0 0 0 ${x + 14} 160 L${x + 14} 120 Z" fill="#f9c9a8" stroke="${INK}" stroke-width="2.5"/><path d="M${x - 5} 122 L${x - 5} 160 A5 5 0 0 0 ${x + 5} 160 L${x + 5} 122" stroke="${RED}" stroke-width="2.5" fill="none"/>`
    : `<path d="M${x - 14} 280 L${x - 14} 240 A14 14 0 0 1 ${x + 14} 240 L${x + 14} 280 Z" fill="#f9c9a8" stroke="${INK}" stroke-width="2.5"/><path d="M${x - 5} 278 L${x - 5} 240 A5 5 0 0 1 ${x + 5} 240 L${x + 5} 278" stroke="${RED}" stroke-width="2.5" fill="none"/>`;
  const darm = {
    n: 'Der Dünndarm von innen', c: '#ffe6cf',
    intro: 'Wir sind im Dünndarm! Die Wand ist voller winziger Fingerchen. Schau, wie sie die guten Sachen aus dem Essen holen.',
    parts: {
      zotten: { n: 'Die Darmzotten', f: 'Innen ist der Dünndarm voller winziger Fingerchen, den Darmzotten. Sie saugen die guten Sachen aus dem Essen auf.' },
      brei: { n: 'Der Essensbrei', f: 'Der Brei aus dem Magen wird langsam durch den Darm geschoben.' },
      wand: { n: 'Die Darmwand', f: 'Die Darmwand ist ein Muskel. Sie schiebt den Brei wie eine Welle immer weiter.' },
      adern: { n: 'Die Adern', f: 'In den Zotten und in der Darmwand sind feine Adern. Sie bringen die Kraft aus dem Essen zu deinem ganzen Körper.' },
      bakterien: { n: 'Die Darmbakterien', f: 'Im Darm wohnen ganz viele winzige Helfer, die Darmbakterien. Sie helfen beim Verdauen.' }
    },
    svg: () => `<rect x="0" y="120" width="400" height="160" fill="#fff3e6"/>
      <g data-z="wand"><rect x="0" y="56" width="400" height="66" fill="#f4b183" stroke="${INK}" stroke-width="4"/><rect x="0" y="278" width="400" height="66" fill="#f4b183" stroke="${INK}" stroke-width="4"/></g>
      <g data-z="adern">${tube('M0 82 L400 82', 8, RED)}${tube('M0 318 L400 318', 8, RED)}</g>
      <g data-z="zotten">${VX.map(x => villus(x, true) + villus(x + 23, false)).join('')}</g>
      <g id="z_brei" data-z="brei"></g><g id="z_nut" pointer-events="none"></g><g id="z_bak" data-z="bakterien"></g>
      ${label(200, 40, 'Darmwand')}${label(200, 376, 'Darmwand')}`,
    init(s) {
      const g = Z('z_brei'); s.br = [];
      for (let i = 0; i < 6; i++) { const c = document.createElementNS(NS, 'ellipse'); c.setAttribute('rx', 22); c.setAttribute('ry', 14); c.setAttribute('fill', '#d9a45b'); c.setAttribute('stroke', INK); c.setAttribute('stroke-width', 2.5); g.appendChild(c); s.br.push({ c, k: i }); }
      const n = Z('z_nut'); s.nu = [];
      for (let i = 0; i < 10; i++) { const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 4); c.setAttribute('fill', '#ffd23f'); c.setAttribute('stroke', INK); c.setAttribute('stroke-width', 1.2); n.appendChild(c); s.nu.push({ c, k: i, top: i % 2 === 0, x: VX[(i * 3) % 8] + (i % 2 ? 23 : 0) }); }
      const b = Z('z_bak'); s.bk = [];
      [[60, 196], [190, 214], [300, 190], [130, 206]].forEach(([x, y], i) => { const e = document.createElementNS(NS, 'g');
        e.innerHTML = `<rect x="-12" y="-6" width="24" height="12" rx="6" fill="#7fd37f" stroke="${INK}" stroke-width="2"/><circle cx="-4" cy="-1" r="1.6" fill="${INK}"/><circle cx="4" cy="-1" r="1.6" fill="${INK}"/>`; b.appendChild(e); s.bk.push({ e, x, y, k: i }); });
      s.t = 0;
    },
    tick(s, dt) {
      s.t += dt;
      for (const b of s.br) { const x = ((s.t * 18 + b.k * 76) % 460) - 30; b.c.setAttribute('cx', x); b.c.setAttribute('cy', 200 + Math.sin(s.t * 2 + b.k) * 8); }
      for (const n of s.nu) { const f = (s.t * .3 + n.k / 10) % 1, x0 = n.x - 30, y0 = 200, tipY = n.top ? 166 : 234, endY = n.top ? 96 : 304;
        let x, y; if (f < .4) { const k = f / .4; x = lerp(x0, n.x, k); y = lerp(y0, tipY, k); } else { const k = (f - .4) / .6; x = n.x; y = lerp(tipY, endY, k); }
        n.c.setAttribute('cx', x); n.c.setAttribute('cy', y); n.c.setAttribute('opacity', f > .9 ? (1 - f) * 10 : 1); }
      for (const b of s.bk) b.e.setAttribute('transform', `translate(${b.x + Math.sin(s.t * 1.3 + b.k) * 14} ${b.y + Math.cos(s.t * 1.7 + b.k) * 6}) rotate(${Math.sin(s.t * 3 + b.k) * 25})`);
    }
  };

  // ---------------- NIERE ----------------
  const BEAN = 'M210 46 C300 36 340 116 330 196 C322 266 290 330 214 334 C152 338 122 300 142 252 C150 230 180 222 180 198 C180 172 150 168 140 142 C120 92 150 52 210 46 Z';
  const niere = {
    n: 'Die Niere von innen', c: '#f6d6dc',
    intro: 'Das ist eine Niere, aufgeschnitten. Das Blut fließt hinein und wird geputzt. Aus dem Abfall und zu viel Wasser wird Pipi.',
    parts: {
      filter: { n: 'Die Nierenfilter', f: 'In der Niere stecken ganz viele winzige Filter. Sie holen Abfall und zu viel Wasser aus dem Blut.' },
      becken: { n: 'Das Nierenbecken', f: 'Im Nierenbecken sammelt sich das Pipi.' },
      harnleiter: { n: 'Der Harnleiter', f: 'Der Harnleiter ist ein dünner Schlauch. Er bringt das Pipi zur Blase.' },
      arterie: { n: 'Die Nierenarterie', f: 'Durch diese Ader kommt das Blut vom Herz in die Niere.' },
      vene: { n: 'Die Nierenvene', f: 'Durch diese Ader fließt das geputzte Blut zurück zum Herz.' },
      blase: { n: 'Die Blase', f: 'In der Blase wird das Pipi gesammelt. Wenn sie voll ist, musst du aufs Klo.' }
    },
    svg: () => `<defs><clipPath id="z_bl"><ellipse cx="262" cy="368" rx="56" ry="24"/></clipPath></defs>
      ${tube('M18 176 L176 186 L200 178', 14, RED, 'arterie')}${tube('M18 228 L178 210', 16, BLUE, 'vene')}
      ${tube('M182 214 C146 252 150 316 214 356', 8, '#f3d46b', 'harnleiter')}
      <g data-z="blase"><ellipse cx="262" cy="368" rx="56" ry="24" fill="#fff8d9" stroke="${INK}" stroke-width="4"/><rect id="z_lvl" x="200" y="380" width="130" height="40" fill="#f3d46b" clip-path="url(#z_bl)"/>
        <ellipse cx="262" cy="368" rx="56" ry="24" fill="none" stroke="${INK}" stroke-width="4"/></g>
      <g data-z="filter"><path d="${BEAN}" fill="#b5485a" stroke="${INK}" stroke-width="5"/>
        ${[-72, -36, 0, 36, 72].map(deg => { const a = deg * Math.PI / 180, P = (r, d) => `${(214 + Math.cos(a + d) * r).toFixed(1)} ${(196 + Math.sin(a + d) * r).toFixed(1)}`;
          return `<path d="M${P(36, 0)} L${P(96, -.2)} Q${P(104, 0)} ${P(96, .2)} Z" fill="#8e3346" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`; }).join('')}
        ${[[250, 80], [290, 130], [300, 200], [280, 270], [230, 310], [210, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#ffd1dc" stroke="${INK}" stroke-width="1.5"/>`).join('')}</g>
      <path d="M210 150 C238 168 244 220 210 244 C196 234 186 220 180 208 C188 194 196 170 210 150 Z" fill="#f3d46b" stroke="${INK}" stroke-width="3" data-z="becken"/>
      <path id="z_ain" d="M18 176 L176 186 L230 170 L270 120" fill="none"/><path id="z_vout" d="M290 210 L230 214 L178 210 L18 228" fill="none"/><path id="z_uri" d="M200 226 L182 214 C146 252 150 316 214 356 L250 368" fill="none"/>
      <g id="z_kd" pointer-events="none"></g>
      ${label(70, 164, 'vom Herz')}${label(70, 256, 'zum Herz')}${label(262, 340, 'Blase')}`,
    init(s) { s.a = dots('z_kd', 'z_ain', 6, 5, '#ffb3b3'); s.v = dots('z_kd', 'z_vout', 6, 5, '#b7cbff'); s.u = dots('z_kd', 'z_uri', 4, 4.5, '#ffe680'); s.t = 0; s.lvl = .2; },
    tick(s, dt) {
      s.t += dt; moveDots(s.a, s.t * .12); moveDots(s.v, s.t * .12); moveDots(s.u, s.t * .07);
      s.lvl += dt * .02; if (s.lvl > 1) s.lvl = .15; Z('z_lvl').setAttribute('y', 392 - s.lvl * 46);
    }
  };

  // ---------------- LEBER ----------------
  const LIV = 'M40 150 C40 90 120 60 220 64 C300 66 370 90 372 130 C374 160 330 170 290 190 C240 216 160 240 100 236 C60 232 40 200 40 150 Z';
  const HEX = (cx, cy, r) => Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 3 * i + Math.PI / 6; return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`; }).join(' ');
  const leber = {
    n: 'Die Leber von innen', c: '#f3d6cf',
    intro: 'Das ist deine Leber. Sie ist das größte Organ in deinem Bauch. Sie putzt dein Blut und macht Gallensaft für die Verdauung.',
    parts: {
      lappen: { n: 'Die Leberlappen', f: 'Die Leber hat zwei große Teile, die Leberlappen. Sie liegt rechts oben in deinem Bauch, unter den Rippen.' },
      zellen: { n: 'Die Leberzellen', f: 'In der Leber arbeiten ganz viele Leberzellen. Sie holen Gift und Abfall aus dem Blut. Und sie heben Kraft für später auf.' },
      gallenblase: { n: 'Die Gallenblase', f: 'Die Gallenblase ist ein kleiner grüner Beutel. Darin wird der Gallensaft gesammelt.' },
      gallengang: { n: 'Der Gallengang', f: 'Durch diesen Gang fließt der Gallensaft in den Darm. Er hilft, fettiges Essen zu verdauen.' },
      pfortader: { n: 'Die Pfortader', f: 'Diese Ader bringt Blut vom Darm zur Leber. Es ist voll mit Sachen aus dem Essen, die die Leber prüft und sortiert.' },
      lebervene: { n: 'Die Lebervene', f: 'Durch diese Ader fließt das geputzte Blut weiter zum Herz.' },
      darm: { n: 'Der Darm', f: 'Hier kommt der Gallensaft im Darm an und hilft beim Verdauen.' }
    },
    svg: () => `<defs><clipPath id="z_hexc"><circle cx="70" cy="328" r="46"/></clipPath></defs>
      ${tube('M232 80 C244 50 264 30 304 18', 16, BLUE, 'lebervene')}
      ${tube('M140 352 C190 334 262 342 338 372', 26, '#f4b183', 'darm')}
      ${tube('M372 330 C330 300 300 262 272 214', 16, '#8a6bbf', 'pfortader')}
      <path d="${LIV}" fill="#9b3b2b" stroke="${INK}" stroke-width="5" data-z="lappen"/>
      <path d="M250 66 C246 120 238 170 234 206" stroke="#6e271c" stroke-width="5" fill="none" stroke-linecap="round" pointer-events="none"/>
      <path d="M90 120 q20 -10 34 4 M150 100 q22 -8 30 8 M290 110 q20 -8 32 4 M110 180 q24 -6 34 8" stroke="#c0604d" stroke-width="4" fill="none" stroke-linecap="round" pointer-events="none"/>
      ${tube('M170 232 C190 262 204 292 210 338', 7, '#7bc96f', 'gallengang')}
      <g id="z_gb" data-z="gallenblase"><path d="M150 224 C126 236 122 278 146 292 C170 302 186 274 178 238 C176 228 164 220 150 224 Z" fill="#5fae4f" stroke="${INK}" stroke-width="4"/>
        <ellipse cx="146" cy="258" rx="6" ry="12" fill="#fff" opacity=".35"/></g>
      <g data-z="zellen"><circle cx="70" cy="328" r="48" fill="#c25a44" stroke="${INK}" stroke-width="4"/>
        <g clip-path="url(#z_hexc)">${[[70, 328], [100, 311], [100, 345], [70, 294], [70, 362], [40, 311], [40, 345]].map(([x, y]) => `<polygon points="${HEX(x, y, 18)}" fill="#a8432f" stroke="#e7a08f" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="3.5" fill="${BLUE}"/>`).join('')}
        <g id="z_dirt"></g></g>
        <circle cx="70" cy="328" r="48" fill="none" stroke="${INK}" stroke-width="4"/></g>
      <path d="M100 286 L96 300" stroke="${INK}" stroke-width="3" stroke-dasharray="4 4"/>
      <path id="z_pin" d="M372 330 C330 300 300 262 272 214 L230 160" fill="none"/><path id="z_hout" d="M232 120 L232 80 C244 50 264 30 304 18" fill="none"/>
      <path id="z_bile" d="M150 260 L170 232 C190 262 204 292 210 338 L230 346" fill="none"/>
      <g id="z_ld" pointer-events="none"></g>
      ${label(70, 270, 'Leberzellen')}${label(330, 22, 'zum Herz')}${label(360, 312, 'vom Darm')}${label(250, 388, 'Darm')}`,
    init(s) {
      s.p = dots('z_ld', 'z_pin', 6, 5, '#c7b3ff'); s.h = dots('z_ld', 'z_hout', 4, 5, '#b7cbff'); s.b = dots('z_ld', 'z_bile', 4, 4.5, '#9fe08f'); s.t = 0;
      const g = Z('z_dirt'); s.dirt = [];
      for (let i = 0; i < 7; i++) { const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 3); c.setAttribute('fill', '#3b3b3b'); g.appendChild(c); s.dirt.push({ c, k: i }); }
    },
    tick(s, dt) {
      s.t += dt; moveDots(s.p, s.t * .1); moveDots(s.h, s.t * .1); moveDots(s.b, s.t * .06);
      const sq = Math.max(0, Math.sin(s.t * 1.2)); ctr(Z('z_gb'), 152, 258, 1 - .08 * sq, 1 - .05 * sq);
      for (const d of s.dirt) { const f = (s.t * .25 + d.k / 7) % 1, a = d.k * 2.1;
        d.c.setAttribute('cx', 70 + Math.cos(a) * 44 * (1 - f)); d.c.setAttribute('cy', 328 + Math.sin(a) * 44 * (1 - f)); d.c.setAttribute('opacity', f < .7 ? 1 : (1 - f) / .3); }
    }
  };

  // ---------------- BLASE ----------------
  const BL_OUT = 'M200 70 C290 70 330 140 320 210 C312 270 260 300 214 306 L186 306 C140 300 88 270 80 210 C70 140 110 70 200 70 Z';
  const BL_IN = 'M200 92 C276 92 304 148 296 208 C290 256 250 280 210 284 L190 284 C150 280 110 256 104 208 C96 148 124 92 200 92 Z';
  const blase = {
    n: 'Die Blase von innen', c: '#fff1c2',
    intro: 'Das ist deine Blase. Sie füllt sich langsam mit Pipi. Wenn sie voll ist, merkt es dein Gehirn. Schau mal zu!',
    parts: {
      wand: { n: 'Die Blasenwand', f: 'Die Blasenwand ist ein Muskel. Sie kann sich dehnen wie ein Luftballon.' },
      harnleiter: { n: 'Die Harnleiter', f: 'Durch die zwei Harnleiter tropft das Pipi von den Nieren in die Blase.' },
      pipi: { n: 'Das Pipi', f: 'Pipi ist vor allem Wasser. Dazu kommt Abfall, den die Nieren aus dem Blut geholt haben.' },
      schliessmuskel: { n: 'Der Schließmuskel', f: 'Der Schließmuskel ist wie ein Gummiring. Er hält die Blase zu, bis du auf dem Klo bist.' },
      harnroehre: { n: 'Die Harnröhre', f: 'Durch die Harnröhre kommt das Pipi hinaus, wenn du aufs Klo gehst.' },
      nerv: { n: 'Der Blasennerv', f: 'Wenn die Blase voll wird, melden Nerven dem Gehirn: Ich muss mal!' }
    },
    svg: () => `<defs><clipPath id="z_blc"><path d="${BL_IN}"/></clipPath></defs>
      ${tube('M200 300 L200 394', 14, '#e9a0a8', 'harnroehre')}
      ${tube('M30 14 C60 60 90 90 124 114', 8, '#f3d46b', 'harnleiter')}${tube('M370 14 C340 60 310 90 276 114', 8, '#f3d46b', 'harnleiter')}
      <g data-z="nerv"><path d="M318 196 C350 190 370 170 390 150" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M318 196 C350 190 370 170 390 150" stroke="#f5c542" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M318 196 C350 190 370 170 390 150" stroke="#000" stroke-opacity="0" stroke-width="22" fill="none"/></g>
      <g id="z_bag"><path d="${BL_OUT}" fill="#e9a0a8" stroke="${INK}" stroke-width="5" data-z="wand"/>
        <path d="${BL_IN}" fill="#fff7e8" stroke="#c97a84" stroke-width="3" data-z="wand"/>
        <g clip-path="url(#z_blc)"><path id="z_urine" d="M60 0 Q100 -10 140 0 Q180 10 220 0 Q260 -10 300 0 Q340 10 380 0 L380 300 L60 300 Z" fill="#f3d46b" fill-opacity=".9" data-z="pipi"/></g>
        <path d="M120 140 q10 -8 20 0 M260 140 q10 -8 20 0 M150 110 q10 -6 20 0 M230 110 q10 -6 20 0" stroke="#d88d97" stroke-width="3" fill="none" stroke-linecap="round" pointer-events="none"/></g>
      <ellipse id="z_sph" cx="200" cy="314" rx="22" ry="9" fill="none" stroke="#a5523d" stroke-width="8" data-z="schliessmuskel"/>
      <ellipse cx="200" cy="314" rx="30" ry="16" fill="#000" fill-opacity="0" data-z="schliessmuskel"/>
      <path id="z_ul" d="M30 14 C60 60 90 90 124 114 L140 150" fill="none"/><path id="z_ur" d="M370 14 C340 60 310 90 276 114 L260 150" fill="none"/>
      <path id="z_out2" d="M200 290 L200 396" fill="none"/><path id="z_nv" d="M318 196 C350 190 370 170 390 150" fill="none"/>
      <g id="z_bd" pointer-events="none"></g><g id="z_ns" pointer-events="none"></g>
      <g id="z_bubble" opacity="0" pointer-events="none"><rect x="128" y="18" width="144" height="40" rx="20" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M190 58 L200 72 L210 58" fill="#fff" stroke="${INK}" stroke-width="3"/>
        <rect x="188" y="52" width="24" height="8" fill="#fff"/><text x="200" y="45" text-anchor="middle" style="font:700 19px Fredoka,system-ui,sans-serif;fill:${INK}">Ich muss mal!</text></g>
      ${label(370, 140, 'zum Gehirn', 'end')}${label(8, 84, 'von der Niere', 'start')}${label(200, 392, '')}`,
    init(s) { s.l = dots('z_bd', 'z_ul', 3, 4.5, '#ffe680'); s.r = dots('z_bd', 'z_ur', 3, 4.5, '#ffe680'); s.o = dots('z_bd', 'z_out2', 4, 4.5, '#ffe680'); s.sp = dots('z_ns', 'z_nv', 1, 6, '#fff59d'); s.t = 0; s.said = false; },
    tick(s, dt, api) {
      s.t += dt; const T = 16, f = (s.t % T) / T;
      let lvl, open = false, full = false;
      if (f < .7) lvl = .15 + .75 * (f / .7); else if (f < .82) { lvl = .9; full = true; } else { lvl = .9 - .75 * ((f - .82) / .18); open = true; }
      const top = 284 - lvl * 192; Z('z_urine').setAttribute('transform', `translate(${Math.sin(s.t * 1.5) * 20} ${top})`);
      ctr(Z('z_bag'), 200, 188, 1 + .07 * lvl, 1 + .05 * lvl);
      const drip = f < .7; for (const d of [...s.l, ...s.r]) d.c.setAttribute('opacity', drip ? 1 : 0); moveDots(s.l, s.t * .15); moveDots(s.r, s.t * .15);
      for (const d of s.o) d.c.setAttribute('opacity', open ? 1 : 0); moveDots(s.o, s.t * .6);
      Z('z_sph').setAttribute('ry', open ? 4 : 9); Z('z_sph').setAttribute('rx', open ? 12 : 22);
      for (const d of s.sp) d.c.setAttribute('opacity', full ? 1 : 0); moveDots(s.sp, (f - .7) / .12 * .99);
      Z('z_bubble').setAttribute('opacity', full ? 1 : 0);
      if (full && !s.said) { s.said = true; api.say && api.say('Ich muss mal!'); }
    }
  };

  // ---------------- HAUT ----------------
  const hautLoop = (y, col) => `M0 ${y} L40 ${y} C50 ${y} 50 ${y - 104} 62 ${y - 104} C74 ${y - 104} 74 ${y} 84 ${y} L208 ${y} C218 ${y} 218 ${y - 96} 230 ${y - 96} C242 ${y - 96} 242 ${y} 252 ${y} L400 ${y}`;
  const haut = {
    n: 'Die Haut von innen', c: '#ffe2cc',
    intro: 'So ist deine Haut aufgebaut. Sie hat drei Schichten: oben die Oberhaut, in der Mitte die Lederhaut und unten die Unterhaut mit Fett.',
    parts: {
      oberhaut: { n: 'Die Oberhaut', f: 'Die Oberhaut ist die oberste Schicht. Sie erneuert sich ständig. Alte Hautschüppchen fallen ganz von allein ab.' },
      lederhaut: { n: 'Die Lederhaut', f: 'Die Lederhaut ist fest und dehnbar. Darin stecken Haarwurzeln, Adern, Nerven und Drüsen.' },
      unterhaut: { n: 'Die Unterhaut', f: 'In der Unterhaut ist Fett. Es hält dich warm und polstert dich wie ein Kissen.' },
      haar: { n: 'Das Haar', f: 'Jedes Haar wächst aus einer Haarwurzel tief in der Haut. Ein winziger Muskel kann es aufstellen. Das ist Gänsehaut!' },
      talg: { n: 'Die Talgdrüse', f: 'Die Talgdrüse macht ein bisschen Fett. Das hält deine Haut und deine Haare geschmeidig.' },
      schweiss: { n: 'Die Schweißdrüse', f: 'Die Schweißdrüse macht Schweiß, wenn dir warm ist. Der Schweiß kommt aus winzigen Löchern und kühlt deine Haut.' },
      tast: { n: 'Die Tastnerven', f: 'Diese Nerven spüren Berührungen, Wärme, Kälte und auch Schmerz. Sie melden alles blitzschnell dem Gehirn.' },
      adern: { n: 'Die Adern in der Haut', f: 'Feine Adern bringen Blut in die Haut. Wenn dir warm ist, werden sie weiter. Deshalb bekommst du rote Backen.' }
    },
    svg: () => `<rect x="0" y="0" width="400" height="70" fill="#dff3ff"/>
      <g data-z="unterhaut"><rect x="0" y="262" width="400" height="138" fill="#f7d6a8"/>
        ${[[30, 300], [80, 330], [140, 296], [190, 350], [240, 318], [330, 300], [370, 350], [40, 370], [120, 372], [300, 372], [210, 296]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="22" fill="#ffe08a" stroke="#d9a94e" stroke-width="3"/>`).join('')}</g>
      <rect x="0" y="110" width="400" height="152" fill="#f2b49b" data-z="lederhaut"/>
      <g data-z="oberhaut"><rect x="0" y="70" width="400" height="40" fill="#f9d2b4"/>
        ${Array.from({ length: 14 }, (_, i) => `<path d="M${i * 30} 70 V110 M${i * 30 + 15} 90 V110" stroke="#e3a98a" stroke-width="2"/>`).join('')}<path d="M0 90 H400" stroke="#e3a98a" stroke-width="2"/></g>
      <path d="M0 70 H400 M0 110 H400 M0 262 H400" stroke="${INK}" stroke-width="3"/>
      <g data-z="adern"><path d="${hautLoop(244, '')}" stroke="${INK}" stroke-width="9" fill="none"/><path d="${hautLoop(244, '')}" stroke="${RED}" stroke-width="5" fill="none"/>
        <path d="${hautLoop(254, '')}" stroke="${INK}" stroke-width="9" fill="none" transform="translate(12 0)"/><path d="${hautLoop(254, '')}" stroke="${BLUE}" stroke-width="5" fill="none" transform="translate(12 0)"/></g>
      <g data-z="tast"><path d="M0 340 C40 330 60 300 62 262 L64 128 M62 262 C120 250 170 200 178 128" stroke="${INK}" stroke-width="7" fill="none"/><path id="z_tn" d="M0 340 C40 330 60 300 62 262 L64 128 M62 262 C120 250 170 200 178 128" stroke="#f5c542" stroke-width="3.5" fill="none"/>
        <ellipse cx="64" cy="122" rx="9" ry="12" fill="#ffe9a8" stroke="${INK}" stroke-width="2.5"/><ellipse cx="178" cy="122" rx="9" ry="12" fill="#ffe9a8" stroke="${INK}" stroke-width="2.5"/></g>
      <g data-z="schweiss"><path d="M300 70 C296 110 312 150 298 190 C290 220 306 240 300 270" stroke="${INK}" stroke-width="9" fill="none"/><path d="M300 70 C296 110 312 150 298 190 C290 220 306 240 300 270" stroke="#bfe6ff" stroke-width="5" fill="none"/>
        <path d="M300 272 c-26 0 -26 22 0 22 c26 0 26 22 0 22 c-26 0 -26 -44 0 -44" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M300 272 c-26 0 -26 22 0 22 c26 0 26 22 0 22 c-26 0 -26 -44 0 -44" stroke="#bfe6ff" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="300" cy="294" rx="30" ry="28" fill="#000" fill-opacity="0"/></g>
      <g id="z_hair" data-z="haar"><path d="M146 236 L162 70" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M146 236 L162 70" stroke="#e9c3a3" stroke-width="13" stroke-linecap="round"/>
        <circle cx="146" cy="240" r="14" fill="#8a4b2a" stroke="${INK}" stroke-width="3"/>
        <path id="z_shaft" d="M150 236 L162 70 L176 0" stroke="#8a4b2a" stroke-width="6" fill="none" stroke-linecap="round"/>
        <path id="z_musk" d="M154 176 L206 118" stroke="${MUSC}" stroke-width="7" stroke-linecap="round"/></g>
      <g data-z="talg">${[[124, 150], [114, 168], [130, 170], [118, 186]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#fff0a8" stroke="${INK}" stroke-width="2.5"/>`).join('')}</g>
      <g id="z_sw" pointer-events="none"></g><g id="z_fl" pointer-events="none"></g><g id="z_sk" pointer-events="none"></g>
      <path id="z_swp" d="M300 290 C306 240 290 220 298 190 C312 150 296 110 300 70" fill="none"/>
      ${label(396, 96, 'Oberhaut', 'end')}${label(396, 140, 'Lederhaut', 'end')}${label(396, 290, 'Unterhaut', 'end')}`,
    init(s) {
      s.sw = dots('z_sw', 'z_swp', 3, 5, '#bfe6ff'); s.sp = dots('z_sk', 'z_tn', 1, 5.5, '#fff59d'); s.t = 0; s.up = 0;
      const g = Z('z_fl'); s.fl = [];
      for (let i = 0; i < 3; i++) { const e = document.createElementNS(NS, 'path'); e.setAttribute('d', 'M-8 -2 L8 -3 L7 3 L-7 2 Z'); e.setAttribute('fill', '#f9d2b4'); e.setAttribute('stroke', INK); e.setAttribute('stroke-width', 1.5); g.appendChild(e); s.fl.push({ e, k: i }); }
    },
    tick(s, dt, api) {
      s.t += dt; moveDots(s.sw, s.t * .18); moveDots(s.sp, s.t * .5);
      for (const f of s.fl) { const q = (s.t * .15 + f.k / 3) % 1; f.e.setAttribute('transform', `translate(${40 + f.k * 120 + q * 30} ${68 - q * 60}) rotate(${q * 200})`); f.e.setAttribute('opacity', 1 - q); }
      if (api.sel === 'haar') s.up = Math.min(1, s.up + dt * 3); else s.up = Math.max(0, s.up - dt);
      Z('z_hair').setAttribute('transform', `rotate(${-14 * s.up + Math.sin(s.t * 2) * 1.5} 162 70)`);
    }
  };

  // ---------------- DICKDARM ----------------
  const COLON = 'M80 330 L80 90 C80 80 90 76 100 76 L300 76 C310 76 320 80 320 90 L320 300 C320 350 260 380 210 392';
  const dickdarm = {
    n: 'Der Dickdarm von innen', c: '#f3e0cc',
    intro: 'Das ist dein Dickdarm. Er läuft wie ein großer Bogen um den Dünndarm herum. Hier holt er Wasser aus den Essensresten, und daraus wird Kaka.',
    parts: {
      wand: { n: 'Der Dickdarm', f: 'Der Dickdarm ist dicker, aber viel kürzer als der Dünndarm. Er sieht aus wie lauter kleine Beutel hintereinander.' },
      duenn: { n: 'Der Dünndarm', f: 'Hier kommt der Brei aus dem Dünndarm im Dickdarm an.' },
      wasser: { n: 'Das Wasser', f: 'Der Dickdarm holt Wasser aus dem Essensrest zurück in deinen Körper. So wird der Rest fester.' },
      bakterien: { n: 'Die Darmbakterien', f: 'Im Dickdarm wohnen besonders viele Darmbakterien. Sie zerlegen Reste, die dein Körper allein nicht schafft.' },
      kaka: { n: 'Das Kaka', f: 'Aus dem Rest wird nach und nach Kaka. Es wird auf dem Weg immer fester.' },
      blinddarm: { n: 'Der Blinddarm', f: 'Der Blinddarm ist eine kleine Sackgasse am Anfang vom Dickdarm. Daran hängt ein winziges Würmchen, der Wurmfortsatz.' },
      enddarm: { n: 'Der Enddarm', f: 'Am Ende ist der Enddarm. Dort wartet das Kaka, bis du aufs Klo gehst.' }
    },
    svg: () => `${tube('M200 230 C170 260 140 300 104 318', 22, '#e98d66', 'duenn')}
      <g data-z="blinddarm"><circle cx="80" cy="338" r="34" fill="#d9a06b" stroke="${INK}" stroke-width="4"/>${tube('M66 366 C56 386 74 396 84 384', 7, '#e0b085')}</g>
      <g data-z="wand"><path d="M80 330 L80 90 C80 80 90 76 100 76 L300 76 C310 76 320 80 320 90 L320 300" fill="none" stroke="${INK}" stroke-width="70" stroke-linejoin="round"/>
        <path d="M80 330 L80 90 C80 80 90 76 100 76 L300 76 C310 76 320 80 320 90 L320 300" fill="none" stroke="#d9a06b" stroke-width="62" stroke-linejoin="round"/>
        ${[130, 180, 230, 280].map(y => `<path d="M50 ${y} Q80 ${y + 8} 110 ${y} M290 ${y} Q320 ${y + 8} 350 ${y}" stroke="#a8703f" stroke-width="4" fill="none"/>`).join('')}
        ${[140, 200, 260].map(x => `<path d="M${x} 46 Q${x + 8} 76 ${x} 106" stroke="#a8703f" stroke-width="4" fill="none"/>`).join('')}</g>
      <g data-z="enddarm">${tube('M320 296 C320 350 260 380 210 392', 46, '#c98b5a')}</g>
      <path id="z_col" d="${COLON}" fill="none"/>
      <g id="z_poo" data-z="kaka"></g><g id="z_wat" data-z="wasser"></g><g id="z_bac" data-z="bakterien"></g>
      ${label(200, 218, 'vom Dünndarm')}${label(30, 396, 'Blinddarm', 'start')}${label(200, 30, 'Dickdarm')}`,
    init(s) {
      const NS2 = NS, P = Z('z_col'); s.L = P.getTotalLength(); s.P = P; s.t = 0;
      const g = Z('z_poo'); s.po = [];
      for (let i = 0; i < 6; i++) { const c = document.createElementNS(NS2, 'ellipse'); c.setAttribute('stroke', INK); c.setAttribute('stroke-width', 2.5); g.appendChild(c); s.po.push({ c, k: i }); }
      const w = Z('z_wat'); s.wa = [];
      for (let i = 0; i < 8; i++) { const c = document.createElementNS(NS2, 'path'); c.setAttribute('d', 'M0 -7 C4 -1 5 2 0 5 C-5 2 -4 -1 0 -7Z'); c.setAttribute('fill', '#7cc6fe'); c.setAttribute('stroke', INK); c.setAttribute('stroke-width', 1.2); w.appendChild(c); s.wa.push({ c, k: i }); }
      const b = Z('z_bac'); s.ba = [];
      for (let i = 0; i < 7; i++) { const e = document.createElementNS(NS2, 'g'); e.innerHTML = `<rect x="-10" y="-5" width="20" height="10" rx="5" fill="${['#7fd37f', '#b39ddb', '#ffb74d'][i % 3]}" stroke="${INK}" stroke-width="1.8"/><circle cx="-3" cy="-1" r="1.4" fill="${INK}"/><circle cx="3" cy="-1" r="1.4" fill="${INK}"/>`; b.appendChild(e); s.ba.push({ e, k: i }); }
    },
    tick(s, dt) {
      s.t += dt;
      for (const p of s.po) { const f = (s.t * .045 + p.k / 6) % 1, q = s.P.getPointAtLength(f * s.L);
        const r = 17 - f * 6, col = f < .3 ? '#c89a5c' : f < .65 ? '#9b6a35' : '#6e4520';
        p.c.setAttribute('cx', q.x); p.c.setAttribute('cy', q.y); p.c.setAttribute('rx', r); p.c.setAttribute('ry', r * .8); p.c.setAttribute('fill', col); }
      for (const w of s.wa) { const f = (s.t * .3 + w.k / 8) % 1, base = s.P.getPointAtLength(((w.k * .11 + .05) % .9) * s.L);
        const vertical = Math.abs(base.x - 80) < 5 || Math.abs(base.x - 320) < 5, out = (base.x < 200 ? -1 : 1);
        const x = vertical ? base.x + out * f * 52 : base.x, y = vertical ? base.y : base.y - f * 52;
        w.c.setAttribute('transform', `translate(${x} ${y})`); w.c.setAttribute('opacity', f < .75 ? 1 : (1 - f) * 4); }
      for (const b of s.ba) { const q = s.P.getPointAtLength(((b.k * .137 + .03) % .95) * s.L);
        b.e.setAttribute('transform', `translate(${q.x + Math.sin(s.t * 1.4 + b.k) * 14} ${q.y + Math.cos(s.t * 1.9 + b.k) * 12}) rotate(${Math.sin(s.t * 3 + b.k) * 30})`); }
    }
  };

  // ---------------- AUGE ----------------
  const APPLE = `<path d="M0 -14 C-6 -20 -20 -18 -19 -4 C-18 10 -9 18 0 14 C9 18 18 10 19 -4 C20 -18 6 -20 0 -14Z" fill="#e63946" stroke="${INK}" stroke-width="2.5"/><path d="M0 -14 Q1 -20 5 -23" stroke="${INK}" stroke-width="2.5" fill="none"/><path d="M2 -18 Q8 -22 12 -18 Q7 -15 2 -18Z" fill="#4cc36a" stroke="${INK}" stroke-width="1.5"/>`;
  const auge = {
    n: 'Das Auge von innen', c: '#dcefff',
    intro: 'Das ist dein Auge, aufgeschnitten und von der Seite. Das Licht von dem Apfel fällt durch die Pupille ins Auge. Hinten entsteht ein kleines Bild, und das steht auf dem Kopf!',
    parts: {
      hornhaut: { n: 'Die Hornhaut', f: 'Die Hornhaut ist ein durchsichtiges Fenster vorne am Auge. Sie schützt dein Auge.' },
      iris: { n: 'Die Iris', f: 'Die Iris ist der bunte Ring in deinem Auge. Sie gibt deinen Augen ihre Farbe, zum Beispiel blau, grün oder braun.' },
      pupille: { n: 'Die Pupille', f: 'Die Pupille ist das schwarze Loch in der Mitte. Bei hellem Licht wird sie klein, im Dunkeln wird sie ganz groß. Schau mal!' },
      linse: { n: 'Die Linse', f: 'Die Linse ist wie eine Lupe. Sie macht das Bild scharf, egal ob etwas nah oder weit weg ist.' },
      glas: { n: 'Der Glaskörper', f: 'Der Glaskörper ist eine klare Masse, ein bisschen wie Wackelpudding. Er füllt das Auge aus und hält es schön rund.' },
      netzhaut: { n: 'Die Netzhaut', f: 'Auf der Netzhaut entsteht das Bild. Es steht auf dem Kopf! Dein Gehirn dreht es wieder richtig herum.' },
      sehnerv: { n: 'Der Sehnerv', f: 'Der Sehnerv bringt das Bild von der Netzhaut blitzschnell zum Gehirn. Erst dann weißt du, was du siehst.' },
      lederhaut: { n: 'Die Lederhaut', f: 'Das Weiße im Auge heißt Lederhaut. Sie ist fest und schützt dein Auge rundherum.' }
    },
    svg: () => `${tube('M346 200 C366 198 384 194 398 188', 22, '#f5c542', 'sehnerv')}
      <circle cx="230" cy="200" r="122" fill="#ffffff" stroke="${INK}" stroke-width="5" data-z="lederhaut"/>
      <circle cx="230" cy="200" r="110" fill="#eef8ff" data-z="glas"/>
      <path d="M257 100 A104 104 0 0 1 257 300" fill="none" stroke="#ff8fa3" stroke-width="10" data-z="netzhaut"/>
      <path d="M257 100 A104 104 0 0 1 257 300" fill="none" stroke="#000" stroke-opacity="0" stroke-width="26" data-z="netzhaut"/>
      <path d="M118 140 C82 168 82 232 118 260 L124 260 L124 140 Z" fill="#cdeeff" fill-opacity=".85" stroke="${INK}" stroke-width="3.5" data-z="hornhaut"/>
      <g data-z="iris"><rect id="z_irt" x="118" y="140" width="12" height="44" rx="4" fill="#4f7cff" stroke="${INK}" stroke-width="3"/><rect id="z_irb" x="118" y="216" width="12" height="44" rx="4" fill="#4f7cff" stroke="${INK}" stroke-width="3"/></g>
      <rect id="z_pup" x="116" y="184" width="16" height="32" fill="#000" fill-opacity="0" data-z="pupille"/>
      <ellipse cx="146" cy="200" rx="15" ry="36" fill="#f5fbff" stroke="${INK}" stroke-width="3" data-z="linse"/>
      <g pointer-events="none"><path id="z_r1" d="M40 182 L146 200 L320 232" stroke="#ffd23f" stroke-width="3" stroke-dasharray="7 6" fill="none"/><path id="z_r2" d="M40 218 L146 200 L320 168" stroke="#ffd23f" stroke-width="3" stroke-dasharray="7 6" fill="none"/>
        <g transform="translate(40 200) scale(1.2)">${APPLE}</g><g transform="translate(316 200) scale(-.85 -.85)">${APPLE}</g></g>
      <path id="z_on" d="M344 200 C366 198 384 194 398 188" fill="none"/>
      <g id="z_ed" pointer-events="none"></g>
      ${label(396, 170, 'zum Gehirn', 'end')}${label(40, 160, 'Apfel')}${label(300, 262, 'Bild')}`,
    init(s) { s.l = [...dots('z_ed', 'z_r1', 3, 4, '#fff59d'), ...dots('z_ed', 'z_r2', 3, 4, '#fff59d')]; s.n = dots('z_ed', 'z_on', 2, 5, '#fff59d'); s.t = 0; s.pup = 1; s.light = 0; },
    tick(s, dt, api) {
      s.t += dt; moveDots(s.l, s.t * .25); moveDots(s.n, s.t * .6);
      if (api.sel === 'pupille' || api.sel === 'iris') s.light += dt; else s.light = 0;
      const target = s.light > 0 ? (Math.sin(s.light * 1.4) > 0 ? .35 : 1.5) : 1; s.pup += (target - s.pup) * Math.min(1, dt * 4);
      const h = 16 * s.pup; Z('z_irt').setAttribute('height', Math.max(4, 60 - h)); Z('z_irb').setAttribute('y', 200 + h); Z('z_irb').setAttribute('height', Math.max(4, 60 - h));
    }
  };

  // ---------------- OHR ----------------
  function spiral(cx, cy) { let d = ''; for (let i = 0; i <= 100; i++) { const a = i / 100 * Math.PI * 5, r = 40 - i / 100 * 32; d += (i ? ' L' : 'M') + (cx + Math.cos(a) * r).toFixed(1) + ' ' + (cy + Math.sin(a) * r).toFixed(1); } return d; }
  const ohr = {
    n: 'Das Ohr von innen', c: '#ffe8d6',
    intro: 'Das ist dein Ohr von innen. Geräusche fliegen als Schallwellen hinein. Das Trommelfell wackelt, winzige Knochen geben es weiter, und in der Schnecke wird daraus eine Nachricht für dein Gehirn.',
    parts: {
      muschel: { n: 'Die Ohrmuschel', f: 'Die Ohrmuschel fängt die Geräusche ein wie ein Trichter.' },
      gang: { n: 'Der Gehörgang', f: 'Durch den Gehörgang kommen die Geräusche ins Ohr. Hier entsteht auch Ohrenschmalz. Das hält dein Ohr sauber.' },
      trommelfell: { n: 'Das Trommelfell', f: 'Das Trommelfell ist ein ganz dünnes Häutchen. Wenn Geräusche ankommen, wackelt es wie eine Trommel.' },
      knochen: { n: 'Hammer, Amboss und Steigbügel', f: 'Das sind die kleinsten Knochen in deinem ganzen Körper. Sie geben das Wackeln vom Trommelfell weiter nach innen.' },
      schnecke: { n: 'Die Schnecke', f: 'Die Schnecke ist mit Flüssigkeit gefüllt. Winzige Härchen darin spüren das Wackeln und machen daraus Nachrichten für das Gehirn.' },
      gleichgewicht: { n: 'Das Gleichgewichtsorgan', f: 'Diese drei Bögen merken, wenn du dich drehst oder kippst. Darum wird dir beim Karussell schwindelig.' },
      trompete: { n: 'Die Ohrtrompete', f: 'Die Ohrtrompete verbindet das Ohr mit dem Hals. Wenn es im Flugzeug in den Ohren knackt, geht sie kurz auf.' },
      hoernerv: { n: 'Der Hörnerv', f: 'Der Hörnerv bringt die Nachrichten vom Ohr zum Gehirn. Erst dann hörst du etwas!' }
    },
    svg: () => `<rect x="84" y="0" width="316" height="400" fill="#f7dcc8"/>
      ${tube('M232 236 C214 290 190 340 170 396', 12, '#f2b6b6', 'trompete')}
      <ellipse cx="236" cy="192" rx="36" ry="50" fill="#fff6ee" stroke="${INK}" stroke-width="3"/>
      <g data-z="gang"><path d="M30 196 L194 196" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="M30 196 L194 196" stroke="#fff3e8" stroke-width="32" stroke-linecap="round"/>
        <circle cx="120" cy="208" r="3.5" fill="#e0b13a"/><circle cx="150" cy="184" r="3" fill="#e0b13a"/></g>
      <path d="M84 78 C34 66 4 128 18 180 L30 182 L30 212 L20 214 C26 236 30 262 46 276 C60 290 84 284 84 264 Z" fill="#f6c9a3" stroke="${INK}" stroke-width="4" stroke-linejoin="round" data-z="muschel"/>
      <path d="M70 100 C40 96 28 136 40 168" stroke="#e0a983" stroke-width="5" fill="none" stroke-linecap="round" pointer-events="none"/>
      <ellipse id="z_drum" cx="198" cy="196" rx="6" ry="26" fill="#f9c6cf" stroke="${INK}" stroke-width="3" data-z="trommelfell"/>
      <g id="z_oss" data-z="knochen"><path d="M204 200 L214 162 C216 150 230 150 230 162 L246 168 L242 198 L262 200" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M204 200 L214 162 C216 150 230 150 230 162 L246 168 L242 198 L262 200" fill="none" stroke="#fbf3dc" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M254 190 L266 190 L266 210 L254 210" fill="none" stroke="${INK}" stroke-width="3"/><ellipse cx="234" cy="182" rx="26" ry="30" fill="#000" fill-opacity="0"/></g>
      ${tube('M330 238 C356 232 380 214 398 200', 12, '#f5c542', 'hoernerv')}
      <g data-z="schnecke">${tube(spiral(318, 258), 12, '#bfe6ff')}<circle cx="318" cy="258" r="44" fill="#000" fill-opacity="0"/></g>
      <g data-z="gleichgewicht"><circle cx="292" cy="186" r="16" fill="#bfe6ff" stroke="${INK}" stroke-width="3"/>
        ${[['ellipse cx="296" cy="122" rx="26" ry="20"'], ['ellipse cx="332" cy="150" rx="18" ry="28"'], ['ellipse cx="272" cy="146" rx="24" ry="14" transform="rotate(-35 272 146)"']].map(([e]) => `<${e} fill="none" stroke="${INK}" stroke-width="12"/><${e} fill="none" stroke="#bfe6ff" stroke-width="6"/><${e} fill="#000" fill-opacity="0"/>`).join('')}</g>
      <path id="z_sp" d="${spiral(318, 258)}" fill="none"/><path id="z_hn" d="M330 238 C356 232 380 214 398 200" fill="none"/>
      <g id="z_waves" pointer-events="none"></g><g id="z_od" pointer-events="none"></g>
      <g pointer-events="none" transform="translate(14 24)"><path d="M10 26 V4 L26 0 V22" stroke="${INK}" stroke-width="3" fill="none"/><circle cx="6" cy="27" r="5" fill="${INK}"/><circle cx="22" cy="23" r="5" fill="${INK}"/></g>
      ${label(396, 180, 'zum Gehirn', 'end')}${label(140, 392, 'zum Hals')}`,
    init(s) {
      s.f = dots('z_od', 'z_sp', 4, 4, '#ffffff'); s.n = dots('z_od', 'z_hn', 2, 5, '#fff59d'); s.t = 0;
      const g = Z('z_waves'); s.w = [];
      for (let i = 0; i < 3; i++) { const e = document.createElementNS(NS, 'path'); e.setAttribute('d', 'M0 -16 Q10 0 0 16'); e.setAttribute('stroke', '#7c5cff'); e.setAttribute('stroke-width', 4); e.setAttribute('fill', 'none'); e.setAttribute('stroke-linecap', 'round'); g.appendChild(e); s.w.push({ e, k: i }); }
    },
    tick(s, dt) {
      s.t += dt;
      for (const w of s.w) { const f = (s.t * .45 + w.k / 3) % 1; w.e.setAttribute('transform', `translate(${20 + f * 170} 196)`); w.e.setAttribute('opacity', f < .85 ? 1 : (1 - f) / .15); }
      const v = Math.sin(s.t * 30) * .5; ctr(Z('z_drum'), 198, 196, 1 + v * .5, 1);
      Z('z_oss').setAttribute('transform', `rotate(${Math.sin(s.t * 30) * 2} 222 170)`);
      moveDots(s.f, (s.t * .2) % 1); moveDots(s.n, s.t * .6);
    }
  };


  // ---------------- MUSKEL (Arm) ----------------
  const BONE = '#fbf3dc';
  const rot = (x, y, cx, cy, a) => { const c = Math.cos(a), s = Math.sin(a), dx = x - cx, dy = y - cy; return [cx + dx * c - dy * s, cy + dx * s + dy * c]; };
  const muskel = {
    n: 'Der Muskel von innen', c: '#ffe3e1',
    intro: 'Schau, so bewegt sich dein Arm! Der Bizeps zieht sich zusammen und wird dick, dann beugt sich der Arm. Unten siehst du, wie ein Muskel innen aussieht: lauter dünne Fasern.',
    parts: {
      bizeps: { n: 'Der Bizeps', f: 'Der Bizeps sitzt oben am Oberarm. Wenn er sich zusammenzieht, wird er kurz und dick, und dein Arm beugt sich.' },
      trizeps: { n: 'Der Trizeps', f: 'Der Trizeps sitzt unten am Oberarm. Er streckt den Arm wieder. Muskeln können nur ziehen, nicht schieben. Darum arbeiten sie immer zu zweit.' },
      sehne: { n: 'Die Sehnen', f: 'Sehnen sind wie starke Seile. Sie halten die Muskeln an den Knochen fest.' },
      knochen: { n: 'Die Armknochen', f: 'Die Muskeln ziehen an den Knochen. So bewegt sich dein Arm.' },
      gelenk: { n: 'Der Ellbogen', f: 'Der Ellbogen ist ein Gelenk. Dort kann sich dein Arm knicken, wie ein Scharnier an einer Tür.' },
      fasern: { n: 'Die Muskelfasern', f: 'Ein Muskel besteht aus ganz vielen dünnen Fasern, wie ein Bündel Spaghetti. Wenn du trainierst, werden die Fasern dicker und du wirst stärker.' },
      nerv: { n: 'Der Nerv', f: 'Über den Nerv schickt dein Gehirn den Befehl: Zieh dich zusammen! Und sofort spannt sich der Muskel an.' }
    },
    svg: () => `<path d="M10 248 H390" stroke="${INK}" stroke-width="2" stroke-dasharray="6 6" opacity=".25"/>
      ${tube('M150 0 C150 60 140 120 136 156', 5, '#f5c542', 'nerv')}<path id="z_mnp" d="M150 0 C150 60 140 120 136 156" fill="none"/>
      ${tube('M48 200 L222 210', 20, BONE, 'knochen')}
      <circle cx="40" cy="198" r="20" fill="${BONE}" stroke="${INK}" stroke-width="4" data-z="knochen"/>
      <g id="z_fa">${tube('M232 212 L360 212', 16, BONE, 'knochen')}${tube('M232 224 L356 222', 9, BONE, 'knochen')}
        <circle cx="376" cy="216" r="20" fill="#f6c9a3" stroke="${INK}" stroke-width="4" data-z="knochen"/></g>
      <g data-z="sehne"><path id="z_st1" d="" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path id="z_st1b" d="" stroke="#fff6e0" stroke-width="5" stroke-linecap="round"/>
        <path id="z_st2" d="" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path id="z_st2b" d="" stroke="#fff6e0" stroke-width="5" stroke-linecap="round"/>
        <path d="M62 184 L90 176" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M62 184 L90 176" stroke="#fff6e0" stroke-width="5" stroke-linecap="round"/>
        <path d="M62 214 L88 226" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M62 214 L88 226" stroke="#fff6e0" stroke-width="5" stroke-linecap="round"/>
        <path id="z_sth" d="" stroke="#000" stroke-opacity="0" stroke-width="22"/><path id="z_sth2" d="" stroke="#000" stroke-opacity="0" stroke-width="22"/></g>
      <g data-z="bizeps"><ellipse id="z_bi" cx="150" cy="172" rx="66" ry="20" fill="${MUSC}" stroke="${INK}" stroke-width="4"/><path id="z_bil" d="M100 172 H200" stroke="#f3a09d" stroke-width="3" stroke-linecap="round"/></g>
      <g data-z="trizeps"><ellipse id="z_tri" cx="150" cy="232" rx="66" ry="16" fill="#c9443f" stroke="${INK}" stroke-width="4"/><path d="M104 232 H196" stroke="#e98783" stroke-width="3" stroke-linecap="round"/></g>
      <circle cx="226" cy="212" r="15" fill="#cfe9ff" stroke="${INK}" stroke-width="4" data-z="gelenk"/>
      <g id="z_md" pointer-events="none"></g>
      <path d="M120 186 L60 276 M180 186 L340 276" stroke="${INK}" stroke-width="2" stroke-dasharray="5 5" opacity=".45" pointer-events="none"/>
      <g id="z_fib" data-z="fasern"><rect x="40" y="276" width="320" height="104" rx="52" fill="${MUSC}" stroke="${INK}" stroke-width="4"/>
        ${[0, 1, 2, 3, 4].map(i => `<rect x="${64 + (i % 2) * 8}" y="${290 + i * 16}" width="${264 - (i % 2) * 16}" height="12" rx="6" fill="#f08a86" stroke="#a8322e" stroke-width="2"/>`).join('')}</g>
      ${label(200, 396, 'Muskelfasern')}${label(158, 22, 'vom Gehirn', 'start')}`,
    init(s) { s.t = 0; s.n = dots('z_md', 'z_mnp', 2, 5, '#fff59d'); },
    tick(s, dt) {
      s.t += dt; const k = (1 - Math.cos(s.t * 2.1)) / 2, a = -lerp(8, 100, k) * Math.PI / 180;
      Z('z_fa').setAttribute('transform', `rotate(${a * 180 / Math.PI} 226 212)`);
      Z('z_bi').setAttribute('rx', lerp(66, 50, k)); Z('z_bi').setAttribute('ry', lerp(18, 32, k)); Z('z_bi').setAttribute('cy', lerp(174, 162, k)); Z('z_bi').setAttribute('cx', lerp(150, 140, k));
      Z('z_bil').setAttribute('d', `M${lerp(100, 104, k)} ${lerp(174, 162, k)} H${lerp(200, 176, k)}`);
      Z('z_tri').setAttribute('ry', lerp(18, 11, k));
      const bx = lerp(216, 190, k), by = lerp(174, 162, k), [px, py] = rot(262, 202, 226, 212, a);
      const d1 = `M${bx} ${by} L${px.toFixed(1)} ${py.toFixed(1)}`;['z_st1', 'z_st1b', 'z_sth'].forEach(i => Z(i).setAttribute('d', d1));
      const [ox, oy] = rot(214, 228, 226, 212, a), d2 = `M212 236 L${ox.toFixed(1)} ${oy.toFixed(1)}`;['z_st2', 'z_st2b', 'z_sth2'].forEach(i => Z(i).setAttribute('d', d2));
      ctr(Z('z_fib'), 200, 328, lerp(1, .86, k), lerp(1, 1.12, k));
      moveDots(s.n, s.t * .6);
    }
  };

  // ---------------- KNOCHEN ----------------
  const BONEO = 'M150 300 L150 110 C150 96 110 96 108 70 C106 40 140 24 170 30 C185 33 192 40 200 40 C210 40 220 30 240 28 C276 26 296 50 290 76 C286 98 250 100 250 112 L250 296 C250 312 282 312 290 336 C298 364 270 382 244 376 C228 372 214 362 200 362 C186 362 172 372 156 376 C130 382 102 364 110 336 C118 312 150 312 150 300 Z';
  const holes = (cx, cy, rx, ry) => { let o = ''; for (let i = 0; i < 26; i++) { const a = i * 2.4, r = Math.sqrt((i + .5) / 26); o += `<circle cx="${(cx + Math.cos(a) * r * rx * .86).toFixed(1)}" cy="${(cy + Math.sin(a) * r * ry * .8).toFixed(1)}" r="${4 + (i % 3)}" fill="#e7c27e"/>`; } return o; };
  const knochen = {
    n: 'Der Knochen von innen', c: '#f6eedb',
    intro: 'So sieht ein Knochen aufgeschnitten aus. Außen ist er hart, an den Enden wie ein Schwamm, und in der Mitte steckt das Knochenmark. Dort entsteht dein Blut!',
    parts: {
      knochenhaut: { n: 'Die Knochenhaut', f: 'Die Knochenhaut liegt außen um den Knochen. Sie hat Nerven. Darum tut es so weh, wenn du dich am Schienbein stößt.' },
      hart: { n: 'Der harte Knochen', f: 'Außen ist der Knochen ganz hart und fest. Er ist stärker als Beton, aber trotzdem leicht.' },
      schwamm: { n: 'Der Schwammknochen', f: 'An den Enden sieht der Knochen innen aus wie ein Schwamm, mit vielen kleinen Löchern. So ist er stabil und trotzdem nicht so schwer.' },
      mark: { n: 'Das Knochenmark', f: 'Im Knochenmark entstehen jeden Tag ganz viele neue Blutkörperchen. Schau, wie sie ins Blut wandern!' },
      ader: { n: 'Die Ader', f: 'Auch Knochen leben und brauchen Blut. Durch diese Ader kommen die neuen Blutkörperchen aus dem Knochen heraus.' },
      knorpel: { n: 'Der Knorpel', f: 'An den Enden ist der Knochen mit Knorpel überzogen. Der ist glatt und glitschig, damit die Gelenke gut gleiten.' }
    },
    svg: () => `<path d="${BONEO}" fill="none" stroke="${INK}" stroke-width="20" stroke-linejoin="round"/>
      <path d="${BONEO}" fill="none" stroke="#f4a6a6" stroke-width="13" stroke-linejoin="round" data-z="knochenhaut"/>
      <path d="${BONEO}" fill="${BONE}" data-z="hart"/>
      <g data-z="schwamm"><ellipse cx="200" cy="72" rx="70" ry="25" fill="#f3dca8"/>${holes(200, 72, 70, 25)}<ellipse cx="200" cy="336" rx="70" ry="21" fill="#f3dca8"/>${holes(200, 336, 70, 21)}</g>
      ${tube('M226 206 C280 206 330 190 400 194', 12, RED, 'ader')}<path id="z_kv" d="M200 206 C280 206 330 190 404 194" fill="none"/>
      <rect x="174" y="110" width="52" height="190" rx="24" fill="#ff9f8a" stroke="${INK}" stroke-width="3" data-z="mark"/>
      <g id="z_kc" pointer-events="none"></g><g id="z_kd" pointer-events="none"></g>
      <g data-z="knorpel"><path d="M110 60 C108 38 140 24 170 30 C185 33 192 40 200 40 C210 40 220 30 240 28 C276 26 296 50 290 70" fill="none" stroke="#bfe6ff" stroke-width="9" stroke-linecap="round"/>
        <path d="M110 346 C108 368 132 382 156 376 C172 372 186 362 200 362 C214 362 228 372 244 376 C270 382 294 366 290 346" fill="none" stroke="#bfe6ff" stroke-width="9" stroke-linecap="round"/></g>
      ${label(396, 182, 'ins Blut', 'end')}${label(8, 210, 'Knochenmark', 'start')}<path d="M118 204 L170 204" stroke="${INK}" stroke-width="2" pointer-events="none"/>`,
    init(s) {
      s.t = 0; const g = Z('z_kc'); s.c = [];
      for (let i = 0; i < 9; i++) { const w = i % 3 === 2, e = document.createElementNS(NS, w ? 'circle' : 'ellipse'); if (w) e.setAttribute('r', 7); else { e.setAttribute('rx', 7); e.setAttribute('ry', 5); } e.setAttribute('fill', w ? '#f1ecff' : '#e63946'); e.setAttribute('stroke', INK); e.setAttribute('stroke-width', 1.5); g.appendChild(e); s.c.push({ e, k: i }); }
      s.r = dots('z_kd', 'z_kv', 4, 6, '#e63946');
    },
    tick(s, dt) {
      s.t += dt;
      for (const c of s.c) { const y = 128 + ((s.t * 14 + c.k * 19) % 160), x = 200 + Math.sin(s.t * 1.3 + c.k * 2) * 12; c.e.setAttribute('cx', x); c.e.setAttribute('cy', y); }
      moveDots(s.r, s.t * .15);
    }
  };

  // ---------------- KNIEGELENK ----------------
  const gelenk = {
    n: 'Das Knie von innen', c: '#e8f3ff',
    intro: 'Das ist dein Knie, von der Seite aufgeschnitten. Hier treffen sich der Oberschenkelknochen und das Schienbein. Schau, wie es sich beugt!',
    parts: {
      oberschenkel: { n: 'Der Oberschenkelknochen', f: 'Das ist der längste Knochen in deinem Körper. Unten ist er rund, damit er gut über das Schienbein rollen kann.' },
      schienbein: { n: 'Das Schienbein', f: 'Das Schienbein trägt dein ganzes Gewicht. Oben ist es flach wie ein Teller.' },
      kniescheibe: { n: 'Die Kniescheibe', f: 'Die Kniescheibe ist ein kleiner Knochen vorne am Knie. Sie schützt dein Knie wie ein Schild.' },
      knorpel: { n: 'Der Knorpel', f: 'Der Knorpel ist glatt und glitschig, wie Eis. So reiben die Knochen nicht aneinander und das Knie quietscht nicht.' },
      baender: { n: 'Die Kreuzbänder', f: 'Diese Bänder kreuzen sich mitten im Knie. Sie halten die Knochen fest zusammen, damit nichts verrutscht.' },
      kapsel: { n: 'Die Gelenkkapsel', f: 'Um das Knie ist eine Hülle mit ein bisschen Flüssigkeit darin. Die ist wie Öl für eine Tür.' },
      sehne: { n: 'Die Sehnen', f: 'Die Sehnen verbinden den großen Oberschenkelmuskel über die Kniescheibe mit dem Schienbein. Damit streckst du dein Bein.' }
    },
    svg: () => `<ellipse cx="200" cy="206" rx="78" ry="62" fill="#bfe6ff" fill-opacity=".7" stroke="${INK}" stroke-width="3" stroke-dasharray="8 6" data-z="kapsel"/>
      <g id="z_tib"><path d="M156 226 L244 226 L236 252 L220 258 L220 404 L180 404 L180 258 L164 252 Z" fill="${BONE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round" data-z="schienbein"/>
        <rect x="158" y="218" width="84" height="10" rx="5" fill="#9fd4ff" stroke="${INK}" stroke-width="2.5" data-z="knorpel"/>
        <g data-z="baender"><path d="M184 196 L214 226 M216 196 L186 226" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M184 196 L214 226 M216 196 L186 226" stroke="#ff9f43" stroke-width="6" stroke-linecap="round"/></g></g>
      <g data-z="oberschenkel"><path d="M172 0 L228 0 L228 150 C246 162 246 214 214 220 L186 220 C150 214 152 162 172 150 Z" fill="${BONE}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>
      <path d="M160 190 C162 214 176 220 186 220 L214 220 C232 218 242 206 241 188" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round" data-z="knorpel"/>
      <path d="M160 190 C162 214 176 220 186 220 L214 220 C232 218 242 206 241 188" fill="none" stroke="#9fd4ff" stroke-width="6" stroke-linecap="round" data-z="knorpel"/>
      <path d="M232 10 C252 60 262 110 262 150" fill="none" stroke="${MUSC}" stroke-width="22" stroke-linecap="round" pointer-events="none" opacity=".85"/>
      <g data-z="sehne"><path id="z_ks1" d="" stroke="${INK}" stroke-width="11" stroke-linecap="round" fill="none"/><path id="z_ks1b" d="" stroke="#fff6e0" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path id="z_ks2" d="" stroke="${INK}" stroke-width="11" stroke-linecap="round" fill="none"/><path id="z_ks2b" d="" stroke="#fff6e0" stroke-width="6" stroke-linecap="round" fill="none"/></g>
      <ellipse id="z_pat" cx="262" cy="196" rx="13" ry="24" fill="${BONE}" stroke="${INK}" stroke-width="4" data-z="kniescheibe"/>
      ${label(396, 30, 'Oberschenkel', 'end')}${label(396, 390, 'Schienbein', 'end')}${label(260, 20, 'Muskel', 'end')}`,
    init(s) { s.t = 0; },
    tick(s, dt) {
      s.t += dt; const k = (1 - Math.cos(s.t * 1.3)) / 2, deg = lerp(0, 58, k), a = deg * Math.PI / 180;
      Z('z_tib').setAttribute('transform', `rotate(${deg} 200 206)`);
      const [tx, ty] = rot(224, 266, 200, 206, a), px = lerp(262, 252, k), py = lerp(196, 214, k);
      Z('z_pat').setAttribute('cx', px); Z('z_pat').setAttribute('cy', py); Z('z_pat').setAttribute('transform', `rotate(${deg * .5} ${px} ${py})`);
      const d1 = `M262 140 Q${px + 8} ${py - 40} ${px} ${py - 18}`, d2 = `M${px} ${py + 18} Q${(px + tx) / 2 + 8} ${(py + ty) / 2} ${tx.toFixed(1)} ${ty.toFixed(1)}`;
      Z('z_ks1').setAttribute('d', d1); Z('z_ks1b').setAttribute('d', d1); Z('z_ks2').setAttribute('d', d2); Z('z_ks2b').setAttribute('d', d2);
    }
  };

  // ---------------- BLUT ----------------
  const blut = {
    n: 'Das Blut von nahem', c: '#ffe3e6',
    intro: 'Wir schauen ganz nah in eine Ader hinein. Im Blut schwimmen rote Blutkörperchen, weiße Blutkörperchen und Blutplättchen. Schau, das weiße Blutkörperchen jagt einen Keim!',
    parts: {
      rote: { n: 'Die roten Blutkörperchen', f: 'Die roten Blutkörperchen tragen den Sauerstoff aus der Lunge zu jedem Teil von deinem Körper. Davon hast du ganz, ganz viele.' },
      weisse: { n: 'Das weiße Blutkörperchen', f: 'Weiße Blutkörperchen sind die Polizei in deinem Körper. Sie jagen Keime und fressen sie auf, damit du nicht krank wirst.' },
      keim: { n: 'Der Keim', f: 'Keime sind winzig klein und können dich krank machen. Aber die weißen Blutkörperchen passen gut auf!' },
      plaettchen: { n: 'Die Blutplättchen', f: 'Wenn du dich verletzt, kommen die Blutplättchen und kleben sich zusammen. So machen sie die Wunde dicht. Daraus wird dann Schorf.' },
      plasma: { n: 'Das Blutplasma', f: 'Mehr als die Hälfte vom Blut ist eine gelbliche Flüssigkeit. Sie heißt Plasma. Darin schwimmen die Blutkörperchen.' },
      wand: { n: 'Die Aderwand', f: 'Die Aderwand ist wie ein Schlauch. Sie hält das Blut drin, damit es im Kreis durch deinen Körper fließen kann.' }
    },
    svg: () => `<rect x="0" y="0" width="400" height="400" fill="#f9c7c7" data-z="wand"/>
      <rect x="0" y="80" width="400" height="250" fill="#fff0c2" data-z="plasma"/>
      <path d="M0 80 H262 M318 80 H400 M0 330 H400" stroke="${INK}" stroke-width="4"/>
      <g data-z="wand">${Array.from({ length: 10 }, (_, i) => `<ellipse cx="${20 + i * 40}" cy="56" rx="16" ry="9" fill="#f2a3a3"/><ellipse cx="${40 + i * 40}" cy="356" rx="16" ry="9" fill="#f2a3a3"/>`).join('')}</g>
      <path d="M262 80 L272 40 L290 70 L304 30 L318 80" fill="#fff0c2" stroke="${INK}" stroke-width="3" stroke-linejoin="round" pointer-events="none"/>
      <g data-z="plaettchen"><circle cx="290" cy="74" r="30" fill="#000" fill-opacity="0"/>${[[276, 74], [290, 66], [304, 76], [284, 84], [298, 88], [292, 52]].map(([x, y], i) => `<path d="M${x - 7} ${y} L${x - 2} ${y - 6} L${x + 7} ${y - 3} L${x + 5} ${y + 5} L${x - 4} ${y + 6} Z" fill="#ffb347" stroke="${INK}" stroke-width="2"/>`).join('')}</g>
      <g id="z_bl"></g>
      ${label(290, 22, 'Wunde')}`,
    init(s) {
      s.t = 0; const g = Z('z_bl'); s.r = []; s.p = [];
      const mk = (tag, at) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); return e; };
      for (let i = 0; i < 9; i++) {
        const e = mk('g', { 'data-z': 'rote' });
        e.appendChild(mk('ellipse', { rx: 24, ry: 15, fill: '#e63946', stroke: INK, 'stroke-width': 3 }));
        e.appendChild(mk('ellipse', { rx: 11, ry: 6, fill: '#c62835' }));
        g.appendChild(e); s.r.push({ e, x: i * 50, y: 110 + ((i * 73) % 190), k: i });
      }
      for (let i = 0; i < 3; i++) { const e = mk('path', { d: 'M-7 0 L-2 -6 L7 -3 L5 5 L-4 6 Z', fill: '#ffb347', stroke: INK, 'stroke-width': 2, 'data-z': 'plaettchen' }); g.appendChild(e); s.p.push({ e, k: i }); }
      s.g = mk('g', { 'data-z': 'keim' });
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; s.g.appendChild(mk('path', { d: `M${Math.cos(a) * 12} ${Math.sin(a) * 9} L${Math.cos(a) * 20} ${Math.sin(a) * 15}`, stroke: INK, 'stroke-width': 3, 'stroke-linecap': 'round' })); }
      s.g.appendChild(mk('ellipse', { rx: 15, ry: 11, fill: '#7ed957', stroke: INK, 'stroke-width': 3 }));
      s.g.appendChild(mk('circle', { cx: -4, cy: -2, r: 2.5, fill: INK })); s.g.appendChild(mk('circle', { cx: 5, cy: -2, r: 2.5, fill: INK }));
      g.appendChild(s.g);
      s.w = mk('g', { 'data-z': 'weisse' });
      s.w.appendChild(mk('path', { d: 'M-34 -4 C-36 -28 -10 -38 6 -32 C30 -34 40 -10 34 6 C38 28 12 38 -6 32 C-30 36 -40 16 -34 -4Z', fill: '#f1ecff', stroke: INK, 'stroke-width': 3.5 }));
      s.w.appendChild(mk('path', { d: 'M-14 -8 C-18 -18 -4 -20 -2 -12 C2 -20 16 -16 12 -6 C20 0 12 14 2 8 C-4 16 -18 10 -12 2 C-20 -2 -18 -8 -14 -8Z', fill: '#a78bfa', stroke: INK, 'stroke-width': 2 }));
      g.appendChild(s.w);
      s.gx = 80; s.gy = 250; s.gs = 1; s.wx = -60; s.wy = 150; s.eat = 0;
    },
    tick(s, dt, api) {
      s.t += dt;
      for (const r of s.r) { r.x += dt * 38; if (r.x > 430) r.x -= 470; const y = r.y + Math.sin(s.t * 1.5 + r.k) * 8; r.e.setAttribute('transform', `translate(${r.x} ${y}) rotate(${Math.sin(s.t + r.k * 1.7) * 25})`); }
      for (const p of s.p) { const f = (s.t * .12 + p.k / 3) % 1, x = lerp(20, 290, f), y = lerp(200 + p.k * 30, 84, f * f); p.e.setAttribute('transform', `translate(${x} ${y}) rotate(${s.t * 90 + p.k * 50})`); p.e.setAttribute('opacity', f < .9 ? 1 : (1 - f) * 10); }
      if (s.eat > 0) { s.eat -= dt; s.gs = Math.max(0, s.gs - dt * 1.2); if (s.eat <= 0) { s.gx = -30; s.gy = 140 + Math.random() * 140; s.gs = 1; s.wx = -120; } }
      else { s.gx += dt * 22; s.gy += Math.sin(s.t * 2) * dt * 30; if (s.gx > 420) { s.gx = -30; s.wx = -120; } }
      const dx = s.gx - s.wx, dy = s.gy - s.wy, L = Math.hypot(dx, dy) || 1, v = s.eat > 0 ? 0 : 46;
      if (L > 20) { s.wx += dx / L * v * dt; s.wy += dy / L * v * dt; } else if (s.eat <= 0) { s.eat = 2.2; if (api && api.sel === 'weisse') api.say('Mampf! Keim aufgefressen!'); }
      s.wy = Math.max(118, Math.min(292, s.wy));
      const sq = 1 + Math.sin(s.t * 4) * .06;
      s.w.setAttribute('transform', `translate(${s.wx} ${s.wy}) scale(${sq} ${2 - sq})`);
      s.g.setAttribute('transform', `translate(${s.gx} ${s.gy}) scale(${s.gs}) rotate(${Math.sin(s.t * 3) * 12})`); s.g.setAttribute('opacity', s.gs > .05 ? 1 : 0);
    }
  };

  // ---------------- NERVENZELLE ----------------
  const NAX = 'M124 200 C170 200 200 196 230 200 C260 204 290 200 316 200';
  const nerv = {
    n: 'Die Nervenzelle', c: '#fff6d6',
    intro: 'Das ist eine Nervenzelle, ganz stark vergrößert. Dein Körper hat Milliarden davon! Sie schicken blitzschnell Nachrichten weiter, von einer Zelle zur nächsten. Schau, wie die Nachricht durchsaust!',
    parts: {
      dendriten: { n: 'Die Dendriten', f: 'Die Dendriten sind wie kleine Äste. Mit ihnen fängt die Nervenzelle Nachrichten auf.' },
      zellkoerper: { n: 'Der Zellkörper', f: 'Der Zellkörper ist die Mitte der Nervenzelle. Hier wird entschieden: Schick ich die Nachricht weiter?' },
      kern: { n: 'Der Zellkern', f: 'Im Zellkern steht der Bauplan für die ganze Zelle.' },
      axon: { n: 'Die Leitung', f: 'Durch diese lange Leitung saust die Nachricht wie ein Blitz. Manche Leitungen sind so lang wie dein ganzes Bein!' },
      huelle: { n: 'Die Schutzhülle', f: 'Die Leitung ist mit Polstern umwickelt, wie ein Kabel. Damit springt die Nachricht noch schneller weiter.' },
      endknopf: { n: 'Die Endknöpfchen', f: 'Am Ende springen winzige Botenstoffe hinüber zur nächsten Zelle. So geht die Nachricht weiter.' },
      naechste: { n: 'Die nächste Zelle', f: 'Die nächste Zelle bekommt die Nachricht und schickt sie weiter, bis sie beim Gehirn ankommt oder bei einem Muskel.' }
    },
    svg: () => `<g data-z="dendriten">${['M70 182 C50 160 40 130 46 96', 'M50 128 C30 120 22 110 16 92', 'M62 214 C40 236 34 270 44 306', 'M42 262 C24 268 14 284 8 300', 'M60 198 C40 196 20 204 4 196', 'M92 168 C96 140 92 110 104 80', 'M98 116 C110 104 124 100 132 88', 'M94 232 C100 260 110 290 108 320']
      .map(d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#c9b6ff" stroke-width="7" stroke-linecap="round"/>`).join('')}</g>
      ${tube(NAX, 10, '#c9b6ff', 'axon')}
      <g data-z="huelle">${[150, 192, 234, 276].map(x => `<rect x="${x}" y="186" width="34" height="28" rx="14" fill="#fffdf4" stroke="${INK}" stroke-width="3"/>`).join('')}</g>
      <g data-z="endknopf">${['M316 200 C330 190 336 170 348 156', 'M316 200 L352 200', 'M316 200 C330 210 336 230 348 244'].map(d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#c9b6ff" stroke-width="5" stroke-linecap="round"/>`).join('')}
        ${[[350, 154], [354, 200], [350, 246]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#c9b6ff" stroke="${INK}" stroke-width="3"/>`).join('')}</g>
      <g data-z="naechste"><path d="M374 120 C392 140 386 180 384 200 C386 220 392 260 374 290 L404 290 L404 120 Z" fill="#9fe2bf" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/></g>
      <g data-z="zellkoerper"><path d="M90 160 C110 158 128 180 126 200 C128 222 108 242 88 238 C66 240 52 220 54 200 C52 178 70 160 90 160Z" fill="#c9b6ff" stroke="${INK}" stroke-width="4"/></g>
      <circle cx="90" cy="200" r="15" fill="#7c5cff" stroke="${INK}" stroke-width="3" data-z="kern"/>
      <path id="z_np" d="M12 300 C24 270 40 250 62 214 C80 200 100 200 124 200 C170 200 200 196 230 200 C260 204 290 200 316 200 C330 200 340 200 352 200" fill="none"/>
      <g id="z_nf" pointer-events="none"></g>
      ${label(200, 150, 'Nachricht')}<path d="M170 160 L230 160 M222 154 L230 160 L222 166" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round" pointer-events="none"/>`,
    init(s) {
      s.t = 0; const g = Z('z_nf'), p = Z('z_np'); s.L = p.getTotalLength(); s.p = p;
      const mk = (tag, at) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); g.appendChild(e); return e; };
      s.glow = mk('circle', { r: 16, fill: '#fff59d', opacity: .6 });
      s.spark = mk('path', { d: 'M3 -12 L-6 2 L0 2 L-3 12 L7 -3 L1 -3 Z', fill: '#ffd23f', stroke: INK, 'stroke-width': 2, 'stroke-linejoin': 'round' });
      s.m = Array.from({ length: 6 }, () => mk('circle', { r: 3.5, fill: '#ff7eb6', stroke: INK, 'stroke-width': 1 }));
      s.flash = mk('path', { d: 'M374 120 C392 140 386 180 384 200 C386 220 392 260 374 290', fill: 'none', stroke: '#fff59d', 'stroke-width': 8, opacity: 0 });
    },
    tick(s, dt) {
      s.t += dt; const per = 3, f = (s.t % per) / per, run = Math.min(1, f / .62);
      const q = s.p.getPointAtLength(run * s.L);
      s.spark.setAttribute('transform', `translate(${q.x} ${q.y})`); s.glow.setAttribute('cx', q.x); s.glow.setAttribute('cy', q.y);
      const on = f < .62; s.spark.setAttribute('opacity', on ? 1 : 0); s.glow.setAttribute('opacity', on ? .6 : 0);
      const j = f > .6 && f < .9 ? (f - .6) / .3 : -1;
      s.m.forEach((c, i) => { const ys = [154, 200, 246][i % 3], dy = (i < 3 ? -4 : 5); c.setAttribute('cx', 358 + j * 22 + (i < 3 ? 0 : 4)); c.setAttribute('cy', ys + dy); c.setAttribute('opacity', j >= 0 ? 1 : 0); });
      s.flash.setAttribute('opacity', f > .85 ? Math.max(0, 1 - (f - .85) / .15) : 0);
    }
  };


  // ---------------- MUND ----------------
  const tooth = (x, y, w, h, up, z, id) => { const t = up ? y : y + h, b = up ? y + h : y, r = 8;
    return `<path${id ? ` id="${id}"` : ''} d="M${x} ${t} L${x + w} ${t} L${x + w} ${b - (up ? r : -r)} Q${x + w} ${b} ${x + w - r} ${b} L${x + r} ${b} Q${x} ${b} ${x} ${b - (up ? r : -r)} Z" fill="#fffdf4" stroke="${INK}" stroke-width="3" data-z="${z}"/>`; };
  const fang = (x, y, up) => { const t = up ? y : y + 36, p = up ? y + 40 : y - 4; return `<path d="M${x} ${t} L${x + 28} ${t} L${x + 24} ${(t + p) / 2} L${x + 14} ${p} L${x + 4} ${(t + p) / 2} Z" fill="#fffdf4" stroke="${INK}" stroke-width="3" stroke-linejoin="round" data-z="eck"/>`; };
  const mund = {
    n: 'Der Mund von innen', c: '#ffe0e4',
    intro: 'Mach mal den Mund ganz weit auf! So sieht er von innen aus: oben und unten die Zähne, in der Mitte die Zunge und hinten das Zäpfchen.',
    parts: {
      lippen: { n: 'Die Lippen', f: 'Die Lippen sind ganz empfindlich. Damit kannst du pusten, pfeifen und Küsschen geben.' },
      schneide: { n: 'Die Schneidezähne', f: 'Mit den Schneidezähnen vorne beißt du ab, zum Beispiel ein Stück vom Apfel.' },
      eck: { n: 'Die Eckzähne', f: 'Die Eckzähne sind spitz. Damit kannst du gut festhalten und abreißen.' },
      backen: { n: 'Die Backenzähne', f: 'Die Backenzähne hinten sind breit. Damit zermahlst du das Essen zu Brei.' },
      wackel: { n: 'Der Wackelzahn', f: 'Das ist ein Wackelzahn! Mit ungefähr sechs Jahren fallen die Milchzähne aus. Darunter wächst schon ein großer Zahn, der bleibt dein ganzes Leben.' },
      zunge: { n: 'Die Zunge', f: 'Die Zunge ist ein starker Muskel. Sie schiebt das Essen hin und her und hilft dir beim Sprechen.' },
      knospen: { n: 'Die Geschmacksknospen', f: 'Auf der Zunge sitzen tausende Geschmacksknospen. Damit schmeckst du süß, sauer, salzig und bitter.' },
      gaumen: { n: 'Der Gaumen', f: 'Der Gaumen ist das Dach von deinem Mund. Vorne ist er hart, hinten ist er weich.' },
      zaepfchen: { n: 'Das Zäpfchen', f: 'Das Zäpfchen hängt hinten oben im Mund. Beim Schlucken hilft es, dass kein Essen in die Nase rutscht.' },
      speichel: { n: 'Der Speichel', f: 'Im Mund ist immer Spucke. Sie macht das Essen schön rutschig und fängt schon mit dem Verdauen an.' },
      rachen: { n: 'Der Rachen', f: 'Hinten im Mund geht es in den Hals. Von hier rutscht das Essen in die Speiseröhre.' }
    },
    svg: () => `<ellipse cx="200" cy="200" rx="182" ry="156" fill="#e8737f" stroke="${INK}" stroke-width="5" data-z="lippen"/>
      <ellipse cx="200" cy="200" rx="150" ry="124" fill="#8c2a43" stroke="${INK}" stroke-width="4"/>
      <ellipse cx="200" cy="196" rx="62" ry="52" fill="#4d0f22" data-z="rachen"/>
      <path d="M66 156 C88 96 312 96 334 156 C292 134 108 134 66 156Z" fill="#f08ca0" stroke="${INK}" stroke-width="3" data-z="gaumen"/>
      <path d="M150 126 Q200 116 250 126 M160 138 Q200 130 240 138" stroke="#d96a82" stroke-width="3" fill="none" pointer-events="none"/>
      <path id="z_uv" d="M188 136 C186 166 190 190 200 194 C210 190 214 166 212 136Z" fill="#f08ca0" stroke="${INK}" stroke-width="3" data-z="zaepfchen"/>
      <g id="z_tg" data-z="zunge"><path d="M86 304 C84 232 148 210 200 210 C252 210 316 232 314 304 C270 326 130 326 86 304Z" fill="#ff8fa3" stroke="${INK}" stroke-width="4"/>
        <path d="M200 226 C198 256 200 280 200 300" stroke="#e0627c" stroke-width="4" fill="none" stroke-linecap="round"/>
        <g data-z="knospen">${[[140, 250], [160, 236], [176, 262], [226, 262], [240, 236], [262, 252], [150, 280], [250, 282], [184, 240], [216, 240], [120, 272], [280, 274]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#ffc2cc" stroke="#e0627c" stroke-width="2"/>`).join('')}</g></g>
      <g id="z_sp" data-z="speichel"></g>
      <g>${tooth(150, 84, 24, 38, 1, 'schneide')}${tooth(176, 82, 24, 40, 1, 'schneide')}${tooth(200, 82, 24, 40, 1, 'schneide')}${tooth(226, 84, 24, 38, 1, 'schneide')}
        ${fang(120, 98, 1)}${fang(252, 98, 1)}${tooth(86, 120, 32, 26, 1, 'backen')}${tooth(282, 120, 32, 26, 1, 'backen')}
        ${tooth(152, 278, 22, 34, 0, 'schneide')}${tooth(176, 280, 22, 34, 0, 'wackel', 'z_wz')}${tooth(202, 280, 22, 34, 0, 'schneide')}${tooth(226, 278, 22, 34, 0, 'schneide')}
        ${fang(122, 268, 0)}${fang(250, 268, 0)}${tooth(88, 256, 32, 26, 0, 'backen')}${tooth(280, 256, 32, 26, 0, 'backen')}</g>
      ${label(187, 340, 'Wackelzahn')}`,
    init(s) { s.t = 0; const g = Z('z_sp'); s.d = [[106, 236], [294, 236], [128, 300]].map(([x, y], i) => ({ e: (() => { const e = document.createElementNS(NS, 'path'); e.setAttribute('d', 'M0 -9 C5 -2 7 3 0 7 C-7 3 -5 -2 0 -9Z'); e.setAttribute('fill', '#bfe6ff'); e.setAttribute('stroke', INK); e.setAttribute('stroke-width', 2); g.appendChild(e); return e; })(), x, y, k: i * .33 })); },
    tick(s, dt, api) {
      s.t += dt; Z('z_uv').setAttribute('transform', `rotate(${Math.sin(s.t * 2.2) * 7} 200 136)`);
      Z('z_tg').setAttribute('transform', `translate(0 ${Math.sin(s.t * 1.6) * 4})`);
      const w = api && api.sel === 'wackel' ? 9 : 3; Z('z_wz').setAttribute('transform', `rotate(${Math.sin(s.t * 9) * w} 187 280)`);
      for (const d of s.d) { const f = (s.t * .3 + d.k) % 1; d.e.setAttribute('transform', `translate(${d.x} ${d.y + f * 14}) scale(${.4 + f * .8})`); d.e.setAttribute('opacity', f > .85 ? (1 - f) / .15 : 1); }
    }
  };

  // ---------------- NASE ----------------
  const nase = {
    n: 'Die Nase von innen', c: '#ffe8d6',
    intro: 'Das ist deine Nase von innen, von der Seite aufgeschnitten. Die Luft strömt durch die Nasenlöcher hinein und hinten in den Hals. Der Duft von der Blume steigt nach oben zum Riechfeld.',
    parts: {
      nasenloch: { n: 'Die Nasenlöcher', f: 'Durch die zwei Nasenlöcher strömt die Luft in deine Nase. Meistens atmest du durch ein Nasenloch mehr als durch das andere. Nach ein paar Stunden wechselt es!' },
      haare: { n: 'Die Nasenhaare', f: 'Die Nasenhaare sind wie ein Sieb. Sie fangen Staub und kleine Krümel auf, bevor sie in deine Lunge kommen.' },
      hoehle: { n: 'Die Nasenhöhle', f: 'Die Nasenhöhle ist viel größer, als man denkt. Sie reicht weit nach hinten bis zum Hals.' },
      muscheln: { n: 'Die Nasenmuscheln', f: 'Diese Wülste machen die Luft warm und feucht, bevor sie in die Lunge kommt. Wie eine kleine Heizung!' },
      schleim: { n: 'Der Nasenschleim', f: 'Der Schleim ist klebrig und fängt Staub und Keime. Wenn er trocknet, wird daraus ein Popel!' },
      riech: { n: 'Das Riechfeld', f: 'Ganz oben in der Nase sitzen Millionen Riechzellen. Sie erkennen Gerüche, zum Beispiel Blumen, Pizza oder stinkige Socken.' },
      riechkolben: { n: 'Der Riechkolben', f: 'Der Riechkolben gehört schon zum Gehirn. Er bekommt die Nachrichten von den Riechzellen. Dann weißt du: Mmh, das riecht gut!' },
      gaumen: { n: 'Der Gaumen', f: 'Unten trennt der Gaumen die Nase vom Mund. Darum kannst du gleichzeitig kauen und atmen.' },
      rachen: { n: 'Der Rachen', f: 'Hinten geht die Nase in den Hals über. Von hier strömt die Luft weiter zur Lunge.' }
    },
    svg: () => `<path d="M120 0 C120 60 110 120 80 190 C64 228 46 252 56 264 C66 276 92 272 112 268 C110 288 118 300 128 312 C112 330 112 360 130 372 C122 386 120 400 120 400 L400 400 L400 0 Z" fill="#f6c9a3" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M150 0 L400 0 L400 56 C330 50 260 54 200 60 C180 40 160 20 150 0Z" fill="#ffb3c8" stroke="${INK}" stroke-width="3"/>
      <path d="M128 112 C200 86 300 88 352 104 L352 122 C300 106 200 104 136 130Z" fill="${BONE}" stroke="${INK}" stroke-width="3"/>
      <g data-z="riechkolben"><ellipse cx="262" cy="74" rx="62" ry="13" fill="#f5c542" stroke="${INK}" stroke-width="3"/>${[214, 242, 270, 298].map(x => `<path d="M${x} 84 L${x + 4} 118" stroke="#f5c542" stroke-width="4"/>`).join('')}</g>
      <path d="M96 264 C98 220 116 164 146 134 C210 112 300 116 342 132 L342 296 C260 292 180 292 112 296 C100 290 94 278 96 264Z" fill="#ffc9d2" stroke="${INK}" stroke-width="3" data-z="hoehle"/>
      <path d="M300 292 L342 292 L342 400 L300 400Z" fill="#ffc9d2" data-z="rachen"/><path d="M300 296 L300 400 M342 132 L342 400" stroke="${INK}" stroke-width="3"/>
      <path d="M190 124 C230 112 290 112 330 124" stroke="#f5c542" stroke-width="11" fill="none" stroke-linecap="round" data-z="riech"/>
      <g data-z="muscheln">${[[166, 30], [212, 26], [256, 22]].map(([y, h], i) => `<path d="M342 ${y} C${300 - i * 20} ${y - 10} ${236 - i * 30} ${y - 4} ${214 - i * 30} ${y + h / 2} C${240 - i * 30} ${y + h} ${300 - i * 20} ${y + h} 342 ${y + h}Z" fill="#ff8fa3" stroke="${INK}" stroke-width="3"/>`).join('')}</g>
      <g data-z="schleim">${[[150, 286, 12], [226, 288, 9], [250, 196, 7], [290, 244, 8], [118, 250, 7]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r * 1.4}" ry="${r}" fill="#c9e86b" stroke="${INK}" stroke-width="2"/>`).join('')}</g>
      <path d="M112 296 C180 292 260 292 300 294 L300 310 C260 308 180 308 116 312Z" fill="${BONE}" stroke="${INK}" stroke-width="3" data-z="gaumen"/>
      <ellipse cx="94" cy="272" rx="16" ry="8" fill="#7a1f35" stroke="${INK}" stroke-width="3" data-z="nasenloch"/>
      <g data-z="haare"><path d="M100 266 L110 250 M108 268 L120 254 M90 266 L98 252" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><circle cx="105" cy="258" r="16" fill="#000" fill-opacity="0"/></g>
      <g pointer-events="none" transform="translate(40 330)"><path d="M0 0 L4 60" stroke="#2ec95c" stroke-width="5"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-12" rx="8" ry="13" fill="#ff7eb6" stroke="${INK}" stroke-width="2" transform="rotate(${a})"/>`).join('')}<circle r="7" fill="#ffd23f" stroke="${INK}" stroke-width="2"/></g>
      <path id="z_air" d="M94 276 C130 250 180 234 240 232 C290 230 320 250 322 300 L322 400" fill="none"/>
      <path id="z_duft" d="M50 314 C70 296 90 284 104 268 C150 230 200 170 250 122" fill="none"/><path id="z_rn" d="M262 118 L262 74 C300 70 360 60 400 40" fill="none"/>
      <g id="z_nd" pointer-events="none"></g>
      ${label(300, 30, 'Gehirn')}${label(40, 400, 'Blume')}`,
    init(s) { s.t = 0; s.a = dots('z_nd', 'z_air', 6, 5, '#bfe6ff'); s.f = dots('z_nd', 'z_duft', 3, 5, '#ff7eb6'); s.n = dots('z_nd', 'z_rn', 2, 5, '#fff59d'); },
    tick(s, dt) { s.t += dt; moveDots(s.a, s.t * .2); moveDots(s.f, s.t * .18); moveDots(s.n, s.t * .5); }
  };

  window.KOERPER_DETAILS = { herz, lunge, gehirn, magen, darm, niere, leber, blase, haut, dickdarm, auge, ohr, muskel, knochen, gelenk, blut, nerv, mund, nase };
})();

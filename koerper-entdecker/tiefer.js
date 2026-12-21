// Zoom-Reise: von jeder Innenansicht immer tiefer hinein – Zelle, Zellkern, DNA, Atome, Atomkern, Quarks bis zur Planck-Länge.
(function () {
  const D = window.KOERPER_DETAILS; if (!D) return;
  const INK = '#2a1f3d', NS = 'http://www.w3.org/2000/svg';
  const Z = id => document.getElementById(id);
  const label = (x, y, t, a = 'middle') => `<text x="${x}" y="${y}" class="zl" text-anchor="${a}">${t}</text>`;
  const mk = (g, tag, at) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); g.appendChild(e); return e; };
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  // ---------------- ZELLEN ----------------
  const MEMBRAN = { n: 'Die Zellhaut', f: 'Die Zellhaut umhüllt die Zelle wie eine Seifenblase. Sie passt auf, was hinein und hinaus darf.' };
  const PLASMA = { n: 'Das Zellwasser', f: 'Innen ist die Zelle mit einer Art Wackelpudding gefüllt. Darin schwimmt alles, was die Zelle braucht.' };
  const KERN = { n: 'Der Zellkern', f: 'Der Zellkern ist die Chefzentrale. Darin liegt der Bauplan für deinen ganzen Körper.' };
  const MITO = { n: 'Die Kraftwerke', f: 'Diese Bohnen heißen Mitochondrien. Das sind die Kraftwerke der Zelle. Sie machen aus Essen und Sauerstoff Energie.' };
  const FORM = {
    rund: 'M60 200 C60 110 140 70 210 72 C300 74 350 130 346 205 C342 290 280 335 200 332 C120 330 60 290 60 200Z',
    lang: 'M60 140 H340 C374 140 374 260 340 260 H60 C26 260 26 140 60 140Z',
    stern: 'M200 112 C250 112 290 150 288 200 C290 250 250 288 200 288 C150 290 112 250 112 200 C110 150 150 110 200 112Z',
    saeule: 'M134 70 H266 C276 70 282 76 282 86 V346 C282 356 276 362 266 362 H134 C124 362 118 356 118 346 V86 C118 76 124 70 134 70Z',
    scheibe: 'M50 200 C50 120 120 86 200 86 C280 86 350 120 350 200 C350 280 280 314 200 314 C120 314 50 280 50 200Z'
  };
  const KPOS = { rund: [190, 205, 50], lang: [200, 200, 30], stern: [200, 200, 38], saeule: [200, 290, 34] };
  const MPOS = { rund: [[110, 150, 20], [280, 140, -30], [290, 260, 40], [120, 270, -10]], lang: [[100, 176, 0], [300, 224, 0], [120, 226, 0], [290, 174, 0]],
    stern: [[160, 156, 30], [250, 250, -20]], saeule: [[166, 196, 70], [238, 214, 100], [178, 244, 80]] };
  function zelle(o) {
    const shape = o.form, parts = { membran: MEMBRAN, plasma: o.plasma || PLASMA };
    if (shape !== 'scheibe') { parts.kern = KERN; parts.mito = MITO; }
    parts[o.extra.id] = { n: o.extra.n, f: o.extra.f };
    return {
      n: o.n, c: o.c, intro: o.intro, parts, tiefer: shape === 'scheibe' ? 'haemoglobin' : 'zellkern',
      svg() {
        const P = FORM[shape], col = o.col; let s = '';
        if (shape === 'saeule') s += [-170, 170].map(dx => `<path d="${P}" transform="translate(${dx} 0)" fill="${col}" fill-opacity=".55" stroke="${INK}" stroke-width="4" opacity=".7"/>`).join('');
        if (shape === 'stern') s += `<g data-z="${o.extra.id}">` + [0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3 + .3, x1 = 200 + Math.cos(a) * 80, y1 = 200 + Math.sin(a) * 80, x2 = 200 + Math.cos(a + .25) * 190, y2 = 200 + Math.sin(a + .25) * 190;
          const d = `M${x1.toFixed(0)} ${y1.toFixed(0)} Q${(200 + Math.cos(a - .2) * 150).toFixed(0)} ${(200 + Math.sin(a - .2) * 150).toFixed(0)} ${x2.toFixed(0)} ${y2.toFixed(0)}`;
          return `<path d="${d}" stroke="${INK}" stroke-width="30" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${col}" stroke-width="22" stroke-linecap="round" fill="none"/>`; }).join('') + '</g>';
        s += `<g id="t_cell"><path d="${P}" fill="${col}" data-z="plasma"/>`;
        if (shape === 'lang') s += `<g data-z="${o.extra.id}">` + Array.from({ length: 15 }, (_, i) => `<rect x="${46 + i * 20}" y="146" width="9" height="108" fill="${o.dark}" opacity=".55"/>`).join('') + `<path d="M40 170 H360 M40 200 H360 M40 230 H360" stroke="${o.dark}" stroke-width="3" opacity=".5"/></g>`;
        if (shape === 'scheibe') s += `<ellipse cx="200" cy="200" rx="90" ry="54" fill="${o.dark}" opacity=".45" data-z="plasma"/><g id="t_hb" data-z="${o.extra.id}"></g>`;
        if (shape === 'saeule') {
          if (o.top === 'zotten') s += `<g id="t_top" data-z="${o.extra.id}">` + Array.from({ length: 9 }, (_, i) => `<rect x="${126 + i * 17}" y="34" width="11" height="44" rx="5.5" fill="${col}" stroke="${INK}" stroke-width="3"/>`).join('') + '</g>';
          if (o.top === 'haare') s += `<g id="t_top" data-z="${o.extra.id}">` + [0, 1, 2, 3, 4, 5].map(i => `<path d="M${150 + i * 18} 72 L${150 + i * 18} ${54 - i * 6}" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M${150 + i * 18} 72 L${150 + i * 18} ${54 - i * 6}" stroke="#fff6e0" stroke-width="5" stroke-linecap="round"/>`).join('') + '</g>';
          if (o.top === 'scheiben') s += `<g data-z="${o.extra.id}">` + Array.from({ length: 8 }, (_, i) => `<rect x="138" y="${84 + i * 12}" width="124" height="8" rx="4" fill="${o.dark}" stroke="${INK}" stroke-width="2"/>`).join('') + '</g>';
        }
        s += `<path d="${P}" fill="none" stroke="${INK}" stroke-width="15" data-z="membran"/><path d="${P}" fill="none" stroke="${o.mem || '#ffe08a'}" stroke-width="8" data-z="membran"/>`;
        if (KPOS[shape]) {
          const [kx, ky, kr] = KPOS[shape];
          s += (MPOS[shape] || []).map(([x, y, r], i) => `<g class="t_mito" data-x="${x}" data-y="${y}" data-r="${r}" data-z="mito"><ellipse cx="0" cy="0" rx="26" ry="12" fill="#ff9f6b" stroke="${INK}" stroke-width="3"/><path d="M-16 0 L-10 -6 L-4 6 L2 -6 L8 6 L14 -4" stroke="#c4552a" stroke-width="2.5" fill="none"/></g>`).join('');
          s += `<g data-z="kern"><circle cx="${kx}" cy="${ky}" r="${kr}" fill="#b9a7ff" stroke="${INK}" stroke-width="4"/><circle cx="${kx + kr * .25}" cy="${ky - kr * .2}" r="${kr * .3}" fill="#7c5cff"/>
            <path d="M${kx - kr * .6} ${ky + kr * .2} q${kr * .2} -${kr * .3} ${kr * .4} 0 t${kr * .4} 0" stroke="#7c5cff" stroke-width="3" fill="none"/></g>`;
        }
        s += `</g><g id="t_x" data-z="${o.extra.id}"></g>`;
        if (shape === 'stern') s += label(200, 30, 'Ärmchen');
        return s + (o.lab ? label(...o.lab) : '');
      },
      init(s) {
        s.t = 0; seed = 11; s.m = [...document.querySelectorAll('.t_mito')].map(e => ({ e, x: +e.dataset.x, y: +e.dataset.y, r: +e.dataset.r }));
        s.p = []; const g = Z('t_x');
        if (o.blasen) for (let i = 0; i < 6; i++) s.p.push({ e: mk(g, 'circle', { r: o.blasen.r, fill: o.blasen.c, stroke: INK, 'stroke-width': 2 }), k: i / 6, y: 120 + rnd() * 160 });
        if (o.koerner) for (let i = 0; i < 14; i++) s.p.push({ e: mk(g, 'circle', { r: 5 + rnd() * 3, fill: o.koerner, stroke: INK, 'stroke-width': 1.5 }), x: 110 + rnd() * 190, y: 120 + rnd() * 170, k: rnd() * 6, fl: 1 });
        if (shape === 'scheibe') { const h = Z('t_hb'); for (let i = 0; i < 40; i++) { const a = rnd() * 6.28, r = Math.sqrt(rnd()); s.p.push({ e: mk(h, 'circle', { r: 6, fill: '#8b1020', stroke: INK, 'stroke-width': 1.5 }), x: 200 + Math.cos(a) * r * 135, y: 200 + Math.sin(a) * r * 95, k: rnd() * 6, fl: 1 }); } }
      },
      tick(s, dt) {
        s.t += dt;
        for (const m of s.m) m.e.setAttribute('transform', `translate(${m.x + Math.sin(s.t + m.x) * 5} ${m.y + Math.cos(s.t * 1.3 + m.y) * 4}) rotate(${m.r + Math.sin(s.t * .8 + m.y) * 12})`);
        for (const p of s.p) {
          if (p.fl) { p.e.setAttribute('cx', p.x + Math.sin(s.t * 1.1 + p.k) * 6); p.e.setAttribute('cy', p.y + Math.cos(s.t * .9 + p.k) * 6); }
          else { const f = (s.t * .12 + p.k) % 1; p.e.setAttribute('cx', 20 + f * 360); p.e.setAttribute('cy', p.y + Math.sin(f * 9) * 10); p.e.setAttribute('opacity', f < .1 ? f * 10 : f > .9 ? (1 - f) * 10 : 1); }
        }
        if (shape === 'lang') { const k = (1 - Math.cos(s.t * (o.schnell ? 4.4 : 2))) / 2; Z('t_cell').setAttribute('transform', `translate(200 200) scale(${1 - k * .14} ${1 + k * .08}) translate(-200 -200)`); }
        const top = Z('t_top'); if (top) top.setAttribute('transform', `translate(${200 * 0} 0) skewX(${Math.sin(s.t * (o.top === 'haare' ? 6 : 2)) * (o.top === 'haare' ? 10 : 6)})`), top.style.transformOrigin = '200px 78px';
      }
    };
  }
  const Z_ = {
    zelle_herz: zelle({ form: 'lang', schnell: 1, col: '#ffb3b0', dark: '#c9443f', c: '#ffe0de', n: 'Die Herzmuskelzelle', intro: 'Das Herz ist aus Milliarden winziger Zellen gebaut. Das hier ist eine Herzmuskelzelle. Sie zieht sich bei jedem Herzschlag zusammen. Schau!',
      extra: { id: 'fasern', n: 'Die Muskelfäden', f: 'Diese Fäden ziehen sich bei jedem Herzschlag zusammen. Alle Herzzellen machen das gleichzeitig, und so pumpt das Herz.' } }),
    zelle_muskel: zelle({ form: 'lang', col: '#ffb3b0', dark: '#c9443f', c: '#ffe3e1', n: 'Die Muskelzelle', intro: 'Ein Muskel besteht aus langen Muskelzellen. Sie sind so lang und dünn wie ein Haar. Schau, wie sie sich zusammenzieht!',
      extra: { id: 'fasern', n: 'Die Muskelfäden', f: 'In jeder Muskelzelle liegen lange Fäden. Wenn sie sich ineinanderschieben, wird der Muskel kürzer und zieht.' } }),
    zelle_lunge: zelle({ form: 'rund', col: '#ffd6e0', c: '#ffe6ee', n: 'Die Lungenzelle', blasen: { r: 9, c: '#9fd4ff' }, intro: 'Die Wand der Lungenbläschen ist aus ganz dünnen Zellen gebaut. Hier schlüpft der Sauerstoff aus der Luft hindurch ins Blut.',
      extra: { id: 'sauerstoff', n: 'Der Sauerstoff', f: 'Die blauen Bläschen sind Sauerstoff. Sie wandern durch die dünne Zelle hinüber ins Blut.' } }),
    zelle_nerv: zelle({ form: 'stern', col: '#d9ccff', mem: '#fff59d', c: '#f1ecff', n: 'Die Gehirnzelle', intro: 'Dein Gehirn besteht aus fast hundert Milliarden Nervenzellen. Das hier ist eine davon, ganz nah. Mit ihren Ärmchen hält sie Kontakt zu tausenden anderen Zellen.',
      extra: { id: 'arme', n: 'Die Ärmchen', f: 'Mit ihren vielen Ärmchen ist jede Nervenzelle mit tausenden anderen verbunden. Zusammen denken sie.' } }),
    zelle_knochen: zelle({ form: 'stern', col: '#f3e2b8', c: '#f6eedb', n: 'Die Knochenzelle', intro: 'Mitten im harten Knochen wohnen Knochenzellen in winzigen Höhlen. Sie bauen den Knochen und reparieren ihn, wenn er bricht.',
      extra: { id: 'arme', n: 'Die Ärmchen', f: 'Durch winzige Gänge im Knochen strecken die Knochenzellen ihre Ärmchen aus und halten sich gegenseitig fest.' } }),
    zelle_magen: zelle({ form: 'saeule', top: 'scheiben', col: '#ffd0b5', dark: '#ffe9a8', c: '#ffe7d6', n: 'Die Magenzelle', intro: 'Die Magenwand ist innen mit Zellen gepflastert, die dicht an dicht stehen wie Pflastersteine.',
      extra: { id: 'saft', n: 'Der Magensaft', f: 'Oben sammeln manche Magenzellen sauren Magensaft. Andere machen Schleim, damit sich der Magen nicht selbst verdaut.' } }),
    zelle_darm: zelle({ form: 'saeule', top: 'zotten', col: '#ffc6cf', c: '#ffe3e8', n: 'Die Darmzelle', intro: 'Der Darm ist innen mit Darmzellen bedeckt. Jede Zelle holt sich Nährstoffe aus dem Essensbrei.',
      extra: { id: 'zotten', n: 'Die Mini-Zotten', f: 'Oben hat die Darmzelle ganz viele winzige Fingerchen. Damit kann sie besonders viel Kraft aus dem Essen aufnehmen.' } }),
    zelle_niere: zelle({ form: 'rund', col: '#f2b6a8', c: '#fde3dc', n: 'Die Nierenzelle', blasen: { r: 8, c: '#ffe066' }, intro: 'Die Niere hat Millionen kleiner Filter aus Nierenzellen. Sie prüfen dein Blut ganz genau.',
      extra: { id: 'abfall', n: 'Der Abfall', f: 'Die gelben Tröpfchen sind Abfall aus dem Blut. Die Nierenzelle schickt ihn ins Pipi. Gutes behält sie.' } }),
    zelle_leber: zelle({ form: 'rund', col: '#e8a27e', mem: '#ffd3a8', c: '#fbe2d2', n: 'Die Leberzelle', koerner: '#9be37a', intro: 'Die Leber besteht aus vielen Leberzellen. Sie arbeiten wie eine kleine Fabrik und putzen dein Blut.',
      extra: { id: 'vorrat', n: 'Der Vorrat', f: 'Die grünen Körnchen sind ein Zucker-Vorrat. Wenn du lange nichts gegessen hast, holt sich dein Körper hier Kraft.' } }),
    zelle_blase: zelle({ form: 'rund', col: '#fff3b8', c: '#fffbe0', n: 'Die Blasenzelle', koerner: '#ffd23f', intro: 'Die Blase ist innen mit besonderen Zellen ausgekleidet. Sie können sich ganz flach dehnen, wenn die Blase voll wird.',
      extra: { id: 'schutz', n: 'Die Schutzschicht', f: 'Die gelben Körnchen machen eine Schutzschicht. Damit tut das Pipi der Blase nichts.' } }),
    zelle_haut: zelle({ form: 'rund', col: '#f9d2b4', c: '#ffe8d6', n: 'Die Hautzelle', koerner: '#8a4b2a', intro: 'Deine Haut besteht aus vielen Schichten von Hautzellen. Jeden Tag fallen alte Zellen ab und neue wachsen nach.',
      extra: { id: 'farbe', n: 'Die Farbkörnchen', f: 'Die braunen Körnchen geben deiner Haut ihre Farbe. Sie schützen dich vor der Sonne. Darum wirst du im Sommer braun.' } }),
    zelle_knorpel: zelle({ form: 'rund', col: '#d9f0ff', mem: '#9fd4ff', c: '#eaf6ff', n: 'Die Knorpelzelle', koerner: '#bfe6ff', intro: 'Im Knorpel wohnen Knorpelzellen. Um sich herum machen sie das glatte, glitschige Knorpel-Polster.',
      extra: { id: 'polster', n: 'Das Polster', f: 'Diese Bläschen werden zum Knorpel. Der ist wie ein Gelkissen und federt jeden Schritt ab.' } }),
    zelle_auge: zelle({ form: 'saeule', top: 'scheiben', col: '#d6ecff', dark: '#ff8fa3', c: '#e6f3ff', n: 'Die Sehzelle', intro: 'In der Netzhaut stehen Millionen Sehzellen, dicht an dicht. Sie fangen das Licht ein.',
      extra: { id: 'licht', n: 'Die Lichtfänger', f: 'Oben hat die Sehzelle viele kleine Scheiben. Die fangen das Licht ein. Dann schickt die Zelle eine Nachricht zum Gehirn.' } }),
    zelle_ohr: zelle({ form: 'saeule', top: 'haare', col: '#cdeeff', c: '#e8f6ff', n: 'Die Hörzelle', intro: 'In der Schnecke im Ohr stehen Hörzellen in langen Reihen. Sie haben oben winzige Härchen.',
      extra: { id: 'haerchen', n: 'Die Härchen', f: 'Wenn ein Geräusch kommt, wackeln die Härchen, und die Zelle meldet dem Gehirn: Ich höre was!' } }),
    zelle_zunge: zelle({ form: 'saeule', top: 'zotten', col: '#ffc2cc', c: '#ffe3e8', n: 'Die Geschmackszelle', intro: 'In jeder Geschmacksknospe stecken viele Geschmackszellen. Oben haben sie winzige Fühler, die das Essen schmecken.',
      extra: { id: 'fuehler', n: 'Die Geschmacks-Fühler', f: 'Mit diesen Fühlern merkt die Zelle, ob etwas süß, sauer, salzig oder bitter ist. Dann schickt sie eine Nachricht zum Gehirn.' } }),
    zelle_riech: zelle({ form: 'saeule', top: 'haare', col: '#fff3b8', c: '#fffbe0', n: 'Die Riechzelle', intro: 'Ganz oben in der Nase stehen Millionen Riechzellen. Oben haben sie feine Härchen, die Düfte einfangen.',
      extra: { id: 'riechhaare', n: 'Die Riech-Härchen', f: 'Wenn ein Duft an den Härchen hängen bleibt, schickt die Riechzelle sofort eine Nachricht zum Gehirn.' } }),
    zelle_blut: zelle({ form: 'scheibe', col: '#e63946', dark: '#a4161a', mem: '#ff8a8a', c: '#ffe3e6', n: 'Das rote Blutkörperchen', plasma: { n: 'Die Delle', f: 'In der Mitte ist das rote Blutkörperchen eingedellt, wie ein Kissen, auf das man sich gesetzt hat. So kann es sich durch ganz enge Adern quetschen.' },
      intro: 'Ein rotes Blutkörperchen ist eine kleine Scheibe, in der Mitte eingedellt. Es hat keinen Zellkern. So ist ganz viel Platz für den Sauerstoff.',
      extra: { id: 'haemo', n: 'Das Hämoglobin', f: 'Das rote Blutkörperchen ist vollgepackt mit Hämoglobin. Das hält den Sauerstoff fest und macht das Blut rot.' } })
  };

  // ---------------- ZELLKERN ----------------
  Z_.zellkern = {
    n: 'Im Zellkern', c: '#ece6ff', tiefer: 'dna',
    intro: 'Wir sind im Zellkern! Die bunten Fäden sind die DNA. Darin steht der Bauplan für dich: welche Augenfarbe du hast, wie groß du wirst und noch viel mehr.',
    parts: {
      huelle: { n: 'Die Kernhülle', f: 'Die Kernhülle schützt den Bauplan. Sie hat zwei Schichten, wie eine doppelte Tür.' },
      poren: { n: 'Die Kernporen', f: 'Durch diese kleinen Löcher gehen Nachrichten aus dem Kern hinaus in die Zelle. So sagt der Kern der Zelle, was sie tun soll.' },
      dna: { n: 'Die DNA', f: 'In jeder Zelle steckt die ganze DNA. Würde man sie aus einer einzigen Zelle ausrollen, wäre sie zwei Meter lang!' },
      kkoerper: { n: 'Das Kernkörperchen', f: 'Hier werden winzige Fabriken gebaut. Die machen später in der Zelle Eiweiß.' }
    },
    svg() {
      seed = 3; let fd = '';
      const cols = ['#ff9f43', '#4f7cff', '#2ec95c', '#ff5c7a', '#a78bfa', '#ffd23f'];
      for (let j = 0; j < 7; j++) { let x = 120 + rnd() * 160, y = 120 + rnd() * 160, d = `M${x.toFixed(0)} ${y.toFixed(0)}`; for (let i = 0; i < 7; i++) { const nx = Math.max(80, Math.min(320, x + (rnd() - .5) * 110)), ny = Math.max(80, Math.min(320, y + (rnd() - .5) * 110)); d += ` Q${((x + nx) / 2 + (rnd() - .5) * 60).toFixed(0)} ${((y + ny) / 2 + (rnd() - .5) * 60).toFixed(0)} ${nx.toFixed(0)} ${ny.toFixed(0)}`; x = nx; y = ny; }
        fd += `<path d="${d}" stroke="${INK}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${cols[j % 6]}" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="7 3"/>`; }
      const pores = Array.from({ length: 10 }, (_, i) => { const a = i * Math.PI / 5 + .2; return `<circle cx="${(200 + Math.cos(a) * 168).toFixed(1)}" cy="${(200 + Math.sin(a) * 168).toFixed(1)}" r="11" fill="#ece6ff" stroke="${INK}" stroke-width="3"/>`; }).join('');
      return `<circle cx="200" cy="200" r="168" fill="none" stroke="${INK}" stroke-width="26" data-z="huelle"/><circle cx="200" cy="200" r="168" fill="none" stroke="#b9a7ff" stroke-width="18" data-z="huelle"/><circle cx="200" cy="200" r="168" fill="none" stroke="${INK}" stroke-width="2"/>
        <circle cx="200" cy="200" r="155" fill="#f6f2ff"/><g data-z="poren">${pores}</g>
        <g id="t_fd" data-z="dna">${fd}</g><circle cx="236" cy="168" r="36" fill="#7c5cff" stroke="${INK}" stroke-width="4" data-z="kkoerper"/>
        <g id="t_bo" pointer-events="none"></g>${label(236, 222, 'Kernkörperchen')}`;
    },
    init(s) { s.t = 0; const g = Z('t_bo'); s.b = Array.from({ length: 4 }, (_, i) => ({ e: mk(g, 'circle', { r: 6, fill: '#ffd23f', stroke: INK, 'stroke-width': 2 }), a: i * Math.PI / 5 * 2.5 + .2, k: i / 4 })); },
    tick(s, dt) {
      s.t += dt; Z('t_fd').setAttribute('transform', `rotate(${Math.sin(s.t * .5) * 3} 200 200)`);
      for (const b of s.b) { const f = (s.t * .25 + b.k) % 1, r = 60 + f * 150; b.e.setAttribute('cx', 200 + Math.cos(b.a) * r); b.e.setAttribute('cy', 200 + Math.sin(b.a) * r); b.e.setAttribute('opacity', f > .85 ? (1 - f) / .15 : 1); }
    }
  };

  // ---------------- DNA ----------------
  const BASE = { A: '#ff9f43', T: '#4f7cff', G: '#2ec95c', C: '#ff5c7a' };
  Z_.dna = {
    n: 'Die DNA', c: '#e9f7ff', tiefer: 'baustein',
    intro: 'Das ist die DNA, ganz nah! Sie sieht aus wie eine verdrehte Strickleiter. Die bunten Sprossen sind die Buchstaben, mit denen dein Bauplan geschrieben ist.',
    parts: {
      rueckgrat: { n: 'Die Holme', f: 'Die beiden Seiten der Leiter halten alles zusammen. Die Leiter ist gedreht wie eine Wendeltreppe. Man sagt dazu Doppelhelix.' },
      sprossen: { n: 'Die Buchstaben', f: 'Die Sprossen sind die Buchstaben vom Bauplan. Es gibt nur vier: A, T, G und C. Aus ihnen ist dein ganzer Bauplan geschrieben.' }
    },
    svg() {
      let s = '<g id="t_rungs" data-z="sprossen">';
      for (let i = 0; i < 14; i++) s += `<g><line stroke="${INK}" stroke-width="13" stroke-linecap="round"/><line stroke-width="8" stroke-linecap="round"/><line stroke-width="8" stroke-linecap="round"/></g>`;
      return s + `</g><g data-z="rueckgrat"><path id="t_b1o" stroke="${INK}" stroke-width="16" fill="none"/><path id="t_b1" stroke="#c9b6ff" stroke-width="10" fill="none"/><path id="t_b2o" stroke="${INK}" stroke-width="16" fill="none"/><path id="t_b2" stroke="#ffd23f" stroke-width="10" fill="none"/></g>
        <g id="t_let" pointer-events="none"></g>`;
    },
    init(s) { s.t = 0; seed = 5; s.pairs = Array.from({ length: 14 }, () => ['AT', 'TA', 'GC', 'CG'][Math.floor(rnd() * 4)]); s.r = [...Z('t_rungs').children];
      const g = Z('t_let'); s.l = Array.from({ length: 4 }, (_, i) => { const e = mk(g, 'text', { class: 'zl', 'text-anchor': 'middle' }); e.textContent = s.pairs[3 + i * 3][0]; return e; }); },
    tick(s, dt) {
      s.t += dt; const X = (y, side) => 200 + side * 105 * Math.sin(s.t * 1.1 + y * .022);
      for (const k of [1, -1]) { let d = ''; for (let y = 10; y <= 390; y += 10) d += (y === 10 ? 'M' : ' L') + X(y, k).toFixed(1) + ' ' + y; const a = k === 1 ? 't_b1' : 't_b2'; Z(a).setAttribute('d', d); Z(a + 'o').setAttribute('d', d); }
      const front = Math.cos(s.t * 1.1 + 200 * .022) > 0;
      Z('t_b1o').parentNode.appendChild(Z(front ? 't_b2o' : 't_b1o')); Z('t_b1o').parentNode.appendChild(Z(front ? 't_b2' : 't_b1'));
      s.r.forEach((g, i) => { const y = 30 + i * 26, x1 = X(y, 1), x2 = X(y, -1), xm = (x1 + x2) / 2, [o, a, b] = g.children, p = s.pairs[i];
        for (const e of [o, a, b]) { e.setAttribute('y1', y); e.setAttribute('y2', y); }
        o.setAttribute('x1', x1); o.setAttribute('x2', x2); a.setAttribute('x1', x1); a.setAttribute('x2', xm); b.setAttribute('x1', xm); b.setAttribute('x2', x2);
        a.setAttribute('stroke', BASE[p[0]]); b.setAttribute('stroke', BASE[p[1]]); });
      s.l.forEach((e, i) => { const j = 3 + i * 3, y = 30 + j * 26; e.setAttribute('x', X(y, 1) + (Math.sin(s.t * 1.1 + y * .022) > 0 ? 22 : -22)); e.setAttribute('y', y + 5); });
    }
  };

  // ---------------- DNA-BAUSTEIN (Atome) ----------------
  const ATOM = { C: ['#4a4a5a', 22, '#fff'], N: ['#4f7cff', 22, '#fff'], O: ['#ff4d4d', 24, '#fff'], H: ['#ffffff', 13, INK] };
  const BZ = { C: 'c', N: 'n', O: 'o', H: 'h' };
  const AT = [['C', 160, 150], ['C', 210, 180], ['C', 210, 240], ['N', 160, 270], ['C', 110, 240], ['N', 110, 180], ['N', 264, 164], ['C', 298, 210], ['N', 264, 256], ['O', 160, 90],
    ['N', 62, 268], ['H', 30, 248], ['H', 52, 314], ['H', 70, 156], ['H', 346, 210], ['H', 278, 304], ['H', 160, 318]];
  const BO = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [1, 6], [6, 7], [7, 8], [8, 2], [0, 9], [4, 10], [10, 11], [10, 12], [5, 13], [7, 14], [8, 15], [3, 16]];
  Z_.baustein = {
    n: 'Ein DNA-Baustein', c: '#eef9ef', tiefer: 'atom_c',
    intro: 'Das ist ein einziger Buchstabe der DNA, ganz nah. Er ist aus noch kleineren Kugeln gebaut: den Atomen! Jede Farbe ist eine andere Atom-Sorte.',
    parts: {
      c: { n: 'Der Kohlenstoff', f: 'Die dunklen Kugeln sind Kohlenstoff-Atome. Kohlenstoff steckt in allem, was lebt: in dir, in Bäumen und in Tieren.' },
      n: { n: 'Der Stickstoff', f: 'Die blauen Kugeln sind Stickstoff. Davon ist auch ganz viel in der Luft.' },
      o: { n: 'Der Sauerstoff', f: 'Die rote Kugel ist Sauerstoff. Den atmest du jeden Tag ein.' },
      h: { n: 'Der Wasserstoff', f: 'Die kleinen weißen Kugeln sind Wasserstoff. Das ist das kleinste und leichteste Atom von allen.' },
      bindung: { n: 'Die Bindungen', f: 'Die Stäbchen zeigen, wie sich die Atome festhalten. Wie Freunde, die sich an den Händen halten.' }
    },
    svg() {
      return `<g data-z="bindung">${BO.map((_, i) => `<line id="t_bo${i}" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><line id="t_bi${i}" stroke="#d8d0c0" stroke-width="6" stroke-linecap="round"/>`).join('')}</g>
        ${AT.map(([t], i) => `<g id="t_at${i}" data-z="${BZ[t]}"><circle r="${ATOM[t][1]}" fill="${ATOM[t][0]}" stroke="${INK}" stroke-width="3.5"/><circle cx="${-ATOM[t][1] * .35}" cy="${-ATOM[t][1] * .35}" r="${ATOM[t][1] * .25}" fill="#fff" opacity=".45"/><text y="7" text-anchor="middle" style="font:700 ${t === 'H' ? 14 : 20}px Fredoka,system-ui,sans-serif;fill:${ATOM[t][2]}" pointer-events="none">${t}</text></g>`).join('')}`;
    },
    init(s) { s.t = 0; },
    tick(s, dt) {
      s.t += dt; const P = AT.map(([, x, y], i) => [x + Math.sin(s.t * 3 + i * 1.7) * 3, y + Math.cos(s.t * 2.6 + i * 2.3) * 3]);
      P.forEach(([x, y], i) => Z('t_at' + i).setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`));
      BO.forEach(([a, b], i) => { for (const id of ['t_bo' + i, 't_bi' + i]) { const e = Z(id); e.setAttribute('x1', P[a][0]); e.setAttribute('y1', P[a][1]); e.setAttribute('x2', P[b][0]); e.setAttribute('y2', P[b][1]); } });
    }
  };

  // ---------------- HÄMOGLOBIN ----------------
  Z_.haemoglobin = {
    n: 'Das Hämoglobin', c: '#ffe6ea', tiefer: 'atom_fe',
    intro: 'Das ist ein Hämoglobin. Dieses Molekül trägt deinen Sauerstoff. In einem einzigen roten Blutkörperchen sind davon etwa dreihundert Millionen!',
    parts: {
      kette: { n: 'Die Eiweißketten', f: 'Hämoglobin ist aus vier langen Ketten gebaut. Sie sind zusammengeknäult wie Wollknäuel.' },
      haem: { n: 'Die Eisen-Plättchen', f: 'In jeder Kette steckt ein kleines Plättchen mit einem Eisen-Atom in der Mitte.' },
      eisen: { n: 'Das Eisen', f: 'Das Eisen hält den Sauerstoff fest. Darum ist Eisen in deinem Essen so wichtig, zum Beispiel in Fleisch, Linsen und Spinat.' },
      sauerstoff: { n: 'Der Sauerstoff', f: 'In der Lunge hüpft der Sauerstoff auf das Hämoglobin. Im Körper lässt er wieder los. Schau!' }
    },
    svg() {
      seed = 9; const C = [[140, 140, '#ff8fa3'], [262, 140, '#ffb36b'], [140, 262, '#f7a1d0'], [262, 262, '#c9a4ff']]; let s = '';
      for (const [cx, cy, col] of C) { let x = cx, y = cy - 50, d = `M${x} ${y}`; for (let i = 0; i < 9; i++) { let a = rnd() * 6.28, nx = cx + Math.cos(a) * 52 * Math.sqrt(rnd() + .2), ny = cy + Math.sin(a) * 52 * Math.sqrt(rnd() + .2); d += ` Q${(x + nx) / 2 + (rnd() - .5) * 50} ${(y + ny) / 2 + (rnd() - .5) * 50} ${nx.toFixed(0)} ${ny.toFixed(0)}`; x = nx; y = ny; }
        s += `<g data-z="kette"><circle cx="${cx}" cy="${cy}" r="66" fill="${col}" opacity=".35"/><path d="${d}" stroke="${INK}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${col}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; }
      for (const [cx, cy] of C) s += `<rect x="${cx - 17}" y="${cy - 17}" width="34" height="34" rx="4" transform="rotate(45 ${cx} ${cy})" fill="#7ed957" stroke="${INK}" stroke-width="3" data-z="haem"/><circle cx="${cx}" cy="${cy}" r="11" fill="#b5651d" stroke="${INK}" stroke-width="3" data-z="eisen"/>`;
      return s + `<g id="t_o2"></g>${label(200, 30, 'Eisen in der Mitte')}`;
    },
    init(s) { s.t = 0; const g = Z('t_o2'); s.o = [[140, 140], [262, 140], [140, 262], [262, 262]].map(([x, y], i) => { const e = mk(g, 'g', { 'data-z': 'sauerstoff' }); mk(e, 'circle', { cx: -7, r: 8, fill: '#ff4d4d', stroke: INK, 'stroke-width': 2.5 }); mk(e, 'circle', { cx: 7, r: 8, fill: '#ff4d4d', stroke: INK, 'stroke-width': 2.5 }); return { e, x, y, k: i * .25, a: [-.8, -2.3, .8, 2.3][i] }; }); },
    tick(s, dt) { s.t += dt; for (const o of s.o) { const f = (s.t * .2 + o.k) % 1, d = f < .5 ? 18 : 18 + (f - .5) * 2 * 160; o.e.setAttribute('transform', `translate(${o.x + Math.cos(o.a) * d} ${o.y + Math.sin(o.a) * d}) rotate(${s.t * 40})`); o.e.setAttribute('opacity', f > .9 ? (1 - f) * 10 : f < .05 ? f * 20 : 1); } }
  };

  // ---------------- ATOM ----------------
  function atom(o) {
    return {
      n: o.n, c: '#e8f1ff', tiefer: o.tiefer, intro: o.intro,
      parts: {
        kern: { n: 'Der Atomkern', f: 'In der Mitte ist der Atomkern. Fast das ganze Gewicht vom Atom steckt in ihm. In Wirklichkeit ist er noch viel, viel kleiner als hier gemalt!' },
        elektron: { n: 'Die Elektronen', f: o.ef },
        leer: { n: 'Der leere Raum', f: 'Das Erstaunliche: Ein Atom ist fast ganz leer! Wäre das Atom so groß wie ein Fußballstadion, dann wäre der Kern nur so groß wie eine Erbse in der Mitte.' }
      },
      svg() {
        seed = 4; let k = '';
        for (let i = 0; i < o.kn; i++) { const r = 4.2 * Math.sqrt(i + .5), a = i * 2.4; k += `<circle cx="${(200 + Math.cos(a) * r * 1.5).toFixed(1)}" cy="${(200 + Math.sin(a) * r * 1.5).toFixed(1)}" r="6" fill="${i % 2 ? '#b8b8c8' : '#ff5c7a'}" stroke="${INK}" stroke-width="1.5"/>`; }
        return `<defs><radialGradient id="t_cl"><stop offset="0" stop-color="#9fd4ff" stop-opacity=".7"/><stop offset="1" stop-color="#9fd4ff" stop-opacity="0"/></radialGradient></defs>
          <rect width="400" height="400" fill="#000" fill-opacity="0" data-z="leer"/><circle cx="200" cy="200" r="195" fill="url(#t_cl)" data-z="leer"/>
          ${o.sh.map(([r]) => `<circle cx="200" cy="200" r="${r}" fill="none" stroke="#4f7cff" stroke-width="2" stroke-dasharray="4 6" opacity=".5" pointer-events="none"/><circle cx="200" cy="200" r="${r}" fill="none" stroke="#000" stroke-opacity="0" stroke-width="20" data-z="elektron"/>`).join('')}
          <g data-z="kern"><circle cx="200" cy="200" r="${o.kn > 20 ? 34 : 24}" fill="#fff59d" opacity=".6"/>${k}</g><g id="t_el" data-z="elektron"></g>${label(200, 392, o.lab)}`;
      },
      init(s) { s.t = 0; const g = Z('t_el'); s.e = []; o.sh.forEach(([r, n], j) => { for (let i = 0; i < n; i++) s.e.push({ e: mk(g, 'circle', { r: n > 8 ? 6 : 8, fill: '#4f7cff', stroke: INK, 'stroke-width': 2 }), r, a: i / n * 6.283, w: (j % 2 ? -1 : 1) * (1.6 - j * .25) }); }); },
      tick(s, dt) { s.t += dt; for (const e of s.e) { const a = e.a + s.t * e.w; e.e.setAttribute('cx', 200 + Math.cos(a) * e.r); e.e.setAttribute('cy', 200 + Math.sin(a) * e.r); } }
    };
  }
  Z_.atom_c = atom({ n: 'Ein Kohlenstoff-Atom', tiefer: 'kern_c', kn: 12, sh: [[70, 2], [150, 4]], lab: 'Kohlenstoff',
    intro: 'Das ist ein Kohlenstoff-Atom! In der Mitte sitzt der Atomkern, und außen herum sausen sechs Elektronen. Atome sind so klein, dass in ein einziges Sandkorn mehr Atome passen, als es Sandkörner auf der ganzen Erde gibt.',
    ef: 'Die Elektronen sausen blitzschnell um den Kern herum, wie eine Wolke. Kohlenstoff hat sechs davon.' });
  Z_.atom_fe = atom({ n: 'Ein Eisen-Atom', tiefer: 'kern_fe', kn: 56, sh: [[52, 2], [94, 8], [138, 14], [182, 2]], lab: 'Eisen',
    intro: 'Das ist ein Eisen-Atom aus dem Hämoglobin. Um seinen Kern sausen sechsundzwanzig Elektronen! Atome sind so klein, dass in ein einziges Sandkorn mehr Atome passen, als es Sandkörner auf der ganzen Erde gibt.',
    ef: 'Die Elektronen sausen blitzschnell um den Kern herum, wie eine Wolke. Eisen hat sechsundzwanzig davon.' });

  // ---------------- ATOMKERN ----------------
  function kern(o) {
    return {
      n: o.n, c: '#fff1e6', tiefer: 'proton', intro: o.intro,
      parts: {
        proton: { n: 'Die Protonen', f: o.pf },
        neutron: { n: 'Die Neutronen', f: 'Die grauen Kugeln sind Neutronen. Sie helfen mit, den Kern zusammenzuhalten.' },
        kraft: { n: 'Die starke Kraft', f: 'Eine riesige Kraft klebt die Kugeln zusammen. Sie heißt starke Kraft. Sie ist die stärkste Kraft, die es gibt.' }
      },
      svg() {
        seed = 21; const N = o.p + o.nn, r = o.r; const T = Array.from({ length: N }, (_, i) => i < o.p ? 'p' : 'n').sort(() => rnd() - .5); let s = '';
        const R = r * 1.05 * Math.sqrt(N + .5);
        s += `<circle id="t_kr" cx="200" cy="200" r="${R + 26}" fill="#fff59d" fill-opacity=".5" stroke="#ffb000" stroke-width="6" stroke-dasharray="14 10" data-z="kraft"/>`;
        T.forEach((t, i) => { const rr = r * 1.05 * Math.sqrt(i + .5), a = i * 2.39996; s += `<g class="t_nu" data-x="${(200 + Math.cos(a) * rr).toFixed(1)}" data-y="${(200 + Math.sin(a) * rr).toFixed(1)}" data-z="${t === 'p' ? 'proton' : 'neutron'}"><circle r="${r}" fill="${t === 'p' ? '#ff5c7a' : '#b8b8c8'}" stroke="${INK}" stroke-width="3"/><circle cx="${-r * .35}" cy="${-r * .35}" r="${r * .25}" fill="#fff" opacity=".5"/>${t === 'p' ? `<text y="${r * .3}" text-anchor="middle" style="font:700 ${r * .9}px Fredoka,sans-serif;fill:#fff" pointer-events="none">+</text>` : ''}</g>`; });
        return s + label(200, 392, o.lab);
      },
      init(s) { s.t = 0; s.n = [...document.querySelectorAll('.t_nu')].map((e, i) => ({ e, x: +e.dataset.x, y: +e.dataset.y, k: i })); },
      tick(s, dt) { s.t += dt; for (const n of s.n) n.e.setAttribute('transform', `translate(${n.x + Math.sin(s.t * 7 + n.k * 1.3) * 2.5} ${n.y + Math.cos(s.t * 6 + n.k * 2.1) * 2.5})`); Z('t_kr').setAttribute('stroke-dashoffset', -s.t * 20); }
    };
  }
  const PF = 'Die roten Kugeln sind Protonen. Wie viele Protonen ein Atom hat, bestimmt, was es ist. Sechs Protonen heißt Kohlenstoff, sechsundzwanzig Protonen heißt Eisen.';
  Z_.kern_c = kern({ n: 'Der Atomkern', p: 6, nn: 6, r: 34, pf: PF, lab: '6 Protonen und 6 Neutronen', intro: 'Wir sind im Atomkern! Er besteht aus sechs roten Protonen und sechs grauen Neutronen, ganz fest zusammengeklebt.' });
  Z_.kern_fe = kern({ n: 'Der Eisen-Atomkern', p: 26, nn: 30, r: 18, pf: PF, lab: '26 Protonen und 30 Neutronen', intro: 'Wir sind im Atomkern vom Eisen! Er besteht aus sechsundzwanzig roten Protonen und dreißig grauen Neutronen, ganz fest zusammengeklebt.' });

  // ---------------- PROTON ----------------
  Z_.proton = {
    n: 'Das Proton', c: '#ffe9ef', tiefer: 'quark',
    intro: 'Das ist ein Proton, ganz nah. Es ist hunderttausendmal kleiner als ein Atom. Darin flitzen drei Quarks herum, verbunden mit Klebe-Teilchen, den Gluonen.',
    parts: {
      wolke: { n: 'Das Proton', f: 'Das Proton ist eigentlich keine feste Kugel. Es ist eher eine Wolke, in der die Quarks herumflitzen.' },
      up: { n: 'Die Up-Quarks', f: 'Im Proton stecken drei noch kleinere Teilchen: die Quarks. Zwei davon heißen Up-Quarks. Forscher sagen, Quarks haben eine Farbe: rot, grün oder blau. Das ist aber nur ein Name, in echt sind sie gar nicht bunt!' },
      down: { n: 'Das Down-Quark', f: 'Das dritte Quark heißt Down-Quark. Up heißt auf Englisch oben, und Down heißt unten. Lustige Namen, oder?' },
      gluon: { n: 'Die Gluonen', f: 'Die Quarks sind mit Gluonen verbunden. Die sind wie Gummibänder aus Klebstoff. Gluon kommt vom englischen Wort für Kleber.' }
    },
    svg: () => `<defs><radialGradient id="t_pg"><stop offset="0" stop-color="#ffd0d6"/><stop offset="1" stop-color="#ffb3c1" stop-opacity=".3"/></radialGradient></defs>
      <circle cx="200" cy="200" r="175" fill="url(#t_pg)" stroke="${INK}" stroke-width="3" stroke-dasharray="10 8" data-z="wolke"/>
      <g data-z="gluon">${[0, 1, 2].map(i => `<path id="t_gl${i}" stroke="${INK}" stroke-width="10" fill="none" stroke-linecap="round"/><path id="t_gi${i}" stroke="#ffd23f" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}</g>
      ${[['#ff4d4d', 'u', 'up'], ['#2ec95c', 'u', 'up'], ['#4f7cff', 'd', 'down']].map(([c, t, z], i) => `<g id="t_q${i}" data-z="${z}"><circle r="34" fill="${c}" stroke="${INK}" stroke-width="4"/><circle cx="-11" cy="-11" r="9" fill="#fff" opacity=".45"/><text y="11" text-anchor="middle" style="font:700 32px Fredoka,sans-serif;fill:#fff" pointer-events="none">${t}</text></g>`).join('')}
      ${label(200, 392, 'u = Up-Quark, d = Down-Quark')}`,
    init(s) { s.t = 0; },
    tick(s, dt) {
      s.t += dt; const Q = [0, 1, 2].map(i => { const a = i * 2.094 + s.t * .6, r = 90 + Math.sin(s.t * 1.7 + i * 2) * 25; return [200 + Math.cos(a) * r, 200 + Math.sin(a) * r]; });
      Q.forEach(([x, y], i) => Z('t_q' + i).setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`));
      [[0, 1], [1, 2], [2, 0]].forEach(([a, b], i) => { const [x1, y1] = Q[a], [x2, y2] = Q[b], dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L; let d = '';
        for (let j = 0; j <= 40; j++) { const f = j / 40, w = Math.sin(f * Math.PI * 10 + s.t * 12) * 9 * Math.sin(f * Math.PI); d += (j ? ' L' : 'M') + (x1 + dx * f + nx * w).toFixed(1) + ' ' + (y1 + dy * f + ny * w).toFixed(1); }
        Z('t_gl' + i).setAttribute('d', d); Z('t_gi' + i).setAttribute('d', d); });
    }
  };

  // ---------------- QUARK ----------------
  Z_.quark = {
    n: 'Ein Quark', c: '#fff0e0', tiefer: 'planck',
    intro: 'Wir sind ganz nah an einem einzigen Quark. Kein Mikroskop der Welt kann so etwas sehen. Forscher wissen davon aus riesigen Maschinen, in denen sie winzige Teilchen zusammenstoßen lassen.',
    parts: {
      quark: { n: 'Das Quark', f: 'Ein Quark ist ein Elementarteilchen. Das heißt: Soweit wir wissen, ist es nicht aus noch kleineren Teilen gebaut.' },
      blubber: { n: 'Das Blubbern', f: 'Um das Quark herum blubbert es ständig. Winzige Teilchen tauchen auf und verschwinden sofort wieder. Das ist seltsam, aber wahr!' }
    },
    svg: () => `<defs><radialGradient id="t_qg"><stop offset="0" stop-color="#fff59d"/><stop offset=".5" stop-color="#ff7a59"/><stop offset="1" stop-color="#ff4d4d" stop-opacity="0"/></radialGradient></defs>
      <circle cx="200" cy="200" r="190" fill="#ffd9b3" fill-opacity=".35" data-z="blubber"/><g id="t_bb" data-z="blubber"></g>
      <circle id="t_qq" cx="200" cy="200" r="80" fill="url(#t_qg)" data-z="quark"/>`,
    init(s) { s.t = 0; seed = 13; const g = Z('t_bb'); s.b = Array.from({ length: 12 }, (_, i) => { const e = mk(g, 'g', {}); mk(e, 'circle', { cx: -8, r: 7, fill: '#a78bfa', stroke: INK, 'stroke-width': 2 }); mk(e, 'circle', { cx: 8, r: 7, fill: '#7ed957', stroke: INK, 'stroke-width': 2 }); return { e, k: rnd(), x: 0, y: 0 }; }); },
    tick(s, dt) {
      s.t += dt; ctr(Z('t_qq'), 1 + Math.sin(s.t * 5) * .05);
      for (const b of s.b) { const f = (s.t * .7 + b.k * 3) % 1; if (f < b.lf || b.lf === undefined) { const a = Math.random() * 6.28, r = 100 + Math.random() * 80; b.x = 200 + Math.cos(a) * r; b.y = 200 + Math.sin(a) * r; b.rot = Math.random() * 180; } b.lf = f;
        const sep = Math.sin(f * Math.PI); b.e.setAttribute('transform', `translate(${b.x} ${b.y}) rotate(${b.rot}) scale(${.4 + sep * .8} 1)`); b.e.setAttribute('opacity', sep); }
    }
  };
  const ctr = (el, k) => el.setAttribute('transform', `translate(200 200) scale(${k}) translate(-200 -200)`);

  // ---------------- PLANCK-LÄNGE ----------------
  Z_.planck = {
    n: 'Die Planck-Länge', c: '#2a2350', ende: true,
    intro: 'Das ist die Planck-Länge, das Kleinste, was es gibt! Sie ist im Vergleich zu einem Proton so winzig wie ein Proton im Vergleich zu einer ganzen Stadt. Hier endet unsere Reise.',
    parts: {
      raum: { n: 'Der Raum', f: 'Hier ist sogar der Raum selbst so klein, dass man ihn nicht mehr teilen kann. Kleiner geht es nach heutigem Wissen nicht!' },
      schaum: { n: 'Der Quantenschaum', f: 'Forscher vermuten, dass hier der Raum selbst brodelt wie Schaum. Genau weiß das aber noch niemand.' },
      raetsel: { n: 'Das große Rätsel', f: 'Was hier genau passiert, ist eines der größten Rätsel der Wissenschaft. Vielleicht findest du es eines Tages heraus!' }
    },
    svg: () => `<rect width="400" height="400" rx="24" fill="#241e4e" data-z="raum"/><g id="t_grid" pointer-events="none"></g><g id="t_fo" data-z="schaum"></g>
      <g data-z="raetsel"><circle cx="200" cy="200" r="46" fill="#fff59d" opacity=".25"/><text id="t_qm" x="200" y="226" text-anchor="middle" style="font:700 76px Fredoka,sans-serif;fill:#fff59d;stroke:${INK};stroke-width:4px;paint-order:stroke">?</text></g>`,
    init(s) {
      s.t = 0; seed = 17; const g = Z('t_fo'), cols = ['#ff7eb6', '#7ec8ff', '#9be37a', '#ffd23f', '#c9a4ff', '#ff9f43'];
      s.f = Array.from({ length: 26 }, (_, i) => ({ e: mk(g, 'circle', { cx: 20 + rnd() * 360, cy: 20 + rnd() * 360, fill: '#fff', 'fill-opacity': .07, stroke: cols[i % 6], 'stroke-width': 3 }), r: 10 + rnd() * 34, k: rnd() * 6, w: .8 + rnd() * 1.5 }));
      const gr = Z('t_grid'); s.g = Array.from({ length: 14 }, (_, i) => mk(gr, 'path', { fill: 'none', stroke: '#6f5fd6', 'stroke-width': 1.5, opacity: .7 }));
    },
    tick(s, dt) {
      s.t += dt;
      for (const f of s.f) f.e.setAttribute('r', Math.max(1, f.r * (.5 + .5 * Math.sin(s.t * f.w + f.k))));
      s.g.forEach((e, i) => { const v = i >= 7, c = 30 + (i % 7) * 57; let d = ''; for (let j = 0; j <= 20; j++) { const u = j * 20, w = Math.sin(s.t * 2 + u * .05 + i) * 6; d += (j ? ' L' : 'M') + (v ? `${c + w} ${u}` : `${u} ${c + w}`); } e.setAttribute('d', d); });
      Z('t_qm').setAttribute('transform', `rotate(${Math.sin(s.t * 1.5) * 8} 200 200)`);
    }
  };

  Object.assign(D, Z_);
  const START = { herz: 'zelle_herz', lunge: 'zelle_lunge', gehirn: 'zelle_nerv', magen: 'zelle_magen', darm: 'zelle_darm', dickdarm: 'zelle_darm', niere: 'zelle_niere', leber: 'zelle_leber',
    blase: 'zelle_blase', haut: 'zelle_haut', auge: 'zelle_auge', ohr: 'zelle_ohr', muskel: 'zelle_muskel', knochen: 'zelle_knochen', gelenk: 'zelle_knorpel', blut: 'zelle_blut', nerv: 'zellkern', mund: 'zelle_zunge', nase: 'zelle_riech' };
  for (const k in START) if (D[k]) D[k].tiefer = START[k];
})();

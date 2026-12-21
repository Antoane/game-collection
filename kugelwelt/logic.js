// Spiellogik für Kullos Kugelwelt (auch in Node für den Level-Test nutzbar)
(function (G) {
  // i Eis  # Fels  d Erde  D Tür  k Schlüssel  * Stern  o Ballon  b Kiste  G Zuhause  @ Kullo
  const LEVELS = [
    { w: 0, hint: 'Leg den Finger auf Kullo und zieh ihn zur Seite!', map: [
      '##########',
      '#@..*....#',
      '######...#',
      '#G..*....#',
      '##########'] },
    { w: 0, hint: 'Roll in die Erde, dann gräbst du dich durch!', map: [
      '##########',
      '#@.d*d..##',
      '#####dd..#',
      '#G.*.d...#',
      '##########'] },
    { w: 0, hint: 'Wisch auf Kullo nach unten, dann gräbt er nach unten!', map: [
      '##########',
      '#@..*....#',
      '#####d####',
      '#*...d...#',
      '###d####.#',
      '#G.d.....#',
      '##########'] },
    { w: 0, hint: 'Schieb die Kiste in das Loch!', map: [
      '##########',
      '#@.b..*..#',
      '####.###G#',
      '##########'] },
    { w: 1, hint: 'Mit dem Schlüssel geht die Tür auf!', map: [
      '##########',
      '#@.k*.D..#',
      '########.#',
      '#G..*D.k.#',
      '##########'] },
    { w: 1, hint: 'Zwei Löcher und zwei Kisten!', map: [
      '##########',
      '#@b.*b..G#',
      '###.###.##',
      '##########'] },
    { w: 1, hint: 'Hol den Schlüssel und grab dich nach unten!', map: [
      '##########',
      '#@.d*k.###',
      '######d###',
      '#G.*D.d..#',
      '##########'] },
    { w: 1, hint: 'Erst graben, dann schieben!', map: [
      '##########',
      '#@kdb.D*G#',
      '#####.####',
      '##########'] },
    { w: 2, hint: 'Hol den Ballon! Damit schwebt Kullo nach oben.', map: [
      '##########',
      '#G.*.....#',
      '#####.####',
      '#........#',
      '#@..o....#',
      '##########'] },
    { w: 2, hint: 'Wisch auf Kullo nach unten, dann lässt der Ballon los!', map: [
      '##########',
      '#........#',
      '#.###.##.#',
      '#.#*..G#.#',
      '#o@#####.#',
      '##########'] },
    { w: 2, hint: 'Vergiss den Schlüssel nicht!', map: [
      '##########',
      '#.*k.#####',
      '#.########',
      '#.########',
      '#o@..D*.G#',
      '##########'] },
    { w: 2, hint: 'Das große Finale! Graben, schieben, schweben!', map: [
      '##########',
      '#....*D.G#',
      '#.########',
      '#...bkd*@#',
      '#o#.######',
      '##########'] },
    { w: 3, hint: 'Auf dem Eis rutschst du, bis dich etwas stoppt!', map: [
      '##########',
      '#@*......#',
      '##iiiiii.#',
      '#G......*#',
      '##########'] },
    { w: 3, hint: 'Pass auf das Loch auf! Die Kiste rutscht auch.', map: [
      '##########',
      '#@b....*.#',
      '##iii.iiG#',
      '##########'] },
    { w: 3, hint: 'Rutschen, Schlüssel holen und graben!', map: [
      '##########',
      '#@.k*..D.#',
      '##iiiii#.#',
      '#G.d....d#',
      '#iiiiiii##',
      '##########'] },
    { w: 3, hint: 'Das allergrößte Finale!', map: [
      '##########',
      '#..*..D.G#',
      '#.########',
      '#....bk*@#',
      '#o#.iiiii#',
      '##########'] },
    { w: 4, hint: 'Jetzt wird es schwer! Überleg gut, bevor du gräbst.', map: [
      '############',
      '##b.*..d..@#',
      '######ddd###',
      '#..*...b..d#',
      '#.##########',
      '#..kDdd.G..#',
      '############'] },
    { w: 4, hint: 'Zwei Kisten, ein Schlüssel. Was zuerst?', map: [
      '############',
      '#@....d*.d.#',
      '##d#######d#',
      '#d.Dbb.kd.d#',
      '##d#####d###',
      '#.##G...*..#',
      '############'] },
    { w: 4, hint: 'Steckst du fest? Tipp auf Rückgängig!', map: [
      '############',
      '#.kb.dd..*@#',
      '#.###dd#####',
      '#db#.d.*..D#',
      '####.#######',
      '#.dd.D..d###',
      '########d###',
      '#..*.k.d..G#',
      '############'] },
    { w: 4, hint: 'Der Vulkan-Meister! Schaffst du das?', map: [
      '############',
      '#k..d..@*#D#',
      '#####d##d###',
      '#.....bbd..#',
      '##########d#',
      '#..dkD.d*d.#',
      '#.#d########',
      '#*Gd##d.#.##',
      '############'] },
    { w: 5, hint: 'Alles kommt zusammen: Eis, Ballon, Schlüssel!', map: [
      '############',
      '#..d.@.#k.*#',
      '##i##dii#.##',
      '#...d.d....#',
      '#ii#d#i##i.#',
      '##GD.bo..*.#',
      '############'] },
    { w: 5, hint: 'Hier gibt es viele Fallen. Ganz ruhig!', map: [
      '############',
      '#d@.....k#.#',
      '#.d##ii#i#d#',
      '#...d.Dd*..#',
      '##.di#di##i#',
      '#o...b..*.G#',
      '############'] },
    { w: 5, hint: 'Ein langer Weg zu Kullos Zuhause.', map: [
      '############',
      '#@..*d.k...#',
      '####.#..#i##',
      '#d*..b....d#',
      '#.ii#i##i.##',
      '#.....o*#d.#',
      '#####iiiidd#',
      '#dbd#DG....#',
      '############'] },
    { w: 5, hint: 'Das Sternenhimmel-Finale! Du schaffst das!', map: [
      '############',
      '#.k**.d..@d#',
      '###.#idd##i#',
      '#.....b.o..#',
      '####i.#d#i##',
      '#.b.##...*d#',
      '#i#i#ddi#ii#',
      '#.GD.d.....#',
      '############'] },
    { w: 6, hint: 'Willkommen im Bonbonland! Zwei Schlüssel, zwei Türen.', map: [
      '############',
      '#.*@...bd..#',
      '#####.######',
      '#d*d.d#k.k.#',
      '###d########',
      '#dd.b.D..#D#',
      '#d###.######',
      '#dd*..b.G.d#',
      '############'] },
    { w: 6, hint: 'Süß, aber knifflig!', map: [
      '############',
      '#.b.*.d.@.*#',
      '##d###d#d###',
      '#..bd#....k#',
      '##.#######d#',
      '#....#bD#.d#',
      '#d#####d.###',
      '#.k*..D.G#.#',
      '############'] },
    { w: 6, hint: 'Viele Fallen! Denk an Rückgängig.', map: [
      '############',
      '#k*..@.D##d#',
      '#####d###d##',
      '#.k#.d..b#.#',
      '#####.#dd###',
      '#*....d.#.b#',
      '#d##########',
      '#..*D.Gb.d.#',
      '############'] },
    { w: 6, hint: 'Das Bonbon-Finale!', map: [
      '############',
      '#...k.d..@d#',
      '#####d######',
      '#.b...*b.D##',
      '####d###.###',
      '#dd....*#..#',
      '#d######d###',
      '#dD..kb.*G.#',
      '############'] },
    { w: 7, hint: 'Blubb! Zwei Ballons. Nutze sie klug!', map: [
      '############',
      '#...o..k@..#',
      '#id####did##',
      '#.*bb......#',
      '#dd#i#######',
      '#D*....d.dd#',
      '##dd#i####.#',
      '#.o..d#..G*#',
      '############'] },
    { w: 7, hint: 'Unter Wasser schwebt man gut.', map: [
      '############',
      '###k..b@oo*#',
      '###.#i#d####',
      '#db...d...##',
      '###d###d####',
      '#...#.d..*d#',
      '##ii#.######',
      '#GD..dd..*d#',
      '############'] },
    { w: 7, hint: 'Ein riesiges Rätsel!', map: [
      '############',
      '#o.b@.dkb.##',
      '#i###.#i####',
      '#.d.*.d...##',
      '##.#d####d##',
      '#d......d#d#',
      '##d##dd###i#',
      '#.d#**oD.dG#',
      '############'] },
    { w: 7, hint: 'Tiefsee-Finale: ganz schön tief!', map: [
      '############',
      '#.@#...d.d.#',
      '#d##.#######',
      '#*...o...*k#',
      '###di#######',
      '#.d...d.D*.#',
      '######.##dd#',
      '##b.o....bG#',
      '############'] },
    { w: 8, hint: 'Die Regenbogenburg! Nur für echte Profis.', map: [
      '############',
      '#b.@..D.D..#',
      '#i.#d###.ii#',
      '#.#*d..d.*.#',
      '#i#id#i#iid#',
      '#..d.o.#.#.#',
      '###iii##i#d#',
      '#.*.b.kk.dd#',
      '#d.#i#iidid#',
      '#G..d#.....#',
      '############'] },
    { w: 8, hint: 'Viele Türen, viele Fallen.', map: [
      '############',
      '#.k@d...*..#',
      '#.#####d##d#',
      '##....D.*..#',
      '#i##id#di###',
      '#b..o.....b#',
      '#id#########',
      '#.d.*....k.#',
      '#i##.##i####',
      '#...dd.DG..#',
      '############'] },
    { w: 8, hint: 'Fast geschafft! Bleib dran!', map: [
      '############',
      '#.D......*@#',
      '#####ii#di##',
      '#.....#....#',
      '#dii##d#d###',
      '#k..o.b....#',
      '####.#d##i##',
      '#dk.b..dd..#',
      '###i####dii#',
      '#...G..D**##',
      '############'] },
    { w: 8, hint: 'Das Regenbogenburg-Finale!', map: [
      '############',
      '#@.*..d...k#',
      '#ii##didi.##',
      '#..od...k..#',
      '##ii#ii#d###',
      '#.....*..b.#',
      '##.###.#i###',
      '#.d...d..*.#',
      '##di####i###',
      '#..DDddGb#.#',
      '############'] },
    { w: 9, hint: 'Portal-Labor! Roll in das lila Portal – wusch, kommst du beim anderen wieder raus!', map: [
      '############',
      '#T...k....@#',
      '##i#####.###',
      '#.d.*...d..#',
      '##.####d####',
      '#.k*##..#.b#',
      '#.#i####ii##',
      '#..*o.....D#',
      '#####.i#####',
      '#.GT#...Db.#',
      '############',
    ] },
    { w: 9, hint: 'Zwei Portale, viele Wege. Welcher ist der richtige?', map: [
      '############',
      '#.d#@.....T#',
      '#d######d.##',
      '#b...b...dD#',
      '#i###id#####',
      '#d*Dd.*.k.d#',
      '##.######dd#',
      '#.dd...k.*.#',
      '#.####id####',
      '#..od..#TG.#',
      '############',
    ] },
    { w: 9, hint: 'Welches Portal bringt dich weiter? Erst schauen, dann rollen!', map: [
      '############',
      '#@....dd.Tb#',
      '######.d####',
      '#.*.d..k...#',
      '###d######.#',
      '##Dd.*.k#..#',
      '##.i#i###i##',
      '#b.d.*...o.#',
      '#d##########',
      '#D#TG..#.#d#',
      '############',
    ] },
    { w: 9, hint: 'Das Portal-Finale! Du schaffst das!', map: [
      '############',
      '##....@DTbd#',
      '##d#i###dd##',
      '#..k......d#',
      '##iid.######',
      '#dD....k.*.#',
      '#dii########',
      '#*...*..o.b#',
      '####i#i#d.##',
      '#TG.#...#..#',
      '############',
    ] },
    { w: 10, hint: 'Schalter-Fabrik! Drück den roten Schalter mit einer Kiste oder mit Kullo – dann geht das gelbe Tor auf!', map: [
      '############',
      '#.D...b.@S.#',
      '#####.i###.#',
      '#S..*....d.#',
      '###i#i##.#i#',
      '#*d.o.d*...#',
      '#i#####id###',
      '#..#......b#',
      '####.d######',
      '#b...kg.G..#',
      '############',
    ] },
    { w: 10, hint: 'Das Tor bleibt nur offen, solange etwas auf dem Schalter liegt.', map: [
      '############',
      '#.**.@Db*S##',
      '#i##.#######',
      '#d#dd.b.d.##',
      '####d.##i#i#',
      '#o.dd..b.k.#',
      '##d#########',
      '#dg.G.#.#..#',
      '############',
    ] },
    { w: 10, hint: 'Wie kommst du durchs Tor? Gut überlegen!', map: [
      '############',
      '##...@d*b.S#',
      '######.###i#',
      '##..#...*..#',
      '##.###i###d#',
      '##bbdD..*d.#',
      '#####d##d###',
      '#.G.g..k..o#',
      '############',
    ] },
    { w: 10, hint: 'Das Schalter-Finale! Ganz schön knifflig!', map: [
      '############',
      '#..b..@.#b.#',
      '#.d#i##.i#i#',
      '#..D.k..*Sb#',
      '#d#i####d###',
      '#.d....*...#',
      '######.#####',
      '#.od..*..Sd#',
      '#####id#####',
      '#d.d..g..G.#',
      '############',
    ] },
    { w: 11, hint: 'Zauberschloss! Hier brauchst du Portale UND Schalter!', map: [
      '############',
      '#.b.#@....b#',
      '####i##d####',
      '#Dd.....*bS#',
      '#iii####.#i#',
      '#*..k......#',
      '####dd######',
      '#o..*g.T.#.#',
      '##########.#',
      '#..#T.G.#.##',
      '############',
    ] },
    { w: 11, hint: 'Erst den Schalter, dann durchs Tor zum Portal!', map: [
      '############',
      '#..#@d..b#.#',
      '###i###.##i#',
      '#b#...d*.D.#',
      '##i.i#######',
      '#b**.g.T.#.#',
      '#dd###i##i##',
      '#Sdd.......#',
      '##d######i.#',
      '#.#T.G..#ok#',
      '############',
    ] },
    { w: 11, hint: 'Ein echtes Zauberrätsel. Nimm dir Zeit!', map: [
      '############',
      '#bd*.*d@k.d#',
      '########d#i#',
      '##.T.gd..*.#',
      '#######idid#',
      '#.DS..b.d..#',
      '#####i#.d#i#',
      '#.ob......##',
      '#d##########',
      '#d#d#..GT#.#',
      '############',
    ] },
    { w: 11, hint: 'Das große Zauberschloss-Finale! Du bist ein Rätselprofi!', map: [
      '############',
      '#...@.**dk.#',
      '###ii#di.#d#',
      '#.b.S..db.*#',
      '##d#d#id####',
      '#..bo..d..D#',
      '#.dd######i#',
      '#..g.T.#..##',
      '#i.#######d#',
      '#....#..GT##',
      '############',
    ] }
  ];

  // Regeln der neuen Mechaniken:
  //  T Teleporter (genau zwei pro Level): Kommt Kullo auf irgendeine Weise (rollen, fallen, rutschen, schweben) in ein Portal,
  //    springt er zum anderen Portal, außer er ist gerade von dort gekommen (p.tp). Kisten teleportieren nicht; eine Kiste
  //    auf dem Zielportal blockiert. Nach dem Sprung endet ein Rutschen auf Eis.
  //  S Schalter / g Tor: Ein Tor ist offen, solange Kullo oder eine Kiste auf einem Schalter steht, oder solange etwas im Tor ist.
  //    Der Zustand wird immer aus den Positionen berechnet, es gibt keinen gespeicherten Zusatzzustand.
  function parse(map) {
    const s = { h: map.length, w: map[0].length, t: [], items: {}, boxes: [], p: { x: 0, y: 0, bal: false, keys: 0, tp: false }, stars: 0, total: 0, won: false };
    map.forEach((row, y) => [...row].forEach((c, x) => {
      let t = '.';
      if ('#dDiTSg'.includes(c)) t = c;
      else if (c === 'b') s.boxes.push([x, y]);
      else if (c === '@') { s.p.x = x; s.p.y = y; }
      else if (c !== '.') { s.items[x + ',' + y] = c; if (c === '*') s.total++; }
      s.t.push(t);
    }));
    return s;
  }
  const clone = s => ({ ...s, t: s.t.slice(), items: { ...s.items }, boxes: s.boxes.map(b => b.slice()), p: { ...s.p } });
  const key = s => [s.p.x, s.p.y, s.p.bal, s.p.keys, s.p.tp, s.stars, s.t.join(''), s.boxes.map(b => b.join(':')).sort().join('|'), Object.keys(s.items).sort().join('|')].join('/');
  const tile = (s, x, y) => (x < 0 || y < 0 || x >= s.w || y >= s.h) ? '#' : s.t[y * s.w + x];
  const setT = (s, x, y, v) => { s.t[y * s.w + x] = v; };
  const boxAt = (s, x, y) => s.boxes.findIndex(b => b[0] === x && b[1] === y);
  const occ = (s, x, y) => boxAt(s, x, y) >= 0 || (s.p.x === x && s.p.y === y);
  function pressed(s) {
    for (let i = 0; i < s.t.length; i++) if (s.t[i] === 'S' && occ(s, i % s.w, Math.floor(i / s.w))) return true;
    return false;
  }
  const gateOpen = (s, x, y) => pressed(s) || occ(s, x, y);
  // passierbar (ohne Belegung zu prüfen)
  const pass = (s, x, y) => { const t = tile(s, x, y); return t === '.' || t === 'T' || t === 'S' || (t === 'g' && gateOpen(s, x, y)); };
  const free = (s, x, y) => pass(s, x, y) && !occ(s, x, y);
  function portalOther(s, x, y) {
    for (let i = 0; i < s.t.length; i++) if (s.t[i] === 'T' && (i % s.w !== x || Math.floor(i / s.w) !== y)) return [i % s.w, Math.floor(i / s.w)];
    return null;
  }

  function pick(s, ev, f) {
    const k = s.p.x + ',' + s.p.y, c = s.items[k];
    if (!c) return;
    if (c === 'G') { s.won = true; ev.push({ e: 'win', f }); return; }
    delete s.items[k];
    ev.push({ e: { '*': 'star', k: 'key', o: 'bal' }[c], f, x: s.p.x, y: s.p.y, c });
    if (c === '*') s.stars++;
    if (c === 'k') s.p.keys++;
    if (c === 'o') s.p.bal = true;
  }
  const snap = (s, jump) => jump ? { p: [s.p.x, s.p.y], b: s.boxes.map(b => b.slice()), jump: true } : { p: [s.p.x, s.p.y], b: s.boxes.map(b => b.slice()) };
  // Kullo ist in einem neuen Feld angekommen (Frame wurde schon angehängt)
  function arrive(s, frames, ev) {
    s.p.tp = false;
    pick(s, ev, frames.length - 1);
    if (s.won || tile(s, s.p.x, s.p.y) !== 'T') return false;
    const o = portalOther(s, s.p.x, s.p.y);
    if (!o || boxAt(s, o[0], o[1]) >= 0) return false;
    s.p.x = o[0]; s.p.y = o[1]; s.p.tp = true;
    frames.push(snap(s, true)); ev.push({ e: 'tele', f: frames.length - 1, x: o[0], y: o[1] });
    pick(s, ev, frames.length - 1);
    return true;
  }

  function settle(s, frames, ev) {
    for (let n = 0; n < 80 && !s.won; n++) {
      let moved = false, pm = false;
      const p = s.p, dy = p.bal ? -1 : 1;
      if (free(s, p.x, p.y + dy)) { p.y += dy; moved = pm = true; }
      const order = s.boxes.map((b, i) => i).sort((a, b) => s.boxes[b][1] - s.boxes[a][1]);
      for (const i of order) { const b = s.boxes[i]; if (free(s, b[0], b[1] + 1)) { b[1]++; moved = true; } }
      if (!moved) break;
      frames.push(snap(s));
      if (pm) arrive(s, frames, ev);
    }
  }
  const wall = (s, x, y) => { const t = tile(s, x, y); return t === '#' || t === 'i' || (t === 'g' && !gateOpen(s, x, y)); };

  // a: -1 links, 1 rechts, 'down'
  function act(s0, a) {
    const s = clone(s0), ev = [], frames = [snap(s)];
    const p = s.p;
    if (s.won) return { s: s0, moved: false, frames, ev };
    if (a === 'down') {
      if (p.bal) { p.bal = false; ev.push({ e: 'pop', f: 0 }); }
      else if (tile(s, p.x, p.y + 1) === 'd') { setT(s, p.x, p.y + 1, '.'); ev.push({ e: 'dig', f: 0, x: p.x, y: p.y + 1 }); }
      else return { s: s0, moved: false, frames, ev: [{ e: 'bump' }] };
      settle(s, frames, ev);
      return { s, moved: true, frames, ev };
    }
    const nx = p.x + a, t = tile(s, nx, p.y);
    if (wall(s, nx, p.y)) return { s: s0, moved: false, frames, ev: [{ e: 'bump' }] };
    let pushed = -1;
    if (t === 'D') {
      if (p.keys < 1) return { s: s0, moved: false, frames, ev: [{ e: 'locked' }] };
      p.keys--; setT(s, nx, p.y, '.'); ev.push({ e: 'door', f: 0, x: nx, y: p.y });
    } else if (t === 'd') { setT(s, nx, p.y, '.'); ev.push({ e: 'dig', f: 0, x: nx, y: p.y }); }
    else {
      const bi = boxAt(s, nx, p.y);
      if (bi >= 0) {
        if (!free(s, nx + a, p.y)) return { s: s0, moved: false, frames, ev: [{ e: 'bump' }] };
        s.boxes[bi][0] += a; ev.push({ e: 'push', f: 0 }); pushed = bi;
      }
    }
    p.x = nx; frames.push(snap(s));
    let tele = arrive(s, frames, ev);
    if (pushed >= 0) { // geschobene Kiste rutscht auf Eis weiter
      const b = s.boxes[pushed];
      while (tile(s, b[0], b[1] + 1) === 'i' && free(s, b[0] + a, b[1])) { b[0] += a; frames.push(snap(s)); }
    }
    settle(s, frames, ev);
    // Eis: weiterrutschen, solange Eis darunter und frei davor (endet nach einem Teleport)
    while (!s.won && !p.bal && !p.tp && tile(s, p.x, p.y + 1) === 'i' && free(s, p.x + a, p.y)) {
      p.x += a; frames.push(snap(s));
      if (!ev.some(e => e.e === 'slide')) ev.push({ e: 'slide', f: 1 });
      arrive(s, frames, ev); settle(s, frames, ev);
    }
    return { s, moved: true, frames, ev };
  }

  // Prüft, dass nichts in festen Feldern steckt und keine zwei Dinge auf einem Feld sind
  function check(s) {
    const cells = [[s.p.x, s.p.y], ...s.boxes], seen = new Set();
    for (const [x, y] of cells) {
      const k = x + ',' + y; if (seen.has(k)) return 'doppelt ' + k; seen.add(k);
      const t = tile(s, x, y); if (!(t === '.' || t === 'T' || t === 'S' || t === 'g')) return 'in Wand ' + k + ' ' + t;
    }
    return null;
  }

  G.KULLO = { LEVELS, parse, act, tile, clone, key, check, pressed, gateOpen };
  if (typeof module !== 'undefined') module.exports = G.KULLO;
})(typeof window !== 'undefined' ? window : globalThis);

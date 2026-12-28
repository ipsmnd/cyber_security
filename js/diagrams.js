/* Step-through scene engine. Each chapter supplies its own cast (nodes) and script (steps).
   Nodes are drawn as small isometric objects on a tiled floor; messages travel between them as postcards, sealed envelopes or keys. */
(() => {
  const P = 'var(--st-line)', F = 'var(--st-fill)', B = 'var(--st-blue)', R = 'var(--wax)', G = 'var(--kraft)';
  const p = (d, f = 'none', s = P) => `<path d="${d}" fill="${f}" stroke="${s}"/>`, c = (x, y, r, f = F) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${P}"/>`, q = (x, y, w, h, f = F, r = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${P}"/>`;
  /* 48 x 48 drawings */
  const art = {
    person: p('M8 44c0-12 7-17 16-17s16 5 16 17z', B) + c(24, 16, 9, G) + p('M15 15c1-10 17-10 18 0-6 0-9-2-11-4-1 2-4 4-7 4z', P),
    woman: p('M8 44c0-12 7-17 16-17s16 5 16 17z', R) + p('M13 26c-2-20 24-20 22 0z', P) + c(24, 17, 8, G) + p('M16 15c5 0 9-2 11-5 1 3 3 5 5 5', 'none'),
    crowd: c(12, 18, 6, G) + c(36, 18, 6, G) + p('M2 42c0-10 4-15 10-15s10 5 10 15zM26 42c0-10 4-15 10-15s10 5 10 15z', B) + c(24, 14, 7, G) + p('M12 44c0-12 5-18 12-18s12 6 12 18z', R),
    spy: p('M8 44c0-11 7-16 16-16s16 5 16 16z', P) + c(24, 19, 8, G) + p('M10 15h28l-6-3-2-8H18l-2 8z', P) + p('M17 19h5M26 19h5', 'none') + p('M20 31l4 5 4-5', F),
    server: q(9, 4, 30, 12, B) + q(9, 18, 30, 12, F) + q(9, 32, 30, 12, B) + c(33, 10, 2, G) + c(33, 24, 2, R) + c(33, 38, 2, G) + p('M14 10h10M14 24h10M14 38h10'),
    laptop: q(9, 9, 30, 21, B) + q(13, 13, 22, 13, F, 1) + p('M4 38l5-8h30l5 8z', G),
    phone: q(14, 3, 20, 42, B, 4) + q(17, 9, 14, 27, F, 1) + c(24, 40.5, 1.6, G),
    lock: p('M15 22v-7a9 9 0 0 1 18 0v7') + q(9, 21, 30, 23, G, 4) + c(24, 31, 3, P) + p('M24 32v6'),
    open: p('M15 22v-9a9 9 0 0 1 17-4') + q(9, 21, 30, 23, G, 4) + c(24, 31, 3, P) + p('M24 32v6'),
    key: c(14, 24, 10, G) + c(12, 24, 3) + p('M24 21h20v6h-4v5h-5v-5h-3v4h-5v-4h-3z', G),
    eye: p('M3 24c10-17 32-17 42 0-10 17-32 17-42 0z', F) + c(24, 24, 8, R) + c(24, 24, 3, P),
    book: p('M24 11C18 6 10 6 4 8v31c6-2 14-2 20 3 6-5 14-5 20-3V8c-6-2-14-2-20 3z', F) + p('M24 11v31M9 16c4-1 7-1 11 1M9 23c4-1 7-1 11 1M28 17c4-2 7-2 11-1M28 24c4-2 7-2 11-1'),
    gear: p('M21 4h6l1 6 4 2 5-4 4 4-3 5 1 4 6 1v6l-6 1-2 4 4 5-4 4-5-3-4 2-1 5h-6l-1-5-4-2-5 3-4-4 3-5-1-4-6-1v-6l6-1 2-4-4-5 4-4 5 4 4-2z', B) + c(24, 25, 7),
    dice: q(5, 12, 26, 26, F, 5) + c(12, 19, 2, P) + c(24, 31, 2, P) + c(18, 25, 2, P) + p('M31 16l6-6 7 8-3 14-10 4', G) + c(37, 20, 2, P),
    block: p('M24 4l18 10v20L24 44 6 34V14z', B) + p('M24 24l18-10M24 24v20M24 24L6 14') + p('M24 4l18 10-18 10L6 14z', G),
    coin: c(24, 24, 19, G) + c(24, 24, 14, 'none') + p('M19 15h7c6 0 6 8 0 8h-7zM19 23h8c6 0 6 9 0 9h-8zM22 12v3M22 32v4', 'none'),
    shield: p('M24 4l17 6v13c0 11-8 18-17 22C15 41 7 34 7 23V10z', B) + p('M16 24l6 6 11-13', 'none', F),
    cloud: p('M13 38a9 9 0 0 1-1-18c1-13 20-14 23-3 12 0 12 21 0 21z', F) + p('M18 27l6-6 6 6M24 21v12', 'none', R),
    pylon: p('M24 3L12 45M24 3l12 42M20 17h8M17 28h14M14 38h20M20 17l11 11M28 17L17 28M17 28l17 10M31 28L14 38') + p('M8 14h32M10 14v5M38 14v5M12 24h24'),
    plant: p('M4 44V24l10-7v7l10-7v7l10-7v27z', B) + q(35, 6, 8, 38, G, 0) + p('M9 32h5M19 32h5M9 38h5M19 38h5M36 13h6'),
    data: p('M8 11v26c0 8 32 8 32 0V11', B) + `<ellipse cx="24" cy="11" rx="16" ry="6" fill="${G}" stroke="${P}"/>` + p('M8 20c0 8 32 8 32 0M8 29c0 8 32 8 32 0'),
    doc: p('M10 3h20l9 9v33H10z', F) + p('M30 3v9h9M16 20h17M16 27h17M16 34h11'),
    signed: p('M10 3h20l9 9v33H10z', F) + p('M30 3v9h9M16 18h17M16 25h12') + c(31, 35, 7, R) + p('M28 35l2 2 4-4', 'none', F),
    funnel: p('M4 7h40L29 25v17l-10-5V25z', B) + p('M12 13h24', 'none', F),
    scroll: p('M12 6h26v30a6 6 0 0 1-6 6H8a5 5 0 0 0 4-5z', G) + p('M18 14h14M18 21h14M18 28h9'),
    clock: c(24, 24, 19) + p('M24 12v12l8 6') + c(24, 24, 2, R),
    chip: q(11, 11, 26, 26, B) + q(18, 18, 12, 12, G, 1) + p('M17 11V4M24 11V4M31 11V4M17 44v-7M24 44v-7M31 44v-7M11 17H4M11 24H4M11 31H4M44 17h-7M44 24h-7M44 31h-7'),
    wave: p('M3 24c5-20 9-20 14 0s9 20 14 0 9-20 14 0', 'none', B) + p('M3 24h42') + c(17, 24, 3, R) + c(31, 24, 3, G),
    atom: `<g fill="none" stroke="${P}"><ellipse cx="24" cy="24" rx="20" ry="8"/><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(120 24 24)"/></g>` + c(24, 24, 5, R) + c(43, 24, 3, G),
    globe: c(24, 24, 19, B) + p('M5 24h38M24 5c-13 12-13 26 0 38 13-12 13-26 0-38M9 13c9 5 21 5 30 0M9 35c9-5 21-5 30 0', 'none', F),
    net: p('M24 10L9 36M24 10l15 26M9 36h30M24 10v17M9 36l15-9M39 36l-15-9') + c(24, 9, 6, R) + c(9, 37, 6, B) + c(39, 37, 6, B) + c(24, 27, 5, G),
    bug: p('M24 14V6M17 8l4 6M31 8l-4 6M12 22L4 18M12 29H3M12 35l-7 5M36 22l8-4M36 29h9M36 35l7 5') + `<ellipse cx="24" cy="28" rx="12" ry="15" fill="${R}" stroke="${P}"/>` + p('M24 13v30M13 23h22'),
    wall: q(4, 9, 40, 32, R, 0) + p('M4 17h40M4 25h40M4 33h40M17 9v8M31 9v8M11 17v8M24 17v8M37 17v8M17 25v8M31 25v8M11 33v8M24 33v8M37 33v8'),
    finger: p('M10 33c3-6 1-10 2-14 3-12 21-12 24 0 1 6 1 12-1 18M16 38c4-7 1-12 3-18 2-5 8-5 10 0 2 7 1 14-2 21M22 42c3-8 1-14 2-21M8 24c-1-19 25-26 32-8') ,
    brain: p('M23 8c-6-6-14 0-12 6-8 2-8 12-2 15-2 8 7 13 14 9zM25 8c6-6 14 0 12 6 8 2 8 12 2 15 2 8-7 13-14 9z', R) + p('M17 16c3 0 5 2 5 5M14 28c3-2 6-1 8 2M31 16c-3 0-5 2-5 5M34 28c-3-2-6-1-8 2', 'none', F),
    letter: q(4, 10, 40, 28, F) + p('M4 11l20 16 20-16') + c(24, 26, 5, R),
    grid: [0, 1, 2, 3].map(r => [0, 1, 2, 3].map(k => q(5 + k * 10, 4 + r * 10, 8, 8, (r + k) % 3 ? F : (r % 2 ? G : B), 1)).join('')).join(''),
    wheel: c(24, 24, 20, B) + c(24, 24, 13) + p('M24 4v7M24 37v7M4 24h7M37 24h7M10 10l5 5M33 33l5 5M38 10l-5 5M15 33l-5 5') + c(24, 24, 3, R),
    rod: p('M10 38L34 8l6 5-24 30z', G) + p('M14 33l7 6M18 27l8 6M23 21l7 6M28 15l7 6', 'none', R),
    scale: p('M24 6v36M14 43h20M8 13h32M8 13L3 28h10zM40 13l-5 15h10z') + p('M3 28c0 7 10 7 10 0zM35 28c0 7 10 7 10 0z', G),
    chart: p('M5 5v38h39') + q(10, 26, 6, 17, B, 0) + q(19, 12, 6, 31, R, 0) + q(28, 20, 6, 23, B, 0) + q(37, 32, 6, 11, B, 0),
    flag: p('M11 45V4') + p('M11 6c10-5 17 6 29 0v20c-12 6-19-5-29 0z', R),
    card: q(4, 10, 40, 28, B, 4) + q(4, 17, 40, 6, P, 0) + q(9, 28, 10, 6, G, 1),
    curve: p('M5 43V5M5 24h39') + p('M44 6C28 8 26 18 17 18c-10 0-10 12 0 12 9 0 11 10 27 12', 'none', R) + c(17, 18, 3, B) + c(32, 10.5, 3, G),
    list: q(7, 4, 34, 40) + [12, 21, 30].map((y, i) => q(12, y, 6, 6, [B, G, R][i], 1) + p(`M22 ${y + 3}h14`)).join('')
  };
  K.art = (n, s = 48) => `<svg viewBox="0 0 48 48" width="${s}" height="${s}" class="art" aria-hidden="true">${art[n] || art.doc}</svg>`;
  K.artNames = Object.keys(art);


  /* ---- isometric objects. x runs down-right, y down-left, z up. Every object stands on a small plinth. ---- */
  const at3 = (x, y, z = 0) => [(x - y) * .866, (x + y) * .5 - z], pts = a => a.map(q => at3(...q).map(n => n.toFixed(1)).join(',')).join(' ');
  const poly = (a, f) => `<polygon points="${pts(a)}" fill="${f}" stroke="${P}"/>`;
  const BLUE = ['#a9b7ff', '#6f86f2', '#4a61d3'], INK = ['#47508f', '#2c3570', '#1e2554'], GOLD = ['#ffe3a6', '#efc672', '#d5a346'], RED = ['#f0777f', '#d03641', '#a81f2b'], WHITE = ['#ffffff', '#e8ecff', '#cbd3f7'];
  const box = (w, d, h, c, x = 0, y = 0, z = 0) => { const a = x - w / 2, b = x + w / 2, e = y - d / 2, g = y + d / 2, t = z + h; return poly([[a, g, z], [b, g, z], [b, g, t], [a, g, t]], c[1]) + poly([[b, g, z], [b, e, z], [b, e, t], [b, g, t]], c[2]) + poly([[a, e, t], [b, e, t], [b, g, t], [a, g, t]], c[0]); };
  const cyl = (rad, h, c, x = 0, y = 0, z = 0) => { const [u, v] = at3(x, y, z), rx = rad * 1.22, ry = rad * .7; return `<path d="M${u - rx} ${v - h}V${v}A${rx} ${ry} 0 0 0 ${u + rx} ${v}V${v - h}" fill="${c[1]}" stroke="${P}"/><ellipse cx="${u}" cy="${v - h}" rx="${rx}" ry="${ry}" fill="${c[0]}" stroke="${P}"/>`; };
  /* draw flat artwork on the left-hand face of a box whose top-left corner is x, y, z */
  const face = (x, y, z, s) => { const [u, v] = at3(x, y, z); return `<g transform="matrix(.866 .5 0 1 ${u} ${v})">${s}</g>`; };
  const Z = 5, board = n => box(33, 5, 37, WHITE, 0, 0, Z) + face(-16.5, 2.5, Z + 37, `<g transform="translate(1.5 3.5) scale(.625)">${art[n] || art.doc}</g>`);
  const cut = n => `<g class="cut" transform="translate(-19 -50) scale(.86)"><g class="ex" transform="translate(4 2.4)">${art[n]}</g><g class="ex" transform="translate(2 1.2)">${art[n]}</g>${art[n]}</g>`;
  const peg = (x, y, c, top, s = 1) => { const [u, v] = at3(x, y, Z); return `<g transform="translate(${u} ${v}) scale(${s})"><path d="M-12 0C-12-20-8-27 0-27S12-20 12 0C8 7-8 7-12 0z" fill="${c[1]}" stroke="${P}"/><path d="M3-26C9-24 12-16 12 0 10 3 7 4.500 4 5 7-6 7-18 3-26z" fill="${c[2]}"/><path d="M-9-15L7-3" stroke="${P}" stroke-width="2.200"/><rect x="3" y="-6" width="9" height="8" rx="1.500" fill="${GOLD[1]}" stroke="${P}"/><circle cy="-34" r="8.500" fill="#f2cfa0" stroke="${P}"/>${top}</g>`; };
  const cap = `<path d="M-9-35C-10-47 10-47 9-35 4-39-4-39-9-35z" fill="${BLUE[2]}" stroke="${P}"/><path d="M-9-35C-4-39 6-39 13-33 8-34 0-34-9-35z" fill="${P}" stroke="${P}"/>`, hair = `<path d="M-9-24C-13-34-10-45 0-45S13-34 9-24C8-29 8-34 5-38 0-36-4-36-6-38-8-34-8-29-9-24z" fill="#5a2f25" stroke="${P}"/>`, hat = `<path d="M-15-37C-8-34 8-34 15-37L9-39 7-49C3-47-3-47-7-49L-9-39z" fill="${P}" stroke="${P}"/><path d="M-6-33H-2M2-33H6" stroke="${P}" stroke-width="2.500"/>`;
  const shackle = d => `<path d="${d}" fill="none" stroke="${P}" stroke-width="7.500"/><path d="${d}" fill="none" stroke="#c3cbf0" stroke-width="4"/>`;
  const solid = {
    person: () => peg(0, 0, BLUE, cap), woman: () => peg(0, 0, RED, hair), spy: () => peg(0, 0, INK, hat),
    crowd: () => peg(-8, -8, GOLD, cap, .8) + peg(9, -7, RED, hair, .8) + peg(-7, 9, BLUE, cap, .8),
    server: () => box(24, 26, 43, INK, 0, 0, Z) + face(-12, 13, Z + 43, [4, 13, 22, 31].map((y, i) => `<rect x="3" y="${y}" width="18" height="6" rx="1" fill="#0e1337"/><circle cx="17" cy="${y + 3}" r="1.600" fill="${i % 2 ? '#ff7a83' : '#ffd27a'}"/><path d="M6 ${y + 3}h6" stroke="#8fa2ff"/>`).join('')),
    laptop: () => box(32, 22, 2.5, WHITE, 0, 2, Z) + box(32, 2, 23, INK, 0, -9, Z + 2.5) + face(-16, -8, Z + 25.5, `<rect x="2.500" y="2.500" width="27" height="17" fill="#8fa2ff"/><path d="M6 8h14M6 13h9" stroke="#fff" stroke-width="2"/>`),
    phone: () => box(20, 4, 38, INK, 0, 0, Z) + face(-10, 2, Z + 38, `<rect x="2" y="3" width="16" height="28" fill="#8fa2ff"/><path d="M5 9h10M5 14h7" stroke="#fff" stroke-width="2"/><circle cx="10" cy="34.500" r="1.500" fill="#fff"/>`),
    lock: () => { const [u, v] = at3(0, 0, Z + 22); return shackle(`M${u - 9} ${v + 1}V${v - 11}a9 9 0 0 1 18 0V${v + 5}`) + box(28, 14, 22, GOLD, 0, 0, Z) + face(-14, 7, Z + 22, `<circle cx="14" cy="9" r="3" fill="${P}"/><path d="M14 9v7" stroke="${P}" stroke-width="3"/>`); },
    open: () => { const [u, v] = at3(0, 0, Z + 22); return shackle(`M${u - 9} ${v}V${v - 17}a9 9 0 0 1 17-4`) + box(28, 14, 22, GOLD, 0, 0, Z) + face(-14, 7, Z + 22, `<circle cx="14" cy="9" r="3" fill="${P}"/><path d="M14 9v7" stroke="${P}" stroke-width="3"/>`); },
    data: () => cyl(16, 11, BLUE, 0, 0, Z) + cyl(16, 11, WHITE, 0, 0, Z + 13) + cyl(16, 11, RED, 0, 0, Z + 26),
    block: () => box(29, 29, 27, BLUE, 0, 0, Z) + face(-14.5, 14.5, Z + 27, `<path d="M6 8h17M6 14h17M6 20h10" stroke="#fff" stroke-width="2.400"/>`),
    coin: () => [0, 1, 2, 3].map(i => cyl(14, 5, GOLD, i % 2 ? 1.5 : -1, i % 2 ? -1 : 1, Z + i * 6)).join('') + `<path d="M-5-32L5-32M0-35v6" stroke="${P}" stroke-width="2"/>`,
    wall: () => box(36, 9, 30, RED, 0, 0, Z) + face(-18, 4.5, Z + 30, `<path d="M0 7.500h36M0 15h36M0 22.500h36M12 0v7.500M26 0v7.500M6 7.500V15M19 7.500V15M31 7.500V15M12 15v7.500M26 15v7.500M6 22.500V30M19 22.500V30M31 22.500V30" stroke="#fbd0d3" stroke-width="1.400"/>`),
    book: () => box(30, 24, 8, RED, 0, 0, Z) + box(28, 22, 7, BLUE, 1, 0, Z + 8) + box(25, 21, 7, GOLD, -1, 1, Z + 15),
    chip: () => [-10, 0, 10].map(i => box(36, 3, 2, GOLD, 0, i, Z) + box(3, 36, 2, GOLD, i, 0, Z)).join('') + box(28, 28, 7, INK, 0, 0, Z + 2) + box(13, 13, 4, GOLD, 0, 0, Z + 9),
    plant: () => box(12, 12, 40, RED, -9, -9, Z) + box(32, 17, 18, BLUE, 0, 7, Z) + face(-16, 15.5, Z + 18, `<path d="M4 6h5v5H4zM13 6h5v5h-5zM22 6h5v5h-5z" fill="#ffe3a6" stroke="${P}"/>`),
    grid: () => [-1, 0, 1].flatMap(y => [-1, 0, 1].map(x => box(9.5, 9.5, [8, 20, 13, 25, 10, 17, 14, 22, 7][(y + 1) * 3 + x + 1], [BLUE, WHITE, GOLD][(x + y + 5) % 3], x * 10.5, y * 10.5, Z))).join(''),
    chart: () => [[-11, 14, BLUE], [0, 38, RED], [11, 24, GOLD]].map(([x, h, c]) => box(9, 14, h, c, x, 0, Z)).join(''),
    pylon: () => `<path d="M-14 0L-3-52H3L14 0M-6 5L-1-52M-11-14L10-14M-14 0L9-22M14 0L-9-22M-9-22L5-40M9-22L-5-40M-18-38H18M-13-28H13" fill="none" stroke="var(--post)" stroke-width="2.600"/><path d="M-18-38v5M18-38v5M-13-28v4M13-28v4" stroke="#d03641" stroke-width="4"/>`
  };
  const flat = new Set('globe atom brain bug cloud shield key gear wheel dice eye flag scale curve'.split(' '));
  const iso3 = n => solid[n] ? solid[n]() : flat.has(n) ? cut(n) : board(n);

  const wrapLabel = (s, lim = 13) => { const w = s.split(' '); if (s.length < lim || w.length < 2) return [s]; let a = '', i = 0; while (i < w.length - 1 && (a + w[i]).length < s.length / 2) a += w[i++] + ' '; return a ? [a.trim(), w.slice(i).join(' ')] : [w[0], w.slice(1).join(' ')]; };
  const text = (x, y, s, z, cls = '') => `<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" class="${cls}">${K.esc(s)}</text>`;

  K.scene = (host, d, opt = {}) => {
    let step = 0, t = 0, last = 0, playing = !K.calm(), raf = 0, seen = false, picked = null, W = 0;
    const token = a => {
      const w = Math.max(38, a.l.length * 8.2 + 16);
      const pic = a.k === 'key' ? `<circle cx="-9" r="7" class="k"/><circle cx="-9" r="2.5" class="hole"/><path d="M-2-2.5h19v5h-4v5h-4v-5H-2z" class="k"/>` : a.k === 'lock' ? `<rect x="-19" y="-13" width="38" height="26" rx="2" class="env"/><path d="M-19-12L0 4l19-16" class="fold"/><circle cy="2" r="6" class="seal"/>` : a.k === 'bad' ? `<path d="M0-15l15 27h-30z" class="bad"/><path d="M0-6v9M0 7v1.5" class="x"/>` : `<rect x="-19" y="-13" width="38" height="26" rx="2" class="pc"/><rect x="9" y="-9" width="6" height="8" class="seal"/><path d="M-14-7H4M-14-1H4M-14 5h18" class="ln"/>`;
      return `<g class="tok">${pic}${a.l ? `<g transform="translate(0 27)"><rect x="${-w / 2}" y="-11" width="${w}" height="21" rx="10.5" class="pill"/>${text(0, 4.5, a.l, 13, 'mono')}</g>` : ''}</g>`;
    };
    host.classList.add('scene');
    host.innerHTML = `${opt.head || ''}<div class="stage">${opt.goals ? '<dl class="tally"></dl>' : ''}<svg role="img" aria-label="${K.esc(opt.label || 'Animated diagram')}"></svg><div class="ctl"><button data-a="replay" aria-label="Replay this step">${K.ico.replay}</button><button data-a="play" aria-label="Play or pause">${playing ? K.ico.pause : K.ico.play}</button></div>${opt.goals ? `<ul class="key">${[['open', 'Anyone can read'], ['lock', 'Sealed'], ['key', 'Key'], ['bad', 'Attack']].filter(k => d.s.some(s => s[0].some(a => a.k === k[0]))).map(k => `<li><svg viewBox="-22 -17 44 34" width="30" height="23" aria-hidden="true">${token({ k: k[0], l: '' })}</svg>${k[1]}</li>`).join('')}</ul>` : ''}</div>
      <div class="tell"><p class="count"></p><h3></h3><p class="cap" aria-live="polite"></p><p class="info">Select any object to see what it does.</p>${opt.goals ? `<div class="goals"><h4>What you will learn</h4><ul>${opt.goals.map(g => `<li>${K.ico.check}<span>${K.md(g)}</span></li>`).join('')}</ul></div>` : ''}<div class="go"><button class="btn ghost" data-a="prev">${K.ico.prev}Back</button><button class="btn" data-a="next"><span>Next</span>${K.ico.next}</button></div>${opt.goals ? '<p class="kb"><kbd>←</kbd> <kbd>→</kbd> step, <kbd>R</kbd> replay, <kbd>Space</kbd> pause</p>' : ''}</div>
      <ol class="rail">${d.s.map((s, i) => `<li><button data-i="${i}"><i>${i + 1}</i><span>${K.esc(s[1])}</span></button></li>`).join('')}</ol>`;
    const svg = K.$('.stage>svg', host), by = Object.fromEntries(d.n.map(n => [n[0], n]));
    /* the drawing is as wide as its panel, so labels keep their real size */
    const vw = () => Math.max(360, Math.min(800, W)), narrow = () => vw() < 480, pos = n => { const m = narrow() ? 48 : 58; return [m + n[2] * (vw() - 2 * m) / 10, (narrow() ? 60 : 62) + n[3] * 66]; };
    const pairs = [...new Set(d.s.flatMap(s => s[0].filter(a => a.t).map(a => [a.f, a.t].sort().join('~'))))];
    const bend = (a, b) => { const [x1, y1] = pos(by[a]), [x2, y2] = pos(by[b]), L = Math.hypot(x2 - x1, y2 - y1) || 1, k = Math.min(34, L * .12) * (a < b ? 1 : -1); return [x1, y1, (x1 + x2) / 2 - (y2 - y1) / L * k, (y1 + y2) / 2 + (x2 - x1) / L * k, x2, y2]; };
    const at = (b, u) => [0, 1].map(i => (1 - u) ** 2 * b[i] + 2 * u * (1 - u) * b[i + 2] + u * u * b[i + 4]);
    let toks = [];
    const draw = () => {
      W = svg.parentNode.clientWidth || 800; const w = vw(), maxy = Math.max(...d.n.map(n => n[3])), h = 62 + maxy * 66 + 74, half = narrow() ? 27 : 34;
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      const acts = d.s[step][0], on = new Set(acts.flatMap(a => a.t ? [a.f, a.t] : [a.f])), bad = new Set(acts.filter(a => a.k === 'bad').flatMap(a => a.t ? [a.t] : [a.f]));
      const live = new Set(acts.filter(a => a.t).map(a => [a.f, a.t].sort().join('~')));
      svg.innerHTML = `<defs><pattern id="floor" width="55.4" height="32" patternUnits="userSpaceOnUse"><path d="M27.7 0L55.400 16 27.700 32 0 16z" class="tile"/></pattern></defs><rect x="-1994.4" y="-992" width="5000" height="3000" fill="url(#floor)"/>` + pairs.map(k => { const [a, b] = k.split('~'), v = bend(a, b); return `<path d="M${v[0]} ${v[1]}Q${v[2]} ${v[3]} ${v[4]} ${v[5]}" class="wire${live.has(k) ? ' live' : ''}"/>`; }).join('')
        + d.n.map(n => { const [x, y] = pos(n), L = wrapLabel(n[4], narrow() ? 9 : 13); return `<g class="stamp${on.has(n[0]) ? ' on' : ''}${bad.has(n[0]) ? ' danger' : ''}${picked === n[0] ? ' picked' : ''}" data-n="${n[0]}" tabindex="0" role="button" aria-label="${K.esc(n[4])}: ${K.esc(n[5])}" transform="translate(${x} ${y})"><g transform="translate(0 ${half * .47}) scale(${half / 34})" class="art"><path class="halo" d="${`M${at3(-27, -27)}L${at3(27, -27)}L${at3(27, 27)}L${at3(-27, 27)}z`}"/>${box(40, 40, Z, ['var(--p0)', 'var(--p1)', 'var(--p2)'])}${iso3(n[1])}</g>${L.map((s, i) => text(0, half + (narrow() ? 14 : 17) + i * (narrow() ? 13 : 15), s, narrow() ? 13 : 14, 'lab')).join('')}</g>`; }).join('')
        + acts.filter(a => a.t).map(token).join('');
      toks = K.$$('.tok', svg).map((g, i) => ({ g, b: (() => { const a = acts.filter(z => z.t)[i], v = bend(a.f, a.t); const k = [a.f, a.t].sort(), z = bend(k[0], k[1]); return a.f === k[0] ? z : [z[4], z[5], z[2], z[3], z[0], z[1]]; })() }));
      place();
    };
    /* counters add up everything sent from step 1 to the step on screen */
    const tally = () => { const b = K.$('.tally', host); if (!b) return; const n = { open: 0, lock: 0, bad: 0 }; d.s.slice(0, step + 1).forEach(s => s[0].forEach(a => { if (a.k in n) n[a.k]++; })); b.innerHTML = [['open', 'Sent in the open'], ['lock', 'Sent sealed'], ['bad', 'Attack moves']].map(([k, t]) => `<div class="${k}${n[k] ? ' some' : ''}"><dt>${t}</dt><dd>${n[k]}</dd></div>`).join(''); };
    const SLOT = 1900, place = () => {
      const n = toks.length; if (!n) return;
      const cyc = n * SLOT + 900, c = t % cyc;
      toks.forEach((k, i) => {
        let u, o = 1;
        if (!playing && t === 0) u = .5; else { u = (c - i * SLOT) / (SLOT * .86); o = u < 0 ? 0 : 1; u = Math.max(0, Math.min(1, u)); if (u === 1 && c > (i + 1) * SLOT + 300) o = 0; u = u * u * (3 - 2 * u); u = .12 + u * .76; }
        const [x, y] = at(k.b, u); k.g.setAttribute('transform', `translate(${x} ${y})`); k.g.style.opacity = o;
      });
    };
    const tick = now => { raf = 0; if (!host.isConnected) return; if (playing && seen) { t += Math.min(60, now - last); place(); last = now; raf = requestAnimationFrame(tick); } };
    const run = () => { if (!raf && playing && seen) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    const show = i => {
      step = Math.max(0, Math.min(d.s.length - 1, i)); t = 0;
      K.$('.count', host).textContent = `Step ${step + 1} of ${d.s.length}`; K.$('h3', host).textContent = d.s[step][1]; K.$('.cap', host).innerHTML = K.md(d.s[step][2]);
      K.$$('.rail button', host).forEach((b, j) => { b.setAttribute('aria-current', j === step ? 'step' : 'false'); b.classList.toggle('past', j < step); });
      K.$('[data-a=prev]', host).disabled = step === 0; const nx = K.$('[data-a=next]', host); const end = step === d.s.length - 1; nx.disabled = end && !opt.finish;
      if (opt.goals) { K.$('span', nx).textContent = end ? 'Read the lesson' : 'Next: ' + d.s[step + 1][1]; K.$$('.goals li', host).forEach((l, i, a) => l.classList.toggle('got', step >= Math.round((i + 1) / a.length * (d.s.length - 1)))); }
      tally(); if (seen) { draw(); run(); }
    };
    const pick = g => { picked = g.dataset.n; const n = by[picked]; K.$('.info', host).innerHTML = `<b>${K.esc(n[4])}.</b> ${K.md(n[5])}`; K.$$('.stamp', svg).forEach(x => x.classList.toggle('picked', x.dataset.n === picked)); };
    const act = { prev: () => show(step - 1), next: () => step === d.s.length - 1 && opt.finish ? opt.finish() : show(step + 1), replay: () => { t = 0; if (!playing) act.play(); place(); run(); }, play: () => { playing = !playing; K.$('[data-a=play]', host).innerHTML = playing ? K.ico.pause : K.ico.play; run(); } };
    host.addEventListener('click', e => { const g = e.target.closest('.stamp'); if (g) return pick(g); const b = e.target.closest('button'); if (!b) return; if (b.dataset.i) show(+b.dataset.i); else act[b.dataset.a](); });
    host.addEventListener('mouseover', e => { const g = e.target.closest('.stamp'); if (g && g.dataset.n !== picked) pick(g); });
    host.addEventListener('keydown', e => { const g = e.target.closest('.stamp'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(g); } else if (e.key === 'ArrowRight') show(step + 1); else if (e.key === 'ArrowLeft') show(step - 1); });
    show(0);
    if (opt.goals) { /* lesson pages: keys work anywhere while the scene is on screen */
      const keys = e => { if (e.ctrlKey || e.metaKey || e.altKey || K.$('dialog[open]') || /INPUT|SELECT|TEXTAREA|PRE/.test(e.target.tagName) || !host.offsetParent || host.getBoundingClientRect().bottom < 200) return; const on = e.target.closest('button,a,summary,.stamp'); if (e.key === 'ArrowRight' && !host.contains(e.target)) show(step + 1); else if (e.key === 'ArrowLeft' && !host.contains(e.target)) show(step - 1); else if (e.key.toLowerCase() === 'r') act.replay(); else if (e.key === ' ' && !on) { e.preventDefault(); act.play(); } };
      addEventListener('keydown', keys); opt.off(() => removeEventListener('keydown', keys));
    }
    /* lazy: nothing is drawn or animated until the scene is near the screen */
    const io = new IntersectionObserver(es => { const was = seen; seen = es[es.length - 1].isIntersecting; if (seen) { if (!was) draw(); run(); } }, { rootMargin: '200px' }); io.observe(host);
    let lw = 0; const ro = new ResizeObserver(() => { const w = svg.parentNode.clientWidth; if (seen && Math.abs(w - lw) > 4) { lw = w; draw(); } }); ro.observe(svg.parentNode);
    return { show };
  };

  K.views.diagrams = sub => {
    const n = +sub || 1, c = K.chapter(n);
    return { title: 'Diagram viewer', html: `<div class="wrap page"><h1>Diagram viewer</h1><p class="lede">All 80 animated scenes in one place. Choose one, then step through it.</p>
      <label class="pick">Scene <select id="dgm">${K.courses.map(k => `<optgroup label="${K.esc(k.title)}">${k.chapters.map(x => `<option value="${x.n}"${x.n === n ? ' selected' : ''}>${x.n}. ${K.esc(x.title)}</option>`).join('')}</optgroup>`).join('')}</select></label>
      <div id="big"></div><p><a class="btn ghost" id="dgl" href="#chapter-${K.pad(n)}">Read this chapter${K.ico.next}</a></p></div>`,
      after() { K.scene(K.$('#big'), c.scene, { label: c.title }); K.$('#dgm').onchange = e => { location.hash = 'diagrams-' + e.target.value; }; } };
  };
})();

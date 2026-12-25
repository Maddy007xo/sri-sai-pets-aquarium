/* Paints Noah hair by hair on canvas. Units: 200 x 250. Returns transparent layers. */
function paintNoah({ coat = 1, S = 5, seed = 7 } = {}) {
  let s = seed; const R = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const rnd = (a, b) => a + (b - a) * R();
  const lerp = (a, b, t) => a + (b - a) * t, cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const smooth = (a, b, v) => { const t = cl((v - a) / (b - a)); return t * t * (3 - 2 * t); };
  const hash = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
  const noise = (x, y) => { const X = Math.floor(x), Y = Math.floor(y), u = smooth(0, 1, x - X), v = smooth(0, 1, y - Y); return lerp(lerp(hash(X, Y), hash(X + 1, Y), u), lerp(hash(X, Y + 1), hash(X + 1, Y + 1), u), v); };
  const layer = () => { const c = document.createElement("canvas"); c.width = 200 * S; c.height = 250 * S; const g = c.getContext("2d"); g.scale(S, S); g.lineCap = "round"; return g; };
  const WHITE = [[118, 116, 120], [196, 192, 190], [240, 236, 230], [255, 254, 251]], BLACK = [[6, 7, 9], [20, 22, 26], [47, 51, 57], [112, 119, 128]];
  const tone = (ramp, l) => { const t = cl(l) * 3, i = Math.min(2, Math.floor(t)), f = t - i; return ramp[i].map((v, k) => Math.round(lerp(v, ramp[i + 1][k], f))); };
  const light = (e, x, y) => { let nx = (x - e[0]) / e[2], ny = (y - e[1]) / e[3]; const q = nx * nx + ny * ny; if (q > 1) { nx /= Math.sqrt(q); ny /= Math.sqrt(q); } const nz = Math.sqrt(Math.max(0, 1 - Math.min(1, q))); return 0.36 + 0.66 * Math.max(0, -0.42 * nx - 0.6 * ny + 0.68 * nz); };
  function hair(g, x, y, a, len, w, col, alpha, bend) {
    const mx = x + Math.cos(a) * len * 0.5, my = y + Math.sin(a) * len * 0.5, a2 = a + bend, tx = mx + Math.cos(a2) * len * 0.5, ty = my + Math.sin(a2) * len * 0.5, px = -Math.sin(a) * w, py = Math.cos(a) * w;
    g.globalAlpha = alpha; g.fillStyle = `rgb(${col})`; g.beginPath(); g.moveTo(x - px * 0.6, y - py * 0.6); g.quadraticCurveTo(mx - px, my - py, tx, ty); g.quadraticCurveTo(mx + px, my + py, x + px * 0.6, y + py * 0.6); g.fill(); g.globalAlpha = 1;
  }
  /** e: [cx,cy,rx,ry]; inside/flow/order/black/len per point; shade darkens (0..1). */
  function fur(g, { e, n, inside, flow, order, black = () => 0, len = 9, w = 0.42, shade = () => 1, lockF = [0.3, 0.07], base = true, lit = e }) {
    const pts = [];
    for (let i = 0, guard = 0; i < n && guard < n * 8; guard++) { const x = rnd(e[0] - e[2], e[0] + e[2]), y = rnd(e[1] - e[3], e[1] + e[3]); if (inside ? !inside(x, y) : ((x - e[0]) / e[2]) ** 2 + ((y - e[1]) / e[3]) ** 2 > 1) continue; pts.push([x, y, order(x, y) + rnd(-3, 3)]); i++; }
    pts.sort((a, b) => b[2] - a[2]);
    const draw = (x, y, under) => {
      const a0 = flow(x, y), across = x * -Math.sin(a0) + y * Math.cos(a0), along = x * Math.cos(a0) + y * Math.sin(a0);
      const lock = noise(across * lockF[0] + 40, along * lockF[1] + 9), fine = noise(across * 1.3 + 7, along * 0.12);
      const b = black(x, y) > 0.5 + rnd(-0.16, 0.16);
      let l = light(lit, x, y) * shade(x, y) + (lock - 0.5) * 0.34 + (fine - 0.5) * 0.16 + rnd(-0.06, 0.06);
      if (b) l = l * 0.72 - 0.1 + 0.5 * Math.pow(cl(light(lit, x, y) - 0.62) / 0.4, 2) * lock;
      if (under) l -= 0.22;
      const c = tone(b ? BLACK : WHITE, l), L = (typeof len === "function" ? len(x, y) : len) * rnd(0.7, 1.25);
      hair(g, x, y, a0 + (lock - 0.5) * 0.55 + rnd(-0.09, 0.09), L, (under ? 2.6 : rnd(0.7, 1.25)) * w, c, under ? 1 : rnd(0.72, 1), rnd(-0.22, 0.22) + (lock - 0.5) * 0.5);
    };
    if (base) for (const [x, y] of pts.filter((_, i) => i % 3 === 0)) draw(x, y, true);
    for (const [x, y] of pts) draw(x, y, false);
  }
  const shadow = (g, x, y, rx, ry, o, inside = true) => { g.save(); if (inside) g.globalCompositeOperation = "source-atop"; g.translate(x, y); g.scale(1, ry / rx); const k = g.createRadialGradient(0, 0, 0, 0, 0, rx); k.addColorStop(0, `rgba(12,20,30,${o})`); k.addColorStop(1, "rgba(12,20,30,0)"); g.fillStyle = k; g.fillRect(-rx, -rx, 2 * rx, 2 * rx); g.restore(); };
  const PI = Math.PI, down = PI / 2;

  /* ── front leg with paw, drawn around its own position ── */
  function leg(g, x, top, bottom, lean = 0) {
    const cy = (top + bottom) / 2, h = (bottom - top) / 2, half = (y) => lerp(12.5, 8.6, smooth(top, bottom - 14, y));
    const ax = (y) => x + lean * ((y - top) / (bottom - top));
    // paw: three rounded toes
    fur(g, { e: [ax(bottom) , bottom - 3, 13.5, 8.5], n: 1500, flow: (px, py) => down + (ax(bottom) - px) * 0.045 * -1 * -1, order: (px, py) => py, len: 4.2, w: 0.42, lockF: [0.5, 0.1] });
    g.save(); g.globalCompositeOperation = "source-atop"; g.lineWidth = 1.1; g.strokeStyle = "rgba(60,56,62,.5)";
    for (const d of [-4.6, 0.4, 5.2]) { g.beginPath(); g.moveTo(ax(bottom) + d, bottom - 5); g.quadraticCurveTo(ax(bottom) + d * 1.15, bottom, ax(bottom) + d * 1.1, bottom + 4.6); g.stroke(); } g.restore();
    g.fillStyle = "#2a2628"; for (const d of [-7.4, -2.2, 3, 7.8]) { g.beginPath(); g.ellipse(ax(bottom) + d, bottom + 4.6 - Math.abs(d) * 0.16, 0.95, 1.5, 0, 0, 7); g.fill(); }
    fur(g, { e: [x + lean / 2, cy - 3, 20, h], n: 4200, lit: [x + lean / 2, cy - 14, 13, h * 1.5], inside: (px, py) => Math.abs(px - ax(py)) < half(py) && py > top + 16 * noise(px * 0.5, x) + 12 * R(), flow: (px, py) => down + (ax(py) - px) * 0.012, order: (px, py) => py, len: 11 * coat, w: 0.44, lockF: [0.42, 0.05] });
  }

  /* ── body ── */
  const body = layer();
  const saddle = (x, y) => smooth(126, 136, x + (noise(y * 0.12, 3) - 0.5) * 16 - (y - 170) * 0.1);
  // tail plume curling over the back
  fur(body, { e: [163, 150, 14, 23], n: 2600, flow: (x, y) => Math.atan2(y - 168, x - 154) + 0.7, order: (x, y) => Math.hypot(x - 154, y - 168), len: 14 * coat, black: (x, y) => smooth(156, 146, y), lit: [163, 148, 24, 34] });
  // back and haunch
  fur(body, { e: [136, 186, 45, 47], n: 11000, flow: (x, y) => down - (x - 118) * 0.011, order: (x, y) => y, len: 15 * coat, black: saddle, shade: (x, y) => lerp(1, 0.78, smooth(200, 235, y)) });
  // rounded thigh and hind paw
  fur(body, { e: [147, 208, 27, 25], n: 5200, flow: (x, y) => down + (x - 147) * -0.012, order: (x, y) => y, len: 12 * coat, black: (x, y) => smooth(212, 203, y + (noise(x * 0.2, 5) - 0.5) * 12) * saddle(x + 8, y), shade: () => 1.04 });
  fur(body, { e: [136, 234, 17, 7.5], n: 1700, flow: (x) => down + (136 - x) * 0.03, order: (x, y) => y, len: 4.5 });
  shadow(body, 122, 214, 14, 34, 0.42);
  // neck, hidden behind the beard
  fur(body, { e: [101, 146, 35, 19], n: 3600, flow: (x) => down - (x - 98) * 0.012, order: (x, y) => y, len: 13, black: (x, y) => smooth(124, 131, x) });
  // chest: full ruff that parts in the middle
  fur(body, { e: [98, 176, 37, 45], n: 11500, flow: (x, y) => down - (x - 98) * 0.0135, order: (x, y) => y, len: 16 * coat, black: (x, y) => smooth(124, 133, x - (y - 160) * 0.12), shade: (x, y) => lerp(1.05, 0.72, smooth(196, 222, y)) });
  shadow(body, 97, 216, 13, 24, 0.5);
  leg(body, 113, 178, 235, 3);
  shadow(body, 97, 136, 50, 26, 0.72); shadow(body, 97, 146, 40, 24, 0.3);

  /* ── the leg that waves ── */
  const arm = layer(); leg(arm, 81, 176, 235, -2);
  // feather the shoulder so it melts into the chest
  arm.save(); arm.globalCompositeOperation = "destination-in"; const fg = arm.createLinearGradient(0, 172, 0, 192); fg.addColorStop(0, "rgba(0,0,0,0)"); fg.addColorStop(1, "#000"); arm.fillStyle = fg; arm.fillRect(0, 0, 200, 250); arm.restore();

  /* ── head ── */
  const head = layer(), H = [96, 92, 47, 45];
  const earIn = (sgn) => (x, y) => { const u = (x - 96) * sgn; const t = (y - 58) / 78; if (t < 0 || t > 1) return false; const c = 41 + 11 * Math.sin(t * 2.3), w = (6 + 12 * Math.sin(Math.min(1, t * 1.6 + 0.16) * PI * 0.6)) * (1 - 0.8 * smooth(0.55, 1, t)); return Math.abs(u - c) < w; };
  const ear = (sgn) => fur(head, { e: [96 + sgn * 50, 97, 24, 40], n: 8200, inside: earIn(sgn), flow: (x, y) => down - sgn * lerp(0.62, -0.16, smooth(58, 100, y)), order: (x, y) => y, len: (x, y) => 25 * coat * lerp(0.75, 1.15, noise(x * 0.35, 11)), w: 0.46, black: () => 1, lit: [96 + sgn * 48, 96, 27, 54], lockF: [0.34, 0.025] });
  ear(-1); ear(1);
  // back of the head and cheeks
  const face = [96, 97];
  const radial = (x, y) => { const a = Math.atan2(y - face[1], x - face[0]); const up = smooth(96, 62, y); return Math.atan2(Math.sin(a) + 0.5 - up * 0.5, Math.cos(a)); };
  const blaze = (x, y) => { const half = lerp(11, 7, smooth(50, 80, y)) + smooth(86, 112, y) * 34 + (noise(y * 0.2, 2) - 0.5) * 3; return smooth(half - 1.5, half + 1.5, Math.abs(x - 96)); };
  fur(head, { e: H, n: 15000, flow: radial, order: (x, y) => Math.hypot(x - face[0], y - face[1]), len: (x, y) => lerp(5.5, 13 * coat, smooth(12, 44, Math.hypot(x - face[0], y - face[1]))), black: blaze, w: 0.4, shade: (x, y) => lerp(1.06, 0.8, smooth(112, 138, y)) });
  for (const x of [77, 115]) fur(head, { e: [x, 75.5, 5, 3.2], n: 260, flow: (a, b) => Math.atan2(b - 97, a - 96), order: (a, b) => -b, len: 5, w: 0.34, shade: () => 0.62, base: false, lit: [x, 78, 14, 12] });
  shadow(head, 74, 90, 17, 15, 0.45); shadow(head, 118, 90, 17, 15, 0.45);

  const eyes = layer(), lids = layer();
  const eye = (x) => {
    const g = eyes, y = 91, r = 10, o = x < 96 ? -1 : 1;
    g.fillStyle = "#08080a"; g.beginPath(); g.ellipse(x, y, r + 1.9, r + 1.3, 0, 0, 7); g.fill();
    let k = g.createRadialGradient(x, y + 4, 0.5, x, y, r); k.addColorStop(0, "#8c5a34"); k.addColorStop(0.4, "#4b2a16"); k.addColorStop(0.8, "#1d0f08"); k.addColorStop(1, "#070405"); g.fillStyle = k; g.beginPath(); g.ellipse(x, y, r, r, 0, 0, 7); g.fill();
    for (let i = 0; i < 90; i++) { const a = rnd(0, 6.283), q = rnd(0.55, 0.9); g.strokeStyle = `rgba(190,124,72,${rnd(0.04, 0.2) * (0.5 + 0.5 * Math.sin(a))})`; g.lineWidth = 0.3; g.beginPath(); g.moveTo(x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5); g.lineTo(x + Math.cos(a) * r * q, y + Math.sin(a) * r * q); g.stroke(); }
    g.fillStyle = "#020203"; g.beginPath(); g.ellipse(x, y, r * 0.55, r * 0.57, 0, 0, 7); g.fill();
    k = g.createLinearGradient(0, y - r, 0, y); k.addColorStop(0, "rgba(190,214,226,.42)"); k.addColorStop(1, "rgba(190,214,226,0)"); g.fillStyle = k; g.beginPath(); g.ellipse(x, y - r * 0.4, r * 0.72, r * 0.45, 0, 0, 7); g.fill();
    g.fillStyle = "rgba(255,255,255,.96)"; g.beginPath(); g.ellipse(x - 3, y - 3.5, 2.5, 2.8, -0.4, 0, 7); g.fill(); g.fillStyle = "rgba(255,255,255,.5)"; g.beginPath(); g.ellipse(x + 3.2, y + 3.6, 1.1, 0.9, 0, 0, 7); g.fill();
    g.strokeStyle = "rgba(224,190,176,.35)"; g.lineWidth = 0.55; g.beginPath(); g.ellipse(x, y, r + 0.4, r + 0.2, 0, 0.35, PI - 0.35); g.stroke();
    // brow hairs fall over the top of the eye
    for (const [G, m] of [[eyes, 46]]) for (let i = 0; i < m; i++) { const a = rnd(-PI * 0.94, -PI * 0.06), px = x + Math.cos(a) * (r + 3.4), py = y + Math.sin(a) * (r + 3.2); hair(G, px, py, a + PI + o * -0.5 * Math.sin(a) + rnd(-0.35, 0.35), rnd(1.8, 3.2), 0.28, tone(BLACK, rnd(0.2, 0.62)), 0.95, rnd(-0.3, 0.3)); }
    fur(lids, { e: [x, y, r + 3, r + 2.6], n: 1100, flow: () => down - o * 0.35, order: (a, b) => b, len: 5, black: () => 1, lit: [x, y + 4, 16, 16] });
    lids.strokeStyle = "#030304"; lids.lineWidth = 1.3; lids.beginPath(); lids.arc(x, y - 3, r + 0.5, 0.45, PI - 0.45); lids.stroke();
  };
  eye(73); eye(119);

  /* ── muzzle: over the eyes' lower edge ── */
  const muzzle = layer();
  // beard, mouth, tongue
  fur(muzzle, { e: [96, 131, 19, 13], n: 3000, flow: (x) => down - (x - 96) * 0.022, order: (x, y) => y, len: 14 * coat, shade: () => 0.86 });
  shadow(muzzle, 96, 126, 20, 9, 0.6);
  const NX = 96, NY = 107;
  for (const sgn of [-1, 1]) fur(muzzle, { e: [96 + sgn * 13.5, 113, 16.5, 11.5], n: 4300, flow: (x, y) => { const a = Math.atan2(y - NY + 3, x - NX); return Math.atan2(Math.sin(a) + 0.75, Math.cos(a) + sgn * 0.42); }, order: (x, y) => Math.hypot(x - NX, y - NY), len: (x, y) => lerp(4, 14 * coat, smooth(5, 24, Math.hypot(x - NX, y - NY))), lit: [96 + sgn * 11, 114, 22, 17], w: 0.38 });
  // bridge of the nose, hair standing up between the eyes
  fur(muzzle, { e: [96, 97, 7.5, 9.5], n: 1700, flow: (x, y) => Math.atan2(y - 108, (x - 96) * 1.7), order: (x, y) => -y, len: 5.2, lit: [96, 100, 20, 24], w: 0.36 });
  shadow(muzzle, 96, 113, 9, 6, 0.4);
  { const g = muzzle; const k = g.createRadialGradient(93.5, 101.5, 0.5, 96, 106, 10.5); k.addColorStop(0, "#6e747b"); k.addColorStop(0.3, "#32363b"); k.addColorStop(0.75, "#121417"); k.addColorStop(1, "#050506"); g.fillStyle = k; g.beginPath(); g.moveTo(96, 100.6); g.bezierCurveTo(101, 100, 105.4, 102, 105, 106); g.bezierCurveTo(104.6, 110, 99.5, 112, 96, 113); g.bezierCurveTo(92.5, 112, 87.4, 110, 87, 106); g.bezierCurveTo(86.6, 102, 91, 100, 96, 100.6); g.fill();
    g.fillStyle = "#000"; for (const d of [-1, 1]) { g.beginPath(); g.ellipse(96 + d * 4.6, 107.3, 2.3, 1.5, d * -0.45, 0, 7); g.fill(); } g.strokeStyle = "rgba(0,0,0,.8)"; g.lineWidth = 0.7; g.beginPath(); g.moveTo(96, 107); g.lineTo(96, 118.5); g.stroke();
    for (let i = 0; i < 160; i++) { const a = rnd(0, 6.283), q = Math.sqrt(R()); g.fillStyle = `rgba(200,212,220,${rnd(0.03, 0.14)})`; g.beginPath(); g.arc(96 + Math.cos(a) * 7.6 * q, 105 + Math.sin(a) * 3.6 * q, 0.28, 0, 7); g.fill(); }
    g.fillStyle = "rgba(255,255,255,.55)"; g.beginPath(); g.ellipse(93.6, 102.7, 2.9, 0.95, -0.1, 0, 7); g.fill();
    g.lineWidth = 0.8; g.strokeStyle = "rgba(40,30,34,.6)"; for (const d of [-1, 1]) { g.beginPath(); g.moveTo(96, 118); g.quadraticCurveTo(96 + d * 4, 123, 96 + d * 11, 120.5); g.stroke(); }
    g.fillStyle = "#2b1216"; g.beginPath(); g.moveTo(88.5, 121.6); g.quadraticCurveTo(93, 122.6, 96, 118.6); g.quadraticCurveTo(99, 122.6, 103.5, 121.6); g.quadraticCurveTo(103, 130, 96, 130.6); g.quadraticCurveTo(89, 130, 88.5, 121.6); g.fill();
    { const t = g.createLinearGradient(90, 122, 101, 136); t.addColorStop(0, "#a8485a"); t.addColorStop(0.35, "#e8868f"); t.addColorStop(0.7, "#ee9aa0"); t.addColorStop(1, "#cf6a76"); g.fillStyle = t; g.beginPath(); g.moveTo(91, 123.6); g.quadraticCurveTo(96, 121.6, 101, 123.6); g.quadraticCurveTo(102.4, 135.6, 96, 136.2); g.quadraticCurveTo(89.6, 135.6, 91, 123.6); g.fill(); g.strokeStyle = "rgba(140,46,62,.55)"; g.lineWidth = 0.6; g.beginPath(); g.moveTo(96, 123.4); g.lineTo(96.2, 132); g.stroke(); g.fillStyle = "rgba(255,255,255,.38)"; g.beginPath(); g.ellipse(93.4, 129.6, 0.9, 2.3, 0.2, 0, 7); g.fill(); }
    for (let i = 0; i < 90; i++) { const d = i % 2 ? 1 : -1, u = rnd(3, 13); hair(g, 96 + d * u, 118.4 + (u > 8 ? -0.6 : 0), down - d * rnd(0.5, 0.95), rnd(3, 6), 0.3, tone(WHITE, rnd(0.5, 0.95)), 0.95, d * -0.2); }
    for (let i = 0; i < 13; i++) for (const d of [-1, 1]) hair(g, 96 + d * rnd(9, 17), rnd(108, 116), d > 0 ? rnd(-0.1, 0.45) : PI - rnd(-0.1, 0.45), rnd(15, 25), 0.16, [250, 250, 250], 0.55, d * rnd(0.1, 0.4)); }

  /* ── topknot and bow ── */
  const top = layer(), K = [96, 47];
  fur(top, { e: [96, 53, 25, 12], n: 2600, flow: (x, y) => Math.atan2(K[1] - 3 - y, (K[0] - x) * 1.2), order: (x, y) => -Math.hypot(x - 96, y - 47), len: 13, black: (x, y) => smooth(7, 9.5, Math.abs(x - 96)), lit: [92, 60, 40, 30], w: 0.4, base: false });
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i < 1500; i++) { const u = rnd(-1, 1), lock = noise(u * 6 + 20, 3), a = -PI / 2 + u * 0.72 + 0.1 + rnd(-0.07, 0.07), L = rnd(17, 30) * (0.7 + 0.75 * lock) * (1 - 0.1 * Math.abs(u)) * lerp(0.85, 1, coat); hair(top, 96 + u * 4, 46 + Math.abs(u) * 1.5, a + (lock - 0.5) * 0.35, L, pass ? rnd(0.3, 0.6) : 1.1, tone(WHITE, (pass ? 0.72 : 0.42) - u * 0.2 + (lock - 0.5) * 0.7 + rnd(-0.1, 0.1)), pass ? 0.9 : 1, (u + 0.12) * rnd(1.1, 2.1) + (lock - 0.5) * 0.9); }
  { const g = top; shadow(g, 96, 52, 22, 8, 0.45);
    const loop = (d) => { g.save(); g.translate(96, 47); g.scale(d, 1); const k = g.createLinearGradient(0, -9, 14, 9); k.addColorStop(0, "#7fe0e6"); k.addColorStop(0.3, "#1fa9b8"); k.addColorStop(0.62, "#0c7488"); k.addColorStop(1, "#064a5c"); g.fillStyle = k; g.beginPath(); g.moveTo(1, -1); g.bezierCurveTo(6, -9, 16, -11.5, 19, -8.5); g.bezierCurveTo(21, -5, 20.6, 4, 18.6, 7.4); g.bezierCurveTo(15, 9.6, 6, 6, 1, 2); g.fill();
      g.fillStyle = "rgba(3,40,52,.55)"; g.beginPath(); g.moveTo(3, 0); g.quadraticCurveTo(10, -4, 16, -3.6); g.quadraticCurveTo(11, 0, 15.5, 2.8); g.quadraticCurveTo(9, 2.6, 3, 0); g.fill(); g.strokeStyle = "rgba(222,252,255,.65)"; g.lineWidth = 0.8; g.beginPath(); g.moveTo(5, -4.6); g.quadraticCurveTo(12, -9.4, 17.6, -7.8); g.stroke(); g.restore(); };
    loop(-1); loop(1); const k = g.createRadialGradient(94.6, 44.8, 0.4, 96, 47, 5.4); k.addColorStop(0, "#a5eef1"); k.addColorStop(0.4, "#1ba5b5"); k.addColorStop(1, "#064a5c"); g.fillStyle = k; g.beginPath(); g.ellipse(96, 47, 4.3, 4.9, 0, 0, 7); g.fill(); }

  const flat = (...gs) => { const o = layer(); o.setTransform(1, 0, 0, 1, 0, 0); gs.forEach((g) => o.drawImage(g.canvas, 0, 0)); return o.canvas; };
  /**
   * Light round the dark fur (so he reads on dark pages) and a soft shadow, painted
   * in: a live CSS filter would make phones redraw him on every animation frame.
   */
  const glow = (c, soft) => {
    const o = layer(); o.setTransform(1, 0, 0, 1, 0, 0);
    if (soft) { o.shadowColor = "rgba(7,20,33,.34)"; o.shadowBlur = 11 * S; o.shadowOffsetY = 5 * S; o.drawImage(c, 0, 0); }
    o.shadowColor = "rgba(221,247,247,.75)"; o.shadowBlur = 1.8 * S; o.shadowOffsetY = 0; o.drawImage(c, 0, 0);
    return o.canvas;
  };
  // The lids sit between the eyes and the muzzle, so the face is split in two.
  return { body: glow(body.canvas, true), arm: arm.canvas, head: glow(flat(head, eyes)), lids: lids.canvas, face: flat(muzzle, top), all: flat(body, arm, head, eyes, muzzle, top) };
}

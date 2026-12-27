// paper.js: prints pictures like an old magazine, cuts them out and moves them. Units: a 720 x 1280 picture.
const { sin, cos, PI, abs, floor, max, min, round } = Math, M = 130;
let g = null, S = 1.5, seed = 7; const R = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
/** Repeatable random number between a and b */
export const rnd = (a = 0, b = 1) => a + (b - a) * R();
export const use = (ctx, scale) => { g = ctx; S = scale; };
const Q = new URLSearchParams(typeof location === 'undefined' ? '' : location.search); S = Number((Q.get('size') || '1080x1920').split('x')[0]) / 720;
const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = max(1, round(w)); c.height = max(1, round(h)); return c; };
await Promise.all(["40px 'Archivo Black'", '800 40px Poppins', "40px 'Abril Fatface'", "700 40px 'Courier Prime'"].map((f) => document.fonts.load(f)));

// ---- the printing press ----
const TONES = { mono: [[24, 20, 26], [250, 246, 236]], sepia: [[84, 40, 16], [252, 238, 208]], blue: [[10, 52, 170], [250, 244, 230]], red: [[205, 24, 34], [252, 240, 222]] };
/** Four inks, four dot screens, a little out of register, on yellowed paper. Changes the canvas it is given */
function press(c, { cell = 3.1, dots = 0.62, off = 1, tone = null, turn = 0 }) {
  const q = c.getContext('2d', { willReadFrequently: true }), w = c.width, h = c.height, I = q.getImageData(0, 0, w, h), d = I.data, p = cell * S;
  if (tone) { const [A, B] = TONES[tone] || tone; for (let i = 0; i < d.length; i += 4) { const v = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11) / 255; for (let k = 0; k < 3; k++) d[i + k] = A[k] + (B[k] - A[k]) * v; } }
  const o = new Uint8ClampedArray(d), F = [0.26, 1.31, 0, 0.785].map((a) => [cos(a + turn) / p * 2 * PI, sin(a + turn) / p * 2 * PI]), N = [[1, 0], [-1, 1], [0, -1], [0, 0]].map((v) => v.map((x) => round(x * off * S * 0.67))), ink = [0, 0, 0, 0];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = (x + y * w) * 4; if (!o[i + 3]) continue;
    for (let n = 0; n < 4; n++) {
      const X = min(w - 1, max(0, x + N[n][0])), Y = min(h - 1, max(0, y + N[n][1])); let j = (X + Y * w) * 4; if (o[j + 3] < 200) j = i;
      const r = o[j] / 255, G = o[j + 1] / 255, b = o[j + 2] / 255, k = 1 - max(r, G, b), v = min(1, max(0, n === 3 ? k * k * 0.9 + k * 0.1 : 1 - (n === 0 ? r : n === 1 ? G : b) - k * 0.7));
      const [u, t] = F[n], s = (cos(x * u + y * t) + cos(y * u - x * t)) / 4 + 0.5; ink[n] = min(1, max(0, (v * 1.12 - s) * 3.2 + 0.5)) * dots + v * (1 - dots);
    }
    const K = 1 - ink[3] * 0.94; d[i] = 248 * (1 - ink[0] * 0.95) * (1 - ink[1] * 0.08) * K; d[i + 1] = 239 * (1 - ink[1] * 0.88) * (1 - ink[0] * 0.28) * K; d[i + 2] = 216 * (1 - ink[2] * 0.88) * (1 - ink[1] * 0.4) * (1 - ink[0] * 0.05) * K;
  }
  q.putImageData(I, 0, 0);
}
/** Where a drawing has something, in units, looked up on a small sheet */
function box(draw) {
  const k = 0.25, c = sheet((720 + 2 * M) * k, (1280 + 2 * M) * k), q = c.getContext('2d', { willReadFrequently: true }); q.setTransform(k, 0, 0, k, M * k, M * k); draw(q);
  const { width: w, height: h } = c, d = q.getImageData(0, 0, w, h).data; let a = w, b = h, A = -1, B = -1; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (d[(x + y * w) * 4 + 3]) { a = min(a, x); A = max(A, x); b = min(b, y); B = max(B, y); }
  return A < 0 ? [0, 0, 1, 1] : [a / k - M - 5, b / k - M - 5, (A - a) / k + 14, (B - b) / k + 14];
}

// ---- cuttings ----
/** A cutting. draw(q) paints it with the canvas API, in its place in the finished picture. border: white paper left by the scissors */
export function clip(draw, { border = 5, edge = '#f6efdd', shadow = 1, ...ink } = {}) {
  const keep = seed, again = (q) => { seed = keep; q.save(); draw(q); q.restore(); }, [x, y, w, h] = box(again), e = border + 3, c = sheet((w + 2 * e) * S, (h + 2 * e) * S), q = c.getContext('2d', { willReadFrequently: true });
  q.setTransform(S, 0, 0, S, (e - x) * S, (e - y) * S); again(q); q.setTransform(1, 0, 0, 1, 0, 0); press(c, { turn: rnd(-0.12, 0.12), ...ink });
  let out = c; if (border) { out = sheet(c.width, c.height); const z = out.getContext('2d'); for (let i = 0; i < 32; i++) { const a = i / 32 * 2 * PI, r = border * S * rnd(0.72, 1.15); z.drawImage(c, cos(a) * r, sin(a) * r); } z.globalCompositeOperation = 'source-in'; z.fillStyle = edge; z.fillRect(0, 0, c.width, c.height); z.globalCompositeOperation = 'source-over'; z.drawImage(c, 0, 0); }
  return { c: out, x: x - e, y: y - e, w: out.width / S, h: out.height / S, cx: x + w / 2, cy: y + h / 2, shadow };
}
/** A whole page for the background: no border, no shadow */
export const page = (draw, o = {}) => clip((q) => { q.beginPath(); q.rect(-60, -60, 840, 1400); q.clip(); draw(q); }, { border: 0, shadow: 0, ...o });
/** A photograph of yours, to use inside clip() with q.drawImage. Wait for it: const cat = await photo('cat.jpg') */
export const photo = async (url) => { const i = new Image(); i.src = url; await i.decode(); return i; };

// ---- lettering ----
export const FONTS = { block: "'Archivo Black'", round: '800|Poppins', fat: "'Abril Fatface'", type: "700|'Courier Prime'" };
const setFont = (q, f, size) => { const v = FONTS[f] || f, [w, n] = v.includes('|') ? v.split('|') : ['', v]; q.font = `${w} ${size}px ${n}`; };
export const RANSOM = [['#d8433c', '#fff4dc', 'block'], ['#f6b02c', '#1b1a24', 'round'], ['#f6ecd6', '#1b1a24', 'fat', 'lines'], ['#2f7f9a', '#fff4dc', 'block', 'dots'], ['#1b1a24', '#f6c445', 'fat'], ['#ee93ab', '#1b1a24', 'block'], ['#4f9a6a', '#fff4dc', 'round'], ['#f6ecd6', '#d8433c', 'type']];
/** A word made of letters from different magazines, one cutting each, centred on (x, y). size: height of the letters. styles: [paper, ink, font, pattern] */
export function letters(text, x, y, size, { styles = RANSOM, gap = 0.1, border = 3.5, wild = 1, from = 0 } = {}) {
  const m = sheet(4, 4).getContext('2d'), L = []; let W = 0, n = from;
  for (const ch of text) { if (ch === ' ') { W += size * 0.5; L.push(null); continue; } const st = styles[n++ % styles.length]; setFont(m, st[2], size); const w = max(m.measureText(ch).width, size * 0.3) + size * 0.34; L.push([ch, st, w, W + w / 2]); W += w + size * gap; } W -= size * gap;
  return L.filter(Boolean).map(([ch, [paper, ink, font, pattern], w, at], i) => {
    const X = x - W / 2 + at, Y = y + wild * size * 0.09 * [0, 1, -0.7, 0.6, -1, 0.5, -0.3][i % 7], a = w / 2, b = size * rnd(0.56, 0.68), j = () => rnd(-0.05, 0.05) * size, T = new Path2D(`M${X - a + j()} ${Y - b + j()}L${X + a + j()} ${Y - b + j()}L${X + a + j()} ${Y + b + j()}L${X - a + j()} ${Y + b + j()}Z`);
    const p = clip((q) => { q.fillStyle = paper; q.fill(T); q.save(); q.clip(T); q.fillStyle = 'rgba(0,0,0,.13)'; if (pattern === 'lines') for (let k = -b; k < b; k += size * 0.11) q.fillRect(X - a - 9, Y + k, w + 18, size * 0.03); if (pattern === 'dots') for (let k = -b, r = 0; k < b; k += size * 0.12, r++) for (let l = -a; l < a; l += size * 0.14) { q.beginPath(); q.arc(X + l + (r % 2) * size * 0.07, Y + k, size * 0.028, 0, 7); q.fill(); } q.restore(); q.fillStyle = ink; q.textAlign = 'center'; q.textBaseline = 'alphabetic'; setFont(q, font, size); const t = q.measureText(ch); q.fillText(ch, X, Y + (t.actualBoundingBoxAscent - t.actualBoundingBoxDescent) / 2); }, { border: i % 3 === 1 ? 0 : border, shadow: 0.8 });
    p.turn = wild * [-0.07, 0.05, -0.03, 0.08, -0.05, 0.06, 0.02][i % 7]; p.cx = X; p.cy = Y; return p;
  });
}
/** One line of text on a strip of paper */
export function label(text, x, y, size, { paper = '#f6ecd6', ink = '#1b1a24', font = 'block', pad = 0.45, border = 0, tilt = 0 } = {}) {
  const m = sheet(4, 4).getContext('2d'); setFont(m, font, size); const a = m.measureText(text).width / 2 + size * pad, b = size * 0.78, j = () => rnd(-0.06, 0.06) * size, T = new Path2D(`M${x - a + j()} ${y - b + j()}L${x + a + j()} ${y - b + j()}L${x + a + j()} ${y + b + j()}L${x - a + j()} ${y + b + j()}Z`);
  const p = clip((q) => { q.fillStyle = paper; q.fill(T); q.fillStyle = ink; q.textAlign = 'center'; setFont(q, font, size); const t = q.measureText(text); q.fillText(text, x, y + (t.actualBoundingBoxAscent - t.actualBoundingBoxDescent) / 2); }, { border, shadow: 0.8, dots: 0.45 }); p.turn = tilt; return p;
}

// ---- moving them ----
/** Puts a cutting in the pose. x, y: moved by. r: turn. s, sx, sy: size. All around (px, py), its middle if you do not say.
    lift: how far it is from the paper behind, 1 is resting */
export function place(p, { x = 0, y = 0, r = 0, s = 1, sx = 1, sy = 1, px = p.cx, py = p.cy, lift = 1 } = {}) {
  if (!s || !sx || !sy) return; g.save(); g.translate(px + x, py + y); g.rotate(r + (p.turn || 0)); g.scale(s * sx, s * sy); g.translate(-px, -py);
  if (p.shadow) { const h = p.shadow * lift * S; g.shadowColor = `rgba(8,4,12,${0.6 / (0.75 + 0.25 * lift)})`; g.shadowBlur = 4.5 * h; g.shadowOffsetX = 4.5 * h; g.shadowOffsetY = 7.5 * h; } g.drawImage(p.c, p.x, p.y, p.w, p.h); g.restore();
}
/** Everything placed inside fn moves together, around (x, y). mask: a path; what is outside it stays hidden, as behind a slit */
export function at(x, y, fn, { dx = 0, dy = 0, r = 0, s = 1, sx = 1, sy = 1, mask = null } = {}) { g.save(); if (mask) g.clip(typeof mask === 'string' ? new Path2D(mask) : mask); g.translate(x + dx, y + dy); g.rotate(r); g.scale(s * sx, s * sy); g.translate(-x, -y); fn(); g.restore(); }
let copy = null;
/** Cuts what is already in the pose along a line, a: [x, y] to b: [x, y]. k: how far the cut has got. open: how far the halves are, 0 to 1. under() paints what is behind */
export function split(a, b, k, open, under) {
  const C = g.canvas; if (!copy || copy.width !== C.width) copy = sheet(C.width, C.height); copy.getContext('2d').drawImage(C, 0, 0); const n = 26, E = Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n + 3 * sin(i * 2.3)]);
  if (open <= 0) { const V = E.filter((_, i) => i / n <= k); if (V.length > 1) { g.save(); g.beginPath(); V.forEach((p) => g.lineTo(...p)); g.lineJoin = 'round'; g.strokeStyle = '#f6efdd'; g.lineWidth = 6; g.stroke(); g.strokeStyle = 'rgba(14,8,16,.85)'; g.lineWidth = 3; g.stroke(); g.restore(); } return; }
  under(); for (const m of [-1, 1]) { const T = new Path2D(); E.forEach((p) => T.lineTo(...p)); T.lineTo(b[0], m < 0 ? -200 : 1480); T.lineTo(a[0], m < 0 ? -200 : 1480); T.closePath(); g.save(); g.translate(m < 0 ? 0 : 720, m * 1250 * open); g.rotate(-0.16 * open * m); g.translate(m < 0 ? 0 : -720, 0); g.save(); g.shadowColor = 'rgba(8,4,12,.6)'; g.shadowBlur = 16 * S; g.shadowOffsetY = 8 * S; g.fillStyle = '#f6efdd'; g.fill(T); g.restore(); g.translate(0, m * 5); g.clip(T); g.drawImage(copy, 0, 0, 720, 1280); g.restore(); }
}
let blades = null;
/** A pair of scissors with its hinge at (x, y), pointing along r. open: 0 closed, 1 wide */
export function scissors(x, y, { r = 0, open = 0.5, s = 1 } = {}) {
  blades ||= [1, -1].map((m) => clip((q) => { q.translate(300, 600); q.scale(1, m); q.fillStyle = lin(q, 0, -16, 0, 12, '#ffffff', '#a9a9b4', '#5d5d6c'); q.fill(new Path2D('M-24 -14L196 -3Q206 1 194 5L-24 15Z')); q.strokeStyle = '#3a3440'; q.lineWidth = 1.6; q.stroke(new Path2D('M-10 2L190 3')); q.lineWidth = 19; q.strokeStyle = lin(q, 0, 0, 0, 80, '#e2554a', '#b02a2a'); q.stroke(new Path2D('M-20 0Q-60 8 -84 26')); q.lineWidth = 17; q.beginPath(); q.ellipse(-132, 44, 50, 31, -0.25, 0, 7); q.stroke(); }, { border: 4 }));
  at(300, 600, () => { place(blades[0], { px: 300, py: 600, r: -0.34 * open, lift: 2 }); place(blades[1], { px: 300, py: 600, r: 0.34 * open, lift: 2 }); }, { dx: x - 300, dy: y - 600, r, s });
}

// ---- help to draw ----
export const P = (d) => new Path2D(d);
/** Colour that changes from (x, y) to (X, Y) */
export const lin = (q, x, y, X, Y, ...c) => { const l = q.createLinearGradient(x, y, X, Y); c.forEach((k, i) => l.addColorStop(i / (c.length - 1), k)); return l; };
/** A ball lit from the top left */
export const rad = (q, x, y, r, ...c) => { const l = q.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); c.forEach((k, i) => l.addColorStop(i / (c.length - 1), k)); return l; };
export const oval = (q, x, y, a, b = a, r = 0) => { q.beginPath(); q.ellipse(x, y, abs(a), abs(b), r, 0, 7); };
/** Path of a torn piece of paper through these corners */
export const torn = (points, rough = 7) => { let d = ''; points.forEach((p, i) => { const n = points[(i + 1) % points.length], k = max(1, round(Math.hypot(n[0] - p[0], n[1] - p[1]) / 13)); for (let j = 0; j < k; j++) d += `${d ? 'L' : 'M'}${(p[0] + (n[0] - p[0]) * j / k + (j ? rnd(-rough, rough) * 0.6 : 0)).toFixed(1)} ${(p[1] + (n[1] - p[1]) * j / k + (j ? rnd(-rough, rough) * 0.6 : 0)).toFixed(1)}`; }); return new Path2D(d + 'Z'); };
/** Rays of two colours from (x, y), over whatever is clipped */
export const burst = (q, x, y, n, a, b, r = 1500) => { for (let i = 0; i < n * 2; i++) { q.fillStyle = i % 2 ? a : b; q.beginPath(); q.moveTo(x, y); q.arc(x, y, r, i * PI / n, (i + 1.03) * PI / n); q.fill(); } };
/** Checkered floor in perspective, from the horizon y down */
export const checkers = (q, y, a, b, { size = 74, mid = 360 } = {}) => { q.fillStyle = a; q.fillRect(-120, y, 960, 1500 - y); q.fillStyle = b; const v = y - 160; let Y = y, n = 0, d = 20; while (Y < 1420) { const f = (z, k) => mid + k * (z - v) * size / 160; for (let i = -16; i < 16; i++) if ((i + n) % 2 === 0) { q.beginPath(); q.moveTo(f(Y, i), Y); q.lineTo(f(Y, i + 1), Y); q.lineTo(f(Y + d, i + 1), Y + d); q.lineTo(f(Y + d, i), Y + d); q.fill(); } Y += d; d *= 1.26; n++; } };

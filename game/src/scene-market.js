// Scene 1 — Lantern Night Market. Layered rooftops, sagging string lights,
// three stocked stalls, steam, shoppers and a cat on a crate. Seven
// differences hide here; the seeded scatter keeps both twins identical.
import {
  rng, circ, ell, rr, poly, line, curve, sky, glow, shadow, starShape,
  lantern, person, label, finish, sparkles,
} from './paint.js';
import { PANEL_W, PANEL_H } from './levels.js';

export function paintMarket(c, alt, t) {
  sky(c, [[0, '#171238'], [0.42, '#3d2a6b'], [0.7, '#8f4468'], [1, '#2a1e3f']]);
  sparkles(c, 1234, 130, 240);
  // Distant pagoda silhouette behind the rooftops.
  c.fillStyle = 'rgba(28,20,58,0.85)';
  for (let i = 0; i < 4; i++) {
    const w = 92 - i * 18, y = 268 - i * 34;
    poly(c, [[452 - w / 2, y], [452, y - 22], [452 + w / 2, y]], 'rgba(28,20,58,0.85)');
    c.fillRect(452 - w / 2 + 12, y, w - 24, 16);
  }
  line(c, 452, 132, 452, 112, 'rgba(28,20,58,0.9)', 4);
  circ(c, 452, 108, 4, '#ffd97a');
  // Moon: crescent on the left, full disc on the right.
  glow(c, 512, 74, 80, 'rgba(255,236,180,0.42)');
  circ(c, 512, 74, 31, '#f7e7b8');
  if (!alt) circ(c, 529, 63, 27, '#221a4e');
  else { circ(c, 501, 66, 5, '#e3cd96'); circ(c, 520, 84, 4, '#e3cd96'); }
  // Rooftop skyline, two depths, lit windows.
  const far = [[-16, 268, 130], [150, 246, 120], [330, 262, 130], [500, 248, 110]];
  for (const [x, y, w] of far) {
    c.fillStyle = '#2e2154'; c.fillRect(x, y, w, 356 - y);
    poly(c, [[x - 6, y + 4], [x + w / 2, y - 28], [x + w + 6, y + 4]], '#211845');
  }
  const roofs = [[-10, 258, 124], [98, 230, 112], [200, 252, 132], [322, 224, 118], [432, 248, 122], [532, 234, 84]];
  for (const [x, y, w] of roofs) {
    c.fillStyle = '#241b42'; c.fillRect(x, y, w, 356 - y);
    poly(c, [[x - 7, y + 5], [x + w / 2, y - 28], [x + w + 7, y + 5]], '#181130');
    line(c, x - 7, y + 5, x + w + 7, y + 5, 'rgba(255,190,120,0.25)', 2);
  }
  const wr = rng(77);
  for (let i = 0; i < 34; i++) {
    const x = 8 + wr() * 562, y = 244 + wr() * 62;
    if (Math.abs(x - 172) < 22 && Math.abs(y - 266) < 20) continue;
    rr(c, x, y, 8, 11, 2, wr() > 0.45 ? 'rgba(255,205,110,0.78)' : 'rgba(96,84,146,0.45)');
  }
  // The one window that goes dark.
  rr(c, 162, 253, 20, 26, 3, alt ? '#3d3468' : '#ffd97a');
  if (!alt) glow(c, 172, 266, 32, 'rgba(255,205,110,0.5)');
  line(c, 172, 253, 172, 279, '#241b42', 2.5);
  line(c, 162, 266, 182, 266, '#241b42', 2.5);
  // String lights: two sagging wires, one bulb missing on the right.
  const bulbs = [];
  for (let i = 0; i <= 10; i++) { const u = i / 10; bulbs.push([u * 308, 98 + Math.sin(u * Math.PI) * 54]); }
  for (let i = 1; i <= 10; i++) { const u = i / 10; bulbs.push([308 + u * 284, 152 - u * 64 + Math.sin(u * Math.PI) * 27]); }
  c.strokeStyle = 'rgba(18,12,38,0.9)'; c.lineWidth = 2; c.beginPath();
  bulbs.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
  const bulbCols = ['#ffd97a', '#ff9d76', '#ffe9b0', '#ffb3c8'];
  bulbs.forEach(([x, y], i) => {
    if (alt && Math.abs(x - 424) < 16) return; // vanished bulb
    line(c, x, y, x, y + 9, '#181130', 2);
    glow(c, x, y + 15, 18, 'rgba(255,205,110,0.42)');
    circ(c, x, y + 15, 5.6, bulbCols[i % 4]);
    circ(c, x - 1.6, y + 13, 1.8, 'rgba(255,255,255,0.8)');
  });
  // Cobblestone ground with lantern-light pools and wet reflections.
  c.fillStyle = '#33254d'; c.fillRect(0, 420, PANEL_W, PANEL_H - 420);
  const cr = rng(9);
  for (let i = 0; i < 150; i++) {
    ell(c, cr() * PANEL_W, 426 + cr() * 106, 12 + cr() * 17, 4 + cr() * 4.5,
      `rgba(${118 + cr() * 62},${88 + cr() * 42},152,0.28)`);
  }
  ell(c, 150, 510, 140, 14, 'rgba(255,180,90,0.17)');
  ell(c, 452, 514, 128, 13, 'rgba(255,150,120,0.15)');
  for (const [x, col] of [[96, '255,120,110'], [314, '255,205,110'], [524, '255,170,90']]) {
    for (let i = 0; i < 5; i++) {
      ell(c, x + Math.sin(i * 2.1) * 7, 486 + i * 11, 15 - i * 1.6, 3, `rgba(${col},${0.20 - i * 0.03})`);
    }
  }
  // Three stalls, each with its own goods and banner word.
  stall(c, 30, 330, 186, '#c94f5e', '#f2d8a7', 'SPICE');
  stall(c, 228, 312, 174, '#2e7f86', '#f6ead2', 'NOODLE');
  stall(c, 410, 330, 164, '#7a4a9e', '#f2d8a7', 'SWEETS');
  jarRow(c, 48, 418, ['#d98e4a', '#b8573f', '#7fa653', '#c9a227']);
  jarRow(c, 246, 404, ['#4a7fb5', '#c94f5e', '#e0b34c']);
  for (let i = 0; i < 5; i++) {
    line(c, 434 + i * 15, 366, 434 + i * 15, 398, '#5c7a3a', 2);
    ell(c, 434 + i * 15, 404, 5, 9.5, i % 2 ? '#c0392b' : '#e67e22');
  }
  basket(c, 126, 442, ['#e8b64c', '#d98e4a', '#c94f5e']);
  basket(c, 308, 432, ['#7fa653', '#a8c256', '#5c8a3a']);
  // The fruit basket that changes: red apples -> golden pears.
  basket(c, 470, 444, alt ? ['#f2c94c', '#e8b64c', '#f6d97a'] : ['#d63c3c', '#c02b2b', '#e85454']);
  // Centre stall sign: star glyph -> fish glyph.
  rr(c, 280, 246, 68, 56, 8, '#f6ead2');
  c.strokeStyle = '#8a5a2b'; c.lineWidth = 4;
  c.beginPath(); c.roundRect(280, 246, 68, 56, 8); c.stroke();
  line(c, 296, 246, 290, 228, '#181130', 2.5);
  line(c, 332, 246, 338, 228, '#181130', 2.5);
  if (!alt) starShape(c, 314, 270, 17, '#c94f5e');
  else {
    ell(c, 311, 270, 18, 9, '#2e7f86');
    poly(c, [[327, 270], [340, 260], [340, 280]], '#2e7f86');
    circ(c, 301, 267, 2.6, '#f6ead2');
  }
  label(c, alt ? 'FISH' : 'STAR', 314, 293, 11, '#8a5a2b');
  // Hanging lanterns; the big left one changes colour.
  line(c, 96, 110, 96, 150, '#181130', 2.5);
  lantern(c, 96, 184, 31, alt ? '#2ec4b6' : '#e85454', alt ? '#177e74' : '#a52b2b');
  line(c, 524, 156, 524, 188, '#181130', 2.5);
  lantern(c, 524, 214, 24, '#f2a541', '#b56a1e');
  lantern(c, 222, 222, 17, '#ff8fab', '#c25b7a');
  lantern(c, 400, 234, 15, '#ffd97a', '#c9a227');
  // Shoppers, a child pointing, steam over the noodle stall.
  person(c, 204, 516, 1.32, '#4a7fb5');
  person(c, 378, 518, 1.22, '#c94f7a');
  person(c, 552, 512, 1.26, '#5da653');
  person(c, 232, 522, 0.78, '#e0b34c');
  c.strokeStyle = 'rgba(246,234,210,0.55)'; c.lineWidth = 4; c.lineCap = 'round';
  for (const dx of [-18, 2, 22]) {
    curve(c, [[314 + dx, 398], [306 + dx, 378], [324 + dx, 368],
      [314 + dx, 350 + Math.sin(t * 1.6 + dx) * 3]], 'rgba(246,234,210,0.55)', 4);
  }
  // Fireflies drifting through the market air.
  const fr = rng(31);
  for (let i = 0; i < 22; i++) {
    const x = fr() * PANEL_W, y = 300 + fr() * 180 + Math.sin(t * 1.3 + i * 1.7) * 5;
    glow(c, x, y, 9, 'rgba(255,230,150,0.35)');
    circ(c, x, y, 1.9, '#ffe9a8');
  }
  // Cat on a crate: tail up, or curled around its paws.
  shadow(c, 132, 516, 66);
  rr(c, 70, 478, 124, 38, 5, '#8a5a2b');
  c.strokeStyle = '#6e4520'; c.lineWidth = 3; c.strokeRect(70, 478, 124, 38);
  line(c, 70, 497, 194, 497, '#6e4520', 3);
  ell(c, 132, 462, 33, 26, '#e08a4c');
  circ(c, 132, 431, 22, '#e89a58');
  poly(c, [[115, 421], [111, 400], [128, 413]], '#e89a58');
  poly(c, [[149, 421], [153, 400], [136, 413]], '#e89a58');
  poly(c, [[117, 417], [116, 406], [125, 412]], '#ff8fab');
  poly(c, [[147, 417], [148, 406], [139, 412]], '#ff8fab');
  circ(c, 124, 431, 3.5, '#2c2340'); circ(c, 140, 431, 3.5, '#2c2340');
  ell(c, 132, 439, 3.8, 2.7, '#c94f5e');
  ell(c, 132, 466, 17, 16, '#f6d8b0');
  for (const dx of [-14, 0, 14]) line(c, 132 + dx, 452, 132 + dx, 460, 'rgba(160,90,40,0.6)', 2.5);
  c.strokeStyle = '#e08a4c'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath();
  if (!alt) { c.moveTo(157, 476); c.bezierCurveTo(184, 466, 186, 428, 169, 414); }
  else { c.moveTo(157, 476); c.bezierCurveTo(176, 489, 116, 493, 104, 478); }
  c.stroke();
  circ(c, alt ? 104 : 169, alt ? 478 : 414, 6.5, '#f6ead2');
  // Foreground bokeh + dark branch framing the top corners.
  for (const [x, y, r] of [[26, 60, 26], [566, 170, 20], [40, 300, 15]]) {
    circ(c, x, y, r, 'rgba(255,205,140,0.10)');
    circ(c, x, y, r * 0.6, 'rgba(255,205,140,0.08)');
  }
  c.strokeStyle = 'rgba(16,10,34,0.9)'; c.lineCap = 'round';
  c.lineWidth = 13; c.beginPath(); c.moveTo(-6, -4); c.bezierCurveTo(70, 16, 120, 10, 176, 34); c.stroke();
  c.lineWidth = 7; c.beginPath(); c.moveTo(60, 12); c.bezierCurveTo(90, 34, 96, 52, 92, 76); c.stroke();
  lantern(c, 92, 96, 13, '#ff8fab', '#c25b7a');
  finish(c);
}

function stall(c, x, y, w, awning, trim, word) {
  shadow(c, x + w / 2, y + 182, w * 0.52);
  rr(c, x + 8, y + 46, w - 16, 132, 4, '#4a3350');
  const shelfCols = ['#d98e4a', '#7fa653', '#c94f5e', '#4a7fb5', '#e0b34c', '#ff8fab'];
  for (let i = 0; i < 6; i++) {
    const gx = x + 20 + i * (w - 40) / 5;
    rr(c, gx - 6, y + 68, 12, 21, 4, shelfCols[(i + x) % 6]);
    rr(c, gx - 3, y + 62, 6, 7, 2, '#f6ead2');
    ell(c, gx - 2.5, y + 76, 2.4, 6, 'rgba(255,255,255,0.4)');
  }
  rr(c, x + 12, y + 89, w - 24, 5, 2, '#8a5a2b');
  rr(c, x, y + 99, w, 16, 4, '#8a5a2b');
  rr(c, x + 6, y + 115, w - 12, 64, 3, '#6e4520');
  for (let i = 0; i < 5; i++) {
    line(c, x + 18 + i * (w - 36) / 4, y + 119, x + 18 + i * (w - 36) / 4, y + 175, '#59371a', 3);
  }
  line(c, x + 12, y + 42, x + 12, y + 180, '#3a2a1c', 6);
  line(c, x + w - 12, y + 42, x + w - 12, y + 180, '#3a2a1c', 6);
  const stripes = 8;
  for (let i = 0; i < stripes; i++) {
    c.fillStyle = i % 2 ? trim : awning;
    const sx = x - 6 + i * (w + 12) / stripes;
    c.beginPath();
    c.moveTo(sx, y + 42); c.lineTo(sx + (w + 12) / stripes, y + 42);
    c.lineTo(sx + (w + 12) / stripes - 3, y + 8); c.lineTo(sx + 3, y + 8);
    c.closePath(); c.fill();
    circ(c, sx + (w + 12) / stripes / 2, y + 42, (w + 12) / stripes / 2, i % 2 ? trim : awning);
  }
  rr(c, x - 6, y + 2, w + 12, 9, 4, 'rgba(0,0,0,0.22)');
  rr(c, x + w / 2 - 34, y + 48, 68, 15, 4, 'rgba(24,17,48,0.82)');
  label(c, word, x + w / 2, y + 56, 10.5, '#ffd97a');
}
function jarRow(c, x, y, cols) {
  cols.forEach((col, i) => {
    const jx = x + i * 35;
    ell(c, jx + 12, y - 14, 13, 16, col);
    rr(c, jx + 4, y - 34, 16, 8, 3, '#5c4033');
    ell(c, jx + 7, y - 20, 4, 8, 'rgba(255,255,255,0.35)');
  });
}
function basket(c, x, y, cols) {
  const rand = rng(x * 7 + y);
  for (let i = 0; i < 9; i++) {
    const a = rand() * Math.PI, rad = rand() * 23;
    circ(c, x + Math.cos(a) * rad, y - 6 - Math.sin(a) * 14, 9.8, cols[i % cols.length]);
    circ(c, x + Math.cos(a) * rad - 3, y - 10 - Math.sin(a) * 14, 2.7, 'rgba(255,255,255,0.5)');
  }
  poly(c, [[x - 31, y], [x + 31, y], [x + 23, y + 27], [x - 23, y + 27]], '#a5713a');
  for (const dy of [7, 15, 23]) {
    line(c, x - 29 + dy * 0.3, y + dy, x + 29 - dy * 0.3, y + dy, '#7d5327', 2.5);
  }
}

// Procedural scene painters. Each scene is drawn twice per frame: once as the
// original (altered=false, left panel) and once with its seven differences
// applied (altered=true, right panel). A seeded RNG keeps every decorative
// star, stone and blossom in exactly the same place on both panels.
import { PANEL_W, PANEL_H } from './levels.js';

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
function circ(c, x, y, r, fill) { c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = fill; c.fill(); }
function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fillStyle = fill; c.fill();
}
function rr(c, x, y, w, h, r, fill) {
  c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill();
}
function poly(c, pts, fill) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fillStyle = fill; c.fill();
}
function line(c, x1, y1, x2, y2, stroke, w = 2) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
function sky(c, stops) {
  const g = c.createLinearGradient(0, 0, 0, PANEL_H);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g; c.fillRect(0, 0, PANEL_W, PANEL_H);
}
function glow(c, x, y, r, col) {
  const g = c.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,190,90,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
}
function starShape(c, x, y, r, fill, rot = -Math.PI / 2) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r, a = rot + i * Math.PI / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fillStyle = fill; c.fill();
}
function lantern(c, x, y, r, body, rib) {
  glow(c, x, y, r * 2.6, 'rgba(255,190,90,0.35)');
  ell(c, x, y, r * 0.82, r, body);
  c.strokeStyle = rib; c.lineWidth = 1.6;
  for (const k of [-0.55, -0.28, 0, 0.28, 0.55]) {
    c.beginPath(); c.ellipse(x, y, Math.max(2, r * 0.82 * Math.cos(k * 1.4)), r, 0, 0, 7); c.stroke();
  }
  rr(c, x - r * 0.34, y - r - 4, r * 0.68, 7, 2, '#3a2a1c');
  rr(c, x - r * 0.34, y + r - 3, r * 0.68, 7, 2, '#3a2a1c');
  line(c, x, y + r + 4, x, y + r + 16, '#e8b64c', 2.5);
  circ(c, x, y + r + 19, 3.5, '#e8b64c');
}
function person(c, x, y, s, coat, skin = '#e8b48c') {
  circ(c, x, y - 34 * s, 9 * s, skin);
  poly(c, [[x - 13 * s, y], [x - 8 * s, y - 26 * s], [x + 8 * s, y - 26 * s], [x + 13 * s, y]], coat);
  ell(c, x, y - 40 * s, 13 * s, 4.5 * s, '#2c2340');
  rr(c, x - 8 * s, y - 48 * s, 16 * s, 9 * s, 3 * s, '#2c2340');
}

/* ---------------- Level 1: Lantern Night Market ---------------- */
function paintMarket(c, alt, t) {
  sky(c, [[0, '#1b1745'], [0.45, '#43306e'], [0.72, '#9a4a6b'], [1, '#2a1e3f']]);
  const rand = rng(1234);
  for (let i = 0; i < 110; i++) {
    const x = rand() * PANEL_W, y = rand() * 230, r = rand() * 1.7 + 0.4;
    circ(c, x, y, r, `rgba(255,244,214,${0.35 + rand() * 0.6})`);
  }
  // Moon: crescent on the left, full disc on the right.
  glow(c, 498, 70, 74, 'rgba(255,236,180,0.4)');
  circ(c, 498, 70, 30, '#f7e7b8');
  if (!alt) circ(c, 514, 60, 26, '#241c52');
  else { circ(c, 488, 62, 5, '#e3cd96'); circ(c, 506, 80, 4, '#e3cd96'); }
  // Rooftop skyline with lit windows.
  const roofs = [[-10, 250, 120], [95, 222, 110], [195, 244, 130], [315, 216, 115], [420, 240, 120], [520, 226, 90]];
  for (const [x, y, w] of roofs) {
    c.fillStyle = '#241b42'; c.fillRect(x, y, w, 340 - y);
    poly(c, [[x - 6, y + 4], [x + w / 2, y - 26], [x + w + 6, y + 4]], '#191233');
  }
  const wr = rng(77);
  for (let i = 0; i < 30; i++) {
    const x = 8 + wr() * 548, y = 238 + wr() * 58;
    if (Math.abs(x - 168) < 20 && Math.abs(y - 258) < 18) continue;
    rr(c, x, y, 8, 11, 2, wr() > 0.45 ? 'rgba(255,205,110,0.75)' : 'rgba(90,80,140,0.45)');
  }
  // The one window that goes dark.
  rr(c, 158, 246, 20, 25, 3, alt ? '#3d3468' : '#ffd97a');
  if (!alt) glow(c, 168, 258, 30, 'rgba(255,205,110,0.45)');
  line(c, 168, 246, 168, 271, '#241b42', 2.5); line(c, 158, 258, 178, 258, '#241b42', 2.5);
  // String lights: two sagging wires of warm bulbs, one bulb missing.
  const bulbs = [];
  for (let i = 0; i <= 10; i++) { const u = i / 10; bulbs.push([u * 300, 96 + Math.sin(u * Math.PI) * 52]); }
  for (let i = 1; i <= 10; i++) { const u = i / 10; bulbs.push([300 + u * 276, 148 - u * 62 + Math.sin(u * Math.PI) * 26]); }
  c.strokeStyle = 'rgba(20,14,40,0.85)'; c.lineWidth = 2; c.beginPath();
  bulbs.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.stroke();
  const bulbCols = ['#ffd97a', '#ff9d76', '#ffe9b0', '#ffb3c8'];
  bulbs.forEach(([x, y], i) => {
    if (alt && Math.abs(x - 402) < 16) return; // vanished bulb
    line(c, x, y, x, y + 9, '#191233', 2);
    glow(c, x, y + 15, 17, 'rgba(255,205,110,0.4)');
    circ(c, x, y + 15, 5.5, bulbCols[i % 4]);
  });
  // Ground: cobblestones with lantern-light pools.
  c.fillStyle = '#33254d'; c.fillRect(0, 404, PANEL_W, PANEL_H - 404);
  const cr = rng(9);
  for (let i = 0; i < 130; i++) {
    ell(c, cr() * PANEL_W, 410 + cr() * 96, 12 + cr() * 16, 4 + cr() * 4,
      `rgba(${120 + cr() * 60},${90 + cr() * 40},150,0.28)`);
  }
  ell(c, 150, 492, 130, 13, 'rgba(255,180,90,0.16)');
  ell(c, 440, 496, 120, 12, 'rgba(255,150,120,0.14)');
  // Three market stalls.
  stall(c, 34, 318, 178, '#c94f5e', '#f2d8a7');
  stall(c, 222, 300, 168, '#2e7f86', '#f6ead2');
  stall(c, 398, 318, 160, '#7a4a9e', '#f2d8a7');
  // Goods: jars, bottles, baskets, hanging dried peppers.
  jarRow(c, 52, 404, ['#d98e4a', '#b8573f', '#7fa653', '#c9a227']);
  jarRow(c, 238, 392, ['#4a7fb5', '#c94f5e', '#e0b34c']);
  for (let i = 0; i < 5; i++) {
    line(c, 420 + i * 14, 352, 420 + i * 14, 384, '#5c7a3a', 2);
    ell(c, 420 + i * 14, 390, 5, 9, i % 2 ? '#c0392b' : '#e67e22');
  }
  basket(c, 120, 428, ['#e8b64c', '#d98e4a', '#c94f5e']);
  basket(c, 300, 418, ['#7fa653', '#a8c256', '#5c8a3a']);
  // The fruit basket that changes: red apples -> golden pears.
  basket(c, 456, 428, alt ? ['#f2c94c', '#e8b64c', '#f6d97a'] : ['#d63c3c', '#c02b2b', '#e85454']);
  // Centre stall sign: star glyph -> fish glyph.
  rr(c, 272, 240, 66, 52, 8, '#f6ead2');
  c.strokeStyle = '#8a5a2b'; c.lineWidth = 4; c.beginPath(); c.roundRect(272, 240, 66, 52, 8); c.stroke();
  line(c, 288, 240, 282, 224, '#191233', 2.5); line(c, 322, 240, 328, 224, '#191233', 2.5);
  if (!alt) starShape(c, 305, 266, 17, '#c94f5e');
  else {
    ell(c, 302, 266, 18, 9, '#2e7f86');
    poly(c, [[318, 266], [330, 256], [330, 276]], '#2e7f86');
    circ(c, 292, 263, 2.6, '#f6ead2');
  }
  // Hanging lanterns, the big left one changes colour.
  line(c, 92, 108, 92, 142, '#191233', 2.5);
  lantern(c, 92, 176, 30, alt ? '#2ec4b6' : '#e85454', alt ? '#177e74' : '#a52b2b');
  line(c, 512, 150, 512, 182, '#191233', 2.5);
  lantern(c, 512, 208, 23, '#f2a541', '#b56a1e');
  lantern(c, 216, 214, 17, '#ff8fab', '#c25b7a');
  lantern(c, 388, 226, 15, '#ffd97a', '#c9a227');
  // Shoppers and a steam curl from the centre stall.
  person(c, 196, 498, 1.3, '#4a7fb5');
  person(c, 368, 500, 1.2, '#c94f7a');
  person(c, 540, 496, 1.25, '#5da653');
  c.strokeStyle = 'rgba(246,234,210,0.55)'; c.lineWidth = 4; c.lineCap = 'round';
  for (const dx of [-16, 4, 22]) {
    c.beginPath();
    c.moveTo(300 + dx, 386);
    c.bezierCurveTo(292 + dx, 366, 310 + dx, 356, 300 + dx, 338 + Math.sin(t * 1.6 + dx) * 3);
    c.stroke();
  }
  // Cat on a crate: tail up, or curled around its paws.
  rr(c, 66, 466, 118, 46, 5, '#8a5a2b');
  c.strokeStyle = '#6e4520'; c.lineWidth = 3;
  c.strokeRect(66, 466, 118, 46); line(c, 66, 489, 184, 489, '#6e4520', 3);
  ell(c, 126, 448, 32, 25, '#e08a4c');
  circ(c, 126, 418, 21, '#e89a58');
  poly(c, [[110, 408], [106, 388], [122, 400]], '#e89a58');
  poly(c, [[142, 408], [146, 388], [130, 400]], '#e89a58');
  poly(c, [[112, 404], [111, 394], [119, 400]], '#ff8fab');
  poly(c, [[140, 404], [141, 394], [133, 400]], '#ff8fab');
  circ(c, 118, 418, 3.4, '#2c2340'); circ(c, 134, 418, 3.4, '#2c2340');
  ell(c, 126, 426, 3.6, 2.6, '#c94f5e'); ell(c, 126, 452, 16, 15, '#f6d8b0');
  c.strokeStyle = '#e08a4c'; c.lineWidth = 10; c.lineCap = 'round'; c.beginPath();
  if (!alt) { c.moveTo(150, 462); c.bezierCurveTo(176, 452, 178, 416, 162, 402); }
  else { c.moveTo(150, 462); c.bezierCurveTo(168, 474, 112, 478, 100, 464); }
  c.stroke();
  circ(c, alt ? 100 : 162, alt ? 464 : 402, 6, '#f6ead2');
}
function stall(c, x, y, w, awning, trim) {
  rr(c, x + 8, y + 44, w - 16, 128, 4, '#4a3350');
  const shelfCols = ['#d98e4a', '#7fa653', '#c94f5e', '#4a7fb5', '#e0b34c', '#ff8fab'];
  for (let i = 0; i < 6; i++) {
    const gx = x + 20 + i * (w - 40) / 5;
    rr(c, gx - 6, y + 66, 12, 20, 4, shelfCols[(i + x) % 6]);
    rr(c, gx - 3, y + 60, 6, 7, 2, '#f6ead2');
  }
  rr(c, x + 12, y + 86, w - 24, 5, 2, '#8a5a2b');
  rr(c, x, y + 96, w, 16, 4, '#8a5a2b');           // counter
  rr(c, x + 6, y + 112, w - 12, 62, 3, '#6e4520'); // counter front
  for (let i = 0; i < 5; i++) line(c, x + 18 + i * (w - 36) / 4, y + 116, x + 18 + i * (w - 36) / 4, y + 170, '#59371a', 3);
  line(c, x + 12, y + 40, x + 12, y + 176, '#3a2a1c', 6);
  line(c, x + w - 12, y + 40, x + w - 12, y + 176, '#3a2a1c', 6);
  // Striped scalloped awning.
  const stripes = 8;
  for (let i = 0; i < stripes; i++) {
    c.fillStyle = i % 2 ? trim : awning;
    const sx = x - 6 + i * (w + 12) / stripes;
    c.beginPath();
    c.moveTo(sx, y + 40); c.lineTo(sx + (w + 12) / stripes, y + 40);
    c.lineTo(sx + (w + 12) / stripes - 3, y + 8); c.lineTo(sx + 3, y + 8);
    c.closePath(); c.fill();
    circ(c, sx + (w + 12) / stripes / 2, y + 40, (w + 12) / stripes / 2, i % 2 ? trim : awning);
  }
  rr(c, x - 6, y + 2, w + 12, 9, 4, 'rgba(0,0,0,0.22)');
}
function jarRow(c, x, y, cols) {
  cols.forEach((col, i) => {
    const jx = x + i * 34;
    ell(c, jx + 12, y - 14, 13, 16, col);
    rr(c, jx + 4, y - 34, 16, 8, 3, '#5c4033');
    ell(c, jx + 7, y - 20, 4, 8, 'rgba(255,255,255,0.35)');
  });
}
function basket(c, x, y, cols) {
  const rand = rng(x * 7 + y);
  for (let i = 0; i < 9; i++) {
    const a = rand() * Math.PI, rad = rand() * 22;
    circ(c, x + Math.cos(a) * rad, y - 6 - Math.sin(a) * 13, 9.5, cols[i % cols.length]);
    circ(c, x + Math.cos(a) * rad - 3, y - 10 - Math.sin(a) * 13, 2.6, 'rgba(255,255,255,0.5)');
  }
  poly(c, [[x - 30, y], [x + 30, y], [x + 22, y + 26], [x - 22, y + 26]], '#a5713a');
  c.strokeStyle = '#7d5327'; c.lineWidth = 2.5;
  for (const dy of [7, 15, 23]) line(c, x - 28 + dy * 0.3, y + dy, x + 28 - dy * 0.3, y + dy, '#7d5327', 2.5);
}

/* ---------------- Level 2: Harbor at Dawn ---------------- */
function paintHarbor(c, alt, t) {
  sky(c, [[0, '#7fb2d9'], [0.4, '#f2c48d'], [0.62, '#f6a97c'], [1, '#f6a97c']]);
  glow(c, 120, 250, 130, 'rgba(255,214,140,0.65)');
  circ(c, 120, 250, 40, '#ffe3a3');
  const cr = rng(31);
  for (let i = 0; i < 7; i++) cloud(c, 40 + cr() * 480, 36 + cr() * 130, 0.7 + cr() * 0.9);
  // Gulls, one of which is missing on the right.
  gull(c, 210, 70, 1); gull(c, 262, 118, 0.8); gull(c, 120, 140, 0.7);
  if (!alt) gull(c, 330, 92, 1.05);
  gull(c, 392, 60, 0.75);
  // Distant headland.
  poly(c, [[0, 300], [90, 262], [190, 288], [260, 300]], '#5d7d94');
  // Sea with dawn sparkle.
  const sea = c.createLinearGradient(0, 298, 0, 452);
  sea.addColorStop(0, '#e8907a'); sea.addColorStop(0.25, '#4a7fa5'); sea.addColorStop(1, '#2c5a7c');
  c.fillStyle = sea; c.fillRect(0, 298, PANEL_W, 154);
  const sr = rng(55);
  for (let i = 0; i < 90; i++) {
    const x = sr() * PANEL_W, y = 306 + sr() * 138, w = 8 + sr() * 26;
    line(c, x, y, x + w, y, `rgba(255,${200 + sr() * 40},150,${0.25 + sr() * 0.5})`, 2.2);
  }
  ell(c, 120, 360, 60, 46, 'rgba(255,205,130,0.28)');
  // Lighthouse on rocks; its lamp goes out.
  poly(c, [[428, 352], [470, 306], [530, 300], [576, 344], [576, 380], [440, 384]], '#5a5a6e');
  poly(c, [[452, 356], [492, 322], [540, 330], [560, 366], [470, 376]], '#6e6e84');
  for (let i = 0; i < 5; i++) {
    const y = 300 - i * 34, w = 52 - i * 5;
    c.fillStyle = i % 2 ? '#f6ead2' : '#d64545';
    c.beginPath();
    c.moveTo(492 - w / 2, y); c.lineTo(492 + w / 2, y);
    c.lineTo(492 + (w - 5) / 2, y - 34); c.lineTo(492 - (w - 5) / 2, y - 34);
    c.closePath(); c.fill();
  }
  rr(c, 468, 118, 48, 14, 3, '#3a3a4c');
  rr(c, 474, 88, 36, 32, 4, alt ? '#5a6a7a' : '#ffd97a');
  if (!alt) {
    glow(c, 492, 104, 66, 'rgba(255,220,130,0.75)');
    poly(c, [[474, 96], [372, 66], [372, 128], [474, 114]], 'rgba(255,230,160,0.28)');
  }
  line(c, 486, 88, 486, 120, '#3a3a4c', 3); line(c, 498, 88, 498, 120, '#3a3a4c', 3);
  poly(c, [[466, 90], [492, 62], [518, 90]], '#3a3a4c');
  circ(c, 492, 58, 5, '#d64545');
  rr(c, 484, 252, 16, 26, 7, '#3a3a4c');
  // Sailboat left: star emblem becomes a circle.
  boat(c, 150, 344, 1.15, '#8a5a2b');
  line(c, 150, 344, 150, 196, '#5c4033', 5);
  poly(c, [[156, 204], [156, 336], [216, 336]], '#fdf6e3');
  poly(c, [[144, 214], [144, 336], [96, 336]], '#f2d8a7');
  if (!alt) starShape(c, 176, 272, 16, '#d64545');
  else { circ(c, 176, 272, 14, '#2e7f86'); circ(c, 176, 272, 7, '#fdf6e3'); }
  poly(c, [[150, 196], [176, 204], [150, 214]], '#f2a541');
  // Fishing boat centre: flag colour changes.
  boat(c, 300, 378, 0.95, '#31556e');
  line(c, 300, 378, 300, 286, '#5c4033', 5);
  poly(c, [[300, 286], [332, 294], [300, 304]], alt ? '#2ec4b6' : '#e85454');
  rr(c, 322, 344, 40, 30, 4, '#f6ead2');
  rr(c, 330, 350, 14, 12, 2, '#31556e');
  person(c, 272, 372, 0.8, '#c94f5e');
  line(c, 278, 348, 322, 322, '#5c4033', 2.5);
  // Buoy bobs in the swell; its colour changes.
  const bob = Math.sin(t * 1.8) * 3;
  glow(c, 420, 372 + bob, 34, 'rgba(255,255,255,0.18)');
  poly(c, [[398, 392 + bob], [442, 392 + bob], [432, 356 + bob], [408, 356 + bob]], alt ? '#7a4a9e' : '#e85454');
  rr(c, 404, 368 + bob, 32, 9, 2, '#f6ead2');
  circ(c, 420, 348 + bob, 7, alt ? '#c9a0e8' : '#ffd97a');
  ell(c, 420, 398 + bob, 34, 6, 'rgba(255,255,255,0.4)');
  // Dock foreground with planks, crates, barrels, rope.
  poly(c, [[0, 452], [576, 428], [576, 512], [0, 512]], '#8a6a44');
  for (let i = 0; i < 9; i++) line(c, 0, 458 + i * 7, 576, 434 + i * 7, 'rgba(90,64,40,0.55)', 2);
  for (let i = 0; i < 8; i++) line(c, 40 + i * 72, 448 - i * 1.5, 30 + i * 72, 512, 'rgba(90,64,40,0.4)', 2.5);
  // Fisherman's hut on the left pier; its window changes.
  rr(c, 26, 300, 104, 96, 4, '#6e7f8a');
  poly(c, [[16, 304], [78, 262], [140, 304]], '#8a4a3a');
  rr(c, 60, 312, 36, 36, 3, alt ? '#31556e' : '#ffd97a');
  if (!alt) glow(c, 78, 330, 36, 'rgba(255,215,130,0.5)');
  line(c, 78, 312, 78, 348, '#3a3a4c', 3); line(c, 60, 330, 96, 330, '#3a3a4c', 3);
  rr(c, 100, 348, 24, 48, 3, '#4a3350');
  crate(c, 452, 452, 54); crate(c, 506, 466, 44);
  barrel(c, 170, 470); barrel(c, 398, 478);
  c.strokeStyle = '#c9a86a'; c.lineWidth = 4;
  c.beginPath(); c.arc(330, 482, 20, 0, 7); c.stroke();
  c.beginPath(); c.arc(330, 482, 12, 0, 7); c.stroke();
  // Starfish appears on the dock.
  if (alt) starShape(c, 238, 462, 17, '#f28c4c', 0.4);
  else ell(c, 238, 464, 16, 5, 'rgba(90,64,40,0.35)');
  // Lantern post.
  line(c, 548, 452, 548, 372, '#3a3a4c', 6);
  lantern(c, 548, 356, 15, '#ffd97a', '#c9a227');
}
function cloud(c, x, y, s) {
  ell(c, x, y, 42 * s, 15 * s, 'rgba(255,240,225,0.9)');
  ell(c, x - 26 * s, y + 5 * s, 28 * s, 11 * s, 'rgba(255,240,225,0.85)');
  ell(c, x + 28 * s, y + 5 * s, 30 * s, 12 * s, 'rgba(255,240,225,0.85)');
  ell(c, x + 2 * s, y - 10 * s, 26 * s, 14 * s, 'rgba(255,248,235,0.95)');
}
function gull(c, x, y, s) {
  c.strokeStyle = '#fdf6e3'; c.lineWidth = 3.4 * s; c.lineCap = 'round';
  c.beginPath(); c.arc(x - 11 * s, y, 11 * s, Math.PI * 1.15, Math.PI * 1.95); c.stroke();
  c.beginPath(); c.arc(x + 11 * s, y, 11 * s, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
  ell(c, x, y + 2 * s, 7 * s, 3.6 * s, '#fdf6e3');
}
function boat(c, x, y, s, hull) {
  poly(c, [[x - 62 * s, y], [x + 62 * s, y], [x + 44 * s, y + 26 * s], [x - 44 * s, y + 26 * s]], hull);
  rr(c, x - 64 * s, y - 7 * s, 128 * s, 9 * s, 3, '#f6ead2');
  ell(c, x, y + 32 * s, 58 * s, 6 * s, 'rgba(255,255,255,0.35)');
}
function crate(c, x, y, s) {
  rr(c, x, y, s, s * 0.82, 3, '#a5713a');
  c.strokeStyle = '#7d5327'; c.lineWidth = 3; c.strokeRect(x, y, s, s * 0.82);
  line(c, x, y, x + s, y + s * 0.82, '#7d5327', 2.5);
  line(c, x + s, y, x, y + s * 0.82, '#7d5327', 2.5);
}
function barrel(c, x, y) {
  c.beginPath();
  c.moveTo(x - 17, y - 24); c.bezierCurveTo(x - 23, y, x - 20, y + 14, x - 15, y + 25);
  c.lineTo(x + 15, y + 25); c.bezierCurveTo(x + 20, y + 14, x + 23, y, x + 17, y - 24);
  c.closePath(); c.fillStyle = '#9a6a3a'; c.fill();
  ell(c, x, y - 24, 17, 5.5, '#c49a62');
  for (const dx of [-9, 0, 9]) line(c, x + dx, y - 22, x + dx * 1.15, y + 23, 'rgba(92,64,51,0.55)', 2.5);
  for (const dy of [-12, 12]) {
    c.strokeStyle = '#5c4033'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(x - 20, y + dy); c.quadraticCurveTo(x, y + dy + 6, x + 20, y + dy); c.stroke();
  }
}

/* ---------------- Level 3: Blossom Tea Garden ---------------- */
function paintGarden(c, alt, t) {
  sky(c, [[0, '#a8d8c8'], [0.5, '#d8ecd2'], [1, '#f6ead2']]);
  glow(c, 512, 64, 90, 'rgba(255,240,190,0.7)');
  circ(c, 512, 64, 30, '#fff3c4');
  cloud(c, 120, 56, 0.8); cloud(c, 330, 40, 0.65);
  // Far hills and bamboo grove.
  poly(c, [[0, 300], [120, 220], [260, 282], [400, 226], [576, 292], [576, 360], [0, 360]], '#7fb08a');
  poly(c, [[0, 340], [180, 282], [380, 330], [576, 300], [576, 400], [0, 400]], '#5d9468');
  for (let i = 0; i < 7; i++) {
    const x = 8 + i * 13, h = 210 + (i % 3) * 36;
    rr(c, x, 400 - h, 7, h, 3, i % 2 ? '#4a7d4f' : '#5d9468');
    for (let y = 400 - h + 30; y < 400; y += 42) line(c, x, y, x + 7, y, '#3a633f', 2.5);
    ell(c, x + 14, 404 - h, 16, 5, '#6aa873', -0.6);
    ell(c, x - 4, 416 - h, 14, 5, '#6aa873', 0.6);
  }
  // Tea house: tiled roof, paper walls, curtained window.
  rr(c, 58, 206, 142, 150, 4, '#f2e3c2');
  for (let i = 0; i < 4; i++) line(c, 58 + i * 36, 206, 58 + i * 36, 356, '#c9a86a', 4);
  line(c, 58, 256, 200, 256, '#c9a86a', 4); line(c, 58, 306, 200, 306, '#c9a86a', 4);
  poly(c, [[38, 212], [78, 158], [180, 158], [220, 212]], '#4a5a6e');
  poly(c, [[38, 212], [220, 212], [206, 228], [52, 228]], '#3a4a5c');
  for (let i = 0; i < 7; i++) line(c, 66 + i * 21, 166, 52 + i * 24, 210, 'rgba(255,255,255,0.18)', 3);
  // Roof ornament: golden orb becomes a red lantern.
  if (!alt) { glow(c, 128, 150, 30, 'rgba(255,215,130,0.6)'); circ(c, 128, 150, 13, '#f2c94c'); circ(c, 123, 145, 4, 'rgba(255,255,255,0.7)'); }
  else lantern(c, 128, 150, 14, '#e85454', '#a52b2b');
  // Curtained window: indigo noren -> plum noren with a moon.
  rr(c, 98, 232, 60, 60, 3, '#fff8e8');
  rr(c, 98, 232, 60, 34, 3, alt ? '#7a3b6e' : '#31556e');
  line(c, 118, 232, 118, 266, 'rgba(255,255,255,0.35)', 2.5);
  line(c, 138, 232, 138, 266, 'rgba(255,255,255,0.35)', 2.5);
  if (alt) { circ(c, 128, 249, 8, '#f6ead2'); circ(c, 132, 246, 7, '#7a3b6e'); }
  else starShape(c, 128, 249, 8, '#f6ead2');
  rr(c, 160, 300, 32, 56, 3, '#8a5a2b');
  circ(c, 186, 330, 3.5, '#f2c94c');
  lantern(c, 66, 252, 13, '#ffd97a', '#c9a227');
  // Cherry tree with drifting petals; one blossom cluster falls.
  c.strokeStyle = '#5c4033'; c.lineCap = 'round';
  c.lineWidth = 17; c.beginPath(); c.moveTo(512, 404); c.bezierCurveTo(500, 330, 516, 280, 492, 222); c.stroke();
  c.lineWidth = 9; c.beginPath(); c.moveTo(500, 300); c.bezierCurveTo(462, 262, 436, 244, 404, 238); c.stroke();
  c.lineWidth = 8; c.beginPath(); c.moveTo(504, 272); c.bezierCurveTo(534, 240, 548, 214, 550, 186); c.stroke();
  const clusters = [[470, 118], [410, 168], [520, 160], [452, 212], [540, 224], [392, 226], [492, 262]];
  clusters.forEach(([x, y], ci) => {
    if (alt && ci === 0) return; // fallen cluster
    const br = rng(2024 + ci * 131);
    for (let i = 0; i < 26; i++) {
      const a = br() * 7, rad = br() * 42;
      circ(c, x + Math.cos(a) * rad, y + Math.sin(a) * rad * 0.72, 9 + br() * 10,
        ['#f6b8cc', '#f28cb0', '#fbd3e0', '#ee7fa5'][i % 4]);
    }
  });
  const pr = rng(88);
  for (let i = 0; i < 34; i++) {
    const x = 300 + pr() * 260, y = 130 + pr() * 260 + Math.sin(t + i) * 4;
    ell(c, x, y, 5, 3, 'rgba(246,184,204,0.85)', pr() * 3);
  }
  // Grass bank, stepping stones, red bridge over the pond.
  c.fillStyle = '#6aa873'; c.fillRect(0, 356, PANEL_W, 70);
  const gr = rng(14);
  for (let i = 0; i < 90; i++) line(c, gr() * PANEL_W, 392 + gr() * 30, gr() * PANEL_W, 384 + gr() * 30, 'rgba(58,99,63,0.6)', 2);
  c.strokeStyle = '#b5452f'; c.lineWidth = 13; c.lineCap = 'round';
  c.beginPath(); c.arc(288, 452, 118, Math.PI * 1.18, Math.PI * 1.82); c.stroke();
  c.strokeStyle = '#8f3524'; c.lineWidth = 5;
  c.beginPath(); c.arc(288, 438, 118, Math.PI * 1.2, Math.PI * 1.8); c.stroke();
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI * (1.22 + i * 0.093);
    const x = 288 + Math.cos(a) * 118, y = 452 + Math.sin(a) * 118;
    line(c, x, y, x, y - 26, '#8f3524', 5);
    circ(c, x, y - 28, 4.5, '#f2c94c');
  }
  // Stone lantern beside the bridge; its light goes out.
  rr(c, 318, 392, 24, 12, 3, '#8a8a96');
  rr(c, 325, 362, 10, 32, 3, '#9a9aa6');
  rr(c, 312, 332, 36, 32, 4, '#8a8a96');
  rr(c, 320, 340, 20, 17, 3, alt ? '#4a4a56' : '#ffd97a');
  if (!alt) glow(c, 330, 349, 40, 'rgba(255,215,130,0.65)');
  poly(c, [[306, 334], [330, 314], [354, 334]], '#6e6e7c');
  circ(c, 330, 310, 5, '#8a8a96');
  // Pond with ripples, lily pads and koi.
  const pond = c.createLinearGradient(0, 414, 0, 512);
  pond.addColorStop(0, '#5d9e9e'); pond.addColorStop(1, '#2e6e7e');
  c.fillStyle = pond; c.fillRect(0, 414, PANEL_W, 98);
  const rr2 = rng(66);
  for (let i = 0; i < 42; i++) {
    c.strokeStyle = `rgba(220,245,240,${0.2 + rr2() * 0.35})`; c.lineWidth = 2;
    c.beginPath(); c.ellipse(rr2() * PANEL_W, 424 + rr2() * 80, 12 + rr2() * 22, 3.5, 0, 0, 7); c.stroke();
  }
  lily(c, 92, 462, 30); lily(c, 452, 450, 34); lily(c, 330, 482, 24);
  circ(c, 92, 452, 8, '#f28cb0'); circ(c, 92, 452, 4, '#f6d97a');
  koi(c, 180, 448, alt ? '#4a7fb5' : '#f28c4c', 0.25);
  koi(c, 268, 480, '#f6ead2', -0.4);
  koi(c, 508, 488, '#d64545', 0.15);
  // Frog on the big lily pad, gone on the right.
  if (!alt) {
    ell(c, 452, 446, 15, 11, '#5da653');
    circ(c, 444, 435, 6, '#5da653'); circ(c, 460, 435, 6, '#5da653');
    circ(c, 444, 434, 3.2, '#fff'); circ(c, 460, 434, 3.2, '#fff');
    circ(c, 444, 434, 1.8, '#223'); circ(c, 460, 434, 1.8, '#223');
    ell(c, 452, 450, 9, 6, '#d8ecd2');
    ell(c, 434, 452, 8, 4.5, '#4a8a42', 0.5); ell(c, 470, 452, 8, 4.5, '#4a8a42', -0.5);
  }
  // Dragonfly over the garden; it loses a wing.
  const dx = 300 + Math.sin(t * 1.3) * 7, dy = 150 + Math.cos(t * 1.7) * 5;
  ell(c, dx - 15, dy - 8, 17, 6, 'rgba(220,245,255,0.75)', -0.5);
  if (!alt) ell(c, dx + 15, dy - 8, 17, 6, 'rgba(220,245,255,0.75)', 0.5);
  ell(c, dx - 13, dy + 5, 13, 5, 'rgba(220,245,255,0.55)', 0.45);
  ell(c, dx + 13, dy + 5, 13, 5, 'rgba(220,245,255,0.55)', -0.45);
  ell(c, dx, dy + 8, 4.5, 17, '#2e7f86');
  circ(c, dx, dy - 10, 6, '#2e7f86');
  circ(c, dx - 3.5, dy - 11, 2.6, '#223'); circ(c, dx + 3.5, dy - 11, 2.6, '#223');
  // Stepping stones to the tea house.
  ell(c, 120, 398, 30, 9, '#9a9aa6'); ell(c, 186, 410, 26, 8, '#8a8a96'); ell(c, 244, 400, 24, 8, '#9a9aa6');
}
function lily(c, x, y, r) {
  c.beginPath(); c.moveTo(x, y);
  c.arc(x, y, r, 0.5, 5.9); c.closePath();
  c.fillStyle = '#4a8a5a'; c.fill();
  c.strokeStyle = 'rgba(255,255,255,0.25)'; c.lineWidth = 2;
  for (const a of [1.2, 2.2, 3.2, 4.2, 5.2]) line(c, x, y, x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9, 'rgba(255,255,255,0.22)', 2);
}
function koi(c, x, y, col, rot) {
  c.save(); c.translate(x, y); c.rotate(rot);
  ell(c, 0, 0, 26, 10, col);
  poly(c, [[-24, 0], [-40, -11], [-38, 0], [-40, 11]], col);
  circ(c, 8, -3, 6, 'rgba(255,255,255,0.55)');
  circ(c, 18, 2, 2.4, '#223');
  ell(c, 2, 10, 9, 4.5, col, 0.6);
  c.restore();
}

const PAINTERS = { market: paintMarket, harbor: paintHarbor, garden: paintGarden };
export function paintScene(ctx, levelId, altered, t) {
  PAINTERS[levelId](ctx, altered, t);
}

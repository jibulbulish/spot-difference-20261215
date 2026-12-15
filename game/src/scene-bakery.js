// Scene 6 — The Cozy Bakery. Brick oven, glass cake dome, chalk menu,
// bunting and a cat asleep in the window. Ten expert differences: a clock
// that lies, a price that moved, a croissant that was eaten.
import {
  rng, circ, ell, rr, poly, line, curve, glow, shadow, heart, label, finish,
} from './paint.js';
import { PANEL_W, PANEL_H } from './levels.js';

export function paintBakery(c, alt, t) {
  // Warm plaster wall with wainscot and a checkered floor.
  const wall = c.createLinearGradient(0, 0, 0, 430);
  wall.addColorStop(0, '#f6dfba'); wall.addColorStop(1, '#eecfa4');
  c.fillStyle = wall; c.fillRect(0, 0, PANEL_W, 432);
  const wr = rng(17);
  for (let i = 0; i < 26; i++) {
    ell(c, wr() * PANEL_W, wr() * 400, 22 + wr() * 36, 10 + wr() * 16,
      `rgba(214,178,128,${0.12 + wr() * 0.14})`);
  }
  c.fillStyle = '#b5654a'; c.fillRect(0, 398, PANEL_W, 34);
  for (let i = 0; i < 12; i++) line(c, 26 + i * 50, 398, 26 + i * 50, 432, 'rgba(120,62,40,0.6)', 3);
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 12; i++) {
      c.fillStyle = (i + row) % 2 ? '#8a5a44' : '#f2e3c2';
      const y = 432 + row * 36, inset = row * 9;
      c.beginPath();
      c.moveTo(i * 52 - inset, y); c.lineTo(i * 52 + 52 - inset, y);
      c.lineTo(i * 52 + 52 - inset - 9, y + 36); c.lineTo(i * 52 - inset - 9, y + 36);
      c.closePath(); c.fill();
    }
  }
  ell(c, 296, 512, 210, 22, 'rgba(120,70,40,0.20)');
  // Bunting across the top; one flag is missing on the right.
  c.strokeStyle = 'rgba(122,84,50,0.8)'; c.lineWidth = 2.6;
  c.beginPath(); c.moveTo(-6, 52);
  c.quadraticCurveTo(296, 128, 598, 46); c.stroke();
  const flagCols = ['#c94f5e', '#f2c94c', '#2e7f86', '#ff8fab', '#7a4a9e', '#5da653'];
  for (let i = 0; i < 13; i++) {
    const u = (i + 0.5) / 13;
    const x = -6 + u * 604;
    const y = (1 - u) * (1 - u) * 52 + 2 * (1 - u) * u * 128 + u * u * 46;
    if (alt && Math.abs(x - 470) < 24) continue; // vanished flag
    poly(c, [[x - 15, y], [x + 15, y], [x, y + 34]], flagCols[i % 6]);
    poly(c, [[x - 15, y], [x, y + 34], [x, y]], 'rgba(255,255,255,0.18)');
  }
  // Wall clock above the counter; it tells a different time.
  shadow(c, 296, 140, 40, 8);
  circ(c, 296, 104, 38, '#8a5a2b');
  circ(c, 296, 104, 32, '#fdf6e3');
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    line(c, 296 + Math.sin(a) * 26, 104 - Math.cos(a) * 26,
      296 + Math.sin(a) * 30, 104 - Math.cos(a) * 30, '#8a5a2b', i % 3 ? 2 : 3.6);
  }
  const hourA = (alt ? 9.2 : 4.05) / 12 * Math.PI * 2;
  const minA = (alt ? 22 : 58) / 60 * Math.PI * 2;
  line(c, 296, 104, 296 + Math.sin(hourA) * 17, 104 - Math.cos(hourA) * 17, '#3a2a1c', 5);
  line(c, 296, 104, 296 + Math.sin(minA) * 25, 104 - Math.cos(minA) * 25, '#3a2a1c', 3.4);
  circ(c, 296, 104, 4, '#c94f5e');
  label(c, 'BAKERY', 296, 126, 9.5, '#b58a5a');
  // Chalk menu board; the croissant price changes.
  shadow(c, 108, 262, 66, 9);
  rr(c, 44, 132, 128, 128, 8, '#8a5a2b');
  rr(c, 54, 142, 108, 108, 5, '#33504a');
  label(c, 'MENU', 108, 162, 17, '#fdf6e3');
  line(c, 70, 176, 146, 176, 'rgba(253,246,227,0.6)', 2);
  label(c, 'BREAD  3', 108, 194, 13, '#e8f2e8');
  label(c, alt ? 'CROISS.  9' : 'CROISS.  4', 108, 216, 13, '#ffe9a8');
  label(c, 'CAKE  6', 108, 238, 13, '#e8f2e8');
  heart(c, 140, 150, 6, '#ff8fab');
  // Shelves of loaves and jam jars; one jar changes flavour.
  shelf(c, 196, 196, 150);
  loaf(c, 222, 182, 30); loaf(c, 262, 182, 26); loaf(c, 300, 182, 30);
  shelf(c, 196, 318, 150);
  jar(c, 196, 300, alt ? '#7a4a9e' : '#c94f5e'); // raspberry -> grape
  jar(c, 238, 300, '#f2a541');
  jar(c, 280, 300, '#5da653');
  jar(c, 322, 300, '#e8b64c');
  // Hanging plant; it grows a flower on the right.
  line(c, 392, 58, 392, 150, '#8a5a2b', 3);
  poly(c, [[366, 176], [418, 176], [408, 210], [376, 210]], '#b5654a');
  rr(c, 362, 166, 60, 14, 4, '#a5563e');
  const lr = rng(43);
  for (let i = 0; i < 18; i++) {
    const a = lr() * Math.PI, len = 24 + lr() * 34;
    const ex = 392 + Math.cos(a) * len, ey = 168 - Math.sin(a) * len * 0.62 + (i % 4) * 9;
    curve(c, [[392, 168], [392 + Math.cos(a) * len * 0.5, 150], [ex, ey], [ex, ey + 12]],
      i % 2 ? '#4a8a5a' : '#5da653', 4.4);
    ell(c, ex, ey + 12, 8.5, 4.6, i % 2 ? '#5da653' : '#6fb98e', a);
  }
  if (alt) {
    for (let i = 0; i < 5; i++) {
      const a = i / 5 * Math.PI * 2;
      ell(c, 392 + Math.cos(a) * 9, 196 + Math.sin(a) * 9, 7.4, 5, '#ff8fab', a);
    }
    circ(c, 392, 196, 5.4, '#f6d97a');
  }
  // Arched window with the sleeping cat; its eyes open on the right.
  rr(c, 452, 330, 120, 118, 10, '#8a5a2b');
  c.save();
  c.beginPath(); c.roundRect(460, 338, 104, 102, 8); c.clip();
  const win = c.createLinearGradient(0, 338, 0, 440);
  win.addColorStop(0, '#2c3a6b'); win.addColorStop(1, '#7d5a8a');
  c.fillStyle = win; c.fillRect(460, 338, 104, 102);
  circ(c, 536, 364, 13, '#f4f6ff');
  circ(c, 542, 359, 11, '#39477a');
  const st = rng(9);
  for (let i = 0; i < 22; i++) circ(c, 464 + st() * 96, 342 + st() * 60, 1.5, 'rgba(255,255,255,0.85)');
  poly(c, [[460, 440], [486, 406], [516, 424], [544, 402], [564, 420], [564, 440]], '#22304a');
  c.restore();
  line(c, 512, 338, 512, 440, '#8a5a2b', 5);
  line(c, 460, 389, 564, 389, '#8a5a2b', 5);
  rr(c, 444, 440, 136, 13, 5, '#a5713a');
  // The cat curled on the sill.
  ell(c, 512, 424, 30, 17, '#4a4a5c');
  circ(c, 536, 410, 14, '#55556a');
  poly(c, [[526, 401], [524, 388], [534, 396]], '#55556a');
  poly(c, [[546, 401], [549, 388], [539, 396]], '#55556a');
  if (alt) {
    circ(c, 531, 409, 3.2, '#ffd97a'); circ(c, 542, 409, 3.2, '#ffd97a');
    circ(c, 531, 409, 1.5, '#223'); circ(c, 542, 409, 1.5, '#223');
  } else {
    c.strokeStyle = '#22304a'; c.lineWidth = 2.4; c.lineCap = 'round';
    c.beginPath(); c.arc(531, 408, 3.6, 0.3, Math.PI - 0.3); c.stroke();
    c.beginPath(); c.arc(542, 408, 3.6, 0.3, Math.PI - 0.3); c.stroke();
    label(c, 'z', 556, 392 + Math.sin(t * 1.4) * 3, 15, '#cdd8f2');
    label(c, 'z', 566, 378 + Math.sin(t * 1.4 + 1) * 3, 11, '#aabce0');
  }
  ell(c, 537, 415, 3, 2.1, '#ff8fab');
  c.strokeStyle = '#4a4a5c'; c.lineWidth = 8; c.lineCap = 'round';
  c.beginPath(); c.moveTo(486, 430);
  c.bezierCurveTo(500, 442, 528, 442, 540, 432); c.stroke();
  circ(c, 540, 432, 4.6, '#f6ead2');
  // Cake stand under a glass dome; a cherry goes missing.
  shadow(c, 452, 356, 62, 10);
  rr(c, 392, 340, 120, 10, 5, '#c9a86a');
  rr(c, 444, 350, 16, 16, 3, '#b58a5a');
  ell(c, 452, 368, 30, 6, '#c9a86a');
  cake(c, 452, 340, alt);
  c.beginPath(); c.ellipse(452, 340, 56, 62, 0, Math.PI, 7);
  c.fillStyle = 'rgba(200,235,250,0.20)'; c.fill();
  c.strokeStyle = 'rgba(160,205,230,0.75)'; c.lineWidth = 3; c.stroke();
  circ(c, 452, 272, 7, '#c9a86a');
  curve(c, [[418, 330], [410, 306], [420, 288], [434, 282]],
    'rgba(255,255,255,0.65)', 5);
  // Brick oven with a fire; the fire goes out on the right.
  shadow(c, 104, 478, 82, 12);
  rr(c, 26, 330, 156, 142, 12, '#a5563e');
  const bkr = rng(71);
  for (let row = 0; row < 7; row++) {
    for (let i = 0; i < 4; i++) {
      const x = 34 + i * 38 + (row % 2) * 18;
      if (x > 168) continue;
      rr(c, x, 340 + row * 19, 33, 14, 3,
        `rgba(${150 + bkr() * 40},${76 + bkr() * 22},54,0.85)`);
    }
  }
  c.beginPath(); c.ellipse(104, 428, 52, 56, 0, Math.PI, 7);
  c.fillStyle = '#3a2418'; c.fill();
  rr(c, 52, 420, 104, 30, 6, '#3a2418');
  if (!alt) {
    glow(c, 104, 420, 66, 'rgba(255,160,70,0.75)');
    for (let i = 0; i < 5; i++) {
      const x = 76 + i * 14, h = 34 + Math.sin(t * 6 + i * 1.9) * 9 + (i % 2) * 12;
      poly(c, [[x - 9, 444], [x, 444 - h], [x + 9, 444]],
        i % 2 ? '#f28c2e' : '#f6c94c');
    }
    ell(c, 104, 438, 26, 10, '#ffd97a');
  } else {
    ell(c, 104, 440, 34, 8, '#5c4a3a');
    for (let i = 0; i < 6; i++) circ(c, 78 + i * 10, 436 - (i % 3) * 3, 3.4, '#8a7a68');
    curve(c, [[104, 428], [96, 406], [112, 392], [104, 372]],
      'rgba(200,200,210,0.55)', 5);
  }
  line(c, 70, 448, 138, 448, '#5c4033', 7);
  line(c, 80, 440, 128, 456, '#6e4c30', 6);
  rr(c, 18, 322, 172, 14, 6, '#8a5a2b');
  loaf(c, 58, 312, 26); loaf(c, 104, 310, 30); loaf(c, 150, 312, 26);
  // Counter with croissants on a tray; one was eaten.
  shadow(c, 340, 492, 150, 13);
  rr(c, 216, 424, 248, 16, 6, '#a5713a');
  rr(c, 226, 440, 228, 52, 5, '#8a5a2b');
  for (let i = 0; i < 5; i++) line(c, 252 + i * 44, 446, 252 + i * 44, 486, 'rgba(92,64,36,0.7)', 3.4);
  ell(c, 300, 418, 74, 13, '#c8d2e2');
  ell(c, 300, 415, 68, 11, '#e2eaf4');
  croissant(c, 256, 404, -0.24);
  if (!alt) croissant(c, 300, 398, 0.1);
  else { // crumbs where it used to be
    const cr2 = rng(3);
    for (let i = 0; i < 12; i++) {
      circ(c, 282 + cr2() * 38, 402 + cr2() * 10, 1.8 + cr2() * 1.8, '#c98a4a');
    }
  }
  croissant(c, 344, 404, 0.34);
  // Counter sign: FRESH -> SOLD OUT, plus a tip jar and a small bell.
  rr(c, 352, 432, 80, 34, 6, '#fdf6e3');
  c.strokeStyle = '#8a5a2b'; c.lineWidth = 3;
  c.beginPath(); c.roundRect(352, 432, 80, 34, 6); c.stroke();
  label(c, alt ? 'SOLD OUT' : 'FRESH!', 392, 449, alt ? 14.5 : 17,
    alt ? '#c94f5e' : '#2e7d4f');
  rr(c, 240, 388, 26, 34, 5, 'rgba(200,235,250,0.55)');
  circ(c, 248, 416, 5, '#f2c94c'); circ(c, 258, 418, 5, '#e8b64c');
  circ(c, 253, 408, 4.4, '#ffd97a');
  ell(c, 428, 420, 13, 8, '#e8b64c');
  circ(c, 428, 410, 3.6, '#c9a227');
  // Pendant lamps warming the room.
  for (const x of [150, 442]) {
    line(c, x, 0, x, 62, '#8a5a2b', 3);
    poly(c, [[x - 26, 88], [x, 58], [x + 26, 88]], '#2e7f86');
    glow(c, x, 96, 54, 'rgba(255,215,140,0.55)');
    circ(c, x, 92, 8, '#ffd97a');
  }
  finish(c);
}

function shelf(c, x, y, w) {
  shadow(c, x + w / 2 - 70, y + 12, w / 2, 6);
  rr(c, x - 76, y, w, 9, 4, '#a5713a');
  poly(c, [[x - 66, y + 9], [x - 52, y + 9], [x - 66, y + 24]], '#8a5a2b');
  poly(c, [[x + w - 86, y + 9], [x + w - 72, y + 9], [x + w - 72, y + 24]], '#8a5a2b');
}
function loaf(c, x, y, s) {
  ell(c, x, y, s, s * 0.52, '#d99a52');
  ell(c, x, y - s * 0.16, s * 0.92, s * 0.42, '#eab06a');
  for (const dx of [-0.45, 0, 0.45]) {
    line(c, x + dx * s - 5, y - s * 0.42, x + dx * s + 5, y - s * 0.2,
      'rgba(150,96,44,0.75)', 3);
  }
}
function jar(c, x, y, col) {
  shadow(c, x, y + 20, 18, 5);
  rr(c, x - 16, y - 16, 32, 36, 7, col);
  ell(c, x - 7, y - 2, 4.6, 12, 'rgba(255,255,255,0.4)');
  rr(c, x - 13, y - 24, 26, 10, 4, '#c94f5e');
  for (let i = 0; i < 4; i++) line(c, x - 9 + i * 6, y - 24, x - 9 + i * 6, y - 14, '#a53a48', 2.2);
  rr(c, x - 11, y - 4, 22, 15, 3, '#fdf6e3');
  heart(c, x, y + 3, 4.6, col);
}
function cake(c, x, baseY, alt) {
  rr(c, x - 42, baseY - 26, 84, 26, 6, '#f6b8cc');
  rr(c, x - 42, baseY - 26, 84, 9, 4, '#fdf6e3');
  for (let i = 0; i < 6; i++) circ(c, x - 34 + i * 14, baseY - 16, 4.6, '#fdf6e3');
  rr(c, x - 31, baseY - 48, 62, 24, 6, '#f28cb0');
  rr(c, x - 31, baseY - 48, 62, 8, 4, '#fdf6e3');
  for (let i = 0; i < 5; i++) circ(c, x - 24 + i * 12, baseY - 39, 4, '#fdf6e3');
  // Cherries on top; the middle one is missing on the right.
  for (const dx of [-20, 0, 20]) {
    if (alt && dx === 0) continue;
    circ(c, x + dx, baseY - 54, 7.4, '#c02b4a');
    circ(c, x + dx - 2.4, baseY - 57, 2.4, 'rgba(255,255,255,0.8)');
    curve(c, [[x + dx, baseY - 60], [x + dx + 3, baseY - 68],
      [x + dx + 8, baseY - 70], [x + dx + 11, baseY - 66]], '#4a7d4f', 2.2);
  }
}
function croissant(c, x, y, rot) {
  c.save(); c.translate(x, y); c.rotate(rot);
  ell(c, 0, 0, 21, 12.5, '#d98e3a');
  ell(c, -17, 3, 11, 8, '#c97e2e', 0.5);
  ell(c, 17, 3, 11, 8, '#c97e2e', -0.5);
  ell(c, -7, -3, 9, 10, '#e8a54c');
  ell(c, 7, -3, 9, 10, '#e8a54c');
  ell(c, 0, -4, 8.4, 10.6, '#f2b45e');
  for (const dx of [-13, -4.5, 4.5, 13]) {
    line(c, dx, -11, dx, 8, 'rgba(150,96,36,0.55)', 2.4);
  }
  c.restore();
}

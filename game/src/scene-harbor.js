// Scene 2 — Harbor at Dawn. Sunrise gradient, a striped lighthouse with a
// light beam, two boats, a bobbing buoy and a plank dock. Eight differences,
// including the fishing boat's painted number.
import {
  rng, circ, ell, rr, poly, line, sky, glow, shadow, starShape,
  lantern, person, cloud, label, finish,
} from './paint.js';
import { PANEL_W, PANEL_H } from './levels.js';

export function paintHarbor(c, alt, t) {
  sky(c, [[0, '#6fa8d4'], [0.38, '#f2c48d'], [0.6, '#f6a97c'], [1, '#f6a97c']]);
  glow(c, 124, 262, 140, 'rgba(255,214,140,0.7)');
  circ(c, 124, 262, 42, '#ffe3a3');
  circ(c, 124, 262, 34, '#fff0c0');
  const cr = rng(31);
  for (let i = 0; i < 8; i++) cloud(c, 36 + cr() * 500, 34 + cr() * 138, 0.65 + cr() * 0.95);
  // Gulls wheeling over the water; one is missing on the right.
  gull(c, 216, 72, 1); gull(c, 270, 122, 0.8); gull(c, 124, 146, 0.7);
  if (!alt) gull(c, 342, 96, 1.05);
  gull(c, 404, 62, 0.75); gull(c, 160, 96, 0.6);
  // Distant headland with a tiny second lighthouse.
  poly(c, [[0, 312], [92, 272], [196, 298], [268, 312]], '#5d7d94');
  poly(c, [[0, 312], [70, 288], [150, 306], [200, 312]], '#4d6d84');
  rr(c, 58, 262, 9, 26, 2, '#f6ead2'); rr(c, 58, 270, 9, 6, 1, '#d64545');
  circ(c, 62, 258, 4, '#ffd97a');
  // Sea with dawn sparkle and a sun path.
  const sea = c.createLinearGradient(0, 310, 0, 472);
  sea.addColorStop(0, '#e8907a'); sea.addColorStop(0.22, '#4a7fa5'); sea.addColorStop(1, '#2c5a7c');
  c.fillStyle = sea; c.fillRect(0, 310, PANEL_W, 162);
  const sr = rng(55);
  for (let i = 0; i < 110; i++) {
    const x = sr() * PANEL_W, y = 318 + sr() * 146, w = 8 + sr() * 28;
    line(c, x, y, x + w, y, `rgba(255,${198 + sr() * 42},150,${0.22 + sr() * 0.5})`, 2.2);
  }
  for (let i = 0; i < 9; i++) {
    ell(c, 124 + Math.sin(i * 1.9) * 16, 330 + i * 15, 34 - i * 1.4, 3.4,
      `rgba(255,214,140,${0.4 - i * 0.035})`);
  }
  // Lighthouse on rocks; its lamp goes out on the right.
  poly(c, [[440, 368], [484, 318], [544, 312], [592, 356], [592, 396], [452, 400]], '#56566a');
  poly(c, [[464, 372], [506, 336], [554, 344], [574, 380], [482, 392]], '#6e6e84');
  poly(c, [[492, 384], [524, 358], [556, 372], [548, 394], [500, 396]], '#7d7d94');
  for (let i = 0; i < 5; i++) {
    const y = 312 - i * 35, w = 54 - i * 5;
    c.fillStyle = i % 2 ? '#f6ead2' : '#d64545';
    c.beginPath();
    c.moveTo(506 - w / 2, y); c.lineTo(506 + w / 2, y);
    c.lineTo(506 + (w - 5) / 2, y - 35); c.lineTo(506 - (w - 5) / 2, y - 35);
    c.closePath(); c.fill();
    c.fillStyle = 'rgba(90,40,40,0.18)';
    c.fillRect(506 + w / 4, y - 35, w / 4 - 2, 35);
  }
  rr(c, 482, 124, 48, 14, 3, '#3a3a4c');
  for (let i = 0; i < 6; i++) line(c, 486 + i * 8, 124, 486 + i * 8, 112, '#3a3a4c', 2.5);
  rr(c, 488, 92, 36, 33, 4, alt ? '#5a6a7a' : '#ffd97a');
  if (!alt) {
    glow(c, 506, 110, 72, 'rgba(255,220,130,0.8)');
    poly(c, [[488, 100], [380, 68], [380, 134], [488, 120]], 'rgba(255,230,160,0.26)');
  }
  line(c, 500, 92, 500, 125, '#3a3a4c', 3);
  line(c, 512, 92, 512, 125, '#3a3a4c', 3);
  poly(c, [[480, 94], [506, 64], [532, 94]], '#3a3a4c');
  circ(c, 506, 60, 5, '#d64545');
  rr(c, 498, 262, 16, 27, 7, '#3a3a4c');
  circ(c, 510, 276, 2.4, '#f2c94c');
  // Sailboat: the star emblem becomes a ring.
  boat(c, 156, 356, 1.16, '#8a5a2b');
  line(c, 156, 356, 156, 202, '#5c4033', 5);
  poly(c, [[163, 211], [163, 348], [226, 348]], '#fdf6e3');
  poly(c, [[149, 221], [149, 348], [100, 348]], '#f2d8a7');
  line(c, 163, 240, 208, 348, 'rgba(180,150,110,0.5)', 2);
  if (!alt) starShape(c, 184, 284, 16, '#d64545');
  else { circ(c, 184, 284, 14, '#2e7f86'); circ(c, 184, 284, 7, '#fdf6e3'); }
  poly(c, [[156, 202], [184, 211], [156, 221]], '#f2a541');
  person(c, 132, 352, 0.72, '#31556e');
  // Fishing boat: flag colour and painted hull number both change.
  boat(c, 308, 392, 0.98, '#31556e');
  label(c, alt ? '3' : '7', 308, 398, 19, '#f6ead2');
  line(c, 308, 392, 308, 296, '#5c4033', 5);
  poly(c, [[308, 296], [342, 305], [308, 315]], alt ? '#2ec4b6' : '#e85454');
  rr(c, 332, 356, 42, 32, 4, '#f6ead2');
  rr(c, 341, 363, 15, 13, 2, '#31556e');
  poly(c, [[328, 358], [353, 344], [378, 358]], '#8a4a3a');
  person(c, 280, 386, 0.8, '#c94f5e');
  line(c, 286, 362, 332, 334, '#5c4033', 2.5);
  line(c, 332, 334, 332, 372, 'rgba(246,234,210,0.7)', 1.6);
  circ(c, 332, 376, 3, '#e85454');
  // Buoy bobbing in the swell; its colour changes.
  const bob = Math.sin(t * 1.8) * 3;
  ell(c, 434, 418 + bob, 36, 6.5, 'rgba(255,255,255,0.42)');
  poly(c, [[411, 410 + bob], [457, 410 + bob], [446, 372 + bob], [422, 372 + bob]],
    alt ? '#7a4a9e' : '#e85454');
  rr(c, 417, 386 + bob, 34, 9, 2, '#f6ead2');
  circ(c, 434, 364 + bob, 7.5, alt ? '#c9a0e8' : '#ffd97a');
  if (!alt) glow(c, 434, 364 + bob, 26, 'rgba(255,220,130,0.55)');
  // Fisherman's hut on the left pier; its window changes.
  shadow(c, 82, 412, 58);
  rr(c, 28, 312, 108, 100, 4, '#6e7f8a');
  for (let i = 0; i < 5; i++) line(c, 28, 330 + i * 18, 136, 330 + i * 18, 'rgba(60,80,94,0.5)', 2.5);
  poly(c, [[17, 316], [82, 270], [147, 316]], '#8a4a3a');
  poly(c, [[17, 316], [147, 316], [138, 328], [26, 328]], '#74402f');
  rr(c, 64, 326, 36, 36, 3, alt ? '#31556e' : '#ffd97a');
  if (!alt) glow(c, 82, 344, 38, 'rgba(255,215,130,0.5)');
  line(c, 82, 326, 82, 362, '#3a3a4c', 3);
  line(c, 64, 344, 100, 344, '#3a3a4c', 3);
  rr(c, 106, 362, 24, 50, 3, '#4a3350');
  circ(c, 124, 388, 2.6, '#f2c94c');
  // Hanging nets and floats beside the hut.
  for (let i = 0; i < 4; i++) {
    line(c, 36 + i * 7, 372, 36 + i * 7, 404, 'rgba(246,234,210,0.55)', 1.6);
    line(c, 32, 378 + i * 8, 60, 378 + i * 8, 'rgba(246,234,210,0.45)', 1.6);
  }
  circ(c, 44, 368, 5, '#e85454'); circ(c, 58, 368, 5, '#f2c94c');
  // Dock foreground: planks, crates, barrels, rope, gull on a post.
  poly(c, [[0, 472], [592, 446], [592, 540], [0, 540]], '#8a6a44');
  for (let i = 0; i < 9; i++) line(c, 0, 478 + i * 7.5, 592, 452 + i * 7.5, 'rgba(90,64,40,0.55)', 2);
  for (let i = 0; i < 8; i++) line(c, 42 + i * 74, 466 - i * 1.6, 32 + i * 74, 540, 'rgba(90,64,40,0.4)', 2.5);
  crate(c, 462, 470, 56); crate(c, 518, 484, 46);
  barrel(c, 176, 492); barrel(c, 408, 500);
  c.strokeStyle = '#c9a86a'; c.lineWidth = 4;
  c.beginPath(); c.arc(340, 504, 21, 0, 7); c.stroke();
  c.beginPath(); c.arc(340, 504, 13, 0, 7); c.stroke();
  // A starfish appears on the dock boards.
  if (alt) starShape(c, 248, 480, 17, '#f28c4c', 0.4);
  else ell(c, 248, 483, 16, 5, 'rgba(90,64,40,0.35)');
  // Mooring post with a resting gull, and the dock lantern.
  rr(c, 92, 452, 12, 44, 4, '#5c4033');
  ell(c, 98, 448, 15, 9, '#fdf6e3');
  circ(c, 110, 440, 7, '#fdf6e3');
  poly(c, [[116, 440], [126, 443], [116, 446]], '#f2a541');
  circ(c, 111, 439, 1.8, '#223');
  poly(c, [[86, 446], [70, 440], [84, 454]], '#d8dee6');
  line(c, 562, 472, 562, 388, '#3a3a4c', 6);
  lantern(c, 562, 372, 15, '#ffd97a', '#c9a227');
  finish(c);
}

function gull(c, x, y, s) {
  c.strokeStyle = '#fdf6e3'; c.lineWidth = 3.4 * s; c.lineCap = 'round';
  c.beginPath(); c.arc(x - 11 * s, y, 11 * s, Math.PI * 1.15, Math.PI * 1.95); c.stroke();
  c.beginPath(); c.arc(x + 11 * s, y, 11 * s, Math.PI * 1.05, Math.PI * 1.85); c.stroke();
  ell(c, x, y + 2 * s, 7 * s, 3.6 * s, '#fdf6e3');
}
function boat(c, x, y, s, hull) {
  poly(c, [[x - 64 * s, y], [x + 64 * s, y], [x + 45 * s, y + 27 * s], [x - 45 * s, y + 27 * s]], hull);
  poly(c, [[x - 64 * s, y], [x + 64 * s, y], [x + 58 * s, y + 9 * s], [x - 58 * s, y + 9 * s]],
    'rgba(255,255,255,0.16)');
  rr(c, x - 66 * s, y - 7 * s, 132 * s, 9 * s, 3, '#f6ead2');
  ell(c, x, y + 34 * s, 60 * s, 6 * s, 'rgba(255,255,255,0.35)');
}
function crate(c, x, y, s) {
  shadow(c, x + s / 2, y + s * 0.86, s * 0.55);
  rr(c, x, y, s, s * 0.82, 3, '#a5713a');
  c.strokeStyle = '#7d5327'; c.lineWidth = 3; c.strokeRect(x, y, s, s * 0.82);
  line(c, x, y, x + s, y + s * 0.82, '#7d5327', 2.5);
  line(c, x + s, y, x, y + s * 0.82, '#7d5327', 2.5);
}
function barrel(c, x, y) {
  shadow(c, x, y + 27, 22);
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

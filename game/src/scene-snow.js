// Scene 5 — Snowy Village Evening. Blue dusk, warm cabin windows, a
// decorated pine, a snowman and falling snow. Ten differences, the sneakiest
// yet: a flipped signpost, a missing carrot, a rabbit that was not there.
import {
  rng, circ, ell, rr, poly, line, curve, sky, glow, shadow, starShape,
  lantern, label, finish, sparkles,
} from './paint.js';
import { PANEL_W, PANEL_H } from './levels.js';

export function paintSnow(c, alt, t) {
  sky(c, [[0, '#1c2a52'], [0.45, '#3d4a7d'], [0.72, '#7d6a96'], [1, '#4a4468']]);
  sparkles(c, 777, 90, 210);
  // Moon; on the right it wears a ring of craters.
  glow(c, 86, 78, 72, 'rgba(240,244,255,0.4)');
  circ(c, 86, 78, 30, '#f4f6ff');
  circ(c, 76, 70, 6, '#d8def2'); circ(c, 96, 88, 4.6, '#d8def2');
  if (alt) {
    c.strokeStyle = 'rgba(216,222,242,0.85)'; c.lineWidth = 3.4;
    c.beginPath(); c.ellipse(86, 78, 44, 13, -0.32, 0, 7); c.stroke();
  }
  // Far pine ridge and rolling drifts.
  const pr = rng(53);
  for (let i = 0; i < 26; i++) {
    const x = pr() * PANEL_W, h = 54 + pr() * 66;
    pine(c, x, 348, h, 'rgba(34,52,80,0.85)', false);
  }
  ell(c, 110, 430, 240, 74, '#cdd8f2');
  ell(c, 470, 424, 250, 80, '#dbe4f6');
  const ground = c.createLinearGradient(0, 398, 0, PANEL_H);
  ground.addColorStop(0, '#eef2fc'); ground.addColorStop(1, '#c4d2ee');
  c.fillStyle = ground;
  c.beginPath(); c.moveTo(0, 446);
  c.bezierCurveTo(160, 418, 320, 452, 460, 434);
  c.bezierCurveTo(520, 428, 562, 436, 592, 432);
  c.lineTo(592, 540); c.lineTo(0, 540); c.closePath(); c.fill();
  const dr = rng(29);
  for (let i = 0; i < 40; i++) {
    ell(c, dr() * PANEL_W, 452 + dr() * 80, 16 + dr() * 30, 3.4 + dr() * 3,
      `rgba(160,180,224,${0.2 + dr() * 0.3})`);
  }
  // Footprints wandering from the cabin door to the signpost.
  for (let i = 0; i < 9; i++) {
    ell(c, 176 + i * 15, 452 + Math.sin(i * 1.4) * 7 + i * 2.4, 6.4, 3.4,
      'rgba(150,170,216,0.55)', 0.5);
  }
  // Cabin: log walls, snowy roof, chimney smoke, wreath, warm windows.
  shadow(c, 196, 448, 118);
  rr(c, 92, 292, 208, 152, 6, '#7d5a3a');
  for (let i = 0; i < 7; i++) line(c, 92, 312 + i * 20, 300, 312 + i * 20, 'rgba(80,54,30,0.65)', 3.4);
  for (let i = 0; i < 7; i++) {
    circ(c, 92, 302 + i * 20, 5.4, '#9a744a'); circ(c, 300, 302 + i * 20, 5.4, '#9a744a');
  }
  poly(c, [[72, 300], [196, 214], [320, 300]], '#5c4033');
  poly(c, [[72, 300], [196, 214], [320, 300], [306, 300], [196, 228], [86, 300]], '#f4f7ff');
  for (let i = 0; i < 7; i++) {
    const x = 104 + i * 31;
    poly(c, [[x, 292 - Math.abs(i - 3) * -2], [x + 5, 292], [x + 2.5, 308 + (i % 3) * 6]],
      'rgba(220,236,255,0.9)');
  }
  // Chimney and its smoke: round puffs -> a heart-shaped curl.
  rr(c, 238, 196, 30, 52, 3, '#8a5a4a');
  rr(c, 234, 188, 38, 12, 3, '#f4f7ff');
  if (!alt) {
    for (let i = 0; i < 4; i++) {
      const y = 172 - i * 24, x = 253 + Math.sin(t * 0.9 + i * 1.4) * 7 + i * 6;
      circ(c, x, y, 11 + i * 4.4, `rgba(238,242,252,${0.82 - i * 0.16})`);
    }
  } else {
    curve(c, [[253, 186], [240, 158], [262, 140], [253, 116]],
      'rgba(238,242,252,0.85)', 13);
    circ(c, 253, 104, 17, 'rgba(238,242,252,0.8)');
    circ(c, 238, 96, 12, 'rgba(238,242,252,0.75)');
    circ(c, 268, 96, 12, 'rgba(238,242,252,0.75)');
  }
  // Door with wreath (red berries -> blue), two windows, one goes dark.
  rr(c, 122, 338, 56, 106, 5, '#5c4033');
  rr(c, 130, 346, 40, 90, 4, '#6e4c30');
  circ(c, 166, 394, 3.6, '#f2c94c');
  c.strokeStyle = '#2e7d4f'; c.lineWidth = 11;
  c.beginPath(); c.arc(150, 330, 19, 0, 7); c.stroke();
  const berry = alt ? '#4a7fd8' : '#e85454';
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    circ(c, 150 + Math.cos(a) * 19, 330 + Math.sin(a) * 19, 4.2, berry);
  }
  poly(c, [[150, 352], [138, 342], [162, 342]], '#e8b64c');
  cabinWindow(c, 252, 318, alt);          // this one goes dark
  cabinWindow(c, 112, 318, false, 0.8);   // small side window stays lit
  lantern(c, 196, 330, 13, '#ffd97a', '#c9a227');
  // Wood pile and an axe stump beside the cabin.
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 4 - (row === 2 ? 1 : 0); i++) {
      const x = 318 + i * 21 + row * 6, y = 428 - row * 17;
      circ(c, x, y, 10, '#a5713a');
      circ(c, x, y, 6, '#c49a62');
      circ(c, x, y, 2.4, '#8a5a2b');
    }
  }
  rr(c, 330, 452, 34, 24, 4, '#8a5a2b');
  line(c, 352, 452, 368, 428, '#a5713a', 5);
  poly(c, [[368, 428], [382, 434], [370, 444]], '#c8d2e2');
  // The great decorated pine; its star topper vanishes.
  pine(c, 470, 452, 300, '#24503c', true);
  const or = rng(88);
  const ornCols = ['#e85454', '#f2c94c', '#7ae0d3', '#ff8fab', '#c9a0e8'];
  for (let i = 0; i < 26; i++) {
    const y = 196 + or() * 228, spread = (y - 160) * 0.3;
    const x = 470 + (or() - 0.5) * 2 * spread;
    glow(c, x, y, 13, 'rgba(255,220,150,0.35)');
    circ(c, x, y, 5, ornCols[i % 5]);
    circ(c, x - 1.6, y - 1.6, 1.7, 'rgba(255,255,255,0.85)');
  }
  c.strokeStyle = 'rgba(242,201,76,0.8)'; c.lineWidth = 2.6;
  for (let i = 0; i < 4; i++) {
    c.beginPath();
    c.moveTo(470 - 62 + i * 12, 240 + i * 56);
    c.quadraticCurveTo(470, 268 + i * 56, 470 + 62 - i * 12, 240 + i * 56);
    c.stroke();
  }
  if (!alt) {
    glow(c, 470, 128, 44, 'rgba(255,230,150,0.75)');
    starShape(c, 470, 128, 21, '#f2c94c');
    starShape(c, 470, 128, 11, '#ffe9a8');
  }
  // Presents under the pine.
  present(c, 412, 452, 34, '#c94f5e', '#f2d8a7');
  present(c, 514, 458, 28, '#2e7f86', '#ffd97a');
  present(c, 448, 468, 24, '#7a4a9e', '#ff8fab');
  // Snowman: scarf stripes -> spots, and the carrot nose goes missing.
  shadow(c, 386, 486, 46);
  circ(c, 386, 448, 38, '#fdfdff');
  circ(c, 386, 392, 28, '#fdfdff');
  circ(c, 386, 348, 21, '#fdfdff');
  ell(c, 372, 436, 16, 10, 'rgba(190,205,240,0.5)', -0.5);
  circ(c, 378, 343, 3, '#22304a'); circ(c, 394, 343, 3, '#22304a');
  for (let i = -2; i <= 2; i++) circ(c, 386 + i * 6.4, 356 + Math.abs(i) * -1.6, 1.9, '#22304a');
  ell(c, 371, 352, 5.4, 3.6, 'rgba(255,150,170,0.7)');
  ell(c, 401, 352, 5.4, 3.6, 'rgba(255,150,170,0.7)');
  if (!alt) poly(c, [[386, 348], [386, 354], [412, 351]], '#f28c2e');
  rr(c, 366, 318, 40, 9, 4, '#22304a');
  rr(c, 373, 292, 26, 28, 4, '#2c3a5c');
  rr(c, 373, 310, 26, 8, 2, '#c94f5e');
  circ(c, 386, 398, 4, '#22304a'); circ(c, 386, 418, 4, '#22304a');
  circ(c, 386, 438, 4, '#22304a');
  line(c, 360, 392, 322, 362, '#5c4033', 5);
  line(c, 412, 392, 448, 366, '#5c4033', 5);
  line(c, 322, 362, 310, 350, '#5c4033', 3.4);
  line(c, 448, 366, 458, 352, '#5c4033', 3.4);
  // Scarf around the neck with a hanging tail.
  rr(c, 358, 366, 56, 17, 8, alt ? '#2e7f86' : '#c94f5e');
  rr(c, 402, 378, 17, 40, 6, alt ? '#2e7f86' : '#c94f5e');
  if (alt) {
    for (const [x, y] of [[370, 374], [390, 374], [404, 374], [410, 392], [410, 408]]) {
      circ(c, x, y, 3.8, '#fdf6e3');
    }
  } else {
    for (const x of [370, 384, 398]) line(c, x, 366, x, 383, '#f2d8a7', 4.4);
    line(c, 402, 394, 419, 394, '#f2d8a7', 4.4);
    line(c, 402, 406, 419, 406, '#f2d8a7', 4.4);
  }
  for (let i = 0; i < 4; i++) line(c, 404 + i * 4.4, 418, 404 + i * 4.4, 428, alt ? '#2e7f86' : '#c94f5e', 2.6);
  // Sled leaning by the path; its paint changes colour.
  shadow(c, 104, 492, 56);
  const sled = alt ? '#2e7f86' : '#c94f5e';
  for (let i = 0; i < 4; i++) rr(c, 58, 448 + i * 9, 92, 6.4, 3, sled);
  line(c, 58, 486, 152, 486, '#8a5a2b', 6);
  c.strokeStyle = '#8a5a2b'; c.lineWidth = 6; c.lineCap = 'round';
  c.beginPath(); c.moveTo(152, 486); c.quadraticCurveTo(172, 484, 168, 464); c.stroke();
  line(c, 70, 482, 70, 462, '#6e4520', 5);
  line(c, 138, 482, 138, 462, '#6e4520', 5);
  curve(c, [[150, 458], [176, 446], [188, 460], [196, 478]], '#c9a86a', 3.4);
  // Signpost: the arrow flips direction.
  shadow(c, 300, 504, 26);
  rr(c, 295, 440, 10, 62, 4, '#6e4520');
  const dir = alt ? -1 : 1;
  poly(c, [[300 - dir * 34, 452], [300 + dir * 30, 452], [300 + dir * 44, 463],
           [300 + dir * 30, 474], [300 - dir * 34, 474]], '#8a5a2b');
  label(c, 'VILLAGE', 300 - dir * 2, 463, 11.5, '#f6ead2');
  circ(c, 300, 436, 7, '#f4f7ff');
  // A rabbit appears in the snow on the right.
  if (alt) {
    shadow(c, 516, 492, 30);
    ell(c, 516, 468, 24, 17, '#fdfdff');
    circ(c, 538, 456, 13, '#fdfdff');
    ell(c, 532, 430, 5.4, 17, '#fdfdff', -0.16);
    ell(c, 544, 431, 5.4, 16, '#fdfdff', 0.2);
    ell(c, 532, 432, 2.6, 11, '#ff8fab', -0.16);
    ell(c, 544, 433, 2.6, 10, '#ff8fab', 0.2);
    circ(c, 542, 454, 2.7, '#22304a');
    ell(c, 549, 460, 3.2, 2.2, '#ff8fab');
    circ(c, 493, 462, 8, '#ffffff');
    ell(c, 524, 484, 13, 5.4, '#eef2fc');
  } else {
    ell(c, 516, 486, 30, 8, 'rgba(160,180,224,0.4)');
    for (let i = 0; i < 3; i++) ell(c, 492 + i * 22, 496 + i * 5, 6, 3.2, 'rgba(150,170,216,0.5)', 0.4);
  }
  // Falling snow over everything.
  const sr = rng(2026);
  for (let i = 0; i < 110; i++) {
    const x = (sr() * PANEL_W + t * 12 * (0.4 + (i % 4) * 0.3)) % PANEL_W;
    const y = (sr() * PANEL_H + t * (26 + (i % 5) * 9)) % PANEL_H;
    circ(c, x, y, 1.3 + (i % 4) * 0.8, `rgba(255,255,255,${0.45 + (i % 5) * 0.11})`);
  }
  finish(c);
}

function pine(c, x, baseY, h, col, snowy) {
  rr(c, x - 5, baseY - 14, 10, 16, 3, '#5c4033');
  for (let i = 0; i < 4; i++) {
    const w = h * 0.42 * (1 - i * 0.2), y = baseY - 8 - i * h * 0.21;
    poly(c, [[x - w / 2, y], [x, y - h * 0.34], [x + w / 2, y]], col);
    if (snowy) {
      poly(c, [[x - w / 2 + 8, y - 4], [x, y - h * 0.34 + 9], [x + w / 2 - 8, y - 4],
               [x + w / 4, y - 10], [x, y - 5], [x - w / 4, y - 10]], 'rgba(244,247,255,0.85)');
    }
  }
}
function cabinWindow(c, x, y, dark, s = 1) {
  const w = 40 * s, h = 44 * s;
  rr(c, x - w / 2 - 4, y - h / 2 - 4, w + 8, h + 8, 4, '#5c4033');
  rr(c, x - w / 2, y - h / 2, w, h, 3, dark ? '#2c3a5c' : '#ffd97a');
  if (!dark) glow(c, x, y, 44 * s, 'rgba(255,215,130,0.5)');
  line(c, x, y - h / 2, x, y + h / 2, '#5c4033', 3.4);
  line(c, x - w / 2, y, x + w / 2, y, '#5c4033', 3.4);
  if (!dark) { // a tiny silhouette cat sits in the lit window
    ell(c, x + 9 * s, y + 12 * s, 7 * s, 8 * s, 'rgba(92,64,51,0.85)');
    circ(c, x + 9 * s, y + 2 * s, 5.4 * s, 'rgba(92,64,51,0.85)');
    poly(c, [[x + 5 * s, y - 2 * s], [x + 4 * s, y - 8 * s], [x + 9 * s, y - 4 * s]], 'rgba(92,64,51,0.85)');
    poly(c, [[x + 13 * s, y - 2 * s], [x + 14 * s, y - 8 * s], [x + 9 * s, y - 4 * s]], 'rgba(92,64,51,0.85)');
  }
  rr(c, x - w / 2 - 5, y + h / 2 + 2, w + 10, 7, 3, '#f4f7ff');
}
function present(c, x, y, s, box, ribbon) {
  shadow(c, x, y + s * 0.62, s * 0.62);
  rr(c, x - s / 2, y - s / 2, s, s * 0.86, 4, box);
  rr(c, x - s / 2 - 3, y - s / 2 - 7, s + 6, 11, 4, box);
  rr(c, x - 4, y - s / 2 - 7, 8, s * 0.86 + 7, 2, ribbon);
  ell(c, x - 8, y - s / 2 - 12, 8.5, 4.6, ribbon, -0.55);
  ell(c, x + 8, y - s / 2 - 12, 8.5, 4.6, ribbon, 0.55);
  circ(c, x, y - s / 2 - 9, 3.6, ribbon);
}

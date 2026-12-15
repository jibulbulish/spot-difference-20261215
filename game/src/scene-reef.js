// Scene 4 — Coral Reef Treasure. Sun rays through blue water, a turtle, a
// clownfish in its anemone, an octopus guarding a treasure chest. Nine
// differences hide among the coral.
import {
  rng, circ, ell, rr, poly, line, curve, sky, glow, shadow, starShape, finish,
} from './paint.js';
import { PANEL_W, PANEL_H } from './levels.js';

export function paintReef(c, alt, t) {
  sky(c, [[0, '#3d9db8'], [0.45, '#22708e'], [1, '#14455e']]);
  // Sun rays slanting down from the surface.
  for (let i = 0; i < 6; i++) {
    const x = 30 + i * 104 + Math.sin(t * 0.6 + i) * 8;
    poly(c, [[x, 0], [x + 44, 0], [x + 118, PANEL_H], [x + 30, PANEL_H]],
      'rgba(190,240,255,0.10)');
  }
  // Surface shimmer and rising bubbles everywhere.
  const sr = rng(41);
  for (let i = 0; i < 40; i++) {
    ell(c, sr() * PANEL_W, 8 + sr() * 26, 14 + sr() * 22, 3,
      `rgba(220,250,255,${0.25 + sr() * 0.4})`);
  }
  const br = rng(97);
  for (let i = 0; i < 46; i++) {
    const x = br() * PANEL_W;
    const y = (br() * PANEL_H + t * (14 + (i % 5) * 5)) % PANEL_H;
    const r = 1.8 + br() * 4.2;
    c.strokeStyle = 'rgba(220,250,255,0.55)'; c.lineWidth = 1.4;
    c.beginPath(); c.arc(x, PANEL_H - y, r, 0, 7); c.stroke();
    circ(c, x - r * 0.35, PANEL_H - y - r * 0.35, r * 0.28, 'rgba(255,255,255,0.8)');
  }
  // Far rock silhouettes and a sunken arch.
  poly(c, [[-10, 540], [-10, 380], [60, 320], [130, 392], [170, 540]], 'rgba(16,64,86,0.75)');
  poly(c, [[592, 540], [592, 350], [520, 300], [452, 388], [430, 540]], 'rgba(16,64,86,0.7)');
  c.strokeStyle = 'rgba(20,74,96,0.8)'; c.lineWidth = 26; c.lineCap = 'round';
  c.beginPath(); c.arc(300, 430, 150, Math.PI * 1.12, Math.PI * 1.88); c.stroke();
  // Sandy floor with ripples, shells and pebbles.
  const sand = c.createLinearGradient(0, 452, 0, PANEL_H);
  sand.addColorStop(0, '#e8d29a'); sand.addColorStop(1, '#c9ab6e');
  c.fillStyle = sand;
  c.beginPath(); c.moveTo(0, 478);
  c.bezierCurveTo(150, 452, 300, 486, 430, 466);
  c.bezierCurveTo(500, 456, 552, 470, 592, 462);
  c.lineTo(592, 540); c.lineTo(0, 540); c.closePath(); c.fill();
  const pr = rng(61);
  for (let i = 0; i < 60; i++) {
    ell(c, pr() * PANEL_W, 478 + pr() * 56, 5 + pr() * 9, 2 + pr() * 2.4,
      `rgba(150,118,70,${0.25 + pr() * 0.35})`);
  }
  // Seaweed forests swaying on both sides.
  for (const [x, h, col] of [[26, 210, '#2e8a5a'], [48, 160, '#3aa56b'], [70, 240, '#26734c'],
                             [540, 190, '#2e8a5a'], [564, 240, '#3aa56b'], [516, 140, '#26734c']]) {
    c.strokeStyle = col; c.lineWidth = 11; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, 510);
    c.bezierCurveTo(x + Math.sin(t + x) * 14, 510 - h * 0.4,
      x - Math.sin(t * 0.8 + x) * 16, 510 - h * 0.75,
      x + Math.sin(t * 1.1 + x) * 18, 510 - h);
    c.stroke();
    for (let i = 1; i <= 4; i++) {
      ell(c, x + Math.sin(t + x + i) * 12, 510 - h * i / 4.6, 13, 5, col, i % 2 ? 0.7 : -0.7);
    }
  }
  // Coral gardens: branching, brain and fan corals.
  coralBranch(c, 196, 500, 62, '#f28c6b');
  coralBranch(c, 384, 506, 74, '#e86a92', alt); // one branch breaks off
  brainCoral(c, 262, 502, 34, '#c98ae8');
  brainCoral(c, 96, 512, 26, '#f2b04c');
  fanCoral(c, 470, 392, 46, '#ff8fab');
  fanCoral(c, 128, 402, 38, '#7ae0d3');
  anemone(c, 424, 268, '#b565d8');
  // Turtle gliding top-left; its shell spots vanish on the right.
  const ty = 148 + Math.sin(t * 0.9) * 5;
  ell(c, 112, ty + 26, 20, 9, '#4a8a6b', 0.7);
  ell(c, 196, ty + 24, 20, 9, '#4a8a6b', -0.6);
  ell(c, 148, ty, 52, 34, '#5da67e');
  ell(c, 148, ty - 4, 44, 27, '#6fb98e');
  c.strokeStyle = 'rgba(38,90,62,0.65)'; c.lineWidth = 2.6;
  c.beginPath(); c.ellipse(148, ty - 4, 30, 18, 0, 0, 7); c.stroke();
  c.beginPath(); c.ellipse(148, ty - 4, 15, 9, 0, 0, 7); c.stroke();
  if (!alt) {
    for (const [x, y, r] of [[126, -16, 6], [168, -14, 5], [140, 8, 5.5], [162, 6, 4.4], [120, 4, 4.4]]) {
      circ(c, x, ty + y, r, '#f2d98a');
    }
  }
  circ(c, 206, ty - 8, 14, '#6fb98e');
  circ(c, 211, ty - 11, 3, '#17352a');
  ell(c, 214, ty - 2, 4.6, 2.6, '#4a8a6b');
  ell(c, 118, ty - 30, 22, 8, '#4a8a6b', -0.55);
  // Jellyfish drifting top-right; one changes colour.
  jelly(c, 500, 116 + Math.sin(t * 1.1) * 6, 30, alt ? '#7ae0d3' : '#ff8fab', t);
  jelly(c, 404, 74 + Math.cos(t * 0.9) * 5, 20, '#c9a0e8', t + 2);
  jelly(c, 300, 96 + Math.sin(t * 0.8 + 1) * 5, 16, '#ffd97a', t + 4);
  // Clownfish in the anemone; it loses a white stripe.
  clownfish(c, 424, 212 + Math.sin(t * 1.6) * 4, alt);
  fish(c, 250, 196, 26, '#f2c94c', 1);
  fish(c, 318, 238, 20, '#7ae0d3', 1);
  fish(c, 196, 268, 17, '#ff9d76', -1);
  fish(c, 512, 268, 19, '#c9a0e8', -1);
  // Seahorse curled around the seaweed; gone on the right.
  if (!alt) seahorse(c, 92, 332 + Math.sin(t * 1.2) * 4);
  else for (let i = 0; i < 4; i++) {
    c.strokeStyle = 'rgba(220,250,255,0.5)'; c.lineWidth = 1.5;
    c.beginPath(); c.arc(86 + i * 5, 352 - i * 16, 3 + i, 0, 7); c.stroke();
  }
  // Giant clam on the right rock; a pearl appears inside.
  shadow(c, 532, 366, 44);
  ell(c, 532, 348, 40, 20, '#8a6ab8');
  c.beginPath(); c.ellipse(532, 336, 40, 22, 0, Math.PI, 7);
  c.fillStyle = '#a583cc'; c.fill();
  for (let i = -3; i <= 3; i++) line(c, 532, 348, 532 + i * 11, 322 + Math.abs(i) * 3, 'rgba(90,60,130,0.55)', 3);
  ell(c, 532, 342, 30, 11, '#f6d8e8');
  if (alt) {
    glow(c, 532, 336, 30, 'rgba(255,240,250,0.8)');
    circ(c, 532, 336, 11, '#fdf6ff');
    circ(c, 528, 332, 3.6, '#ffffff');
  }
  // Octopus in the middle of the sand; it gains a sailor hat.
  octopus(c, 296, 456, alt, t);
  // Treasure chest; the lid opens and gold spills out.
  shadow(c, 472, 502, 58);
  rr(c, 424, 452, 96, 48, 7, '#7d5327');
  for (let i = 0; i < 4; i++) line(c, 424, 464 + i * 11, 520, 464 + i * 11, 'rgba(70,44,20,0.6)', 2.5);
  if (alt) {
    c.save(); c.translate(424, 452); c.rotate(-0.62);
    rr(c, 0, -26, 96, 28, 9, '#8a5f30');
    rr(c, 40, -26, 16, 28, 3, '#c9a227');
    c.restore();
    glow(c, 472, 448, 52, 'rgba(255,220,120,0.65)');
    const gr = rng(7);
    for (let i = 0; i < 22; i++) {
      circ(c, 434 + gr() * 76, 444 + gr() * 14, 5.4, i % 3 ? '#f2c94c' : '#ffd97a');
    }
    circ(c, 452, 438, 6, '#ff8fab'); circ(c, 492, 440, 5.4, '#7ae0d3');
    for (let i = 0; i < 8; i++) circ(c, 420 + gr() * 110, 502 + gr() * 12, 4.6, '#f2c94c');
  } else {
    rr(c, 424, 426, 96, 30, 10, '#8a5f30');
    rr(c, 464, 426, 16, 74, 3, '#c9a227');
  }
  rr(c, 462, 448, 20, 24, 4, '#e8b64c');
  circ(c, 472, 458, 4.6, '#7d5327');
  // Starfish on the sand changes colour; small shells scattered about.
  starShape(c, 150, 486, 19, alt ? '#b565d8' : '#f28c4c', 0.35);
  circ(c, 150, 486, 3.4, 'rgba(255,255,255,0.65)');
  for (const [x, y] of [[216, 522], [352, 526], [548, 500], [64, 470]]) {
    ell(c, x, y, 11, 7, '#f6d8e8');
    for (let i = -2; i <= 2; i++) line(c, x, y + 5, x + i * 4.4, y - 6, 'rgba(190,130,160,0.6)', 1.8);
  }
  finish(c);
}

function coralBranch(c, x, y, h, col, broken = false) {
  c.strokeStyle = col; c.lineCap = 'round';
  const branch = (bx, by, len, ang, w, depth) => {
    if (depth === 0 || len < 9) { circ(c, bx, by, w * 0.75, col); return; }
    const ex = bx + Math.sin(ang) * len, ey = by - Math.cos(ang) * len;
    c.lineWidth = w;
    c.beginPath(); c.moveTo(bx, by);
    c.quadraticCurveTo(bx + Math.sin(ang) * len * 0.4, by - len * 0.55, ex, ey);
    c.stroke();
    branch(ex, ey, len * 0.72, ang - 0.42, w * 0.72, depth - 1);
    branch(ex, ey, len * 0.68, ang + 0.46, w * 0.72, depth - 1);
  };
  branch(x, y, h * 0.52, -0.24, 11, 3);
  branch(x + 8, y, h * 0.46, 0.3, 10, 3);
  if (!broken) branch(x - 4, y, h * 0.62, 0.02, 12, 3);
  else ell(c, x - 4, y - h * 0.34, 15, 7, 'rgba(232,210,154,0.9)');
}
function brainCoral(c, x, y, r, col) {
  ell(c, x, y, r, r * 0.72, col);
  c.strokeStyle = 'rgba(90,50,110,0.45)'; c.lineWidth = 2.4;
  for (let i = 1; i <= 3; i++) {
    c.beginPath(); c.ellipse(x, y, r * i / 3.4, r * 0.72 * i / 3.4, 0, 0, 7); c.stroke();
  }
}
function fanCoral(c, x, y, r, col) {
  c.strokeStyle = col; c.lineWidth = 2; c.globalAlpha = 0.75;
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI + i * Math.PI / 8;
    line(c, x, y, x + Math.cos(a) * r, y + Math.sin(a) * r * 0.92, col, 2);
  }
  for (let i = 1; i <= 3; i++) {
    c.beginPath(); c.ellipse(x, y, r * i / 3, r * 0.92 * i / 3, 0, Math.PI, 7); c.stroke();
  }
  c.globalAlpha = 1;
}
function anemone(c, x, y, col) {
  ell(c, x, y + 16, 40, 15, '#8a4a9e');
  const rand = rng(19);
  for (let i = 0; i < 30; i++) {
    const a = Math.PI + rand() * Math.PI, len = 20 + rand() * 22;
    const ex = x + Math.cos(a) * 36, ey = y + 14 + Math.sin(a) * len * 0.7;
    curve(c, [[x + Math.cos(a) * 16, y + 16], [ex, ey + 12], [ex, ey], [ex + Math.sin(a) * 6, ey - 7]],
      col, 4.4);
    circ(c, ex + Math.sin(a) * 6, ey - 7, 3.6, '#e8b8f8');
  }
}
function jelly(c, x, y, r, col, t) {
  glow(c, x, y, r * 2.1, 'rgba(200,230,255,0.22)');
  c.beginPath(); c.ellipse(x, y, r, r * 0.82, 0, Math.PI, 7);
  c.fillStyle = col; c.globalAlpha = 0.88; c.fill(); c.globalAlpha = 1;
  ell(c, x - r * 0.34, y - r * 0.4, r * 0.3, r * 0.2, 'rgba(255,255,255,0.5)', -0.5);
  for (let i = -2; i <= 2; i++) {
    c.strokeStyle = col; c.lineWidth = 3.4; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + i * r * 0.34, y + 2);
    c.bezierCurveTo(x + i * r * 0.34 + Math.sin(t * 2 + i) * 7, y + r * 0.8,
      x + i * r * 0.3 - Math.sin(t * 2 + i) * 7, y + r * 1.4,
      x + i * r * 0.34 + Math.sin(t * 2.4 + i) * 6, y + r * 1.95);
    c.stroke();
  }
  circ(c, x - r * 0.3, y - r * 0.18, 2.6, 'rgba(40,30,60,0.75)');
  circ(c, x + r * 0.3, y - r * 0.18, 2.6, 'rgba(40,30,60,0.75)');
}
function fish(c, x, y, s, col, dir) {
  c.save(); c.translate(x, y); c.scale(dir, 1);
  ell(c, 0, 0, s, s * 0.52, col);
  poly(c, [[-s * 0.9, 0], [-s * 1.45, -s * 0.55], [-s * 1.45, s * 0.55]], col);
  ell(c, -s * 0.1, -s * 0.5, s * 0.42, s * 0.24, col, -0.4);
  circ(c, s * 0.55, -s * 0.12, s * 0.13, '#17352a');
  circ(c, s * 0.6, -s * 0.18, s * 0.05, '#fff');
  c.restore();
}
function clownfish(c, x, y, alt) {
  ell(c, x, y, 34, 21, '#f28c2e');
  poly(c, [[x - 30, y], [x - 52, y - 17], [x - 52, y + 17]], '#f28c2e');
  ell(c, x - 4, y - 20, 15, 7, '#f28c2e', -0.35);
  // White stripes with dark edges; the middle one is missing on the right.
  const stripe = (sx, w) => {
    c.save();
    c.beginPath(); c.ellipse(x, y, 34, 21, 0, 0, 7); c.clip();
    rr(c, sx - w / 2 - 2.4, y - 24, w + 4.8, 48, 4, '#3a2a1c');
    rr(c, sx - w / 2, y - 24, w, 48, 4, '#fdf6e3');
    c.restore();
  };
  stripe(x + 17, 11);
  if (!alt) stripe(x - 3, 10);
  stripe(x - 24, 8);
  circ(c, x + 24, y - 5, 3.6, '#17352a');
  circ(c, x + 25.4, y - 6.4, 1.3, '#fff');
  ell(c, x + 4, y + 12, 10, 5.4, '#e87a1e', 0.55);
}
function seahorse(c, x, y) {
  c.strokeStyle = '#f2c94c'; c.lineCap = 'round';
  c.lineWidth = 13;
  c.beginPath(); c.moveTo(x, y - 34);
  c.bezierCurveTo(x + 20, y - 14, x + 16, y + 16, x - 2, y + 30);
  c.stroke();
  c.lineWidth = 8;
  c.beginPath(); c.moveTo(x - 2, y + 30);
  c.bezierCurveTo(x - 20, y + 42, x - 6, y + 56, x + 6, y + 48);
  c.stroke();
  ell(c, x + 4, y - 38, 13, 10, '#f2c94c', 0.35);
  rr(c, x + 12, y - 40, 17, 6.5, 3, '#f2c94c');
  for (let i = 0; i < 5; i++) {
    poly(c, [[x - 4 + i * 3.4, y - 30 + i * 13], [x - 15 + i * 3, y - 36 + i * 13],
             [x - 2 + i * 3.4, y - 20 + i * 13]], '#e0a83c');
  }
  ell(c, x - 8, y - 8, 13, 6, 'rgba(255,230,170,0.75)', -0.7);
  circ(c, x + 7, y - 41, 2.9, '#17352a');
  for (const dy of [-16, 2, 20]) {
    line(c, x - 4, y + dy, x + 14, y + dy - 3, 'rgba(190,130,40,0.6)', 2.6);
  }
}
function octopus(c, x, y, alt, t) {
  shadow(c, x, y + 42, 54);
  for (let i = -3; i <= 3; i++) {
    const sway = Math.sin(t * 1.7 + i * 1.3) * 5;
    c.strokeStyle = i % 2 ? '#e86a92' : '#f28cb0';
    c.lineWidth = 13; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x + i * 13, y + 16);
    c.bezierCurveTo(x + i * 19, y + 34, x + i * 24 + sway, y + 40,
      x + i * 27 + sway, y + 30 - Math.abs(i) * 2);
    c.stroke();
    circ(c, x + i * 24 + sway, y + 37, 3.4, 'rgba(255,255,255,0.55)');
  }
  ell(c, x, y - 8, 42, 38, '#f28cb0');
  ell(c, x - 14, y - 30, 15, 10, 'rgba(255,255,255,0.4)', -0.5);
  for (const [dx, dy, r] of [[-26, -22, 5], [24, -28, 4.4], [30, -6, 3.8]]) {
    circ(c, x + dx, y + dy, r, 'rgba(200,80,120,0.5)');
  }
  circ(c, x - 14, y - 8, 6.4, '#fff'); circ(c, x + 14, y - 8, 6.4, '#fff');
  circ(c, x - 14, y - 7, 3.4, '#17352a'); circ(c, x + 14, y - 7, 3.4, '#17352a');
  circ(c, x - 25, y + 4, 6, 'rgba(255,120,150,0.65)');
  circ(c, x + 25, y + 4, 6, 'rgba(255,120,150,0.65)');
  c.strokeStyle = '#a5456b'; c.lineWidth = 3; c.lineCap = 'round';
  c.beginPath(); c.arc(x, y + 2, 9, 0.25, Math.PI - 0.25); c.stroke();
  if (alt) { // a little sailor hat appears
    ell(c, x + 6, y - 44, 27, 8, '#fdf6e3', -0.14);
    poly(c, [[x - 14, y - 46], [x - 8, y - 64], [x + 24, y - 66], [x + 26, y - 48]], '#fdf6e3');
    line(c, x - 12, y - 52, x + 25, y - 54, '#31556e', 4.4);
  }
}

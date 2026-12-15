// Scene 3 — Blossom Tea Garden. Tea house, bamboo grove, a red bridge over
// a koi pond and drifting petals. Eight differences, from a fallen blossom
// cluster to a dragonfly that lost a wing.
import {
  rng, circ, ell, rr, poly, line, sky, glow, shadow, starShape,
  lantern, cloud, finish,
} from './paint.js';
import { PANEL_W, PANEL_H } from './levels.js';

export function paintGarden(c, alt, t) {
  sky(c, [[0, '#9fd4c2'], [0.5, '#d8ecd2'], [1, '#f6ead2']]);
  glow(c, 524, 66, 96, 'rgba(255,240,190,0.75)');
  circ(c, 524, 66, 31, '#fff3c4');
  cloud(c, 124, 58, 0.8); cloud(c, 340, 42, 0.62); cloud(c, 448, 92, 0.5);
  // Layered hills, a distant pagoda, bamboo grove on the left.
  poly(c, [[0, 312], [124, 228], [268, 292], [412, 234], [592, 302], [592, 376], [0, 376]], '#86b892');
  poly(c, [[0, 352], [186, 292], [392, 342], [592, 310], [592, 416], [0, 416]], '#5d9468');
  c.fillStyle = 'rgba(70,110,84,0.8)';
  for (let i = 0; i < 3; i++) {
    const w = 54 - i * 12, y = 282 - i * 22;
    poly(c, [[300 - w / 2, y], [300, y - 15], [300 + w / 2, y]], 'rgba(70,110,84,0.8)');
    c.fillRect(300 - w / 2 + 8, y, w - 16, 10);
  }
  for (let i = 0; i < 7; i++) {
    const x = 8 + i * 13, h = 220 + (i % 3) * 38;
    rr(c, x, 416 - h, 7, h, 3, i % 2 ? '#4a7d4f' : '#5d9468');
    for (let y = 416 - h + 32; y < 416; y += 44) line(c, x, y, x + 7, y, '#3a633f', 2.5);
    ell(c, x + 15, 420 - h, 17, 5, '#6aa873', -0.6);
    ell(c, x - 4, 432 - h, 15, 5, '#6aa873', 0.6);
  }
  // Tea house: tiled roof, paper walls, curtained window, hanging lantern.
  shadow(c, 132, 374, 92);
  rr(c, 60, 214, 146, 156, 4, '#f2e3c2');
  for (let i = 0; i < 4; i++) line(c, 60 + i * 37, 214, 60 + i * 37, 370, '#c9a86a', 4);
  line(c, 60, 266, 206, 266, '#c9a86a', 4);
  line(c, 60, 318, 206, 318, '#c9a86a', 4);
  poly(c, [[38, 220], [80, 164], [184, 164], [226, 220]], '#4a5a6e');
  poly(c, [[38, 220], [226, 220], [211, 237], [53, 237]], '#3a4a5c');
  for (let i = 0; i < 7; i++) line(c, 68 + i * 22, 172, 54 + i * 25, 218, 'rgba(255,255,255,0.18)', 3);
  // Roof ornament: golden orb becomes a red lantern.
  if (!alt) {
    glow(c, 132, 156, 32, 'rgba(255,215,130,0.65)');
    circ(c, 132, 156, 13.5, '#f2c94c');
    circ(c, 127, 151, 4.2, 'rgba(255,255,255,0.75)');
  } else lantern(c, 132, 156, 14.5, '#e85454', '#a52b2b');
  // Curtained window: indigo noren with a star -> plum with a moon.
  rr(c, 102, 240, 60, 62, 3, '#fff8e8');
  rr(c, 102, 240, 60, 35, 3, alt ? '#7a3b6e' : '#31556e');
  line(c, 122, 240, 122, 275, 'rgba(255,255,255,0.35)', 2.5);
  line(c, 142, 240, 142, 275, 'rgba(255,255,255,0.35)', 2.5);
  if (alt) { circ(c, 132, 258, 8.5, '#f6ead2'); circ(c, 136, 255, 7.5, '#7a3b6e'); }
  else starShape(c, 132, 258, 8.5, '#f6ead2');
  rr(c, 164, 310, 33, 60, 3, '#8a5a2b');
  circ(c, 191, 341, 3.6, '#f2c94c');
  lantern(c, 68, 262, 13, '#ffd97a', '#c9a227');
  // Low tea table with pot and cups on the veranda.
  rr(c, 66, 344, 74, 8, 3, '#8a5a2b');
  line(c, 74, 352, 74, 366, '#6e4520', 5); line(c, 132, 352, 132, 366, '#6e4520', 5);
  ell(c, 96, 336, 15, 10, '#31556e');
  circ(c, 96, 326, 4, '#31556e');
  poly(c, [[109, 334], [122, 328], [111, 341]], '#31556e');
  rr(c, 116, 338, 11, 7, 2, '#f6ead2'); rr(c, 78, 338, 11, 7, 2, '#f6ead2');
  // Cherry tree; one blossom cluster has fallen on the right.
  c.strokeStyle = '#5c4033'; c.lineCap = 'round';
  c.lineWidth = 18; c.beginPath(); c.moveTo(526, 420); c.bezierCurveTo(514, 342, 530, 290, 504, 230); c.stroke();
  c.lineWidth = 9; c.beginPath(); c.moveTo(513, 310); c.bezierCurveTo(474, 270, 446, 252, 414, 246); c.stroke();
  c.lineWidth = 8; c.beginPath(); c.moveTo(517, 280); c.bezierCurveTo(548, 246, 562, 220, 564, 192); c.stroke();
  const clusters = [[488, 124], [422, 174], [534, 166], [464, 220], [554, 232], [402, 234], [504, 272]];
  clusters.forEach(([x, y], ci) => {
    if (alt && ci === 0) return; // fallen cluster
    const br = rng(2024 + ci * 131);
    for (let i = 0; i < 28; i++) {
      const a = br() * 7, rad = br() * 44;
      circ(c, x + Math.cos(a) * rad, y + Math.sin(a) * rad * 0.72, 9 + br() * 11,
        ['#f6b8cc', '#f28cb0', '#fbd3e0', '#ee7fa5'][i % 4]);
    }
    circ(c, x - 8, y - 8, 7, 'rgba(255,255,255,0.35)');
  });
  if (alt) { // the fallen petals scattered on the grass below
    const fr = rng(515);
    for (let i = 0; i < 26; i++) {
      ell(c, 440 + fr() * 110, 398 + fr() * 26, 6, 3.4, 'rgba(246,184,204,0.9)', fr() * 3);
    }
  }
  const pr = rng(88);
  for (let i = 0; i < 36; i++) {
    const x = 300 + pr() * 270, y = 136 + pr() * 270 + Math.sin(t + i) * 4;
    ell(c, x, y, 5.2, 3.1, 'rgba(246,184,204,0.85)', pr() * 3);
  }
  // Grass bank with flower specks, stepping stones, red bridge.
  c.fillStyle = '#6aa873'; c.fillRect(0, 370, PANEL_W, 66);
  const gr = rng(14);
  for (let i = 0; i < 100; i++) {
    const x = gr() * PANEL_W;
    line(c, x, 406 + gr() * 26, x + 3, 396 + gr() * 26, 'rgba(58,99,63,0.6)', 2);
  }
  const fl = rng(23);
  for (let i = 0; i < 26; i++) {
    circ(c, fl() * PANEL_W, 384 + fl() * 44, 2.6,
      ['#f6d97a', '#ff8fab', '#ffffff'][i % 3]);
  }
  ell(c, 124, 412, 31, 9.5, '#9a9aa6');
  ell(c, 192, 424, 27, 8.5, '#8a8a96');
  ell(c, 252, 414, 25, 8.5, '#9a9aa6');
  c.strokeStyle = '#b5452f'; c.lineWidth = 13; c.lineCap = 'round';
  c.beginPath(); c.arc(296, 468, 122, Math.PI * 1.18, Math.PI * 1.82); c.stroke();
  c.strokeStyle = '#8f3524'; c.lineWidth = 5;
  c.beginPath(); c.arc(296, 454, 122, Math.PI * 1.2, Math.PI * 1.8); c.stroke();
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI * (1.22 + i * 0.093);
    const x = 296 + Math.cos(a) * 122, y = 468 + Math.sin(a) * 122;
    line(c, x, y, x, y - 27, '#8f3524', 5);
    circ(c, x, y - 29, 4.6, '#f2c94c');
  }
  // Stone lantern beside the bridge; its light goes out.
  shadow(c, 344, 412, 26);
  rr(c, 332, 404, 25, 12, 3, '#8a8a96');
  rr(c, 339, 372, 11, 34, 3, '#9a9aa6');
  rr(c, 326, 342, 37, 33, 4, '#8a8a96');
  rr(c, 334, 350, 21, 18, 3, alt ? '#4a4a56' : '#ffd97a');
  if (!alt) glow(c, 344, 360, 42, 'rgba(255,215,130,0.65)');
  poly(c, [[320, 344], [344, 322], [368, 344]], '#6e6e7c');
  circ(c, 344, 318, 5.2, '#8a8a96');
  // Pond: ripples, lily pads, koi, and the frog that hops away.
  const pond = c.createLinearGradient(0, 428, 0, PANEL_H);
  pond.addColorStop(0, '#5d9e9e'); pond.addColorStop(1, '#2e6e7e');
  c.fillStyle = pond; c.fillRect(0, 428, PANEL_W, PANEL_H - 428);
  const rp = rng(66);
  for (let i = 0; i < 46; i++) {
    c.strokeStyle = `rgba(220,245,240,${0.18 + rp() * 0.35})`; c.lineWidth = 2;
    c.beginPath(); c.ellipse(rp() * PANEL_W, 438 + rp() * 92, 12 + rp() * 23, 3.6, 0, 0, 7); c.stroke();
  }
  // Tree and bridge reflections shimmering on the water.
  for (let i = 0; i < 6; i++) {
    ell(c, 516 + Math.sin(i * 2.3) * 9, 444 + i * 15, 30 - i * 2, 3.4,
      `rgba(246,150,180,${0.22 - i * 0.028})`);
    ell(c, 296 + Math.cos(i * 1.8) * 14, 452 + i * 13, 42 - i * 3, 3.2,
      `rgba(200,90,70,${0.18 - i * 0.022})`);
  }
  lily(c, 96, 480, 32); lily(c, 468, 470, 36); lily(c, 340, 500, 25);
  // The lotus on the left pad changes colour.
  for (const dx of [-9, 0, 9]) {
    ell(c, 96 + dx, 468 - (dx === 0 ? 5 : 0), 6.5, 10,
      alt ? '#fdf6e3' : '#f28cb0', dx * 0.045);
  }
  circ(c, 96, 466, 4.4, '#f6d97a');
  koi(c, 188, 470, alt ? '#4a7fb5' : '#f28c4c', 0.25);
  koi(c, 278, 500, '#f6ead2', -0.4);
  koi(c, 524, 508, '#d64545', 0.15);
  if (!alt) {
    ell(c, 468, 464, 15.5, 11.5, '#5da653');
    circ(c, 460, 453, 6.2, '#5da653'); circ(c, 476, 453, 6.2, '#5da653');
    circ(c, 460, 452, 3.3, '#fff'); circ(c, 476, 452, 3.3, '#fff');
    circ(c, 460, 452, 1.9, '#223'); circ(c, 476, 452, 1.9, '#223');
    ell(c, 468, 468, 9.5, 6.2, '#d8ecd2');
    ell(c, 449, 470, 8.5, 4.6, '#4a8a42', 0.5);
    ell(c, 487, 470, 8.5, 4.6, '#4a8a42', -0.5);
  }
  // Dragonfly hovering over the garden; it loses a wing.
  const dx = 312 + Math.sin(t * 1.3) * 7, dy = 156 + Math.cos(t * 1.7) * 5;
  ell(c, dx - 16, dy - 8, 18, 6.2, 'rgba(220,245,255,0.78)', -0.5);
  if (!alt) ell(c, dx + 16, dy - 8, 18, 6.2, 'rgba(220,245,255,0.78)', 0.5);
  ell(c, dx - 13, dy + 5, 13.5, 5.2, 'rgba(220,245,255,0.55)', 0.45);
  ell(c, dx + 13, dy + 5, 13.5, 5.2, 'rgba(220,245,255,0.55)', -0.45);
  ell(c, dx, dy + 8, 4.6, 18, '#2e7f86');
  circ(c, dx, dy - 10, 6.2, '#2e7f86');
  circ(c, dx - 3.6, dy - 11, 2.7, '#223');
  circ(c, dx + 3.6, dy - 11, 2.7, '#223');
  finish(c);
}

function lily(c, x, y, r) {
  c.beginPath(); c.moveTo(x, y);
  c.arc(x, y, r, 0.5, 5.9); c.closePath();
  c.fillStyle = '#4a8a5a'; c.fill();
  for (const a of [1.2, 2.2, 3.2, 4.2, 5.2]) {
    line(c, x, y, x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9,
      'rgba(255,255,255,0.22)', 2);
  }
}
function koi(c, x, y, col, rot) {
  c.save(); c.translate(x, y); c.rotate(rot);
  ell(c, 0, 0, 27, 10.5, col);
  poly(c, [[-25, 0], [-42, -11.5], [-40, 0], [-42, 11.5]], col);
  circ(c, 8, -3, 6.2, 'rgba(255,255,255,0.55)');
  circ(c, -8, 3, 4.6, 'rgba(255,255,255,0.4)');
  circ(c, 19, 2, 2.5, '#223');
  ell(c, 2, 10.5, 9.5, 4.6, col, 0.6);
  c.restore();
}

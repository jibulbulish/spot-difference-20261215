// Shared painter's kit for every scene: seeded randomness (so both twin
// panels scatter their stars, stones and petals identically), soft shapes,
// gradients, glows, grain and vignette. Scenes import only what they use.
import { PANEL_W, PANEL_H } from './levels.js';

export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = fill; c.fill();
}
export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fillStyle = fill; c.fill();
}
export function rr(c, x, y, w, h, r, fill) {
  c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill();
}
export function poly(c, pts, fill) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath(); c.fillStyle = fill; c.fill();
}
export function line(c, x1, y1, x2, y2, stroke, w = 2) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
export function curve(c, pts, stroke, w = 3) {
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  c.bezierCurveTo(pts[1][0], pts[1][1], pts[2][0], pts[2][1], pts[3][0], pts[3][1]);
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
export function sky(c, stops, y1 = PANEL_H) {
  const g = c.createLinearGradient(0, 0, 0, y1);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g; c.fillRect(0, 0, PANEL_W, y1);
}
export function glow(c, x, y, r, col) {
  const g = c.createRadialGradient(x, y, 2, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,190,90,0)');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
}
export function shadow(c, x, y, rx, ry = rx * 0.22) {
  ell(c, x, y, rx, ry, 'rgba(20,14,36,0.28)');
}
export function starShape(c, x, y, r, fill, rot = -Math.PI / 2) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.46 : r, a = rot + i * Math.PI / 5;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fillStyle = fill; c.fill();
}
export function heart(c, x, y, s, fill) {
  c.beginPath();
  c.moveTo(x, y + s * 0.9);
  c.bezierCurveTo(x - s * 1.5, y - s * 0.1, x - s * 0.7, y - s * 1.1, x, y - s * 0.35);
  c.bezierCurveTo(x + s * 0.7, y - s * 1.1, x + s * 1.5, y - s * 0.1, x, y + s * 0.9);
  c.fillStyle = fill; c.fill();
}
export function lantern(c, x, y, r, body, rib) {
  glow(c, x, y, r * 2.7, 'rgba(255,190,90,0.34)');
  ell(c, x, y, r * 0.82, r, body);
  ell(c, x - r * 0.3, y - r * 0.35, r * 0.28, r * 0.42, 'rgba(255,255,255,0.28)', -0.4);
  c.strokeStyle = rib; c.lineWidth = 1.6;
  for (const k of [-0.55, -0.28, 0, 0.28, 0.55]) {
    c.beginPath();
    c.ellipse(x, y, Math.max(2, r * 0.82 * Math.cos(k * 1.4)), r, 0, 0, 7);
    c.stroke();
  }
  rr(c, x - r * 0.34, y - r - 4, r * 0.68, 7, 2, '#3a2a1c');
  rr(c, x - r * 0.34, y + r - 3, r * 0.68, 7, 2, '#3a2a1c');
  line(c, x, y + r + 4, x, y + r + 16, '#e8b64c', 2.5);
  circ(c, x, y + r + 19, 3.5, '#e8b64c');
}
export function person(c, x, y, s, coat, skin = '#e8b48c', hat = '#2c2340') {
  shadow(c, x, y + 3, 16 * s);
  circ(c, x, y - 34 * s, 9 * s, skin);
  circ(c, x - 3.2 * s, y - 35 * s, 1.4 * s, '#2c2340');
  circ(c, x + 3.2 * s, y - 35 * s, 1.4 * s, '#2c2340');
  ell(c, x, y - 30.5 * s, 2.6 * s, 1.4 * s, '#b8573f');
  poly(c, [[x - 13 * s, y], [x - 8 * s, y - 26 * s], [x + 8 * s, y - 26 * s], [x + 13 * s, y]], coat);
  line(c, x - 9 * s, y - 22 * s, x - 15 * s, y - 8 * s, coat, 5 * s);
  line(c, x + 9 * s, y - 22 * s, x + 15 * s, y - 8 * s, coat, 5 * s);
  ell(c, x, y - 40 * s, 13 * s, 4.5 * s, hat);
  rr(c, x - 8 * s, y - 48 * s, 16 * s, 9 * s, 3 * s, hat);
}
export function cloud(c, x, y, s, col = 'rgba(255,242,226,0.92)') {
  ell(c, x, y, 44 * s, 15 * s, col);
  ell(c, x - 27 * s, y + 5 * s, 28 * s, 11 * s, col);
  ell(c, x + 29 * s, y + 5 * s, 30 * s, 12 * s, col);
  ell(c, x + 2 * s, y - 11 * s, 26 * s, 14 * s, col);
  ell(c, x, y + 9 * s, 40 * s, 8 * s, 'rgba(190,170,200,0.18)');
}
export function label(c, text, x, y, size, fill, align = 'center', weight = 800) {
  c.font = `${weight} ${size}px "Trebuchet MS", "Segoe UI", system-ui, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle';
  c.fillStyle = fill; c.fillText(text, x, y);
}
// Fine paper grain + soft vignette, identical on both panels: the finish
// that makes flat shapes read as one painted illustration.
let grainPattern = null;
export function finish(c, seed = 4242) {
  if (!grainPattern) {
    const tile = document.createElement('canvas');
    tile.width = tile.height = 140;
    const g = tile.getContext('2d');
    const rand = rng(seed);
    for (let i = 0; i < 2600; i++) {
      g.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(10,6,24,0.05)';
      g.fillRect(rand() * 140, rand() * 140, 1.4, 1.4);
    }
    grainPattern = c.createPattern(tile, 'repeat');
  }
  c.save();
  c.globalAlpha = 0.55; c.fillStyle = grainPattern;
  c.fillRect(0, 0, PANEL_W, PANEL_H);
  const v = c.createRadialGradient(
    PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.42,
    PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.95);
  v.addColorStop(0, 'rgba(16,10,34,0)');
  v.addColorStop(1, 'rgba(16,10,34,0.30)');
  c.globalAlpha = 1; c.fillStyle = v;
  c.fillRect(0, 0, PANEL_W, PANEL_H);
  c.restore();
}
export function sparkles(c, seed, n, yMax, col = '255,244,214') {
  const rand = rng(seed);
  for (let i = 0; i < n; i++) {
    const x = rand() * PANEL_W, y = rand() * yMax;
    circ(c, x, y, rand() * 1.7 + 0.4, `rgba(${col},${0.3 + rand() * 0.65})`);
  }
}

// All drawing outside the scene paintings: HUD, panels, found markers,
// hint pulse, magnifier cursor, title and win cards.
import { PANEL_W, PANEL_H, PANEL_X, PANEL_Y, LEVELS } from './levels.js';
import { paintScene } from './scenes.js';

export const W = 1280;
export const H = 720;
export const BUTTONS = {
  hint:    { x: 812, y: 652, w: 138, h: 48, label: 'Hint  (H)' },
  restart: { x: 962, y: 652, w: 138, h: 48, label: 'Restart (R)' },
  sound:   { x: 1112, y: 652, w: 124, h: 48, label: 'Sound (M)' },
  start:   { x: 490, y: 512, w: 300, h: 64, label: 'Start hunting' },
  next:    { x: 490, y: 500, w: 300, h: 64, label: 'Next scene' },
};
const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';

function rr(c, x, y, w, h, r, fill) {
  c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = fill; c.fill();
}
function text(c, s, x, y, size, fill, align = 'left', weight = 700) {
  c.font = `${weight} ${size}px ${FONT}`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = fill;
  c.fillText(s, x, y);
}
export function fmtTime(sec) {
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function drawGame(c, st, t) {
  // Backdrop: deep indigo with a soft vignette and drifting motes.
  const g = c.createRadialGradient(640, 330, 120, 640, 380, 860);
  g.addColorStop(0, '#2c2154'); g.addColorStop(1, '#120d28');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) {
    const x = (i * 173.3) % W, y = (i * 97.7 + Math.sin(t * 0.4 + i) * 8) % H;
    c.beginPath(); c.arc(x, y, 1.6, 0, 7);
    c.fillStyle = 'rgba(255,220,160,0.35)'; c.fill();
  }
  drawHud(c, st);
  drawPanel(c, st, 0, t);
  drawPanel(c, st, 1, t);
  // "VS" medallion between the twins.
  c.beginPath(); c.arc(640, PANEL_Y + PANEL_H / 2, 27, 0, 7);
  c.fillStyle = '#f2c94c'; c.fill();
  c.lineWidth = 4; c.strokeStyle = '#fff3d6'; c.stroke();
  text(c, '≠', 640, PANEL_Y + PANEL_H / 2 + 1, 30, '#4a2c10', 'center', 900);
  drawFooter(c, st);
  if (st.toast && t < st.toast.until) drawToast(c, st.toast.text);
  drawParticles(c, st);
  if (st.mode === 'title') drawTitle(c, st, t);
  if (st.mode === 'levelwin' || st.mode === 'finalwin') drawWin(c, st, t);
}

function drawHud(c, st) {
  const level = LEVELS[st.level];
  const left = level.diffs.length - st.found.size;
  // Lantern logo mark.
  c.beginPath(); c.ellipse(58, 44, 17, 21, 0, 0, 7); c.fillStyle = '#e85454'; c.fill();
  c.strokeStyle = '#a52b2b'; c.lineWidth = 2;
  c.beginPath(); c.ellipse(58, 44, 8, 21, 0, 0, 7); c.stroke();
  rr(c, 50, 19, 16, 6, 2, '#3a2a1c'); rr(c, 50, 63, 16, 6, 2, '#3a2a1c');
  text(c, 'Twin Lanterns', 88, 36, 31, '#fff3d6', 'left', 900);
  text(c, 'SPOT THE DIFFERENCE', 90, 64, 14, '#c9b8e8', 'left', 800);
  const short = ['Level 1 · Night Market', 'Level 2 · Harbor Dawn', 'Level 3 · Tea Garden'][st.level];
  text(c, short, 332, 44, 19, '#e8ddff', 'left', 800);
  // The big remaining counter, readable at a glance.
  rr(c, 566, 14, 196, 64, 32, left ? '#e85454' : '#2e9e6b');
  c.lineWidth = 3; c.strokeStyle = 'rgba(255,243,214,0.85)';
  c.beginPath(); c.roundRect(566, 14, 196, 64, 32); c.stroke();
  text(c, left ? `${left} LEFT` : 'ALL FOUND!', 664, 47, left ? 36 : 27, '#ffffff', 'center', 900);
  // Progress dots under the counter.
  level.diffs.forEach((d, i) => {
    c.beginPath(); c.arc(604 + i * 20, 92, 6.5, 0, 7);
    c.fillStyle = st.found.has(d.id) ? '#3ddc84' : 'rgba(255,255,255,0.28)'; c.fill();
  });
  // Timer with par pressure, score, mistakes.
  const over = st.elapsed > level.par;
  text(c, `⏱ ${fmtTime(st.elapsed)}`, 788, 36, 25, over ? '#ff9d76' : '#fff3d6', 'left', 900);
  text(c, `par ${fmtTime(level.par)}`, 790, 64, 14, '#c9b8e8', 'left', 700);
  text(c, `Score ${st.score}`, 1128, 36, 24, '#ffd97a', 'right', 900);
  text(c, st.mistakes ? `✕ ${st.mistakes} miss${st.mistakes > 1 ? 'es' : ''}` : 'no misses yet',
    1128, 64, 15, st.mistakes ? '#ff9d9d' : '#9fe8bb', 'right', 700);
  if (st.combo >= 2) text(c, `combo ×${st.combo}`, 1236, 44, 19, '#3ddc84', 'right', 900);
}

function drawPanel(c, st, side, t) {
  const x = PANEL_X[side], y = PANEL_Y;
  const shake = st.shakeUntil > t && st.shakeSide === side
    ? Math.sin(t * 70) * 5 * (st.shakeUntil - t) * 3 : 0;
  c.save();
  c.translate(shake, 0);
  c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 24; c.shadowOffsetY = 8;
  rr(c, x - 5, y - 5, PANEL_W + 10, PANEL_H + 10, 20, '#f6ead2');
  c.shadowColor = 'transparent';
  c.beginPath(); c.roundRect(x, y, PANEL_W, PANEL_H, 15); c.clip();
  c.save(); c.translate(x, y);
  paintScene(c, LEVELS[st.level].id, side === 1, st.frozen ? 2.2 : t);
  c.restore();
  // Found markers on both twins.
  for (const d of LEVELS[st.level].diffs) {
    if (!st.found.has(d.id)) continue;
    const age = st.frozen ? 1 : Math.min(1, (t - (st.foundAt[d.id] || 0)) * 2.4);
    const pop = 1 + Math.sin(age * Math.PI) * 0.45;
    marker(c, x + d.x, y + d.y, d.r * pop);
  }
  // Hint pulse on one unfound difference.
  if (st.hintId && t < st.hintUntil) {
    const d = LEVELS[st.level].diffs.find((v) => v.id === st.hintId);
    if (d && !st.found.has(d.id)) {
      const pulse = 1 + Math.sin(t * 6) * 0.16;
      c.beginPath(); c.arc(x + d.x, y + d.y, (d.r + 14) * pulse, 0, 7);
      c.strokeStyle = 'rgba(255,217,122,0.95)'; c.lineWidth = 5;
      c.setLineDash([10, 8]); c.stroke(); c.setLineDash([]);
    }
  }
  // Wrong-click X.
  if (st.wrongMark && st.wrongMark.side === side && t < st.wrongMark.until) {
    const { x: wx, y: wy } = st.wrongMark;
    c.strokeStyle = '#ff4757'; c.lineWidth = 7; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x + wx - 15, y + wy - 15); c.lineTo(x + wx + 15, y + wy + 15);
    c.moveTo(x + wx + 15, y + wy - 15); c.lineTo(x + wx - 15, y + wy + 15);
    c.stroke();
  }
  // Magnifier cursor (keyboard) and hover ring (mouse).
  const cur = st.cursor;
  if (st.mode === 'playing' && cur.side === side && cur.visible) {
    c.beginPath(); c.arc(x + cur.x, y + cur.y, 30, 0, 7);
    c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 3.5; c.stroke();
    c.beginPath(); c.arc(x + cur.x, y + cur.y, 30, 0, 7);
    c.strokeStyle = 'rgba(20,16,42,0.5)'; c.lineWidth = 1.5; c.stroke();
    c.strokeStyle = 'rgba(255,255,255,0.9)'; c.lineWidth = 2.5;
    c.beginPath();
    c.moveTo(x + cur.x - 42, y + cur.y); c.lineTo(x + cur.x - 34, y + cur.y);
    c.moveTo(x + cur.x + 34, y + cur.y); c.lineTo(x + cur.x + 42, y + cur.y);
    c.moveTo(x + cur.x, y + cur.y - 42); c.lineTo(x + cur.x, y + cur.y - 34);
    c.moveTo(x + cur.x, y + cur.y + 34); c.lineTo(x + cur.x, y + cur.y + 42);
    c.stroke();
    c.beginPath(); c.arc(x + cur.x, y + cur.y, 3, 0, 7); c.fillStyle = '#fff'; c.fill();
  }
  c.restore();
  text(c, side === 0 ? 'ORIGINAL' : 'TWIN', x + 16, y + PANEL_H - 18, 14,
    'rgba(255,255,255,0.85)', 'left', 900);
}

function marker(c, x, y, r) {
  c.beginPath(); c.arc(x, y, r, 0, 7);
  c.strokeStyle = 'rgba(255,255,255,0.95)'; c.lineWidth = 7; c.stroke();
  c.beginPath(); c.arc(x, y, r, 0, 7);
  c.strokeStyle = '#17b978'; c.lineWidth = 4; c.stroke();
  const bx = x + r * 0.72, by = y - r * 0.72;
  c.beginPath(); c.arc(bx, by, 13, 0, 7); c.fillStyle = '#17b978'; c.fill();
  c.lineWidth = 3; c.strokeStyle = '#fff'; c.stroke();
  c.strokeStyle = '#fff'; c.lineWidth = 3.4; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); c.moveTo(bx - 6, by); c.lineTo(bx - 1.5, by + 5); c.lineTo(bx + 7, by - 5); c.stroke();
}

function drawFooter(c, st) {
  text(c, 'Click a difference in either picture · Arrows + Enter · Tab switches picture',
    44, 676, 17, '#c9b8e8', 'left', 700);
  for (const key of ['hint', 'restart', 'sound']) {
    const b = BUTTONS[key];
    const label = key === 'sound' ? (st.muted ? 'Muted (M)' : 'Sound (M)') : b.label;
    rr(c, b.x, b.y, b.w, b.h, 24, key === 'hint' ? '#f2c94c' : 'rgba(255,255,255,0.12)');
    c.lineWidth = 2; c.strokeStyle = 'rgba(255,243,214,0.5)';
    c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 24); c.stroke();
    text(c, label, b.x + b.w / 2, b.y + b.h / 2 + 1, 17,
      key === 'hint' ? '#4a2c10' : '#fff3d6', 'center', 900);
  }
}

function drawToast(c, s) {
  c.font = `800 21px ${FONT}`;
  const w = c.measureText(s).width + 52;
  rr(c, 640 - w / 2, 584, w, 46, 23, 'rgba(23,185,120,0.94)');
  text(c, s, 640, 608, 21, '#ffffff', 'center', 800);
}

function drawParticles(c, st) {
  for (const p of st.particles) {
    c.globalAlpha = Math.max(0, p.life);
    c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7);
    c.fillStyle = p.col; c.fill();
  }
  c.globalAlpha = 1;
}

function card(c, w, h) {
  c.fillStyle = 'rgba(14,10,34,0.62)'; c.fillRect(0, 0, W, H);
  const x = 640 - w / 2, y = 360 - h / 2;
  c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 34; c.shadowOffsetY = 12;
  rr(c, x, y, w, h, 28, '#fff8e8');
  c.shadowColor = 'transparent';
  c.lineWidth = 4; c.strokeStyle = '#f2c94c';
  c.beginPath(); c.roundRect(x, y, w, h, 28); c.stroke();
  return { x, y };
}
function bigButton(c, b, label) {
  rr(c, b.x, b.y, b.w, b.h, 32, '#e85454');
  c.lineWidth = 3; c.strokeStyle = '#fff3d6';
  c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 32); c.stroke();
  text(c, label, b.x + b.w / 2, b.y + b.h / 2 + 1, 25, '#ffffff', 'center', 900);
}

function drawTitle(c, st, t) {
  card(c, 760, 520);
  // Two little lanterns flanking the title.
  for (const x of [372, 908]) {
    c.beginPath(); c.ellipse(x, 168, 26, 32, 0, 0, 7);
    c.fillStyle = x < 640 ? '#e85454' : '#2ec4b6'; c.fill();
    c.strokeStyle = 'rgba(0,0,0,0.25)'; c.lineWidth = 2;
    c.beginPath(); c.ellipse(x, 168, 12, 32, 0, 0, 7); c.stroke();
    rr(c, x - 12, 132, 24, 8, 2, '#3a2a1c'); rr(c, x - 12, 196, 24, 8, 2, '#3a2a1c');
  }
  text(c, 'Twin Lanterns', 640, 168, 62, '#33254d', 'center', 900);
  text(c, 'S P O T   T H E   D I F F E R E N C E', 640, 216, 19, '#c94f5e', 'center', 900);
  text(c, 'Two pictures look the same. They are not.', 640, 262, 23, '#5a4a7a', 'center', 700);
  text(c, 'Find all 7 differences hiding in each scene —', 640, 296, 21, '#5a4a7a', 'center', 700);
  text(c, 'a vanished bulb, a cat’s tail, a koi that changed colour…', 640, 326, 21, '#5a4a7a', 'center', 700);
  const rows = [
    ['1', 'Lantern Night Market', 'warm-up'],
    ['2', 'Harbor at Dawn', 'trickier'],
    ['3', 'Blossom Tea Garden', 'sharpest eyes'],
  ];
  rows.forEach(([n, name, tag], i) => {
    const y = 376 + i * 42;
    c.beginPath(); c.arc(452, y, 15, 0, 7); c.fillStyle = '#f2c94c'; c.fill();
    text(c, n, 452, y + 1, 17, '#4a2c10', 'center', 900);
    text(c, name, 482, y, 21, '#33254d', 'left', 800);
    text(c, tag, 828, y, 17, '#9a86c4', 'right', 700);
  });
  bigButton(c, BUTTONS.start, '▶  Start hunting');
  text(c, 'Mouse or arrows + Enter · H = hint (+10s) · wrong clicks break your combo',
    640, 606, 16, '#8a76b0', 'center', 700);
}

function drawWin(c, st, t) {
  const final = st.mode === 'finalwin';
  card(c, 720, 500);
  // Trophy / star burst.
  const cx = 640, cy = 196;
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6 + (st.frozen ? 0.4 : t * 0.5);
    c.strokeStyle = 'rgba(242,201,76,0.8)'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(cx + Math.cos(a) * 58, cy + Math.sin(a) * 58);
    c.lineTo(cx + Math.cos(a) * 76, cy + Math.sin(a) * 76);
    c.stroke();
  }
  c.beginPath(); c.arc(cx, cy, 50, 0, 7); c.fillStyle = '#f2c94c'; c.fill();
  c.lineWidth = 4; c.strokeStyle = '#fff3d6'; c.stroke();
  text(c, final ? '🏆' : '★', cx, cy + 3, 46, '#fff8e8', 'center', 900);
  text(c, final ? 'Sharpest eyes in the harbor!' : 'Scene complete!',
    640, 292, 40, '#33254d', 'center', 900);
  text(c, final
    ? 'All 21 differences found across the three scenes.'
    : `Every difference in ${LEVELS[st.level].name.split('· ')[1]} found.`,
    640, 334, 21, '#5a4a7a', 'center', 700);
  const stats = [
    ['Time', fmtTime(final ? st.totalTime : st.elapsed)],
    ['Misses', String(final ? st.totalMistakes : st.mistakes)],
    ['Score', String(st.score)],
  ];
  stats.forEach(([k, v], i) => {
    const x = 472 + i * 168;
    rr(c, x - 72, 368, 144, 86, 16, '#f2e3c2');
    text(c, v, x, 398, 32, '#33254d', 'center', 900);
    text(c, k.toUpperCase(), x, 432, 14, '#9a7a4a', 'center', 900);
  });
  bigButton(c, BUTTONS.next, final ? '↻  Play again' : 'Next scene  →');
  text(c, 'Press Enter to continue', 640, 596, 16, '#8a76b0', 'center', 700);
}

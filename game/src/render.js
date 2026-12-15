// All drawing: HUD with the big LEFT counter and a shrinking time bar,
// the twin panels with found-rings and a zoom lens, the title screen with
// six live scene cards, and the win cards. Scenes paint themselves.
import { LEVELS, PANEL_W, PANEL_H, PANEL_X, PANEL_Y, TOTAL_DIFFS } from './levels.js';
import { sceneCanvas } from './scenes.js';
import { circ, rr, line, glow, lantern, starShape, heart } from './paint.js';

export const W = 1280;
export const H = 720;
export const BUTTONS = {
  hint:    { x: 812, y: 656, w: 138, h: 48 },
  restart: { x: 962, y: 656, w: 150, h: 48 },
  sound:   { x: 1124, y: 656, w: 120, h: 48 },
  start:   { x: 440, y: 618, w: 400, h: 58 },
  next:    { x: 490, y: 486, w: 300, h: 60 },
};
// Title-screen scene cards, 3 across x 2 down.
export const TITLE_CARDS = LEVELS.map((_, i) => ({
  x: 36 + (i % 3) * 410, y: 158 + Math.floor(i / 3) * 222, w: 392, h: 208,
}));

const FONT = '"Trebuchet MS", "Segoe UI", system-ui, sans-serif';
function text(c, s, x, y, size, fill, align = 'left', weight = 700) {
  c.font = `${weight} ${size}px ${FONT}`;
  c.textAlign = align; c.textBaseline = 'middle';
  c.fillStyle = fill; c.fillText(s, x, y);
}
export function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function drawGame(c, st, t) {
  const bg = c.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#1d1740'); bg.addColorStop(0.6, '#171233'); bg.addColorStop(1, '#120e2a');
  c.fillStyle = bg; c.fillRect(0, 0, W, H);
  // Faint stars and lantern bokeh behind everything.
  let seed = 1234567;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < 90; i++) {
    circ(c, rand() * W, rand() * H, rand() * 1.5 + 0.4,
      `rgba(255,244,214,${0.12 + rand() * 0.4})`);
  }
  for (const [x, y, r] of [[70, 660, 44], [1210, 60, 52], [640, 700, 38]]) {
    circ(c, x, y, r, 'rgba(255,190,110,0.05)');
  }
  if (st.mode === 'title') { drawTitle(c, st, t); return; }
  const level = LEVELS[st.level];
  const scenes = [sceneCanvas(level.id, false, t), sceneCanvas(level.id, true, t)];
  drawHud(c, st, level, t);
  drawTimeBar(c, st, level, t);
  drawPanel(c, st, level, 0, scenes[0], t);
  drawPanel(c, st, level, 1, scenes[1], t);
  // The ≠ medallion between the twins.
  glow(c, 640, PANEL_Y + PANEL_H / 2, 52, 'rgba(255,205,110,0.35)');
  circ(c, 640, PANEL_Y + PANEL_H / 2, 27, '#f2c94c');
  c.strokeStyle = '#fff3d0'; c.lineWidth = 3.4;
  c.beginPath(); c.arc(640, PANEL_Y + PANEL_H / 2, 27, 0, 7); c.stroke();
  text(c, '≠', 640, PANEL_Y + PANEL_H / 2 + 1, 30, '#5c4033', 'center', 900);
  drawLens(c, st, scenes);
  drawParticles(c, st);
  drawPopups(c, st);
  if (st.toast && t < st.toast.until) drawToast(c, st.toast.text);
  drawFooter(c, st, level);
  if (st.mode === 'levelwin' || st.mode === 'finalwin') drawWin(c, st, level, t);
}

function drawHud(c, st, level, t) {
  lantern(c, 58, 42, 21, '#e85454', '#a52b2b');
  text(c, 'Twin Lanterns', 92, 32, 31, '#fdf6e3', 'left', 900);
  text(c, 'SPOT THE DIFFERENCE', 94, 58, 13.5, '#b8aede', 'left', 800);
  text(c, level.title, 326, 34, 18.5, '#e8e2ff', 'left', 800);
  text(c, `Scene ${st.level + 1}/${LEVELS.length} · ${level.tier}`,
    326, 59, 14, '#9d92cc', 'left', 700);
  // The big counter: how many differences remain.
  const left = level.diffs.length - st.found.size;
  const pulse = 1 + Math.max(0, 1 - (t - st.lastFindAt) * 2.4) * 0.07;
  c.save(); c.translate(640, 44); c.scale(pulse, pulse);
  rr(c, -104, -33, 208, 66, 33, left === 0 ? '#2e9e62' : '#e84855');
  c.strokeStyle = '#fdf6e3'; c.lineWidth = 3.6;
  c.beginPath(); c.roundRect(-104, -33, 208, 66, 33); c.stroke();
  text(c, left === 0 ? 'ALL FOUND!' : `${left} LEFT`, 0, 2,
    left === 0 ? 29 : 37, '#ffffff', 'center', 900);
  c.restore();
  // Timer counts down to par, then overtime in red: pressure you can feel.
  const remain = level.par - st.elapsed;
  const urgent = remain < 20;
  text(c, '⏱', 796, 34, 25, '#fdf6e3', 'left');
  text(c, remain >= 0 ? fmtTime(remain) : `+${fmtTime(-remain)}`,
    828, 34, 31, urgent ? (Math.floor(t * 2.4) % 2 ? '#ff6b6b' : '#ffb3b3') : '#fdf6e3',
    'left', 900);
  text(c, remain >= 0 ? 'time bonus left' : 'OVERTIME', 830, 60, 13,
    urgent ? '#ff9d9d' : '#9d92cc', 'left', 800);
  text(c, `Score ${st.score}`, 1244, 32, 27, '#ffd97a', 'right', 900);
  if (st.combo >= 2) {
    text(c, `combo ×${st.combo}`, 1244, 59, 17, '#3ddc84', 'right', 900);
  } else if (st.mistakes) {
    text(c, `✕ ${st.mistakes} miss${st.mistakes > 1 ? 'es' : ''}`,
      1244, 59, 15.5, '#ff9d9d', 'right', 800);
  }
}

function drawTimeBar(c, st, level, t) {
  const x = PANEL_X[0], w = PANEL_X[1] + PANEL_W - PANEL_X[0];
  const frac = Math.max(0, 1 - st.elapsed / level.par);
  rr(c, x, 86, w, 8, 4, 'rgba(255,255,255,0.14)');
  if (frac > 0) {
    const col = frac > 0.45 ? '#3ddc84' : frac > 0.2 ? '#f2c94c' : '#e84855';
    rr(c, x, 86, Math.max(10, w * frac), 8, 4, col);
    glow(c, x + w * frac, 90, 16, 'rgba(255,230,170,0.5)');
  } else if (Math.floor(t * 2.4) % 2 === 0) {
    rr(c, x, 86, w, 8, 4, 'rgba(232,72,85,0.55)');
  }
}

function drawPanel(c, st, level, side, scene, t) {
  let x = PANEL_X[side];
  if (t < st.shakeUntil && st.shakeSide === side) {
    x += Math.sin(t * 90) * 5 * (st.shakeUntil - t) * 3;
  }
  c.save();
  c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 22; c.shadowOffsetY = 8;
  rr(c, x, PANEL_Y, PANEL_W, PANEL_H, 18, '#000');
  c.restore();
  c.save();
  c.beginPath(); c.roundRect(x, PANEL_Y, PANEL_W, PANEL_H, 18); c.clip();
  c.drawImage(scene, x, PANEL_Y);
  // Found rings on both twins, popping in with a spring.
  for (const d of level.diffs) {
    if (!st.found.has(d.id)) continue;
    const age = Math.min(1, (t - (st.foundAt[d.id] ?? 0)) * 3.2);
    const pop = 1 + Math.sin(age * Math.PI) * 0.16;
    marker(c, x + d.x, PANEL_Y + d.y, d.r * pop);
  }
  // Hint ring: a dashed gold circle that breathes.
  if (st.hintId && t < st.hintUntil) {
    const d = level.diffs.find((q) => q.id === st.hintId);
    if (d) {
      c.strokeStyle = '#ffd97a'; c.lineWidth = 4.4;
      c.setLineDash([11, 8]); c.lineDashOffset = -t * 26;
      c.beginPath();
      c.arc(x + d.x, PANEL_Y + d.y, d.r + 12 + Math.sin(t * 5) * 3.4, 0, 7);
      c.stroke(); c.setLineDash([]);
    }
  }
  // Wrong-click X.
  if (st.wrongMark && st.wrongMark.side === side && t < st.wrongMark.until) {
    const wx = x + st.wrongMark.x, wy = PANEL_Y + st.wrongMark.y;
    glow(c, wx, wy, 34, 'rgba(255,90,90,0.5)');
    line(c, wx - 14, wy - 14, wx + 14, wy + 14, '#ff5252', 6.4);
    line(c, wx + 14, wy - 14, wx - 14, wy + 14, '#ff5252', 6.4);
  }
  // Keyboard magnifier reticle.
  if (st.cursor.visible && st.cursor.side === side && st.mode === 'playing') {
    const cx = x + st.cursor.x, cy = PANEL_Y + st.cursor.y;
    c.strokeStyle = 'rgba(255,255,255,0.92)'; c.lineWidth = 2.8;
    c.beginPath(); c.arc(cx, cy, 24, 0, 7); c.stroke();
    for (const [dx, dy] of [[0, -34], [0, 34], [-34, 0], [34, 0]]) {
      line(c, cx + dx * 0.72, cy + dy * 0.72, cx + dx, cy + dy, 'rgba(255,255,255,0.92)', 2.8);
    }
    circ(c, cx, cy, 2.8, '#fff');
  }
  c.restore();
  c.strokeStyle = 'rgba(253,246,227,0.9)'; c.lineWidth = 3.4;
  c.beginPath(); c.roundRect(x, PANEL_Y, PANEL_W, PANEL_H, 18); c.stroke();
  text(c, side === 0 ? 'ORIGINAL' : 'TWIN', x + 18, PANEL_Y + PANEL_H - 19,
    14.5, 'rgba(255,255,255,0.92)', 'left', 900);
}

// The zoom lens follows the mouse (or keyboard cursor): a brass-rimmed
// magnifier showing the panel at 1.9x, so small differences stay fair.
function drawLens(c, st, scenes) {
  if (st.mode !== 'playing' || !st.lens.inside) return;
  const side = st.lens.side;
  const cx = PANEL_X[side] + st.lens.x, cy = PANEL_Y + st.lens.y;
  const R = 66, zoom = 1.9;
  c.save();
  c.shadowColor = 'rgba(0,0,0,0.6)'; c.shadowBlur = 18; c.shadowOffsetY = 6;
  circ(c, cx, cy, R, '#1d1740');
  c.restore();
  c.save();
  c.beginPath(); c.arc(cx, cy, R, 0, 7); c.clip();
  const src = R / zoom;
  c.drawImage(scenes[side],
    st.lens.x - src, st.lens.y - src, src * 2, src * 2,
    cx - R, cy - R, R * 2, R * 2);
  c.restore();
  c.strokeStyle = '#e8b64c'; c.lineWidth = 6;
  c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke();
  c.strokeStyle = 'rgba(255,243,208,0.9)'; c.lineWidth = 2;
  c.beginPath(); c.arc(cx, cy, R - 4, 0, 7); c.stroke();
  line(c, cx + R * 0.72, cy + R * 0.72, cx + R * 1.24, cy + R * 1.24, '#8a5a2b', 13);
  circ(c, cx, cy, 2.6, 'rgba(255,255,255,0.9)');
}

function marker(c, x, y, r) {
  glow(c, x, y, r * 1.5, 'rgba(61,220,132,0.30)');
  c.strokeStyle = '#ffffff'; c.lineWidth = 7.4;
  c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  c.strokeStyle = '#22c46b'; c.lineWidth = 4.8;
  c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke();
  const bx = x + r * 0.74, by = y - r * 0.74;
  circ(c, bx, by, 13.5, '#22c46b');
  c.strokeStyle = '#fff'; c.lineWidth = 2.8;
  c.beginPath(); c.arc(bx, by, 13.5, 0, 7); c.stroke();
  line(c, bx - 6, by, bx - 1.6, by + 5, '#fff', 3.6);
  line(c, bx - 1.6, by + 5, bx + 6.6, by - 5.4, '#fff', 3.6);
}

function drawFooter(c, st, level) {
  text(c, 'Click a difference in either picture · lens follows your mouse · Arrows + Enter · Tab switches',
    36, 680, 16.5, '#b8aede', 'left', 700);
  // Progress dots for this scene, centred under the panels.
  const n = level.diffs.length, gap = 21, x0 = 640 - (n - 1) * gap / 2;
  for (let i = 0; i < n; i++) {
    circ(c, x0 + i * gap, 649, 6.4, i < st.found.size ? '#3ddc84' : 'rgba(255,255,255,0.24)');
  }
  button(c, BUTTONS.hint, '💡 Hint (H)', '#f2c94c', '#5c4033');
  button(c, BUTTONS.restart, 'Restart (R)', 'rgba(255,255,255,0.10)', '#fdf6e3');
  button(c, BUTTONS.sound, st.muted ? 'Sound off' : 'Sound (M)',
    'rgba(255,255,255,0.10)', '#fdf6e3');
}
function button(c, b, labelText, fill, ink) {
  rr(c, b.x, b.y, b.w, b.h, 24, fill);
  c.strokeStyle = 'rgba(253,246,227,0.55)'; c.lineWidth = 2.2;
  c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 24); c.stroke();
  text(c, labelText, b.x + b.w / 2, b.y + b.h / 2 + 1, 18.5, ink, 'center', 900);
}

function drawToast(c, s) {
  c.font = `800 20px ${FONT}`;
  const w = c.measureText(s).width + 52;
  rr(c, 640 - w / 2, 588, w, 44, 22, 'rgba(34,164,96,0.96)');
  c.strokeStyle = 'rgba(255,255,255,0.75)'; c.lineWidth = 2.4;
  c.beginPath(); c.roundRect(640 - w / 2, 588, w, 44, 22); c.stroke();
  text(c, s, 640, 611, 20, '#ffffff', 'center', 800);
}
function drawParticles(c, st) {
  for (const p of st.particles) {
    c.globalAlpha = Math.max(0, Math.min(1, p.life));
    circ(c, p.x, p.y, p.r, p.col);
  }
  c.globalAlpha = 1;
}
function drawPopups(c, st) {
  for (const p of st.popups) {
    c.globalAlpha = Math.max(0, Math.min(1, p.life));
    c.font = `900 24px ${FONT}`;
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.strokeStyle = 'rgba(40,26,10,0.85)'; c.lineWidth = 5;
    c.strokeText(p.text, p.x, p.y);
    text(c, p.text, p.x, p.y, 24, '#ffd97a', 'center', 900);
  }
  c.globalAlpha = 1;
}

function drawTitle(c, st, t) {
  lantern(c, 84, 74, 30, '#e85454', '#a52b2b');
  lantern(c, 1196, 74, 30, '#2ec4b6', '#177e74');
  text(c, 'Twin Lanterns', 640, 52, 56, '#fdf6e3', 'center', 900);
  text(c, `SPOT THE DIFFERENCE · 6 scenes · ${TOTAL_DIFFS} differences · one zoom lens`,
    640, 96, 19, '#ffd97a', 'center', 800);
  text(c, 'Two pictures look the same. They are not. Click every difference in either twin — faster finds, bigger combos.',
    640, 126, 17.5, '#b8aede', 'center', 700);
  LEVELS.forEach((level, i) => {
    const card = TITLE_CARDS[i];
    c.save();
    c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = 16; c.shadowOffsetY = 6;
    rr(c, card.x, card.y, card.w, card.h, 16, '#241d4d');
    c.restore();
    const thumb = sceneCanvas(level.id, false, t);
    c.save();
    c.beginPath(); c.roundRect(card.x + 8, card.y + 8, card.w - 16, 128, 11); c.clip();
    c.drawImage(thumb, 0, 40, PANEL_W, PANEL_W * 128 / (card.w - 16),
      card.x + 8, card.y + 8, card.w - 16, 128);
    c.restore();
    text(c, `${i + 1}. ${level.title}`, card.x + 16, card.y + 158, 20.5, '#fdf6e3', 'left', 900);
    text(c, `${level.tier} · ${level.diffs.length} differences · par ${fmtTime(level.par)}`,
      card.x + 16, card.y + 184, 15.5, '#9d92cc', 'left', 700);
    const stars = st.stars[i] || 0;
    for (let s = 0; s < 3; s++) {
      starShape(c, card.x + card.w - 84 + s * 30, card.y + 170, 12,
        s < stars ? '#f2c94c' : 'rgba(255,255,255,0.18)');
    }
    c.strokeStyle = 'rgba(253,246,227,0.35)'; c.lineWidth = 2;
    c.beginPath(); c.roundRect(card.x, card.y, card.w, card.h, 16); c.stroke();
  });
  const b = BUTTONS.start;
  glow(c, 640, b.y + b.h / 2, 190, 'rgba(242,201,76,0.30)');
  rr(c, b.x, b.y, b.w, b.h, 29, '#f2c94c');
  c.strokeStyle = '#fff3d0'; c.lineWidth = 3;
  c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 29); c.stroke();
  text(c, '▶  Play all 6 scenes', 640, b.y + b.h / 2 + 1, 26, '#5c4033', 'center', 900);
  text(c, 'or click any scene card · keys 1–6 jump straight in · H hint · M sound',
    640, 698, 15.5, '#9d92cc', 'center', 700);
}

function drawWin(c, st, level, t) {
  c.fillStyle = 'rgba(14,10,34,0.62)'; c.fillRect(0, 0, W, H);
  const final = st.mode === 'finalwin';
  const w = 560, h = 400, x = 640 - w / 2, y = 150;
  c.save();
  c.shadowColor = 'rgba(0,0,0,0.65)'; c.shadowBlur = 34; c.shadowOffsetY = 12;
  rr(c, x, y, w, h, 26, '#fdf6e3');
  c.restore();
  lantern(c, x + 56, y + 62, 24, '#e85454', '#a52b2b');
  lantern(c, x + w - 56, y + 62, 24, '#2ec4b6', '#177e74');
  text(c, final ? '🏮 Every lantern lit!' : 'Scene complete!',
    640, y + 58, 37, '#3a2a4c', 'center', 900);
  text(c, final
    ? `All ${TOTAL_DIFFS} differences found across 6 scenes`
    : `${level.title} — all ${level.diffs.length} differences found`,
    640, y + 98, 18.5, '#7a6a94', 'center', 700);
  const stars = final ? st.stars.reduce((a, b2) => a + b2, 0) : (st.stars[st.level] || 0);
  const maxStars = final ? LEVELS.length * 3 : 3;
  for (let s = 0; s < maxStars; s++) {
    const sx = 640 + (s - (maxStars - 1) / 2) * (final ? 29 : 52);
    const pop = 1 + Math.max(0, Math.sin(Math.min(1, t * 1.6 - s * 0.18) * Math.PI)) * 0.22;
    starShape(c, sx, y + 148, (final ? 13 : 23) * pop,
      s < stars ? '#f2c94c' : 'rgba(122,106,148,0.25)');
  }
  const rows = final
    ? [['Final score', `${st.score}`], ['Total time', fmtTime(st.totalTime)],
       ['Misses', `${st.totalMistakes}`], ['Best combo', `×${st.bestCombo}`]]
    : [['Score', `${st.score}`], ['Time', `${fmtTime(st.elapsed)} (par ${fmtTime(level.par)})`],
       ['Misses', `${st.mistakes}`], ['Best combo', `×${st.bestCombo}`]];
  rows.forEach(([k, v], i) => {
    const ry = y + 198 + i * 34;
    text(c, k, 640 - 150, ry, 18.5, '#7a6a94', 'left', 700);
    text(c, v, 640 + 150, ry, 19.5, '#3a2a4c', 'right', 900);
  });
  const b = BUTTONS.next;
  rr(c, b.x, b.y, b.w, b.h, 30, '#22a460');
  c.strokeStyle = '#c8f2da'; c.lineWidth = 3;
  c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 30); c.stroke();
  text(c, final ? 'Play again' : `Next: ${LEVELS[st.level + 1].title} →`,
    640, b.y + b.h / 2 + 1, 22, '#ffffff', 'center', 900);
  heart(c, x + 34, y + h - 30, 8, '#ff8fab');
  heart(c, x + w - 34, y + h - 30, 8, '#ff8fab');
}

// Twin Lanterns — spot the difference. Game state and rules; drawing lives
// in render.js + scenes.js, sound in audio.js, input in input.js.
import { LEVELS, PANEL_W, PANEL_H, PANEL_X, PANEL_Y } from './levels.js';
import { drawGame, BUTTONS, W, H } from './render.js';
import { attachInput, fitStage } from './input.js';
import { applyShot } from './shots.js';
import * as sfx from './audio.js';

const canvas = document.getElementById('game');
canvas.width = W; canvas.height = H;
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

const st = {
  mode: 'title', level: 0, found: new Set(), foundAt: {},
  elapsed: 0, score: 0, mistakes: 0, combo: 0,
  totalTime: 0, totalMistakes: 0, muted: false, frozen: false,
  hintId: null, hintUntil: 0, toast: null, wrongMark: null,
  shakeUntil: 0, shakeSide: 0, particles: [],
  cursor: { side: 0, x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
};
let now = 0;

function announce(msg) { status.textContent = msg; }
function toast(text, secs = 2.2) { st.toast = { text, until: now + secs }; }

function startLevel(index, keepScore = true) {
  st.level = index;
  st.found = new Set(); st.foundAt = {};
  st.elapsed = 0; st.mistakes = 0; st.combo = 0;
  st.hintId = null; st.wrongMark = null; st.particles = [];
  if (!keepScore) { st.score = 0; st.totalTime = 0; st.totalMistakes = 0; }
  st.mode = 'playing';
  announce(`${LEVELS[index].name}. Find ${LEVELS[index].diffs.length} differences.`);
}

function burst(x, y) {
  const cols = ['#3ddc84', '#ffd97a', '#ff8fab', '#7ae0d3', '#ffffff'];
  for (let i = 0; i < 30; i++) {
    const a = Math.random() * Math.PI * 2, sp = 60 + Math.random() * 190;
    st.particles.push({
      x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 70,
      r: 2 + Math.random() * 3.4, life: 1, col: cols[i % cols.length],
    });
  }
}

function markAt(side, lx, ly) {
  if (st.mode !== 'playing') return;
  const level = LEVELS[st.level];
  const hit = level.diffs.find((d) =>
    !st.found.has(d.id) && Math.hypot(d.x - lx, d.y - ly) <= d.r + 16);
  if (hit) {
    st.found.add(hit.id);
    st.foundAt[hit.id] = now;
    st.combo += 1;
    const points = 100 + (st.combo - 1) * 25;
    st.score += points;
    if (st.hintId === hit.id) st.hintId = null;
    burst(PANEL_X[side] + hit.x, PANEL_Y + hit.y);
    burst(PANEL_X[1 - side] + hit.x, PANEL_Y + hit.y);
    sfx.playFound(st.combo);
    const left = level.diffs.length - st.found.size;
    toast(left ? `Found it — ${hit.label}!  +${points}` : 'That was the last one!');
    announce(`Found: ${hit.label}. ${left} left.`);
    if (!left) finishLevel();
  } else {
    // Clicking an already-found ring is forgiven; anything else is a miss.
    const already = level.diffs.some((d) =>
      st.found.has(d.id) && Math.hypot(d.x - lx, d.y - ly) <= d.r + 16);
    if (already) return;
    st.mistakes += 1;
    st.combo = 0;
    st.score = Math.max(0, st.score - 30);
    st.wrongMark = { side, x: lx, y: ly, until: now + 0.7 };
    st.shakeSide = side; st.shakeUntil = now + 0.35;
    sfx.playWrong();
    toast('Not there — keep looking…', 1.4);
    announce(`Miss. ${level.diffs.length - st.found.size} differences left.`);
  }
}

function finishLevel() {
  const level = LEVELS[st.level];
  const bonus = Math.max(0, Math.round((level.par - st.elapsed) * 10));
  st.score += bonus;
  st.totalTime += st.elapsed;
  st.totalMistakes += st.mistakes;
  sfx.playWin();
  st.mode = st.level === LEVELS.length - 1 ? 'finalwin' : 'levelwin';
  announce(st.mode === 'finalwin' ? 'All scenes complete!' : 'Scene complete!');
}

function useHint() {
  if (st.mode !== 'playing') return;
  const left = LEVELS[st.level].diffs.filter((d) => !st.found.has(d.id));
  if (!left.length) return;
  const pick = left[Math.floor(Math.random() * left.length)];
  st.hintId = pick.id;
  st.hintUntil = now + 2.6;
  st.elapsed += 10;
  st.score = Math.max(0, st.score - 50);
  st.combo = 0;
  sfx.playHint();
  toast('Hint ring shown — that cost 10 seconds', 1.8);
}

function advance() {
  if (st.mode === 'title') { sfx.playClick(); startLevel(0, false); }
  else if (st.mode === 'levelwin') { sfx.playClick(); startLevel(st.level + 1); }
  else if (st.mode === 'finalwin') { sfx.playClick(); startLevel(0, false); }
}

function inRect(x, y, b) { return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h; }

const actions = {
  click(x, y) {
    if (st.mode === 'title') { if (inRect(x, y, BUTTONS.start)) advance(); return; }
    if (st.mode === 'levelwin' || st.mode === 'finalwin') {
      if (inRect(x, y, BUTTONS.next)) advance();
      return;
    }
    if (inRect(x, y, BUTTONS.hint)) return useHint();
    if (inRect(x, y, BUTTONS.restart)) { sfx.playClick(); return startLevel(st.level); }
    if (inRect(x, y, BUTTONS.sound)) return toggleMute();
    for (let side = 0; side < 2; side++) {
      const lx = x - PANEL_X[side], ly = y - PANEL_Y;
      if (lx >= 0 && lx <= PANEL_W && ly >= 0 && ly <= PANEL_H) {
        st.cursor = { side, x: lx, y: ly, visible: false };
        markAt(side, lx, ly);
        return;
      }
    }
  },
  hover(x, y) {
    if (st.mode !== 'playing') return;
    for (let side = 0; side < 2; side++) {
      const lx = x - PANEL_X[side], ly = y - PANEL_Y;
      if (lx >= 0 && lx <= PANEL_W && ly >= 0 && ly <= PANEL_H) {
        st.cursor.side = side; st.cursor.x = lx; st.cursor.y = ly;
      }
    }
  },
  key(key, shift) {
    const step = shift ? 5 : 16;
    const cur = st.cursor;
    if (key === 'ArrowLeft') { cur.x = Math.max(8, cur.x - step); cur.visible = true; }
    else if (key === 'ArrowRight') { cur.x = Math.min(PANEL_W - 8, cur.x + step); cur.visible = true; }
    else if (key === 'ArrowUp') { cur.y = Math.max(8, cur.y - step); cur.visible = true; }
    else if (key === 'ArrowDown') { cur.y = Math.min(PANEL_H - 8, cur.y + step); cur.visible = true; }
    else if (key === 'Tab') { cur.side = 1 - cur.side; cur.visible = true; }
    else if (key === 'Enter' || key === ' ') {
      if (st.mode === 'playing') markAt(cur.side, cur.x, cur.y);
      else advance();
    }
    else if (key === 'h' || key === 'H') useHint();
    else if (key === 'r' || key === 'R') { if (st.mode === 'playing') startLevel(st.level); }
    else if (key === 'm' || key === 'M') toggleMute();
    else if (key === 'Escape') { st.mode = 'title'; }
  },
};
function toggleMute() {
  st.muted = !st.muted;
  sfx.setMuted(st.muted);
  if (!st.muted) sfx.playClick();
}

attachInput(canvas, actions);
fitStage(canvas);
window.addEventListener('resize', () => fitStage(canvas));

const shot = new URLSearchParams(location.search).get('shot');
if (shot) applyShot(st, shot);

let last = performance.now();
function frame(ts) {
  const dt = Math.min(0.05, (ts - last) / 1000);
  last = ts;
  if (!st.frozen) {
    now += dt;
    if (st.mode === 'playing') st.elapsed += dt;
    for (const p of st.particles) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 320 * dt; p.life -= dt * 1.1;
    }
    st.particles = st.particles.filter((p) => p.life > 0);
  }
  drawGame(ctx, st, st.frozen ? 2.2 : now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

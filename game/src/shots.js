// Screenshot states (?shot=...): frozen, pre-marked scenes so the maker's
// screenshots are real renders of the game exactly as it plays — rings on
// the finds, several differences still hiding, the counter mid-count.
import { PANEL_X, PANEL_Y } from './levels.js';

export function applyShot(st, name) {
  st.frozen = true;
  st.lastFindAt = 2.2;
  const mark = (ids) => ids.forEach((id) => { st.found.add(id); st.foundAt[id] = 0; });
  if (name === 'play1') {
    // Cover: night market, four rings up, three still hiding, lens out.
    st.mode = 'playing'; st.level = 0; st.elapsed = 62; st.score = 1480;
    st.combo = 5; st.bestCombo = 5; st.mistakes = 1;
    mark(['moon', 'lantern', 'sign', 'cat']);
    st.toast = { text: 'Found it — the cat moved its tail!  +220', until: 1e9 };
    st.lens = { side: 1, x: 524, y: 214, inside: true };
    st.popups.push({ x: PANEL_X[0] + 132, y: PANEL_Y + 462 - 96, text: '+220', life: 1 });
    burst(st, PANEL_X[0] + 132, PANEL_Y + 462);
    burst(st, PANEL_X[1] + 132, PANEL_Y + 462);
  } else if (name === 'play2') {
    // Reef: five found, hint ring breathing on the treasure chest.
    st.mode = 'playing'; st.level = 3; st.elapsed = 88; st.score = 4260;
    st.combo = 3; st.bestCombo = 6; st.mistakes = 2;
    mark(['turtle', 'jelly', 'seahorse', 'octopus', 'starfish']);
    st.hintId = 'chest'; st.hintUntil = 1e9;
    st.toast = { text: 'Hint: look in the lower right part… (−10s)', until: 1e9 };
    st.lens = { side: 0, x: 424, y: 212, inside: true };
  } else if (name === 'play3') {
    // Bakery: six found of ten, expert scene, time bar nearly spent.
    st.mode = 'playing'; st.level = 5; st.elapsed = 141; st.score = 8940;
    st.combo = 6; st.bestCombo = 8; st.mistakes = 1;
    mark(['clock', 'menu', 'cake', 'jar', 'oven', 'sign']);
    st.toast = { text: 'Found it — the counter sign changed!  +250', until: 1e9 };
    st.lens = { side: 1, x: 452, y: 296, inside: true };
    st.popups.push({ x: PANEL_X[1] + 392, y: PANEL_Y + 448 - 52, text: '+250', life: 1 });
    burst(st, PANEL_X[1] + 392, PANEL_Y + 448);
  } else if (name === 'title') {
    st.mode = 'title'; st.level = 0;
    st.stars = [3, 3, 2, 0, 0, 0];
  } else if (name === 'win') {
    st.mode = 'finalwin'; st.level = 5; st.elapsed = 164; st.totalTime = 812;
    st.score = 12480; st.mistakes = 1; st.totalMistakes = 7; st.bestCombo = 9;
    st.stars = [3, 3, 3, 2, 3, 2];
    mark(['clock', 'bunting', 'menu', 'cake', 'cat', 'jar',
          'croissant', 'oven', 'plant', 'sign']);
  }
}

function burst(st, x, y) {
  const cols = ['#3ddc84', '#ffd97a', '#ff8fab', '#7ae0d3', '#ffffff'];
  for (let i = 0; i < 28; i++) {
    const a = i / 28 * Math.PI * 2, rad = 30 + (i % 5) * 15;
    st.particles.push({
      x: x + Math.cos(a) * rad, y: y + Math.sin(a) * rad * 0.82,
      vx: 0, vy: 0, r: 2.6 + (i % 3), life: 0.95, col: cols[i % cols.length],
    });
  }
}

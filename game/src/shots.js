// Screenshot states (?shot=...): frozen, pre-marked scenes so the maker's
// screenshots are real renders of the game exactly as it plays.
export function applyShot(st, name) {
  st.frozen = true;
  const mark = (ids) => ids.forEach((id) => { st.found.add(id); st.foundAt[id] = 0; });
  if (name === 'play1') {
    st.mode = 'playing'; st.level = 0; st.elapsed = 47; st.score = 1250;
    st.combo = 3; st.mistakes = 1;
    mark(['moon', 'lantern', 'cat']);
    st.toast = { text: 'Found it — the cat moved its tail!', until: 1e9 };
    st.cursor = { side: 1, x: 402, y: 300, visible: true };
    burst(st, 44 + 126, 112 + 448);
  } else if (name === 'play2') {
    st.mode = 'playing'; st.level = 1; st.elapsed = 63; st.score = 3400;
    st.combo = 2; st.mistakes = 2;
    mark(['lamp', 'sail', 'buoy', 'gull']);
    st.hintId = 'flag'; st.hintUntil = 1e9;
    st.toast = { text: 'Hint: look near the fishing boat…', until: 1e9 };
    st.cursor = { side: 0, x: 300, y: 300, visible: false };
  } else if (name === 'play3') {
    st.mode = 'playing'; st.level = 2; st.elapsed = 38; st.score = 5600;
    st.combo = 4; st.mistakes = 0;
    mark(['blossom', 'koi', 'frog']);
    st.toast = { text: 'Found it — the frog hopped away!', until: 1e9 };
    st.cursor = { side: 1, x: 330, y: 250, visible: true };
    burst(st, 660 + 452, 112 + 446);
  } else if (name === 'win') {
    st.mode = 'finalwin'; st.level = 2; st.elapsed = 96; st.totalTime = 251;
    st.score = 8450; st.mistakes = 1; st.totalMistakes = 4;
    mark(['blossom', 'curtain', 'stone', 'koi', 'frog', 'dragon', 'ornament']);
  } else if (name === 'title') {
    st.mode = 'title'; st.level = 0;
    mark(['moon', 'cat']);
  }
}
function burst(st, x, y) {
  const cols = ['#3ddc84', '#ffd97a', '#ff8fab', '#7ae0d3', '#ffffff'];
  for (let i = 0; i < 26; i++) {
    const a = i / 26 * Math.PI * 2, rad = 26 + (i % 5) * 13;
    st.particles.push({
      x: x + Math.cos(a) * rad, y: y + Math.sin(a) * rad * 0.8,
      vx: 0, vy: 0, r: 2.5 + (i % 3), life: 0.95, col: cols[i % cols.length],
    });
  }
}

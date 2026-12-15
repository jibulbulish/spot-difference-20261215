// Tiny WebAudio sound kit: every sound is synthesized, no audio files.
// A soft pentatonic music loop underpins the hunt; finds chime higher as
// the combo climbs, and the last seconds before par tick.
let ctx = null;
let muted = false;
let musicTimer = null;
let step = 0;

export function setMuted(value) {
  muted = value;
  if (muted) stopMusic();
}
export function isMuted() { return muted; }

function ensureContext() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensureContext();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  const t = ac.currentTime + at;
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  amp.gain.setValueAtTime(0.0001, t);
  amp.gain.exponentialRampToValueAtTime(gain, t + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

export function playFound(combo = 0) {
  const base = 622 * Math.pow(1.059, Math.min(combo, 8));
  tone(base, 0, 0.22, 'sine', 0.18);
  tone(base * 1.5, 0.07, 0.3, 'sine', 0.16);
  tone(base * 2, 0.14, 0.38, 'triangle', 0.1);
}
export function playWrong() {
  tone(164, 0, 0.2, 'square', 0.045);
  tone(123, 0.09, 0.26, 'square', 0.045);
}
export function playHint() {
  tone(880, 0, 0.18, 'triangle', 0.1);
  tone(1174, 0.12, 0.26, 'triangle', 0.1);
}
export function playTick() { tone(1046, 0, 0.07, 'triangle', 0.06); }
export function playClick() { tone(523, 0, 0.09, 'triangle', 0.07); }
export function playWin() {
  [523, 659, 784, 1046, 1318, 1568].forEach((f, i) =>
    tone(f, i * 0.11, 0.46, 'triangle', 0.14));
}
export function playFanfare() {
  [392, 523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) =>
    tone(f, i * 0.14, 0.55, 'triangle', 0.15));
  [262, 330, 392].forEach((f) => tone(f, 0, 1.6, 'sine', 0.05));
}

// Gentle lantern-festival loop: plucked pentatonic notes over a soft pad.
const MELODY = [523, 587, 659, 784, 659, 587, 523, 440,
                523, 587, 659, 880, 784, 659, 587, 523];
export function startMusic() {
  if (musicTimer || muted || !ensureContext()) return;
  const playStep = () => {
    if (muted) return;
    const note = MELODY[step % MELODY.length];
    tone(note, 0, 0.62, 'triangle', 0.045);
    if (step % 8 === 0) tone(note / 2, 0, 2.6, 'sine', 0.035);
    if (step % 4 === 2) tone(note * 1.5, 0.21, 0.4, 'sine', 0.022);
    step += 1;
  };
  playStep();
  musicTimer = setInterval(playStep, 430);
}
export function stopMusic() {
  if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
}

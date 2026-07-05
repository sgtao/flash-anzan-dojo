// Web Audio API による効果音（音声ファイル不要）
let ctx = null;

function ac() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, dur, type = 'sine', gain = 0.06, when = 0) {
  const c = ac();
  if (!c) return;
  try {
    const t0 = c.currentTime + when;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(c.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.02);
  } catch {
    /* noop */
  }
}

export const flashBeep = () => tone(820, 0.045, 'square', 0.045);
export const countBeep = () => tone(440, 0.07, 'sine', 0.05);
export const goBeep = () => tone(880, 0.12, 'sine', 0.06);
export const correctSound = () => { tone(660, 0.1, 'sine', 0.07); tone(880, 0.14, 'sine', 0.07, 0.09); };
export const wrongSound = () => tone(170, 0.28, 'sawtooth', 0.06);
export const passFanfare = () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.14, 'triangle', 0.07, i * 0.11));

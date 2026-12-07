// Sound: tiny synthesized tones through WebAudio, no audio files and no
// network. The context is created on the first click, so browsers that
// block autoplay never hear a sound they did not ask for.

let ctx = null;

function audio() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  } catch {
    return null;
  }
  return ctx;
}

function tone(freq, dur, type, gain) {
  const ac = audio();
  if (!ac) return;
  try {
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    g.gain.setValueAtTime(gain || 0.08, ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + dur);
  } catch {
    // Sound is decoration: a failure here never stops the game.
  }
}

export function playClick() {
  tone(660, 0.08, 'sine', 0.05);
}

export function playPickup() {
  tone(880, 0.12, 'sine', 0.07);
  setTimeout(() => tone(1174, 0.16, 'sine', 0.07), 90);
}

export function playStep() {
  tone(220, 0.05, 'triangle', 0.03);
}

export function playWin() {
  const notes = [523, 659, 784, 1046];
  notes.forEach((freq, i) => setTimeout(() => tone(freq, 0.3, 'sine', 0.09), i * 140));
}

export function playUnlock() {
  tone(392, 0.12, 'triangle', 0.07);
  setTimeout(() => tone(523, 0.2, 'triangle', 0.07), 110);
}

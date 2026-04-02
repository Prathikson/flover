"use client";

let ctx: AudioContext | null = null;

function ac(): AudioContext {
  if (!ctx) ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  return ctx;
}

function tone(freq: number, dur: number, type: OscillatorType = "sine", vol = 0.06) {
  try {
    const c  = ac();
    if (c.state === 'suspended') c.resume(); // Essential for Chrome/Safari
    const o  = c.createOscillator();
    const g  = c.createGain();
    const hi = c.createBiquadFilter();
    hi.type = "highshelf";
    hi.frequency.value = 4000;
    hi.gain.value = -6;

    o.connect(hi); hi.connect(g); g.connect(c.destination);
    o.type = type;
    o.frequency.setValueAtTime(freq, c.currentTime);
    g.gain.setValueAtTime(vol, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
    o.start(c.currentTime);
    o.stop(c.currentTime + dur + 0.05);
  } catch (_) {}
}

export const sounds = {
  hover: () => tone(880, 0.07, "sine", 0.02),
  click: () => tone(660, 0.10, "triangle", 0.04),
  preloaderDone: () => { [220, 330, 440, 550, 660].forEach((f, i) => setTimeout(() => tone(f, 0.18, "sine", 0.05), i * 75)); },
};
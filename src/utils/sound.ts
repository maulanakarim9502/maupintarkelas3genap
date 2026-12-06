// Original Web Audio API pixel-style synthesizer (zero external copyrighted audio)

let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'square',
  volume = 0.045,
  delay = 0
) {
  const ctx = getContext();
  if (!ctx) return;

  try {
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(start);
    osc.stop(start + duration + 0.01);
  } catch {
    // Ignore autoplay or audio context errors gracefully
  }
}

export function playClickSound(enabled: boolean) {
  if (!enabled) return;
  playTone(520, 0.045, 'square', 0.03);
}

export function playSelectSound(enabled: boolean) {
  if (!enabled) return;
  playTone(620, 0.05, 'triangle', 0.04);
}

export function playCorrectSound(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.08, 'square', 0.03, 0);
  playTone(659.25, 0.12, 'square', 0.03, 0.07);
}

export function playWrongSound(enabled: boolean) {
  if (!enabled) return;
  playTone(220, 0.12, 'sawtooth', 0.025, 0);
  playTone(175, 0.16, 'sawtooth', 0.025, 0.1);
}

export function playVictorySound(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.09, 'square', 0.035, 0);
  playTone(659.25, 0.09, 'square', 0.035, 0.09);
  playTone(783.99, 0.09, 'square', 0.035, 0.18);
  playTone(1046.5, 0.24, 'square', 0.04, 0.27);
}

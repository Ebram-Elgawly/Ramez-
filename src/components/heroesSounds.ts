// Original WebAudio crowd sounds for Letter Heroes — no audio files.
// Applause is layered filtered-noise claps with a light cheer swell;
// the error cue is a short, gentle descending buzz (never scary).
// Sounds only start from a user interaction (the shot itself), and the
// caller gates them behind the sound toggle; calm mode is quieter/shorter.

let audioCtx: AudioContext | null = null;
let listenersInstalled = false;
let unlockBufferPlayed = false;

function ensureCtx(): AudioContext | null {
  try {
    if (!audioCtx) {
      const AC = window.AudioContext
        ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (!listenersInstalled && typeof document !== 'undefined') {
      listenersInstalled = true;
      const wake = () => { if (audioCtx && audioCtx.state !== 'running') void audioCtx.resume().catch(() => undefined); };
      document.addEventListener('visibilitychange', wake);
      window.addEventListener('pageshow', wake);
      window.addEventListener('focus', wake);
    }
    return audioCtx;
  } catch {
    return null; // sound is optional
  }
}

/**
 * iOS Safari only unlocks WebAudio inside a user gesture. The result sound
 * fires seconds after the shot gesture ends, so creating/resuming the
 * context then leaves it 'suspended' and silent on iPhone (desktop Chrome
 * is lenient, which is why it worked on laptop). Call this synchronously
 * from pointerdown/click handlers: start, aim, goal buttons, sound toggle.
 */
export function unlockHeroesAudio(): Promise<boolean> {
  const ac = ensureCtx();
  if (!ac) return Promise.resolve(false);
  if (ac.state === 'running') return Promise.resolve(true);
  if (unlockBufferPlayed) return ac.resume().then(() => ac.state === 'running').catch(() => false);
  unlockBufferPlayed = true;
  try {
    // Silent buffer played inside the gesture is the classic iOS unlock.
    const src = ac.createBufferSource();
    src.buffer = ac.createBuffer(1, 1, ac.sampleRate);
    src.connect(ac.destination);
    src.start(0);
  } catch { /* resume below still applies */ }
  return ac.resume().then(() => ac.state === 'running').catch(() => false);
}

export function heroesAudioState(): string {
  return audioCtx?.state ?? 'none';
}

/** Schedule now if running; otherwise resume first and schedule on wake. */
function withRunningCtx(schedule: (ac: AudioContext) => void) {
  const ac = ensureCtx();
  if (!ac) return;
  if (ac.state === 'running') { schedule(ac); return; }
  let scheduled = false;
  const runOnce = () => { if (!scheduled && ac.state === 'running') { scheduled = true; schedule(ac); } };
  void ac.resume().then(runOnce).catch(() => undefined);
  // Immediate retry in case resume resolves without a state flip event.
  window.setTimeout(runOnce, 400);
}

function noiseBuffer(ac: AudioContext, seconds: number): AudioBuffer {
  const buffer = ac.createBuffer(1, Math.max(1, Math.floor(ac.sampleRate * seconds)), ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return buffer;
}

/** One hand-clap: a very short band-passed noise burst. */
function clap(ac: AudioContext, at: number, gainValue: number, buffer: AudioBuffer) {
  const src = ac.createBufferSource();
  src.buffer = buffer;
  const filter = ac.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 1400 + Math.random() * 900;
  filter.Q.value = 1.1;
  const gain = ac.createGain();
  gain.gain.setValueAtTime(gainValue, at);
  gain.gain.exponentialRampToValueAtTime(0.001, at + 0.09);
  src.connect(filter).connect(gain).connect(ac.destination);
  src.start(at, Math.random() * 0.4, 0.12);
}

/** Crowd applause + light cheer for a goal in the correct letter goal. */
export function playGoalCheer(calm = false) {
  withRunningCtx((ac) => scheduleGoalCheer(ac, calm));
}

function scheduleGoalCheer(ac: AudioContext, calm = false) {
  const now = ac.currentTime;
  const duration = calm ? 0.9 : 1.7;
  const level = calm ? 0.35 : 1;
  const buffer = noiseBuffer(ac, 0.6);

  // Rhythmic clapping from many "hands": staggered bursts that swell then fade.
  const claps = calm ? 26 : 64;
  for (let i = 0; i < claps; i++) {
    const t = now + (i / claps) * duration + Math.random() * 0.05;
    const swell = Math.sin((i / claps) * Math.PI) * 0.75 + 0.25;
    clap(ac, t, 0.16 * level * swell * (0.6 + Math.random() * 0.7), buffer);
  }

  // Light cheer swell underneath (filtered noise rising and falling).
  const cheer = ac.createBufferSource();
  cheer.buffer = noiseBuffer(ac, duration + 0.2);
  cheer.loop = true;
  const cheerFilter = ac.createBiquadFilter();
  cheerFilter.type = 'bandpass';
  cheerFilter.frequency.setValueAtTime(700, now);
  cheerFilter.frequency.linearRampToValueAtTime(1150, now + duration * 0.35);
  cheerFilter.frequency.linearRampToValueAtTime(800, now + duration);
  cheerFilter.Q.value = 0.6;
  const cheerGain = ac.createGain();
  cheerGain.gain.setValueAtTime(0.001, now);
  cheerGain.gain.exponentialRampToValueAtTime(0.05 * level, now + duration * 0.3);
  cheerGain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  cheer.connect(cheerFilter).connect(cheerGain).connect(ac.destination);
  cheer.start(now);
  cheer.stop(now + duration + 0.05);

  // A few happy whistle-like tones on top.
  [880, 1174, 1568].forEach((freq, i) => {
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    const t = now + 0.08 + i * 0.14;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.045 * level, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    osc.connect(gain).connect(ac.destination);
    osc.start(t);
    osc.stop(t + 0.34);
  });
}

/** Gentle wrong/error buzz for a wrong goal or a missed ball. */
export function playWrongBuzz(calm = false) {
  withRunningCtx((ac) => scheduleWrongBuzz(ac, calm));
}

function scheduleWrongBuzz(ac: AudioContext, calm = false) {
  const now = ac.currentTime;
  const level = calm ? 0.4 : 1;
  // Two short descending buzzes — clearly "wrong", but soft for children.
  [196, 147].forEach((freq, i) => {
    const t = now + i * 0.2;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 900;
    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.linearRampToValueAtTime(freq * 0.92, t + 0.17);
    gain.gain.setValueAtTime(0.001, t);
    gain.gain.exponentialRampToValueAtTime(0.07 * level, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
    osc.connect(filter).connect(gain).connect(ac.destination);
    osc.start(t);
    osc.stop(t + 0.2);
  });
}

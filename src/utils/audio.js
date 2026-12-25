// Shared Web Audio & background music helpers

let audioCtx = null;
let bgAudio = null;

function getAudioContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx || audioCtx.state === 'closed') {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playChimeSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = [587.33, 880, 1174.66, 1318.51, 1567.98]; // D5, A5, D6, E6, G6
    freqs.forEach((freq, index) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq + (Math.random() * 4 - 2), now + 1.5);
      const decayTime = 1.2 - index * 0.15;
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.15 / freqs.length, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + decayTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + decayTime + 0.1);
    });
  } catch (err) {
    console.warn('Chime synthesis failed:', err);
  }
}

export function playGongSound() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Filter to simulate the acoustic body of the gong
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1000, now);
    filter.frequency.exponentialRampToValueAtTime(150, now + 3.0);
    filter.Q.setValueAtTime(1.5, now);
    filter.connect(ctx.destination);

    // Overtones for a gong (complex metallic structure)
    const partials = [
      { freq: 110, gain: 0.45 },
      { freq: 147, gain: 0.35 },
      { freq: 193, gain: 0.28 },
      { freq: 242, gain: 0.22 },
      { freq: 310, gain: 0.18 },
      { freq: 450, gain: 0.12 },
    ];

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = Math.random() > 0.5 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(p.freq, now);
      osc.frequency.linearRampToValueAtTime(p.freq * 0.98, now + 3.0);

      // Amplitude envelope
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(p.gain * 0.4, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.5);

      osc.connect(gain);
      gain.connect(filter);
      osc.start(now);
      osc.stop(now + 3.6);
    });

    // Sub-bass rumble for deep resonance
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(55, now); // A1 rumble
    subGain.gain.setValueAtTime(0, now);
    subGain.gain.linearRampToValueAtTime(0.3, now + 0.15);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 4.0);
    subOsc.connect(subGain);
    subGain.connect(ctx.destination);
    subOsc.start(now);
    subOsc.stop(now + 4.1);

    // Subtle white noise burst for the mallet impact
    const bufferSize = Math.floor(ctx.sampleRate * 0.12);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.setValueAtTime(200, now);
    noiseFilter.Q.setValueAtTime(2.5, now);
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.15, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.15);
  } catch (err) {
    console.warn('Gong synthesis failed:', err);
  }
}

export function playMusic() {
  try {
    if (!bgAudio) {
      bgAudio = new Audio('/song.mp3');
      bgAudio.loop = true;
      bgAudio.volume = 0.5;
    }
    bgAudio.play().catch((err) => {
      console.warn('Audio play failed or blocked:', err);
    });
  } catch (err) {
    console.warn('Audio playback error:', err);
  }
}

export function pauseMusic() {
  if (bgAudio) {
    try {
      bgAudio.pause();
    } catch (err) {
      console.warn('Audio pause failed:', err);
    }
  }
}

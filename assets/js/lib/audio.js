/**
 * Motionsplan.dk — Fælles WebAudio-motor til timere og fysiologiske tests
 * Indlæses lazy (0 KB på almindelige artikelsider) og eksponerer window.mpAudio.
 */

let sharedCtx = null;

export const CUE_PRESETS = {
  beep:         [{ freq: 800,  dur: 0.15, gain: 0.25 }],
  countdown:    [{ freq: 600,  dur: 0.15, gain: 0.22 }],
  measure:      [{ freq: 1000, dur: 0.40, gain: 0.40 }],
  pip:          [{ freq: 800,  dur: 0.12, gain: 0.25 }],
  click:        [{ freq: 600,  dur: 0.08, gain: 0.20 }],
  line:         [{ freq: 800,  dur: 0.12, gain: 0.20 }],
  start:        [{ freq: 1000, dur: 0.25, gain: 0.35 }],
  go:           [{ freq: 1200, dur: 0.35, gain: 0.35 }, { freq: 1600, dur: 0.35, gain: 0.20 }],
  lap:          [{ freq: 920,  dur: 0.16, gain: 0.30 }],
  split:        [{ freq: 1050, dur: 0.15, gain: 0.30 }],
  warn:         [{ freq: 660,  dur: 0.14, gain: 0.25 }],
  prompt:       [{ freq: 880,  dur: 0.18, gain: 0.28 }],
  stage:        [{ freq: 1100, dur: 0.30, gain: 0.35 }],
  stage_change: [{ freq: 1200, dur: 0.30, gain: 0.30 }],
  stop:         [{ freq: 1450, dur: 0.42, gain: 0.42 }],
  finish:       [
    { freq: 880,  dur: 0.18, gain: 0.30, delay: 0 },
    { freq: 1320, dur: 0.38, gain: 0.38, delay: 0.18 },
  ],
};

export function getAudioContext() {
  if (!sharedCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

export function playTone(freq = 880, duration = 0.15, { type = 'sine', gain = 0.22, delay = 0 } = {}) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const start = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    g.gain.setValueAtTime(Math.max(0.001, gain), start);
    g.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.01);
  } catch {}
}

export function playCue(cue = 'beep') {
  const steps = CUE_PRESETS[cue] || CUE_PRESETS.beep;
  for (const s of steps) {
    playTone(s.freq, s.dur, { type: s.type || 'sine', gain: s.gain ?? 0.25, delay: s.delay || 0 });
  }
}

export function scheduleTone(ctx, startTime, freq = 880, duration = 0.15, { type = 'sine', gain = 0.25 } = {}) {
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);
  g.gain.setValueAtTime(Math.max(0.001, gain), startTime);
  g.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.01);
  return osc;
}

export function audioBufferToWav(buffer) {
  const numChan = buffer.numberOfChannels;
  const sampleRate = buffer.sampleRate;
  const length = buffer.length * numChan * 2 + 44;
  const out = new ArrayBuffer(length);
  const view = new DataView(out);
  const writeStr = (off, str) => { for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i)); };

  writeStr(0, 'RIFF');
  view.setUint32(4, length - 8, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChan, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChan * 2, true);
  view.setUint16(32, numChan * 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, length - 44, true);

  let offset = 44;
  const channels = Array.from({ length: numChan }, (_, c) => buffer.getChannelData(c));
  for (let i = 0; i < buffer.length; i++) {
    for (let c = 0; c < numChan; c++) {
      const sample = Math.max(-1, Math.min(1, channels[c][i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }
  return new Blob([out], { type: 'audio/wav' });
}

export const mpAudio = { getAudioContext, playTone, playCue, scheduleTone, audioBufferToWav, CUE_PRESETS };
if (typeof window !== 'undefined') window.mpAudio = mpAudio;
export default mpAudio;

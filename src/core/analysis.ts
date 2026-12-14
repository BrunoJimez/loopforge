/**
 * Small DSP toolkit: FFT, tempo detection, key detection and waveform peaks.
 * All analysis runs on the main thread on short, downsampled excerpts so it
 * stays quick even for long files.
 */

import { KEY_NAMES, clamp } from '../util';

export function fft(re: Float32Array, im: Float32Array) {
  const n = re.length;
  if (n <= 1 || (n & (n - 1)) !== 0) throw new Error('FFT size must be a power of two');
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      let t = re[i];
      re[i] = re[j];
      re[j] = t;
      t = im[i];
      im[i] = im[j];
      im[j] = t;
    }
  }
  for (let len = 2; len <= n; len <<= 1) {
    const ang = (-2 * Math.PI) / len;
    const wr = Math.cos(ang);
    const wi = Math.sin(ang);
    for (let i = 0; i < n; i += len) {
      let cr = 1;
      let ci = 0;
      for (let j = 0; j < len / 2; j++) {
        const ur = re[i + j];
        const ui = im[i + j];
        const vr = re[i + j + len / 2] * cr - im[i + j + len / 2] * ci;
        const vi = re[i + j + len / 2] * ci + im[i + j + len / 2] * cr;
        re[i + j] = ur + vr;
        im[i + j] = ui + vi;
        re[i + j + len / 2] = ur - vr;
        im[i + j + len / 2] = ui - vi;
        const ncr = cr * wr - ci * wi;
        ci = cr * wi + ci * wr;
        cr = ncr;
      }
    }
  }
}

function monoExcerpt(buffer: AudioBuffer, targetRate: number, maxSeconds: number) {
  const channels = buffer.numberOfChannels;
  const srcRate = buffer.sampleRate;
  const srcLen = Math.min(buffer.length, Math.floor(srcRate * maxSeconds));
  const outLen = Math.floor((srcLen / srcRate) * targetRate);
  const out = new Float32Array(outLen);
  const step = srcRate / targetRate;
  const data: Float32Array[] = [];
  for (let c = 0; c < Math.min(2, channels); c++) data.push(buffer.getChannelData(c));
  for (let i = 0; i < outLen; i++) {
    const pos = i * step;
    const i0 = Math.floor(pos);
    const i1 = Math.min(srcLen - 1, i0 + 1);
    const t = pos - i0;
    let v = 0;
    for (const ch of data) v += ch[i0] * (1 - t) + ch[i1] * t;
    out[i] = v / Math.max(1, data.length);
  }
  return out;
}

/** RMS envelope with a low-pass pre-filter (kick oriented). */
function onsetEnvelope(samples: Float32Array, sr: number) {
  const fc = 170;
  const alpha = 1 - Math.exp((-2 * Math.PI * fc) / sr);
  const filtered = new Float32Array(samples.length);
  let y = 0;
  for (let i = 0; i < samples.length; i++) {
    y += alpha * (samples[i] - y);
    filtered[i] = y;
  }
  const frame = 512;
  const hop = 128;
  const count = Math.max(1, Math.floor((filtered.length - frame) / hop));
  const env = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    let sum = 0;
    const start = i * hop;
    for (let j = 0; j < frame; j++) {
      const v = filtered[start + j];
      sum += v * v;
    }
    env[i] = Math.sqrt(sum / frame);
  }
  const onset = new Float32Array(count);
  for (let i = 1; i < count; i++) onset[i] = Math.max(0, env[i] - env[i - 1]);
  // smooth
  const smooth = new Float32Array(count);
  for (let i = 1; i < count - 1; i++) smooth[i] = onset[i - 1] * 0.25 + onset[i] * 0.5 + onset[i + 1] * 0.25;
  return { onset: smooth, hop, sr };
}

export function detectTempo(buffer: AudioBuffer): { bpm: number; confidence: number; firstBeat: number } {
  const sr = 11025;
  const mono = monoExcerpt(buffer, sr, 90);
  const { onset, hop } = onsetEnvelope(mono, sr);
  const secondsPerFrame = hop / sr;
  let max = 0;
  for (let i = 0; i < onset.length; i++) max = Math.max(max, onset[i]);
  if (max < 1e-5) return { bpm: 120, confidence: 0, firstBeat: 0 };
  for (let i = 0; i < onset.length; i++) onset[i] /= max;

  const minLag = Math.floor((60 / 200) / secondsPerFrame);
  const maxLag = Math.floor((60 / 55) / secondsPerFrame);
  let bestLag = minLag;
  let bestScore = 0;
  const scores = new Float32Array(maxLag + 2);
  for (let lag = minLag; lag <= maxLag; lag++) {
    let sum = 0;
    const n = onset.length - lag;
    for (let i = 0; i < n; i++) sum += onset[i] * onset[i + lag];
    const score = sum / n;
    scores[lag] = score;
    if (score > bestScore) {
      bestScore = score;
      bestLag = lag;
    }
  }
  // Prefer a musically useful octave (roughly 75-170 bpm).
  const scoreAt = (lag: number) => scores[Math.max(minLag, Math.min(maxLag, Math.round(lag)))] || 0;
  let bpm = 60 / (bestLag * secondsPerFrame);
  if (bpm < 75) {
    // A slower autocorrelation peak is often every 2 beats; halve the lag
    // to recover the beat, not double it.
    const halved = bestLag / 2;
    if (halved >= minLag && scoreAt(halved) > bestScore * 0.55) {
      bestLag = Math.round(halved);
      bestScore = scoreAt(bestLag);
      bpm = 60 / (bestLag * secondsPerFrame);
    }
  } else if (bpm > 170) {
    const doubled = bestLag * 2;
    if (doubled <= maxLag && scoreAt(doubled) > bestScore * 0.6) {
      bestLag = Math.round(doubled);
      bestScore = scoreAt(bestLag);
      bpm = 60 / (bestLag * secondsPerFrame);
    }
  }
  // Parabolic refinement.
  const y0 = scoreAt(bestLag - 1);
  const y1 = scoreAt(bestLag);
  const y2 = scoreAt(bestLag + 1);
  const denom = y0 - 2 * y1 + y2;
  const shift = denom !== 0 ? clamp((0.5 * (y0 - y2)) / denom, -0.5, 0.5) : 0;
  bpm = 60 / ((bestLag + shift) * secondsPerFrame);

  let mean = 0;
  let used = 0;
  for (let lag = minLag; lag <= maxLag; lag++) {
    mean += scores[lag];
    used++;
  }
  mean /= Math.max(1, used);
  const confidence = clamp((bestScore / (mean + 1e-9) - 1) / 6, 0, 1);

  // First significant onset, for beat alignment.
  let firstIdx = 0;
  const threshold = Math.max(0.2, max * 0.35);
  let rawMax = 0;
  for (let i = 0; i < onset.length; i++) {
    rawMax = Math.max(rawMax, onset[i] * max);
  }
  for (let i = 0; i < onset.length; i++) {
    if (onset[i] * max > threshold * rawMax) {
      firstIdx = i;
      break;
    }
  }
  const firstBeat = firstIdx * secondsPerFrame;
  // Normalise bpm into a reasonable 2-decimal number.
  return { bpm: Math.round(bpm * 100) / 100, confidence, firstBeat };
}

const MAJOR = [6.35, 2.23, 3.48, 2.33, 4.38, 4.09, 2.52, 5.19, 2.39, 3.66, 2.29, 2.88];
const MINOR = [6.33, 2.68, 3.52, 5.38, 2.6, 3.53, 2.54, 4.75, 3.98, 2.69, 3.34, 3.17];

function normalise(v: number[]) {
  const sum = v.reduce((a, b) => a + b, 0) || 1;
  return v.map((x) => x / sum);
}

function correlate(a: number[], b: number[]) {
  let sum = 0;
  for (let i = 0; i < 12; i++) sum += a[i] * b[i];
  return sum;
}

export function detectKey(buffer: AudioBuffer): { key: string; confidence: number; chroma: number[] } {
  const sr = 11025;
  const mono = monoExcerpt(buffer, sr, 60);
  const frame = 4096;
  const hop = 4096;
  const chroma = new Float32Array(12);
  const re = new Float32Array(frame);
  const im = new Float32Array(frame);
  const window = new Float32Array(frame);
  for (let i = 0; i < frame; i++) window[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (frame - 1));
  const frames = Math.max(1, Math.floor((mono.length - frame) / hop));
  for (let f = 0; f < frames; f++) {
    const start = f * hop;
    for (let i = 0; i < frame; i++) {
      re[i] = mono[start + i] * window[i];
      im[i] = 0;
    }
    fft(re, im);
    for (let bin = 2; bin < frame / 2; bin++) {
      const hz = (bin * sr) / frame;
      if (hz < 55 || hz > 1800) continue;
      const mag = Math.hypot(re[bin], im[bin]);
      if (mag < 1e-3) continue;
      const midi = 69 + 12 * Math.log2(hz / 440);
      const pc = ((Math.round(midi) % 12) + 12) % 12;
      chroma[pc] += Math.pow(mag, 1.7);
    }
  }
  const sum = chroma.reduce((a, b) => a + b, 0);
  if (sum < 1e-6) return { key: '—', confidence: 0, chroma: Array.from(chroma) };
  const norm = normalise(Array.from(chroma));
  const major = normalise(MAJOR);
  const minor = normalise(MINOR);
  let best = { score: -1, index: 0, mode: 'major' as 'major' | 'minor' };
  for (let root = 0; root < 12; root++) {
    const rotatedMajor = major.map((_, i) => major[(i - root + 12) % 12]);
    const rotatedMinor = minor.map((_, i) => minor[(i - root + 12) % 12]);
    const sMaj = correlate(norm, rotatedMajor);
    const sMin = correlate(norm, rotatedMinor);
    if (sMaj > best.score) best = { score: sMaj, index: root, mode: 'major' };
    if (sMin > best.score) best = { score: sMin, index: root, mode: 'minor' };
  }
  const key = `${KEY_NAMES[best.index]} ${best.mode === 'major' ? 'maj' : 'min'}`;
  const confidence = clamp((best.score - 0.075) / 0.12, 0, 1);
  return { key, confidence, chroma: Array.from(chroma) };
}

export interface Peaks {
  min: Float32Array;
  max: Float32Array;
}

export function computePeaks(buffer: AudioBuffer, buckets = 1200): Peaks {
  const data = buffer.getChannelData(0);
  const second = buffer.numberOfChannels > 1 ? buffer.getChannelData(1) : null;
  const min = new Float32Array(buckets);
  const max = new Float32Array(buckets);
  const step = data.length / buckets;
  for (let i = 0; i < buckets; i++) {
    const start = Math.floor(i * step);
    const end = Math.min(data.length, Math.floor((i + 1) * step));
    let lo = 0;
    let hi = 0;
    for (let j = start; j < end; j += 1) {
      const v = (data[j] + (second ? second[j] : 0)) * (second ? 0.5 : 1);
      if (v < lo) lo = v;
      if (v > hi) hi = v;
    }
    min[i] = lo;
    max[i] = hi;
  }
  return { min, max };
}

export function computeBufferLevels(buffer: AudioBuffer, buckets = 1200): { low: Float32Array; mid: Float32Array; high: Float32Array } {
  const low = new Float32Array(buckets);
  const mid = new Float32Array(buckets);
  const high = new Float32Array(buckets);
  const data = buffer.getChannelData(0);
  const step = data.length / buckets;
  let lp = 0;
  const alphaLow = 0.02;
  for (let i = 0; i < buckets; i++) {
    const start = Math.floor(i * step);
    const end = Math.min(data.length, Math.floor((i + 1) * step));
    let lo = 0;
    let midE = 0;
    let hi = 0;
    let count = 0;
    for (let j = start; j < end; j++) {
      const v = data[j];
      lp += alphaLow * (v - lp);
      lo += Math.abs(lp);
      hi += Math.abs(v - lp);
      midE += Math.abs(v);
      count++;
    }
    low[i] = count ? (lo / count) * 3 : 0;
    mid[i] = count ? midE / count : 0;
    high[i] = count ? (hi / count) * 1.8 : 0;
  }
  return { low, mid, high };
}

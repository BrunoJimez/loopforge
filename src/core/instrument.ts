import type { InstrumentPrediction, LearnedInstrument, TunerReading } from '../types';
import { clamp, hzToNote } from '../util';

/**
 * Lightweight spectral instrument profiler.
 * It does not pretend to be a trained classifier: it maps a stable description
 * of the incoming spectrum to broad instrument families, and can learn the
 * user's own instrument as a custom profile. This makes it useful with any
 * microphone, pickup or audio interface.
 */

export interface SpectralFeatures {
  low: number;
  lowMid: number;
  mid: number;
  high: number;
  centroid: number;
  flatness: number;
  harmonicity: number;
  flux: number;
}

export const FEATURE_LABELS = ['Graves', 'Médio-graves', 'Médios', 'Agudos', 'Centroide', 'Aplanamento', 'Harmonicidade', 'Transientes'];

interface Proto {
  id: string;
  label: string;
  preset: string;
  vector: number[];
}

const PROTOS: Proto[] = [
  { id: 'drums', label: 'Bateria / Percussão', preset: 'drums', vector: [0.62, 0.22, 0.1, 0.06, 0.18, 0.22, 0.3, 0.85] },
  { id: 'bass', label: 'Baixo', preset: 'bass', vector: [0.56, 0.3, 0.1, 0.04, 0.18, 0.12, 0.82, 0.35] },
  { id: 'guitar', label: 'Guitarra', preset: 'guitar', vector: [0.12, 0.3, 0.38, 0.2, 0.45, 0.24, 0.68, 0.5] },
  { id: 'keys', label: 'Teclas / Piano', preset: 'keys', vector: [0.12, 0.25, 0.42, 0.21, 0.5, 0.22, 0.62, 0.45] },
  { id: 'strings', label: 'Cordas', preset: 'strings', vector: [0.08, 0.22, 0.44, 0.26, 0.55, 0.16, 0.82, 0.25] },
  { id: 'brass', label: 'Metais / Sopros', preset: 'brass', vector: [0.08, 0.26, 0.44, 0.22, 0.43, 0.24, 0.72, 0.4] },
  { id: 'voice', label: 'Voz', preset: 'voice', vector: [0.1, 0.31, 0.41, 0.18, 0.4, 0.2, 0.58, 0.52] },
  { id: 'synth', label: 'Synth / Eletrônico', preset: 'synth', vector: [0.2, 0.24, 0.35, 0.21, 0.5, 0.48, 0.55, 0.35] },
];

const WEIGHTS = [1.35, 1.0, 1.1, 0.85, 0.95, 0.9, 1.15, 0.7];

export interface AutoPreset {
  low: number;
  mid: number;
  high: number;
  sendReverb: number;
  sendDelay: number;
  volume: number;
}

export const AUTO_PRESETS: Record<string, AutoPreset> = {
  drums: { low: 2.5, mid: -0.5, high: -1.5, sendReverb: 4, sendDelay: 2, volume: 0.86 },
  bass: { low: 3, mid: 0.5, high: -4, sendReverb: 2, sendDelay: 0, volume: 0.82 },
  guitar: { low: -1, mid: 2, high: 1, sendReverb: 14, sendDelay: 8, volume: 0.78 },
  keys: { low: 0.5, mid: 1, high: 1.5, sendReverb: 18, sendDelay: 9, volume: 0.78 },
  strings: { low: 0, mid: 1, high: 2, sendReverb: 28, sendDelay: 10, volume: 0.75 },
  brass: { low: 0.5, mid: 2, high: 0.5, sendReverb: 12, sendDelay: 4, volume: 0.78 },
  voice: { low: -3, mid: 2, high: 1, sendReverb: 16, sendDelay: 7, volume: 0.82 },
  synth: { low: 1, mid: 1, high: 2, sendReverb: 20, sendDelay: 14, volume: 0.76 },
};

function distanceSimilarity(a: number[], b: number[]) {
  let sum = 0;
  let wsum = 0;
  for (let i = 0; i < a.length; i++) {
    sum += WEIGHTS[i] * (1 - Math.abs(a[i] - b[i]));
    wsum += WEIGHTS[i];
  }
  return clamp(sum / wsum, 0, 1);
}

export function readFeatures(freqDb: Float32Array, time: Float32Array, sampleRate: number): { features: SpectralFeatures; level: number } {
  const n = freqDb.length;
  const bins = n * 2;
  const binHz = sampleRate / bins;
  const power = new Float32Array(n);
  let total = 0;
  let weighted = 0;
  let logSum = 0;
  let count = 0;
  const bands = [0, 0, 0, 0];
  const ranges = [
    [25, 220],
    [220, 600],
    [600, 2600],
    [2600, 9000],
  ];
  for (let i = 1; i < n; i++) {
    const hz = i * binHz;
    const p = Math.pow(10, freqDb[i] / 10);
    power[i] = p;
    if (hz < 20 || hz > 12000) continue;
    total += p;
    weighted += p * hz;
    if (p > 1e-12) {
      logSum += Math.log(p);
      count++;
    }
    for (let b = 0; b < 4; b++) {
      if (hz >= ranges[b][0] && hz < ranges[b][1]) bands[b] += p;
    }
  }
  const safeTotal = total || 1;
  const centroid = clamp(weighted / safeTotal / 8000, 0, 1);
  const flatness = count ? clamp(Math.exp(logSum / count) / (total / count + 1e-12) / 4, 0, 1) : 0;

  let mean = 0;
  for (let i = 0; i < time.length; i++) mean += time[i];
  mean /= time.length;
  let rms = 0;
  let zc = 0;
  let prev = 0;
  for (let i = 0; i < time.length; i++) {
    const v = time[i] - mean;
    rms += v * v;
    if (i > 0 && ((v >= 0 && prev < 0) || (v < 0 && prev >= 0))) zc++;
    prev = v;
  }
  rms = Math.sqrt(rms / time.length);

  let harmonicity = 0;
  if (rms > 0.0015) {
    const maxLag = Math.min(1400, time.length - 1);
    const minLag = 24;
    const corr = new Float32Array(maxLag + 1);
    let maxCorr = 0;
    for (let lag = minLag; lag <= maxLag; lag++) {
      let sum = 0;
      let e1 = 0;
      let e2 = 0;
      for (let i = 0; i < time.length - lag; i += 2) {
        const a = time[i] - mean;
        const b = time[i + lag] - mean;
        sum += a * b;
        e1 += a * a;
        e2 += b * b;
      }
      const c = sum / (Math.sqrt(e1 * e2) + 1e-9);
      corr[lag] = c;
      if (c > maxCorr) maxCorr = c;
    }
    harmonicity = clamp(maxCorr);
  }

  const low = bands[0] / safeTotal;
  const lowMid = bands[1] / safeTotal;
  const mid = bands[2] / safeTotal;
  const high = bands[3] / safeTotal;
  const flux = clamp(Math.abs(zc / time.length) * 8 + (1 - harmonicity) * 0.3, 0, 1);

  return {
    features: {
      low: clamp(low),
      lowMid: clamp(lowMid),
      mid: clamp(mid),
      high: clamp(high),
      centroid,
      flatness,
      harmonicity,
      flux,
    },
    level: rms,
  };
}

export class InstrumentProfiler {
  private smoothed: number[] | null = null;
  private history: number[][] = [];
  candidates: InstrumentPrediction[] = [];
  current: InstrumentPrediction | null = null;
  tuner: TunerReading | null = null;
  learned: LearnedInstrument[] = [];
  level = 0;

  constructor() {
    try {
      const storage = localStorage.getItem('loopforge.instruments');
      if (storage) this.learned = JSON.parse(storage);
    } catch {
      this.learned = [];
    }
  }

  addLearned(label: string) {
    if (!this.smoothed) return null;
    const item: LearnedInstrument = { label: label.trim().slice(0, 32), proto: this.smoothed.slice(), createdAt: Date.now() };
    this.learned = [...this.learned.filter((x) => x.label !== item.label), item].slice(-12);
    localStorage.setItem('loopforge.instruments', JSON.stringify(this.learned));
    return item;
  }

  removeLearned(label: string) {
    this.learned = this.learned.filter((x) => x.label !== label);
    localStorage.setItem('loopforge.instruments', JSON.stringify(this.learned));
  }

  reset() {
    this.smoothed = null;
    this.history = [];
    this.current = null;
    this.candidates = [];
    this.tuner = null;
  }

  analyse(freqDb: Float32Array, time: Float32Array, sampleRate: number) {
    const { features, level } = readFeatures(freqDb, time, sampleRate);
    this.level = level;
    const vector = [
      features.low,
      features.lowMid,
      features.mid,
      features.high,
      features.centroid,
      features.flatness,
      features.harmonicity,
      features.flux,
    ];
    if (!this.smoothed) this.smoothed = vector;
    else for (let i = 0; i < vector.length; i++) this.smoothed[i] = this.smoothed[i] * 0.78 + vector[i] * 0.22;

    this.history.push(vector);
    if (this.history.length > 12) this.history.shift();

    const active = level > 0.0022;
    this.tuner = active ? detectPitch(time, sampleRate) : null;
    if (!active) {
      this.candidates = [];
      this.current = null;
      return;
    }

    const scored: InstrumentPrediction[] = PROTOS.map((proto) => {
      const sim = distanceSimilarity(this.smoothed!, proto.vector);
      return { id: proto.id, label: proto.label, confidence: sim, presetKey: proto.preset };
    });

    for (const learned of this.learned) {
      const sim = distanceSimilarity(this.smoothed!, learned.proto);
      scored.push({ id: `learned:${learned.label}`, label: learned.label, confidence: sim, presetKey: 'custom' });
    }

    // Softmax over similarities so the UI shows a meaningful lead.
    const temp = 0.055;
    const exps = scored.map((s) => Math.exp((s.confidence - 1) / temp));
    const sum = exps.reduce((a, b) => a + b, 0) || 1;
    const calibrated = scored
      .map((s, i) => ({ ...s, confidence: clamp(exps[i] / sum) }))
      .sort((a, b) => b.confidence - a.confidence);

    // Blend with previous read for steadier labels.
    if (this.current) {
      const prev = calibrated.find((c) => c.id === this.current!.id);
      if (prev && prev.confidence < 0.65) {
        prev.confidence = clamp(prev.confidence * 0.7 + this.current.confidence * 0.3);
      }
    }
    this.candidates = calibrated.slice(0, 3);
    this.current = this.candidates[0];
  }
}

export function detectPitch(time: Float32Array, sampleRate: number): TunerReading | null {
  const n = Math.min(time.length, 4096);
  let mean = 0;
  for (let i = 0; i < n; i++) mean += time[i];
  mean /= n;
  let rms = 0;
  for (let i = 0; i < n; i++) {
    const v = time[i] - mean;
    rms += v * v;
  }
  rms = Math.sqrt(rms / n);
  if (rms < 0.006) return null;

  const minLag = Math.floor(sampleRate / 1400);
  const maxLag = Math.floor(sampleRate / 55);
  let bestLag = -1;
  let bestCorr = 0;
  let lastCorr = 0;
  let rising = false;
  const corrs = new Float32Array(maxLag + 2);
  for (let lag = minLag; lag <= maxLag; lag++) {
    let sum = 0;
    let e1 = 0;
    let e2 = 0;
    for (let i = 0; i < n - lag; i += 2) {
      const a = time[i] - mean;
      const b = time[i + lag] - mean;
      sum += a * b;
      e1 += a * a;
      e2 += b * b;
    }
    const c = sum / (Math.sqrt(e1 * e2) + 1e-9);
    corrs[lag] = c;
    if (c > lastCorr) rising = true;
    else if (rising && c > 0.55 && c > bestCorr) {
      bestCorr = c;
      bestLag = lag - 1;
      rising = false;
    }
    lastCorr = c;
  }
  if (bestLag < 0 || bestCorr < 0.55) {
    // fallback to the global maximum
    for (let lag = minLag; lag <= maxLag; lag++) {
      if (corrs[lag] > bestCorr) {
        bestCorr = corrs[lag];
        bestLag = lag;
      }
    }
  }
  if (bestLag < 0 || bestCorr < 0.5) return null;

  const y0 = corrs[Math.max(minLag, bestLag - 1)];
  const y1 = corrs[bestLag];
  const y2 = corrs[Math.min(maxLag, bestLag + 1)];
  const denom = y0 - 2 * y1 + y2;
  const shift = denom !== 0 ? clamp((0.5 * (y0 - y2)) / denom, -0.5, 0.5) : 0;
  const hz = sampleRate / (bestLag + shift);
  const reading = hzToNote(hz);
  if (!reading) return null;
  return { hz: Math.round(hz * 10) / 10, note: reading.note, cents: reading.cents, midi: reading.midi };
}

export function presetFor(key: string): AutoPreset | null {
  return AUTO_PRESETS[key] || null;
}

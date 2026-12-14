/**
 * Phase alignment for patterns captured from Strudel into the loop table.
 *
 * A Strudel pattern repeats every cycle (4 beats). When its audio is recorded
 * into a LoopForge track the capture can start at any point of that cycle, so
 * the loop would be a rotated version of the groove. These helpers build an
 * onset fingerprint of the pattern and correlate it with the recorded audio
 * to recover the rotation to apply.
 */

export interface OnsetGrid {
  resolution: number;
  /** Normalised onset strength per cycle position. */
  onsets: Float32Array;
}

function normalize(vector: Float32Array): Float32Array {
  let sum = 0;
  for (let i = 0; i < vector.length; i++) sum += vector[i] * vector[i];
  const norm = Math.sqrt(sum) || 1;
  for (let i = 0; i < vector.length; i++) vector[i] /= norm;
  return vector;
}

function blur(vector: Float32Array, radius: number): Float32Array {
  if (radius <= 0) return vector;
  const size = vector.length;
  const out = new Float32Array(size);
  for (let i = 0; i < size; i++) {
    let sum = 0;
    for (let d = -radius; d <= radius; d++) sum += vector[(i + d + size) % size];
    out[i] = sum;
  }
  return out;
}

/**
 * Onset fingerprint from the events of one pattern cycle. Accepts a Strudel
 * pattern (anything with queryArc) and returns null when it has no timed
 * events (continuous signals, for example).
 */
export function patternOnsets(pattern: any, resolution = 96): OnsetGrid | null {
  if (!pattern || typeof pattern.queryArc !== 'function') return null;
  let haps: any[] = [];
  try {
    haps = pattern.queryArc(0, 1) ?? [];
  } catch {
    return null;
  }
  const vector = new Float32Array(resolution);
  let count = 0;
  for (const hap of haps) {
    const whole = hap?.whole ?? hap?.part;
    const begin = whole?.begin?.valueOf?.();
    if (begin == null || !Number.isFinite(begin)) continue;
    const frac = ((begin % 1) + 1) % 1;
    const bin = Math.min(resolution - 1, Math.floor(frac * resolution));
    vector[bin] += 1;
    count++;
  }
  if (!count) return null;
  return { resolution, onsets: normalize(blur(vector, 1)) };
}

/**
 * Estimates how far (in cycles, 0..1) the captured audio must be rotated left
 * so the pattern downbeat lands at the start of the buffer. Returns 0 when the
 * correlation is too weak to trust.
 */
export function estimateCycleShift(
  channels: Float32Array[],
  frames: number,
  sampleRate: number,
  expected: OnsetGrid,
  bpm: number,
): number {
  if (!channels.length || frames <= 0 || sampleRate <= 0 || bpm <= 0) return 0;
  const resolution = expected.resolution;
  const cycleFrames = (60 / bpm) * 4 * sampleRate;
  if (!Number.isFinite(cycleFrames) || cycleFrames <= 0) return 0;

  const left = channels[0];
  const right = channels[1] ?? channels[0];
  const energy = new Float32Array(resolution);
  const counts = new Float32Array(resolution);
  const step = Math.max(1, Math.floor(cycleFrames / 480));
  for (let i = 0; i < frames; i += step) {
    const position = ((i / cycleFrames) % 1 + 1) % 1;
    const bin = Math.min(resolution - 1, Math.floor(position * resolution));
    const l = left[i] || 0;
    const r = right[i] || 0;
    energy[bin] += l * l + r * r;
    counts[bin] += 1;
  }
  for (let b = 0; b < resolution; b++) energy[b] = counts[b] ? Math.sqrt(energy[b] / counts[b]) : 0;

  const onset = new Float32Array(resolution);
  for (let b = 0; b < resolution; b++) {
    onset[b] = Math.max(0, energy[b] - energy[(b - 1 + resolution) % resolution]);
  }
  normalize(blur(onset, 1));

  let best = -1;
  let bestK = 0;
  for (let k = 0; k < resolution; k++) {
    let sum = 0;
    for (let b = 0; b < resolution; b++) sum += expected.onsets[b] * onset[(b + k) % resolution];
    if (sum > best) {
      best = sum;
      bestK = k;
    }
  }
  if (best < 0.18) return 0;
  let cycles = bestK / resolution;
  if (cycles > 0.5) cycles -= 1;
  return cycles;
}

/**
 * LoopForge vocal processor.
 *
 * Runs inside an AudioWorklet. It detects the sung pitch with a decimated
 * normalized autocorrelation (about 43 ms window), snaps it to the selected
 * scale and shifts the voice with a two-tap granular pitch shifter. The two
 * taps are windowed with sin² so their sum stays constant while the delay
 * sweeps.
 *
 * Messages in:  { type: 'config', amount, speedMs, root, scale }
 * Messages out: { type: 'ready' }
 *               { type: 'pitch', hz, midi, note, cents, target, targetNote, confidence }
 */

const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

const SCALES = {
  chromatic: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  major: [0, 2, 4, 5, 7, 9, 11],
  minor: [0, 2, 3, 5, 7, 8, 10],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  phrygian: [0, 1, 3, 5, 7, 8, 10],
  pentatonic: [0, 3, 5, 7, 10],
};

class LoopForgeAutotune extends AudioWorkletProcessor {
  constructor() {
    super();
    this.sampleRate = sampleRate;
    this.amount = 0.35;
    this.speedMs = 32;
    this.root = 9;
    this.scale = 'minor';
    this.scalePcs = this.buildScale();

    // Granular shifter state.
    this.ratio = 1;
    this.targetRatio = 1;
    this.wet = 0;
    this.phase = 0;
    this.grain = Math.max(1024, Math.round(0.048 * this.sampleRate));
    this.ringSize = 1 << 15;
    this.rings = [new Float32Array(this.ringSize), new Float32Array(this.ringSize)];
    this.ringWrite = 0;

    // Pitch analysis state.
    this.windowSize = 2048;
    this.decim = 4;
    this.analysis = new Float32Array(this.windowSize);
    this.analysisWrite = 0;
    this.hop = 512;
    this.hopCount = 0;
    this.pitch = null;
    this.pitchSentAt = 0;
    this.window = new Float32Array(this.windowSize);
    this.decimated = new Float32Array(Math.floor(this.windowSize / this.decim));
    this.corr = new Float32Array(400);

    this.port.onmessage = (event) => {
      const data = event.data || {};
      if (data.type !== 'config') return;
      if (typeof data.amount === 'number') this.amount = Math.max(0, Math.min(1, data.amount));
      if (typeof data.speedMs === 'number') this.speedMs = Math.max(1, Math.min(200, data.speedMs));
      if (typeof data.root === 'number') this.root = ((Math.round(data.root) % 12) + 12) % 12;
      if (typeof data.scale === 'string' && SCALES[data.scale]) this.scale = data.scale;
      this.scalePcs = this.buildScale();
      this.port.postMessage({
        type: 'config',
        amount: this.amount,
        speedMs: this.speedMs,
        root: this.root,
        scale: this.scale,
      });
    };

    this.port.postMessage({ type: 'ready' });
  }

  buildScale() {
    const intervals = SCALES[this.scale] || SCALES.minor;
    return intervals.map((interval) => (this.root + interval) % 12);
  }

  pushAnalysis(sample) {
    this.analysis[this.analysisWrite] = sample;
    this.analysisWrite = (this.analysisWrite + 1) % this.windowSize;
  }

  copyWindow() {
    const n = this.windowSize;
    const out = this.window;
    let index = this.analysisWrite;
    for (let i = 0; i < n; i++) {
      out[i] = this.analysis[index];
      index = (index + 1) % n;
    }
    return out;
  }

  detectPitch() {
    const full = this.copyWindow();
    const decim = this.decim;
    const n = this.decimated.length;
    const x = this.decimated;
    let mean = 0;
    for (let i = 0; i < n; i++) {
      let sum = 0;
      for (let j = 0; j < decim; j++) sum += full[i * decim + j];
      x[i] = sum / decim;
      mean += x[i];
    }
    mean /= n;

    let energy = 0;
    for (let i = 0; i < n; i++) {
      x[i] -= mean;
      energy += x[i] * x[i];
    }
    if (Math.sqrt(energy / n) < 0.0035) return null;

    // Prefix energy so every lag can be normalized in O(1).
    const prefix = new Float32Array(n + 1);
    for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + x[i] * x[i];

    const dsr = this.sampleRate / decim;
    const minLag = Math.max(6, Math.floor(dsr / 1000));
    const maxLag = Math.min(n - 8, Math.floor(dsr / 65));
    const corr = this.corr;
    let bestLag = -1;
    let best = 0;
    for (let lag = minLag; lag <= maxLag; lag++) {
      let sum = 0;
      const limit = n - lag;
      for (let i = 0; i < limit; i++) sum += x[i] * x[i + lag];
      const e1 = prefix[limit] || 1e-9;
      const e2 = prefix[n] - prefix[lag] || 1e-9;
      const r = sum / Math.sqrt(e1 * e2);
      corr[lag] = r;
      if (r > best) {
        best = r;
        bestLag = lag;
      }
    }
    if (bestLag < 0 || best < 0.5) return null;

    // Parabolic interpolation around the winning lag.
    let refined = bestLag;
    const r0 = corr[bestLag - 1] || 0;
    const r1 = best;
    const r2 = corr[bestLag + 1] || 0;
    const denom = r0 - 2 * r1 + r2;
    if (Math.abs(denom) > 1e-6) {
      refined += (0.5 * (r0 - r2)) / denom;
    }
    const hz = dsr / refined;
    if (!Number.isFinite(hz) || hz < 60 || hz > 1100) return null;
    const midi = 69 + 12 * Math.log2(hz / 440);
    return { hz, midi, confidence: best };
  }

  quantize(midi) {
    const pc = (m) => ((Math.round(m) % 12) + 12) % 12;
    const base = Math.round(midi);
    let bestNote = base;
    let bestDistance = Infinity;
    for (let offset = -4; offset <= 4; offset++) {
      const candidate = base + offset;
      if (!this.scalePcs.includes(pc(candidate))) continue;
      const distance = Math.abs(candidate - midi);
      if (distance < bestDistance) {
        bestDistance = distance;
        bestNote = candidate;
      }
    }
    return Number.isFinite(bestDistance) ? bestNote : base;
  }

  updatePitch() {
    const detected = this.detectPitch();
    this.pitch = detected;
    if (!detected) {
      this.targetRatio = 1;
      return;
    }
    if (this.amount <= 0.001) {
      this.targetRatio = 1;
      return;
    }
    const targetNote = this.quantize(detected.midi);
    const cents = (detected.midi - targetNote) * 100;
    if (Math.abs(cents) < 7) {
      this.targetRatio = 1;
      return;
    }
    const correction = Math.pow(2, (targetNote - detected.midi) / 12);
    this.targetRatio = 1 + (correction - 1) * this.amount;
  }

  readTap(ring, delay, write) {
    const size = this.ringSize;
    let pos = write - delay;
    while (pos < 0) pos += size;
    const i0 = Math.floor(pos);
    const i1 = (i0 + 1) % size;
    const frac = pos - i0;
    return ring[i0] * (1 - frac) + ring[i1] * frac;
  }

  process(inputs, outputs) {
    const input = inputs[0];
    const output = outputs[0];
    if (!output || !output.length) return true;
    const frames = output[0].length;
    const source = input && input.length ? input : null;
    const channels = Math.max(1, source ? source.length : 1);
    const targetWet = this.amount > 0.001 ? 1 : 0;
    const hopSeconds = this.hop / this.sampleRate;
    const speed = Math.max(0.004, this.speedMs / 1000);
    const smoothing = 1 - Math.exp(-hopSeconds / speed);

    for (let i = 0; i < frames; i++) {
      let mono = 0;
      for (let ch = 0; ch < channels; ch++) {
        const sample = source ? source[ch][i] || 0 : 0;
        mono += sample / channels;
        this.rings[Math.min(ch, 1)][this.ringWrite] = sample;
      }
      if (channels === 1) this.rings[1][this.ringWrite] = mono;
      this.pushAnalysis(mono);
      this.hopCount++;
      if (this.hopCount >= this.hop) {
        this.hopCount = 0;
        this.updatePitch();
        this.ratio += (this.targetRatio - this.ratio) * smoothing;
        const now = currentTime * 1000;
        if (this.pitch && now - this.pitchSentAt > 90) {
          this.pitchSentAt = now;
          const target = this.pitch ? this.quantize(this.pitch.midi) : null;
          const targetNote =
            target != null ? `${NOTE_NAMES[((target % 12) + 12) % 12]}${Math.floor(target / 12) - 1}` : '';
          this.port.postMessage({
            type: 'pitch',
            hz: this.pitch.hz,
            midi: this.pitch.midi,
            note: `${NOTE_NAMES[((Math.round(this.pitch.midi) % 12) + 12) % 12]}${Math.floor(Math.round(this.pitch.midi) / 12) - 1}`,
            cents: target != null ? Math.round((this.pitch.midi - target) * 100) : 0,
            target,
            targetNote,
            confidence: this.pitch.confidence,
          });
        }
      }

      this.wet += (targetWet - this.wet) * 0.0018;
      if (this.wet < 0.0005) this.wet = 0;

      const dryL = source ? source[0][i] || 0 : 0;
      const dryR = source && source[1] ? source[1][i] || 0 : dryL;
      let outL = dryL;
      let outR = dryR;

      if (this.wet > 0.0005) {
        const phaseA = this.phase;
        const phaseB = (phaseA + 0.5) % 1;
        const delayA = 2 + phaseA * (this.grain - 4);
        const delayB = 2 + phaseB * (this.grain - 4);
        let wA = Math.sin(Math.PI * phaseA);
        let wB = Math.sin(Math.PI * phaseB);
        wA *= wA;
        wB *= wB;
        const wetL =
          this.readTap(this.rings[0], delayA, this.ringWrite) * wA +
          this.readTap(this.rings[0], delayB, this.ringWrite) * wB;
        const wetR =
          this.readTap(this.rings[1], delayA, this.ringWrite) * wA +
          this.readTap(this.rings[1], delayB, this.ringWrite) * wB;
        const mix = this.wet;
        outL = dryL * (1 - mix) + wetL * mix;
        outR = dryR * (1 - mix) + wetR * mix;
      }

      output[0][i] = outL;
      if (output[1]) output[1][i] = outR;

      this.ringWrite = (this.ringWrite + 1) % this.ringSize;
      const step = (1 - this.ratio) / this.grain;
      this.phase = (this.phase + step + 1) % 1;
    }

    return true;
  }
}

registerProcessor('loopforge-autotune', LoopForgeAutotune);

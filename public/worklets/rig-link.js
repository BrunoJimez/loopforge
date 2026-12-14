/**
 * LoopForge rig link input.
 *
 * Receives interleaved stereo Int16 PCM from RigForge over the bridge,
 * resamples it to the audio context rate when needed and feeds a ring
 * buffer. The buffer fill is reported to the main thread so recordings can
 * be shifted back by the link latency (see Engine.toLoopBuffer).
 */
class RigLinkProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.capacity = Math.ceil(sampleRate * 2);
    this.left = new Float32Array(this.capacity);
    this.right = new Float32Array(this.capacity);
    this.read = 0;
    this.write = 0;
    this.available = 0;
    this.pos = 0;
    this.target = Math.round(sampleRate * 0.045);
    this.maxFill = Math.round(sampleRate * 0.35);
    this.primed = false;
    this.lastPost = 0;
    this.framesIn = 0;
    this.underruns = 0;
    this.recentPeak = 0;
    this.port.onmessage = (event) => this.handle(event.data || {});
  }

  handle(msg) {
    switch (msg.type) {
      case 'pcm':
        this.push(msg);
        break;
      case 'target':
        this.target = Math.max(128, Math.round((Number(msg.seconds) || 0.045) * sampleRate));
        break;
      case 'reset':
        this.read = this.write = this.available = 0;
        this.pos = 0;
        this.primed = false;
        break;
    }
  }

  push(msg) {
    const frames = Number(msg.frames) | 0;
    if (!frames || !msg.buffer) return;
    const pcm = new Int16Array(msg.buffer);
    if (pcm.length < frames * 2) return;
    const srcRate = Math.max(8000, Number(msg.sampleRate) || sampleRate);
    const step = srcRate / sampleRate;
    let pos = this.pos;
    while (pos < frames) {
      const i0 = Math.floor(pos);
      const i1 = Math.min(i0 + 1, frames - 1);
      const f = pos - i0;
      const l0 = pcm[i0 * 2] / 32768;
      const r0 = pcm[i0 * 2 + 1] / 32768;
      const l1 = pcm[i1 * 2] / 32768;
      const r1 = pcm[i1 * 2 + 1] / 32768;
      this.writeSample(l0 + (l1 - l0) * f, r0 + (r1 - r0) * f);
      pos += step;
    }
    this.pos = Math.max(0, pos - frames);
    this.framesIn += frames;
  }

  writeSample(l, r) {
    const a = Math.abs(l) > Math.abs(r) ? Math.abs(l) : Math.abs(r);
    if (a > this.recentPeak) this.recentPeak = a;
    if (this.available >= this.maxFill) {
      // The link delivered more than the jitter buffer needs: drop the oldest
      // audio so latency stays bounded instead of growing without limit.
      this.read = (this.read + 1) % this.capacity;
      this.available--;
    }
    this.left[this.write] = l;
    this.right[this.write] = r;
    this.write = (this.write + 1) % this.capacity;
    if (this.available < this.capacity) this.available++;
    else this.read = (this.read + 1) % this.capacity;
  }

  process(_inputs, outputs) {
    const out = outputs[0];
    if (!out || !out.length) return true;
    const left = out[0];
    const right = out[1] || null;

    if (!this.primed) {
      if (this.available >= this.target) this.primed = true;
      else {
        left.fill(0);
        right?.fill(0);
        return true;
      }
    }

    for (let i = 0; i < left.length; i++) {
      if (this.available <= 0) {
        // Starved: prime again before resuming to avoid crackle.
        this.primed = false;
        this.underruns++;
        left[i] = 0;
        if (right) right[i] = 0;
        continue;
      }
      left[i] = this.left[this.read];
      if (right) right[i] = this.right[this.read];
      this.read = (this.read + 1) % this.capacity;
      this.available--;
    }

    if (currentTime - this.lastPost > 0.2) {
      this.lastPost = currentTime;
      this.port.postMessage({
        type: 'latency',
        seconds: this.available / sampleRate,
        frames: this.available,
        targetFrames: this.target,
        underruns: this.underruns,
        received: this.framesIn,
        peak: this.recentPeak,
      });
      this.recentPeak = 0;
    }
    return true;
  }
}

registerProcessor('rig-link', RigLinkProcessor);

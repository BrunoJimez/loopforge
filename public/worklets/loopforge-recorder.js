/**
 * LoopForge recorder worklet.
 * Records exact frame ranges into memory, then posts the result to the main
 * thread. Used both for loop tracks (scheduled, quantized) and for capturing
 * the master performance output.
 */
class LoopForgeRecorder extends AudioWorkletProcessor {
  constructor() {
    super();
    this.state = 'idle'; // idle | armed | recording
    this.frame = 0;
    this.startFrame = 0;
    this.lengthFrames = 0;
    this.recorded = 0;
    this.channels = 2;
    this.buffers = null;
    this.peak = 0;
    this.capture = false;
    this.capturePeak = 0;
    this.chunkFrames = 0;
    this.chunkBuffers = null;
    this.chunkRecorded = 0;
    this.port.onmessage = (event) => this.handle(event.data || {});
  }

  reset() {
    this.state = 'idle';
    this.recorded = 0;
    this.buffers = null;
    this.peak = 0;
  }

  handle(msg) {
    switch (msg.type) {
      case 'arm': {
        const delay = Math.max(0, Number(msg.delaySeconds) || 0);
        const length = Math.max(1, Math.round(Number(msg.lengthFrames) || 1));
        const channels = Math.min(2, Math.max(1, Number(msg.channels) || 1));
        this.channels = channels;
        this.lengthFrames = length;
        this.recorded = 0;
        this.peak = 0;
        this.buffers = Array.from({ length: channels }, () => new Float32Array(length));
        this.startFrame = this.frame + Math.round(delay * sampleRate);
        this.state = 'armed';
        break;
      }
      case 'stop': {
        if (this.state === 'recording' || this.state === 'armed') this.finish();
        break;
      }
      case 'cancel': {
        this.reset();
        break;
      }
      case 'startCapture': {
        this.channels = Math.min(2, Math.max(1, Number(msg.channels) || 2));
        this.chunkFrames = Math.max(1024, Math.round((Number(msg.chunkSeconds) || 5) * sampleRate));
        this.capture = true;
        this.capturePeak = 0;
        this.newChunk();
        break;
      }
      case 'stopCapture': {
        if (this.capture) {
          this.capture = false;
          if (this.chunkRecorded > 0) this.flushChunk();
          this.port.postMessage({ type: 'captureDone', peak: this.capturePeak });
          this.chunkBuffers = null;
          this.chunkRecorded = 0;
        }
        break;
      }
    }
  }

  newChunk() {
    this.chunkBuffers = Array.from({ length: this.channels }, () => new Float32Array(this.chunkFrames));
    this.chunkRecorded = 0;
  }

  flushChunk() {
    if (!this.chunkBuffers || this.chunkRecorded <= 0) return;
    const payload = this.chunkBuffers.map((buf) => buf.slice(0, this.chunkRecorded).buffer);
    this.port.postMessage(
      { type: 'chunk', frames: this.chunkRecorded, channels: payload },
      payload,
    );
    this.newChunk();
  }

  finish() {
    if (!this.buffers) return this.reset();
    const used = Math.max(0, this.recorded);
    const payload = this.buffers.map((buf) => buf.slice(0, used).buffer);
    this.port.postMessage(
      {
        type: 'done',
        frames: used,
        channels: payload,
        peak: this.peak,
      },
      payload,
    );
    this.reset();
  }

  process(inputs) {
    const input = inputs[0];
    const frames = input && input.length ? input[0].length : 128;

    if (this.state === 'armed' && this.frame >= this.startFrame) {
      this.state = 'recording';
    }

    if (this.state === 'recording') {
      const remaining = this.lengthFrames - this.recorded;
      const n = Math.min(remaining, frames);
      const src = input && input.length ? input : null;
      for (let ch = 0; ch < this.channels; ch++) {
        const dst = this.buffers[ch];
        const sourceCh = src ? src[Math.min(ch, src.length - 1)] : null;
        if (sourceCh) {
          for (let i = 0; i < n; i++) {
            const v = sourceCh[i];
            dst[this.recorded + i] = v;
            const a = Math.abs(v);
            if (a > this.peak) this.peak = a;
          }
        }
      }
      this.recorded += n;
      if (this.recorded >= this.lengthFrames) this.finish();
    }

    if (this.capture) {
      const src = input && input.length ? input : null;
      let offset = 0;
      while (offset < frames) {
        const n = Math.min(frames - offset, this.chunkFrames - this.chunkRecorded);
        for (let ch = 0; ch < this.channels; ch++) {
          const dst = this.chunkBuffers[ch];
          const sourceCh = src ? src[Math.min(ch, src.length - 1)] : null;
          const base = this.chunkRecorded;
          if (sourceCh) {
            for (let i = 0; i < n; i++) {
              const v = sourceCh[offset + i];
              dst[base + i] = v;
              const a = Math.abs(v);
              if (a > this.capturePeak) this.capturePeak = a;
            }
          }
        }
        this.chunkRecorded += n;
        offset += n;
        if (this.chunkRecorded >= this.chunkFrames) this.flushChunk();
      }
    }

    this.frame += frames;
    return true;
  }
}

registerProcessor('loopforge-recorder', LoopForgeRecorder);

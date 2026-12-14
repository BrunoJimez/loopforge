export interface RecordedAudio {
  channels: Float32Array[];
  frames: number;
  sampleRate: number;
  peak: number;
}

export class RecorderNode {
  node: AudioWorkletNode;
  private sink: GainNode;
  private pending: ((value: RecordedAudio) => void) | null = null;
  private reject: ((reason?: unknown) => void) | null = null;
  private chunks: Float32Array[][];
  private capturedFrames = 0;
  private capturePeak = 0;
  private capturing = false;
  private captureDone: ((audio: RecordedAudio) => void) | null = null;
  private maxFrames: number;

  constructor(ctx: AudioContext, source: AudioNode, maxSeconds = 600) {
    this.node = new AudioWorkletNode(ctx, 'loopforge-recorder', {
      numberOfInputs: 1,
      numberOfOutputs: 1,
      outputChannelCount: [1],
      channelCount: 2,
      channelCountMode: 'explicit',
    });
    this.sink = ctx.createGain();
    this.sink.gain.value = 0;
    this.node.connect(this.sink).connect(ctx.destination);
    source.connect(this.node);
    this.chunks = [];
    this.maxFrames = Math.floor(maxSeconds * ctx.sampleRate);
    this.node.port.onmessage = (event) => this.onMessage(event.data || {});
  }

  private onMessage(msg: any) {
    if (msg.type === 'done') {
      const channels = (msg.channels as ArrayBuffer[]).map((b) => new Float32Array(b));
      const resolve = this.pending;
      this.pending = null;
      this.reject = null;
      resolve?.({
        channels,
        frames: msg.frames,
        sampleRate: (this.node.context as AudioContext).sampleRate,
        peak: msg.peak,
      });
    } else if (msg.type === 'chunk') {
      const chans = (msg.channels as ArrayBuffer[]).map((b) => new Float32Array(b));
      this.chunks.push(chans);
      this.capturedFrames += msg.frames;
      if (this.capturedFrames >= this.maxFrames) this.stopCapture();
    } else if (msg.type === 'captureDone') {
      this.capturePeak = Math.max(this.capturePeak, msg.peak || 0);
      this.capturing = false;
      const channels: Float32Array[] = [];
      const channelCount = this.chunks[0]?.length ?? 2;
      for (let c = 0; c < channelCount; c++) {
        const out = new Float32Array(this.capturedFrames);
        let offset = 0;
        for (const chunk of this.chunks) {
          const src = chunk[c] || chunk[0];
          out.set(src, offset);
          offset += src.length;
        }
        channels.push(out);
      }
      this.chunks = [];
      const done = this.captureDone;
      this.captureDone = null;
      done?.({
        channels,
        frames: this.capturedFrames,
        sampleRate: (this.node.context as AudioContext).sampleRate,
        peak: this.capturePeak,
      });
      this.capturedFrames = 0;
    }
  }

  arm(delaySeconds: number, lengthSeconds: number, channels = 2): Promise<RecordedAudio> {
    if (this.pending) this.cancel();
    const ctx = this.node.context as AudioContext;
    return new Promise<RecordedAudio>((resolve, reject) => {
      this.pending = resolve;
      this.reject = reject;
      this.node.port.postMessage({
        type: 'arm',
        delaySeconds,
        lengthFrames: Math.max(1, Math.round(lengthSeconds * ctx.sampleRate)),
        channels,
      });
    });
  }

  cancel() {
    this.node.port.postMessage({ type: 'cancel' });
    this.pending = null;
    this.reject?.(new Error('Recording cancelled'));
    this.reject = null;
  }

  startCapture(): void {
    if (this.capturing) return;
    this.chunks = [];
    this.capturedFrames = 0;
    this.capturePeak = 0;
    this.capturing = true;
    this.node.port.postMessage({ type: 'startCapture', channels: 2, chunkSeconds: 5 });
  }

  stopCapture(): Promise<RecordedAudio> {
    if (!this.capturing) return Promise.resolve({ channels: [], frames: 0, sampleRate: 48000, peak: 0 });
    return new Promise((resolve) => {
      this.captureDone = resolve;
      this.node.port.postMessage({ type: 'stopCapture' });
    });
  }
}

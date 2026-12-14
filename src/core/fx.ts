import { clamp } from '../util';

export function makeReverbImpulse(ctx: AudioContext, seconds = 2.8, decay = 2.4) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const impulse = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) {
      const t = i / length;
      const early = i < rate * 0.09 ? 0.36 * Math.exp(-i / (rate * 0.014)) : 0;
      data[i] = ((Math.random() * 2 - 1) * Math.pow(1 - t, decay) + early) * 0.85;
    }
  }
  return impulse;
}

export function createDriveCurve(amount = 1.6) {
  const samples = 1024;
  const curve = new Float32Array(samples);
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / samples - 1;
    curve[i] = Math.tanh(x * amount);
  }
  return curve;
}

export class SharedFX {
  ctx: AudioContext;
  masterIn: GainNode;
  masterOut: GainNode;
  reverbInput: GainNode;
  delayInput: GainNode;
  reverbWet: GainNode;
  delayWet: GainNode;
  reverb: ConvolverNode;
  delay: DelayNode;
  delayFeedback: GainNode;
  delayTone: BiquadFilterNode;
  delayLevel: GainNode;

  constructor(ctx: AudioContext, destination: AudioNode) {
    this.ctx = ctx;
    this.masterIn = ctx.createGain();
    this.masterOut = ctx.createGain();
    this.masterOut.gain.value = 1;

    this.reverbInput = ctx.createGain();
    this.delayInput = ctx.createGain();
    this.reverbWet = ctx.createGain();
    this.delayWet = ctx.createGain();
    this.reverbWet.gain.value = 0.22;
    this.delayWet.gain.value = 0.18;

    this.reverb = ctx.createConvolver();
    this.reverb.buffer = makeReverbImpulse(ctx);
    this.reverb.normalize = true;

    this.delay = ctx.createDelay(2);
    this.delay.delayTime.value = 0.375;
    this.delayFeedback = ctx.createGain();
    this.delayFeedback.gain.value = 0.38;
    this.delayTone = ctx.createBiquadFilter();
    this.delayTone.type = 'lowpass';
    this.delayTone.frequency.value = 4200;
    this.delayLevel = ctx.createGain();
    this.delayLevel.gain.value = 1;

    this.reverbInput.connect(this.reverb);
    this.reverb.connect(this.reverbWet).connect(this.masterIn);

    this.delayInput.connect(this.delay);
    this.delay.connect(this.delayLevel).connect(this.delayWet).connect(this.masterIn);
    this.delay.connect(this.delayTone).connect(this.delayFeedback).connect(this.delay);

    this.masterIn.connect(this.masterOut).connect(destination);
    this.setBpm(120);
  }

  setBpm(bpm: number) {
    const beat = 60 / clamp(bpm, 40, 300);
    this.delay.delayTime.setTargetAtTime(Math.min(1.8, beat * 0.75), this.ctx.currentTime, 0.05);
  }

  setReverb(amount: number) {
    this.reverbWet.gain.setTargetAtTime(clamp(amount) * 0.65, this.ctx.currentTime, 0.05);
  }

  setDelay(amount: number) {
    this.delayWet.gain.setTargetAtTime(clamp(amount) * 0.55, this.ctx.currentTime, 0.05);
  }

  delaySend(node: AudioNode, amount: number) {
    const gain = this.ctx.createGain();
    gain.gain.value = clamp(amount);
    node.connect(gain).connect(this.delayInput);
    return gain;
  }

  reverbSend(node: AudioNode, amount: number) {
    const gain = this.ctx.createGain();
    gain.gain.value = clamp(amount);
    node.connect(gain).connect(this.reverbInput);
    return gain;
  }
}

export interface MasterMeters {
  peak: number;
  reduction: number;
}

export class MasterChain {
  ctx: AudioContext;
  input: GainNode;
  driveDry: GainNode;
  driveWet: GainNode;
  shaper: WaveShaperNode;
  filter: BiquadFilterNode;
  glue: DynamicsCompressorNode;
  limiter: DynamicsCompressorNode;
  volume: GainNode;
  analyser: AnalyserNode;
  fx: SharedFX;
  private meterData: Float32Array;

  constructor(ctx: AudioContext) {
    this.ctx = ctx;
    this.input = ctx.createGain();
    this.driveDry = ctx.createGain();
    this.driveWet = ctx.createGain();
    this.driveWet.gain.value = 0;
    this.shaper = ctx.createWaveShaper();
    this.shaper.curve = createDriveCurve(2.2);
    this.shaper.oversample = '2x';
    this.filter = ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.value = 21000;
    this.filter.Q.value = 0.6;

    this.glue = ctx.createDynamicsCompressor();
    this.glue.threshold.value = -16;
    this.glue.knee.value = 18;
    this.glue.ratio.value = 2.5;
    this.glue.attack.value = 0.02;
    this.glue.release.value = 0.25;

    this.limiter = ctx.createDynamicsCompressor();
    this.limiter.threshold.value = -1.2;
    this.limiter.knee.value = 0;
    this.limiter.ratio.value = 20;
    this.limiter.attack.value = 0.002;
    this.limiter.release.value = 0.12;

    this.volume = ctx.createGain();
    this.volume.gain.value = 0.9;
    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 2048;
    this.analyser.smoothingTimeConstant = 0.75;
    this.meterData = new Float32Array(this.analyser.fftSize);

    this.input.connect(this.driveDry).connect(this.filter);
    this.input.connect(this.shaper).connect(this.driveWet).connect(this.filter);
    this.filter.connect(this.glue).connect(this.limiter).connect(this.volume).connect(this.analyser).connect(ctx.destination);

    this.fx = new SharedFX(ctx, this.input);
  }

  setDrive(amount: number) {
    const v = clamp(amount);
    this.driveDry.gain.setTargetAtTime(Math.cos(v * Math.PI * 0.5), this.ctx.currentTime, 0.03);
    this.driveWet.gain.setTargetAtTime(Math.sin(v * Math.PI * 0.5) * 0.9, this.ctx.currentTime, 0.03);
  }

  setFilter(amount: number) {
    const v = clamp(amount);
    const freq = 110 * Math.pow(21000 / 110, v);
    this.filter.frequency.setTargetAtTime(freq, this.ctx.currentTime, 0.03);
  }

  setVolume(amount: number) {
    this.volume.gain.setTargetAtTime(clamp(amount) * 1.15, this.ctx.currentTime, 0.03);
  }

  setReverb(amount: number) {
    this.fx.setReverb(amount);
  }

  setDelay(amount: number) {
    this.fx.setDelay(amount);
  }

  getMeters(): MasterMeters {
    this.analyser.getFloatTimeDomainData(this.meterData as Float32Array<ArrayBuffer>);
    let peak = 0;
    for (let i = 0; i < this.meterData.length; i++) {
      const v = Math.abs(this.meterData[i]);
      if (v > peak) peak = v;
    }
    return {
      peak,
      reduction: Math.abs(this.glue.reduction) + Math.abs(this.limiter.reduction),
    };
  }
}

export interface TrackChainNodes {
  input: GainNode;
  low: BiquadFilterNode;
  mid: BiquadFilterNode;
  high: BiquadFilterNode;
  volume: GainNode;
  pan: StereoPannerNode;
  sendReverb: GainNode;
  sendDelay: GainNode;
}

export function createTrackChain(ctx: AudioContext, master: SharedFX): TrackChainNodes {
  const input = ctx.createGain();
  const low = ctx.createBiquadFilter();
  low.type = 'lowshelf';
  low.frequency.value = 130;
  const mid = ctx.createBiquadFilter();
  mid.type = 'peaking';
  mid.frequency.value = 1100;
  mid.Q.value = 1;
  const high = ctx.createBiquadFilter();
  high.type = 'highshelf';
  high.frequency.value = 6200;
  const volume = ctx.createGain();
  const pan = ctx.createStereoPanner();

  input.connect(low).connect(mid).connect(high).connect(volume).connect(pan).connect(master.masterIn);

  const sendReverb = ctx.createGain();
  sendReverb.gain.value = 0;
  const sendDelay = ctx.createGain();
  sendDelay.gain.value = 0;
  pan.connect(sendReverb).connect(master.reverbInput);
  pan.connect(sendDelay).connect(master.delayInput);

  return { input, low, mid, high, volume, pan, sendReverb, sendDelay };
}

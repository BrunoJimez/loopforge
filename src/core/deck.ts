import type { DeckId, DeckSnapshot } from '../types';
import { clamp } from '../util';
import { computeBufferLevels, computePeaks, detectKey, detectTempo, type Peaks } from './analysis';
import { SharedFX } from './fx';

export class Deck {
  id: DeckId;
  ctx: AudioContext;
  master: SharedFX;
  buffer: AudioBuffer | null = null;
  name = '';
  bpm = 0;
  bpmConfidence = 0;
  key = '—';
  keyConfidence = 0;
  analyser: 'pending' | 'ready' | 'none' = 'none';
  peaks: Peaks | null = null;
  levels: { low: Float32Array; mid: Float32Array; high: Float32Array } | null = null;
  hotcues: (number | null)[] = [null, null, null, null];
  peaksVersion = 0;

  playing = false;
  offset = 0;
  startedAt = 0;
  rate = 1;
  pitch = 0;
  gain = 0.9;
  eqLow = 0;
  eqMid = 0;
  eqHigh = 0;
  filter = 0.5;

  source: AudioBufferSourceNode | null = null;
  trim: GainNode;
  low: BiquadFilterNode;
  mid: BiquadFilterNode;
  high: BiquadFilterNode;
  filterNode: BiquadFilterNode;
  channel: GainNode;
  sendReverb: GainNode;
  sendDelay: GainNode;
  loopActive = false;
  loopStart = 0;
  loopEnd = 0;
  onChange: () => void = () => {};

  constructor(ctx: AudioContext, id: DeckId, master: SharedFX) {
    this.ctx = ctx;
    this.id = id;
    this.master = master;
    this.trim = ctx.createGain();
    this.trim.gain.value = 0.9;
    this.low = ctx.createBiquadFilter();
    this.low.type = 'lowshelf';
    this.low.frequency.value = 200;
    this.mid = ctx.createBiquadFilter();
    this.mid.type = 'peaking';
    this.mid.frequency.value = 1000;
    this.mid.Q.value = 0.8;
    this.high = ctx.createBiquadFilter();
    this.high.type = 'highshelf';
    this.high.frequency.value = 4200;
    this.filterNode = ctx.createBiquadFilter();
    this.filterNode.type = 'lowpass';
    this.filterNode.frequency.value = 21000;
    this.filterNode.Q.value = 0.9;
    this.channel = ctx.createGain();
    this.channel.gain.value = 0.707;
    this.trim.connect(this.low).connect(this.mid).connect(this.high).connect(this.filterNode).connect(this.channel).connect(master.masterIn);

    this.sendReverb = ctx.createGain();
    this.sendDelay = ctx.createGain();
    this.sendReverb.gain.value = 0;
    this.sendDelay.gain.value = 0;
    this.filterNode.connect(this.sendReverb).connect(master.reverbInput);
    this.filterNode.connect(this.sendDelay).connect(master.delayInput);
  }

  async loadFile(file: File) {
    const data = await file.arrayBuffer();
    await this.loadArrayBuffer(data, file.name.replace(/\.[^.]+$/, ''));
  }

  async loadUrl(url: string, name?: string) {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Falha ao baixar áudio (${res.status})`);
    const data = await res.arrayBuffer();
    const derived = name || decodeURIComponent(url.split('/').pop()?.split('?')[0] || 'Faixa');
    await this.loadArrayBuffer(data, derived.replace(/\.[^.]+$/, ''));
  }

  async loadArrayBuffer(data: ArrayBuffer, name: string) {
    const buffer = await this.ctx.decodeAudioData(data.slice(0));
    this.stopSource();
    this.buffer = buffer;
    this.name = name;
    this.offset = 0;
    this.playing = false;
    this.loopActive = false;
    this.pitch = 0;
    this.rate = 1;
    this.hotcues = [null, null, null, null];
    this.bpm = 0;
    this.key = '—';
    this.analyser = 'pending';
    this.peaks = computePeaks(buffer, 1400);
    this.levels = computeBufferLevels(buffer, 1400);
    this.peaksVersion++;
    this.onChange();
    // Analysis is deferred so the waveform appears immediately.
    setTimeout(() => {
      try {
        const tempo = detectTempo(buffer);
        const key = detectKey(buffer);
        this.bpm = tempo.bpm;
        this.bpmConfidence = tempo.confidence;
        this.key = key.key;
        this.keyConfidence = key.confidence;
        this.analyser = 'ready';
      } catch {
        this.analyser = 'none';
      }
      this.onChange();
    }, 30);
  }

  private stopSource() {
    if (this.source) {
      try {
        this.source.onended = null;
        this.source.stop();
        this.source.disconnect();
      } catch {
        /* already stopped */
      }
      this.source = null;
    }
  }

  get duration() {
    return this.buffer?.duration || 0;
  }

  get effectiveBpm() {
    return this.bpm ? this.bpm * this.rate : 0;
  }

  getPosition() {
    if (!this.buffer) return 0;
    if (!this.playing) return this.offset;
    const elapsed = (this.ctx.currentTime - this.startedAt) * this.rate;
    let pos = this.offset + elapsed;
    if (this.loopActive && this.loopEnd > this.loopStart) {
      const len = this.loopEnd - this.loopStart;
      if (pos > this.loopStart) pos = this.loopStart + ((pos - this.loopStart) % len);
    } else {
      pos %= this.duration;
    }
    return clamp(pos, 0, this.duration);
  }

  play() {
    if (!this.buffer || this.playing) return;
    this.startSource(this.getPosition());
  }

  private startSource(from: number) {
    if (!this.buffer) return;
    this.stopSource();
    const source = this.ctx.createBufferSource();
    source.buffer = this.buffer;
    source.playbackRate.value = this.rate;
    if (this.loopActive && this.loopEnd > this.loopStart) {
      source.loop = true;
      source.loopStart = this.loopStart;
      source.loopEnd = this.loopEnd;
    }
    source.connect(this.trim);
    source.onended = () => {
      if (this.source === source && !this.loopActive) {
        this.playing = false;
        this.offset = this.duration;
        this.source = null;
        this.onChange();
      }
    };
    source.start(this.ctx.currentTime + 0.005, clamp(from, 0, Math.max(0, this.duration - 0.01)));
    this.source = source;
    this.playing = true;
    this.startedAt = this.ctx.currentTime + 0.005;
    this.offset = from;
    this.onChange();
  }

  pause() {
    if (!this.playing) return;
    this.offset = this.getPosition();
    this.playing = false;
    this.stopSource();
    this.onChange();
  }

  toggle() {
    if (this.playing) this.pause();
    else this.play();
  }

  seek(seconds: number) {
    const pos = clamp(seconds, 0, Math.max(0, this.duration - 0.02));
    if (this.playing) this.startSource(pos);
    else {
      this.offset = pos;
      this.onChange();
    }
  }

  cue() {
    if (!this.buffer) return;
    const target = this.hotcues[0] ?? 0;
    this.playing = false;
    this.stopSource();
    this.offset = target;
    this.onChange();
  }

  jumpToCue(index: number) {
    if (!this.buffer) return;
    const cue = this.hotcues[index];
    if (cue == null) {
      this.hotcues[index] = this.getPosition();
    } else {
      this.seek(cue);
    }
    this.onChange();
  }

  clearCue(index: number) {
    this.hotcues[index] = null;
    this.onChange();
  }

  setPitch(percent: number, otherBpm?: number) {
    const oldRate = this.rate;
    let pitch = clamp(percent, -16, 16);
    this.pitch = pitch;
    if (otherBpm && this.bpm) {
      this.rate = clamp(otherBpm / this.bpm, 0.84, 1.16);
      this.pitch = (this.rate - 1) * 100;
    } else {
      this.rate = 1 + pitch / 100;
    }
    if (this.playing && this.source) {
      const pos = this.getPosition();
      this.source.playbackRate.setTargetAtTime(this.rate, this.ctx.currentTime, 0.02);
      if (Math.abs(this.rate - oldRate) > 0.001) {
        // Keep the playhead stable; small rate changes need no restart.
        this.startedAt = this.ctx.currentTime;
        this.offset = pos;
      }
    }
    this.onChange();
  }

  sync(otherBpm: number) {
    if (!this.bpm || !otherBpm) return;
    this.setPitch((otherBpm / this.bpm - 1) * 100, otherBpm);
  }

  setGain(v: number) {
    this.gain = clamp(v, 0, 1.4);
    this.trim.gain.setTargetAtTime(this.gain, this.ctx.currentTime, 0.02);
  }

  setEQ(band: 'low' | 'mid' | 'high', db: number) {
    const v = clamp(db, -26, 8);
    if (band === 'low') this.eqLow = v;
    if (band === 'mid') this.eqMid = v;
    if (band === 'high') this.eqHigh = v;
    this[band].gain.setTargetAtTime(v, this.ctx.currentTime, 0.02);
  }

  setFilter(value: number) {
    const v = clamp(value);
    this.filter = v;
    const now = this.ctx.currentTime;
    if (v < 0.49) {
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.setTargetAtTime(180 * Math.pow(21000 / 180, v / 0.49), now, 0.03);
    } else if (v > 0.51) {
      this.filterNode.type = 'highpass';
      this.filterNode.frequency.setTargetAtTime(30 * Math.pow(8000 / 30, (v - 0.51) / 0.49), now, 0.03);
    } else {
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.setTargetAtTime(21000, now, 0.03);
    }
  }

  setChannel(value: number) {
    this.channel.gain.setTargetAtTime(value, this.ctx.currentTime, 0.02);
  }

  setSend(kind: 'reverb' | 'delay', amount: number) {
    (kind === 'reverb' ? this.sendReverb : this.sendDelay).gain.setTargetAtTime(clamp(amount), this.ctx.currentTime, 0.03);
  }

  toggleLoop(beats = 4, bpm = 120) {
    if (!this.buffer) return;
    if (this.loopActive) {
      this.loopActive = false;
      if (this.source) {
        this.source.loop = false;
        const pos = this.getPosition();
        this.startSource(pos);
      }
      this.onChange();
      return;
    }
    const beat = 60 / Math.max(40, this.effectiveBpm || bpm);
    let start = this.getPosition();
    let end = Math.min(this.duration, start + beat * beats);
    if (end - start < beat * beats && start > beat * beats) {
      start = Math.max(0, this.duration - beat * beats);
      end = this.duration;
    }
    this.loopStart = start;
    this.loopEnd = end;
    this.loopActive = true;
    if (this.playing) this.startSource(start);
    else {
      this.offset = start;
      this.onChange();
    }
  }

  snapshot(): DeckSnapshot {
    return {
      id: this.id,
      loaded: !!this.buffer,
      name: this.name,
      bpm: this.bpm,
      key: this.key,
      playing: this.playing,
      position: this.getPosition(),
      duration: this.duration,
      pitch: this.pitch,
      gain: this.gain,
      eqLow: this.eqLow,
      eqMid: this.eqMid,
      eqHigh: this.eqHigh,
      filter: this.filter,
      loop: this.loopActive,
      hotcues: this.hotcues.map((c) => c ?? -1),
      peaksVersion: this.peaksVersion,
    };
  }

  setCrossfaderGain(value: number) {
    this.channel.gain.setTargetAtTime(value, this.ctx.currentTime, 0.02);
  }
}

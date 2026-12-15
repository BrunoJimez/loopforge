import type {
  DeckId,
  InstrumentPrediction,
  MasterSnapshot,
  PerformanceSnapshot,
  QuantizeMode,
  StateSnapshot,
  TrackSnapshot,
  ViewId,
  VocalPitchReading,
  VocalScale,
  VocalSnapshot,
} from '../types';
import { clamp, todayStamp } from '../util';
import { estimateCycleShift, type OnsetGrid } from './align';
import { computePeaks, type Peaks } from './analysis';
import { Deck } from './deck';
import { createDriveCurve, createTrackChain, MasterChain, SharedFX, type TrackChainNodes } from './fx';
import { InstrumentProfiler, presetFor } from './instrument';
import { RecorderNode, type RecordedAudio } from './recorder';
import { mixTracks, encodeWav } from './wav';

const TRACK_COUNT = 8;

export interface LoopLayer {
  buffer: AudioBuffer;
  bpm: number;
  phaseFraction: number;
  source: AudioBufferSourceNode | null;
}

export class LoopTrack {
  index: number;
  name: string;
  layers: LoopLayer[] = [];
  chain: TrackChainNodes;
  peaks: Peaks | null = null;
  armed = false;
  recording = false;
  recordStart = 0;
  recordEnd = 0;
  phaseFraction = 0;
  volume = 0.8;
  pan = 0;
  low = 0;
  mid = 0;
  high = 0;
  sendReverb = 0;
  sendDelay = 0;
  mute = false;
  solo = false;
  instrument: string | null = null;

  constructor(ctx: AudioContext, index: number, master: SharedFX) {
    this.index = index;
    this.name = `Loop ${index + 1}`;
    this.chain = createTrackChain(ctx, master);
    this.chain.volume.gain.value = Math.pow(this.volume, 1.5);
  }

  get hasAudio() {
    return this.layers.length > 0;
  }
}

export interface EngineEvent {
  type: string;
  message: string;
  at: number;
  data?: unknown;
}

export class Engine {
  ctx!: AudioContext;
  master!: MasterChain;
  tracks: LoopTrack[] = [];
  decks!: Record<DeckId, Deck>;
  ready: Promise<void>;
  initialized = false;

  bpm = 120;
  loopBars = 4;
  beatsPerBar = 4;
  metronome = true;
  countIn = 1;
  quantize: QuantizeMode = 'bar';
  playing = false;
  startTime = 0;
  selectedTrack = 0;
  crossfader = 0.5;
  view: ViewId = 'perform';
  sessionName = 'Sessão sem nome';
  autoProfile = true;

  inputReady = false;
  inputDeviceId = '';
  inputDeviceLabel = 'Nenhuma entrada';
  inputDevices: { id: string; label: string }[] = [];
  inputGainValue = 0.85;
  monitor = false;
  inputPeak = 0;
  inputLevel = 0;
  private clippedAt = 0;

  // Dedicated vocal channel: independent microphone -> autotune -> tone/drive
  // -> master input (and/or direct to REC OUT when monitoring is off).
  vocalReady = false;
  vocalDeviceId = '';
  vocalDeviceLabel = 'Nenhuma voz';
  vocalGainValue = 0.8;
  vocalMute = false;
  vocalMonitor = false;
  vocalAmount = 0.35;
  vocalSpeed = 32;
  vocalRoot = 9;
  vocalScale: VocalScale = 'minor';
  vocalTone = 0.5;
  vocalDrive = 0.12;
  vocalSpace = 0.22;
  vocalEcho = 0.16;
  vocalLevel = 0;
  vocalPeak = 0;
  vocalPitch: VocalPitchReading | null = null;
  vocalTake: { buffer: AudioBuffer; recordedAt: number; peak: number } | null = null;
  vocalTakeRecording = false;
  private vocalPitchAt = 0;
  private vocalStream: MediaStream | null = null;
  private vocalSource: MediaStreamAudioSourceNode | null = null;
  private vocalHighpass: BiquadFilterNode | null = null;
  private vocalComp: DynamicsCompressorNode | null = null;
  private vocalTune: AudioWorkletNode | null = null;
  private vocalToneLow: BiquadFilterNode | null = null;
  private vocalToneHigh: BiquadFilterNode | null = null;
  private vocalShaper: WaveShaperNode | null = null;
  private vocalDriveDry: GainNode | null = null;
  private vocalDriveWet: GainNode | null = null;
  private vocalBus: GainNode | null = null;
  private vocalOut: GainNode | null = null;
  private vocalMonitorGain: GainNode | null = null;
  private vocalRecGain: GainNode | null = null;
  private vocalReverbSend: GainNode | null = null;
  private vocalDelaySend: GainNode | null = null;
  private vocalAnalyser: AnalyserNode | null = null;
  private vocalAnalyserData: Float32Array | null = null;
  private vocalRecorder: RecorderNode | null = null;
  private vocalGraphBuilt = false;
  private vocalTakePhase = 0;
  private vocalTakeToken = 0;

  // RigForge companion link (PCM over the local bridge into the input bus).
  rigConnected = false;
  rigPeer = false;
  rigReceiving = false;
  rigLatency = 0;
  rigUnderruns = 0;
  rigGainValue = 1;
  rigFramesIn = 0;
  rigPeakHold = 0;
  private rigNode: AudioWorkletNode | null = null;
  private rigGain: GainNode | null = null;
  private rigModuleLoaded = false;
  private rigLastFrameAt = 0;
  private pendingAlignOnsets: OnsetGrid | null = null;

  stream: MediaStream | null = null;
  private inputSource: MediaStreamAudioSourceNode | null = null;
  private inputHighpass: BiquadFilterNode | null = null;
  inputGain!: GainNode;
  inputAnalyser!: AnalyserNode;
  monitorGain!: GainNode;
  inputRecorder!: RecorderNode;
  perfRecorder!: RecorderNode;
  profiler = new InstrumentProfiler();

  capturing = false;
  captureStart = 0;
  lastCaptureFile: string | null = null;

  private metronomeGain!: GainNode;
  private clickTimer: ReturnType<typeof setInterval> | null = null;
  private nextClickTime = 0;
  private clickIndex = 0;
  private listeners = new Set<() => void>();
  private stateListeners = new Set<() => void>();
  events: EngineEvent[] = [];
  midiDevices: { id: string; name: string; manufacturer: string }[] = [];
  midiAccess: any = null;
  bridgeConnected = false;
  bridgeUrl = '';
  aiBusy = false;
  strudelLoaded = false;
  strudelPlaying = false;
  strudelCode = '';
  strudelDetail = 'Não inicializado';
  private recordToken = -1;
  private masterValues = { filter: 1, drive: 0, reverb: 0.18, delay: 0.12, volume: 0.9 };

  constructor() {
    this.ready = this.init();
  }

  private async init() {
    this.ctx = new AudioContext({ latencyHint: 'interactive' });
    const url = new URL('worklets/loopforge-recorder.js', document.baseURI).href;
    try {
      await this.ctx.audioWorklet.addModule(url);
    } catch (error) {
      console.error('AudioWorklet failed to load', error);
      this.pushEvent('error', 'Não foi possível carregar o processador de áudio. Use Chrome/Edge em localhost.');
      throw error;
    }
    this.master = new MasterChain(this.ctx);
    this.decks = {
      A: new Deck(this.ctx, 'A', this.master.fx),
      B: new Deck(this.ctx, 'B', this.master.fx),
    };
    this.decks.A.onChange = () => this.emit();
    this.decks.B.onChange = () => this.emit();

    this.inputGain = this.ctx.createGain();
    this.inputGain.gain.value = this.inputGainValue;
    this.inputAnalyser = this.ctx.createAnalyser();
    this.inputAnalyser.fftSize = 4096;
    this.inputAnalyser.smoothingTimeConstant = 0.65;
    this.monitorGain = this.ctx.createGain();
    this.monitorGain.gain.value = 0;
    this.metronomeGain = this.ctx.createGain();
    this.metronomeGain.gain.value = 0.5;
    this.metronomeGain.connect(this.master.input);
    this.inputGain.connect(this.inputAnalyser);
    this.inputAnalyser.connect(this.monitorGain).connect(this.master.input);

    for (let i = 0; i < TRACK_COUNT; i++) this.tracks.push(new LoopTrack(this.ctx, i, this.master.fx));
    this.tracks[0].chain.volume.gain.value = Math.pow(0.8, 1.5);
    this.inputRecorder = new RecorderNode(this.ctx, this.inputGain);
    this.perfRecorder = new RecorderNode(this.ctx, this.master.limiter, 900);
    await this.initVocalGraph();
    this.master.setReverb(this.masterValues.reverb);
    this.master.setDelay(this.masterValues.delay);
    this.master.setVolume(this.masterValues.volume);
    this.setCrossfader(0.5);
    this.master.fx.setBpm(this.bpm);
    this.applyMix();

    setInterval(() => this.analyseInput(), 180);
    setInterval(() => this.analyseVocal(), 90);
    this.initialized = true;
    this.pushEvent('engine', 'Motor de áudio pronto.');
    this.emit();
  }

  resume() {
    if (this.ctx?.state === 'suspended') this.ctx.resume();
  }

  on(fn: () => void) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  onState(fn: () => void) {
    this.stateListeners.add(fn);
    return () => this.stateListeners.delete(fn);
  }

  emit() {
    for (const fn of this.listeners) fn();
  }

  pushEvent(type: string, message: string, data?: unknown) {
    this.events.unshift({ type, message, at: Date.now(), data });
    if (this.events.length > 80) this.events.length = 80;
    this.emit();
    for (const fn of this.stateListeners) fn();
  }

  private async waitReady() {
    await this.ready;
  }

  async ensureAudio() {
    await this.waitReady();
    if (this.ctx.state !== 'running') {
      try {
        await this.ctx.resume();
      } catch {
        /* resumed by a later gesture */
      }
    }
  }

  // ---------------------------------------------------------------- input

  async refreshDevices() {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      this.inputDevices = devices
        .filter((d) => d.kind === 'audioinput')
        .map((d, i) => ({ id: d.deviceId, label: d.label || `Entrada de áudio ${i + 1}` }));
    } catch {
      this.inputDevices = [];
    }
    this.emit();
    return this.inputDevices;
  }

  async selectInput(deviceId?: string) {
    await this.ensureAudio();
    const constraints: MediaStreamConstraints = {
      audio: {
        deviceId: deviceId ? { exact: deviceId } : undefined,
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
        channelCount: { ideal: 2 },
      },
    };
    if (this.stream) {
      this.stream.getTracks().forEach((t) => t.stop());
    }
    if (this.inputSource) {
      try {
        this.inputSource.disconnect();
        this.inputHighpass?.disconnect();
      } catch {
        /* noop */
      }
    }
    const stream = await navigator.mediaDevices.getUserMedia(constraints);
    this.stream = stream;
    const track = stream.getAudioTracks()[0];
    this.inputSource = this.ctx.createMediaStreamSource(stream);
    this.inputHighpass = this.ctx.createBiquadFilter();
    this.inputHighpass.type = 'highpass';
    this.inputHighpass.frequency.value = 24;
    this.inputSource.connect(this.inputHighpass).connect(this.inputGain);
    this.inputReady = true;
    this.inputDeviceId = track.getSettings().deviceId || deviceId || '';
    await this.refreshDevices();
    const match = this.inputDevices.find((d) => d.id === this.inputDeviceId);
    this.inputDeviceLabel = track.label || match?.label || 'Entrada de áudio';
    this.profiler.reset();
    this.pushEvent('input', `Entrada ativa: ${this.inputDeviceLabel}`);
    this.emit();
    return this.inputDeviceLabel;
  }

  async ensureInput() {
    if (this.inputReady) return;
    await this.selectInput();
  }

  setInputGain(value: number) {
    this.inputGainValue = clamp(value, 0, 2);
    this.inputGain.gain.setTargetAtTime(this.inputGainValue, this.ctx.currentTime, 0.03);
    this.emit();
  }

  setMonitor(on: boolean) {
    this.monitor = on;
    this.monitorGain.gain.setTargetAtTime(on ? 1 : 0, this.ctx.currentTime, 0.03);
    this.emit();
  }

  // ---------------------------------------------------------------- vocal

  private async initVocalGraph() {
    if (this.vocalGraphBuilt) return;
    const ctx = this.ctx;
    let tuneLoaded = false;
    try {
      const url = new URL('worklets/vocal-autotune.js', document.baseURI).href;
      await ctx.audioWorklet.addModule(url);
      tuneLoaded = true;
    } catch (error) {
      console.warn('Autotune worklet failed to load', error);
      this.pushEvent('vocal', 'Autotune indisponível neste navegador; a voz segue com filtro e compressão.');
    }

    this.vocalHighpass = ctx.createBiquadFilter();
    this.vocalHighpass.type = 'highpass';
    this.vocalHighpass.frequency.value = 88;
    this.vocalHighpass.Q.value = 0.7;

    this.vocalComp = ctx.createDynamicsCompressor();
    this.vocalComp.threshold.value = -24;
    this.vocalComp.knee.value = 14;
    this.vocalComp.ratio.value = 3;
    this.vocalComp.attack.value = 0.006;
    this.vocalComp.release.value = 0.18;

    this.vocalHighpass.connect(this.vocalComp);
    let tail: AudioNode = this.vocalComp;

    if (tuneLoaded) {
      this.vocalTune = new AudioWorkletNode(ctx, 'loopforge-autotune', {
        numberOfInputs: 1,
        numberOfOutputs: 1,
        outputChannelCount: [2],
        channelCount: 2,
        channelCountMode: 'explicit',
      });
      this.vocalTune.port.onmessage = (event) => {
        const data = event.data || {};
        if (data.type !== 'pitch' || typeof data.hz !== 'number') return;
        this.vocalPitch = {
          hz: data.hz,
          midi: data.midi,
          note: data.note || '—',
          targetNote: data.targetNote || '',
          cents: Number(data.cents) || 0,
          confidence: Number(data.confidence) || 0,
        };
        this.vocalPitchAt = Date.now();
      };
      this.vocalComp.connect(this.vocalTune);
      tail = this.vocalTune;
    }

    this.vocalToneLow = ctx.createBiquadFilter();
    this.vocalToneLow.type = 'lowshelf';
    this.vocalToneLow.frequency.value = 240;
    this.vocalToneHigh = ctx.createBiquadFilter();
    this.vocalToneHigh.type = 'highshelf';
    this.vocalToneHigh.frequency.value = 5200;

    this.vocalShaper = ctx.createWaveShaper();
    this.vocalShaper.curve = createDriveCurve(2.8);
    this.vocalShaper.oversample = '2x';
    this.vocalDriveDry = ctx.createGain();
    this.vocalDriveWet = ctx.createGain();
    this.vocalDriveWet.gain.value = 0;

    this.vocalBus = ctx.createGain();
    tail.connect(this.vocalToneLow).connect(this.vocalToneHigh);
    this.vocalToneHigh.connect(this.vocalDriveDry).connect(this.vocalBus);
    this.vocalToneHigh.connect(this.vocalShaper).connect(this.vocalDriveWet).connect(this.vocalBus);

    this.vocalOut = ctx.createGain();
    this.vocalMonitorGain = ctx.createGain();
    this.vocalRecGain = ctx.createGain();
    this.vocalBus.connect(this.vocalOut);
    this.vocalOut.connect(this.vocalMonitorGain).connect(this.master.input);
    // Monitoring off means the voice still reaches REC OUT, just not the speakers.
    this.vocalOut.connect(this.vocalRecGain).connect(this.perfRecorder.node);

    this.vocalAnalyser = ctx.createAnalyser();
    this.vocalAnalyser.fftSize = 2048;
    this.vocalAnalyser.smoothingTimeConstant = 0.55;
    this.vocalAnalyserData = new Float32Array(this.vocalAnalyser.fftSize);
    this.vocalBus.connect(this.vocalAnalyser);

    this.vocalReverbSend = ctx.createGain();
    this.vocalDelaySend = ctx.createGain();
    this.vocalBus.connect(this.vocalReverbSend).connect(this.master.fx.reverbInput);
    this.vocalBus.connect(this.vocalDelaySend).connect(this.master.fx.delayInput);

    const takeTap = ctx.createGain();
    this.vocalBus.connect(takeTap);
    this.vocalRecorder = new RecorderNode(ctx, takeTap, 180);

    this.vocalGraphBuilt = true;
    this.sendVocalConfig();
    this.applyVocalSettings();
  }

  private applyVocalSettings() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.vocalOut?.gain.setTargetAtTime(this.vocalMute ? 0 : this.vocalGainValue, now, 0.02);
    this.vocalMonitorGain?.gain.setTargetAtTime(this.vocalMonitor ? 1 : 0, now, 0.02);
    this.vocalRecGain?.gain.setTargetAtTime(this.vocalMonitor ? 0 : 1, now, 0.02);
    if (this.vocalToneLow) {
      this.vocalToneLow.gain.setTargetAtTime((0.5 - this.vocalTone) * 12, now, 0.05);
    }
    if (this.vocalToneHigh) {
      this.vocalToneHigh.gain.setTargetAtTime((this.vocalTone - 0.5) * 15, now, 0.05);
    }
    if (this.vocalDriveDry) {
      this.vocalDriveDry.gain.setTargetAtTime(Math.cos(this.vocalDrive * Math.PI * 0.5), now, 0.04);
    }
    if (this.vocalDriveWet) {
      this.vocalDriveWet.gain.setTargetAtTime(Math.sin(this.vocalDrive * Math.PI * 0.5) * 0.8, now, 0.04);
    }
    // Sends feed the shared master FX, which is audible. When monitoring is off
    // they are muted so the singer's voice never leaks into the speakers; the
    // direct REC OUT path still captures the dry processed voice.
    const sendGate = this.vocalMonitor ? 1 : 0;
    this.vocalReverbSend?.gain.setTargetAtTime(this.vocalSpace * sendGate, now, 0.05);
    this.vocalDelaySend?.gain.setTargetAtTime(this.vocalEcho * sendGate, now, 0.05);
  }

  private sendVocalConfig() {
    this.vocalTune?.port.postMessage({
      type: 'config',
      amount: this.vocalAmount,
      speedMs: this.vocalSpeed,
      root: this.vocalRoot,
      scale: this.vocalScale,
    });
  }

  private analyseVocal() {
    if (!this.vocalAnalyser || !this.vocalAnalyserData) return;
    if (!this.vocalReady) {
      this.vocalLevel = 0;
      this.vocalPeak = 0;
      return;
    }
    this.vocalAnalyser.getFloatTimeDomainData(this.vocalAnalyserData as Float32Array<ArrayBuffer>);
    let peak = 0;
    let sum = 0;
    for (let i = 0; i < this.vocalAnalyserData.length; i++) {
      const v = Math.abs(this.vocalAnalyserData[i]);
      if (v > peak) peak = v;
      sum += this.vocalAnalyserData[i] * this.vocalAnalyserData[i];
    }
    this.vocalPeak = peak;
    this.vocalLevel = Math.sqrt(sum / this.vocalAnalyserData.length);
  }

  async selectVocalInput(deviceId?: string) {
    await this.ensureAudio();
    if (!this.vocalGraphBuilt) await this.initVocalGraph();
    const constraints: MediaStreamConstraints = {
      audio: {
        deviceId: deviceId ? { exact: deviceId } : undefined,
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
        channelCount: { ideal: 1 },
      },
    };
    if (this.vocalStream) {
      this.vocalStream.getTracks().forEach((track) => track.stop());
    }
    if (this.vocalSource) {
      try {
        this.vocalSource.disconnect();
      } catch {
        /* noop */
      }
    }
    const stream = await navigator.mediaDevices.getUserMedia(constraints);
    this.vocalStream = stream;
    const track = stream.getAudioTracks()[0];
    this.vocalSource = this.ctx.createMediaStreamSource(stream);
    this.vocalSource.connect(this.vocalHighpass!);
    this.vocalReady = true;
    this.vocalDeviceId = track.getSettings().deviceId || deviceId || '';
    await this.refreshDevices();
    const match = this.inputDevices.find((d) => d.id === this.vocalDeviceId);
    this.vocalDeviceLabel = track.label || match?.label || 'Microfone da voz';
    this.vocalPitch = null;
    this.pushEvent('vocal', `Voz ativa: ${this.vocalDeviceLabel}`);
    this.emit();
    return this.vocalDeviceLabel;
  }

  async ensureVocalInput() {
    if (this.vocalReady) return;
    await this.selectVocalInput();
  }

  setVocalGain(value: number) {
    this.vocalGainValue = clamp(value, 0, 2);
    this.vocalOut?.gain.setTargetAtTime(this.vocalMute ? 0 : this.vocalGainValue, this.ctx.currentTime, 0.03);
    this.emit();
  }

  setVocalMute(mute: boolean) {
    this.vocalMute = mute;
    this.vocalOut?.gain.setTargetAtTime(mute ? 0 : this.vocalGainValue, this.ctx.currentTime, 0.03);
    this.emit();
  }

  setVocalMonitor(on: boolean) {
    this.vocalMonitor = on;
    if (this.ctx) {
      this.vocalMonitorGain?.gain.setTargetAtTime(on ? 1 : 0, this.ctx.currentTime, 0.03);
      this.vocalRecGain?.gain.setTargetAtTime(on ? 0 : 1, this.ctx.currentTime, 0.03);
      // The sends follow the monitor gate, so re-apply them when it changes.
      this.applyVocalSettings();
    }
    this.emit();
  }

  setVocalAmount(value: number) {
    this.vocalAmount = clamp(value);
    this.sendVocalConfig();
    this.emit();
  }

  setVocalSpeed(value: number) {
    this.vocalSpeed = clamp(value, 4, 160);
    this.sendVocalConfig();
    this.emit();
  }

  setVocalRoot(value: number) {
    this.vocalRoot = ((Math.round(value) % 12) + 12) % 12;
    this.sendVocalConfig();
    this.emit();
  }

  setVocalScale(scale: VocalScale) {
    const valid: VocalScale[] = ['chromatic', 'major', 'minor', 'dorian', 'phrygian', 'pentatonic'];
    if (!valid.includes(scale)) throw new Error('Escala vocal inválida.');
    this.vocalScale = scale;
    this.sendVocalConfig();
    this.emit();
  }

  setVocalTone(value: number) {
    this.vocalTone = clamp(value);
    this.applyVocalSettings();
    this.emit();
  }

  setVocalDrive(value: number) {
    this.vocalDrive = clamp(value);
    this.applyVocalSettings();
    this.emit();
  }

  setVocalSend(param: 'space' | 'echo', value: number) {
    const v = clamp(value);
    if (param === 'space') this.vocalSpace = v;
    else this.vocalEcho = v;
    this.applyVocalSettings();
    this.emit();
  }

  setVocalParam(param: string, value: unknown) {
    switch (param) {
      case 'gain':
        this.setVocalGain(Number(value));
        break;
      case 'mute':
        this.setVocalMute(Boolean(value));
        break;
      case 'monitor':
        this.setVocalMonitor(Boolean(value));
        break;
      case 'amount':
      case 'autotune':
        this.setVocalAmount(Number(value));
        break;
      case 'speed':
        this.setVocalSpeed(Number(value));
        break;
      case 'root':
        this.setVocalRoot(Number(value));
        break;
      case 'scale':
        this.setVocalScale(String(value) as VocalScale);
        break;
      case 'tone':
        this.setVocalTone(Number(value));
        break;
      case 'drive':
        this.setVocalDrive(Number(value));
        break;
      case 'space':
        this.setVocalSend('space', Number(value));
        break;
      case 'echo':
        this.setVocalSend('echo', Number(value));
        break;
      default:
        throw new Error(`Parâmetro vocal inválido: ${param}`);
    }
  }

  async recordVocalTake() {
    await this.ensureAudio();
    await this.ensureVocalInput();
    if (!this.vocalRecorder) throw new Error('O canal de voz ainda não está pronto.');
    if (this.vocalTakeRecording) throw new Error('Já existe um take vocal sendo gravado.');

    let recordStart: number;
    let phaseAtRecord: number;
    if (!this.playing) {
      const countInBars = this.countIn > 0 ? this.countIn : 0;
      this.startTransportInternal(countInBars);
      recordStart = this.startTime;
      phaseAtRecord = 0;
    } else {
      recordStart = this.nextBoundary(0.22);
      phaseAtRecord =
        this.quantize === 'off'
          ? this.loopPhaseFraction()
          : ((recordStart - this.startTime) % this.loopDuration) / this.loopDuration;
    }

    const token = ++this.vocalTakeToken;
    this.vocalTakeRecording = true;
    this.vocalTakePhase = phaseAtRecord;
    this.pushEvent('vocal', 'Take vocal agendado para o próximo compasso');
    this.emit();

    setTimeout(() => {
      if (token === this.vocalTakeToken && this.vocalTakeRecording) this.emit();
    }, Math.max(0, (recordStart - this.ctx.currentTime) * 1000));

    try {
      const audio = await this.vocalRecorder.arm(Math.max(0, recordStart - this.ctx.currentTime), this.loopDuration, 2);
      if (token !== this.vocalTakeToken) throw new Error('Take vocal cancelado.');
      const buffer = this.alignVocalTake(audio, this.vocalTakePhase);
      this.vocalTake = { buffer, recordedAt: Date.now(), peak: audio.peak };
      this.pushEvent('vocal', `Take vocal pronto (${this.loopBars} compasso${this.loopBars > 1 ? 's' : ''})`);
      return { seconds: buffer.duration, start: recordStart };
    } finally {
      if (token === this.vocalTakeToken) {
        this.vocalTakeRecording = false;
        this.emit();
      }
    }
  }

  cancelVocalTake() {
    if (!this.vocalTakeRecording) return;
    this.vocalTakeToken++;
    this.vocalTakeRecording = false;
    try {
      this.vocalRecorder?.cancel();
    } catch {
      /* noop */
    }
    this.pushEvent('vocal', 'Take vocal cancelado');
    this.emit();
  }

  clearVocalTake() {
    this.cancelVocalTake();
    this.vocalTake = null;
    this.pushEvent('vocal', 'Take vocal apagado');
    this.emit();
  }

  private alignVocalTake(audio: RecordedAudio, phase: number) {
    const frames = Math.max(1, audio.frames);
    const channels = Math.max(2, audio.channels.length);
    const buffer = this.ctx.createBuffer(channels, frames, audio.sampleRate);
    const shift = ((Math.round(phase * frames) % frames) + frames) % frames;
    const fade = Math.min(Math.floor(frames * 0.002), 256);
    for (let c = 0; c < channels; c++) {
      const src = audio.channels[Math.min(c, audio.channels.length - 1)];
      const dst = buffer.getChannelData(c);
      if (shift > 0) {
        for (let i = 0; i < frames; i++) dst[i] = src[(i - shift + frames) % frames];
      } else {
        dst.set(src);
      }
      for (let i = 0; i < fade; i++) {
        dst[i] *= i / fade;
        dst[frames - 1 - i] *= i / fade;
      }
    }
    return buffer;
  }

  getVocalSnapshot(): VocalSnapshot {
    const fresh = this.vocalPitch && Date.now() - this.vocalPitchAt < 1800 ? this.vocalPitch : null;
    return {
      ready: this.vocalReady,
      deviceId: this.vocalDeviceId,
      deviceLabel: this.vocalDeviceLabel,
      devices: this.inputDevices,
      gain: this.vocalGainValue,
      mute: this.vocalMute,
      monitor: this.vocalMonitor,
      amount: this.vocalAmount,
      speed: this.vocalSpeed,
      root: this.vocalRoot,
      scale: this.vocalScale,
      tone: this.vocalTone,
      drive: this.vocalDrive,
      space: this.vocalSpace,
      echo: this.vocalEcho,
      level: this.vocalLevel,
      peak: this.vocalPeak,
      pitch: fresh ? { ...fresh } : null,
      take: {
        ready: Boolean(this.vocalTake),
        recording: this.vocalTakeRecording,
        seconds: this.vocalTake?.buffer.duration ?? 0,
        peak: this.vocalTake?.peak ?? 0,
        recordedAt: this.vocalTake?.recordedAt ?? null,
      },
    };
  }

  // ------------------------------------------------------------- rig link

  /** Lazily builds the RigForge input chain: worklet -> gain -> input bus. */
  async ensureRigInput() {
    await this.waitReady();
    if (!this.rigNode && !this.rigModuleLoaded) {
      const url = new URL('worklets/rig-link.js', document.baseURI).href;
      await this.ctx.audioWorklet.addModule(url);
      this.rigModuleLoaded = true;
    }
    if (this.rigNode) return;
    this.rigGain = this.ctx.createGain();
    this.rigGain.gain.value = this.rigGainValue;
    this.rigNode = new AudioWorkletNode(this.ctx, 'rig-link', {
      numberOfInputs: 0,
      numberOfOutputs: 1,
      outputChannelCount: [2],
    });
    this.rigNode.port.onmessage = (event) => {
      const data = event.data || {};
      if (data.type !== 'latency') return;
      const seconds = clamp(Number(data.seconds) || 0, 0, 0.6);
      this.rigLatency = this.rigLatency > 0 ? this.rigLatency * 0.8 + seconds * 0.2 : seconds;
      this.rigUnderruns = Number(data.underruns) || 0;
      this.rigFramesIn = Number(data.received) || 0;
      const peak = Number(data.peak) || 0;
      this.rigPeakHold = Math.max(peak, this.rigPeakHold * 0.75);
    };
    this.rigNode.connect(this.rigGain).connect(this.inputGain);
    // The link counts as an input even without a microphone, so recording
    // and the input meter work with only the RigForge connected.
    this.inputReady = true;
    if (!this.stream) this.inputDeviceLabel = 'RigForge (link)';
    this.emit();
  }

  pushRigAudio(buffer: ArrayBuffer, frames: number, sampleRate: number) {
    if (!this.rigNode) return;
    this.rigLastFrameAt = Date.now();
    this.rigNode.port.postMessage({ type: 'pcm', buffer, frames, sampleRate }, [buffer]);
  }

  setRigGain(value: number) {
    this.rigGainValue = clamp(value, 0, 2);
    this.rigGain?.gain.setTargetAtTime(this.rigGainValue, this.ctx.currentTime, 0.03);
    this.emit();
  }

  setRigStatus(patch: Partial<{ connected: boolean; peer: boolean; receiving: boolean }>) {
    if ('connected' in patch) this.rigConnected = Boolean(patch.connected);
    if ('peer' in patch) this.rigPeer = Boolean(patch.peer);
    if ('receiving' in patch) this.rigReceiving = Boolean(patch.receiving);
    if (!this.rigConnected) {
      this.rigPeer = false;
      this.rigReceiving = false;
      this.rigLatency = 0;
      this.rigPeakHold = 0;
    }
    this.emit();
  }

  /** Frames to shift a recording back by the link latency (circular). */
  private rigLatencyFrames(rate: number) {
    if (!this.rigPeer || this.rigLatency <= 0.004) return 0;
    if (this.rigPeakHold < 0.01) return 0;
    if (Date.now() - this.rigLastFrameAt > 1500) return 0;
    return Math.round(Math.min(this.rigLatency, 0.5) * rate);
  }

  /** Onset fingerprint used to align the next recording (Strudel capture). */
  setAlignOnsets(grid: OnsetGrid | null) {
    this.pendingAlignOnsets = grid;
  }

  clearAlignOnsets() {
    this.pendingAlignOnsets = null;
  }

  private analyseInput() {
    if (!this.initialized || !this.inputAnalyser) return;
    if (!this.inputReady) {
      this.inputLevel = 0;
      this.inputPeak = 0;
      return;
    }
    const time = new Float32Array(this.inputAnalyser.fftSize);
    const freq = new Float32Array(this.inputAnalyser.frequencyBinCount);
    this.inputAnalyser.getFloatTimeDomainData(time);
    this.inputAnalyser.getFloatFrequencyData(freq);
    let peak = 0;
    let sum = 0;
    for (let i = 0; i < time.length; i++) {
      const v = Math.abs(time[i]);
      if (v > peak) peak = v;
      sum += time[i] * time[i];
    }
    this.inputPeak = peak;
    this.inputLevel = Math.sqrt(sum / time.length);
    if (peak > 0.995) this.clippedAt = Date.now();
    this.profiler.analyse(freq, time, this.ctx.sampleRate);
  }

  get inputClipped() {
    return Date.now() - this.clippedAt < 1200;
  }

  async initMidi() {
    if (!('requestMIDIAccess' in navigator)) return [];
    try {
      this.midiAccess = await (navigator as any).requestMIDIAccess({ sysex: false });
      this.syncMidiDevices();
      this.midiAccess.onstatechange = () => this.syncMidiDevices();
    } catch {
      return [];
    }
    return this.midiDevices;
  }

  private syncMidiDevices() {
    if (!this.midiAccess) return;
    const list: { id: string; name: string; manufacturer: string }[] = [];
    for (const input of this.midiAccess.inputs.values()) {
      list.push({ id: input.id, name: input.name || 'Controlador MIDI', manufacturer: input.manufacturer || '' });
      input.onmidimessage = (msg: any) => this.handleMidi(msg);
    }
    this.midiDevices = list;
    if (list.length) this.pushEvent('midi', `MIDI conectado: ${list.map((d) => d.name).join(', ')}`);
    this.emit();
  }

  private handleMidi(msg: any) {
    const [status, data1, data2] = msg.data;
    const type = status & 0xf0;
    if (type === 0x90 && data2 > 0) {
      if (data1 >= 36 && data1 < 36 + TRACK_COUNT) {
        this.selectTrack(data1 - 36);
      } else if (data1 >= 48 && data1 < 48 + TRACK_COUNT) {
        this.armRecord(data1 - 48).catch((e) => this.pushEvent('error', e.message));
      }
    }
    if (type === 0xb0) {
      if (data1 === 1) this.setMasterFx('filter', data2 / 127);
      if (data1 === 7) this.setMasterFx('volume', data2 / 127);
    }
  }

  // ---------------------------------------------------------------- transport

  private get beatDuration() {
    return 60 / this.bpm;
  }

  private get barDuration() {
    return this.beatDuration * this.beatsPerBar;
  }

  get loopDuration() {
    return this.barDuration * this.loopBars;
  }

  loopPhaseFraction(): number {
    if (!this.playing) return 0;
    const elapsed = this.ctx.currentTime - this.startTime;
    if (elapsed < 0) return 0;
    return (elapsed % this.loopDuration) / this.loopDuration;
  }

  getPosition() {
    if (!this.playing || !this.ctx) return { bar: 1, beat: 1, phase: 0, countIn: null as number | null };
    const elapsed = this.ctx.currentTime - this.startTime;
    if (elapsed < 0) {
      const countIn = Math.max(1, Math.ceil(-elapsed / this.barDuration));
      return { bar: 1, beat: 1, phase: 0, countIn };
    }
    const totalBeats = elapsed / this.beatDuration;
    const bar = Math.floor(totalBeats / this.beatsPerBar) + 1;
    const beat = Math.floor(totalBeats % this.beatsPerBar) + 1;
    const phase = (elapsed % this.loopDuration) / this.loopDuration;
    return { bar, beat, phase, countIn: null };
  }

  async play() {
    await this.ensureAudio();
    if (this.playing) return;
    this.startTransportInternal(0);
    this.pushEvent('transport', 'Play');
  }

  stop() {
    if (!this.playing) return;
    this.playing = false;
    this.recordToken = -1;
    this.inputRecorder.cancel();
    if (this.vocalTakeRecording) {
      this.vocalTakeToken++;
      this.vocalTakeRecording = false;
      this.vocalRecorder?.cancel();
    }
    for (const track of this.tracks) {
      track.armed = false;
      track.recording = false;
      this.stopTrackSources(track);
    }
    this.stopMetronome();
    this.startTime = 0;
    this.pushEvent('transport', 'Stop');
    this.emit();
  }

  private startTransportInternal(countInBars = 0) {
    const countInDur = countInBars * this.barDuration;
    this.startTime = this.ctx.currentTime + 0.16 + countInDur;
    this.playing = true;
    for (const track of this.tracks) {
      for (const layer of track.layers) {
        this.startLayerSource(track, layer, this.startTime, 0);
      }
    }
    this.startMetronome(this.startTime - countInDur);
    this.emit();
  }

  private restartTransport() {
    if (!this.playing) return;
    const wasPlaying = this.playing;
    for (const track of this.tracks) this.stopTrackSources(track);
    this.stopMetronome();
    if (wasPlaying) this.startTransportInternal(0);
  }

  setBpm(bpm: number, fromAI = false) {
    const next = Math.round(clamp(bpm, 40, 300) * 100) / 100;
    if (this.tracks.some((t) => t.recording || t.armed)) throw new Error('Pare a gravação antes de mudar o BPM.');
    if (this.vocalTakeRecording) throw new Error('Pare o take vocal antes de mudar o BPM.');
    this.bpm = next;
    this.master.fx.setBpm(next);
    if (this.playing) {
      this.restartTransport();
    }
    this.pushEvent('transport', `BPM ${next}${fromAI ? ' (AI)' : ''}`);
    this.emit();
  }

  setLoopBars(bars: number) {
    const valid = [1, 2, 4, 8, 16, 32];
    const next = valid.includes(bars) ? bars : 4;
    if (this.tracks.some((t) => t.layers.length)) {
      throw new Error('Limpe as faixas antes de alterar o comprimento do loop.');
    }
    if (this.tracks.some((t) => t.recording || t.armed)) throw new Error('Pare a gravação antes de alterar o loop.');
    this.loopBars = next;
    if (this.playing) this.restartTransport();
    this.pushEvent('transport', `Loop de ${next} compasso${next > 1 ? 's' : ''}`);
    this.emit();
  }

  setBeatsPerBar(beats: number) {
    const next = clamp(Math.round(beats), 2, 7);
    if (this.tracks.some((t) => t.layers.length || t.recording)) {
      throw new Error('Limpe as faixas antes de alterar a métrica.');
    }
    this.beatsPerBar = next;
    if (this.playing) this.restartTransport();
    this.emit();
  }

  setMetronome(on: boolean) {
    this.metronome = on;
    if (on && this.playing) {
      this.nextClickTime = this.ctx.currentTime + 0.05;
      this.clickIndex = 0;
    }
    this.emit();
  }

  setQuantize(mode: QuantizeMode) {
    this.quantize = mode;
    this.emit();
  }

  tapTempo() {
    const now = performance.now();
    const taps: number[] = (this as any)._taps || [];
    if (taps.length && now - taps[taps.length - 1] > 2200) taps.length = 0;
    taps.push(now);
    if (taps.length > 5) taps.shift();
    (this as any)._taps = taps;
    if (taps.length >= 2) {
      const intervals: number[] = [];
      for (let i = 1; i < taps.length; i++) intervals.push(taps[i] - taps[i - 1]);
      const avg = intervals.reduce((a, b) => a + b, 0) / intervals.length;
      if (avg > 150) this.setBpm(60000 / avg);
    }
    this.emit();
  }

  private nextBoundary(minLead: number) {
    if (this.quantize === 'off') return this.ctx.currentTime + 0.08;
    const unit = this.quantize === 'beat' ? this.beatDuration : this.barDuration;
    const target = this.ctx.currentTime + minLead;
    const elapsed = target - this.startTime;
    return this.startTime + Math.ceil(elapsed / unit) * unit;
  }

  private startMetronome(from: number) {
    this.nextClickTime = from;
    this.clickIndex = 0;
    if (this.clickTimer) clearInterval(this.clickTimer);
    this.clickTimer = setInterval(() => this.scheduleClicks(), 40);
    this.scheduleClicks();
  }

  private scheduleClicks() {
    if (!this.playing || !this.metronome) {
      if (this.nextClickTime < this.ctx.currentTime) this.nextClickTime = this.ctx.currentTime;
      return;
    }
    while (this.nextClickTime < this.ctx.currentTime + 0.25) {
      this.clickAt(this.nextClickTime, this.clickIndex % this.beatsPerBar === 0);
      this.nextClickTime += this.beatDuration;
      this.clickIndex++;
    }
  }

  private clickAt(time: number, accent: boolean) {
    if (!this.metronome) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.value = accent ? 1760 : 1100;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(accent ? 0.2 : 0.11, time + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.035);
    osc.connect(gain).connect(this.metronomeGain);
    osc.start(time);
    osc.stop(time + 0.05);
  }

  private stopMetronome() {
    if (this.clickTimer) clearInterval(this.clickTimer);
    this.clickTimer = null;
  }

  // ---------------------------------------------------------------- loops

  selectTrack(index: number) {
    this.selectedTrack = clamp(index, 0, TRACK_COUNT - 1);
    this.emit();
  }

  async armRecord(index: number, onLayer?: (layer: LoopLayer) => void): Promise<{ track: number; start: number; message: string }> {
    await this.ensureAudio();
    await this.ensureInput();
    const track = this.tracks[clamp(index, 0, TRACK_COUNT - 1)];
    if (!track) throw new Error('Faixa inválida');
    if (track.armed || track.recording) {
      this.cancelRecord(track.index);
      return { track: track.index, start: 0, message: 'Gravação cancelada' };
    }
    if (this.tracks.some((t) => t.recording || t.armed)) {
      throw new Error('Já existe uma gravação em andamento.');
    }
    let recordStart: number;
    let phaseAtRecord: number;
    if (!this.playing) {
      const countInBars = this.countIn > 0 ? this.countIn : 0;
      this.startTransportInternal(countInBars);
      recordStart = this.startTime;
      phaseAtRecord = 0;
    } else {
      recordStart = this.nextBoundary(0.22);
      phaseAtRecord = this.quantize === 'off' ? this.loopPhaseFraction() : (recordStart - this.startTime) % this.loopDuration / this.loopDuration;
    }
    this.selectedTrack = track.index;
    track.armed = true;
    track.recording = false;
    track.recordStart = recordStart;
    track.recordEnd = recordStart + this.loopDuration;
    track.phaseFraction = phaseAtRecord;
    if (this.autoProfile) this.applyProfile(track.index, this.profiler.current?.presetKey || 'auto', false);
    this.pushEvent('record', `${track.name}: gravando ${this.loopBars} compasso${this.loopBars > 1 ? 's' : ''} no próximo compasso`);
    this.emit();

    // UI-level state; the worklet takes care of exact sample boundaries.
    const markRecording = () => {
      if (this.tracks[track.index] === track && track.armed) {
        track.recording = true;
        track.armed = false;
        this.emit();
      }
    };
    setTimeout(markRecording, Math.max(0, (recordStart - this.ctx.currentTime) * 1000));

    const delay = Math.max(0, recordStart - this.ctx.currentTime);
    const startFrames = Math.round(recordStart * this.ctx.sampleRate);
    this.inputRecorder
      .arm(delay, this.loopDuration, 2)
      .then((result) => {
        if (!this.playing) return;
        if (startFrames !== this.recordToken) return;
        const buffer = this.toLoopBuffer(result);
        const layer: LoopLayer = {
          buffer,
          bpm: this.bpm,
          phaseFraction: phaseAtRecord,
          source: null,
        };
        track.layers.push(layer);
        track.instrument = this.profiler.current?.label || track.instrument;
        track.armed = false;
        track.recording = false;
        this.updatePeaks(track);
        this.startLayerSource(track, layer, this.ctx.currentTime + 0.02, this.loopPhaseFraction());
        this.pushEvent('record', `${track.name}: loop adicionado (${track.layers.length} camada${track.layers.length > 1 ? 's' : ''})`);
        this.emit();
        onLayer?.(layer);
      })
      .catch(() => {
        track.armed = false;
        track.recording = false;
        this.emit();
      });
    this.recordToken = startFrames;
    this.emit();
    return {
      track: track.index,
      start: recordStart,
      message: `Gravação agendada para ${track.name}. O loop dura ${this.loopBars} compasso${this.loopBars > 1 ? 's' : ''}.`,
    };
  }

  cancelRecord(index: number) {
    const track = this.tracks[clamp(index, 0, TRACK_COUNT - 1)];
    if (!track || (!track.armed && !track.recording)) return;
    this.inputRecorder.cancel();
    this.recordToken = -1;
    this.pendingAlignOnsets = null;
    track.armed = false;
    track.recording = false;
    this.pushEvent('record', `${track.name}: gravação cancelada`);
    this.emit();
  }

  private toLoopBuffer(audio: RecordedAudio) {
    const frames = audio.frames;
    const buffer = this.ctx.createBuffer(Math.max(2, audio.channels.length), frames, audio.sampleRate);
    const fade = Math.min(Math.floor(frames * 0.004), 512);
    // Two sources can arrive late relative to the transport that schedules
    // them: RigForge over the local link, and a captured Strudel pattern whose
    // cycle started mid-recording. Both corrections are rotations, so they
    // are summed and applied once, keeping the exact loop length.
    let shift = this.rigLatencyFrames(audio.sampleRate);
    if (this.pendingAlignOnsets) {
      const cycles = estimateCycleShift(audio.channels, frames, audio.sampleRate, this.pendingAlignOnsets, this.bpm);
      const cycleFrames = (60 / this.bpm) * 4 * audio.sampleRate;
      shift += Math.round(cycles * cycleFrames);
      this.pendingAlignOnsets = null;
    }
    shift = ((shift % frames) + frames) % frames;
    const circular = shift > 0 && shift < frames;
    for (let c = 0; c < buffer.numberOfChannels; c++) {
      const src = audio.channels[Math.min(c, audio.channels.length - 1)];
      const dst = buffer.getChannelData(c);
      if (circular) {
        for (let i = 0; i < frames; i++) dst[i] = src[(i + shift) % frames];
      } else {
        dst.set(src);
      }
      for (let i = 0; i < fade; i++) {
        dst[i] *= i / fade;
        dst[frames - 1 - i] *= i / fade;
      }
    }
    return buffer;
  }

  private startLayerSource(track: LoopTrack, layer: LoopLayer, when: number, phase: number) {
    this.stopLayerSource(layer);
    const source = this.ctx.createBufferSource();
    source.buffer = layer.buffer;
    source.loop = true;
    const rate = this.bpm / Math.max(1, layer.bpm);
    source.playbackRate.value = rate;
    const offset = (((phase - layer.phaseFraction) % 1) + 1) % 1;
    source.connect(track.chain.input);
    source.start(Math.max(this.ctx.currentTime, when), offset * layer.buffer.duration);
    layer.source = source;
  }

  private stopLayerSource(layer: LoopLayer) {
    if (!layer.source) return;
    try {
      layer.source.stop();
      layer.source.disconnect();
    } catch {
      /* noop */
    }
    layer.source = null;
  }

  private stopTrackSources(track: LoopTrack) {
    for (const layer of track.layers) this.stopLayerSource(layer);
  }

  private updatePeaks(track: LoopTrack) {
    if (!track.layers.length) {
      track.peaks = null;
      return;
    }
    const buckets = 900;
    const combinedMin = new Float32Array(buckets);
    const combinedMax = new Float32Array(buckets);
    for (const layer of track.layers) {
      const peaks = computePeaks(layer.buffer, buckets);
      for (let i = 0; i < buckets; i++) {
        combinedMin[i] = Math.min(combinedMin[i], peaks.min[i]);
        combinedMax[i] = Math.max(combinedMax[i], peaks.max[i]);
      }
    }
    track.peaks = { min: combinedMin, max: combinedMax };
  }

  undo(index: number) {
    const track = this.tracks[clamp(index, 0, TRACK_COUNT - 1)];
    if (!track) return;
    const layer = track.layers.pop();
    if (layer) {
      this.stopLayerSource(layer);
      this.updatePeaks(track);
      this.pushEvent('record', `${track.name}: última camada removida`);
      this.emit();
    }
  }

  clear(index: number) {
    const track = this.tracks[clamp(index, 0, TRACK_COUNT - 1)];
    if (!track) return;
    if (track.armed || track.recording) this.cancelRecord(index);
    this.stopTrackSources(track);
    track.layers = [];
    track.peaks = null;
    track.instrument = null;
    this.pushEvent('record', `${track.name}: limpo`);
    this.emit();
  }

  reverse(index: number) {
    const track = this.tracks[clamp(index, 0, TRACK_COUNT - 1)];
    if (!track || !track.layers.length) return;
    for (const layer of track.layers) {
      const old = layer.buffer;
      const reversed = this.ctx.createBuffer(old.numberOfChannels, old.length, old.sampleRate);
      for (let c = 0; c < old.numberOfChannels; c++) {
        const src = old.getChannelData(c);
        const dst = reversed.getChannelData(c);
        for (let i = 0; i < src.length; i++) dst[i] = src[src.length - 1 - i];
      }
      layer.buffer = reversed;
      if (layer.source) this.startLayerSource(track, layer, this.ctx.currentTime + 0.02, this.loopPhaseFraction());
    }
    this.updatePeaks(track);
    this.pushEvent('record', `${track.name}: invertido`);
    this.emit();
  }

  setTrackParam(index: number, param: string, value: any) {
    const track = this.tracks[clamp(index, 0, TRACK_COUNT - 1)];
    if (!track) return;
    switch (param) {
      case 'volume':
        track.volume = clamp(Number(value), 0, 1.2);
        break;
      case 'pan':
        track.pan = clamp(Number(value), -1, 1);
        track.chain.pan.pan.setTargetAtTime(track.pan, this.ctx.currentTime, 0.02);
        break;
      case 'low':
        track.low = clamp(Number(value), -18, 18);
        track.chain.low.gain.setTargetAtTime(track.low, this.ctx.currentTime, 0.02);
        break;
      case 'mid':
        track.mid = clamp(Number(value), -18, 18);
        track.chain.mid.gain.setTargetAtTime(track.mid, this.ctx.currentTime, 0.02);
        break;
      case 'high':
        track.high = clamp(Number(value), -18, 18);
        track.chain.high.gain.setTargetAtTime(track.high, this.ctx.currentTime, 0.02);
        break;
      case 'sendReverb':
        track.sendReverb = clamp(Number(value), 0, 1);
        track.chain.sendReverb.gain.setTargetAtTime(track.sendReverb, this.ctx.currentTime, 0.03);
        break;
      case 'sendDelay':
        track.sendDelay = clamp(Number(value), 0, 1);
        track.chain.sendDelay.gain.setTargetAtTime(track.sendDelay, this.ctx.currentTime, 0.03);
        break;
      case 'mute':
        track.mute = !!value;
        break;
      case 'solo':
        track.solo = !!value;
        break;
      case 'name':
        track.name = String(value).slice(0, 24);
        break;
      default:
        return;
    }
    this.applyMix();
    this.emit();
  }

  toggleMute(index: number) {
    const track = this.tracks[index];
    if (track) this.setTrackParam(index, 'mute', !track.mute);
  }

  toggleSolo(index: number) {
    const track = this.tracks[index];
    if (track) this.setTrackParam(index, 'solo', !track.solo);
  }

  applyMix() {
    const anySolo = this.tracks.some((t) => t.solo);
    for (const track of this.tracks) {
      const audible = !track.mute && (!anySolo || track.solo);
      const target = audible ? Math.pow(track.volume, 1.5) : 0;
      track.chain.volume.gain.setTargetAtTime(target, this.ctx.currentTime, 0.02);
    }
  }

  applyProfile(index: number, presetKey: string, announce = true) {
    const track = this.tracks[index];
    if (!track) return;
    const preset = presetKey === 'custom' || presetKey === 'auto' ? null : presetFor(presetKey);
    if (!preset) return;
    track.low = preset.low;
    track.mid = preset.mid;
    track.high = preset.high;
    track.sendReverb = preset.sendReverb / 100;
    track.sendDelay = preset.sendDelay / 100;
    track.volume = preset.volume;
    track.instrument = this.profiler.current?.label || track.instrument;
    track.chain.low.gain.setTargetAtTime(preset.low, this.ctx.currentTime, 0.04);
    track.chain.mid.gain.setTargetAtTime(preset.mid, this.ctx.currentTime, 0.04);
    track.chain.high.gain.setTargetAtTime(preset.high, this.ctx.currentTime, 0.04);
    track.chain.sendReverb.gain.setTargetAtTime(track.sendReverb, this.ctx.currentTime, 0.04);
    track.chain.sendDelay.gain.setTargetAtTime(track.sendDelay, this.ctx.currentTime, 0.04);
    this.applyMix();
    if (announce) this.pushEvent('profile', `${track.name}: preset "${presetKey}" aplicado`);
    this.emit();
  }

  applyDetectedProfile(index: number) {
    const key = this.profiler.current?.presetKey;
    if (!key || key === 'custom') return;
    this.applyProfile(index, key, true);
  }

  // ---------------------------------------------------------------- master / decks

  setMasterFx(param: string, value: number) {
    const v = clamp(value);
    switch (param) {
      case 'filter':
        this.masterValues.filter = v;
        this.master.setFilter(v);
        break;
      case 'drive':
        this.masterValues.drive = v;
        this.master.setDrive(v);
        break;
      case 'reverb':
        this.masterValues.reverb = v;
        this.master.setReverb(v);
        break;
      case 'delay':
        this.masterValues.delay = v;
        this.master.setDelay(v);
        break;
      case 'volume':
        this.masterValues.volume = v;
        this.master.setVolume(v);
        break;
      default:
        return;
    }
    this.emit();
  }

  setCrossfader(value: number) {
    this.crossfader = clamp(value);
    const x = this.crossfader * Math.PI * 0.5;
    this.decks.A.setCrossfaderGain(Math.cos(x));
    this.decks.B.setCrossfaderGain(Math.sin(x));
    this.emit();
  }

  async loadDeckFile(deck: DeckId, file: File) {
    await this.decks[deck].loadFile(file);
    this.pushEvent('deck', `Deck ${deck}: ${file.name}`);
  }

  async loadDeckUrl(deck: DeckId, url: string, name?: string) {
    await this.decks[deck].loadUrl(url, name);
    this.pushEvent('deck', `Deck ${deck}: ${name || url}`);
  }

  deckControl(deck: DeckId, action: string, value?: any) {
    const d = this.decks[deck];
    if (!d) throw new Error('Deck inválido');
    switch (action) {
      case 'play':
        d.play();
        break;
      case 'pause':
        d.pause();
        break;
      case 'toggle':
        d.toggle();
        break;
      case 'cue':
        d.cue();
        break;
      case 'sync': {
        const other = this.decks[deck === 'A' ? 'B' : 'A'];
        if (!d.bpm) throw new Error('Deck sem BPM analisado.');
        if (other.effectiveBpm) d.sync(other.effectiveBpm);
        else d.sync(this.bpm);
        break;
      }
      case 'pitch':
        d.setPitch(Number(value));
        break;
      case 'gain':
        d.setGain(Number(value));
        break;
      case 'eqLow':
        d.setEQ('low', Number(value));
        break;
      case 'eqMid':
        d.setEQ('mid', Number(value));
        break;
      case 'eqHigh':
        d.setEQ('high', Number(value));
        break;
      case 'filter':
        d.setFilter(Number(value));
        break;
      case 'sendReverb':
        d.setSend('reverb', Number(value));
        break;
      case 'sendDelay':
        d.setSend('delay', Number(value));
        break;
      case 'hotcue': {
        const idx = Number(value) - 1;
        if (idx >= 0 && idx < 4) d.jumpToCue(idx);
        break;
      }
      case 'clearCue': {
        const idx = Number(value) - 1;
        if (idx >= 0 && idx < 4) d.clearCue(idx);
        break;
      }
      case 'loop':
        d.toggleLoop(4, this.bpm);
        break;
      case 'seek':
        d.seek(Number(value));
        break;
      default:
        throw new Error(`Ação desconhecida: ${action}`);
    }
    this.emit();
  }

  // ---------------------------------------------------------------- capture / export

  async startCapture() {
    await this.ensureAudio();
    if (this.capturing) return;
    this.perfRecorder.startCapture();
    this.capturing = true;
    this.captureStart = this.ctx.currentTime;
    this.lastCaptureFile = null;
    this.pushEvent('capture', 'Gravação da performance iniciada');
    this.emit();
  }

  async stopCapture() {
    if (!this.capturing) return null;
    this.capturing = false;
    const audio = await this.perfRecorder.stopCapture();
    const filename = `loopforge_performance_${todayStamp()}.wav`;
    this.lastCaptureFile = filename;
    this.pushEvent('capture', `Performance pronta: ${filename}`);
    this.emit();
    return { audio, filename };
  }

  async exportMix(): Promise<{ blob: Blob; filename: string }> {
    const audio = mixTracks(
      this.tracks.map((t) => ({
        layers: t.layers.map((l) => ({ buffer: l.buffer, bpm: l.bpm })),
        volume: t.volume,
        pan: t.pan,
        mute: t.mute,
        solo: t.solo,
      })),
      this.bpm,
      this.loopBars,
      this.beatsPerBar,
      this.ctx.sampleRate,
      this.vocalTake ? { buffer: this.vocalTake.buffer, gain: 0.92 } : null,
    );
    const blob = encodeWav(audio.channels, audio.sampleRate, 24);
    this.pushEvent('export', this.vocalTake ? 'Mix exportado com voz (WAV)' : 'Mix do loop exportado em WAV');
    return { blob, filename: `loopforge_loop_${todayStamp()}.wav` };
  }

  async exportStem(index: number): Promise<{ blob: Blob; filename: string } | null> {
    const track = this.tracks[index];
    if (!track || !track.layers.length) return null;
    const audio = mixTracks(
      [
        {
          layers: track.layers.map((l) => ({ buffer: l.buffer, bpm: l.bpm })),
          volume: track.volume,
          pan: track.pan,
          mute: false,
          solo: true,
        },
      ],
      this.bpm,
      this.loopBars,
      this.beatsPerBar,
      this.ctx.sampleRate,
    );
    const blob = encodeWav(audio.channels, audio.sampleRate, 24);
    return { blob, filename: `loopforge_stem_${index + 1}_${todayStamp()}.wav` };
  }

  async captureWav() {
    if (!this.capturing) return null;
    const result = await this.stopCapture();
    if (!result) return null;
    const blob = encodeWav(result.audio.channels, result.audio.sampleRate, 24);
    return { blob, filename: result.filename };
  }

  // ---------------------------------------------------------------- state

  getInputSnapshot() {
    return {
      ready: this.inputReady,
      deviceId: this.inputDeviceId,
      deviceLabel: this.inputDeviceLabel,
      devices: this.inputDevices,
      gain: this.inputGainValue,
      monitor: this.monitor,
      level: this.inputLevel,
      peak: this.inputPeak,
      instrument: this.profiler.current,
      instrumentCandidates: this.profiler.candidates,
      tuner: this.profiler.tuner,
      learned: this.profiler.learned,
      midiDevices: this.midiDevices,
      rig: {
        connected: this.rigConnected,
        peer: this.rigPeer,
        receiving: this.rigReceiving,
        latencyMs: Math.round(this.rigLatency * 1000),
        underruns: this.rigUnderruns,
        framesIn: this.rigFramesIn,
        gain: this.rigGainValue,
      },
    };
  }

  getMasterSnapshot(): MasterSnapshot {
    const meters = this.master ? this.master.getMeters() : { peak: 0, reduction: 0 };
    return {
      filter: this.masterValues.filter,
      drive: this.masterValues.drive,
      reverb: this.masterValues.reverb,
      delay: this.masterValues.delay,
      volume: this.masterValues.volume,
      peak: meters.peak,
      reduction: meters.reduction,
    };
  }

  snapshot(view: ViewId = this.view): StateSnapshot {
    const tracks: TrackSnapshot[] = this.tracks.map((t, i) => ({
      index: i,
      name: t.name,
      layers: t.layers.length,
      hasAudio: t.hasAudio,
      muted: t.mute,
      soloed: t.solo,
      recording: t.recording,
      armed: t.armed,
      volume: t.volume,
      pan: t.pan,
      low: t.low,
      mid: t.mid,
      high: t.high,
      sendReverb: t.sendReverb,
      sendDelay: t.sendDelay,
      peak: 0,
      instrument: t.instrument,
    }));
    const capture: PerformanceSnapshot = {
      capturing: this.capturing,
      seconds: this.capturing && this.ctx ? Math.max(0, this.ctx.currentTime - this.captureStart) : 0,
      lastFile: this.lastCaptureFile,
    };
    return {
      version: '1.3.1',
      view,
      bpm: this.bpm,
      playing: this.playing,
      loopBars: this.loopBars,
      beatsPerBar: this.beatsPerBar,
      metronome: this.metronome,
      quantize: this.quantize,
      position: this.getPosition(),
      loopDuration: this.loopDuration,
      tracks,
      selectedTrack: this.selectedTrack,
      master: this.getMasterSnapshot(),
      input: this.getInputSnapshot(),
      vocal: this.getVocalSnapshot(),
      decks: this.decks ? [this.decks.A.snapshot(), this.decks.B.snapshot()] : [],
      crossfader: this.crossfader,
      capture,
      strudel: {
        loaded: this.strudelLoaded,
        playing: this.strudelPlaying,
        code: this.strudelCode,
        detail: this.strudelDetail,
      },
      bridge: {
        connected: this.bridgeConnected,
        url: this.bridgeUrl,
        aiBusy: this.aiBusy,
        lastEvent: this.events[0]?.message || null,
      },
      sessionName: this.sessionName,
      startedAt: this.captureStart ? Date.now() - capture.seconds * 1000 : Date.now(),
    };
  }

  instrumentPrediction(): InstrumentPrediction | null {
    return this.profiler.current;
  }
}

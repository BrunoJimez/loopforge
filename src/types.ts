export type ViewId = 'perform' | 'dj' | 'algo' | 'agent';
export type DeckId = 'A' | 'B';
export type QuantizeMode = 'bar' | 'beat' | 'off';

export interface LearnedInstrument {
  label: string;
  proto: number[];
  createdAt: number;
}

export interface InstrumentPrediction {
  id: string;
  label: string;
  confidence: number;
  presetKey: string;
}

export interface TunerReading {
  hz: number;
  note: string;
  cents: number;
  midi: number;
}

export interface TrackSnapshot {
  index: number;
  name: string;
  layers: number;
  hasAudio: boolean;
  muted: boolean;
  soloed: boolean;
  recording: boolean;
  armed: boolean;
  volume: number;
  pan: number;
  low: number;
  mid: number;
  high: number;
  sendReverb: number;
  sendDelay: number;
  peak: number;
  instrument: string | null;
}

export interface DeckSnapshot {
  id: DeckId;
  loaded: boolean;
  name: string;
  bpm: number;
  key: string;
  playing: boolean;
  position: number;
  duration: number;
  pitch: number;
  gain: number;
  eqLow: number;
  eqMid: number;
  eqHigh: number;
  filter: number;
  loop: boolean;
  hotcues: number[];
  peaksVersion: number;
}

export interface InputSnapshot {
  ready: boolean;
  deviceId: string;
  deviceLabel: string;
  devices: { id: string; label: string }[];
  gain: number;
  monitor: boolean;
  level: number;
  peak: number;
  instrument: InstrumentPrediction | null;
  instrumentCandidates: InstrumentPrediction[];
  tuner: TunerReading | null;
  learned: LearnedInstrument[];
  midiDevices: { id: string; name: string; manufacturer: string }[];
  rig: {
    connected: boolean;
    peer: boolean;
    receiving: boolean;
    latencyMs: number;
    underruns: number;
    framesIn: number;
    gain: number;
  };
}

export interface PerformanceSnapshot {
  capturing: boolean;
  seconds: number;
  lastFile: string | null;
}

export interface MasterSnapshot {
  filter: number;
  drive: number;
  reverb: number;
  delay: number;
  volume: number;
  peak: number;
  reduction: number;
}

export type VocalScale = 'chromatic' | 'major' | 'minor' | 'dorian' | 'phrygian' | 'pentatonic';

export interface VocalPitchReading {
  hz: number;
  midi: number;
  note: string;
  targetNote: string;
  cents: number;
  confidence: number;
}

export interface VocalSnapshot {
  ready: boolean;
  deviceId: string;
  deviceLabel: string;
  devices: { id: string; label: string }[];
  gain: number;
  mute: boolean;
  monitor: boolean;
  amount: number;
  speed: number;
  root: number;
  scale: VocalScale;
  tone: number;
  drive: number;
  space: number;
  echo: number;
  level: number;
  peak: number;
  pitch: VocalPitchReading | null;
  take: {
    ready: boolean;
    recording: boolean;
    seconds: number;
    peak: number;
    recordedAt: number | null;
  };
}

export interface BridgeSnapshot {
  connected: boolean;
  url: string;
  aiBusy: boolean;
  lastEvent: string | null;
}

export interface StateSnapshot {
  version: string;
  view: ViewId;
  bpm: number;
  playing: boolean;
  loopBars: number;
  beatsPerBar: number;
  metronome: boolean;
  quantize: QuantizeMode;
  position: { bar: number; beat: number; phase: number; countIn: number | null };
  loopDuration: number;
  tracks: TrackSnapshot[];
  selectedTrack: number;
  master: MasterSnapshot;
  input: InputSnapshot;
  vocal: VocalSnapshot;
  decks: DeckSnapshot[];
  crossfader: number;
  capture: PerformanceSnapshot;
  strudel: { loaded: boolean; playing: boolean; code: string; detail: string };
  bridge: BridgeSnapshot;
  sessionName: string;
  startedAt: number;
}

export interface CommandResult {
  ok: boolean;
  data?: unknown;
  error?: string;
}

export type CommandHandler = (payload: any) => Promise<unknown> | unknown;

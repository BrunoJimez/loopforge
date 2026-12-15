/**
 * Algorithmic pattern generator for Strudel.
 * Produces readable, editable code — not opaque one-liners.
 */

import { midiToName } from '../util';

export type PatternStyle =
  | 'techno'
  | 'house'
  | 'lofi'
  | 'dnb'
  | 'breaks'
  | 'trap'
  | 'afro'
  | 'ambient'
  | 'rock'
  | 'reggaeton'
  | 'hiphop'
  | 'rap'
  | 'pop'
  | 'dance'
  | 'reggae';
export type PatternScale = 'minor' | 'major' | 'dorian' | 'phrygian';
export type PatternDensity = 1 | 2 | 3;

export interface PatternOptions {
  style: PatternStyle;
  key: string;
  scale?: PatternScale;
  bpm?: number;
  density?: PatternDensity;
  seed?: number;
}

export interface GeneratedPattern {
  code: string;
  title: string;
  description: string;
  style: PatternStyle;
  bpm: number;
  key: string;
  scale: PatternScale;
}

export const PATTERN_STYLES: { id: PatternStyle; label: string; description: string; bpm: number; scale: PatternScale }[] = [
  { id: 'techno', label: 'Techno', description: 'Quatro no chão, hats em 16 avos e baixo ácido.', bpm: 132, scale: 'minor' },
  { id: 'house', label: 'House', description: 'Groove com acordes em contratempo.', bpm: 124, scale: 'minor' },
  { id: 'lofi', label: 'Lo-fi', description: 'Bateria espaçada, acordes macios e fita lenta.', bpm: 82, scale: 'dorian' },
  { id: 'dnb', label: 'Drum & Bass', description: 'Breakbeat rápido com sub-baixo rolante.', bpm: 174, scale: 'minor' },
  { id: 'breaks', label: 'Breaks', description: 'Breakbeat quebrado com viradas e fantasmas.', bpm: 140, scale: 'minor' },
  { id: 'trap', label: 'Trap', description: 'Half-time, 808 e hats picotados.', bpm: 140, scale: 'phrygian' },
  { id: 'afro', label: 'Afro House', description: 'Percussão orgânica e baixo dançante.', bpm: 112, scale: 'dorian' },
  { id: 'ambient', label: 'Ambient', description: 'Pads longos, drones e silêncio.', bpm: 60, scale: 'major' },
  { id: 'hiphop', label: 'Hip Hop', description: 'Boom bap moderno, sample quente e flow no meio do compasso.', bpm: 90, scale: 'minor' },
  { id: 'rap', label: 'Rap', description: 'Batida seca em half-time com espaço para a voz.', bpm: 88, scale: 'minor' },
  { id: 'rock', label: 'Rock', description: 'Riff distorcido, caixa no dois e quatro e parede de guitarra.', bpm: 136, scale: 'minor' },
  { id: 'pop', label: 'Pop', description: 'Refrão largo, acordes abertos e clap no dois e quatro.', bpm: 118, scale: 'major' },
  { id: 'dance', label: 'Dance', description: 'Quatro no chão, stabs de sintetizador e energia de festival.', bpm: 126, scale: 'minor' },
  { id: 'reggaeton', label: 'Reggaeton', description: 'Dembow, graves redondos e teclado tropical.', bpm: 94, scale: 'minor' },
  { id: 'reggae', label: 'Reggae', description: 'One drop, skank no contratempo e baixo redondo.', bpm: 76, scale: 'major' },
];

export const PATTERN_KEYS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

const SCALES: Record<PatternScale, number[]> = {
  minor: [0, 2, 3, 5, 7, 8, 10],
  major: [0, 2, 4, 5, 7, 9, 11],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  phrygian: [0, 1, 3, 5, 7, 8, 10],
};

const PROGRESSIONS: Record<PatternScale, number[][]> = {
  minor: [
    [0, 5, 3, 4],
    [0, 3, 5, 6],
    [0, 5, 4, 4],
    [0, 3, 4, 6],
  ],
  major: [
    [0, 4, 5, 3],
    [0, 5, 3, 4],
    [0, 3, 4, 5],
    [0, 4, 3, 3],
  ],
  dorian: [
    [0, 3, 0, 4],
    [0, 4, 3, 0],
  ],
  phrygian: [
    [0, 1, 0, 5],
    [0, 5, 1, 0],
  ],
};

const SCALE_LABEL: Record<PatternScale, string> = {
  minor: 'menor',
  major: 'maior',
  dorian: 'dórico',
  phrygian: 'frígio',
};

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function note(midi: number) {
  return midiToName(midi).toLowerCase();
}

function chordAt(rootPc: number, scale: number[], degree: number): number[] {
  const base = 48 + rootPc;
  const offsets = [degree, degree + 2, degree + 4].map((d) => {
    const octave = Math.floor(d / scale.length);
    return scale[((d % scale.length) + scale.length) % scale.length] + octave * 12;
  });
  return offsets.map((o) => base + o);
}

function sequence(values: string[]) {
  return `<${values.join(' ')}>`;
}

function chordSequence(chords: number[][]) {
  return `<${chords.map((chord) => `[${chord.map(note).join(',')}]`).join(' ')}>`;
}

export function generatePattern(options: Partial<PatternOptions> = {}): GeneratedPattern {
  const meta = PATTERN_STYLES.find((s) => s.id === options.style) || PATTERN_STYLES[0];
  const style = meta.id;
  const scale = options.scale || meta.scale;
  const bpm = Math.max(40, Math.min(300, Math.round(options.bpm ?? meta.bpm)));
  const density = (options.density ?? 2) as PatternDensity;
  const key = PATTERN_KEYS.includes(options.key || '') ? options.key! : 'C';
  const rootPc = PATTERN_KEYS.indexOf(key);
  const scaleNotes = SCALES[scale];
  const random = mulberry32(options.seed ?? Math.floor(Math.random() * 1e9));
  const progression = PROGRESSIONS[scale][Math.floor(random() * PROGRESSIONS[scale].length)];
  const chords = progression.map((degree) => chordAt(rootPc, scaleNotes, degree));
  const roots = chords.map((chord) => chord[0] - 12);
  const bassSeq = sequence(roots.map(note));
  const chordSeq = chordSequence(chords);
  const lines: string[] = [];
  const add = (line: string) => lines.push(line);

  add(`// LoopForge · ${meta.label} · ${key} ${SCALE_LABEL[scale]} · ${bpm} BPM`);
  add(`// ${meta.description}`);
  add(`setcpm(${bpm}/4)`);
  add('');
  add('stack(');

  const layer = (code: string) => add(`  ${code},`);

  if (style === 'techno') {
    layer(`s("bd*4").gain(0.95)`);
    layer(`s("~ cp ~ cp").room(0.22).gain(0.75)`);
    layer(`s("${density >= 2 ? 'hh*16' : 'hh*8'}").gain(${density >= 2 ? '0.26' : '0.32'}).pan(sine.range(-0.28, 0.28))`);
    layer(`note("${bassSeq}").s("sawtooth").lpf(420).lpq(7).gain(0.42)`);
    if (density >= 2) {
      layer(`note("${chordSeq}").struct("~ x ~ x ~ x ~ x").s("sawtooth").lpf(1800).room(0.3).gain(0.2)`);
    }
    if (density >= 3) {
      layer(`s("~ ~ ~ [rim rim] ~ ~ rim ~").gain(0.18).pan(0.35).room(0.18)`);
    }
  } else if (style === 'house') {
    layer(`s("bd*4").gain(0.92)`);
    layer(`s("~ cp ~ cp").room(0.3).gain(0.7)`);
    layer(`s("hh*8").gain(0.3).pan(0.12)`);
    layer(`s("~ ~ oh ~").gain(0.22).room(0.25)`);
    layer(`note("${chordSeq}").struct("x ~ x x ~ x ~ x").s("sawtooth").lpf(1500).room(0.4).gain(0.22)`);
    layer(`note("${bassSeq}").struct("x ~ x ~ x ~ x x").s("triangle").lpf(320).gain(0.4)`);
    if (density >= 3) {
      layer(`note("${chordSeq}").struct("~ x ~ ~ ~ x ~ ~").s("triangle").room(0.6).delay(0.35).gain(0.12)`);
    }
  } else if (style === 'lofi') {
    layer(`s("bd ~ ~ bd ~ ~ sd ~").gain(0.82).room(0.1)`);
    layer(`s("~ ~ hh ~ ~ ~ hh ~").gain(0.24).room(0.18)`);
    layer(`note("${chordSeq}").struct("x ~ x ~ x ~ x ~").s("triangle").room(0.45).gain(0.3)`);
    layer(`note("${bassSeq}").struct("x ~ ~ x ~ ~ x ~").s("sawtooth").lpf(260).gain(0.38)`);
    if (density >= 3) {
      layer(`note("${chordSeq}").struct("~ ~ x ~ ~ ~ x ~").s("sine").room(0.7).delay(0.3).gain(0.12)`);
    }
  } else if (style === 'dnb') {
    layer(`s("bd ~ ~ ~ ~ ~ bd ~").gain(0.95)`);
    layer(`s("~ ~ ~ ~ sd ~ ~ ~").gain(0.88)`);
    layer(`s("hh*16").gain(0.24).degradeBy(0.12)`);
    layer(`note("${bassSeq}").struct("x ~ x x ~ x ~ x").s("sawtooth").lpf(480).gain(0.4)`);
    if (density >= 2) {
      layer(`s("~ ~ ~ [sd sd] ~ ~ ~ ~").gain(0.2).room(0.2)`);
    }
    if (density >= 3) {
      layer(`note("${chordSeq}").struct("~ ~ ~ ~ x ~ ~ ~").s("sawtooth").lpf(2200).room(0.4).gain(0.14)`);
    }
  } else if (style === 'breaks') {
    layer(`s("bd ~ ~ bd ~ sd ~ ~").gain(0.9)`);
    layer(`s("~ ~ sd ~ ~ ~ sd [sd sd]").gain(0.45)`);
    layer(`s("hh*8").gain(0.26)`);
    layer(`note("${bassSeq}").struct("x ~ x x ~ x ~ x").s("sawtooth").lpf(520).gain(0.38)`);
    if (density >= 3) {
      layer(`s("~ cp ~ ~ ~ ~ cp ~").gain(0.16).room(0.3)`);
    }
  } else if (style === 'trap') {
    layer(`s("bd ~ ~ ~ bd ~ ~ ~").gain(0.95)`);
    layer(`s("~ ~ ~ ~ ~ ~ sd ~").gain(0.85)`);
    layer(`s("hh*16").gain(0.22).sometimesBy(0.35, x => x.fast(2))`);
    layer(`note("${bassSeq}").struct("x ~ ~ x ~ ~ x ~").s("sine").gain(0.6)`);
    if (density >= 2) {
      layer(`s("~ ~ ~ ~ ~ rim ~ ~").gain(0.16).room(0.2)`);
    }
    if (density >= 3) {
      layer(`note("${chordSeq}").struct("~ x ~ ~ ~ x ~ ~").s("triangle").room(0.5).gain(0.14)`);
    }
  } else if (style === 'afro') {
    layer(`s("bd*4").gain(0.85)`);
    layer(`s("~ ~ ~ cp ~ ~ ~ cp").gain(0.28).room(0.25)`);
    layer(`s("hh*8").gain(0.24).pan(sine.range(-0.4, 0.4))`);
    layer(`s("~ rim ~ ~ ~ rim ~ ~").gain(0.2)`);
    layer(`note("${bassSeq}").struct("x ~ x x ~ x x ~").s("triangle").lpf(400).gain(0.42)`);
    if (density >= 2) {
      layer(`note("${chordSeq}").struct("~ x ~ x ~ x ~ x").s("sawtooth").lpf(1300).room(0.35).gain(0.16)`);
    }
    if (density >= 3) {
      layer(`s("~ ~ ~ ~ ~ [rim rim] ~ ~").gain(0.12).pan(-0.3)`);
    }
  } else if (style === 'hiphop') {
    layer(`s("bd ~ ~ bd ~ ~ bd ~").gain(0.88)`);
    layer(`s("~ ~ sd ~ ~ ~ sd ~").gain(0.7).room(0.18)`);
    layer(`s("hh*8").gain(0.24).pan(sine.range(-0.2, 0.2))`);
    layer(`note("${chordSeq}").struct("x ~ ~ x ~ ~ x ~").s("triangle").lpf(1400).room(0.35).gain(0.22)`);
    layer(`note("${bassSeq}").struct("x ~ x ~ ~ x ~ x").s("triangle").lpf(300).gain(0.42)`);
    if (density >= 2) {
      layer(`s("~ ~ ~ [sd sd] ~ ~ ~ ~").gain(0.16).room(0.2)`);
    }
    if (density >= 3) {
      layer(`note("${chordSeq}").struct("~ x ~ ~ ~ x ~ ~").s("sine").room(0.6).delay(0.35).gain(0.1)`);
    }
  } else if (style === 'rap') {
    layer(`s("bd ~ ~ ~ bd ~ ~ ~").gain(0.95)`);
    layer(`s("~ ~ ~ ~ sd ~ ~ ~").gain(0.84)`);
    layer(`s("hh*8").gain(0.26).degradeBy(0.08)`);
    layer(`note("${bassSeq}").struct("x ~ ~ x ~ ~ x ~").s("sine").lpf(220).gain(0.52)`);
    if (density >= 2) {
      layer(`s("~ ~ rim ~ ~ ~ rim ~").gain(0.18).pan(0.28).room(0.15)`);
    }
    if (density >= 3) {
      layer(`note("${chordSeq}").struct("~ x ~ ~ ~ x ~ ~").s("triangle").room(0.5).gain(0.13)`);
    }
  } else if (style === 'rock') {
    layer(`s("bd ~ ~ bd ~ ~ bd ~").gain(0.92)`);
    layer(`s("~ ~ sd ~ ~ ~ sd ~").gain(0.8)`);
    layer(`s("hh*8").gain(0.3)`);
    layer(`note("${chordSeq}").struct("x ~ x x ~ x ~ x").s("sawtooth").lpf(2600).lpq(2).gain(0.26)`);
    layer(`note("${bassSeq}").struct("x x ~ x x x ~ x").s("sawtooth").lpf(520).gain(0.42)`);
    if (density >= 3) {
      layer(`note("${chordSeq}").struct("~ ~ ~ ~ x ~ ~ ~").s("square").lpf(3400).room(0.25).gain(0.12)`);
    }
  } else if (style === 'pop') {
    layer(`s("bd ~ bd ~ bd ~ bd ~").gain(0.9)`);
    layer(`s("~ ~ sd ~ ~ ~ sd ~").gain(0.7).room(0.15)`);
    layer(`s("hh*8").gain(0.22).pan(sine.range(-0.18, 0.18))`);
    layer(`note("${chordSeq}").struct("x ~ x ~ x ~ x ~").s("triangle").lpf(1800).room(0.45).gain(0.26)`);
    layer(`note("${bassSeq}").struct("x ~ x ~ x ~ x ~").s("triangle").lpf(420).gain(0.4)`);
    if (density >= 3) {
      layer(`note("${chordSeq}").struct("~ ~ x ~ ~ ~ x ~").s("sine").room(0.6).delay(0.4).gain(0.12)`);
    }
  } else if (style === 'dance') {
    layer(`s("bd*4").gain(0.95)`);
    layer(`s("~ ~ cp ~ ~ ~ cp ~").gain(0.6).room(0.2)`);
    layer(`s("hh*16").gain(0.22).degradeBy(0.15)`);
    layer(`note("${chordSeq}").struct("~ x ~ x ~ x ~ x").s("sawtooth").lpf(2400).room(0.25).gain(0.22)`);
    layer(`note("${bassSeq}").struct("~ x ~ x ~ x ~ x").s("sawtooth").lpf(500).gain(0.4)`);
    if (density >= 3) {
      layer(`s("~ ~ ~ [rim rim] ~ ~ ~ ~").gain(0.16).room(0.3)`);
    }
  } else if (style === 'reggaeton') {
    layer(`s("bd ~ ~ bd ~ ~ bd ~").gain(0.9)`);
    layer(`s("~ ~ ~ sd ~ ~ sd ~").gain(0.66)`);
    layer(`s("~ rim rim ~ ~ rim rim ~").gain(0.26).room(0.12)`);
    layer(`note("${bassSeq}").struct("x ~ x x ~ x ~ x").s("triangle").lpf(350).gain(0.46)`);
    layer(`note("${chordSeq}").struct("~ x ~ x ~ x ~ x").s("triangle").room(0.3).gain(0.18)`);
    if (density >= 3) {
      layer(`s("~ ~ ~ ~ ~ [rim rim] ~ ~").gain(0.12).pan(-0.28).room(0.2)`);
    }
  } else if (style === 'reggae') {
    layer(`s("~ ~ ~ bd ~ ~ ~ ~").gain(0.9)`);
    layer(`s("~ ~ ~ rim ~ ~ ~ ~").gain(0.6)`);
    layer(`s("hh*8").gain(0.22).pan(0.16)`);
    layer(`note("${chordSeq}").struct("~ x ~ x ~ x ~ x").s("triangle").room(0.3).gain(0.2)`);
    layer(`note("${bassSeq}").struct("x ~ ~ x x ~ x ~").s("sine").lpf(300).gain(0.5)`);
    if (density >= 3) {
      layer(`note("${chordSeq}").struct("~ ~ ~ ~ ~ x ~ ~").s("sine").delay(0.45).room(0.5).gain(0.1)`);
    }
  } else {
    // ambient
    layer(`note("${chordSeq}").s("sine").attack(2).release(5).room(0.9).gain(0.24)`);
    layer(`note("${bassSeq}").s("sawtooth").lpf(380).attack(3).release(6).room(0.6).gain(0.16)`);
    if (density >= 2) {
      layer(`note("${chordSeq}").struct("~ ~ x ~ ~ ~ x ~").s("triangle").attack(1).release(3).room(0.8).delay(0.4).gain(0.1)`);
    }
    if (density >= 3) {
      layer(`s("~ ~ ~ ~ ~ ~ ~ ~").room(0.9).gain(0.001)`);
    }
  }

  // Remove the trailing comma from the final layer.
  if (lines[lines.length - 1].endsWith(',')) {
    lines[lines.length - 1] = lines[lines.length - 1].slice(0, -1);
  }
  add(')');
  add('');
  add('// Dica: troque os padrões entre aspas e use Ctrl+Enter para avaliar.');

  const title = `${meta.label} · ${key} ${SCALE_LABEL[scale]}`;
  return {
    code: lines.join('\n'),
    title,
    description: `${meta.description} ${density === 1 ? 'Textura enxuta' : density === 2 ? 'Arranjo médio' : 'Arranjo denso'} · ${bpm} BPM.`,
    style,
    bpm,
    key,
    scale,
  };
}

export interface PatternExample {
  id: string;
  title: string;
  description: string;
  code: string;
}

export const EXAMPLES: PatternExample[] = [
  {
    id: 'techno',
    title: 'Techno essential',
    description: 'bd*4, hats em 16 avos e baixo ácido',
    code: `setcpm(132/4)

stack(
  s("bd*4").gain(0.95),
  s("~ cp ~ cp").room(0.22).gain(0.75),
  s("hh*16").gain(0.26).pan(sine.range(-0.28, 0.28)),
  note("<c2 c2 eb2 g1>").s("sawtooth").lpf(420).lpq(7).gain(0.42),
  note("<[c3,eb3,g3] [ab3,c4,eb4] [bb3,eb4,g4] [g3,bb3,d4]>").struct("~ x ~ x ~ x ~ x").s("sawtooth").lpf(1800).room(0.3).gain(0.2)
)`,
  },
  {
    id: 'house',
    title: 'House chords',
    description: 'Piano house, 124 BPM, acordes sincopados',
    code: `setcpm(124/4)

stack(
  s("bd*4").gain(0.92),
  s("~ cp ~ cp").room(0.3),
  s("hh*8").gain(0.3),
  s("~ ~ oh ~").gain(0.22).room(0.25),
  note("<[c3,eb3,g3] [f3,ab3,c4] [ab3,c4,eb4] [bb3,d4,f4]>").struct("x ~ x x ~ x ~ x").s("sawtooth").lpf(1500).room(0.4).gain(0.22),
  note("<c2 f2 ab2 bb2>").struct("x ~ x ~ x ~ x x").s("triangle").lpf(320).gain(0.4)
)`,
  },
  {
    id: 'lofi',
    title: 'Lo-fi study',
    description: '82 BPM, fita quente e acordes espaçados',
    code: `setcpm(82/4)

stack(
  s("bd ~ ~ bd ~ ~ sd ~").gain(0.82).room(0.1),
  s("~ ~ hh ~ ~ ~ hh ~").gain(0.24).room(0.18),
  note("<[c3,e3,g3,b3] [a2,c3,e3,g3] [f2,a2,c3,e3] [g2,b2,d3,f3]>").struct("x ~ x ~ x ~ x ~").s("triangle").room(0.45).gain(0.3),
  note("<c2 a1 f1 g1>").struct("x ~ ~ x ~ ~ x ~").s("sawtooth").lpf(260).gain(0.38)
)`,
  },
  {
    id: 'dnb',
    title: 'Drum & bass roller',
    description: '174 BPM, amen quebrado e sub-baixo',
    code: `setcpm(174/4)

stack(
  s("bd ~ ~ ~ ~ ~ bd ~").gain(0.95),
  s("~ ~ ~ ~ sd ~ ~ ~").gain(0.88),
  s("hh*16").gain(0.24).degradeBy(0.12),
  s("~ ~ ~ [sd sd] ~ ~ ~ ~").gain(0.2).room(0.2),
  note("<c2 c2 eb2 f1>").struct("x ~ x x ~ x ~ x").s("sawtooth").lpf(480).gain(0.4)
)`,
  },
  {
    id: 'ambient',
    title: 'Ambient drift',
    description: '60 BPM, pads longos e drone',
    code: `setcpm(60/4)

stack(
  note("<[c4,e4,g4,b4] [a3,c4,e4,g4] [f3,a3,c4,e4] [g3,b3,d4,f4]>").s("sine").attack(2).release(5).room(0.9).gain(0.24),
  note("<c2 a1 f1 g1>").s("sawtooth").lpf(380).attack(3).release(6).room(0.6).gain(0.16),
  note("<[c5,e5,g5] [a4,c5,e5] [f4,a4,c5] [g4,b4,d5]>").struct("~ ~ x ~ ~ ~ x ~").s("triangle").attack(1).release(3).room(0.8).delay(0.4).gain(0.1)
)`,
  },
];

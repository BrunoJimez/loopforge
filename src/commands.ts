import type { App } from './app';
import { generateLyrics, LYRIC_GENRES, LYRIC_LANGUAGES, type LyricGenre, type LyricLanguage } from './core/lyrics';
import { generatePattern, PATTERN_KEYS, PATTERN_STYLES, type PatternStyle } from './core/patterns';
import { PEDALBOARD_PRESETS, processWithPedalboard, type PedalboardPreset } from './core/pedalboard';
import type { DeckId, QuantizeMode, ViewId } from './types';
import { downloadBlob, todayStamp } from './util';

export type CommandHandler = (payload: any) => Promise<unknown> | unknown;
export type CommandRegistry = Record<string, CommandHandler>;

const VIEWS: ViewId[] = ['perform', 'dj', 'algo', 'agent'];
const TRACK_PARAMS = ['volume', 'pan', 'low', 'mid', 'high', 'sendReverb', 'sendDelay', 'mute', 'solo', 'name'];

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function createCommands(app: App): CommandRegistry {
  const engine = () => app.engine;

  return {
    // ------------------------------------------------------------- transport
    'transport.play': async () => {
      await engine().play();
      return { playing: true, bpm: engine().bpm };
    },
    'transport.stop': () => {
      engine().stop();
      return { playing: false };
    },
    'transport.toggle': async () => {
      if (engine().playing) engine().stop();
      else await engine().play();
      return { playing: engine().playing };
    },
    'transport.setBpm': (payload) => {
      const bpm = Number(payload?.bpm ?? payload?.value);
      if (!Number.isFinite(bpm)) throw new Error('Informe um BPM numérico.');
      engine().setBpm(bpm, true);
      return { bpm: engine().bpm };
    },
    'transport.setLoopBars': (payload) => {
      const bars = Number(payload?.bars ?? payload?.value);
      if (!Number.isFinite(bars)) throw new Error('Informe a quantidade de compassos.');
      engine().setLoopBars(bars);
      return { loopBars: engine().loopBars };
    },
    'transport.setBeatsPerBar': (payload) => {
      const beats = Number(payload?.beats ?? payload?.value);
      if (!Number.isFinite(beats)) throw new Error('Informe a métrica.');
      engine().setBeatsPerBar(beats);
      return { beatsPerBar: engine().beatsPerBar };
    },
    'transport.setMetronome': (payload) => {
      engine().setMetronome(Boolean(payload?.on));
      return { metronome: engine().metronome };
    },
    'transport.setQuantize': (payload) => {
      const mode = payload?.mode as QuantizeMode;
      if (!['bar', 'beat', 'off'].includes(mode)) throw new Error('Quantize deve ser bar, beat ou off.');
      engine().setQuantize(mode);
      return { quantize: engine().quantize };
    },
    'transport.tapTempo': () => {
      engine().tapTempo();
      return { bpm: engine().bpm };
    },
    'transport.position': () => engine().getPosition(),

    // ---------------------------------------------------------------- tracks
    'track.select': (payload) => {
      const index = Number(payload?.index);
      if (!Number.isInteger(index) || index < 0 || index > 7) throw new Error('Faixa inválida (0–7).');
      engine().selectTrack(index);
      return { selectedTrack: engine().selectedTrack };
    },
    'track.record': async (payload) => {
      const index = Number(payload?.index ?? engine().selectedTrack);
      if (!Number.isInteger(index) || index < 0 || index > 7) throw new Error('Faixa inválida (0–7).');
      const action = payload?.action || 'start';
      if (action === 'cancel') {
        engine().cancelRecord(index);
        return { index, recording: false, message: 'Gravação cancelada.' };
      }
      const result = await engine().armRecord(index);
      return { ...result, index };
    },
    'track.set': (payload) => {
      const index = Number(payload?.index);
      if (!Number.isInteger(index) || index < 0 || index > 7) throw new Error('Faixa inválida (0–7).');
      const param = String(payload?.param || '');
      if (!TRACK_PARAMS.includes(param)) throw new Error(`Parâmetro inválido. Use: ${TRACK_PARAMS.join(', ')}.`);
      engine().setTrackParam(index, param, payload?.value);
      const track = engine().tracks[index];
      return { index, param, value: (track as any)[param] };
    },
    'track.undo': (payload) => {
      const index = Number(payload?.index ?? engine().selectedTrack);
      engine().undo(index);
      return { index, layers: engine().tracks[index]?.layers.length ?? 0 };
    },
    'track.clear': (payload) => {
      const index = Number(payload?.index ?? engine().selectedTrack);
      engine().clear(index);
      return { index, cleared: true };
    },
    'track.reverse': (payload) => {
      const index = Number(payload?.index ?? engine().selectedTrack);
      engine().reverse(index);
      return { index, reversed: true };
    },
    'track.applyProfile': (payload) => {
      const index = Number(payload?.index ?? engine().selectedTrack);
      engine().applyDetectedProfile(index);
      return { index, applied: true, instrument: engine().profiler.current?.label ?? null };
    },
    'track.list': () =>
      engine().tracks.map((t) => ({
        index: t.index,
        name: t.name,
        layers: t.layers.length,
        hasAudio: t.hasAudio,
        mute: t.mute,
        solo: t.solo,
        recording: t.recording,
        armed: t.armed,
        volume: t.volume,
        instrument: t.instrument,
      })),

    // ---------------------------------------------------------------- master
    'master.set': (payload) => {
      const param = String(payload?.param || '');
      if (!['filter', 'drive', 'reverb', 'delay', 'volume'].includes(param)) {
        throw new Error('Parâmetro de master inválido: filter, drive, reverb, delay ou volume.');
      }
      const value = Number(payload?.value);
      if (!Number.isFinite(value)) throw new Error('Informe um valor numérico entre 0 e 1.');
      engine().setMasterFx(param, value);
      return { param, value, master: engine().getMasterSnapshot() };
    },
    'master.crossfader': (payload) => {
      const value = Number(payload?.value);
      if (!Number.isFinite(value)) throw new Error('Informe um valor entre 0 (A) e 1 (B).');
      engine().setCrossfader(value);
      return { crossfader: engine().crossfader };
    },
    'master.snapshot': () => engine().getMasterSnapshot(),

    // ------------------------------------------------------------------ decks
    'deck.load': async (payload) => {
      const deck = String(payload?.deck || 'A').toUpperCase() as DeckId;
      if (!['A', 'B'].includes(deck)) throw new Error('Deck inválido (A ou B).');
      const url = String(payload?.url || '');
      if (!url) throw new Error('Informe a URL do áudio.');
      await engine().loadDeckUrl(deck, url, payload?.name ? String(payload.name) : undefined);
      return engine().decks[deck].snapshot();
    },
    'deck.control': (payload) => {
      const deck = String(payload?.deck || 'A').toUpperCase() as DeckId;
      if (!['A', 'B'].includes(deck)) throw new Error('Deck inválido (A ou B).');
      const action = String(payload?.action || '');
      engine().deckControl(deck, action, payload?.value);
      return engine().decks[deck].snapshot();
    },
    'deck.snapshot': (payload) => {
      const deck = String(payload?.deck || 'A').toUpperCase() as DeckId;
      return engine().decks[deck]?.snapshot() ?? null;
    },

    // ---------------------------------------------------------------- strudel
    'strudel.eval': async (payload) => {
      const code = String(payload?.code || '');
      if (!code.trim()) throw new Error('Envie o código Strudel.');
      await app.evaluateStrudel(code);
      return { playing: true, code };
    },
    'strudel.stop': () => {
      app.stopStrudel();
      return { playing: false };
    },
    'strudel.status': () => ({
      loaded: engine().strudelLoaded,
      playing: engine().strudelPlaying,
      detail: engine().strudelDetail,
      code: engine().strudelCode,
    }),
    'strudel.generate': (payload) => {
      const style = String(payload?.style || 'techno') as PatternStyle;
      if (!PATTERN_STYLES.some((s) => s.id === style)) {
        throw new Error(`Estilo inválido. Use: ${PATTERN_STYLES.map((s) => s.id).join(', ')}.`);
      }
      const key = String(payload?.key || 'C');
      if (!PATTERN_KEYS.includes(key)) throw new Error(`Tonalidade inválida. Use: ${PATTERN_KEYS.join(', ')}.`);
      const density = Number(payload?.density || 2);
      const generated = generatePattern({
        style,
        key,
        scale: payload?.scale,
        bpm: Number(payload?.bpm || engine().bpm),
        density: density >= 3 ? 3 : density <= 1 ? 1 : 2,
        seed: payload?.seed != null ? Number(payload.seed) : undefined,
      });
      return generated;
    },
    'strudel.generateAndPlay': async (payload) => {
      const generated = (await (app.commands['strudel.generate'] as CommandHandler)(payload)) as ReturnType<typeof generatePattern>;
      await app.evaluateStrudel(generated.code);
      return generated;
    },
    'lyrics.generate': (payload) => {
      const genre = String(payload?.genre || 'rap') as LyricGenre;
      if (!LYRIC_GENRES.some((item) => item.id === genre)) {
        throw new Error(`Gênero inválido. Use: ${LYRIC_GENRES.map((item) => item.id).join(', ')}.`);
      }
      const language = String(payload?.language || 'pt') as LyricLanguage;
      if (!LYRIC_LANGUAGES.some((item) => item.id === language)) {
        throw new Error(`Idioma inválido. Use: ${LYRIC_LANGUAGES.map((item) => item.id).join(', ')}.`);
      }
      return generateLyrics({
        genre,
        language,
        theme: payload?.theme != null ? String(payload.theme) : undefined,
        seed: payload?.seed != null ? Number(payload.seed) : undefined,
      });
    },
    'lyrics.show': (payload) => {
      const composition = app.generateTeleprompter({
        genre: payload?.genre != null ? String(payload.genre) : undefined,
        language: payload?.language != null ? String(payload.language) : undefined,
        theme: payload?.theme != null ? String(payload.theme) : undefined,
        seed: payload?.seed != null ? Number(payload.seed) : undefined,
      });
      return { ...composition, ticker: true };
    },
    'teleprompter.show': () => {
      app.setTeleprompterVisible(true);
      return { visible: true };
    },
    'teleprompter.hide': () => {
      app.setTeleprompterVisible(false);
      return { visible: false };
    },

    // ------------------------------------------------------------------- vocal
    'vocal.activate': async (payload) => {
      const label = await engine().selectVocalInput(payload?.deviceId ? String(payload.deviceId) : undefined);
      return { label, vocal: engine().getVocalSnapshot() };
    },
    'vocal.snapshot': () => engine().getVocalSnapshot(),
    'vocal.set': (payload) => {
      const param = String(payload?.param || '');
      if (!param) throw new Error('Informe o parâmetro vocal: gain, mute, monitor, amount, speed, root, scale, tone, drive, space ou echo.');
      engine().setVocalParam(param, payload?.value);
      return { param, value: payload?.value, vocal: engine().getVocalSnapshot() };
    },
    'vocal.take': () => {
      // A full loop take can outlast the bridge command timeout, so it runs in
      // the background and the agent polls vocal.snapshot for the result.
      if (engine().vocalTakeRecording) throw new Error('Já existe um take vocal sendo gravado.');
      void engine()
        .recordVocalTake()
        .catch((error) => engine().pushEvent('vocal', `Take vocal falhou: ${error?.message || error}`));
      return { started: true, take: engine().getVocalSnapshot().take };
    },
    'vocal.cancelTake': () => {
      engine().cancelVocalTake();
      return { recording: false };
    },
    'vocal.clearTake': () => {
      engine().clearVocalTake();
      return { take: engine().getVocalSnapshot().take };
    },

    // ---------------------------------------------------------------- session
    'session.snapshot': () => engine().snapshot(app.currentView),
    'session.setName': (payload) => {
      const name = String(payload?.name || '').trim();
      engine().sessionName = name.slice(0, 64) || 'Sessão sem nome';
      engine().emit();
      return { sessionName: engine().sessionName };
    },
    'session.exportMix': async () => {
      if (!engine().tracks.some((t) => t.hasAudio) && !engine().vocalTake) {
        throw new Error('Nenhuma faixa com áudio (ou take vocal) para exportar.');
      }
      const { blob, filename } = await engine().exportMix();
      downloadBlob(blob, filename);
      return { filename, bytes: blob.size, vocal: Boolean(engine().vocalTake) };
    },
    'session.pedalboard': async (payload) => {
      const preset = String(payload?.preset || 'master') as PedalboardPreset;
      if (!PEDALBOARD_PRESETS.some((item) => item.id === preset)) {
        throw new Error(`Preset inválido. Use: ${PEDALBOARD_PRESETS.map((item) => item.id).join(', ')}.`);
      }
      if (!engine().tracks.some((t) => t.hasAudio) && !engine().vocalTake) {
        throw new Error('Nenhuma faixa com áudio (ou take vocal) para processar.');
      }
      const { blob, filename } = await engine().exportMix();
      const processed = await processWithPedalboard(blob, preset, filename);
      downloadBlob(processed.blob, processed.filename);
      return {
        preset,
        source: filename,
        filename: processed.filename,
        bytes: processed.blob.size,
      };
    },
    'session.exportStems': async () => {
      const files: string[] = [];
      for (let i = 0; i < engine().tracks.length; i++) {
        if (!engine().tracks[i].hasAudio) continue;
        const result = await engine().exportStem(i);
        if (!result) continue;
        downloadBlob(result.blob, result.filename);
        files.push(result.filename);
        await sleep(240);
      }
      if (!files.length) throw new Error('Nenhuma faixa com áudio para exportar.');
      return { files };
    },
    'session.capture': async (payload) => {
      const action = String(payload?.action || 'start');
      if (action === 'stop') {
        const result = await engine().stopCapture();
        if (!result) throw new Error('A captura não estava ativa.');
        const { encodeWav } = await import('./core/wav');
        const blob = encodeWav(result.audio.channels, result.audio.sampleRate, 24);
        downloadBlob(blob, result.filename);
        return { capturing: false, filename: result.filename, bytes: blob.size };
      }
      await engine().startCapture();
      return { capturing: true };
    },
    'session.exportProject': () => {
      app.exportProject();
      return { exported: true, filename: `loopforge_project_${todayStamp()}.json` };
    },
    'session.clear': () => {
      app.clearAll(false);
      return { cleared: true };
    },

    // -------------------------------------------------------------------- app
    'view.set': (payload) => {
      const view = String(payload?.view || '') as ViewId;
      if (!VIEWS.includes(view)) throw new Error(`Visão inválida. Use: ${VIEWS.join(', ')}.`);
      app.setView(view);
      return { view };
    },
    'app.toast': (payload) => {
      app.toast(String(payload?.title || 'LoopForge'), String(payload?.message || ''), payload?.kind || 'info');
      return { shown: true };
    },
    'app.help': () => {
      app.openHelp();
      return { open: true };
    },
    'app.settings': () => {
      app.openSettings();
      return { open: true };
    },
    'app.state': () => engine().snapshot(app.currentView),
  };
}

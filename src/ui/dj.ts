import type { App } from '../app';
import type { Deck } from '../core/deck';
import type { DeckId } from '../types';
import { clamp, formatTime } from '../util';
import { $, on } from './dom';
import { icon } from './icons';
import { knob, type KnobHandle } from './knob';
import { drawDeckWave } from './waveform';

interface DeckRefs {
  root: HTMLElement;
  name: HTMLElement;
  bpm: HTMLElement;
  key: HTMLElement;
  time: HTMLElement;
  canvas: HTMLCanvasElement;
  empty: HTMLElement;
  play: HTMLButtonElement;
  cue: HTMLButtonElement;
  sync: HTMLButtonElement;
  loop: HTMLButtonElement;
  hotcues: HTMLButtonElement[];
  pitch: HTMLInputElement;
  pitchLabel: HTMLElement;
  knobs: KnobHandle[];
  file: HTMLInputElement;
}

export class DjView {
  el: HTMLElement;
  private decks: Record<DeckId, DeckRefs> = {} as any;
  private crossfader!: HTMLInputElement;
  private masterMeter!: HTMLElement;
  private masterKnobs: KnobHandle[] = [];
  private masterReadout!: HTMLElement;

  constructor(private app: App) {
    this.el = document.createElement('div');
    this.el.className = 'view dj';
    this.el.innerHTML = `
      <div class="view-head">
        <div>
          <div class="eyebrow">DJ Performance · 2 decks</div>
          <h2>Misture. Sincronize. Processe.</h2>
          <p>Carregue faixas em WAV, MP3, OGG ou FLAC. LoopForge analisa BPM e tonalidade, gera a waveform e entrega EQ, filtro, hot cues e sync por deck.</p>
        </div>
        <div class="head-actions">
          <button class="btn sm" id="dj-help">${icon('keyboard', 13)} Visão geral</button>
          <button class="btn sm" id="dj-import">${icon('upload', 13)} Carregar faixas</button>
        </div>
      </div>
      <div class="dj-grid">
        ${this.deckMarkup('A')}
        <section class="card mixer">
          <div class="mixer-head">MIXER</div>
          <div class="crossfader-wrap">
            <div class="mixer-section-label"><span>A · CROSSFADER</span><span>B</span></div>
            <input type="range" id="dj-crossfader" min="0" max="1" step="0.001" value="0.5" aria-label="Crossfader" />
            <div class="crossfader-labels"><span class="a">DECK A</span><span class="b">DECK B</span></div>
          </div>
          <div class="mixer-section-label"><span>MASTER</span><span id="dj-gr">GR 0.0</span></div>
          <div class="mixer-master-meter">
            <div class="meter vertical"><div class="fill" id="dj-master-meter"></div></div>
            <div class="meter vertical"><div class="fill" id="dj-master-meter-r"></div></div>
            <div class="side"><span>OUT</span><b id="dj-master-db">−∞</b><span>dBFS</span></div>
          </div>
          <div class="mixer-knobs" id="dj-master-knobs"></div>
          <div class="preset-hint">SYNC usa o BPM analisado.<br />Loop de 4 beats no deck.</div>
        </section>
        ${this.deckMarkup('B')}
      </div>
    `;

    this.buildDeck('A');
    this.buildDeck('B');
    this.crossfader = $('#dj-crossfader', this.el) as HTMLInputElement;
    this.masterMeter = $('#dj-master-meter', this.el);
    this.masterReadout = $('#dj-master-db', this.el);
    on(this.crossfader, 'input', () => this.app.engine.setCrossfader(parseFloat(this.crossfader.value)));
    on($('#dj-import', this.el), 'click', () => this.decks.A.file.click());
    on($('#dj-help', this.el), 'click', () => this.app.openHelp());
    this.buildMasterKnobs();
    this.app.engine.on(() => this.update());
    this.update();
  }

  private deckMarkup(id: DeckId) {
    return `
      <section class="card deck ${id === 'B' ? 'deck-b' : ''}" data-deck="${id}">
        <div class="deck-head">
          <div class="deck-badge">${id}</div>
          <div class="deck-title"><div class="name" data-el="name">Carregar faixa</div><div class="artist" data-el="artist">Arraste um arquivo de áudio ou clique em abrir</div></div>
          <div class="deck-actions">
            <button class="icon-btn sm bordered" data-el="load" title="Carregar arquivo">${icon('folder', 13)}</button>
          </div>
        </div>
        <div class="deck-stats">
          <div class="deck-stat"><span class="lbl">BPM</span><span class="val" data-el="bpm">—</span></div>
          <div class="deck-stat"><span class="lbl">KEY</span><span class="val" data-el="key">—</span></div>
          <div class="deck-stat"><span class="lbl">TIME</span><span class="val" data-el="time">00:00</span></div>
          <div class="deck-stat"><span class="lbl">PITCH</span><span class="val" data-el="pitch">0.0%</span></div>
        </div>
        <div class="deck-wave" data-el="wave">
          <canvas></canvas>
          <div class="empty" data-el="empty">${icon('upload', 16)} SOLTE UMA FAIXA AQUI</div>
          <div class="wave-time" data-el="wave-time">00:00 / 00:00</div>
        </div>
        <div class="deck-transport">
          <button class="deck-play" data-el="play" title="Play / Pause">${icon('play', 18)}</button>
          <button class="deck-cue" data-el="cue" title="Cue / voltar ao hot cue 1">CUE</button>
          <button class="deck-sync" data-el="sync" title="Sincronizar BPM">${icon('link', 11)} SYNC</button>
          <button class="deck-loop" data-el="loop" title="Loop de 4 beats">4 BEAT</button>
        </div>
        <div class="hotcues" data-el="hotcues">
          ${[1, 2, 3, 4].map((n) => `<button class="hotcue" data-cue="${n}"><span class="idx">H${n}</span><span class="time" data-cue-time="${n}">SET</span></button>`).join('')}
        </div>
        <div class="pitch-row">
          <span class="label">PITCH</span>
          <input type="range" min="-16" max="16" step="0.1" value="0" data-el="pitch-range" aria-label="Pitch" />
          <span class="value" data-el="pitch-value">0.0%</span>
        </div>
        <div class="deck-knobs" data-el="knobs"></div>
        <input type="file" accept="audio/*,.wav,.mp3,.ogg,.flac,.m4a" hidden data-el="file" style="display:none" />
      </section>
    `;
  }

  private buildDeck(id: DeckId) {
    const root = $(`[data-deck="${id}"]`, this.el) as HTMLElement;
    const deck = this.app.engine.decks[id];
    const file = $('[data-el="file"]', root) as HTMLInputElement;
    const play = $('[data-el="play"]', root) as HTMLButtonElement;
    const cue = $('[data-el="cue"]', root) as HTMLButtonElement;
    const sync = $('[data-el="sync"]', root) as HTMLButtonElement;
    const loop = $('[data-el="loop"]', root) as HTMLButtonElement;
    const pitch = $('[data-el="pitch-range"]', root) as HTMLInputElement;
    const knobsRow = $('[data-el="knobs"]', root);
    const deckRefs: DeckRefs = {
      root,
      name: $('[data-el="name"]', root),
      bpm: $('[data-el="bpm"]', root),
      key: $('[data-el="key"]', root),
      time: $('[data-el="time"]', root),
      canvas: $('canvas', root),
      empty: $('[data-el="empty"]', root),
      play,
      cue,
      sync,
      loop,
      hotcues: Array.from(root.querySelectorAll('.hotcue')),
      pitch,
      pitchLabel: $('[data-el="pitch-value"]', root),
      knobs: [],
      file,
    };

    on($('[data-el="load"]', root), 'click', () => file.click());
    on(file, 'change', () => {
      const selected = file.files?.[0];
      if (selected) this.loadFile(id, selected);
      file.value = '';
    });
    on(play, 'click', () => {
      if (!deck.buffer) return file.click();
      deck.toggle();
    });
    on(cue, 'click', () => deck.cue());
    on(loop, 'click', () => deck.toggleLoop(4, this.app.engine.bpm));
    on(sync, 'click', () => {
      const other = this.app.engine.decks[id === 'A' ? 'B' : 'A'];
      const target = other.effectiveBpm || this.app.engine.bpm;
      deck.sync(target);
      this.app.toast('Sync', `Deck ${id} sincronizado a ${target.toFixed(1)} BPM.`, 'info');
    });
    on(pitch, 'input', () => deck.setPitch(parseFloat(pitch.value)));
    pitch.addEventListener('dblclick', () => deck.setPitch(0));

    deckRefs.hotcues.forEach((button, index) => {
      on(button, 'click', () => deck.jumpToCue(index));
      button.addEventListener('contextmenu', (event) => {
        event.preventDefault();
        deck.clearCue(index);
      });
    });

    const wave = $('[data-el="wave"]', root);
    on(wave, 'click', (event) => {
      if (!deck.buffer) return;
      const rect = wave.getBoundingClientRect();
      deck.seek(((event.clientX - rect.left) / rect.width) * deck.duration);
    });
    ['dragover', 'dragenter'].forEach((type) => {
      root.addEventListener(type, (event) => {
        event.preventDefault();
        root.style.borderColor = id === 'A' ? 'rgba(90,215,255,.5)' : 'rgba(255,179,92,.5)';
      });
    });
    ['dragleave', 'drop'].forEach((type) => {
      root.addEventListener(type, (event) => {
        event.preventDefault();
        root.style.borderColor = '';
      });
    });
    on(root, 'drop', (event) => {
      const dropped = event.dataTransfer?.files?.[0];
      if (dropped) this.loadFile(id, dropped);
    });

    const knobDefs: { action: string; label: string; value: number; min: number; max: number }[] = [
      { action: 'gain', label: 'GAIN', value: 0.9, min: 0, max: 1.4 },
      { action: 'eqLow', label: 'LOW', value: 0, min: -26, max: 8 },
      { action: 'eqMid', label: 'MID', value: 0, min: -26, max: 8 },
      { action: 'eqHigh', label: 'HIGH', value: 0, min: -26, max: 8 },
      { action: 'filter', label: 'FILTER', value: 0.5, min: 0, max: 1 },
    ];
    this.decks[id] = deckRefs;
    knobDefs.forEach((def) => {
      const handle = knob({
        label: def.label,
        min: def.min,
        max: def.max,
        value: def.value,
        step: 0.01,
        format: (v) =>
          def.action.startsWith('eq')
            ? `${v > 0 ? '+' : ''}${v.toFixed(1)}`
            : def.action === 'filter'
              ? v < 0.49
                ? 'LPF'
                : v > 0.51
                  ? 'HPF'
                  : 'OFF'
              : `${Math.round(v * 100)}%`,
        onChange: (v) => {
          const map: Record<string, string> = { gain: 'gain', eqLow: 'eqLow', eqMid: 'eqMid', eqHigh: 'eqHigh', filter: 'filter' };
          this.app.engine.deckControl(id, map[def.action], v);
        },
        accent: id === 'A' ? '#5ad7ff' : '#ffb35c',
      });
      knobsRow.appendChild(handle.el);
      deckRefs.knobs.push(handle);
    });
  }

  private buildMasterKnobs() {
    const row = $('#dj-master-knobs', this.el);
    const defs = [
      { param: 'reverb', label: 'SPACE', value: 0.18 },
      { param: 'delay', label: 'ECHO', value: 0.12 },
      { param: 'filter', label: 'FILTER', value: 1 },
      { param: 'drive', label: 'DRIVE', value: 0 },
      { param: 'volume', label: 'MASTER', value: 0.9 },
    ];
    this.masterKnobs = defs.map((def) => {
      const handle = knob({
        label: def.label,
        min: 0,
        max: 1,
        value: def.value,
        step: 0.01,
        format: (v) => `${Math.round(v * 100)}%`,
        onChange: (v) => this.app.engine.setMasterFx(def.param, v),
      });
      row.appendChild(handle.el);
      return handle;
    });
  }

  private async loadFile(id: DeckId, file: File) {
    this.app.toast('Analisando faixa', `${file.name} — decodificando e detectando BPM...`, 'info');
    try {
      await this.app.engine.loadDeckFile(id, file);
      this.app.toast('Faixa carregada', `${file.name} no deck ${id}.`, 'info');
      this.update();
    } catch (error: any) {
      this.app.toast('Formato não suportado', error?.message || 'Tente WAV, MP3, OGG ou FLAC.', 'error');
    }
  }

  update() {
    const deckA = this.app.engine.decks.A;
    const deckB = this.app.engine.decks.B;
    this.syncDeck('A', deckA);
    this.syncDeck('B', deckB);
    if (document.activeElement !== this.crossfader) this.crossfader.value = String(this.app.engine.crossfader);
    const master = this.app.engine.getMasterSnapshot();
    this.masterKnobs.forEach((k, i) => k.set([master.reverb, master.delay, master.filter, master.drive, master.volume][i]));
    $('#dj-gr', this.el).textContent = `GR ${master.reduction.toFixed(1)}`;
    this.updateMasterMeters();
  }

  private syncDeck(id: DeckId, deck: Deck) {
    const refs = this.decks[id];
    const loaded = !!deck.buffer;
    refs.name.textContent = loaded ? deck.name : 'Carregar faixa';
    refs.name.closest('.deck-title')!.querySelector('.artist')!.textContent = loaded
      ? `Deck ${id} · ${deck.buffer?.numberOfChannels === 2 ? 'stereo' : 'mono'} · ${formatTime(deck.duration)}`
      : 'Arraste um arquivo de áudio ou clique em abrir';
    refs.empty.style.display = loaded ? 'none' : 'flex';
    refs.bpm.textContent = deck.bpm ? deck.bpm.toFixed(1) : loaded && deck.analyser === 'pending' ? '…' : '—';
    const keyLabel = deck.key && deck.key !== '-' ? deck.key : '—';
    const keyUncertain = loaded && deck.key !== '-' && deck.keyConfidence < 0.35;
    refs.key.textContent = keyUncertain ? `${keyLabel}?` : keyLabel;
    refs.key.title = loaded
      ? `Tonalidade estimada por análise espectral · confiança ${Math.round(deck.keyConfidence * 100)}%`
      : 'Carregue uma faixa para analisar a tonalidade';
    refs.bpm.title = loaded
      ? `Tempo estimado por autocorrelação · confiança ${Math.round(deck.bpmConfidence * 100)}%`
      : 'Carregue uma faixa para analisar o BPM';
    refs.time.textContent = formatTime(deck.getPosition());
    refs.pitchLabel.textContent = `${deck.pitch > 0 ? '+' : ''}${deck.pitch.toFixed(1)}%`;
    if (document.activeElement !== refs.pitch) refs.pitch.value = String(Math.round(deck.pitch * 10) / 10);
    refs.play.innerHTML = icon(deck.playing ? 'pause' : 'play', 18);
    refs.play.classList.toggle('playing', deck.playing);
    refs.loop.classList.toggle('on', deck.loopActive);
    refs.hotcues.forEach((button, index) => {
      const cue = deck.hotcues[index];
      button.classList.toggle('set', cue != null);
      const time = button.querySelector('.time') as HTMLElement;
      time.textContent = cue != null ? formatTime(cue) : 'SET';
    });
    const waveTime = refs.root.querySelector('[data-el="wave-time"]') as HTMLElement;
    waveTime.textContent = `${formatTime(deck.getPosition())} / ${formatTime(deck.duration)}`;
    const values = [deck.gain, deck.eqLow, deck.eqMid, deck.eqHigh, deck.filter];
    refs.knobs.forEach((k, i) => k.set(values[i]));
  }

  tick() {
    const phase = (deck: Deck) => (deck.buffer ? deck.getPosition() : 0);
    const deckA = this.app.engine.decks.A;
    const deckB = this.app.engine.decks.B;
    drawDeckWave(this.decks.A.canvas, deckA);
    drawDeckWave(this.decks.B.canvas, deckB);
    this.decks.A.time.textContent = formatTime(phase(deckA));
    this.decks.B.time.textContent = formatTime(phase(deckB));
    const waveTimeA = this.decks.A.root.querySelector('[data-el="wave-time"]') as HTMLElement;
    const waveTimeB = this.decks.B.root.querySelector('[data-el="wave-time"]') as HTMLElement;
    waveTimeA.textContent = `${formatTime(phase(deckA))} / ${formatTime(deckA.duration)}`;
    waveTimeB.textContent = `${formatTime(phase(deckB))} / ${formatTime(deckB.duration)}`;
    this.updateMasterMeters();
  }

  private updateMasterMeters() {
    const master = this.app.engine.getMasterSnapshot();
    const value = clamp(master.peak * 1.25, 0, 1);
    this.masterMeter.style.transform = `scaleY(${value})`;
    const right = this.el.querySelector('#dj-master-meter-r') as HTMLElement | null;
    if (right) right.style.transform = `scaleY(${value})`;
    this.masterReadout.textContent =
      master.peak > 0.0002 ? `${(20 * Math.log10(master.peak)).toFixed(1)}` : '−∞';
  }
}

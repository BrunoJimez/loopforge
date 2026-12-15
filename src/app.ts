import { BridgeClient } from './bridge';
import { createCommands, type CommandRegistry } from './commands';
import { patternOnsets } from './core/align';
import { Engine, type LoopLayer } from './core/engine';
import { PEDALBOARD_PRESETS, processWithPedalboard, type PedalboardPreset } from './core/pedalboard';
import { RigLinkClient } from './core/rig-link';
import { StrudelEngine } from './core/strudel';
import { encodeWav } from './core/wav';
import type { StateSnapshot, ViewId } from './types';
import { downloadBlob, escapeHtml, todayStamp } from './util';
import { $ } from './ui/dom';
import { Header } from './ui/header';
import { icon } from './ui/icons';
import { openHelp, openSettings } from './ui/settings';
import { Teleprompter } from './ui/teleprompter';

type ToastKind = 'info' | 'error' | 'success';

interface ViewInstance {
  el: HTMLElement;
  update?: () => void;
  tick?: () => void;
  onShow?: () => void;
}

const RAIL_ITEMS: { id: ViewId; label: string; icon: string; hint: string }[] = [
  { id: 'perform', label: 'Perform', icon: 'loop', hint: 'Loopstation de 8 faixas' },
  { id: 'dj', label: 'DJ', icon: 'disc', hint: 'Dois decks, mixer e crossfader' },
  { id: 'algo', label: 'Algoritmos', icon: 'terminal', hint: 'Strudel / Tidal patterns' },
  { id: 'agent', label: 'Agente', icon: 'cpu', hint: 'Ponte para opencode e MCP' },
];

export class App {
  engine = new Engine();
  strudel = new StrudelEngine(() => this.engine.ctx ?? null);
  bridge: BridgeClient;
  rigLink: RigLinkClient;
  commands: CommandRegistry;
  header: Header;
  teleprompter: Teleprompter;
  currentView: ViewId = 'perform';
  views: Partial<Record<ViewId, ViewInstance>> = {};
  onBridgeChange: (() => void) | null = null;

  private rail!: HTMLElement;
  private viewRoot!: HTMLElement;
  private statusbar!: HTMLElement;
  private lastStatus = 0;
  private keyboardBound = false;

  private get downloadNote() {
    return /Electron/i.test(navigator.userAgent) ? ' · salvo em Downloads' : '';
  }

  constructor() {
    this.commands = createCommands(this);
    this.bridge = new BridgeClient(
      this,
      () => this.engine.snapshot(this.currentView),
      (name, payload) => this.executeCommand(name, payload),
    );
    this.rigLink = new RigLinkClient(this.engine);

    this.buildRail();
    this.buildStatusbar();
    this.header = new Header(this);
    this.teleprompter = new Teleprompter(this);
    window.addEventListener('loopforge:lyrics', (event) => {
      const composition = (event as CustomEvent).detail;
      if (composition) this.teleprompter.show(composition);
    });

    this.rail.addEventListener('click', (event) => {
      const button = (event.target as HTMLElement).closest('[data-view]') as HTMLElement | null;
      if (!button) return;
      this.setView(button.dataset.view as ViewId);
    });

    this.engine.on(() => this.refreshChrome());
    this.strudel.onUpdate = () => this.syncStrudel();

    this.bindKeyboard();
    this.bindFirstGesture();
    requestAnimationFrame(() => this.loop());
    this.boot();
  }

  // ------------------------------------------------------------------ shell

  private buildRail() {
    this.rail = $('#rail');
    this.rail.innerHTML = `
      <div class="rail-nav">
        ${RAIL_ITEMS.map(
          (item) => `
          <button class="rail-btn" data-view="${item.id}" title="${item.hint}" aria-label="${item.label}">
            ${icon(item.icon, 20)}
            <span>${item.label}</span>
          </button>`,
        ).join('')}
      </div>
      <div class="rail-spacer"></div>
      <div class="rail-foot"><span class="dot"></span><span>v1.3</span></div>
    `;
  }

  private buildStatusbar() {
    this.statusbar = $('#statusbar');
    this.statusbar.innerHTML = `
      <div class="item" id="sb-engine"><span class="dot"></span><span>MOTOR</span></div>
      <div class="item dim" id="sb-rate"><span class="dot"></span><span>— kHz</span></div>
      <div class="item dim" id="sb-bridge"><span class="dot"></span><span>PONTE OFFLINE</span></div>
      <div class="item dim" id="sb-strudel"><span class="dot"></span><span>STRUDEL OFF</span></div>
      <div class="item dim" id="sb-lyrics"><span class="dot"></span><span>LYRICS</span></div>
      <div class="spacer"></div>
      <div class="right">
        <span id="sb-pos">1 . 1</span>
        <span>MCP · 127.0.0.1:4700</span>
        <span>v1.3</span>
      </div>
    `;
    this.statusbar.addEventListener('click', (event) => {
      if ((event.target as HTMLElement).closest('#sb-lyrics')) this.teleprompter.toggle();
    });
  }

  private boot() {
    const savedView = localStorage.getItem('loopforge.view') as ViewId | null;
    const view = savedView && RAIL_ITEMS.some((i) => i.id === savedView) ? savedView : 'perform';

    const reveal = () => {
      this.setView(view);
      this.bridge.connect();
      this.rigLink.start();
      const curtain = $('#boot-curtain');
      curtain?.classList.add('hide');
      setTimeout(() => curtain?.remove(), 700);
      this.updateStatusbar();
    };

    this.engine.ready
      .then(reveal)
      .catch((error) => {
        const text = $('#boot-curtain .boot-text');
        if (text) text.textContent = `Falha ao iniciar o áudio: ${error?.message || error}`;
        this.toast(
          'Motor de áudio indisponível',
          'Abra o app em localhost, use Chrome/Edge e permita o áudio. O processador AudioWorklet não pôde ser carregado.',
          'error',
        );
        setTimeout(reveal, 1600);
      });
  }

  private bindFirstGesture() {
    const unlock = () => {
      this.engine.resume();
      this.engine.initMidi().catch(() => undefined);
      document.removeEventListener('pointerdown', unlock, true);
    };
    document.addEventListener('pointerdown', unlock, { capture: true });
  }

  private bindKeyboard() {
    if (this.keyboardBound) return;
    this.keyboardBound = true;
    window.addEventListener('keydown', (event) => {
      const target = event.target as HTMLElement;
      if (target.closest('input, textarea, select, [contenteditable="true"]')) return;
      if ($('#modal-root').children.length) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      switch (event.key) {
        case ' ':
          event.preventDefault();
          this.toggleTransport();
          break;
        case 'Escape':
          this.stopTransport();
          break;
        case 'r':
        case 'R':
          event.preventDefault();
          this.toggleRecord();
          break;
        case 'u':
        case 'U':
          this.engine.undo(this.engine.selectedTrack);
          break;
        case 'm':
        case 'M':
          this.engine.toggleMute(this.engine.selectedTrack);
          break;
        case 's':
        case 'S':
          this.engine.toggleSolo(this.engine.selectedTrack);
          break;
        case 't':
        case 'T':
          this.engine.tapTempo();
          break;
        case 'f':
        case 'F':
          this.engine.reverse(this.engine.selectedTrack);
          break;
        case 'h':
        case 'H':
          this.toggleVocalMonitor();
          break;
        case '?':
          this.openHelp();
          break;
        case '[':
          try {
            this.engine.setBpm(this.engine.bpm - 1);
          } catch (error: any) {
            this.toast('BPM travado', error.message, 'error');
          }
          break;
        case ']':
          try {
            this.engine.setBpm(this.engine.bpm + 1);
          } catch (error: any) {
            this.toast('BPM travado', error.message, 'error');
          }
          break;
        default:
          if (/^[1-8]$/.test(event.key)) this.engine.selectTrack(parseInt(event.key, 10) - 1);
      }
    });
  }

  private loop() {
    requestAnimationFrame(() => this.loop());
    this.header?.tick();
    this.views[this.currentView]?.tick?.();
    const now = performance.now();
    if (now - this.lastStatus > 420) {
      this.lastStatus = now;
      this.updateStatusbar();
    }
  }

  private refreshChrome() {
    this.rail.querySelectorAll('[data-view]').forEach((el) => {
      el.classList.toggle('active', (el as HTMLElement).dataset.view === this.currentView);
    });
    if (this.currentView === 'agent') this.views.agent?.update?.();
  }

  updateChrome() {
    this.refreshChrome();
    this.updateStatusbar();
  }

  private updateStatusbar() {
    if (!this.statusbar) return;
    const engine = this.engine;
    const rate = engine.ctx?.sampleRate || 0;
    const engineEl = $('#sb-engine', this.statusbar);
    const rateEl = $('#sb-rate', this.statusbar);
    const bridgeEl = $('#sb-bridge', this.statusbar);
    const strudelEl = $('#sb-strudel', this.statusbar);
    const posEl = $('#sb-pos', this.statusbar);

    engineEl.className = `item ${engine.initialized ? '' : 'warn'}`;
    engineEl.innerHTML = `<span class="dot"></span><span>${engine.initialized ? 'MOTOR ONLINE' : 'MOTOR…'}</span>`;
    rateEl.className = 'item dim';
    rateEl.innerHTML = `<span class="dot"></span><span>${rate ? (rate / 1000).toFixed(1).replace('.', ',') : '—'} kHz · ${engine.beatsPerBar}/4</span>`;
    bridgeEl.className = `item ${engine.bridgeConnected ? '' : 'dim'}`;
    bridgeEl.innerHTML = `<span class="dot"></span><span>${engine.bridgeConnected ? 'PONTE LOCAL' : this.bridge.wasConnected ? 'PONTE RECONECTANDO' : 'PONTE OFFLINE'}</span>`;
    strudelEl.className = `item ${engine.strudelPlaying ? '' : 'dim'}`;
    strudelEl.innerHTML = `<span class="dot"></span><span>${engine.strudelPlaying ? 'STRUDEL LIVE' : engine.strudelLoaded ? 'STRUDEL PRONTO' : 'STRUDEL OFF'}</span>`;
    const lyricsEl = $('#sb-lyrics', this.statusbar);
    if (lyricsEl) {
      lyricsEl.className = `item ${this.teleprompter?.visible ? '' : 'dim'}`;
      lyricsEl.innerHTML = `<span class="dot"></span><span>${this.teleprompter?.visible ? 'LYRICS ON' : 'LYRICS OFF'}</span>`;
    }
    const position = engine.getPosition();
    posEl.textContent = engine.playing ? `${String(position.bar).padStart(2, '0')} . ${position.beat}` : 'PARADO';
  }

  // ------------------------------------------------------------------ views

  setView(view: ViewId) {
    if (!RAIL_ITEMS.some((item) => item.id === view)) return;
    this.currentView = view;
    this.engine.view = view;
    localStorage.setItem('loopforge.view', view);

    if (!this.views[view]) {
      this.views[view] = this.createView(view);
    }
    const instance = this.views[view]!;
    this.viewRoot = $('#view-root');
    this.viewRoot.replaceChildren(instance.el);
    this.viewRoot.scrollTop = 0;
    instance.onShow?.();
    instance.update?.();
    this.refreshChrome();
    this.engine.emit();
  }

  private createView(view: ViewId): ViewInstance {
    switch (view) {
      case 'perform': {
        const PerformView = this.lazyPerform();
        return new PerformView(this);
      }
      case 'dj': {
        const DjView = this.lazyDj();
        return new DjView(this);
      }
      case 'algo': {
        const AlgoView = this.lazyAlgo();
        return new AlgoView(this);
      }
      case 'agent': {
        const AgentView = this.lazyAgent();
        return new AgentView(this);
      }
    }
  }

  // Dynamic imports keep the initial bundle lean; all classes are local chunks.
  private lazyPerform() {
    return PerformViewCache;
  }
  private lazyDj() {
    return DjViewCache;
  }
  private lazyAlgo() {
    return AlgoViewCache;
  }
  private lazyAgent() {
    return AgentViewCache;
  }

  // --------------------------------------------------------------- shortcuts

  async toggleTransport() {
    try {
      if (this.engine.playing) this.engine.stop();
      else await this.engine.play();
    } catch (error: any) {
      this.toast('Audio bloqueado', error?.message || 'Interaja com a página para liberar o áudio.', 'error');
    }
  }

  stopTransport() {
    this.engine.stop();
  }

  async toggleRecord() {
    try {
      const result = await this.engine.armRecord(this.engine.selectedTrack);
      this.toast('Gravação', result.message, 'info');
    } catch (error: any) {
      this.toast('Não foi possível gravar', error?.message || String(error), 'error');
    }
  }

  async activateInput(deviceId?: string) {
    try {
      const label = await this.engine.selectInput(deviceId);
      this.toast('Entrada ativa', `${label} · ${this.engine.profiler.current?.label || 'analisando instrumento…'}`, 'success');
    } catch (error: any) {
      this.toast(
        'Entrada indisponível',
        error?.message?.includes('Permission')
          ? 'Permissão de microfone negada. Libere o acesso no navegador e tente novamente.'
          : error?.message || 'Nenhum dispositivo de entrada encontrado.',
        'error',
      );
    }
  }

  async activateVocalInput(deviceId?: string) {
    try {
      const label = await this.engine.selectVocalInput(deviceId);
      this.toast('Voz ativa', `${label} · autotune e filtros prontos · OUVIR (H) para se escutar`, 'success');
    } catch (error: any) {
      this.toast(
        'Voz indisponível',
        error?.message?.includes('Permission')
          ? 'Permissão de microfone negada. Libere o acesso no navegador e tente novamente.'
          : error?.message || 'Nenhum microfone de voz encontrado.',
        'error',
      );
    }
  }

  toggleVocalMonitor() {
    const on = !this.engine.vocalMonitor;
    this.engine.setVocalMonitor(on);
    if (!this.engine.vocalReady) {
      this.toast('Retorno da voz', 'Ative o microfone da Voz para se escutar enquanto ajusta os efeitos.', 'info');
      return;
    }
    this.toast(
      on ? 'Retorno da voz ligado' : 'Retorno da voz desligado',
      on
        ? 'Você está ouvindo a voz com os efeitos. Use fones para evitar microfonia.'
        : 'A voz continua indo para o REC OUT, mas não volta nos alto-falantes.',
      'info',
    );
  }

  async recordVocalTake() {
    if (this.engine.vocalTakeRecording) {
      this.engine.cancelVocalTake();
      return;
    }
    try {
      await this.engine.recordVocalTake();
      this.toast('Take vocal', 'A voz foi capturada alinhada ao loop e entra no Mix WAV.', 'success');
    } catch (error: any) {
      if (/cancel/i.test(String(error?.message || ''))) return;
      this.toast('Take vocal falhou', error?.message || String(error), 'error');
    }
  }

  async toggleCapture() {
    if (!this.engine.capturing) {
      await this.engine.startCapture();
      this.toast('REC OUT', 'A performance está sendo gravada em WAV. Clique novamente para finalizar.', 'info');
      return;
    }
    const result = await this.engine.stopCapture();
    if (!result) return;
    const blob = encodeWav(result.audio.channels, result.audio.sampleRate, 24);
    downloadBlob(blob, result.filename);
    this.toast('Performance exportada', `${result.filename}${this.downloadNote}`, 'success');
  }

  async exportMix() {
    if (!this.engine.tracks.some((track) => track.hasAudio) && !this.engine.vocalTake) {
      this.toast('Nada para exportar', 'Grave pelo menos uma faixa ou um take vocal antes de exportar o mix.', 'error');
      return;
    }
    try {
      const { blob, filename } = await this.engine.exportMix();
      downloadBlob(blob, filename);
      const megabytes = (blob.size / 1024 / 1024).toFixed(1);
      const voice = this.engine.vocalTake ? ' + voz' : '';
      this.toast('Mix exportado', `${filename} · ${megabytes} MB · WAV 24-bit${voice}${this.downloadNote}`, 'success');
    } catch (error: any) {
      this.toast('Falha na exportação', error?.message || String(error), 'error');
    }
  }

  async processPedalboard(preset: PedalboardPreset = 'master') {
    if (!PEDALBOARD_PRESETS.some((item) => item.id === preset)) {
      this.toast('Preset inválido', 'Escolha master, club, vocal, lofi ou tape.', 'error');
      return;
    }
    if (!this.engine.tracks.some((track) => track.hasAudio) && !this.engine.vocalTake) {
      this.toast('Nada para processar', 'Grave faixas ou um take vocal antes de rodar o Pedalboard.', 'error');
      return;
    }
    try {
      this.toast('Pedalboard', `Renderizando o mix e aplicando “${preset}” no Python local…`, 'info');
      const { blob, filename } = await this.engine.exportMix();
      const processed = await processWithPedalboard(blob, preset, filename);
      downloadBlob(processed.blob, processed.filename);
      this.toast('Mastering pronto', `${processed.filename} · ${(processed.blob.size / 1024 / 1024).toFixed(1)} MB${this.downloadNote}`, 'success');
    } catch (error: any) {
      this.toast('Pedalboard falhou', error?.message || String(error), 'error');
    }
  }

  async exportStems() {
    if (!this.engine.tracks.some((track) => track.hasAudio)) {
      this.toast('Nada para exportar', 'Grave pelo menos uma faixa antes de exportar stems.', 'error');
      return;
    }
    let count = 0;
    for (let index = 0; index < this.engine.tracks.length; index++) {
      if (!this.engine.tracks[index].hasAudio) continue;
      const result = await this.engine.exportStem(index);
      if (!result) continue;
      downloadBlob(result.blob, result.filename);
      count++;
      await new Promise((resolve) => setTimeout(resolve, 260));
    }
    this.toast('Stems exportados', `${count} arquivo${count > 1 ? 's' : ''} WAV de 24 bits.${this.downloadNote}`, 'success');
  }

  exportProject() {
    this.engine.stop();
    const project = {
      app: 'LoopForge',
      version: '1.3.1',
      exportedAt: new Date().toISOString(),
      sessionName: this.engine.sessionName,
      bpm: this.engine.bpm,
      loopBars: this.engine.loopBars,
      beatsPerBar: this.engine.beatsPerBar,
      metronome: this.engine.metronome,
      quantize: this.engine.quantize,
      tracks: this.engine.tracks.map((track) => ({
        index: track.index,
        name: track.name,
        layers: track.layers.length,
        volume: track.volume,
        pan: track.pan,
        low: track.low,
        mid: track.mid,
        high: track.high,
        sendReverb: track.sendReverb,
        sendDelay: track.sendDelay,
        mute: track.mute,
        solo: track.solo,
        instrument: track.instrument,
      })),
      decks: [this.engine.decks.A.snapshot(), this.engine.decks.B.snapshot()],
      strudelCode: this.engine.strudelCode,
      vocal: this.engine.getVocalSnapshot(),
      teleprompter: this.teleprompter.composition,
      note: 'Áudio não é serializado neste arquivo. Use Mix WAV / Stems / Pedalboard para exportar som.',
    };
    const blob = new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' });
    downloadBlob(blob, `loopforge_project_${todayStamp()}.json`);
    this.toast('Projeto exportado', `Configurações, canais e padrões salvos em JSON.${this.downloadNote}`, 'success');
  }

  clearAll(confirmFirst = false) {
    if (confirmFirst && !window.confirm('Limpar todas as faixas e parar o transporte?')) return;
    this.engine.stop();
    for (let index = 0; index < this.engine.tracks.length; index++) this.engine.clear(index);
    this.engine.selectTrack(0);
    this.toast('Sessão limpa', 'Todas as faixas foram esvaziadas.', 'info');
  }

  // ------------------------------------------------------------------- bridge

  private async executeCommand(name: string, payload: any): Promise<unknown> {
    const handler = this.commands[name];
    if (!handler) throw new Error(`Comando desconhecido: ${name}`);
    return await handler(payload);
  }

  askAgent(prompt: string, sessionId: string | null, handlers: Parameters<BridgeClient['askAi']>[2]) {
    return this.bridge.askAi(prompt, sessionId, handlers);
  }

  // ------------------------------------------------------------------ strudel

  async evaluateStrudel(code: string) {
    this.engine.strudelCode = code;
    try {
      await this.strudel.evaluate(code);
      this.syncStrudel();
    } catch (error: any) {
      this.syncStrudel();
      this.engine.pushEvent('strudel', `Erro no padrão: ${error?.message || error}`);
      throw error;
    }
  }

  stopStrudel() {
    this.strudel.stop();
    this.syncStrudel();
  }

  /**
   * Captures the current Strudel pattern into the first empty Perform track
   * (or the given one). Strudel's output is tapped into the loop input bus,
   * recorded for one loop and then phase-aligned with the pattern onsets.
   */
  async sendStrudelToPerform(code: string, trackIndex?: number) {
    const engine = this.engine;
    if (!code.trim()) throw new Error('Escreva ou gere um padrão primeiro.');
    if (engine.tracks.some((track) => track.armed || track.recording)) {
      throw new Error('Já existe uma gravação em andamento.');
    }
    const empty = engine.tracks.findIndex((track) => !track.hasAudio);
    const index = trackIndex ?? (empty >= 0 ? empty : engine.selectedTrack);
    const previousMonitor = engine.monitor;
    if (previousMonitor) engine.setMonitor(false);
    let layer: LoopLayer | null = null;
    let failure: unknown = null;
    try {
      await this.strudel.connectOutput(engine.inputGain);
      // The pattern is now a real input source: recording works without mic.
      engine.inputReady = true;
      await this.evaluateStrudel(code);
      engine.setAlignOnsets(patternOnsets(this.strudel.getPattern()));
      this.setView('perform');
      engine.selectTrack(index);
      layer = await new Promise<LoopLayer | null>((resolve) => {
        const timeout = window.setTimeout(() => resolve(null), (engine.loopDuration + 8) * 1000);
        engine
          .armRecord(index, (created) => {
            window.clearTimeout(timeout);
            resolve(created);
          })
          .catch(() => {
            window.clearTimeout(timeout);
            resolve(null);
          });
      });
    } catch (error) {
      failure = error;
    } finally {
      this.stopStrudel();
      this.strudel.disconnectOutput();
      engine.clearAlignOnsets();
      if (!layer) engine.cancelRecord(index);
      if (previousMonitor) engine.setMonitor(true);
    }
    if (failure) throw failure;
    if (layer) this.toast('Padrão no Perform', `Faixa ${index + 1} recebeu o padrão gerado.`, 'success');
    else this.toast('Nada foi capturado', 'A gravação não produziu uma camada. Tente novamente.', 'error');
    return layer;
  }

  syncStrudel() {
    this.engine.strudelLoaded = this.strudel.ready;
    this.engine.strudelPlaying = this.strudel.playing;
    this.engine.strudelDetail = this.strudel.detail;
    this.engine.strudelCode = this.engine.strudelCode || '';
    this.engine.emit();
  }

  // -------------------------------------------------------------------- misc

  generateTeleprompter(options: { genre?: string; language?: string; theme?: string; seed?: number } = {}) {
    return this.teleprompter.generate(options);
  }

  setTeleprompterVisible(visible: boolean) {
    this.teleprompter.setVisible(visible);
  }

  toast(title: string, message: string, kind: ToastKind = 'info') {
    const stack = $('#toast-stack');
    if (!stack) return;
    const el = document.createElement('div');
    el.className = `toast ${kind === 'success' ? '' : kind}`;
    el.innerHTML = `<div class="title">${escapeHtml(title)}</div><div class="msg">${escapeHtml(message)}</div>`;
    stack.appendChild(el);
    const remove = () => {
      el.classList.add('out');
      setTimeout(() => el.remove(), 220);
    };
    el.addEventListener('click', remove);
    setTimeout(remove, kind === 'error' ? 7200 : 4600);
  }

  openSettings(section?: string) {
    openSettings(this, section);
  }

  openHelp() {
    openHelp(this);
  }

  snapshot(): StateSnapshot {
    return this.engine.snapshot(this.currentView);
  }
}

// Imported at the bottom to keep the shell code readable; Vite hoists these.
import { PerformView as PerformViewCache } from './ui/perform';
import { DjView as DjViewCache } from './ui/dj';
import { AlgoView as AlgoViewCache } from './ui/algo';
import { AgentView as AgentViewCache } from './ui/agent';

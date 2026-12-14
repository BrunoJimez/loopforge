import type { App } from '../app';
import { $, on } from './dom';
import { icon } from './icons';

export class Header {
  el: HTMLElement;
  private playBtn!: HTMLButtonElement;
  private posBar!: HTMLElement;
  private posBeat!: HTMLElement;
  private posSub!: HTMLElement;
  private bpmInput!: HTMLInputElement;
  private metroBtn!: HTMLButtonElement;
  private loopSelect!: HTMLSelectElement;
  private inputChip!: HTMLElement;
  private aiChip!: HTMLElement;
  private captureBtn!: HTMLButtonElement;
  private lastBpm = 0;
  private lastInput = '';
  private lastAi = '';
  private lastLoop = 0;

  constructor(private app: App) {
    this.el = $('#topbar');
    this.build();
    this.app.engine.on(() => this.update());
  }

  private build() {
    this.el.innerHTML = `
      <div class="brand">
        <div class="brand-mark"></div>
        <div>
          <h1>LOOPFORGE</h1>
          <small>LIVE WORKSTATION</small>
        </div>
      </div>
      <div class="transport" role="group" aria-label="Transporte">
        <button class="t-btn play" id="hdr-play" title="Play / Pause (Espaço)">${icon('play', 18)}</button>
        <button class="t-btn" id="hdr-stop" title="Parar (Esc)">${icon('stop', 15)}</button>
        <div class="transport-pos">
          <span class="bar" id="hdr-bar">1</span>
          <span class="beat" id="hdr-beat">.1</span>
          <span class="sub" id="hdr-poslabel">COMPASSO</span>
        </div>
        <div class="divider"></div>
        <div class="bpm-control">
          <input id="hdr-bpm" type="number" min="40" max="300" step="0.1" value="120" aria-label="BPM" />
          <div class="unit">BPM<small id="hdr-tap" title="Tap tempo (T)">TAP</small></div>
        </div>
        <div class="divider"></div>
        <button class="toggle-pill" id="hdr-metro" title="Metrônomo">
          ${icon('metronome', 12)} <span>CLICK</span>
        </button>
        <select class="loop-select" id="hdr-loop" title="Comprimento do loop">
          <option value="1">1 BAR</option>
          <option value="2">2 BARS</option>
          <option value="4" selected>4 BARS</option>
          <option value="8">8 BARS</option>
          <option value="16">16 BARS</option>
          <option value="32">32 BARS</option>
        </select>
      </div>
      <div class="topbar-right">
        <div class="chip" id="hdr-input" title="Entrada de áudio" style="cursor:pointer">
          <span class="dot"></span>
          ${icon('mic', 13)}
          <span class="label">Entrada desativada</span>
        </div>
        <button class="btn sm" id="hdr-capture" title="Gravar a performance em WAV">
          ${icon('record', 11)} <span>REC OUT</span>
        </button>
        <div class="chip ai" id="hdr-ai" title="Abrir agente" style="cursor:pointer">
          <span class="dot"></span>
          ${icon('agent', 13)}
          <span class="label">AGENTE OFFLINE</span>
        </div>
        <button class="icon-btn bordered" id="hdr-help" title="Ajuda e atalhos">${icon('help', 16)}</button>
        <button class="icon-btn bordered" id="hdr-settings" title="Configurações">${icon('settings', 16)}</button>
      </div>
    `;

    this.playBtn = $('#hdr-play', this.el);
    this.posBar = $('#hdr-bar', this.el);
    this.posBeat = $('#hdr-beat', this.el);
    this.posSub = $('#hdr-poslabel', this.el);
    this.bpmInput = $('#hdr-bpm', this.el);
    this.metroBtn = $('#hdr-metro', this.el);
    this.loopSelect = $('#hdr-loop', this.el);
    this.inputChip = $('#hdr-input', this.el);
    this.aiChip = $('#hdr-ai', this.el);
    this.captureBtn = $('#hdr-capture', this.el);

    on(this.playBtn, 'click', () => this.app.toggleTransport());
    on($('#hdr-stop', this.el), 'click', () => this.app.stopTransport());
    on(this.bpmInput, 'change', () => {
      const value = parseFloat(this.bpmInput.value);
      if (Number.isFinite(value)) this.app.engine.setBpm(value);
      this.bpmInput.value = String(this.app.engine.bpm);
    });
    on($('#hdr-tap', this.el), 'click', () => {
      this.app.engine.tapTempo();
      this.bpmInput.value = String(Math.round(this.app.engine.bpm * 10) / 10);
    });
    on(this.metroBtn, 'click', () => this.app.engine.setMetronome(!this.app.engine.metronome));
    on(this.loopSelect, 'change', () => {
      try {
        this.app.engine.setLoopBars(parseInt(this.loopSelect.value, 10));
      } catch (error: any) {
        this.app.toast('Loop travado', error.message, 'error');
        this.loopSelect.value = String(this.app.engine.loopBars);
      }
    });
    on(this.inputChip, 'click', () => this.app.openSettings('audio'));
    on(this.aiChip, 'click', () => this.app.setView('agent'));
    on(this.captureBtn, 'click', () => this.app.toggleCapture());
    on($('#hdr-settings', this.el), 'click', () => this.app.openSettings());
    on($('#hdr-help', this.el), 'click', () => this.app.openHelp());
    this.update();
  }

  update() {
    const engine = this.app.engine;
    const playing = engine.playing;
    this.playBtn.innerHTML = icon(playing ? 'pause' : 'play', 18);
    this.playBtn.classList.toggle('is-playing', playing);
    this.playBtn.title = playing ? 'Pausar (Espaço)' : 'Tocar (Espaço)';

    if (document.activeElement !== this.bpmInput && this.lastBpm !== engine.bpm) {
      this.bpmInput.value = String(engine.bpm);
      this.lastBpm = engine.bpm;
    }
    this.metroBtn.classList.toggle('on', engine.metronome);
    if (this.lastLoop !== engine.loopBars) {
      this.loopSelect.value = String(engine.loopBars);
      this.lastLoop = engine.loopBars;
    }
    const inputLabel = engine.inputReady ? 'Entrada ativa' : 'Sem entrada';
    if (inputLabel !== this.lastInput) {
      const label = this.inputChip.querySelector('.label')!;
      label.textContent = inputLabel;
      this.inputChip.title = engine.inputReady
        ? `${engine.inputDeviceLabel} — clique para trocar`
        : 'Nenhum dispositivo de entrada ativo — clique para configurar';
      this.inputChip.classList.toggle('ok', engine.inputReady);
      this.lastInput = inputLabel;
    }
    const ai = engine.bridgeConnected ? (engine.aiBusy ? 'AGENTE ATIVO' : 'AGENTE ON') : 'AGENTE OFF';
    if (ai !== this.lastAi) {
      this.aiChip.querySelector('.label')!.textContent = ai;
      this.aiChip.classList.toggle('ok', engine.bridgeConnected);
      this.aiChip.classList.toggle('live', engine.aiBusy);
      this.lastAi = ai;
    }
    this.captureBtn.classList.toggle('danger', engine.capturing);
    this.captureBtn.querySelector('span')!.textContent = engine.capturing ? 'STOP REC' : 'REC OUT';
    this.captureBtn.classList.toggle('recording', engine.capturing);
  }

  tick() {
    const info = this.app.engine.getPosition();
    if (info.countIn != null) {
      this.posBar.textContent = String(info.countIn);
      this.posBeat.textContent = '';
      this.posSub.textContent = 'COUNT-IN';
    } else {
      this.posBar.textContent = String(info.bar).padStart(2, '0');
      this.posBeat.textContent = `.${info.beat}`;
      this.posSub.textContent = this.app.engine.playing ? 'COMPASSO' : 'PARADO';
    }
  }
}

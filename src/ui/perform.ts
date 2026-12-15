import type { App } from '../app';
import { clamp, formatTime } from '../util';
import { $, escapeAttr, escapeHtml, on } from './dom';
import { icon } from './icons';
import { knob, type KnobHandle } from './knob';
import { drawTrackWave } from './waveform';

interface RowRefs {
  row: HTMLElement;
  canvas: HTMLCanvasElement;
  name: HTMLElement;
  meta: HTMLElement;
  layers: HTMLElement;
  flags: HTMLElement;
  empty: HTMLElement;
  progress: HTMLElement;
  rec: HTMLButtonElement;
  undo: HTMLButtonElement;
  clear: HTMLButtonElement;
  mute: HTMLButtonElement;
  solo: HTMLButtonElement;
  fader: HTMLInputElement;
}

export class PerformView {
  el: HTMLElement;
  private rows: RowRefs[] = [];
  private stateEl!: HTMLElement;
  private loopInfo!: HTMLElement;
  private footerHint!: HTMLElement;
  private deviceSelect!: HTMLSelectElement;
  private gainSlider!: HTMLInputElement;
  private gainLabel!: HTMLElement;
  private inputMeter!: HTMLElement;
  private inputDb!: HTMLElement;
  private monitorBtn!: HTMLButtonElement;
  private inputStatus!: HTMLElement;
  private instrumentName!: HTMLElement;
  private instrumentSub!: HTMLElement;
  private instrumentConf!: HTMLElement;
  private confBars!: HTMLElement;
  private tunerNote!: HTMLElement;
  private tunerCents!: HTMLElement;
  private tunerNeedle!: HTMLElement;
  private learnInput!: HTMLInputElement;
  private learnedList!: HTMLElement;
  private midiLine!: HTMLElement;
  private autoProfile!: HTMLButtonElement;
  private applyProfileBtn!: HTMLButtonElement;
  private trackCardTitle!: HTMLElement;
  private trackCardMeta!: HTMLElement;
  private trackKnobs: KnobHandle[] = [];
  private masterKnobs: KnobHandle[] = [];
  private masterMeter!: HTMLElement;
  private masterReduction!: HTMLElement;
  private sessionName!: HTMLInputElement;
  private quantizeSelect!: HTMLSelectElement;
  private countInSelect!: HTMLSelectElement;
  private timeSigSelect!: HTMLSelectElement;
  private vocalDevice!: HTMLSelectElement;
  private vocalStatus!: HTMLElement;
  private vocalDevLabel!: HTMLElement;
  private vocalMeter!: HTMLElement;
  private vocalDb!: HTMLElement;
  private vocalDot!: HTMLElement;
  private vocalMonitorBtn!: HTMLButtonElement;
  private vocalMuteBtn!: HTMLButtonElement;
  private vocalNote!: HTMLElement;
  private vocalHz!: HTMLElement;
  private vocalCents!: HTMLElement;
  private vocalTarget!: HTMLElement;
  private vocalRoot!: HTMLSelectElement;
  private vocalScale!: HTMLSelectElement;
  private vocalKnobs: KnobHandle[] = [];
  private vocalTakeStatus!: HTMLElement;
  private vocalTakeBtn!: HTMLButtonElement;
  private vocalClearBtn!: HTMLButtonElement;
  private lastVocalDeviceList = '';
  private lastDeviceList = '';
  private lastInstrumentKey = '';
  private lastLearned = '';

  constructor(private app: App) {
    this.el = document.createElement('div');
    this.el.className = 'view perform';
    this.el.innerHTML = `
      <div class="view-head">
        <div>
          <div class="eyebrow">Loopstation · 8 faixas</div>
          <h2>Construa o loop. Camada por camada.</h2>
          <p>Conecte qualquer microfone, pickup ou interface. O Instrument Sense reconhece a família do instrumento e prepara o canal automaticamente.</p>
        </div>
        <div class="head-actions">
          <button class="btn" id="pf-input-cta">${icon('mic', 14)} Ativar entrada</button>
          <button class="btn primary" id="pf-record-cta">${icon('record', 12)} Gravar</button>
        </div>
      </div>
      <div class="perform-grid">
        <section class="card loop-card">
          <div class="loop-toolbar">
            <div class="loop-toolbar-left">
              <div class="status"><span class="level-dot" id="pf-dot"></span><b id="pf-state">STANDBY</b><span>·</span><span id="pf-loopinfo">4 compassos</span></div>
              <span class="card-sub" id="pf-duration"></span>
            </div>
            <div class="actions">
              <button class="btn sm ghost" id="pf-export">${icon('download', 12)} Mix</button>
              <button class="btn sm ghost" id="pf-stems">${icon('layers', 12)} Stems</button>
              <button class="btn sm ghost" id="pf-clear">${icon('trash', 12)} Limpar</button>
            </div>
          </div>
          <div class="loop-rows" id="pf-rows"></div>
          <div class="loop-footer">
            <div class="hint">
              <span class="kbd">R</span> grava na faixa selecionada
              <span class="kbd">U</span> desfaz
              <span class="kbd">1–8</span> seleciona
            </div>
            <div class="hint" id="pf-footer-hint">Quantizado ao compasso · count-in 1</div>
          </div>
        </section>
        <aside class="inspector" id="pf-inspector"></aside>
      </div>
    `;

    $('#pf-rows', this.el).addEventListener('click', (event) => this.onRowClick(event));
    on($('#pf-record-cta', this.el), 'click', () => this.app.toggleRecord());
    on($('#pf-export', this.el), 'click', () => this.app.exportMix());
    on($('#pf-stems', this.el), 'click', () => this.app.exportStems());
    on($('#pf-clear', this.el), 'click', () => this.app.clearAll());
    on($('#pf-input-cta', this.el), 'click', () => this.app.activateInput());
    this.buildInspector();
    this.buildRows();
    this.app.engine.on(() => this.update());
    this.update();
  }

  private buildRows() {
    const container = $('#pf-rows', this.el);
    for (let i = 0; i < 8; i++) {
      const row = document.createElement('div');
      row.className = 'loop-row';
      row.dataset.index = String(i);
      row.innerHTML = `
        <div class="track-index">
          <span class="led"></span>
          <b>${String(i + 1).padStart(2, '0')}</b>
          <span class="layers">—</span>
        </div>
        <div class="track-main">
          <div class="track-topline">
            <span class="track-name">Loop ${i + 1}</span>
            <span class="track-meta">Sem áudio</span>
            <span class="spacer"></span>
            <span class="track-flags"></span>
          </div>
          <div class="track-wave">
            <canvas></canvas>
            <div class="empty">PRONTO PARA GRAVAR — REC</div>
            <div class="rec-progress"></div>
            <div class="playhead"></div>
          </div>
        </div>
        <div class="track-controls">
          <div class="track-toggles">
            <button class="mini-toggle" data-act="mute" title="Mute">M</button>
            <button class="mini-toggle solo" data-act="solo" title="Solo">S</button>
          </div>
          <input class="track-fader" type="range" min="0" max="1.2" step="0.01" value="0.8" aria-label="Volume da faixa" />
          <div class="track-actions">
            <button class="rec-btn" data-act="rec" title="Gravar nesta faixa"></button>
            <button class="icon-btn sm" data-act="undo" title="Desfazer última camada">${icon('undo', 13)}</button>
            <button class="icon-btn sm danger" data-act="clear" title="Limpar faixa">${icon('trash', 13)}</button>
          </div>
        </div>
      `;
      const canvas = $('canvas', row) as HTMLCanvasElement;
      const fader = $('.track-fader', row) as HTMLInputElement;
      on(fader, 'input', () => this.app.engine.setTrackParam(i, 'volume', parseFloat(fader.value)));
      on(row, 'pointerdown', (event) => {
        if ((event.target as HTMLElement).closest('input')) return;
        this.app.engine.selectTrack(i);
      });
      this.rows.push({
        row,
        canvas,
        name: $('.track-name', row),
        meta: $('.track-meta', row),
        layers: $('.layers', row),
        flags: $('.track-flags', row),
        empty: $('.empty', row),
        progress: $('.rec-progress', row),
        rec: $('[data-act="rec"]', row),
        undo: $('[data-act="undo"]', row),
        clear: $('[data-act="clear"]', row),
        mute: $('[data-act="mute"]', row),
        solo: $('[data-act="solo"]', row),
        fader,
      });
      container.appendChild(row);
    }
  }

  private onRowClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    const row = target.closest('.loop-row') as HTMLElement | null;
    if (!row) return;
    const index = parseInt(row.dataset.index || '0', 10);
    const actEl = target.closest('[data-act]') as HTMLElement | null;
    const action = actEl?.dataset.act;
    if (action === 'mute') {
      this.app.engine.toggleMute(index);
      return;
    }
    if (action === 'solo') {
      this.app.engine.toggleSolo(index);
      return;
    }
    if (action === 'undo') {
      this.app.engine.undo(index);
      return;
    }
    if (action === 'clear') {
      this.app.engine.clear(index);
      return;
    }
    if (action === 'rec') {
      this.app.engine.selectTrack(index);
      this.app.engine.armRecord(index).catch((error) => this.app.toast('Não foi possível gravar', error.message, 'error'));
      return;
    }
    this.app.engine.selectTrack(index);
  }

  private buildInspector() {
    const inspector = $('#pf-inspector', this.el);
    inspector.innerHTML = `
      <section class="card">
        <div class="card-head">
          <div class="card-title">${icon('mic', 14)} Entrada & Instrument Sense</div>
          <button class="icon-btn sm" id="pf-refresh" title="Atualizar dispositivos">${icon('refresh', 13)}</button>
        </div>
        <div class="panel-body">
          <div class="field">
            <label class="field-label">Dispositivo <span class="val" id="pf-input-status">offline</span></label>
            <select class="select" id="pf-device">
              <option value="">Nenhuma entrada ativa</option>
            </select>
          </div>
          <div class="field">
            <label class="field-label">Ganho de entrada <span class="val" id="pf-gain-val">85%</span></label>
            <input type="range" id="pf-gain" min="0" max="2" step="0.01" value="0.85" />
          </div>
          <div class="input-meter-row">
            <span class="level-dot" id="pf-input-dot"></span>
            <div class="meter"><div class="fill" id="pf-input-meter"></div></div>
            <span class="db" id="pf-input-db">−∞</span>
            <button class="mini-toggle" id="pf-monitor" title="Monitorar entrada (use fones)">MON</button>
          </div>
          <div class="instrument-sense" id="pf-sense">
            <div class="instrument-head">
              <div class="instrument-name">${icon('spark', 14, 'spark')} <span id="pf-instrument">Aguardando sinal</span></div>
              <span class="instrument-conf" id="pf-conf">—</span>
            </div>
            <div class="instrument-sub" id="pf-instrument-sub">Toque um instrumento perto do microfone para o sensor analisar o espectro.</div>
            <div class="conf-bars" id="pf-conf-bars"></div>
            <div class="tuner">
              <div class="tuner-note" id="pf-tuner">— <small>Hz</small></div>
              <div class="tuner-bar"><i id="pf-tuner-needle"></i></div>
              <div class="tuner-cents" id="pf-tuner-cents">—</div>
            </div>
            <div class="learn-row">
              <input id="pf-learn-name" placeholder="Nomear meu instrumento" maxlength="32" />
              <button class="btn sm" id="pf-learn">${icon('plus', 12)} Aprender</button>
            </div>
            <div class="learned-list" id="pf-learned"></div>
            <div class="learn-row">
              <button class="mini-toggle on" id="pf-auto" title="Aplicar preset automaticamente" style="width:auto;padding:0 8px">AUTO</button>
              <button class="btn sm ghost" id="pf-apply">Aplicar perfil</button>
            </div>
          </div>
          <div class="midi-line" id="pf-midi"><span class="dot"></span> MIDI: aguardando</div>
        </div>
      </section>

      <section class="card vocal-card">
        <div class="card-head">
          <div class="card-title">${icon('mic', 14)} Voz & Autotune</div>
          <span class="card-sub" id="pf-vocal-state">OFF</span>
        </div>
        <div class="panel-body">
          <div class="field">
            <label class="field-label">Microfone da voz <span class="val" id="pf-vocal-label">sem canal</span></label>
            <div class="vocal-device-row">
              <select class="select" id="pf-vocal-device">
                <option value="">Ativar microfone da voz</option>
              </select>
              <button class="btn sm" id="pf-vocal-on" title="Abrir o microfone dedicado da voz">${icon('mic', 12)}</button>
            </div>
          </div>
          <div class="vocal-pitch-row">
            <div class="vocal-note" id="pf-vocal-note">— <small>Hz</small></div>
            <div class="vocal-pitch-info">
              <span id="pf-vocal-hz">sem afinação</span>
              <span id="pf-vocal-cents">— cents</span>
            </div>
            <div class="vocal-target">ALVO<b id="pf-vocal-target">—</b></div>
          </div>
          <div class="input-meter-row">
            <span class="level-dot" id="pf-vocal-dot"></span>
            <div class="meter"><div class="fill" id="pf-vocal-meter"></div></div>
            <span class="db" id="pf-vocal-db">−∞</span>
            <button class="mini-toggle wide" id="pf-vocal-monitor" title="Ouvir a voz com os efeitos aplicados (atalho H) — use fones para evitar microfonia">${icon('headphones', 11)} OUVIR</button>
            <button class="mini-toggle" id="pf-vocal-mute" title="Mutar a voz">MUTE</button>
          </div>
          <div class="gen-row" style="margin-top:10px">
            <div class="gen-field">
              <label>Tom</label>
              <select class="select" id="pf-vocal-root">
                <option value="0">C</option>
                <option value="1">C#</option>
                <option value="2">D</option>
                <option value="3">D#</option>
                <option value="4">E</option>
                <option value="5">F</option>
                <option value="6">F#</option>
                <option value="7">G</option>
                <option value="8">G#</option>
                <option value="9">A</option>
                <option value="10">A#</option>
                <option value="11">B</option>
              </select>
            </div>
            <div class="gen-field">
              <label>Escala</label>
              <select class="select" id="pf-vocal-scale">
                <option value="minor">Menor</option>
                <option value="major">Maior</option>
                <option value="dorian">Dórico</option>
                <option value="phrygian">Frígio</option>
                <option value="pentatonic">Pentatônica</option>
                <option value="chromatic">Cromática</option>
              </select>
            </div>
          </div>
          <div class="knob-row" id="pf-vocal-knobs"></div>
          <div class="vocal-actions">
            <button class="btn sm" id="pf-vocal-take">${icon('record', 11)} Take vocal</button>
            <button class="btn sm ghost" id="pf-vocal-clear">${icon('trash', 12)}</button>
            <span class="card-sub" id="pf-vocal-take-status">sem take</span>
          </div>
          <p class="vocal-hint">A voz monitorada entra no master e no REC OUT. Com MON desligado ela vai direto para o REC OUT, sem voltar nos alto-falantes. Use <b>OUVIR</b> (ou a tecla <b>H</b>) para se escutar enquanto ajusta autotune, tom, drive e efeitos — de preferência com fones. O take é alinhado ao loop e entra no Mix WAV.</p>
        </div>
      </section>

      <section class="card">
        <div class="card-head">
          <div class="card-title">${icon('sliders', 14)} Faixa selecionada</div>
          <span class="card-sub" id="pf-track-layers">—</span>
        </div>
        <div class="panel-body">
          <div class="field" style="margin-bottom:10px">
            <div class="instrument-head" style="margin:0">
              <div class="instrument-name" id="pf-track-title">Loop 1</div>
              <span class="instrument-conf" id="pf-track-instrument"></span>
            </div>
          </div>
          <div class="knob-row" id="pf-track-knobs"></div>
        </div>
      </section>

      <section class="card">
        <div class="card-head">
          <div class="card-title">${icon('zap', 14)} Master bus</div>
          <span class="card-sub">LIMITER ON</span>
        </div>
        <div class="panel-body">
          <div class="knob-row" id="pf-master-knobs"></div>
          <div class="master-meter" style="margin-top:10px">
            <div class="row"><span class="label">L</span><div class="meter"><div class="fill" id="pf-master-meter"></div></div></div>
            <div class="row" style="justify-content:flex-end"><span class="card-sub" id="pf-reduction">GR 0.0 dB</span></div>
          </div>
        </div>
      </section>

      <section class="card">
        <div class="card-head">
          <div class="card-title">${icon('folder', 14)} Sessão</div>
          <span class="card-sub" id="pf-session-label">LOCAL</span>
        </div>
        <div class="panel-body">
          <div class="field">
            <label class="field-label">Nome</label>
            <input class="select" id="pf-session-name" value="Sessão sem nome" style="height:32px" />
          </div>
          <div class="gen-row" style="margin-bottom:10px">
            <div class="gen-field">
              <label>Quantize</label>
              <select class="select" id="pf-quantize">
                <option value="bar">Compasso</option>
                <option value="beat">Beat</option>
                <option value="off">Off</option>
              </select>
            </div>
            <div class="gen-field">
              <label>Count-in</label>
              <select class="select" id="pf-countin">
                <option value="0">Off</option>
                <option value="1">1 bar</option>
                <option value="2">2 bars</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label class="field-label">Métrica</label>
            <select class="select" id="pf-timesig">
              <option value="4">4 / 4</option>
              <option value="3">3 / 4</option>
              <option value="6">6 / 4</option>
              <option value="7">7 / 4</option>
            </select>
          </div>
          <div class="session-actions" style="margin-top:12px">
            <button class="btn sm" id="pf-export2">${icon('download', 12)} Mix WAV</button>
            <button class="btn sm" id="pf-pedalboard" title="Masterizar o mix no Pedalboard local (Python)">${icon('spark', 12)} Pedalboard</button>
            <button class="btn sm" id="pf-capture">${icon('record', 11)} Performance</button>
            <button class="btn sm" id="pf-project">${icon('save', 12)} Projeto</button>
            <button class="btn sm danger" id="pf-reset">Limpar tudo</button>
          </div>
        </div>
      </section>
    `;

    this.stateEl = $('#pf-state', this.el);
    this.loopInfo = $('#pf-loopinfo', this.el);
    this.footerHint = $('#pf-footer-hint', this.el);
    this.deviceSelect = $('#pf-device', this.el) as HTMLSelectElement;
    this.gainSlider = $('#pf-gain', this.el) as HTMLInputElement;
    this.gainLabel = $('#pf-gain-val', this.el);
    this.inputMeter = $('#pf-input-meter', this.el);
    this.inputDb = $('#pf-input-db', this.el);
    this.monitorBtn = $('#pf-monitor', this.el) as HTMLButtonElement;
    this.inputStatus = $('#pf-input-status', this.el);
    this.instrumentName = $('#pf-instrument', this.el);
    this.instrumentSub = $('#pf-instrument-sub', this.el);
    this.instrumentConf = $('#pf-conf', this.el);
    this.confBars = $('#pf-conf-bars', this.el);
    this.tunerNote = $('#pf-tuner', this.el);
    this.tunerCents = $('#pf-tuner-cents', this.el);
    this.tunerNeedle = $('#pf-tuner-needle', this.el);
    this.learnInput = $('#pf-learn-name', this.el) as HTMLInputElement;
    this.learnedList = $('#pf-learned', this.el);
    this.midiLine = $('#pf-midi', this.el);
    this.autoProfile = $('#pf-auto', this.el) as HTMLButtonElement;
    this.applyProfileBtn = $('#pf-apply', this.el) as HTMLButtonElement;
    this.trackCardTitle = $('#pf-track-title', this.el);
    this.trackCardMeta = $('#pf-track-layers', this.el);
    this.trackCardMeta = $('#pf-track-layers', this.el);
    this.masterMeter = $('#pf-master-meter', this.el);
    this.masterReduction = $('#pf-reduction', this.el);
    this.sessionName = $('#pf-session-name', this.el) as HTMLInputElement;
    this.quantizeSelect = $('#pf-quantize', this.el) as HTMLSelectElement;
    this.countInSelect = $('#pf-countin', this.el) as HTMLSelectElement;
    this.timeSigSelect = $('#pf-timesig', this.el) as HTMLSelectElement;
    this.vocalDevice = $('#pf-vocal-device', this.el) as HTMLSelectElement;
    this.vocalStatus = $('#pf-vocal-state', this.el);
    this.vocalDevLabel = $('#pf-vocal-label', this.el);
    this.vocalMeter = $('#pf-vocal-meter', this.el);
    this.vocalDb = $('#pf-vocal-db', this.el);
    this.vocalDot = $('#pf-vocal-dot', this.el);
    this.vocalMonitorBtn = $('#pf-vocal-monitor', this.el) as HTMLButtonElement;
    this.vocalMuteBtn = $('#pf-vocal-mute', this.el) as HTMLButtonElement;
    this.vocalNote = $('#pf-vocal-note', this.el);
    this.vocalHz = $('#pf-vocal-hz', this.el);
    this.vocalCents = $('#pf-vocal-cents', this.el);
    this.vocalTarget = $('#pf-vocal-target', this.el);
    this.vocalRoot = $('#pf-vocal-root', this.el) as HTMLSelectElement;
    this.vocalScale = $('#pf-vocal-scale', this.el) as HTMLSelectElement;
    this.vocalTakeStatus = $('#pf-vocal-take-status', this.el);
    this.vocalTakeBtn = $('#pf-vocal-take', this.el) as HTMLButtonElement;
    this.vocalClearBtn = $('#pf-vocal-clear', this.el) as HTMLButtonElement;

    on(this.vocalDevice, 'change', () => {
      if (!this.vocalDevice.value) return;
      this.app.activateVocalInput(this.vocalDevice.value);
    });
    on($('#pf-vocal-on', this.el), 'click', () => this.app.activateVocalInput());
    on(this.vocalMonitorBtn, 'click', () => this.app.toggleVocalMonitor());
    on(this.vocalMuteBtn, 'click', () => this.app.engine.setVocalMute(!this.app.engine.vocalMute));
    on(this.vocalRoot, 'change', () => this.app.engine.setVocalRoot(parseInt(this.vocalRoot.value, 10)));
    on(this.vocalScale, 'change', () => this.app.engine.setVocalScale(this.vocalScale.value as any));
    on(this.vocalTakeBtn, 'click', () => this.app.recordVocalTake());
    on(this.vocalClearBtn, 'click', () => this.app.engine.clearVocalTake());

    on(this.gainSlider, 'input', () => this.app.engine.setInputGain(parseFloat(this.gainSlider.value)));
    on(this.monitorBtn, 'click', () => this.app.engine.setMonitor(!this.app.engine.monitor));
    on(this.deviceSelect, 'change', () => {
      if (!this.deviceSelect.value) return this.app.activateInput(this.deviceSelect.value);
      this.app.activateInput(this.deviceSelect.value);
    });
    on($('#pf-refresh', this.el), 'click', () => this.app.engine.refreshDevices());
    on(this.autoProfile, 'click', () => {
      this.app.engine.autoProfile = !this.app.engine.autoProfile;
      this.update();
    });
    on(this.applyProfileBtn, 'click', () => {
      this.app.engine.applyDetectedProfile(this.app.engine.selectedTrack);
      this.app.toast('Perfil aplicado', 'O canal foi ajustado para o instrumento detectado.', 'info');
    });
    on($('#pf-learn', this.el), 'click', () => {
      const label = this.learnInput.value.trim();
      if (!label) return this.app.toast('Dê um nome ao instrumento', 'Ex.: “Minha guitarra” ou “Cajón”.', 'error');
      const added = this.app.engine.profiler.addLearned(label);
      if (!added) return this.app.toast('Sem sinal', 'Toque o instrumento enquanto o sensor estiver ativo.', 'error');
      this.learnInput.value = '';
      this.lastLearned = '';
      this.app.toast('Instrumento aprendido', `“${label}” agora faz parte do seu vocabulário.`, 'info');
      this.update();
    });
    on(this.learnedList, 'click', (event) => {
      const btn = (event.target as HTMLElement).closest('button[data-label]') as HTMLElement | null;
      if (!btn) return;
      this.app.engine.profiler.removeLearned(btn.dataset.label!);
      this.lastLearned = '';
      this.update();
    });
    on(this.sessionName, 'change', () => {
      this.app.engine.sessionName = this.sessionName.value.trim() || 'Sessão sem nome';
      this.app.engine.emit();
    });
    on(this.quantizeSelect, 'change', () => this.app.engine.setQuantize(this.quantizeSelect.value as any));
    on(this.countInSelect, 'change', () => {
      this.app.engine.countIn = parseInt(this.countInSelect.value, 10);
      this.update();
    });
    on(this.timeSigSelect, 'change', () => {
      try {
        this.app.engine.setBeatsPerBar(parseInt(this.timeSigSelect.value, 10));
      } catch (error: any) {
        this.timeSigSelect.value = String(this.app.engine.beatsPerBar);
        this.app.toast('Métrica travada', error.message, 'error');
      }
    });
    on($('#pf-export2', this.el), 'click', () => this.app.exportMix());
    on($('#pf-pedalboard', this.el), 'click', () => this.app.processPedalboard('master'));
    on($('#pf-capture', this.el), 'click', () => this.app.toggleCapture());
    on($('#pf-project', this.el), 'click', () => this.app.exportProject());
    on($('#pf-reset', this.el), 'click', () => this.app.clearAll(true));

    this.buildTrackKnobs();
    this.buildMasterKnobs();
    this.buildVocalKnobs();
    this.update();
  }

  private buildTrackKnobs() {
    const row = $('#pf-track-knobs', this.el);
    const defs: { key: string; label: string; min: number; max: number; format: (v: number) => string }[] = [
      { key: 'low', label: 'LOW', min: -18, max: 18, format: (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)}` },
      { key: 'mid', label: 'MID', min: -18, max: 18, format: (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)}` },
      { key: 'high', label: 'HIGH', min: -18, max: 18, format: (v) => `${v > 0 ? '+' : ''}${v.toFixed(1)}` },
      { key: 'sendReverb', label: 'SPACE', min: 0, max: 1, format: (v) => `${Math.round(v * 100)}%` },
      { key: 'sendDelay', label: 'ECHO', min: 0, max: 1, format: (v) => `${Math.round(v * 100)}%` },
    ];
    this.trackKnobs = defs.map((def) => {
      const handle = knob({
        label: def.label,
        min: def.min,
        max: def.max,
        value: 0,
        step: 0.01,
        format: def.format,
        onChange: (v) => this.app.engine.setTrackParam(this.app.engine.selectedTrack, def.key, v),
      });
      row.appendChild(handle.el);
      return handle;
    });
  }

  private buildVocalKnobs() {
    const row = $('#pf-vocal-knobs', this.el);
    const defs: {
      key: string;
      label: string;
      min: number;
      max: number;
      value: number;
      format: (v: number) => string;
    }[] = [
      { key: 'amount', label: 'TUNE', min: 0, max: 1, value: 0.35, format: (v) => `${Math.round(v * 100)}%` },
      { key: 'speed', label: 'SPEED', min: 4, max: 160, value: 32, format: (v) => `${Math.round(v)} ms` },
      { key: 'tone', label: 'TONE', min: 0, max: 1, value: 0.5, format: (v) => `${Math.round(v * 100)}%` },
      { key: 'drive', label: 'DRIVE', min: 0, max: 1, value: 0.12, format: (v) => `${Math.round(v * 100)}%` },
      { key: 'space', label: 'SPACE', min: 0, max: 1, value: 0.22, format: (v) => `${Math.round(v * 100)}%` },
      { key: 'echo', label: 'ECHO', min: 0, max: 1, value: 0.16, format: (v) => `${Math.round(v * 100)}%` },
    ];
    this.vocalKnobs = defs.map((def) => {
      const handle = knob({
        label: def.label,
        min: def.min,
        max: def.max,
        value: def.value,
        step: 0.01,
        format: def.format,
        onChange: (v) => this.app.engine.setVocalParam(def.key, v),
      });
      row.appendChild(handle.el);
      return handle;
    });
  }

  private updateVocal() {
    const engine = this.app.engine;
    const snap = engine.getVocalSnapshot();
    const listKey = snap.devices.map((d) => `${d.id}:${d.label}`).join('|');
    if (listKey !== this.lastVocalDeviceList) {
      this.vocalDevice.innerHTML =
        '<option value="">Ativar microfone da voz</option>' +
        snap.devices
          .map(
            (d) =>
              `<option value="${escapeAttr(d.id)}" ${d.id === snap.deviceId ? 'selected' : ''}>${escapeHtml(d.label)}</option>`,
          )
          .join('');
      this.lastVocalDeviceList = listKey;
    } else if (document.activeElement !== this.vocalDevice && snap.deviceId !== this.vocalDevice.value) {
      this.vocalDevice.value = snap.deviceId;
    }

    this.vocalStatus.textContent = snap.take.recording ? 'GRAVANDO' : snap.ready ? 'ONLINE' : 'OFF';
    this.vocalStatus.style.color = snap.ready ? 'var(--lime)' : snap.take.recording ? 'var(--red)' : '';
    this.vocalDevLabel.textContent = snap.ready ? snap.deviceLabel : 'sem canal';
    this.vocalMonitorBtn.classList.toggle('on', snap.monitor);
    this.vocalMuteBtn.classList.toggle('on', snap.mute);
    if (document.activeElement !== this.vocalRoot) this.vocalRoot.value = String(snap.root);
    if (document.activeElement !== this.vocalScale) this.vocalScale.value = snap.scale;
    const values = [snap.amount, snap.speed, snap.tone, snap.drive, snap.space, snap.echo];
    this.vocalKnobs.forEach((k, i) => k.set(values[i]));

    const pitch = snap.pitch;
    if (pitch) {
      const noteName = pitch.note.replace(/-?\d+$/, '');
      this.vocalNote.innerHTML = `${escapeHtml(noteName)} <small>${pitch.hz.toFixed(1)} Hz</small>`;
      this.vocalHz.textContent = `${pitch.note} · ${Math.round(pitch.confidence * 100)}% de certeza`;
      this.vocalCents.textContent = `${pitch.cents > 0 ? '+' : ''}${pitch.cents} cents`;
      this.vocalTarget.textContent = pitch.targetNote || '—';
    } else {
      this.vocalNote.innerHTML = '— <small>Hz</small>';
      this.vocalHz.textContent = snap.ready ? 'sem afinação' : 'microfone da voz desligado';
      this.vocalCents.textContent = '— cents';
      this.vocalTarget.textContent = '—';
    }

    this.vocalTakeBtn.classList.toggle('on', snap.take.recording);
    this.vocalTakeBtn.innerHTML = snap.take.recording
      ? `${icon('record', 11)} Parar`
      : `${icon('record', 11)} Take vocal`;
    this.vocalClearBtn.disabled = !snap.take.ready;
    this.vocalTakeStatus.textContent = snap.take.recording
      ? 'capturando o loop…'
      : snap.take.ready
        ? `${snap.take.seconds.toFixed(2)} s · pico ${(20 * Math.log10(Math.max(snap.take.peak, 1e-6))).toFixed(0)} dB`
        : 'sem take';
  }

  private buildMasterKnobs() {
    const row = $('#pf-master-knobs', this.el);
    const defs: { param: string; label: string; value: number }[] = [
      { param: 'filter', label: 'FILTER', value: 1 },
      { param: 'drive', label: 'DRIVE', value: 0 },
      { param: 'reverb', label: 'SPACE', value: 0.18 },
      { param: 'delay', label: 'ECHO', value: 0.12 },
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

  update() {
    const engine = this.app.engine;
    const selected = engine.tracks[engine.selectedTrack];
    this.stateEl.textContent = engine.playing ? (engine.tracks.some((t) => t.recording || t.armed) ? 'REC' : 'PLAYING') : 'STANDBY';
    $('#pf-dot', this.el).classList.toggle('clip', engine.inputClipped);
    this.loopInfo.textContent = `${engine.loopBars} ${engine.loopBars > 1 ? 'compassos' : 'compasso'} · ${engine.beatsPerBar}/4`;
    $('#pf-duration', this.el).textContent = formatTime(engine.loopDuration);
    this.footerHint.textContent = `Quantize ${engine.quantize === 'bar' ? 'compasso' : engine.quantize === 'beat' ? 'beat' : 'off'} · count-in ${engine.countIn} · ${engine.bpm} BPM`;
    const cta = $('#pf-input-cta', this.el);
    cta.style.display = engine.inputReady ? 'none' : '';

    engine.tracks.forEach((track, i) => {
      const refs = this.rows[i];
      if (!refs) return;
      refs.row.classList.toggle('selected', i === engine.selectedTrack);
      refs.row.classList.toggle('recording', track.recording);
      refs.row.classList.toggle('armed', track.armed);
      refs.name.textContent = track.name;
      const meta = track.hasAudio
        ? `${track.layers.length} ${track.layers.length === 1 ? 'camada' : 'camadas'}${track.instrument ? ` · ${track.instrument}` : ''}`
        : track.armed
          ? 'Armado — aguardando compasso'
          : 'Sem áudio';
      refs.meta.textContent = meta;
      refs.layers.textContent = track.hasAudio ? String(track.layers.length) : '—';
      refs.rec.classList.toggle('recording', track.recording);
      refs.rec.classList.toggle('armed', track.armed);
      refs.rec.classList.toggle('has-audio', track.hasAudio);
      refs.rec.title = track.recording ? 'Parar e descartar gravação' : track.hasAudio ? 'Sobregravar nesta faixa' : 'Gravar nesta faixa';
      refs.undo.disabled = !track.layers.length;
      refs.clear.disabled = !track.layers.length && !track.recording && !track.armed;
      refs.mute.classList.toggle('on', track.mute);
      refs.solo.classList.toggle('on', track.solo);
      if (document.activeElement !== refs.fader) refs.fader.value = String(track.volume);
      refs.empty.style.display = track.hasAudio || track.recording || track.armed ? 'none' : '';
      refs.empty.textContent = track.armed ? 'ARMADO — GRAVA NO PRÓXIMO COMPASSO' : 'PRONTO PARA GRAVAR — REC';
      const flags: string[] = [];
      if (track.mute) flags.push('<span class="flag on">MUTE</span>');
      if (track.solo) flags.push('<span class="flag on">SOLO</span>');
      if (track.armed) flags.push('<span class="flag on">ARM</span>');
      if (track.recording) flags.push('<span class="flag on">REC</span>');
      refs.flags.innerHTML = flags.join('');
    });

    if (selected) {
      this.trackCardTitle.textContent = selected.name;
      this.trackCardMeta.textContent = `${selected.layers.length} ${selected.layers.length === 1 ? 'camada' : 'camadas'}`;
      $('#pf-track-instrument', this.el).textContent = selected.instrument || engine.profiler.current?.label || '';
      const values = [selected.low, selected.mid, selected.high, selected.sendReverb, selected.sendDelay];
      this.trackKnobs.forEach((k, i) => k.set(values[i]));
    }
    this.masterKnobs[0].set(engine.getMasterSnapshot().filter);
    this.masterKnobs[1].set(engine.getMasterSnapshot().drive);
    this.masterKnobs[2].set(engine.getMasterSnapshot().reverb);
    this.masterKnobs[3].set(engine.getMasterSnapshot().delay);
    this.masterKnobs[4].set(engine.getMasterSnapshot().volume);

    const snap = engine.getInputSnapshot();
    const listKey = snap.devices.map((d) => `${d.id}:${d.label}`).join('|');
    if (listKey !== this.lastDeviceList) {
      const current = snap.deviceId;
      this.deviceSelect.innerHTML =
        '<option value="">Nenhuma entrada ativa</option>' +
        snap.devices
          .map((d) => `<option value="${escapeAttr(d.id)}" ${d.id === current ? 'selected' : ''}>${escapeHtml(d.label)}</option>`)
          .join('');
      if (!snap.devices.length) {
        this.deviceSelect.innerHTML = '<option value="">Ative a entrada para listar dispositivos</option>';
      }
      this.lastDeviceList = listKey;
    }
    this.inputStatus.textContent = snap.ready ? 'ONLINE' : 'OFFLINE';
    this.inputStatus.style.color = snap.ready ? 'var(--lime)' : '';
    if (document.activeElement !== this.gainSlider) this.gainSlider.value = String(snap.gain);
    this.gainLabel.textContent = `${Math.round(snap.gain * 100)}%`;
    this.monitorBtn.classList.toggle('on', snap.monitor);
    $('#pf-input-dot', this.el).classList.toggle('clip', engine.inputClipped);

    if (snap.instrument && snap.instrument.confidence > 0.12) {
      const key = snap.instrument.id;
      if (key !== this.lastInstrumentKey) this.lastInstrumentKey = key;
      this.instrumentName.textContent = snap.instrument.label;
      this.instrumentConf.textContent = `${Math.round(snap.instrument.confidence * 100)}%`;
      this.instrumentSub.textContent = 'Sensor espectral ativo. O preset AUTO é aplicado ao armar a gravação.';
      this.confBars.innerHTML = (snap.instrumentCandidates.length ? snap.instrumentCandidates : [snap.instrument])
        .map(
          (c) =>
            `<div class="conf-row"><span>${escapeHtml(c.label)}</span><div class="bar"><i style="width:${Math.round(c.confidence * 100)}%"></i></div><span class="pct">${Math.round(c.confidence * 100)}%</span></div>`,
        )
        .join('');
    } else {
      this.instrumentName.textContent = snap.ready ? 'Aguardando sinal' : 'Entrada desativada';
      this.instrumentConf.textContent = '—';
      this.instrumentSub.textContent = snap.ready
        ? 'Toque um instrumento perto do microfone para o sensor analisar o espectro.'
        : 'Ative uma entrada de áudio para reconhecer o instrumento.';
      this.confBars.innerHTML = '';
    }
    if (snap.tuner) {
      this.tunerNote.innerHTML = `${snap.tuner.note} <small>${snap.tuner.hz.toFixed(1)} Hz</small>`;
      this.tunerCents.textContent = `${snap.tuner.cents > 0 ? '+' : ''}${snap.tuner.cents} cents`;
      this.tunerCents.classList.toggle('in-tune', Math.abs(snap.tuner.cents) < 5);
      this.tunerNeedle.style.left = `${50 + clamp(snap.tuner.cents / 2, -47, 47)}%`;
    } else {
      this.tunerNote.innerHTML = '— <small>Hz</small>';
      this.tunerCents.textContent = '—';
      this.tunerCents.classList.remove('in-tune');
      this.tunerNeedle.style.left = '50%';
    }
    this.autoProfile.classList.toggle('on', engine.autoProfile);
    this.autoProfile.textContent = engine.autoProfile ? 'AUTO ON' : 'AUTO OFF';
    const learnedKey = snap.learned.map((l) => l.label).join('|');
    if (learnedKey !== this.lastLearned) {
      this.learnedList.innerHTML = snap.learned
        .map((l) => `<span class="learned-chip">${escapeHtml(l.label)}<button data-label="${escapeAttr(l.label)}" title="Remover">×</button></span>`)
        .join('');
      this.lastLearned = learnedKey;
    }
    this.midiLine.innerHTML = `<span class="dot"></span> MIDI: ${
      snap.midiDevices.length ? escapeHtml(snap.midiDevices.map((d) => d.name).join(', ')) : 'nenhum controlador detectado'
    }`;

    if (document.activeElement !== this.sessionName) this.sessionName.value = engine.sessionName;
    if (document.activeElement !== this.quantizeSelect) this.quantizeSelect.value = engine.quantize;
    if (document.activeElement !== this.countInSelect) this.countInSelect.value = String(engine.countIn);
    if (document.activeElement !== this.timeSigSelect) this.timeSigSelect.value = String(engine.beatsPerBar);
    this.updateVocal();
  }

  tick() {
    const engine = this.app.engine;
    const phase = engine.playing ? engine.loopPhaseFraction() : 0;
    engine.tracks.forEach((track, i) => {
      const refs = this.rows[i];
      if (!refs) return;
      drawTrackWave(refs.canvas, track.peaks, engine.playing ? phase : 0, i === engine.selectedTrack, track.recording);
      const empty = refs.empty;
      empty.style.display = track.hasAudio || track.recording || track.armed ? 'none' : '';
      if (track.recording || track.armed) {
        const total = Math.max(0.001, track.recordEnd - track.recordStart);
        const progress = clamp((engine.ctx.currentTime - track.recordStart) / total, 0, 1);
        refs.progress.style.width = `${(progress * 100).toFixed(2)}%`;
        refs.progress.style.opacity = '1';
      } else {
        refs.progress.style.opacity = '0';
      }
    });

    const level = clamp(engine.inputLevel * 2.4, 0, 1);
    this.inputMeter.style.transform = `scaleX(${level})`;
    this.inputDb.textContent =
      engine.inputLevel > 0.0002 ? `${(20 * Math.log10(engine.inputLevel)).toFixed(0)}` : '−∞';
    const vocalLevel = clamp(engine.vocalLevel * 2.6, 0, 1);
    if (this.vocalMeter) {
      this.vocalMeter.style.transform = `scaleX(${vocalLevel})`;
      this.vocalDb.textContent =
        engine.vocalLevel > 0.0002 ? `${(20 * Math.log10(engine.vocalLevel)).toFixed(0)}` : '−∞';
      this.vocalDot.classList.toggle('clip', engine.vocalPeak > 0.985);
    }
    const snap = engine.getMasterSnapshot();
    this.masterMeter.style.transform = `scaleX(${clamp(snap.peak * 1.2, 0, 1)})`;
    this.masterReduction.textContent = `GR ${snap.reduction.toFixed(1)} dB`;
  }
}

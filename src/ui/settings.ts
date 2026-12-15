import type { App } from '../app';
import { copyText, escapeHtml, on } from './dom';
import { icon } from './icons';

interface ModalOptions {
  title: string;
  subtitle?: string;
  body: string;
  wide?: boolean;
  footer?: string;
}

function openModal(options: ModalOptions) {
  const root = document.getElementById('modal-root');
  if (!root) return { close: () => undefined, modal: document.createElement('div') };
  root.innerHTML = '';
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  const modal = document.createElement('div');
  modal.className = `modal${options.wide ? ' wide' : ''}`;
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.innerHTML = `
    <div class="modal-head">
      <div>
        <h3>${escapeHtml(options.title)}</h3>
        ${options.subtitle ? `<p>${escapeHtml(options.subtitle)}</p>` : ''}
      </div>
      <button class="icon-btn" data-close title="Fechar">${icon('x', 16)}</button>
    </div>
    <div class="modal-body">${options.body}</div>
    <div class="modal-foot">
      ${options.footer || ''}
      <button class="btn" data-close>Fechar</button>
    </div>
  `;
  backdrop.appendChild(modal);
  root.appendChild(backdrop);

  const close = () => {
    document.removeEventListener('keydown', onKey);
    root.innerHTML = '';
  };
  const onKey = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
    }
  };
  document.addEventListener('keydown', onKey);
  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) close();
  });
  modal.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', close));
  setTimeout(() => (modal.querySelector('[data-close]') as HTMLElement | null)?.focus(), 30);
  return { close, modal };
}

function bridgeConfig() {
  return JSON.stringify(
    {
      mcp: {
        servers: {
          loopforge: { type: 'remote', url: 'http://127.0.0.1:4700/mcp', oauth: false },
        },
      },
    },
    null,
    2,
  );
}

function copyBlock(app: App, text: string, message: string) {
  copyText(text)
    .then(() => app.toast('Copiado', message, 'success'))
    .catch(() => app.toast('Não foi possível copiar', 'Selecione o texto manualmente.', 'error'));
}

function audioSection(app: App) {
  const engine = app.engine;
  const snap = engine.getInputSnapshot();
  const options = snap.devices
    .map((device) => `<option value="${escapeHtml(device.id)}" ${device.id === snap.deviceId ? 'selected' : ''}>${escapeHtml(device.label)}</option>`)
    .join('');
  return `
    <div class="setting-group" id="set-audio">
      <h4>Áudio & Entrada</h4>
      <div class="setting-row">
        <div class="info">
          <b>Dispositivo de entrada</b>
          <span>${snap.ready ? `Ativo: ${escapeHtml(snap.deviceLabel)}` : 'Microfone, pickup ou interface de áudio.'}</span>
        </div>
        <select class="select" id="set-device">
          <option value="">Nenhum</option>
          ${options}
        </select>
      </div>
      <div class="setting-row">
        <div class="info">
          <b>Ganho de entrada</b>
          <span>${Math.round(snap.gain * 100)}% · pico ${(20 * Math.log10(Math.max(0.0001, snap.peak))).toFixed(1)} dBFS</span>
        </div>
        <input id="set-gain" type="range" min="0" max="2" step="0.01" value="${snap.gain}" style="width:220px" />
      </div>
      <div class="setting-row">
        <div class="info">
          <b>Monitoração</b>
          <span>Use fones para evitar realimentação.</span>
        </div>
        <button class="toggle-pill ${snap.monitor ? 'on' : ''}" id="set-monitor"><span class="dot"></span>MONITOR</button>
      </div>
      <div class="setting-row">
        <div class="info">
          <b>RigForge · link ao vivo</b>
          <span>${
            snap.rig.peer
              ? `Instrumento conectado · ${snap.rig.latencyMs} ms de latência · ${snap.rig.receiving ? 'recebendo áudio' : 'pausado'}`
              : snap.rig.connected
                ? 'Buscando o RigForge… abra o RigForge neste computador.'
                : 'Abra o RigForge para enviar o áudio dos seus instrumentos para a entrada do LoopForge.'
          }</span>
        </div>
        <button class="toggle-pill ${app.rigLink.receive ? 'on' : ''}" id="set-rig-receive"><span class="dot"></span>RECEBER</button>
        <input id="set-rig-gain" type="range" min="0" max="2" step="0.01" value="${snap.rig.gain}" style="width:130px" title="Ganho do RigForge" />
      </div>
      <div class="setting-row">
        <div class="info">
          <b>Controladores MIDI</b>
          <span>${snap.midiDevices.length ? escapeHtml(snap.midiDevices.map((d) => d.name).join(', ')) : 'Nenhum controlador detectado.'}</span>
        </div>
        <button class="btn sm" id="set-midi">${icon('midi', 12)} Detectar</button>
      </div>
      <div class="setting-row">
        <div class="info">
          <b>Motor de áudio</b>
          <span>${(engine.ctx.sampleRate / 1000).toFixed(1)} kHz · latência base ${(engine.ctx.baseLatency * 1000).toFixed(1)} ms · AudioWorklet</span>
        </div>
        <span class="card-sub">${engine.ctx.state.toUpperCase()}</span>
      </div>
    </div>
  `;
}

function aiSection(app: App) {
  const connected = app.engine.bridgeConnected;
  return `
    <div class="setting-group" id="set-ai">
      <h4>Ponte & Agente</h4>
      <div class="setting-row">
        <div class="info">
          <b>${connected ? 'Ponte local conectada' : 'Ponte local offline'}</b>
          <span>${connected ? 'Comandos MCP, estado da sessão e streaming do agente estão ativos.' : 'Inicie o servidor com npm start (ou npm run dev) e recarregue a página.'}</span>
        </div>
        <span class="chip ${connected ? 'ok' : ''}"><span class="dot"></span><span class="label">${connected ? 'ONLINE' : 'OFFLINE'}</span></span>
      </div>
      <div class="setting-row">
        <div class="info">
          <b>Endpoint MCP</b>
          <span>Use esta URL em clientes MCP compatíveis.</span>
        </div>
        <button class="btn sm" id="set-copy-mcp">${icon('copy', 12)} 127.0.0.1:4700/mcp</button>
      </div>
      <div class="setting-row">
        <div class="info">
          <b>Configuração do opencode</b>
          <span>Adicione ao opencode.json para o agente controlar a mesa.</span>
        </div>
        <button class="btn sm" id="set-copy-config">${icon('copy', 12)} Copiar JSON</button>
      </div>
      <div class="setting-row" style="border-bottom:0;display:block">
        <div class="bridge-note" style="margin-top:0">
          O agente roda via <b>opencode run</b> com <b>--auto</b>, no diretório deste projeto. As ferramentas MCP são relays para o navegador: sem esta aba aberta, os comandos de áudio não executam. O servidor escuta apenas em 127.0.0.1 e não tem autenticação — não exponha a porta na rede.
        </div>
      </div>
    </div>
  `;
}

function sessionSection(app: App) {
  const engine = app.engine;
  return `
    <div class="setting-group" id="set-session">
      <h4>Sessão</h4>
      <div class="setting-row">
        <div class="info"><b>Nome da sessão</b><span>Aparece nas exportações.</span></div>
        <input class="select" id="set-name" value="${escapeHtml(engine.sessionName)}" maxlength="64" style="width:220px" />
      </div>
      <div class="setting-row">
        <div class="info"><b>Count-in da gravação</b><span>Compassos antes de começar a capturar.</span></div>
        <select class="select" id="set-countin">
          ${[0, 1, 2].map((n) => `<option value="${n}" ${engine.countIn === n ? 'selected' : ''}>${n === 0 ? 'Sem count-in' : `${n} compasso${n > 1 ? 's' : ''}`}</option>`).join('')}
        </select>
      </div>
      <div class="setting-row">
        <div class="info"><b>Quantização</b><span>Alinha o início da gravação.</span></div>
        <select class="select" id="set-quantize">
          <option value="bar" ${engine.quantize === 'bar' ? 'selected' : ''}>Compasso</option>
          <option value="beat" ${engine.quantize === 'beat' ? 'selected' : ''}>Beat</option>
          <option value="off" ${engine.quantize === 'off' ? 'selected' : ''}>Sem quantização</option>
        </select>
      </div>
      <div class="setting-row">
        <div class="info"><b>Métrica</b><span>Altera o loop e o metrônomo.</span></div>
        <select class="select" id="set-beats">
          ${[2, 3, 4, 5, 6, 7].map((n) => `<option value="${n}" ${engine.beatsPerBar === n ? 'selected' : ''}>${n} / 4</option>`).join('')}
        </select>
      </div>
      <div class="setting-row">
        <div class="info"><b>Projeto</b><span>Salva configurações, canais e padrões em JSON.</span></div>
        <button class="btn sm" id="set-project">${icon('save', 12)} Exportar projeto</button>
      </div>
    </div>
  `;
}

function shortcutsSection() {
  const rows: [string, string][] = [
    ['Play / pause', 'Espaço'],
    ['Parar tudo', 'Esc'],
    ['Gravar faixa selecionada', 'R'],
    ['Selecionar faixa', '1 – 8'],
    ['Desfazer camada', 'U'],
    ['Mute / solo', 'M / S'],
    ['Inverter loop', 'F'],
    ['Retorno da voz', 'H'],
    ['Tap tempo', 'T'],
    ['BPM − / +', '[ / ]'],
    ['Avaliar Strudel', 'Ctrl + Enter'],
    ['Ajuda', '?'],
  ];
  return `
    <div class="setting-group" id="set-keys">
      <h4>Atalhos</h4>
      <div class="shortcut-grid">
        ${rows.map(([label, keys]) => `<div class="shortcut"><span>${label}</span><span class="keys">${keys.split(' ').map((key) => `<span class="kbd">${escapeHtml(key)}</span>`).join('')}</span></div>`).join('')}
      </div>
    </div>
  `;
}

function aboutSection() {
  return `
    <div class="setting-group" id="set-about">
      <h4>Sobre</h4>
      <div class="about-note">
        <b>LoopForge 1.3.1</b> · loopstation de 8 faixas, DJ workstation e estúdio algorítmico.<br />
        Motor de áudio Web Audio + AudioWorklet · canal de voz com autotune · Strudel para padrões · Pedalboard local para mastering · ponte MCP para agentes.<br />
        O Instrument Sense é um perfilador espectral heurístico: ele reconhece famílias de instrumentos e aprende o seu instrumento, sem prometer classificação perfeita.<br />
        Licença <b>AGPL-3.0-or-later</b>. Strudel é um projeto de Alex McLean e contribuidores; opencode é o agente local usado na ponte.
      </div>
    </div>
  `;
}

export function openSettings(app: App, section?: string) {
  const body = `
    ${audioSection(app)}
    ${aiSection(app)}
    ${sessionSection(app)}
    ${shortcutsSection()}
    ${aboutSection()}
  `;
  const { modal } = openModal({
    title: 'Configurações',
    subtitle: 'Áudio, ponte de agentes e sessão',
    body,
    wide: true,
    footer: `<button class="btn ghost" id="set-help">${icon('help', 13)} Ajuda</button>`,
  });

  if (section) {
    const target = modal.querySelector(`#set-${section}`);
    target?.scrollIntoView({ block: 'start' });
  }

  on(modal.querySelector('#set-device'), 'change', async (event) => {
    const value = (event.target as HTMLSelectElement).value;
    if (!value) return;
    await app.activateInput(value);
    const label = modal.querySelector('#set-device')?.closest('.setting-row')?.querySelector('.info span');
    if (label) label.textContent = `Ativo: ${app.engine.inputDeviceLabel}`;
  });
  on(modal.querySelector('#set-gain'), 'input', (event) => {
    app.engine.setInputGain(parseFloat((event.target as HTMLInputElement).value));
  });
  on(modal.querySelector('#set-monitor'), 'click', (event) => {
    const next = !app.engine.monitor;
    app.engine.setMonitor(next);
    (event.currentTarget as HTMLElement).classList.toggle('on', next);
  });
  on(modal.querySelector('#set-rig-receive'), 'click', (event) => {
    const next = !app.rigLink.receive;
    app.rigLink.setReceive(next);
    (event.currentTarget as HTMLElement).classList.toggle('on', next);
  });
  on(modal.querySelector('#set-rig-gain'), 'input', (event) => {
    app.engine.setRigGain(parseFloat((event.target as HTMLInputElement).value));
  });
  on(modal.querySelector('#set-midi'), 'click', async () => {
    const devices = await app.engine.initMidi();
    app.toast('MIDI', devices.length ? `${devices.length} controlador(es) detectado(s).` : 'Nenhum controlador encontrado.', devices.length ? 'success' : 'info');
  });
  on(modal.querySelector('#set-copy-mcp'), 'click', () => copyBlock(app, 'http://127.0.0.1:4700/mcp', 'Endpoint MCP copiado.'));
  on(modal.querySelector('#set-copy-config'), 'click', () => copyBlock(app, bridgeConfig(), 'Configuração opencode copiada.'));
  on(modal.querySelector('#set-name'), 'change', (event) => {
    app.engine.sessionName = (event.target as HTMLInputElement).value.trim().slice(0, 64) || 'Sessão sem nome';
    app.engine.emit();
  });
  on(modal.querySelector('#set-countin'), 'change', (event) => {
    app.engine.countIn = parseInt((event.target as HTMLSelectElement).value, 10);
    app.engine.emit();
  });
  on(modal.querySelector('#set-quantize'), 'change', (event) => {
    app.engine.setQuantize((event.target as HTMLSelectElement).value as any);
  });
  on(modal.querySelector('#set-beats'), 'change', (event) => {
    try {
      app.engine.setBeatsPerBar(parseInt((event.target as HTMLSelectElement).value, 10));
    } catch (error: any) {
      (event.target as HTMLSelectElement).value = String(app.engine.beatsPerBar);
      app.toast('Métrica travada', error.message, 'error');
    }
  });
  on(modal.querySelector('#set-project'), 'click', () => app.exportProject());
  on(modal.querySelector('#set-help'), 'click', () => {
    (document.querySelector('.modal-backdrop') as HTMLElement | null)?.remove();
    app.openHelp();
  });
}

export function openHelp(app: App) {
  const { modal } = openModal({
    title: 'LoopForge — guia rápido',
    subtitle: 'Do primeiro loop ao agente',
    wide: true,
    body: `
      <div class="setting-group">
        <h4>Comece em quatro passos</h4>
        <div class="about-note">
          <b>1.</b> Clique em <b>Ativar entrada</b> e permita o microfone, pickup ou interface.<br />
          <b>2.</b> Toque seu instrumento: o <b>Instrument Sense</b> mostra a família provável, a afinação e aplica um preset de canal.<br />
          <b>3.</b> Selecione uma faixa (1–8) e pressione <b>R</b>. A gravação começa quantizada e dura o loop inteiro. Toque de novo para criar camadas.<br />
          <b>4.</b> Use <b>M</b> e <b>S</b> para mute/solo, o fader para volume e os knobs para EQ, espaço e echo. Exporte em <b>Mix</b> ou <b>Stems</b>.
        </div>
      </div>
      <div class="setting-group">
        <h4>Perform · Loopstation</h4>
        <div class="about-note">
          8 faixas fixas, loop global de 1–32 compassos, overdub ilimitado em camadas. O comprimento do loop só muda com as faixas vazias. O contador e o metrônomo seguem o BPM e a métrica. O medidor mostra o pico do master e a redução do limiter.
        </div>
      </div>
      <div class="setting-group">
        <h4>DJ · Dois decks</h4>
        <div class="about-note">
          Carregue WAV, MP3, OGG ou FLAC. O deck analisa BPM e tonalidade, desenha a waveform com energia por banda e permite hot cues (clique para marcar/ir, botão direito para limpar), pitch, sync, EQ de 3 bandas, filtro e loop de 4 beats. O crossfader usa curvas iguais de potência.
        </div>
      </div>
      <div class="setting-group">
        <h4>Algoritmos · Strudel</h4>
        <div class="about-note">
          Escreva padrões Strudel/Tidal e avalie com <b>Ctrl+Enter</b>. O gerador cria techno, house, lo-fi, drum & bass, breaks, trap, afro house e ambient em qualquer tom, com três densidades. O padrão roda em paralelo ao loopstation; você pode gravar o resultado pela entrada do sistema ou exportar o master via REC OUT.
        </div>
      </div>
      <div class="setting-group">
        <h4>Agente · opencode + MCP</h4>
        <div class="about-note">
          Com o servidor local rodando (<b>npm start</b>), o agente recebe ferramentas como <b>loopforge_get_state</b>, <b>loopforge_command</b>, <b>loopforge_record</b> e <b>loopforge_strudel_eval</b>. O streaming aparece na aba Agente. Nada é enviado para a nuvem pelo LoopForge; o opencode usa o provedor que você configurou.
        </div>
      </div>
      <div class="setting-group">
        <h4>Atalhos essenciais</h4>
        <div class="shortcut-grid">
          ${[
            ['Play / pause', 'Espaço'],
            ['Parar', 'Esc'],
            ['Gravar', 'R'],
            ['Faixa', '1 – 8'],
            ['Desfazer', 'U'],
            ['Mute / solo', 'M / S'],
            ['Inverter', 'F'],
            ['Ouvir voz', 'H'],
            ['Tap tempo', 'T'],
          ]
            .map(([label, keys]) => `<div class="shortcut"><span>${label}</span><span class="keys"><span class="kbd">${keys}</span></span></div>`)
            .join('')}
        </div>
      </div>
    `,
    footer: `<button class="btn ghost" id="help-settings">${icon('settings', 13)} Configurações</button>`,
  });
  on(modal.querySelector('#help-settings'), 'click', () => {
    (document.querySelector('.modal-backdrop') as HTMLElement | null)?.remove();
    app.openSettings();
  });
}

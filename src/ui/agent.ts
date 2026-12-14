import type { App } from '../app';
import { $, copyText, escapeHtml, on } from './dom';
import { icon } from './icons';

type Role = 'user' | 'assistant' | 'system';

interface ChatMessage {
  role: Role;
  text: string;
  time: number;
  tools: string[];
  pending?: boolean;
}

const SESSION_KEY = 'loopforge.ai.session';

function formatClock(time: number) {
  const date = new Date(time);
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

function inline(text: string) {
  return text
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>');
}

function renderMarkdown(text: string): string {
  const blocks = text.split(/```/);
  return blocks
    .map((block, index) => {
      if (!block.trim()) return '';
      if (index % 2 === 1) {
        const body = block.replace(/^[a-zA-Z0-9_-]*\n/, '');
        return `<pre><code>${escapeHtml(body.replace(/\n$/, ''))}</code></pre>`;
      }
      return block
        .split(/\n{2,}/)
        .map((chunk) => {
          const safe = escapeHtml(chunk.trim());
          if (!safe) return '';
          const lines = safe.split('\n').map((line) => {
            if (/^[-*]\s+/.test(line)) return `• ${inline(line.replace(/^[-*]\s+/, ''))}`;
            if (/^#{1,4}\s+/.test(line)) return `<strong>${inline(line.replace(/^#{1,4}\s+/, ''))}</strong>`;
            return inline(line);
          });
          return `<p>${lines.join('<br />')}</p>`;
        })
        .join('');
    })
    .join('');
}

const QUICK_PROMPTS = [
  'Monte um groove techno a 132 BPM na faixa 1',
  'Analise a sessão e sugira um arranjo',
  'Gere um padrão lo-fi e toque no Strudel',
  'Como gravo um loop de 4 compassos?',
];

const TOOL_NAMES = ['get_state', 'command', 'play', 'stop', 'set_bpm', 'record', 'set_track', 'strudel_eval', 'export_mix'];

export class AgentView {
  el: HTMLElement;
  private feed!: HTMLElement;
  private composer!: HTMLTextAreaElement;
  private sendBtn!: HTMLButtonElement;
  private metaDot!: HTMLElement;
  private metaText!: HTMLElement;
  private orb!: HTMLElement;
  private bridgeTitle!: HTMLElement;
  private bridgeMeta!: HTMLElement;
  private activityEl!: HTMLElement;
  private sessionLabel!: HTMLElement;
  private messages: ChatMessage[] = [];
  private busy = false;
  private activeId: string | null = null;
  private sessionID = '';
  private textParts: { id: string; text: string }[] = [];
  private toolParts = new Set<string>();
  private lastRender = 0;
  private renderTimer: number | null = null;
  private feedSignature = 'unrendered';

  constructor(private app: App) {
    this.el = document.createElement('div');
    this.el.className = 'view agent';
    this.sessionID = localStorage.getItem(SESSION_KEY) || '';
    this.el.innerHTML = `
      <div class="view-head">
        <div>
          <div class="eyebrow">Agente local · opencode + MCP</div>
          <h2>Converse com a sua mesa.</h2>
          <p>O agente roda no seu computador via opencode e recebe ferramentas MCP para tocar, gravar, mixar e programar o Strudel. Nenhum áudio sai da máquina.</p>
        </div>
        <div class="head-actions">
          <button class="btn sm ghost" id="ag-new">${icon('plus', 12)} Nova sessão</button>
          <button class="btn sm" id="ag-open-settings">${icon('sliders', 13)} Ponte</button>
        </div>
      </div>
      <div class="agent-grid">
        <section class="card chat-card">
          <div class="chat-feed" id="ag-feed"></div>
          <div class="chat-composer">
            <div class="composer-box">
              <textarea id="ag-input" rows="1" placeholder="Peça um groove, uma mixagem, uma análise da sessão…"></textarea>
              <div class="composer-actions">
                <button class="send-btn" id="ag-send" title="Enviar (Enter)">${icon('send', 15)}</button>
              </div>
            </div>
            <div class="composer-meta">
              <span><span class="dot" id="ag-dot"></span><span id="ag-meta">ponte local desconectada</span></span>
              <span id="ag-session">sessão nova</span>
            </div>
          </div>
        </section>

        <aside class="agent-side">
          <section class="card">
            <div class="bridge-status">
              <div class="bridge-orb" id="ag-orb">${icon('cpu', 15)}</div>
              <div class="bridge-meta">
                <b id="ag-bridge-title">Ponte local</b>
                <span id="ag-bridge-meta">aguardando conexão…</span>
              </div>
            </div>
            <div class="bridge-body">
              <div class="code-line"><code>http://127.0.0.1:4700/mcp</code><button id="ag-copy-mcp" title="Copiar endpoint">${icon('copy', 12)}</button></div>
              <div class="code-line"><code>opencode.json → mcp.servers.loopforge</code><button id="ag-copy-config" title="Copiar configuração">${icon('copy', 12)}</button></div>
              <div class="bridge-note">
                Inicie o app com <b>npm start</b> (ou <b>npm run dev</b>) e mantenha esta aba aberta. O agente usa o MCP para ler o estado e enviar comandos para o navegador.
              </div>
              <div class="bridge-note" style="margin-top:6px">
                <b>Dica:</b> se o agente estiver offline, confira se o opencode está instalado e se o arquivo <b>opencode.json</b> está na raiz do projeto.
              </div>
            </div>
          </section>

          <section class="card">
            <div class="card-head bordered">
              <div class="card-title">${icon('sliders', 13)} Ferramentas MCP</div>
              <span class="card-sub">loopforge</span>
            </div>
            <div class="tool-list">
              ${TOOL_NAMES.map((name) => `<span class="tool-chip">loopforge_${name}</span>`).join('')}
            </div>
          </section>

          <section class="card">
            <div class="card-head bordered">
              <div class="card-title">${icon('waveform', 13)} Atividade</div>
              <span class="card-sub" id="ag-session-label">LOCAL</span>
            </div>
            <div class="activity" id="ag-activity"></div>
          </section>
        </aside>
      </div>
    `;

    this.feed = $('#ag-feed', this.el);
    this.composer = $('#ag-input', this.el) as HTMLTextAreaElement;
    this.sendBtn = $('#ag-send', this.el) as HTMLButtonElement;
    this.metaDot = $('#ag-dot', this.el);
    this.metaText = $('#ag-meta', this.el);
    this.orb = $('#ag-orb', this.el);
    this.bridgeTitle = $('#ag-bridge-title', this.el);
    this.bridgeMeta = $('#ag-bridge-meta', this.el);
    this.activityEl = $('#ag-activity', this.el);
    this.sessionLabel = $('#ag-session-label', this.el);

    on($('#ag-new', this.el), 'click', () => this.newSession());
    on($('#ag-open-settings', this.el), 'click', () => this.app.openSettings('ai'));
    on($('#ag-copy-mcp', this.el), 'click', () => this.copy('http://127.0.0.1:4700/mcp', 'Endpoint MCP copiado.'));
    on($('#ag-copy-config', this.el), 'click', () =>
      this.copy(
        JSON.stringify(
          {
            mcp: {
              servers: {
                loopforge: { type: 'remote', url: 'http://127.0.0.1:4700/mcp', oauth: false },
              },
            },
          },
          null,
          2,
        ),
        'Configuração MCP copiada.',
      ),
    );
    on(this.sendBtn, 'click', () => (this.busy ? this.cancel() : this.send()));
    on(this.composer, 'keydown', (event) => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        if (!this.busy) this.send();
      }
    });
    on(this.composer, 'input', () => {
      this.composer.style.height = 'auto';
      this.composer.style.height = `${Math.min(120, this.composer.scrollHeight)}px`;
    });
    on(this.feed, 'click', (event) => {
      const chip = (event.target as HTMLElement).closest('[data-prompt]') as HTMLElement | null;
      if (!chip) return;
      this.composer.value = chip.dataset.prompt || '';
      this.composer.focus();
    });

    this.app.onBridgeChange = () => this.update();
    this.app.engine.on(() => this.update());
    this.renderFeed();
    this.update();
  }

  private copy(text: string, message: string) {
    copyText(text)
      .then(() => this.app.toast('Copiado', message, 'success'))
      .catch(() => this.app.toast('Não foi possível copiar', 'Copie manualmente da caixa de código.', 'error'));
  }

  private newSession() {
    if (this.busy) this.cancel();
    this.sessionID = '';
    localStorage.removeItem(SESSION_KEY);
    this.messages = [
      {
        role: 'system',
        text: 'Nova sessão de agente. O histórico anterior não será enviado.',
        time: Date.now(),
        tools: [],
      },
    ];
    this.renderFeed();
    this.updateSessionLabel();
    this.app.toast('Nova sessão', 'O agente vai começar sem memória da conversa anterior.', 'info');
  }

  private updateSessionLabel() {
    const label = this.sessionID ? this.sessionID.replace(/^ses_/, 'ses …').slice(0, 18) : 'sessão nova';
    const el = $('#ag-session', this.el);
    if (el) el.textContent = label;
    this.sessionLabel.textContent = this.sessionID ? 'AGENTE' : 'LOCAL';
  }

  private send() {
    const prompt = this.composer.value.trim();
    if (!prompt) return;
    if (this.busy) return;
    if (!this.app.engine.bridgeConnected) {
      this.messages.push({
        role: 'system',
        text: 'A ponte local está offline. Rode “npm start” ou “npm run dev” e mantenha o app aberto para o agente controlar a mesa.',
        time: Date.now(),
        tools: [],
      });
      this.renderFeed();
      this.app.toast('Ponte offline', 'Inicie o servidor local para conversar com o agente.', 'error');
      return;
    }

    this.composer.value = '';
    this.composer.style.height = 'auto';
    this.messages.push({ role: 'user', text: prompt, time: Date.now(), tools: [] });
    const assistant: ChatMessage = { role: 'assistant', text: '', time: Date.now(), tools: [], pending: true };
    this.messages.push(assistant);
    this.textParts = [];
    this.toolParts.clear();
    this.busy = true;
    this.updateComposer();
    this.renderFeed();

    const id = this.app.askAgent(prompt, this.sessionID || null, {
      onEvent: (event) => this.onAgentEvent(event, assistant),
      onDone: (result) => {
        this.busy = false;
        this.activeId = null;
        assistant.pending = false;
        if (!assistant.text.trim()) assistant.text = 'Pronto. As ações foram executadas na mesa.';
        if (result.sessionID) {
          this.sessionID = result.sessionID;
          localStorage.setItem(SESSION_KEY, this.sessionID);
        }
        this.updateSessionLabel();
        this.updateComposer();
        this.renderFeed();
      },
      onError: (error) => {
        this.busy = false;
        this.activeId = null;
        assistant.pending = false;
        assistant.text = `⚠ ${error}`;
        this.updateComposer();
        this.renderFeed();
      },
    });
    if (!id) {
      this.busy = false;
      assistant.pending = false;
      assistant.text = '⚠ Não foi possível enviar para a ponte local.';
      this.updateComposer();
      this.renderFeed();
      return;
    }
    this.activeId = id;
    this.updateComposer();
  }

  private cancel() {
    if (!this.activeId) return;
    this.app.bridge.cancelAi(this.activeId);
    this.messages.push({ role: 'system', text: 'Cancelamento solicitado ao agente…', time: Date.now(), tools: [] });
    this.renderFeed();
  }

  private onAgentEvent(event: any, assistant: ChatMessage) {
    const part = event?.part;
    if (event?.type === 'text' && part?.text) {
      const id = part.id || `text-${this.textParts.length}`;
      const existing = this.textParts.find((item) => item.id === id);
      if (existing) existing.text = part.text;
      else this.textParts.push({ id, text: part.text });
      assistant.text = this.textParts.map((item) => item.text).join('\n\n');
      assistant.pending = false;
    } else if (event?.type === 'tool' || event?.type === 'tool_use' || part?.type === 'tool') {
      const id = part?.id || `tool-${this.toolParts.size}`;
      if (!this.toolParts.has(id)) {
        this.toolParts.add(id);
        const name = part?.tool || part?.name || part?.toolName || 'ferramenta';
        assistant.tools.push(String(name));
      }
    } else if (event?.type === 'error') {
      const message = event?.error?.data?.message || event?.error?.message || event?.message;
      if (message) assistant.text = `${assistant.text}\n\n⚠ ${message}`.trim();
    }
    this.scheduleRender();
  }

  private scheduleRender() {
    const now = performance.now();
    if (now - this.lastRender > 90) {
      this.lastRender = now;
      this.renderFeed();
      return;
    }
    if (this.renderTimer) return;
    this.renderTimer = window.setTimeout(() => {
      this.renderTimer = null;
      this.lastRender = performance.now();
      this.renderFeed();
    }, 90);
  }

  private updateComposer() {
    this.composer.disabled = false;
    this.sendBtn.innerHTML = this.busy ? icon('stop', 15) : icon('send', 15);
    this.sendBtn.title = this.busy ? 'Cancelar resposta' : 'Enviar (Enter)';
    this.sendBtn.classList.toggle('stop-mode', this.busy);
    const dot = this.metaDot;
    dot.classList.toggle('ok', this.app.engine.bridgeConnected && !this.busy);
    this.metaText.textContent = !this.app.engine.bridgeConnected
      ? 'ponte local desconectada'
      : this.busy
        ? 'agente trabalhando…'
        : 'pronto para o próximo pedido';
  }

  private renderFeed() {
    const signature = this.messages
      .map((message) => `${message.role}:${message.text.length}:${message.tools.join(',')}:${message.pending ? 1 : 0}`)
      .join('|');
    if (signature === this.feedSignature) return;
    this.feedSignature = signature;
    const wasAtBottom = this.feed.scrollHeight - this.feed.scrollTop - this.feed.clientHeight < 80;

    if (!this.messages.length) {
      this.feed.innerHTML = `
        <div class="chat-empty">
          <div class="glyph">${icon('agent', 26)}</div>
          <h3>Fale com o estúdio.</h3>
          <p>O agente local opera a mesa por ferramentas MCP: toca, grava, ajusta canais, carrega decks, gera padrões Strudel e exporta áudio. Você também pode conversar sobre arranjo, mixagem e teoria.</p>
          <div class="chips">
            ${QUICK_PROMPTS.map((prompt) => `<button class="chip" data-prompt="${escapeHtml(prompt)}">${escapeHtml(prompt)}</button>`).join('')}
          </div>
        </div>
      `;
      return;
    }

    this.feed.innerHTML = this.messages
      .map((message) => {
        if (message.role === 'system') {
          return `<div class="msg system"><div class="body"><div class="text">${escapeHtml(message.text)}</div></div></div>`;
        }
        const who = message.role === 'user' ? 'Você' : 'LoopForge Agent';
        const avatar = message.role === 'user' ? 'YOU' : 'LF';
        const tools = message.tools.length
          ? `<div class="msg-tools">${message.tools.map((tool) => `<span class="tool-chip">${escapeHtml(tool)}</span>`).join('')}</div>`
          : '';
        const pending = message.pending ? '<span class="spinner"></span>' : '';
        const body = message.text ? renderMarkdown(message.text) : '';
        return `
          <div class="msg ${message.role}">
            <div class="avatar">${avatar}</div>
            <div class="body">
              <div class="who">${who}<time>${formatClock(message.time)}</time></div>
              <div class="text">${pending}${body}</div>
              ${tools}
            </div>
          </div>
        `;
      })
      .join('');

    if (wasAtBottom || this.busy) {
      this.feed.scrollTop = this.feed.scrollHeight;
    }
  }

  update() {
    const connected = this.app.engine.bridgeConnected;
    this.orb.classList.toggle('ok', connected);
    this.bridgeTitle.textContent = connected ? 'Ponte local conectada' : 'Ponte local offline';
    this.bridgeMeta.textContent = connected
      ? 'WS · MCP · opencode pronto'
      : this.app.bridge.wasConnected
        ? 'reconectando…'
        : 'inicie o servidor local';
    this.metaDot.classList.toggle('ok', connected && !this.busy);
    this.metaText.textContent = connected ? (this.busy ? 'agente trabalhando…' : 'pronto') : 'ponte local desconectada';
    this.updateSessionLabel();
    this.updateActivity();
  }

  private updateActivity() {
    const events = this.app.engine.events.slice(0, 9);
    if (!events.length) {
      this.activityEl.innerHTML = '<div class="activity-item"><span class="txt">Sem atividade ainda. Conecte um instrumento ou peça algo ao agente.</span></div>';
      return;
    }
    this.activityEl.innerHTML = events
      .map((event) => {
        const time = formatClock(event.at);
        return `<div class="activity-item"><time>${time}</time><span class="txt"><span class="kind">${escapeHtml(event.type)}</span>${escapeHtml(event.message)}</span></div>`;
      })
      .join('');
  }
}

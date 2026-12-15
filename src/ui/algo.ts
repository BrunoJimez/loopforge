import type { App } from '../app';
import { generateLyrics, LYRIC_GENRES, LYRIC_LANGUAGES, type LyricComposition, type LyricGenre, type LyricLanguage } from '../core/lyrics';
import { EXAMPLES, generatePattern, PATTERN_KEYS, PATTERN_STYLES, type GeneratedPattern, type PatternDensity, type PatternStyle } from '../core/patterns';
import { downloadBlob } from '../util';
import { $, escapeHtml, on } from './dom';
import { icon } from './icons';

const KEYWORDS = new Set(['setcpm', 'stack', 'note', 's', 'n', 'chord', 'const', 'let', 'await', 'async', 'then', 'catch']);

const STORAGE_KEY = 'loopforge.strudel.draft';
const LYRIC_STORAGE = 'loopforge.lyrics.options';

function highlight(code: string): string {
  let out = '';
  let i = 0;
  const push = (className: string, text: string) => {
    out += `<span class="${className}">${escapeHtml(text)}</span>`;
  };
  while (i < code.length) {
    const char = code[i];
    if (char === '/' && code[i + 1] === '/') {
      const end = code.indexOf('\n', i);
      const stop = end === -1 ? code.length : end;
      push('tok-com', code.slice(i, stop));
      i = stop;
      continue;
    }
    if (char === '"' || char === "'" || char === '`') {
      let j = i + 1;
      while (j < code.length) {
        if (code[j] === '\\') {
          j += 2;
          continue;
        }
        if (code[j] === char) {
          j++;
          break;
        }
        j++;
      }
      push('tok-str', code.slice(i, j));
      i = j;
      continue;
    }
    if (/[0-9]/.test(char) && !/[A-Za-z_$]/.test(code[i - 1] || '')) {
      let j = i;
      while (j < code.length && /[0-9._]/.test(code[j])) j++;
      push('tok-num', code.slice(i, j));
      i = j;
      continue;
    }
    if (/[A-Za-z_$]/.test(char)) {
      let j = i;
      while (j < code.length && /[A-Za-z0-9_$]/.test(code[j])) j++;
      const word = code.slice(i, j);
      let k = j;
      while (k < code.length && /[ \t]/.test(code[k])) k++;
      let n = i - 1;
      while (n >= 0 && /[ \t]/.test(code[n])) n--;
      if (word === 'true' || word === 'false' || word === 'null') push('tok-num', word);
      else if (KEYWORDS.has(word)) push('tok-key', word);
      else if (code[k] === '(') push('tok-fn', word);
      else if (code[n] === '.') push('tok-method', word);
      else out += escapeHtml(word);
      i = j;
      continue;
    }
    if ('=+-*/%<>!&|?:'.includes(char)) {
      push('tok-op', char);
      i++;
      continue;
    }
    out += escapeHtml(char);
    i++;
  }
  return out;
}

export class AlgoView {
  el: HTMLElement;
  private textarea!: HTMLTextAreaElement;
  private pre!: HTMLElement;
  private gutter!: HTMLElement;
  private statusEl!: HTMLElement;
  private consoleEl!: HTMLElement;
  private consoleMsg!: HTMLElement;
  private styleSelect!: HTMLSelectElement;
  private keySelect!: HTMLSelectElement;
  private densitySelect!: HTMLSelectElement;
  private bpmInput!: HTMLInputElement;
  private exampleButtons: { id: string; el: HTMLButtonElement }[] = [];
  private lastExternalCode = '';
  private lastStatusKey = '';
  private lastGenerated: GeneratedPattern | null = null;
  private lastSeed = 0;
  private lyricPaper!: HTMLElement;
  private lyricSeedLabel!: HTMLElement;
  private lyricSeedInput!: HTMLInputElement;
  private lyricGenre!: HTMLSelectElement;
  private lyricLang!: HTMLSelectElement;
  private lyricTheme!: HTMLInputElement;
  private lyricToken = 0;
  private lastLyric: LyricComposition | null = null;

  constructor(private app: App) {
    this.el = document.createElement('div');
    this.el.className = 'view algo';
    const initial = localStorage.getItem(STORAGE_KEY) || EXAMPLES[0].code;
    this.el.innerHTML = `
      <div class="view-head">
        <div>
          <div class="eyebrow">Música algorítmica · Strudel</div>
          <h2>Programe o groove. Deixe o padrão respirar.</h2>
          <p>O motor Strudel roda no navegador com samples do Tidal. Escreva padrões vivos, gere variações e mantenha a sessão tocando enquanto você grava loops.</p>
        </div>
        <div class="head-actions">
          <button class="btn sm ghost" id="al-copy">${icon('copy', 13)} Copiar</button>
          <button class="btn sm" id="al-stop">${icon('stop', 12)} Parar</button>
          <button class="btn primary" id="al-eval">${icon('play', 12)} Avaliar</button>
        </div>
      </div>
      <div class="algo-grid">
        <section class="card editor-card">
          <div class="editor-toolbar">
            <div class="left">
              <span class="card-title">${icon('terminal', 13)} pattern.js</span>
              <span class="editor-status" id="al-status"><span class="dot"></span><span>offline</span></span>
            </div>
            <div class="right">
              <button class="btn sm ghost" id="al-download" title="Baixar o padrão em .js">${icon('download', 12)} Baixar</button>
              <button class="btn sm ghost" id="al-download-json" title="Baixar metadados em .json">JSON</button>
              <button class="btn sm ghost" id="al-clear">${icon('trash', 12)} Limpar</button>
              <button class="btn sm ghost" id="al-format" title="Reindentar">${icon('grid', 12)} Formatar</button>
            </div>
          </div>
          <div class="editor">
            <div class="editor-gutter" id="al-gutter"></div>
            <div class="editor-code">
              <pre class="editor-pre" id="al-pre" aria-hidden="true"></pre>
              <textarea class="editor-textarea" id="al-code" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Código Strudel"></textarea>
            </div>
          </div>
          <div class="editor-console" id="al-console">
            <div class="msg"><span class="level-dot"></span><span id="al-console-msg">Pronto para avaliar. Ctrl+Enter inicia o padrão.</span></div>
            <div class="right">1 ciclo = 1 compasso · Ctrl+Enter</div>
          </div>
        </section>

        <aside class="algo-side">
          <section class="card" style="overflow:hidden">
            <div class="card-head bordered">
              <div class="card-title">${icon('grid', 13)} Exemplos</div>
              <span class="card-sub">${EXAMPLES.length} patches</span>
            </div>
            <div class="examples" id="al-examples"></div>
          </section>

          <section class="card">
            <div class="card-head bordered">
              <div class="card-title">${icon('spark', 13)} Gerador</div>
              <span class="card-sub">Strudel</span>
            </div>
            <div class="gen-form">
              <div class="gen-row">
                <div class="gen-field">
                  <label>Estilo</label>
                  <select class="select" id="al-style"></select>
                </div>
                <div class="gen-field">
                  <label>Tom</label>
                  <select class="select" id="al-key"></select>
                </div>
              </div>
              <div class="gen-row">
                <div class="gen-field">
                  <label>Densidade</label>
                  <select class="select" id="al-density">
                    <option value="1">Enxuta</option>
                    <option value="2" selected>Média</option>
                    <option value="3">Densa</option>
                  </select>
                </div>
                <div class="gen-field">
                  <label>BPM</label>
                  <input class="select" id="al-bpm" type="number" min="40" max="300" step="1" value="120" style="width:100%;padding:0 9px" />
                </div>
              </div>
              <div class="gen-actions">
                <button class="btn" id="al-generate">${icon('refresh', 12)} Gerar</button>
                <button class="btn primary" id="al-generate-play">Gerar + tocar</button>
              </div>
              <div class="gen-actions">
                <button class="btn ghost" id="al-to-perform">${icon('layers', 12)} Mandar pro Perform</button>
              </div>
            </div>
            <div class="algo-note">
              <b>Dica de palco:</b> o Strudel é independente do transporte. Use <code>setcpm(BPM/4)</code> para alinhar um ciclo a cada compasso, e <code>Ctrl+Enter</code> para trocar o padrão sem parar o áudio.
            </div>
          </section>

          <section class="card">
            <div class="card-head bordered">
              <div class="card-title">${icon('info', 13)} Sintaxe rápida</div>
            </div>
            <div class="algo-note" style="border-top:0">
              <code>s("bd*4")</code> bateria · <code>note("c3 e3")</code> notas<br />
              <code>.lpf(800)</code> filtro · <code>.room(0.4)</code> espaço<br />
              <code>stack(a, b)</code> camadas · <code>every(4, x =&gt; x.rev())</code> variação<br />
              <code>&lt;c3 e3&gt;</code> alterna por ciclo · <code>[c3,e3,g3]</code> acorde
            </div>
          </section>
        </aside>
      </div>

      <section class="card lyric-card">
        <div class="card-head bordered">
          <div class="card-title">${icon('mic', 13)} Caderno de composição</div>
          <span class="card-sub" id="ly-seed">semente nova</span>
        </div>
        <div class="lyric-controls">
          <div class="gen-field">
            <label>Gênero</label>
            <select class="select" id="ly-genre"></select>
          </div>
          <div class="gen-field">
            <label>Idioma</label>
            <select class="select" id="ly-lang"></select>
          </div>
          <div class="gen-field lyric-theme">
            <label>Tema</label>
            <input class="select" id="ly-theme" maxlength="80" placeholder="ex: chuva em São Paulo, saudade, correr atrás do sonho" />
          </div>
          <div class="gen-field lyric-seed">
            <label>Semente</label>
            <input class="select" id="ly-seed-input" type="number" min="0" max="4294967295" placeholder="nova" />
          </div>
          <button class="btn primary" id="ly-generate">${icon('spark', 12)} Gerar</button>
        </div>
        <div class="lyric-stage">
          <div class="lyric-paper" id="ly-paper">
            <div class="lyric-empty">Escolha um gênero e um tema. Cada geração é uma semente nova.</div>
          </div>
        </div>
        <div class="lyric-foot">
          <span class="hint">Mesma semente + mesmo tema = mesma letra. É um esboço para improvisar em cima.</span>
          <div class="lyric-actions">
            <button class="btn sm ghost" id="ly-copy">${icon('copy', 12)} Copiar</button>
            <button class="btn sm ghost" id="ly-download">${icon('download', 12)} Baixar .txt</button>
          </div>
        </div>
      </section>
    `;

    this.textarea = $('#al-code', this.el) as HTMLTextAreaElement;
    this.pre = $('#al-pre', this.el);
    this.gutter = $('#al-gutter', this.el);
    this.statusEl = $('#al-status', this.el);
    this.consoleEl = $('#al-console', this.el);
    this.consoleMsg = $('#al-console-msg', this.el);
    this.styleSelect = $('#al-style', this.el) as HTMLSelectElement;
    this.keySelect = $('#al-key', this.el) as HTMLSelectElement;
    this.densitySelect = $('#al-density', this.el) as HTMLSelectElement;
    this.bpmInput = $('#al-bpm', this.el) as HTMLInputElement;
    this.lyricPaper = $('#ly-paper', this.el);
    this.lyricSeedLabel = $('#ly-seed', this.el);
    this.lyricSeedInput = $('#ly-seed-input', this.el) as HTMLInputElement;
    this.lyricGenre = $('#ly-genre', this.el) as HTMLSelectElement;
    this.lyricLang = $('#ly-lang', this.el) as HTMLSelectElement;
    this.lyricTheme = $('#ly-theme', this.el) as HTMLInputElement;

    this.styleSelect.innerHTML = PATTERN_STYLES.map((style) => `<option value="${style.id}">${style.label}</option>`).join('');
    this.keySelect.innerHTML = PATTERN_KEYS.map((key) => `<option value="${key}">${key}</option>`).join('');
    this.lyricGenre.innerHTML = LYRIC_GENRES.map((genre) => `<option value="${genre.id}">${genre.label}</option>`).join('');
    this.lyricLang.innerHTML = LYRIC_LANGUAGES.map((language) => `<option value="${language.id}">${language.label}</option>`).join('');
    try {
      const saved = JSON.parse(localStorage.getItem(LYRIC_STORAGE) || 'null');
      if (saved) {
        if (LYRIC_GENRES.some((genre) => genre.id === saved.genre)) this.lyricGenre.value = saved.genre;
        if (LYRIC_LANGUAGES.some((language) => language.id === saved.language)) this.lyricLang.value = saved.language;
        if (typeof saved.theme === 'string') this.lyricTheme.value = saved.theme;
      }
    } catch {
      /* ignore a broken draft */
    }
    this.bpmInput.value = String(this.app.engine.bpm);

    this.buildExamples();
    this.textarea.value = initial;
    this.exampleButtons.forEach((item) => {
      const example = EXAMPLES.find((entry) => entry.id === item.id);
      item.el.classList.toggle('active', example?.code === initial);
    });
    this.lastExternalCode = this.app.engine.strudelCode;
    this.refreshEditor();

    on(this.textarea, 'input', () => {
      this.refreshEditor();
      localStorage.setItem(STORAGE_KEY, this.textarea.value);
    });
    on(this.textarea, 'scroll', () => this.syncScroll());
    on(this.textarea, 'keydown', (event) => {
      if (event.key === 'Tab') {
        event.preventDefault();
        const start = this.textarea.selectionStart;
        const end = this.textarea.selectionEnd;
        this.textarea.value = `${this.textarea.value.slice(0, start)}  ${this.textarea.value.slice(end)}`;
        this.textarea.selectionStart = this.textarea.selectionEnd = start + 2;
        this.refreshEditor();
        localStorage.setItem(STORAGE_KEY, this.textarea.value);
      } else if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        this.evaluate();
      }
    });

    on($('#al-eval', this.el), 'click', () => this.evaluate());
    on($('#al-stop', this.el), 'click', () => {
      this.app.stopStrudel();
      this.setConsole('Padrão interrompido.', false);
    });
    on($('#al-copy', this.el), 'click', () => {
      navigator.clipboard
        ?.writeText(this.textarea.value)
        .then(() => this.app.toast('Código copiado', 'O padrão está na área de transferência.', 'success'))
        .catch(() => this.app.toast('Não foi possível copiar', 'Selecione o código manualmente.', 'error'));
    });
    on($('#al-clear', this.el), 'click', () => {
      this.textarea.value = '';
      this.refreshEditor();
      localStorage.setItem(STORAGE_KEY, '');
      this.textarea.focus();
    });
    on($('#al-format', this.el), 'click', () => this.formatCode());
    on($('#al-download', this.el), 'click', () => this.downloadCode());
    on($('#al-download-json', this.el), 'click', () => this.downloadMetadata());
    on($('#al-generate', this.el), 'click', () => this.generate(false));
    on($('#al-generate-play', this.el), 'click', () => this.generate(true));
    on($('#al-to-perform', this.el), 'click', () => this.sendToPerform());
    on($('#ly-generate', this.el), 'click', () => this.composeLyrics());
    on($('#ly-copy', this.el), 'click', () => this.copyLyrics());
    on($('#ly-download', this.el), 'click', () => this.downloadLyrics());
    on(this.lyricTheme, 'keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        this.composeLyrics();
      }
    });
    on(this.styleSelect, 'change', () => {
      const meta = PATTERN_STYLES.find((style) => style.id === this.styleSelect.value);
      if (meta) this.bpmInput.value = String(meta.bpm);
    });

    this.app.engine.on(() => this.update());
    this.update();
  }

  private buildExamples() {
    const container = $('#al-examples', this.el);
    EXAMPLES.forEach((example, index) => {
      const button = document.createElement('button');
      button.className = 'example';
      button.innerHTML = `
        <span class="idx">${String(index + 1).padStart(2, '0')}</span>
        <span class="meta"><b>${escapeHtml(example.title)}</b><span>${escapeHtml(example.description)}</span></span>
        <span class="arrow">${icon('arrowRight', 12)}</span>
      `;
      on(button, 'click', () => {
        this.loadExample(example.id);
        this.exampleButtons.forEach((item) => item.el.classList.toggle('active', item.id === example.id));
      });
      container.appendChild(button);
      this.exampleButtons.push({ id: example.id, el: button });
    });
  }

  private loadExample(id: string) {
    const example = EXAMPLES.find((item) => item.id === id);
    if (!example) return;
    this.textarea.value = example.code;
    this.refreshEditor();
    localStorage.setItem(STORAGE_KEY, example.code);
    this.setConsole(`Exemplo “${example.title}” carregado.`, false);
    this.textarea.focus();
  }

  private refreshEditor() {
    const value = this.textarea.value;
    this.pre.innerHTML = `${highlight(value)}\n`;
    const lineCount = Math.max(1, value.split('\n').length);
    this.gutter.innerHTML = Array.from({ length: lineCount }, (_, index) => `<div>${index + 1}</div>`).join('');
    this.syncScroll();
  }

  private syncScroll() {
    const { scrollTop, scrollLeft } = this.textarea;
    this.pre.style.transform = `translate(${-scrollLeft}px, ${-scrollTop}px)`;
    this.gutter.style.transform = `translateY(${-scrollTop}px)`;
  }

  private formatCode() {
    const lines = this.textarea.value.split('\n');
    let depth = 0;
    const formatted = lines.map((line) => {
      const trimmed = line.trim();
      if (!trimmed) return '';
      if (trimmed.startsWith(')')) depth = Math.max(0, depth - 1);
      const out = `${'  '.repeat(depth)}${trimmed}`;
      const open = (trimmed.match(/[([{]/g) || []).length;
      const close = (trimmed.match(/[)\]}]/g) || []).length;
      depth = Math.max(0, depth + open - close);
      return out;
    });
    this.textarea.value = formatted.join('\n');
    this.refreshEditor();
    localStorage.setItem(STORAGE_KEY, this.textarea.value);
    this.setConsole('Código reindentado.', false);
  }

  private async evaluate() {
    const code = this.textarea.value;
    if (!code.trim()) {
      this.setConsole('Escreva um padrão antes de avaliar.', true);
      return;
    }
    this.setStatus('loading', 'iniciando…');
    this.setConsole('Carregando o motor Strudel… na primeira vez isso pode levar alguns segundos.', false);
    try {
      await this.app.evaluateStrudel(code);
      this.setConsole('Padrão tocando. Edite e pressione Ctrl+Enter para trocar.', false);
      this.app.toast('Strudel', 'Padrão avaliado e tocando.', 'success');
    } catch (error: any) {
      this.setConsole(`Erro: ${error?.message || error}`, true);
      this.app.toast('Padrão com erro', error?.message || String(error), 'error');
    }
    this.update();
  }

  private generate(play: boolean) {
    const style = this.styleSelect.value as PatternStyle;
    const meta = PATTERN_STYLES.find((item) => item.id === style);
    const density = parseInt(this.densitySelect.value, 10) as PatternDensity;
    const bpm = Math.max(40, Math.min(300, Number(this.bpmInput.value) || meta?.bpm || this.app.engine.bpm));
    const seed = Math.floor(Math.random() * 1e9);
    const generated = generatePattern({
      style,
      key: this.keySelect.value,
      scale: meta?.scale,
      bpm,
      density: density >= 3 ? 3 : density <= 1 ? 1 : 2,
      seed,
    });
    this.lastGenerated = generated;
    this.lastSeed = seed;
    this.textarea.value = generated.code;
    this.refreshEditor();
    localStorage.setItem(STORAGE_KEY, generated.code);
    this.exampleButtons.forEach((item) => item.el.classList.remove('active'));
    this.setConsole(`${generated.title} gerado (semente ${seed}). ${play ? 'Avaliando…' : 'Pressione Ctrl+Enter para tocar.'}`, false);
    if (play) this.evaluate();
  }

  private exportBase() {
    const meta = this.lastGenerated;
    const key = (meta?.key || 'C').replace('#', 's');
    const raw = meta ? `${meta.style}-${key}-${meta.bpm}-${this.lastSeed}` : `pattern-${Date.now()}`;
    return raw.replace(/[^a-zA-Z0-9_-]+/g, '-');
  }

  private downloadCode() {
    const code = this.textarea.value;
    if (!code.trim()) {
      this.setConsole('Nada para baixar.', true);
      return;
    }
    downloadBlob(new Blob([code], { type: 'text/javascript;charset=utf-8' }), `${this.exportBase()}.js`);
    this.setConsole('Padrão baixado em .js.', false);
  }

  private downloadMetadata() {
    if (!this.lastGenerated) {
      this.setConsole('Gere um padrão primeiro para exportar os metadados.', true);
      return;
    }
    const payload = {
      ...this.lastGenerated,
      seed: this.lastSeed,
      code: this.textarea.value,
      exportedAt: new Date().toISOString(),
    };
    downloadBlob(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' }), `${this.exportBase()}.json`);
    this.setConsole('Metadados baixados em .json.', false);
  }

  private async sendToPerform() {
    const button = $('#al-to-perform', this.el) as HTMLButtonElement;
    if (button.disabled) return;
    button.disabled = true;
    const original = button.innerHTML;
    button.innerHTML = `${icon('record', 12)} Capturando…`;
    this.setConsole('Mandar pro Perform: gravando um loop completo do padrão…', false);
    try {
      const layer = await this.app.sendStrudelToPerform(this.textarea.value);
      this.setConsole(layer ? 'Padrão capturado no Perform.' : 'Nada foi capturado.', !layer);
    } catch (error: any) {
      this.setConsole(`Erro: ${error?.message || error}`, true);
      this.app.toast('Não foi possível mandar para o Perform', error?.message || String(error), 'error');
    } finally {
      button.disabled = false;
      button.innerHTML = original;
    }
  }

  private async composeLyrics() {
    const seedRaw = this.lyricSeedInput.value.trim();
    const composition = generateLyrics({
      genre: this.lyricGenre.value as LyricGenre,
      language: this.lyricLang.value as LyricLanguage,
      theme: this.lyricTheme.value,
      seed: seedRaw ? Number(seedRaw) : undefined,
    });
    this.lastLyric = composition;
    this.lyricSeedLabel.textContent = `semente ${composition.seed}`;
    localStorage.setItem(
      LYRIC_STORAGE,
      JSON.stringify({ genre: this.lyricGenre.value, language: this.lyricLang.value, theme: this.lyricTheme.value }),
    );
    // The global teleprompter mirrors every composition, seeded so it can be recalled.
    window.dispatchEvent(new CustomEvent('loopforge:lyrics', { detail: composition }));
    const token = ++this.lyricToken;
    this.lyricPaper.innerHTML = '';
    const title = document.createElement('div');
    title.className = 'lyric-title';
    title.innerHTML = `<strong>${escapeHtml(composition.title)}</strong><span>${escapeHtml(composition.genreLabel)} · ${escapeHtml(composition.theme)}</span>`;
    this.lyricPaper.appendChild(title);
    const cursor = document.createElement('span');
    cursor.className = 'lyric-cursor';
    this.lyricPaper.appendChild(cursor);
    const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms));
    for (const section of composition.sections) {
      if (token !== this.lyricToken) return;
      const tag = document.createElement('div');
      tag.className = `lyric-tag ${section.kind}`;
      tag.textContent = section.label;
      this.lyricPaper.appendChild(tag);
      for (const line of section.lines) {
        if (token !== this.lyricToken) return;
        const el = document.createElement('div');
        el.className = 'lyric-line';
        el.textContent = line;
        this.lyricPaper.appendChild(el);
        this.lyricPaper.appendChild(cursor);
        this.lyricPaper.scrollTop = this.lyricPaper.scrollHeight;
        await wait(90);
      }
    }
    if (token !== this.lyricToken) return;
    cursor.remove();
    this.setConsole(`Composição gerada: ${composition.title} (semente ${composition.seed}).`, false);
  }

  private copyLyrics() {
    if (!this.lastLyric) {
      this.setConsole('Gere uma composição antes de copiar.', true);
      return;
    }
    navigator.clipboard
      ?.writeText(this.lastLyric.text)
      .then(() => this.app.toast('Letra copiada', 'A composição está na área de transferência.', 'success'))
      .catch(() => this.app.toast('Não foi possível copiar', 'Selecione o texto manualmente.', 'error'));
  }

  private downloadLyrics() {
    if (!this.lastLyric) {
      this.setConsole('Gere uma composição antes de baixar.', true);
      return;
    }
    const blob = new Blob([`${this.lastLyric.text}\n`], { type: 'text/plain;charset=utf-8' });
    downloadBlob(blob, `letra-${this.lastLyric.genre}-${this.lastLyric.seed}.txt`);
    this.setConsole('Letra baixada em .txt.', false);
  }

  private setStatus(kind: 'offline' | 'loading' | 'live' | 'error', label: string) {
    const key = `${kind}:${label}`;
    if (key === this.lastStatusKey) return;
    this.lastStatusKey = key;
    this.statusEl.className = `editor-status ${kind === 'live' ? 'live' : kind === 'error' ? 'error' : kind === 'loading' ? 'loading' : ''}`;
    const labelEl = this.statusEl.querySelector('span:last-child') as HTMLElement;
    labelEl.textContent = label;
  }

  private setConsole(message: string, error: boolean) {
    this.consoleMsg.textContent = message;
    this.consoleEl.classList.toggle('error', error);
  }

  update() {
    const engine = this.app.engine;
    if (engine.strudelCode && engine.strudelCode !== this.lastExternalCode) {
      this.lastExternalCode = engine.strudelCode;
      if (engine.strudelCode !== this.textarea.value && document.activeElement !== this.textarea) {
        this.textarea.value = engine.strudelCode;
        this.refreshEditor();
      }
    }
    if (engine.strudelPlaying) this.setStatus('live', 'tocando');
    else if (engine.strudelLoaded) this.setStatus('offline', 'pronto');
    else if (engine.strudelDetail.startsWith('Falha') || engine.strudelDetail.startsWith('Erro')) this.setStatus('error', 'erro');
    else this.setStatus('offline', 'offline');
    if (engine.strudelDetail.startsWith('Falha') || engine.strudelDetail.startsWith('Erro')) {
      this.setConsole(engine.strudelDetail, true);
    }
  }
}

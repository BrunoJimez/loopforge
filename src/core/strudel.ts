/** Thin wrapper around @strudel/web, loaded from the vendored public build. */

export type StrudelStatus = 'offline' | 'loading' | 'ready' | 'playing' | 'error';

export class StrudelEngine {
  private mod: any = null;
  private initPromise: Promise<void> | null = null;
  private outputTap: { source: AudioNode; destination: AudioNode } | null = null;

  constructor(private getAudioContext?: () => AudioContext | null) {}

  ready = false;
  playing = false;
  lastPattern: any = null;
  detail = 'Não inicializado.';
  onUpdate: (() => void) | null = null;

  private setDetail(detail: string) {
    this.detail = detail;
    this.onUpdate?.();
  }

  async init() {
    if (this.ready) return;
    if (this.initPromise) return this.initPromise;
    this.initPromise = (async () => {
      const url = new URL('vendor/strudel/index.mjs', document.baseURI).href;
      this.setDetail('Carregando o motor Strudel e os samples…');
      try {
        const mod: any = await import(/* @vite-ignore */ url);
        this.mod = mod;
        if (typeof mod.initStrudel !== 'function') throw new Error('Build do Strudel sem initStrudel.');
        // Reuse the app's AudioContext. @strudel/web's init normally creates
        // and immediately closes its own context when none is provided, which
        // made superdough build nodes on a dead context.
        const sharedContext = this.getAudioContext?.() ?? null;
        const initPromise = mod.initStrudel({
          ...(sharedContext ? { audioContext: sharedContext } : {}),
          prebake: async () => {
            try {
              await mod.samples('github:tidalcycles/dirt-samples');
              this.setDetail('Samples do Dirt carregados.');
            } catch {
              this.setDetail('Samples remotos indisponíveis — synths nativos prontos.');
            }
          },
          onEvalError: (error: unknown) => {
            this.setDetail(`Erro: ${error instanceof Error ? error.message : String(error)}`);
          },
        });
        // The click that started init happened before Strudel attached its
        // audio unlock listener; replaying a mousedown is the documented fix.
        setTimeout(() => document.dispatchEvent(new MouseEvent('mousedown', { bubbles: true })), 30);
        await initPromise;
        this.ready = true;
        this.setDetail('Motor pronto. Ctrl+Enter para avaliar.');
        this.onUpdate?.();
      } catch (error: any) {
        this.initPromise = null;
        this.setDetail(`Falha ao iniciar Strudel: ${error?.message || error}`);
        throw error;
      }
    })();
    return this.initPromise;
  }

  async evaluate(code: string) {
    if (!this.ready) await this.init();
    if (!this.mod) throw new Error('Strudel não carregado.');
    this.lastPattern = await this.mod.evaluate(code, true);
    this.playing = true;
    this.setDetail('Padrão tocando.');
    this.onUpdate?.();
  }

  getPattern() {
    return this.lastPattern;
  }

  /**
   * Taps Strudel's final output into another node (the loop input bus).
   * The audio keeps going to the speakers; this is a parallel connection.
   */
  async connectOutput(destination: AudioNode) {
    if (!this.ready) await this.init();
    const controller = this.mod?.getSuperdoughAudioController?.();
    const source: AudioNode | null = controller?.output?.destinationGain ?? null;
    if (!source) throw new Error('A saída do Strudel não está disponível.');
    if (this.outputTap?.source === source && this.outputTap.destination === destination) return;
    this.disconnectOutput();
    source.connect(destination);
    this.outputTap = { source, destination };
  }

  disconnectOutput() {
    if (!this.outputTap) return;
    try {
      this.outputTap.source.disconnect(this.outputTap.destination);
    } catch {
      /* already disconnected */
    }
    this.outputTap = null;
  }

  stop() {
    try {
      this.mod?.hush?.();
    } catch {
      /* noop */
    }
    this.playing = false;
    this.setDetail('Padrão parado.');
    this.onUpdate?.();
  }
}

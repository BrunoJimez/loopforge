import type { App } from './app';
import type { StateSnapshot } from './types';
import { uid } from './util';

export interface AiStreamHandlers {
  onEvent?: (event: any) => void;
  onDone?: (result: { sessionID: string; code?: number | null }) => void;
  onError?: (error: string) => void;
}

interface PendingAi extends AiStreamHandlers {
  timer: number;
}

export type CommandExecutor = (name: string, payload: any) => Promise<unknown>;

/**
 * WebSocket client for the local LoopForge bridge.
 * One socket carries commands (from AI/MCP), state snapshots and AI streams.
 */
export class BridgeClient {
  private app: App;
  private ws: WebSocket | null = null;
  private executor: CommandExecutor;
  private getState: () => StateSnapshot;
  private reconnectTimer: number | null = null;
  private stateTimer: number | null = null;
  private stateScheduled = false;
  private attempts = 0;
  private pendingAi = new Map<string, PendingAi>();
  private everConnected = false;
  private disposed = false;

  connected = false;
  url = '';

  constructor(app: App, getState: () => StateSnapshot, executor: CommandExecutor) {
    this.app = app;
    this.getState = getState;
    this.executor = executor;
    this.app.engine.onState(() => this.scheduleState());
    window.addEventListener('beforeunload', () => this.dispose());
  }

  connect() {
    if (this.disposed) return;
    const protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
    this.url = `${protocol}//${location.host}/ws`;
    try {
      this.ws = new WebSocket(this.url);
    } catch {
      this.scheduleReconnect();
      return;
    }
    const ws = this.ws;
    ws.onopen = () => {
      this.connected = true;
      this.attempts = 0;
      this.everConnected = true;
      this.app.engine.bridgeConnected = true;
      this.app.engine.bridgeUrl = this.url;
      this.send({ type: 'register', role: 'app', version: '1.3.0', title: 'LoopForge' });
      this.sendState();
      this.app.engine.emit();
      if (this.app.engine.events[0]?.type !== 'bridge') {
        this.app.engine.pushEvent('bridge', 'Ponte local conectada — agentes podem controlar a mesa.');
      }
      if (this.stateTimer) clearInterval(this.stateTimer);
      this.stateTimer = window.setInterval(() => this.sendState(), 2000);
      this.app.onBridgeChange?.();
    };
    ws.onclose = () => {
      const wasConnected = this.connected;
      this.connected = false;
      this.ws = null;
      if (this.stateTimer) {
        clearInterval(this.stateTimer);
        this.stateTimer = null;
      }
      for (const [id, pending] of this.pendingAi) {
        pending.onError?.('A ponte local caiu durante a resposta.');
        this.pendingAi.delete(id);
      }
      this.app.engine.bridgeConnected = false;
      this.app.engine.aiBusy = false;
      if (wasConnected) this.app.engine.pushEvent('bridge', 'Ponte local desconectada.');
      this.app.engine.emit();
      this.app.onBridgeChange?.();
      this.scheduleReconnect();
    };
    ws.onerror = () => {
      /* onclose handles the retry */
    };
    ws.onmessage = (event) => {
      try {
        this.handle(JSON.parse(String(event.data)));
      } catch (error) {
        console.warn('Bridge message error', error);
      }
    };
  }

  private scheduleReconnect() {
    if (this.disposed) return;
    if (this.reconnectTimer) return;
    const delay = Math.min(8000, 700 * Math.pow(1.6, this.attempts++));
    this.reconnectTimer = window.setTimeout(() => {
      this.reconnectTimer = null;
      this.connect();
    }, delay);
  }

  send(message: unknown): boolean {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return false;
    this.ws.send(JSON.stringify(message));
    return true;
  }

  private async handle(message: any) {
    switch (message.type) {
      case 'command': {
        const { id, name, payload } = message;
        try {
          const data = await this.executor(name, payload);
          this.send({ type: 'result', id, ok: true, data });
        } catch (error: any) {
          this.send({ type: 'result', id, ok: false, error: error?.message || String(error) });
        }
        break;
      }
      case 'ai-event': {
        const pending = this.pendingAi.get(message.id);
        pending?.onEvent?.(message.event);
        break;
      }
      case 'ai-done': {
        const pending = this.pendingAi.get(message.id);
        if (!pending) return;
        this.pendingAi.delete(message.id);
        window.clearTimeout(pending.timer);
        pending.onDone?.({ sessionID: message.sessionID || '', code: message.code ?? 0 });
        this.refreshAiBusy();
        break;
      }
      case 'ai-error': {
        const pending = this.pendingAi.get(message.id);
        if (!pending) return;
        this.pendingAi.delete(message.id);
        window.clearTimeout(pending.timer);
        pending.onError?.(message.error || 'Falha no agente.');
        this.refreshAiBusy();
        break;
      }
      case 'hello':
      case 'status':
        break;
    }
  }

  askAi(prompt: string, sessionId: string | null, handlers: AiStreamHandlers): string | null {
    if (!this.connected) return null;
    const id = uid('ai');
    const timer = window.setTimeout(() => {
      const pending = this.pendingAi.get(id);
      if (!pending) return;
      this.pendingAi.delete(id);
      pending.onError?.('O agente excedeu o tempo limite (6 min).');
      this.send({ type: 'ai-cancel', id });
      this.refreshAiBusy();
    }, 6 * 60 * 1000);
    this.pendingAi.set(id, { ...handlers, timer });
    this.send({ type: 'ai', id, prompt, sessionId: sessionId || undefined });
    this.refreshAiBusy();
    return id;
  }

  cancelAi(id: string) {
    if (!this.pendingAi.has(id)) return;
    this.send({ type: 'ai-cancel', id });
  }

  stopAllAi() {
    for (const id of this.pendingAi.keys()) this.send({ type: 'ai-cancel', id });
  }

  private refreshAiBusy() {
    this.app.engine.aiBusy = this.pendingAi.size > 0;
    this.app.engine.emit();
  }

  private scheduleState() {
    if (!this.connected || this.stateScheduled) return;
    this.stateScheduled = true;
    window.setTimeout(() => {
      this.stateScheduled = false;
      this.sendState();
    }, 180);
  }

  sendState() {
    if (!this.connected) return;
    try {
      this.send({ type: 'state', state: this.getState() });
    } catch {
      /* state is best-effort */
    }
  }

  get wasConnected() {
    return this.everConnected;
  }

  dispose() {
    this.disposed = true;
    if (this.reconnectTimer) window.clearTimeout(this.reconnectTimer);
    if (this.stateTimer) window.clearInterval(this.stateTimer);
    for (const pending of this.pendingAi.values()) window.clearTimeout(pending.timer);
    this.pendingAi.clear();
    try {
      this.ws?.close();
    } catch {
      /* noop */
    }
  }
}

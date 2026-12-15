import type { Engine } from './engine';

/**
 * Connects the LoopForge tab to /ws/rig so RigForge audio can enter the
 * input chain. The bridge relays PCM frames here; this client hands them to
 * the engine's rig-link worklet. It also mirrors the peer status for the UI.
 */
export class RigLinkClient {
  enabled = true;
  receive = true;
  lastError: string | null = null;
  private engine: Engine;
  private ws: WebSocket | null = null;
  private retryTimer: number | null = null;
  private attempts = 0;
  private disposed = false;
  private ready: Promise<void> | null = null;

  constructor(engine: Engine) {
    this.engine = engine;
  }

  start() {
    this.enabled = true;
    this.connect();
  }

  stop() {
    this.enabled = false;
    this.closeSocket();
    this.engine.setRigStatus({ connected: false, peer: false, receiving: false });
  }

  setReceive(value: boolean) {
    this.receive = value;
    this.engine.setRigStatus({ receiving: value && this.engine.rigPeer });
  }

  private connect() {
    if (!this.enabled || this.disposed) return;
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) return;
    const protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
    let ws: WebSocket;
    try {
      ws = new WebSocket(`${protocol}//${location.host}/ws/rig`);
    } catch (error: any) {
      this.lastError = error?.message || String(error);
      this.scheduleRetry();
      return;
    }
    ws.binaryType = 'arraybuffer';
    this.ws = ws;
    ws.onopen = () => {
      this.attempts = 0;
      this.lastError = null;
      ws.send(
        JSON.stringify({
          type: 'register',
          role: 'app',
          name: 'LoopForge',
          version: '1.3.0',
          sampleRate: this.engine.ctx?.sampleRate ?? 48000,
        }),
      );
      this.engine.setRigStatus({ connected: true });
      this.ready = this.engine.ensureRigInput().catch((error) => {
        console.error('Rig link input failed', error);
        this.lastError = error?.message || String(error);
      });
    };
    ws.onmessage = (event) => {
      if (typeof event.data === 'string') {
        try {
          this.handle(JSON.parse(event.data));
        } catch {
          /* malformed bridge message */
        }
        return;
      }
      if (!this.receive || !(event.data instanceof ArrayBuffer)) return;
      const buffer = event.data;
      const frames = buffer.byteLength / 4;
      this.ready?.then(() => this.engine.pushRigAudio(buffer, frames, this.engine.ctx?.sampleRate ?? 48000));
    };
    ws.onclose = () => {
      if (this.ws === ws) this.ws = null;
      this.ready = null;
      this.engine.setRigStatus({ connected: false, peer: false, receiving: false });
      this.scheduleRetry();
    };
    ws.onerror = () => {
      /* onclose schedules the retry */
    };
  }

  private handle(message: any) {
    if (!message || typeof message.type !== 'string') return;
    if (message.type === 'rig-peer') {
      this.engine.setRigStatus({
        peer: Boolean(message.connected),
        receiving: this.receive && Boolean(message.connected),
      });
    } else if (message.type === 'rig-ready') {
      this.engine.setRigStatus({ connected: true });
    }
  }

  private scheduleRetry() {
    if (!this.enabled || this.disposed || this.retryTimer) return;
    const delay = Math.min(8000, 800 * Math.pow(1.6, this.attempts++));
    this.retryTimer = window.setTimeout(() => {
      this.retryTimer = null;
      this.connect();
    }, delay);
  }

  private closeSocket() {
    if (!this.ws) return;
    const ws = this.ws;
    this.ws = null;
    try {
      ws.close();
    } catch {
      /* noop */
    }
  }

  dispose() {
    this.disposed = true;
    if (this.retryTimer) window.clearTimeout(this.retryTimer);
    this.closeSocket();
  }
}

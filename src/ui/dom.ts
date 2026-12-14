export const $ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T =>
  root.querySelector(selector) as T;

export const $$ = <T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T[] =>
  Array.from(root.querySelectorAll(selector));

export function escapeHtml(text: string) {
  return text.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

export function escapeAttr(text: string) {
  return escapeHtml(text).replace(/`/g, '&#96;');
}

export function clamp(v: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, v));
}

export function attrs(el: Element, map: Record<string, string | number | boolean | null | undefined>) {
  for (const [key, value] of Object.entries(map)) {
    if (value == null || value === false) continue;
    if (key === 'class') el.className += ` ${value}`;
    else el.setAttribute(key, String(value));
  }
}

export function on<K extends keyof HTMLElementEventMap>(
  target: EventTarget | null,
  type: K,
  handler: (event: HTMLElementEventMap[K]) => void,
  options?: AddEventListenerOptions,
) {
  target?.addEventListener(type, handler as EventListener, options);
}

export function makeCanvas(width: number, height: number, className = ''): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.className = className;
  return canvas;
}

export function copyText(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text);
  const input = document.createElement('textarea');
  input.value = text;
  input.style.position = 'fixed';
  input.style.opacity = '0';
  document.body.appendChild(input);
  input.select();
  try {
    document.execCommand('copy');
  } finally {
    input.remove();
  }
  return Promise.resolve();
}

export function formatDb(value: number): string {
  if (value <= 0.0001) return '−∞';
  const db = 20 * Math.log10(value);
  return `${db > 0 ? '+' : ''}${db.toFixed(1)}`;
}

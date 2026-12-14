import { clamp } from './dom';

export interface KnobConfig {
  label: string;
  min: number;
  max: number;
  value: number;
  defaultValue?: number;
  step?: number;
  format?: (value: number) => string;
  onChange: (value: number) => void;
  size?: 'normal' | 'wide';
  accent?: string;
}

export interface KnobHandle {
  el: HTMLElement;
  set: (value: number) => void;
  get: () => number;
}

const ARC_LENGTH = 94.25;

export function knob(config: KnobConfig): KnobHandle {
  const wrap = document.createElement('div');
  wrap.className = `knob ${config.size === 'wide' ? 'wide' : ''}`;
  let value = clamp(config.value, config.min, config.max);
  const format = config.format || ((v: number) => (Math.abs(v) < 10 ? v.toFixed(1) : Math.round(v).toString()));

  wrap.innerHTML = `
    <div class="knob-dial" tabindex="0" role="slider" aria-label="${config.label}" aria-valuemin="${config.min}" aria-valuemax="${config.max}">
      <svg viewBox="0 0 48 48">
        <circle class="track" cx="24" cy="24" r="20" stroke-dasharray="${ARC_LENGTH} 125.66" transform="rotate(135 24 24)"/>
        <circle class="arc" cx="24" cy="24" r="20" stroke-dasharray="0 125.66" transform="rotate(135 24 24)"/>
        <circle class="inner" cx="24" cy="24" r="14.5"/>
      </svg>
      <div class="needle"></div>
    </div>
    <div class="knob-label">${config.label}</div>
    <div class="knob-value"></div>
  `;
  const dial = wrap.querySelector('.knob-dial') as HTMLElement;
  const arc = wrap.querySelector('.arc') as SVGCircleElement;
  const needle = wrap.querySelector('.needle') as HTMLElement;
  const valueEl = wrap.querySelector('.knob-value') as HTMLElement;
  if (config.accent) {
    arc.style.stroke = config.accent;
    arc.style.filter = `drop-shadow(0 0 4px ${config.accent}44)`;
  }

  const render = () => {
    const pct = (value - config.min) / (config.max - config.min || 1);
    arc.style.strokeDasharray = `${(ARC_LENGTH * pct).toFixed(2)} 125.66`;
    needle.style.transform = `translateY(-100%) rotate(${-135 + pct * 270}deg)`;
    valueEl.textContent = format(value);
    dial.setAttribute('aria-valuenow', String(value));
    dial.setAttribute('aria-valuetext', format(value));
  };

  const set = (v: number) => {
    value = clamp(v, config.min, config.max);
    if (config.step) value = Math.round(value / config.step) * config.step;
    render();
  };

  const emit = () => {
    config.onChange(value);
    wrap.dispatchEvent(new CustomEvent('knobchange', { detail: value }));
  };

  let dragStartY = 0;
  let dragStartValue = 0;
  let dragging = false;

  dial.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    dragging = true;
    dragStartY = e.clientY;
    dragStartValue = value;
    dial.setPointerCapture(e.pointerId);
    dial.focus();
    document.body.style.cursor = 'ns-resize';
  });
  dial.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const range = config.max - config.min;
    const sensitivity = e.shiftKey ? 0.2 : 1;
    const delta = ((dragStartY - e.clientY) / 150) * range * sensitivity;
    set(dragStartValue + delta);
    emit();
  });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    document.body.style.cursor = '';
  };
  dial.addEventListener('pointerup', endDrag);
  dial.addEventListener('pointercancel', endDrag);
  dial.addEventListener('dblclick', () => {
    set(config.defaultValue ?? config.value);
    emit();
  });
  dial.addEventListener('keydown', (e) => {
    const step = config.step || (config.max - config.min) / 100;
    if (e.key === 'ArrowUp' || e.key === 'ArrowRight') {
      e.preventDefault();
      set(value + step * (e.shiftKey ? 10 : 1));
      emit();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') {
      e.preventDefault();
      set(value - step * (e.shiftKey ? 10 : 1));
      emit();
    } else if (e.key === 'Home') {
      set(config.min);
      emit();
    } else if (e.key === 'End') {
      set(config.max);
      emit();
    }
  });
  dial.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      const step = config.step || (config.max - config.min) / 100;
      set(value + (e.deltaY < 0 ? step : -step) * (e.shiftKey ? 10 : 3));
      emit();
    },
    { passive: false },
  );

  render();
  return { el: wrap, set, get: () => value };
}

export function setKnob(handle: KnobHandle | undefined, value: number) {
  handle?.set(value);
}

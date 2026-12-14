import type { Peaks } from '../core/analysis';
import type { Deck } from '../core/deck';

function setup(canvas: HTMLCanvasElement) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.max(1, canvas.clientWidth);
  const h = Math.max(1, canvas.clientHeight);
  const bw = Math.floor(w * dpr);
  const bh = Math.floor(h * dpr);
  if (canvas.width !== bw || canvas.height !== bh) {
    canvas.width = bw;
    canvas.height = bh;
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}

export function drawTrackWave(canvas: HTMLCanvasElement, peaks: Peaks | null, phase: number, selected: boolean, recording = false) {
  const setupResult = setup(canvas);
  if (!setupResult) return;
  const { ctx, w, h } = setupResult;
  const center = h / 2;
  ctx.fillStyle = 'rgba(255,255,255,0.025)';
  ctx.fillRect(0, center, w, 1);

  if (!peaks) {
    // idle dotted baseline
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    for (let x = 0; x < w; x += 3) ctx.fillRect(x, center, 1, 1);
    return;
  }

  const buckets = peaks.max.length;
  const amp = h * 0.44;
  const accent = recording ? '255,80,96' : selected ? '216,255,74' : '162,186,128';
  const alpha = selected || recording ? 0.8 : 0.5;

  // subtle played-region background
  if (phase > 0) {
    ctx.fillStyle = 'rgba(255,255,255,0.022)';
    ctx.fillRect(0, 0, w * phase, h);
  }

  const step = w / buckets;
  const bar = Math.max(0.8, step * 0.72);
  for (let i = 0; i < buckets; i++) {
    const lo = peaks.min[i];
    const hi = peaks.max[i];
    if (hi === 0 && lo === 0) continue;
    const x = (i / buckets) * w;
    const top = center - hi * amp;
    const bottom = center - lo * amp;
    ctx.fillStyle = `rgba(${accent},${alpha})`;
    ctx.fillRect(x, top, bar, Math.max(0.7, bottom - top));
  }

  // played portion (brighter)
  if (phase > 0.001) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, w * phase, h);
    ctx.clip();
    for (let i = 0; i < buckets; i++) {
      const lo = peaks.min[i];
      const hi = peaks.max[i];
      if (hi === 0 && lo === 0) continue;
      const x = (i / buckets) * w;
      const top = center - hi * amp;
      const bottom = center - lo * amp;
      ctx.fillStyle = `rgba(${accent},0.95)`;
      ctx.fillRect(x, top, bar, Math.max(0.7, bottom - top));
    }
    ctx.restore();
  }

  if (phase > 0 || selected) {
    const px = phase * w;
    ctx.fillStyle = recording ? '#ff5060' : '#d8ff4a';
    ctx.shadowColor = recording ? 'rgba(255,80,96,.6)' : 'rgba(216,255,74,.55)';
    ctx.shadowBlur = 6;
    ctx.fillRect(Math.min(w - 1, px), 0, 1.2, h);
    ctx.shadowBlur = 0;
  }
}

export function drawDeckWave(canvas: HTMLCanvasElement, deck: Deck) {
  const setupResult = setup(canvas);
  if (!setupResult) return;
  const { ctx, w, h } = setupResult;
  const accent = deck.id === 'A' ? '#5ad7ff' : '#ffb35c';
  const accentRgb = deck.id === 'A' ? '90,215,255' : '255,179,92';
  const center = h * 0.52;

  // grid
  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  for (let x = 0; x < w; x += 40) ctx.fillRect(x, 0, 1, h);

  if (!deck.peaks || !deck.buffer) {
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.beginPath();
    ctx.moveTo(0, center);
    ctx.lineTo(w, center);
    ctx.stroke();
    return;
  }

  const peaks = deck.peaks;
  const levels = deck.levels;
  const buckets = peaks.max.length;
  const duration = deck.duration || 1;

  // beat / phrase grid
  if (deck.bpm > 0) {
    const pxPerBeat = (w * (60 / deck.bpm)) / duration;
    const interval = pxPerBeat < 3 ? 16 : pxPerBeat < 8 ? 4 : 1;
    for (let beat = 0; beat * pxPerBeat < w; beat += interval) {
      const x = beat * pxPerBeat;
      ctx.fillStyle = beat % 4 === 0 ? 'rgba(255,255,255,0.07)' : 'rgba(255,255,255,0.027)';
      ctx.fillRect(x, 0, 1, h);
    }
  }

  const progress = Math.min(1, deck.getPosition() / duration);

  // unplayed waveform dim
  for (let i = 0; i < buckets; i++) {
    const x = (i / buckets) * w;
    const hi = peaks.max[i];
    const lo = peaks.min[i];
    const top = center - hi * h * 0.4;
    const bottom = center - lo * h * 0.4;
    ctx.fillStyle = `rgba(${accentRgb},0.2)`;
    ctx.fillRect(x, top, Math.max(0.5, w / buckets - 0.4), Math.max(0.6, bottom - top));
  }

  // low / mid energy underlay
  if (levels) {
    for (let i = 0; i < buckets; i++) {
      const x = (i / buckets) * w;
      const low = Math.min(1, levels.low[i] * 1.8);
      const mid = Math.min(1, levels.mid[i] * 1.2);
      const high = Math.min(1, levels.high[i] * 1.6);
      if (low > 0.02) {
        ctx.fillStyle = `rgba(${accentRgb},${0.05 + low * 0.12})`;
        ctx.fillRect(x, center, Math.max(0.5, w / buckets - 0.4), low * h * 0.18);
      }
      if (mid > 0.02) {
        ctx.fillStyle = `rgba(255,255,255,${0.03 + mid * 0.09})`;
        ctx.fillRect(x, center - mid * h * 0.07, Math.max(0.5, w / buckets - 0.4), mid * h * 0.07);
      }
      if (high > 0.02) {
        ctx.fillStyle = `rgba(${accentRgb},${0.02 + high * 0.08})`;
        ctx.fillRect(x, center - h * 0.3, Math.max(0.5, w / buckets - 0.4), high * h * 0.1);
      }
    }
  }

  // played portion bright
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, progress * w, h);
  ctx.clip();
  const gradient = ctx.createLinearGradient(0, 0, 0, h);
  gradient.addColorStop(0, accent);
  gradient.addColorStop(0.5, deck.id === 'A' ? '#b8f2ff' : '#ffe0b8');
  gradient.addColorStop(1, accent);
  for (let i = 0; i < buckets; i++) {
    const x = (i / buckets) * w;
    const hi = peaks.max[i];
    const lo = peaks.min[i];
    const top = center - hi * h * 0.4;
    const bottom = center - lo * h * 0.4;
    ctx.fillStyle = gradient;
    ctx.globalAlpha = 0.7;
    ctx.fillRect(x, top, Math.max(0.5, w / buckets - 0.4), Math.max(0.6, bottom - top));
  }
  ctx.globalAlpha = 1;
  ctx.restore();

  // loop region
  if (deck.loopActive && deck.loopEnd > deck.loopStart) {
    const x1 = (deck.loopStart / duration) * w;
    const x2 = (deck.loopEnd / duration) * w;
    ctx.fillStyle = 'rgba(255,179,92,0.1)';
    ctx.fillRect(x1, 0, x2 - x1, h);
    ctx.strokeStyle = 'rgba(255,179,92,0.55)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x1 + 0.5, 1, Math.max(1, x2 - x1 - 1), h - 2);
  }

  // hotcues
  deck.hotcues.forEach((cue, i) => {
    if (cue == null) return;
    const x = (cue / duration) * w;
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 5, 0);
    ctx.lineTo(x, 6);
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.font = '7px "IBM Plex Mono", monospace';
    ctx.fillStyle = 'rgba(0,0,0,0.8)';
    ctx.fillText(String(i + 1), x + 1, 5);
  });

  // playhead
  const px = progress * w;
  ctx.fillStyle = accent;
  ctx.shadowColor = accent;
  ctx.shadowBlur = 8;
  ctx.fillRect(px - 0.5, 0, 1.5, h);
  ctx.shadowBlur = 0;
}

export function drawSpectrum(canvas: HTMLCanvasElement, analyser: AnalyserNode | null, accent = '#d8ff4a') {
  const setupResult = setup(canvas);
  if (!setupResult) return;
  const { ctx, w, h } = setupResult;
  if (!analyser) return;
  const data = new Uint8Array(analyser.frequencyBinCount);
  analyser.getByteFrequencyData(data);
  const bars = 48;
  const step = Math.floor(data.length / bars / 2);
  const barW = w / bars;
  for (let i = 0; i < bars; i++) {
    let sum = 0;
    for (let j = 0; j < step; j++) sum += data[i * step + j] || 0;
    const v = sum / step / 255;
    const bh = Math.max(1, v * h * 0.94);
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.25 + v * 0.65;
    ctx.fillRect(i * barW + 1, h - bh, Math.max(1, barW - 2), bh);
  }
  ctx.globalAlpha = 1;
}

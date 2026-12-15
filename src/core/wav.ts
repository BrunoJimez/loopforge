/** WAV encoding + offline loop mixdown. */

function writeString(view: DataView, offset: number, text: string) {
  for (let i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
}

export function encodeWav(channels: Float32Array[], sampleRate: number, bitDepth: 16 | 24 = 24): Blob {
  const channelCount = Math.max(1, channels.length);
  const frames = channels[0]?.length ?? 0;
  const bytesPerSample = bitDepth / 8;
  const blockAlign = channelCount * bytesPerSample;
  const dataSize = frames * blockAlign;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);
  writeString(view, 0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeString(view, 8, 'WAVE');
  writeString(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channelCount, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitDepth, true);
  writeString(view, 36, 'data');
  view.setUint32(40, dataSize, true);

  let offset = 44;
  const scale = bitDepth === 16 ? 32767 : 8388607;
  for (let i = 0; i < frames; i++) {
    for (let c = 0; c < channelCount; c++) {
      const sample = Math.max(-1, Math.min(1, channels[c]?.[i] ?? 0));
      const v = Math.round(sample * scale);
      if (bitDepth === 16) {
        view.setInt16(offset, v, true);
        offset += 2;
      } else {
        view.setUint8(offset, v & 0xff);
        view.setUint8(offset + 1, (v >> 8) & 0xff);
        view.setUint8(offset + 2, (v >> 16) & 0xff);
        offset += 3;
      }
    }
  }
  return new Blob([buffer], { type: 'audio/wav' });
}

export function audioBufferToWav(buffer: AudioBuffer, bitDepth: 16 | 24 = 24) {
  const channels: Float32Array[] = [];
  for (let c = 0; c < buffer.numberOfChannels; c++) channels.push(buffer.getChannelData(c));
  return encodeWav(channels, buffer.sampleRate, bitDepth);
}

export interface MixTrackInput {
  layers: { buffer: AudioBuffer; bpm: number }[];
  volume: number;
  pan: number;
  mute: boolean;
  solo: boolean;
}

export interface MixResult {
  channels: Float32Array[];
  sampleRate: number;
  frames: number;
}

/** Optional loop-length recording mixed on top of the dry tracks (e.g. vocal take). */
export interface MixOverlay {
  buffer: AudioBuffer;
  gain?: number;
}

/**
 * Sums loop layers into a stereo loop at the current tempo. This is the dry
 * stem render (EQ/FX are not baked in); it is intended for quick sharing and
 * for moving loops into a DAW. An overlay (vocal take) can be added so the
 * exported mix includes the live voice.
 */
export function mixTracks(
  tracks: MixTrackInput[],
  bpm: number,
  loopBars: number,
  beatsPerBar: number,
  sampleRate: number,
  overlay?: MixOverlay | null,
): MixResult {
  const loopSeconds = (loopBars * beatsPerBar * 60) / bpm;
  const frames = Math.max(1, Math.round(loopSeconds * sampleRate));
  const left = new Float32Array(frames);
  const right = new Float32Array(frames);
  const anySolo = tracks.some((t) => t.solo);

  for (const track of tracks) {
    if (track.mute || (anySolo && !track.solo)) continue;
    const vol = Math.pow(track.volume, 1.5);
    const theta = ((track.pan + 1) * Math.PI) / 4;
    const gl = Math.cos(theta) * vol;
    const gr = Math.sin(theta) * vol;
    for (const layer of track.layers) {
      const data = layer.buffer.getChannelData(0);
      const data2 = layer.buffer.numberOfChannels > 1 ? layer.buffer.getChannelData(1) : null;
      const n = data.length;
      const rate = bpm / Math.max(1, layer.bpm);
      for (let i = 0; i < frames; i++) {
        const srcPos = (i * rate) % n;
        const i0 = Math.floor(srcPos);
        const i1 = (i0 + 1) % n;
        const frac = srcPos - i0;
        const s0 = data[i0];
        const s1 = data[i1];
        const v = (s0 + (s1 - s0) * frac) * 0.5 + (data2 ? (data2[i0] + (data2[i1] - data2[i0]) * frac) * 0.5 : s0);
        left[i] += v * gl;
        right[i] += v * gr;
      }
    }
  }
  if (overlay?.buffer && overlay.buffer.length > 0) {
    const source = overlay.buffer;
    const n = source.length;
    const dataL = source.getChannelData(0);
    const dataR = source.numberOfChannels > 1 ? source.getChannelData(1) : dataL;
    const step = source.sampleRate / sampleRate;
    const gain = overlay.gain ?? 1;
    for (let i = 0; i < frames; i++) {
      const pos = (i * step) % n;
      const i0 = Math.floor(pos);
      const i1 = (i0 + 1) % n;
      const frac = pos - i0;
      const l = dataL[i0] + (dataL[i1] - dataL[i0]) * frac;
      const r = dataR[i0] + (dataR[i1] - dataR[i0]) * frac;
      left[i] += l * gain;
      right[i] += r * gain;
    }
  }
  // Gentle soft clip to keep exports in range.
  for (let i = 0; i < frames; i++) {
    left[i] = Math.tanh(left[i] * 1.05) * 0.96;
    right[i] = Math.tanh(right[i] * 1.05) * 0.96;
  }
  return { channels: [left, right], sampleRate, frames };
}

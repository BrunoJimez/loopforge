/**
 * Offline mastering through the local Pedalboard (Spotify) sidecar.
 *
 * The browser sends a rendered WAV to the LoopForge bridge, the bridge runs
 * the Python worker and returns the processed file. Everything stays on
 * localhost; no audio leaves the machine.
 */

import { todayStamp } from '../util';

export type PedalboardPreset = 'master' | 'club' | 'vocal' | 'lofi' | 'tape';

export const PEDALBOARD_PRESETS: { id: PedalboardPreset; label: string; description: string }[] = [
  { id: 'master', label: 'Master', description: 'Cadeia de mastering do estúdio: brilho, cola e limiter.' },
  { id: 'club', label: 'Club', description: 'Grave firme, médios à frente e teto controlado para PA.' },
  { id: 'vocal', label: 'Vocal', description: 'Presença, compressão e espaço curto para a voz.' },
  { id: 'lofi', label: 'Lo-fi', description: 'Bitcrush, filtro e saturação de fita.' },
  { id: 'tape', label: 'Tape', description: 'Saturação suave, chorus e brilho analógico.' },
];

function bridgeBase() {
  return location.protocol.startsWith('http') ? '' : 'http://127.0.0.1:4700';
}

export async function processWithPedalboard(
  input: Blob,
  preset: PedalboardPreset,
  sourceName = 'loopforge_mix.wav',
): Promise<{ blob: Blob; filename: string; preset: PedalboardPreset }> {
  const query = new URLSearchParams({ preset, name: sourceName });
  let response: Response;
  try {
    response = await fetch(`${bridgeBase()}/api/pedalboard?${query.toString()}`, {
      method: 'POST',
      headers: { 'Content-Type': 'audio/wav' },
      body: input,
    });
  } catch {
    throw new Error('A ponte local não respondeu. Rode o LoopForge com a ponte (npm run dev ou npm start).');
  }
  if (!response.ok) {
    let detail = `Pedalboard falhou (${response.status}).`;
    try {
      const data = JSON.parse(await response.text());
      if (data?.error) detail = data.error;
    } catch {
      /* keep the status message */
    }
    throw new Error(detail);
  }
  const blob = await response.blob();
  const headerName = response.headers.get('X-LoopForge-File');
  const filename = headerName ? decodeURIComponent(headerName) : `loopforge_${preset}_${todayStamp()}.wav`;
  return { blob, filename, preset };
}

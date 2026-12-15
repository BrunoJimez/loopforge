#!/usr/bin/env node
/**
 * LoopForge local bridge.
 *
 *   WebSocket  ws://127.0.0.1:4700/ws   app <-> bridge
 *   WebSocket  ws://127.0.0.1:4700/ws/rig   RigForge <-> bridge (PCM + commands)
 *   REST       http://127.0.0.1:4700/api/{health,state,command,ai,pedalboard}
 *   MCP        http://127.0.0.1:4700/mcp (Streamable HTTP, stateless)
 *   Static     dist/ when built
 *
 * Runs entirely on localhost. No auth: do not expose the port.
 */

import http from 'node:http';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { WebSocketServer, WebSocket } from 'ws';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { z } from 'zod';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
// The desktop build runs the agent in the user's app-data folder, where the
// opencode config and AGENTS.md are copied on first launch.
const AGENT_CWD = process.env.LOOPFORGE_CWD || ROOT;
const PORT = Number(process.env.PORT || 4700);
const HOST = process.env.HOST || '127.0.0.1';
const VERSION = '1.3.0';
const OPENCODE_BIN = process.env.OPENCODE_BIN || 'opencode';
const POWERSHELL_BIN = process.env.POWERSHELL_BIN || 'powershell.exe';
const PYTHON_BIN = process.env.PYTHON_BIN || 'python';
const AI_TIMEOUT_MS = Number(process.env.AI_TIMEOUT_MS || 8 * 60 * 1000);
const COMMAND_TIMEOUT_MS = 20_000;
const STARTED_AT = Date.now();

// ------------------------------------------------------------------ state

let appSocket = null;
const appSockets = new Set();
let lastState = null;
let lastStateAt = 0;
const pendingCommands = new Map();
const aiRuns = new Map();

function log(...args) {
  console.log(`[${new Date().toISOString().slice(11, 19)}]`, ...args);
}

function pickPrimary() {
  if (appSocket && appSocket.readyState === WebSocket.OPEN) return appSocket;
  for (const socket of appSockets) {
    if (socket.readyState === WebSocket.OPEN) {
      appSocket = socket;
      return socket;
    }
  }
  return null;
}

function sendToSocket(socket, message) {
  if (!socket || socket.readyState !== WebSocket.OPEN) return false;
  try {
    socket.send(JSON.stringify(message));
    return true;
  } catch {
    return false;
  }
}

function sendToApp(message) {
  return sendToSocket(pickPrimary(), message);
}

function appConnected() {
  return !!pickPrimary();
}

function statePayload() {
  return {
    appConnected: appConnected(),
    stateAgeMs: lastStateAt ? Date.now() - lastStateAt : null,
    state: lastState,
  };
}

function relayCommand(name, payload, timeoutMs = COMMAND_TIMEOUT_MS) {
  return new Promise((resolve, reject) => {
    if (!appConnected()) {
      reject(new Error('O app LoopForge não está conectado. Abra http://127.0.0.1:4700 (ou http://127.0.0.1:5173 em dev) e mantenha a aba aberta.'));
      return;
    }
    const id = randomUUID();
    const socket = pickPrimary();
    const timer = setTimeout(() => {
      pendingCommands.delete(id);
      reject(new Error(`O app não respondeu ao comando "${name}" em ${Math.round(timeoutMs / 1000)}s.`));
    }, timeoutMs);
    pendingCommands.set(id, { resolve, reject, timer, name, socket });
    const sent = sendToSocket(socket, { type: 'command', id, name, payload });
    if (!sent) {
      clearTimeout(timer);
      pendingCommands.delete(id);
      reject(new Error('Falha ao enviar o comando pela ponte local.'));
    }
  });
}

// ------------------------------------------------------------------- AI

function cleanupPromptFile(file) {
  fsp.rm(file, { force: true }).catch(() => {});
}

/**
 * Runs `opencode run --format json --auto` and streams parsed JSON events.
 * On Windows the prompt is passed through a temp file + PowerShell so long,
 * multiline, quoted prompts survive cmd.exe quoting.
 */
function startOpencodeRun({ id, prompt, sessionId, onEvent, onDone, onError }) {
  const runId = id || randomUUID();
  const safeSession = typeof sessionId === 'string' && /^ses_[A-Za-z0-9]+$/.test(sessionId) ? sessionId : '';
  const promptFile = path.join(os.tmpdir(), `loopforge_prompt_${runId.replace(/[^a-zA-Z0-9_-]/g, '_')}.txt`);
  fs.writeFileSync(promptFile, prompt, 'utf8');

  const env = {
    ...process.env,
    LOOPFORGE_PROMPT_FILE: promptFile,
    LOOPFORGE_OPENCODE: OPENCODE_BIN,
    LOOPFORGE_SESSION: safeSession,
    NO_COLOR: '1',
  };

  let child;
  if (process.platform === 'win32') {
    const sessionArg = safeSession ? '--session $env:LOOPFORGE_SESSION' : '';
    const script = [
      "$ErrorActionPreference = 'Stop'",
      '[Console]::OutputEncoding = [System.Text.Encoding]::UTF8',
      '$OutputEncoding = [System.Text.Encoding]::UTF8',
      '$prompt = Get-Content -Raw -Encoding UTF8 -LiteralPath $env:LOOPFORGE_PROMPT_FILE',
      `& $env:LOOPFORGE_OPENCODE run --format json --auto ${sessionArg} -- $prompt`,
      'if ($null -ne $LASTEXITCODE) { exit $LASTEXITCODE } else { exit 1 }',
    ].join('\n');
    child = spawn(POWERSHELL_BIN, ['-NoLogo', '-NoProfile', '-NonInteractive', '-Command', script], {
      cwd: AGENT_CWD,
      env,
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  } else {
    const args = ['run', '--format', 'json', '--auto'];
    if (safeSession) args.push('--session', safeSession);
    args.push('--', prompt);
    child = spawn(OPENCODE_BIN, args, {
      cwd: AGENT_CWD,
      env,
      windowsHide: true,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
  }

  const run = {
    id: runId,
    child,
    cancelled: false,
    sessionID: safeSession,
    stderr: '',
    stdoutTail: '',
    timer: null,
    closed: false,
  };
  aiRuns.set(runId, run);

  const finish = (kind, payload) => {
    if (run.closed) return;
    run.closed = true;
    if (run.timer) clearTimeout(run.timer);
    aiRuns.delete(runId);
    cleanupPromptFile(promptFile);
    if (kind === 'done') onDone?.({ sessionID: run.sessionID, code: 0 });
    else onError?.(payload || 'Falha no agente.');
  };

  run.timer = setTimeout(() => {
    run.cancelled = true;
    try {
      child.kill('SIGKILL');
    } catch {
      /* noop */
    }
    finish('error', `O agente excedeu ${Math.round(AI_TIMEOUT_MS / 60000)} minutos e foi encerrado.`);
  }, AI_TIMEOUT_MS);

  let buffer = '';
  const handleLine = (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let event;
    try {
      event = JSON.parse(trimmed);
    } catch {
      onEvent?.({ type: 'log', message: trimmed });
      return;
    }
    if (event.sessionID && !run.sessionID) run.sessionID = event.sessionID;
    if (event.type === 'error' && event.error) {
      run.stderr += `${event.error?.data?.message || event.error?.message || ''}\n`;
    }
    onEvent?.(event);
  };

  child.stdout.setEncoding('utf8');
  child.stdout.on('data', (chunk) => {
    buffer += chunk;
    run.stdoutTail = (run.stdoutTail + chunk).slice(-4000);
    let index;
    while ((index = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, index);
      buffer = buffer.slice(index + 1);
      handleLine(line);
    }
  });
  child.stderr.setEncoding('utf8');
  child.stderr.on('data', (chunk) => {
    run.stderr = (run.stderr + chunk).slice(-4000);
  });
  child.on('error', (error) => {
    const message =
      error.code === 'ENOENT'
        ? `Não foi possível executar "${OPENCODE_BIN}". Instale o opencode ou defina OPENCODE_BIN.`
        : `Falha ao iniciar o opencode: ${error.message}`;
    finish('error', message);
  });
  child.on('close', (code) => {
    if (buffer.trim()) handleLine(buffer);
    if (run.cancelled) {
      finish('error', 'Resposta cancelada.');
      return;
    }
    if (code !== 0) {
      const detail = (run.stderr || run.stdoutTail || '').trim().split('\n').slice(-4).join(' ');
      finish('error', detail || `opencode terminou com código ${code}.`);
      return;
    }
    finish('done');
  });

  return { runId, cancel: () => {
    run.cancelled = true;
    try {
      child.kill('SIGKILL');
    } catch {
      /* noop */
    }
  } };
}

function cancelAi(id) {
  const run = aiRuns.get(id);
  if (!run) return false;
  run.cancelled = true;
  try {
    run.child.kill('SIGKILL');
  } catch {
    /* noop */
  }
  return true;
}

function cancelAllAi(reason = 'A aba do app foi fechada; execução cancelada.') {
  for (const [id, run] of aiRuns) {
    run.cancelled = true;
    try {
      run.child.kill('SIGKILL');
    } catch {
      /* noop */
    }
    sendToApp({ type: 'ai-error', id, error: reason });
  }
  aiRuns.clear();
}

// ------------------------------------------------------------------- MCP

const MCP_INSTRUCTIONS = `LoopForge is a live loopstation, DJ workstation and Strudel algorithm studio running in the user's browser at http://127.0.0.1:4700. Use these tools to inspect and control it. The app must be open. Prefer get_state before acting; after actions, verify with get_state. All user-facing text should be Brazilian Portuguese. Commands affect live audio: never clear tracks or stop playback unless the user asks.`;

function textResult(value) {
  const text = typeof value === 'string' ? value : JSON.stringify(value, null, 2);
  return { content: [{ type: 'text', text }] };
}

function errorResult(error) {
  return { isError: true, content: [{ type: 'text', text: error?.message || String(error) }] };
}

async function run(name, payload) {
  try {
    return textResult(await relayCommand(name, payload));
  } catch (error) {
    return errorResult(error);
  }
}

function createMcpServer() {
  const server = new McpServer({ name: 'loopforge', version: VERSION }, { instructions: MCP_INSTRUCTIONS });

  server.registerTool(
    'get_state',
    {
      title: 'Get LoopForge state',
      description:
        'Returns the current LoopForge snapshot: transport, BPM, tracks, selected track, master FX, input/instrument prediction, decks, Strudel status and bridge info. Also reports whether the browser app is connected.',
      annotations: { readOnlyHint: true },
    },
    async () => {
      if (!lastState) return errorResult(new Error('Ainda não há estado. Abra o app LoopForge no navegador.'));
      return textResult(statePayload());
    },
  );

  server.registerTool(
    'command',
    {
      title: 'Run any LoopForge command',
      description:
        'Low-level command runner. Names include transport.play, transport.stop, transport.setBpm, transport.setLoopBars, track.record, track.set, track.undo, track.clear, track.reverse, track.applyProfile, master.set, master.crossfader, deck.load, deck.control, strudel.eval, strudel.stop, strudel.generate, strudel.generateAndPlay, session.snapshot, session.exportMix, session.exportStems, session.capture, session.exportProject, session.clear, session.setName, view.set, app.toast. Pass {name, payload}.',
      inputSchema: {
        name: z.string().describe('Command name, e.g. transport.setBpm'),
        payload: z.any().optional().describe('Command payload object'),
      },
    },
    async ({ name, payload }) => run(name, payload ?? {}),
  );

  server.registerTool(
    'play',
    { title: 'Play transport', description: 'Starts the loopstation transport.' },
    async () => run('transport.play', {}),
  );

  server.registerTool(
    'stop',
    { title: 'Stop transport', description: 'Stops playback and recording. Loops stay in memory.' },
    async () => run('transport.stop', {}),
  );

  server.registerTool(
    'set_bpm',
    {
      title: 'Set tempo',
      description: 'Sets the project BPM (40–300). Recording must be stopped.',
      inputSchema: { bpm: z.number().min(40).max(300).describe('Beats per minute') },
    },
    async ({ bpm }) => run('transport.setBpm', { bpm }),
  );

  server.registerTool(
    'set_loop_bars',
    {
      title: 'Set loop length',
      description: 'Sets the global loop length in bars (1, 2, 4, 8, 16 or 32). All tracks must be empty.',
      inputSchema: { bars: z.number().int().min(1).max(32) },
    },
    async ({ bars }) => run('transport.setLoopBars', { bars }),
  );

  server.registerTool(
    'record',
    {
      title: 'Record a loop track',
      description:
        'Arms recording on a track (0–7). If the transport is stopped, starts it with count-in. Recording is quantized and lasts a full loop. Use action "cancel" to discard an armed recording.',
      inputSchema: {
        track: z.number().int().min(0).max(7).optional().describe('Track index 0–7; defaults to selected track'),
        action: z.enum(['start', 'cancel']).optional(),
      },
    },
    async ({ track, action }) => run('track.record', { index: track, action: action || 'start' }),
  );

  server.registerTool(
    'set_track',
    {
      title: 'Set track parameter',
      description:
        'Adjusts one track. Params: volume (0–1.2), pan (-1..1), low/mid/high (-18..18 dB), sendReverb/sendDelay (0..1), mute, solo, name.',
      inputSchema: {
        track: z.number().int().min(0).max(7),
        param: z.enum(['volume', 'pan', 'low', 'mid', 'high', 'sendReverb', 'sendDelay', 'mute', 'solo', 'name']),
        value: z.any(),
      },
    },
    async ({ track, param, value }) => run('track.set', { index: track, param, value }),
  );

  server.registerTool(
    'clear_track',
    {
      title: 'Clear a track',
      description: 'Removes all layers from a track. Destructive: only when the user asks.',
      inputSchema: { track: z.number().int().min(0).max(7) },
      annotations: { destructiveHint: true },
    },
    async ({ track }) => run('track.clear', { index: track }),
  );

  server.registerTool(
    'master_fx',
    {
      title: 'Set master effect',
      description: 'Sets a master parameter: filter, drive, reverb, delay or volume (0..1).',
      inputSchema: {
        param: z.enum(['filter', 'drive', 'reverb', 'delay', 'volume']),
        value: z.number().min(0).max(1),
      },
    },
    async ({ param, value }) => run('master.set', { param, value }),
  );

  server.registerTool(
    'deck_control',
    {
      title: 'Control a DJ deck',
      description:
        'Controls deck A or B. Actions: play, pause, toggle, cue, sync, pitch, gain, eqLow, eqMid, eqHigh, filter, sendReverb, sendDelay, hotcue, clearCue, loop, seek.',
      inputSchema: {
        deck: z.enum(['A', 'B']),
        action: z.string(),
        value: z.any().optional(),
      },
    },
    async ({ deck, action, value }) => run('deck.control', { deck, action, value }),
  );

  server.registerTool(
    'load_deck',
    {
      title: 'Load audio into a deck',
      description: 'Loads an audio URL (WAV/MP3/OGG/FLAC) into deck A or B. The browser analyzes BPM and key.',
      inputSchema: {
        deck: z.enum(['A', 'B']),
        url: z.string().url(),
        name: z.string().optional(),
      },
    },
    async ({ deck, url, name }) => run('deck.load', { deck, url, name }),
  );

  server.registerTool(
    'strudel_eval',
    {
      title: 'Evaluate Strudel code',
      description: 'Evaluates a Strudel pattern in the browser. One cycle usually equals one bar when using setcpm(BPM/4).',
      inputSchema: { code: z.string().min(1) },
    },
    async ({ code }) => run('strudel.eval', { code }),
  );

  server.registerTool(
    'strudel_stop',
    { title: 'Stop Strudel', description: 'Stops the current Strudel pattern (hush).' },
    async () => run('strudel.stop', {}),
  );

  server.registerTool(
    'generate_pattern',
    {
      title: 'Generate a Strudel pattern',
      description:
        'Generates an editable Strudel pattern from a style and musical key. Optionally evaluates it immediately. Styles: techno, house, lofi, dnb, breaks, trap, afro, ambient, rock, reggaeton, hiphop, rap, pop, dance, reggae. Keys: C, C#, D, D#, E, F, F#, G, G#, A, A#, B.',
      inputSchema: {
        style: z.enum([
          'techno',
          'house',
          'lofi',
          'dnb',
          'breaks',
          'trap',
          'afro',
          'ambient',
          'rock',
          'reggaeton',
          'hiphop',
          'rap',
          'pop',
          'dance',
          'reggae',
        ]),
        key: z.string().optional(),
        bpm: z.number().min(40).max(300).optional(),
        density: z.number().int().min(1).max(3).optional(),
        seed: z.number().optional(),
        evaluate: z.boolean().optional(),
      },
    },
    async (args) => {
      try {
        const generated = await relayCommand('strudel.generate', args);
        if (args.evaluate) {
          await relayCommand('strudel.eval', { code: generated.code });
          return textResult({ ...generated, playing: true });
        }
        return textResult({ ...generated, playing: false });
      } catch (error) {
        return errorResult(error);
      }
    },
  );

  server.registerTool(
    'set_view',
    {
      title: 'Switch app view',
      description: 'Opens one of the app views: perform, dj, algo, agent.',
      inputSchema: { view: z.enum(['perform', 'dj', 'algo', 'agent']) },
    },
    async ({ view }) => run('view.set', { view }),
  );

  server.registerTool(
    'export_mix',
    {
      title: 'Export loop mix',
      description: 'Renders all tracks to a 24-bit WAV and downloads it in the browser. Requires at least one recorded track.',
      annotations: { readOnlyHint: false },
    },
    async () => run('session.exportMix', {}),
  );

  server.registerTool(
    'export_stems',
    {
      title: 'Export track stems',
      description: 'Exports each non-empty track as a separate 24-bit WAV download.',
    },
    async () => run('session.exportStems', {}),
  );

  server.registerTool(
    'capture_performance',
    {
      title: 'Capture master performance',
      description: 'Starts or stops REC OUT (master performance capture). Stopping triggers a WAV download in the browser.',
      inputSchema: { action: z.enum(['start', 'stop']) },
    },
    async ({ action }) => run('session.capture', { action }),
  );

  server.registerTool(
    'set_metronome',
    {
      title: 'Toggle metronome',
      description: 'Turns the metronome click on or off.',
      inputSchema: { on: z.boolean() },
    },
    async ({ on }) => run('transport.setMetronome', { on }),
  );

  server.registerTool(
    'vocal_control',
    {
      title: 'Control the vocal channel',
      description:
        'Controls the dedicated vocal microphone channel: activate the input, shape autotune/EQ/FX, record a loop-aligned vocal take or read the vocal snapshot. Actions: activate { deviceId? }, set { param, value }, take (runs in the background), cancel_take, clear_take, snapshot. Params for set: gain, mute, monitor, amount (autotune 0..1), speed (ms 4..160), root (0..11), scale (chromatic|major|minor|dorian|phrygian|pentatonic), tone, drive, space, echo.',
      inputSchema: {
        action: z.enum(['activate', 'set', 'take', 'cancel_take', 'clear_take', 'snapshot']),
        deviceId: z.string().optional(),
        param: z.string().optional(),
        value: z.union([z.number(), z.string(), z.boolean()]).optional(),
      },
    },
    async ({ action, deviceId, param, value }) => {
      if (action === 'activate') return run('vocal.activate', { deviceId });
      if (action === 'set') {
        if (!param) return errorResult(new Error('Informe param para vocal set (ex.: amount, scale, monitor).'));
        return run('vocal.set', { param, value });
      }
      if (action === 'snapshot') return run('vocal.snapshot', {});
      if (action === 'take') return run('vocal.take', {});
      if (action === 'cancel_take') return run('vocal.cancelTake', {});
      return run('vocal.clearTake', {});
    },
  );

  server.registerTool(
    'master_with_pedalboard',
    {
      title: 'Master with Pedalboard',
      description:
        'Renders the current mix (tracks plus vocal take) and processes it with the local Pedalboard (Spotify) Python chain, then downloads the result. Presets: master, club, vocal, lofi, tape. Requires Python 3 with the pedalboard package (python -m pip install pedalboard).',
      inputSchema: { preset: z.enum(['master', 'club', 'vocal', 'lofi', 'tape']).optional() },
      annotations: { readOnlyHint: false },
    },
    async ({ preset }) => run('session.pedalboard', { preset: preset || 'master' }),
  );

  server.registerTool(
    'write_lyrics',
    {
      title: 'Write lyrics / teleprompter',
      description:
        'Generates a seeded lyric sketch in the composition notebook and mirrors it on the global teleprompter strip. Genres: rap, trap, drill, boombap, hiphop, mpb, sertanejo, funk, pop, rock, dance, reggaeton, reggae. Languages: pt, en, es. Actions: generate (default), show (also opens the ticker), hide.',
      inputSchema: {
        action: z.enum(['generate', 'show', 'hide']).optional(),
        genre: z
          .enum(['rap', 'trap', 'drill', 'boombap', 'hiphop', 'mpb', 'sertanejo', 'funk', 'pop', 'rock', 'dance', 'reggaeton', 'reggae'])
          .optional(),
        language: z.enum(['pt', 'en', 'es']).optional(),
        theme: z.string().optional(),
        seed: z.number().int().min(0).max(4294967295).optional(),
      },
    },
    async ({ action = 'generate', genre, language, theme, seed }) => {
      if (action === 'hide') return run('teleprompter.hide', {});
      return run(action === 'show' ? 'lyrics.show' : 'lyrics.generate', { genre, language, theme, seed });
    },
  );

  server.registerResource(
    'state',
    'loopforge://state',
    { title: 'LoopForge live state', description: 'Latest state snapshot received from the browser.', mimeType: 'application/json' },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: 'application/json',
          text: JSON.stringify(statePayload(), null, 2),
        },
      ],
    }),
  );

  server.registerPrompt(
    'session_report',
    {
      title: 'Analyze the live session',
      description: 'Asks the agent to inspect and critique the current LoopForge session.',
    },
    async () => ({
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: 'Use loopforge_get_state para ler a sessão atual. Depois faça uma análise curta em português do Brasil: o que está tocando, equilíbrio de faixas, instrumentos, oportunidade de arranjo e próximos 3 passos concretos. Não altere nada sem eu pedir.',
          },
        },
      ],
    }),
  );

  return server;
}

async function handleMcp(req, res) {
  if (req.method !== 'POST') {
    res.writeHead(405, { 'Content-Type': 'application/json', Allow: 'POST' });
    res.end(JSON.stringify({ jsonrpc: '2.0', error: { code: -32000, message: 'Method not allowed. Use POST.' }, id: null }));
    return;
  }
  let body;
  try {
    body = await readJson(req, 4 * 1024 * 1024);
  } catch (error) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ jsonrpc: '2.0', error: { code: -32700, message: error.message }, id: null }));
    return;
  }

  const server = createMcpServer();
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  res.on('close', () => {
    transport.close().catch(() => {});
    server.close().catch(() => {});
  });
  try {
    await server.connect(transport);
    await transport.handleRequest(req, res, body);
  } catch (error) {
    log('MCP error:', error?.message || error);
    if (!res.headersSent) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ jsonrpc: '2.0', error: { code: -32603, message: error?.message || 'Internal error' }, id: null }));
    } else {
      res.end();
    }
  }
}

// ------------------------------------------------------------------- HTTP

function readJson(req, limit = 2 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(new Error('Corpo da requisição muito grande.'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!chunks.length) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')));
      } catch (error) {
        reject(new Error(`JSON inválido: ${error.message}`));
      }
    });
    req.on('error', reject);
  });
}

function readRawBody(req, limit = 96 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > limit) {
        reject(new Error('Áudio maior que o limite de 96 MB.'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

// ------------------------------------------------------------------ pedalboard

const PEDALBOARD_PRESETS = new Set(['master', 'club', 'vocal', 'lofi', 'tape']);
const PEDALBOARD_TIMEOUT_MS = Number(process.env.PEDALBOARD_TIMEOUT_MS || 90_000);

// The worker is copied out of the app bundle so python can always read it,
// including when the bridge ships inside an asar archive.
function pedalboardWorkerPath() {
  const source = path.join(__dirname, 'pedalboard-worker.py');
  const target = path.join(os.tmpdir(), 'loopforge-pedalboard-worker.py');
  try {
    const code = fs.readFileSync(source);
    if (!fs.existsSync(target) || !fs.readFileSync(target).equals(code)) fs.writeFileSync(target, code);
    return target;
  } catch {
    return source;
  }
}

function runPedalboard(wav, preset) {
  return new Promise((resolve, reject) => {
    let child;
    try {
      child = spawn(PYTHON_BIN, [pedalboardWorkerPath(), preset], {
        stdio: ['pipe', 'pipe', 'pipe'],
        windowsHide: true,
      });
    } catch (error) {
      reject(new Error(`Python indisponível: ${error.message}`));
      return;
    }
    const out = [];
    const err = [];
    let settled = false;
    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      try {
        child.kill();
      } catch {
        /* noop */
      }
      reject(new Error('O Pedalboard demorou demais para processar o áudio.'));
    }, PEDALBOARD_TIMEOUT_MS);
    const finish = (fn) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      fn();
    };
    child.stdout.on('data', (chunk) => out.push(chunk));
    child.stderr.on('data', (chunk) => err.push(chunk));
    child.on('error', (error) => {
      finish(() =>
        reject(
          new Error(
            error.code === 'ENOENT'
              ? `Python não encontrado (${PYTHON_BIN}). Instale o Python 3 e o pacote pedalboard, ou defina PYTHON_BIN.`
              : `Falha ao rodar o Pedalboard: ${error.message}`,
          ),
        ),
      );
    });
    child.on('close', (code) => {
      finish(() => {
        if (code !== 0) {
          const detail = Buffer.concat(err).toString('utf8').trim();
          reject(
            new Error(
              detail ||
                (code === 1
                  ? 'O Pedalboard não está instalado no Python. Rode: python -m pip install pedalboard'
                  : `Pedalboard saiu com código ${code}.`),
            ),
          );
          return;
        }
        const audio = Buffer.concat(out);
        if (!audio.length) {
          reject(new Error('O Pedalboard não devolveu áudio.'));
          return;
        }
        resolve(audio);
      });
    });
    child.stdin.on('error', () => {
      /* the close/error handlers report the real failure */
    });
    child.stdin.end(wav);
  });
}

function sendJson(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  res.end(body);
}

function cors(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, mcp-session-id, mcp-protocol-version');
  res.setHeader('Access-Control-Expose-Headers', 'mcp-session-id, X-LoopForge-File');
}

async function handleApi(req, res, url) {
  cors(res);
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }
  const route = url.pathname;

  if (route === '/api/health' && req.method === 'GET') {
    sendJson(res, 200, {
      ok: true,
      name: 'loopforge-bridge',
      version: VERSION,
      appConnected: appConnected(),
      mcp: `http://${HOST}:${PORT}/mcp`,
      uptimeSeconds: Math.round((Date.now() - STARTED_AT) / 1000),
      aiRuns: aiRuns.size,
      lastStateAgeMs: lastStateAt ? Date.now() - lastStateAt : null,
    });
    return;
  }

  if (route === '/api/state' && req.method === 'GET') {
    if (!lastState) {
      sendJson(res, 503, { ok: false, error: 'Nenhum estado recebido. O app está aberto e conectado?' });
      return;
    }
    sendJson(res, 200, { ok: true, appConnected: appConnected(), stateAgeMs: Date.now() - lastStateAt, state: lastState });
    return;
  }

  if (route === '/api/command' && req.method === 'POST') {
    try {
      const body = await readJson(req);
      const name = body.name || body.command;
      if (!name || typeof name !== 'string') {
        sendJson(res, 400, { ok: false, error: 'Informe { name, payload }.' });
        return;
      }
      const data = await relayCommand(name, body.payload ?? body.args ?? {});
      sendJson(res, 200, { ok: true, data });
    } catch (error) {
      sendJson(res, 502, { ok: false, error: error.message });
    }
    return;
  }

  if (route === '/api/pedalboard' && req.method === 'POST') {
    const preset = url.searchParams.get('preset') || 'master';
    if (!PEDALBOARD_PRESETS.has(preset)) {
      sendJson(res, 400, { ok: false, error: `Preset inválido. Use: ${[...PEDALBOARD_PRESETS].join(', ')}.` });
      return;
    }
    try {
      const wav = await readRawBody(req);
      if (!wav.length) throw new Error('Nenhum áudio WAV recebido.');
      const processed = await runPedalboard(wav, preset);
      const source = (url.searchParams.get('name') || 'loopforge_mix.wav').replace(/\.wav$/i, '');
      const filename = `${source}_${preset}.wav`;
      res.writeHead(200, {
        'Content-Type': 'audio/wav',
        'Content-Length': processed.length,
        'X-LoopForge-File': encodeURIComponent(filename),
      });
      res.end(processed);
    } catch (error) {
      sendJson(res, 500, { ok: false, error: error.message });
    }
    return;
  }

  if (route === '/api/ai' && req.method === 'POST') {
    try {
      const body = await readJson(req);
      const prompt = String(body.prompt || body.message || '').trim();
      if (!prompt) {
        sendJson(res, 400, { ok: false, error: 'Informe { prompt }.' });
        return;
      }
      const id = randomUUID();
      const parts = new Map();
      const order = [];
      let settled = false;
      const respond = (status, data) => {
        if (settled) return;
        settled = true;
        sendJson(res, status, data);
      };
      startOpencodeRun({
        id,
        prompt,
        sessionId: body.sessionId || body.sessionID,
        onEvent: (event) => {
          if (event?.type === 'text' && event.part?.text) {
            const partId = event.part.id || `t${order.length}`;
            if (!parts.has(partId)) order.push(partId);
            parts.set(partId, event.part.text);
          }
        },
        onDone: ({ sessionID }) => {
          respond(200, {
            ok: true,
            sessionID,
            text: order.map((partId) => parts.get(partId)).join('\n\n'),
          });
        },
        onError: (error) => respond(502, { ok: false, error }),
      });
    } catch (error) {
      sendJson(res, 500, { ok: false, error: error.message });
    }
    return;
  }

  sendJson(res, 404, { ok: false, error: 'Rota não encontrada.' });
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.flac': 'audio/flac',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.map': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

async function serveStatic(req, res, url) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' });
    res.end('Method not allowed');
    return;
  }
  if (!fs.existsSync(DIST)) {
    res.writeHead(503, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>LoopForge</title>
      <body style="background:#08090b;color:#f2f4f6;font:15px/1.6 system-ui;padding:48px;max-width:760px;margin:auto">
      <h1 style="color:#d8ff4a">LoopForge bridge</h1>
      <p>O servidor local está rodando, mas a interface ainda não foi compilada.</p>
      <p>Em desenvolvimento, abra <a style="color:#8ca9ff" href="http://127.0.0.1:5173">http://127.0.0.1:5173</a>. Para produção, rode <code style="color:#d8ff4a">npm run build</code> e recarregue.</p>
      <p>MCP: <code style="color:#d8ff4a">http://127.0.0.1:4700/mcp</code></p>
      </body></html>`);
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(url.pathname);
  } catch {
    res.writeHead(400);
    res.end('Bad request');
    return;
  }
  if (pathname === '/' || pathname === '') pathname = '/index.html';
  const target = path.normalize(path.join(DIST, pathname));
  if (!target.startsWith(DIST)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  let filePath = target;
  try {
    const stat = await fsp.stat(filePath);
    if (stat.isDirectory()) filePath = path.join(filePath, 'index.html');
  } catch {
    filePath = path.join(DIST, 'index.html');
  }

  try {
    const stat = await fsp.stat(filePath);
    if (!stat.isFile()) throw new Error('not a file');
    const ext = path.extname(filePath).toLowerCase();
    const isHtml = ext === '.html';
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': stat.size,
      'Cache-Control': isHtml ? 'no-cache' : 'public, max-age=3600',
      'X-Content-Type-Options': 'nosniff',
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(filePath).pipe(res);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
  }
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || `${HOST}:${PORT}`}`);
  if (url.pathname === '/mcp') {
    handleMcp(req, res).catch((error) => {
      log('MCP unhandled:', error);
      if (!res.headersSent) sendJson(res, 500, { ok: false, error: error.message });
    });
    return;
  }
  if (url.pathname.startsWith('/api/')) {
    handleApi(req, res, url).catch((error) => {
      log('API error:', error);
      if (!res.headersSent) sendJson(res, 500, { ok: false, error: error.message });
    });
    return;
  }
  serveStatic(req, res, url).catch((error) => {
    log('Static error:', error);
    if (!res.headersSent) {
      res.writeHead(500);
      res.end('Internal error');
    }
  });
});

// ------------------------------------------------------------- WebSocket

const wss = new WebSocketServer({ noServer: true, maxPayload: 8 * 1024 * 1024 });

server.on('upgrade', (req, socket, head) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || `${HOST}:${PORT}`}`);
  if (url.pathname === '/ws') {
    wss.handleUpgrade(req, socket, head, (ws) => wss.emit('connection', ws, req));
    return;
  }
  if (url.pathname === '/ws/rig') {
    rigWss.handleUpgrade(req, socket, head, (ws) => rigWss.emit('connection', ws, req));
    return;
  }
  socket.destroy();
});

wss.on('connection', (ws) => {
  appSockets.add(ws);
  appSocket = ws;
  log(`App conectado (${appSockets.size} aba${appSockets.size > 1 ? 's' : ''}).`);
  notifyRigStatus();
  ws.isAlive = true;
  ws.on('pong', () => {
    ws.isAlive = true;
  });
  sendToSocket(ws, { type: 'hello', version: VERSION, mcp: `http://${HOST}:${PORT}/mcp` });

  ws.on('message', async (raw) => {
    let message;
    try {
      message = JSON.parse(raw.toString());
    } catch {
      return;
    }
    switch (message.type) {
      case 'register':
        log(`App registrado: ${message.title || 'LoopForge'} v${message.version || '?'}`);
        break;
      case 'state':
        // Only the primary tab (the most recently connected) feeds MCP state.
        if (ws !== appSocket) break;
        lastState = message.state;
        lastStateAt = Date.now();
        broadcastRigState();
        break;
      case 'result': {
        const pending = pendingCommands.get(message.id);
        if (!pending) return;
        pendingCommands.delete(message.id);
        clearTimeout(pending.timer);
        if (message.ok) pending.resolve(message.data);
        else pending.reject(new Error(message.error || `Comando ${pending.name} falhou.`));
        break;
      }
      case 'ai': {
        const { id, prompt, sessionId } = message;
        if (!id || typeof prompt !== 'string' || !prompt.trim()) {
          sendToApp({ type: 'ai-error', id, error: 'Prompt vazio.' });
          return;
        }
        log(`AI run ${id.slice(0, 8)} (${prompt.length} chars)`);
        startOpencodeRun({
          id,
          prompt,
          sessionId,
          onEvent: (event) => sendToApp({ type: 'ai-event', id, event }),
          onDone: ({ sessionID }) => sendToApp({ type: 'ai-done', id, sessionID }),
          onError: (error) => sendToApp({ type: 'ai-error', id, error }),
        });
        break;
      }
      case 'ai-cancel': {
        const run = aiRuns.get(message.id);
        if (run) {
          cancelAi(message.id);
          log(`AI run ${String(message.id).slice(0, 8)} cancelado.`);
        }
        break;
      }
    }
  });

  ws.on('close', () => {
    appSockets.delete(ws);
    for (const [id, pending] of pendingCommands) {
      if (pending.socket !== ws) continue;
      clearTimeout(pending.timer);
      pending.reject(new Error('A aba do LoopForge que recebeu o comando foi fechada.'));
      pendingCommands.delete(id);
    }
    if (appSocket === ws) {
      appSocket = null;
      const next = pickPrimary();
      if (next) {
        log(`Aba principal trocada (${appSockets.size} aba${appSockets.size > 1 ? 's' : ''}).`);
      } else {
        log('App desconectado.');
        cancelAllAi();
      }
    }
    notifyRigStatus();
  });

  ws.on('error', (error) => log('WS error:', error.message));
});

// ----------------------------------------------------- Rig link (/ws/rig)

// RigForge (the companion instrument) streams PCM here. The LoopForge tab
// opens a second socket on the same route to receive that audio into its
// input chain, so the rig can be recorded like a microphone. Text messages
// carry session state and commands between the two.
const rigWss = new WebSocketServer({ noServer: true, maxPayload: 8 * 1024 * 1024 });
const rigClients = new Set(); // RigForge instrument sockets
const rigAppClients = new Set(); // LoopForge app sockets receiving rig audio

function rigAppConnected() {
  for (const client of rigAppClients) {
    if (client.readyState === WebSocket.OPEN) return true;
  }
  return false;
}

function rigReady() {
  return appConnected() && rigAppConnected();
}

function sendToRigs(message) {
  const data = JSON.stringify(message);
  for (const client of rigClients) {
    if (client.readyState !== WebSocket.OPEN) continue;
    try {
      client.send(data);
    } catch {
      /* the close handler cleans up */
    }
  }
}

function broadcastRigState() {
  if (rigClients.size) sendToRigs({ type: 'rig-state', state: lastState });
}

function notifyRigStatus() {
  const app = rigReady();
  sendToRigs({ type: 'rig-app', connected: app, state: lastState });
  const peer = { type: 'rig-peer', connected: rigClients.size > 0, app };
  for (const client of rigAppClients) {
    if (client.readyState !== WebSocket.OPEN) continue;
    try {
      client.send(JSON.stringify(peer));
    } catch {
      /* noop */
    }
  }
}

rigWss.on('connection', (ws) => {
  ws.role = null;
  ws.isAlive = true;
  ws.on('pong', () => {
    ws.isAlive = true;
  });

  ws.on('message', (raw, isBinary) => {
    if (isBinary) {
      // PCM: relay from the instrument to every receiving LoopForge tab.
      if (ws.role !== 'instrument') return;
      for (const client of rigAppClients) {
        if (client.readyState !== WebSocket.OPEN) continue;
        try {
          client.send(raw, { binary: true });
        } catch {
          /* dropped frame */
        }
      }
      return;
    }
    let message;
    try {
      message = JSON.parse(raw.toString());
    } catch {
      return;
    }
    switch (message.type) {
      case 'register': {
        const role = message.role === 'app' ? 'app' : 'instrument';
        if (ws.role === role) break;
        if (ws.role === 'instrument') rigClients.delete(ws);
        if (ws.role === 'app') rigAppClients.delete(ws);
        ws.role = role;
        if (role === 'app') {
          rigAppClients.add(ws);
          log(`RigForge: receptor de áudio conectado (${rigAppClients.size}).`);
        } else {
          rigClients.add(ws);
          log(`RigForge: instrumento conectado (${rigClients.size}).`);
        }
        sendToSocket(ws, {
          type: 'rig-ready',
          version: VERSION,
          appConnected: rigReady(),
          state: lastState,
        });
        notifyRigStatus();
        break;
      }
      case 'command': {
        const { id, name, payload } = message;
        if (!id || !name) break;
        relayCommand(name, payload)
          .then((data) => sendToSocket(ws, { type: 'rig-result', id, ok: true, data }))
          .catch((error) => sendToSocket(ws, { type: 'rig-result', id, ok: false, error: error.message }));
        break;
      }
      case 'ping':
        sendToSocket(ws, { type: 'pong' });
        break;
    }
  });

  ws.on('close', () => {
    const wasApp = ws.role === 'app';
    rigClients.delete(ws);
    rigAppClients.delete(ws);
    if (wasApp) log(`RigForge: receptor de áudio desconectado (${rigAppClients.size}).`);
    else if (ws.role === 'instrument') log(`RigForge: instrumento desconectado (${rigClients.size}).`);
    notifyRigStatus();
  });

  ws.on('error', (error) => log('Rig WS error:', error.message));
});

const heartbeat = setInterval(() => {
  for (const ws of [...wss.clients, ...rigWss.clients]) {
    if (ws.isAlive === false) {
      ws.terminate();
      continue;
    }
    ws.isAlive = false;
    try {
      ws.ping();
    } catch {
      /* noop */
    }
  }
}, 30_000);

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`\nPorta ${PORT} já está em uso. Feche o outro LoopForge ou defina PORT=...\n`);
  } else if (error.code === 'EACCES') {
    console.error(`\nSem permissão para ouvir em ${HOST}:${PORT}.\n`);
  } else {
    console.error(error);
  }
  process.exit(1);
});

server.listen(PORT, HOST, () => {
  console.log(`
  ██  LoopForge bridge ${VERSION}
  app      http://${HOST}:${PORT}${fs.existsSync(DIST) ? '' : '   (dist ausente — use npm run build)'}
  dev      http://127.0.0.1:5173
  mcp      http://${HOST}:${PORT}/mcp
  ws       ws://${HOST}:${PORT}/ws
  agente   ${OPENCODE_BIN} run --format json --auto
  escuta   ${HOST} (local apenas)
`);
});

function shutdown() {
  log('Encerrando…');
  clearInterval(heartbeat);
  cancelAllAi('Servidor encerrado.');
  for (const ws of wss.clients) {
    try {
      ws.close(1001, 'Servidor encerrado');
    } catch {
      /* noop */
    }
  }
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 1200);
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

#!/usr/bin/env node
/**
 * LoopForge MCP stdio shim.
 *
 * Some MCP clients only speak stdio. This shim reads newline-delimited
 * JSON-RPC from stdin and relays every message to the LoopForge bridge's
 * Streamable HTTP endpoint (http://127.0.0.1:4700/mcp), writing the JSON
 * responses back to stdout.
 *
 * The bridge (and the browser app) must be running:
 *   npm start        or        npm run dev
 *
 * Configure the client with:
 *   {
 *     "mcp": {
 *       "servers": {
 *         "loopforge": {
 *           "type": "local",
 *           "command": ["node", "server/mcp-stdio.mjs"],
 *           "environment": { "MCP_BRIDGE_URL": "http://127.0.0.1:4700/mcp" }
 *         }
 *       }
 *     }
 *   }
 */

import readline from 'node:readline';
import process from 'node:process';

const BRIDGE = process.env.MCP_BRIDGE_URL || 'http://127.0.0.1:4700/mcp';
const TIMEOUT_MS = Number(process.env.MCP_BRIDGE_TIMEOUT_MS || 120_000);
const DEBUG = process.env.MCP_BRIDGE_DEBUG === '1';

let protocolVersion = '';
let chain = Promise.resolve();
let closed = false;

function log(...args) {
  if (DEBUG) console.error('[loopforge-mcp]', ...args);
}

function write(message) {
  if (closed) return;
  process.stdout.write(`${JSON.stringify(message)}\n`);
}

function fail(id, message, code = -32000) {
  write({ jsonrpc: '2.0', id: id ?? null, error: { code, message } });
}

async function forward(message) {
  if (message && message.method === 'initialize') {
    protocolVersion = message.params?.protocolVersion || '';
  }

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
  };
  if (protocolVersion) headers['mcp-protocol-version'] = protocolVersion;

  let response;
  try {
    response = await fetch(BRIDGE, {
      method: 'POST',
      headers,
      body: JSON.stringify(message),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (error) {
    fail(
      message?.id,
      `LoopForge: não foi possível falar com a ponte em ${BRIDGE}. Rode "npm start" (ou "npm run dev") e mantenha o app aberto. (${error.message})`,
    );
    return;
  }

  if (response.status === 202 || response.status === 204) {
    // Notification accepted, no body.
    return;
  }

  const contentType = response.headers.get('content-type') || '';
  const text = await response.text();
  if (DEBUG) log('status', response.status, contentType, text.slice(0, 200));

  if (!text.trim()) {
    if (response.ok) return;
    fail(message?.id, `LoopForge bridge respondeu ${response.status}.`);
    return;
  }

  if (contentType.includes('text/event-stream')) {
    // SSE frames: emit one JSON-RPC payload per `data:` line.
    for (const line of text.split(/\r?\n/)) {
      if (!line.startsWith('data:')) continue;
      const payload = line.slice(5).trim();
      if (!payload) continue;
      try {
        const parsed = JSON.parse(payload);
        if (Array.isArray(parsed)) parsed.forEach(write);
        else write(parsed);
      } catch {
        /* ignore keepalive or partial frame */
      }
    }
    return;
  }

  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) {
      for (const item of parsed) write(item);
    } else {
      write(parsed);
    }
  } catch {
    fail(message?.id, `LoopForge bridge devolveu uma resposta inválida (HTTP ${response.status}).`);
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });

rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  let message;
  try {
    message = JSON.parse(trimmed);
  } catch {
    fail(null, 'JSON-RPC inválido no stdin.', -32700);
    return;
  }
  chain = chain
    .then(() => forward(message))
    .catch((error) => fail(message?.id, error?.message || String(error)));
});

rl.on('close', () => {
  chain.finally(() => {
    closed = true;
    process.exit(0);
  });
});

process.on('SIGINT', () => process.exit(0));
process.on('SIGTERM', () => process.exit(0));

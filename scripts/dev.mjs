import { spawn } from 'node:child_process';
import process from 'node:process';

const isWin = process.platform === 'win32';
const npm = isWin ? 'npm.cmd' : 'npm';

const children = [];
let stopping = false;

function run(command, args, label, shell = isWin) {
  const child = spawn(command, args, {
    stdio: 'inherit',
    shell,
    env: process.env,
  });
  child.on('exit', (code) => {
    if (!stopping) {
      console.log(`\n[dev] ${label} terminou (${code ?? 0}). Encerrando...`);
      shutdown(code ?? 0);
    }
  });
  children.push(child);
  return child;
}

function shutdown(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of children) {
    try {
      if (isWin) {
        spawn('taskkill', ['/pid', String(child.pid), '/f', '/t'], { stdio: 'ignore' });
      } else {
        child.kill('SIGTERM');
      }
    } catch {
      /* noop */
    }
  }
  setTimeout(() => process.exit(code), 250);
}

process.on('SIGINT', () => shutdown(0));
process.on('SIGTERM', () => shutdown(0));

console.log('[dev] bridge  -> http://127.0.0.1:4700');
console.log('[dev] app     -> http://127.0.0.1:5173\n');

run(process.execPath, ['server/index.mjs'], 'bridge', false);
run(npm, ['exec', 'vite'], 'vite');

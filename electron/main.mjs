import {
  app,
  BrowserWindow,
  dialog,
  Menu,
  screen,
  session,
  shell,
  utilityProcess,
} from 'electron';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const APP_ROOT = path.resolve(__dirname, '..');
const HOST = '127.0.0.1';
const PORT = 4700;
const APP_URL = `http://${HOST}:${PORT}/`;
const HEALTH_URL = `${APP_URL}api/health`;

let mainWindow = null;
let splashWindow = null;
let bridge = null;
let bridgeExited = false;
let quitting = false;
let logFile = null;

app.setName('LoopForge');
if (process.platform === 'win32') app.setAppUserModelId('com.loopforge.app');

function writeLog(text) {
  if (!logFile) return;
  try {
    fs.appendFileSync(logFile, `[${new Date().toISOString()}] ${text}\n`, 'utf8');
  } catch {
    /* diagnostics must never break startup */
  }
}

function wireLog(stream, label) {
  stream?.on('data', (chunk) => {
    const text = String(chunk).replace(/\u001b\[[0-9;]*m/g, '').trimEnd();
    if (!text) return;
    console.log(`[${label}] ${text}`);
    writeLog(`[${label}] ${text}`);
  });
}

function copyFirstRunFiles() {
  const userData = app.getPath('userData');
  fs.mkdirSync(userData, { recursive: true });
  for (const name of ['opencode.json', 'AGENTS.md']) {
    try {
      const source = path.join(APP_ROOT, name);
      const target = path.join(userData, name);
      if (fs.existsSync(source) && !fs.existsSync(target)) fs.copyFileSync(source, target);
    } catch (error) {
      writeLog(`Não foi possível copiar ${name}: ${error?.message || error}`);
    }
  }
  return userData;
}

function startBridge(userData) {
  const entry = path.join(APP_ROOT, 'server', 'index.mjs');
  if (!fs.existsSync(entry)) throw new Error(`Servidor não encontrado em ${entry}`);

  bridgeExited = false;
  bridge = utilityProcess.fork(entry, [], {
    cwd: APP_ROOT,
    env: {
      ...process.env,
      HOST,
      PORT: String(PORT),
      LOOPFORGE_CWD: userData,
    },
    stdio: 'pipe',
    serviceName: 'LoopForge Bridge',
  });

  wireLog(bridge.stdout, 'bridge');
  wireLog(bridge.stderr, 'bridge:erro');

  bridge.on('exit', (code) => {
    bridge = null;
    bridgeExited = true;
    writeLog(`Ponte encerrada (código ${code ?? 'desconhecido'}).`);
    if (!quitting) {
      dialog.showErrorBox(
        'LoopForge — a ponte parou',
        'O serviço local do LoopForge foi encerrado. Feche o aplicativo e abra novamente.\n\n' +
          `Detalhes técnicos em:\n${logFile || app.getPath('userData')}`,
      );
      app.quit();
    }
  });
}

async function isBridgeUp(timeoutMs = 800) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(HEALTH_URL, { signal: controller.signal });
    if (!response.ok) return false;
    const data = await response.json();
    return data?.name === 'loopforge-bridge';
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

async function waitForBridge() {
  if (await isBridgeUp()) return true;
  const deadline = Date.now() + 25_000;
  while (Date.now() < deadline) {
    if (bridgeExited) return false;
    await new Promise((resolve) => setTimeout(resolve, 250));
    if (await isBridgeUp(600)) return true;
  }
  return false;
}

function loadingPage() {
  return path.join(__dirname, 'loading.html');
}

function createMainWindow() {
  const area = screen.getPrimaryDisplay().workAreaSize;
  const width = Math.min(1440, Math.max(1024, area.width - 32));
  const height = Math.min(960, Math.max(680, area.height - 32));
  mainWindow = new BrowserWindow({
    width,
    height,
    minWidth: 1024,
    minHeight: 640,
    center: true,
    backgroundColor: '#08090b',
    title: 'LoopForge — Live Workstation',
    show: false,
    autoHideMenuBar: true,
    icon: path.join(APP_ROOT, 'build', 'icon.ico'),
    webPreferences: {
      backgroundThrottling: false,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false,
      autoplayPolicy: 'no-user-gesture-required',
    },
  });

  mainWindow.loadFile(loadingPage());
  mainWindow.once('ready-to-show', () => mainWindow?.show());
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function createSplashWindow() {
  splashWindow = new BrowserWindow({
    width: 420,
    height: 240,
    frame: false,
    resizable: false,
    movable: true,
    alwaysOnTop: true,
    show: false,
    backgroundColor: '#08090b',
    icon: path.join(APP_ROOT, 'build', 'icon.ico'),
    skipTaskbar: true,
  });
  splashWindow.loadFile(path.join(__dirname, 'splash.html'));
  splashWindow.once('ready-to-show', () => splashWindow?.show());
}

function closeSplash() {
  if (!splashWindow) return;
  const window = splashWindow;
  splashWindow = null;
  window.close();
}

function showStartupError(details) {
  closeSplash();
  dialog.showErrorBox(
    'LoopForge — não foi possível iniciar',
    'O serviço local do LoopForge não respondeu.\n\n' +
      'Verifique se outro programa está usando a porta 4700 e tente abrir novamente.\n\n' +
      `Arquivo de diagnóstico:\n${logFile || app.getPath('userData')}\n\n${details || ''}`,
  );
}

function hardenNavigation(window) {
  window.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  window.webContents.on('will-navigate', (event, url) => {
    if (url.startsWith(APP_URL)) return;
    event.preventDefault();
    if (/^https?:/i.test(url)) shell.openExternal(url);
  });
}

function allowLocalAudioPermissions() {
  const isLocal = (url) => typeof url === 'string' && url.startsWith(APP_URL);
  const allowed = new Set(['media', 'audioCapture', 'midi', 'midiSysex']);

  session.defaultSession.setPermissionRequestHandler((webContents, permission, callback, details) => {
    if (!isLocal(webContents?.getURL())) return callback(false);
    if (permission === 'media') {
      const types = details?.mediaTypes || [];
      return callback(types.length === 0 || types.includes('audio'));
    }
    callback(allowed.has(permission));
  });

  session.defaultSession.setPermissionCheckHandler((webContents, permission, origin) => {
    if (!isLocal(origin) && !isLocal(webContents?.getURL())) return false;
    return allowed.has(permission) || permission === 'media';
  });
}

async function boot() {
  const userData = copyFirstRunFiles();
  logFile = path.join(userData, 'loopforge.log');
  writeLog(`LoopForge ${app.getVersion()} iniciando em ${APP_ROOT}`);

  if (await isBridgeUp()) {
    writeLog('Ponte já estava ativa; reutilizando.');
  } else {
    createSplashWindow();
    try {
      startBridge(userData);
    } catch (error) {
      closeSplash();
      showStartupError(error?.message || String(error));
      app.quit();
      return;
    }
    const ready = await waitForBridge();
    if (!ready) {
      showStartupError('Tempo esgotado ao aguardar a ponte local.');
      app.quit();
      return;
    }
    closeSplash();
  }

  createMainWindow();
  hardenNavigation(mainWindow);
  try {
    await mainWindow.loadURL(APP_URL);
    mainWindow.show();
    writeLog('Janela principal carregada.');
  } catch (error) {
    writeLog(`Falha ao carregar a interface: ${error?.message || error}`);
    closeSplash();
    showStartupError(error?.message || String(error));
    app.quit();
  }
}

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (!mainWindow) return;
    if (mainWindow.isMinimized()) mainWindow.restore();
    mainWindow.show();
    mainWindow.focus();
  });

  app.whenReady().then(async () => {
    Menu.setApplicationMenu(null);
    allowLocalAudioPermissions();
    await boot();
  });

  app.on('window-all-closed', () => {
    app.quit();
  });

  app.on('before-quit', () => {
    quitting = true;
    if (bridge) {
      try {
        bridge.kill();
      } catch {
        /* noop */
      }
      bridge = null;
    }
  });
}

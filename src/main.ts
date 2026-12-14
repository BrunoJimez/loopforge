import './styles.css';
import { App } from './app';

declare global {
  interface Window {
    loopforge?: App;
  }
}

function boot() {
  const app = new App();
  window.loopforge = app;
  console.info(
    '%cLOOPFORGE%c v1.0 · web audio loopstation · MCP bridge on 127.0.0.1:4700\nConsole: window.loopforge',
    'color:#d8ff4a;font-weight:700;letter-spacing:.16em',
    'color:#98a1ab',
  );
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}

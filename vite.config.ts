import { defineConfig } from 'vite';

const bridge = 'http://127.0.0.1:4700';

export default defineConfig({
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': { target: bridge, changeOrigin: true },
      '/mcp': { target: bridge, changeOrigin: true },
      '/ws': { target: bridge.replace('http', 'ws'), ws: true },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    target: 'es2022',
  },
});

/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import basicSsl from '@vitejs/plugin-basic-ssl';

// In dev, /api/* goes to the Flask server from ../local.sh, so the app and
// API share an origin. Set VITE_API_URL to call a deployed API instead.
// `npm run dev:https` (mode "https") serves over HTTPS with a self-signed
// certificate, so phones on the LAN allow geolocation. `npm run dev:tunnel`
// (mode "tunnel") also answers to a cloudflared quick tunnel's hostname.
export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === 'https' ? [basicSsl()] : [])],
  server: {
    host: true,
    ...(mode === 'tunnel' && { allowedHosts: ['.trycloudflare.com'] }),
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
  },
}));

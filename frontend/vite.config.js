import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

// The mock data lives in ../backend, so we add an alias and allow Vite to read that folder.
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@backend': fileURLToPath(new URL('../backend', import.meta.url)) } },
  server: { fs: { allow: ['..'] } },
});

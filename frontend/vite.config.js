import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Requests to /api go to the JSON Server mock API (npm run api).
const proxy = { '/api': { target: 'http://localhost:3001', rewrite: (path) => path.replace(/^\/api/, '') } };

export default defineConfig({ plugins: [react()], server: { proxy }, preview: { proxy } });

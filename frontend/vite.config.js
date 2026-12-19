import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Requests to /api go to the JSON Server mock API (npm run api).
const proxy = { '/api': { target: 'http://localhost:3001', rewrite: (path) => path.replace(/^\/api/, '') } };

<<<<<<< HEAD
export default defineConfig({ plugins: [react()], server: { proxy }, preview: { proxy } });
=======
// Tests are in ../tests and use the packages installed here.
const test = { environment: 'jsdom', dir: '..', include: ['tests/**/*.test.jsx'] };
const resolve = { dedupe: ['react', 'react-dom', 'react-router-dom', '@testing-library/react'] };

export default defineConfig({ test, resolve, plugins: [react()], server: { proxy, fs: { allow: ['..'] } }, preview: { proxy } });
>>>>>>> 8e978b9 (Add devtrack phase 4 project)

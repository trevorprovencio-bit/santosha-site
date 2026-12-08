import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// BASE_PATH is the folder the site is served from:
//   "/"                 the real domain, and local development (the default)
//   "/santosha-site/"   the GitHub Pages preview
export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react()],
  server: { host: '127.0.0.1', port: 8765, strictPort: true },
  preview: { host: '127.0.0.1', port: 8765, strictPort: true },
});

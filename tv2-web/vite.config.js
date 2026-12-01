import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  envDir: path.resolve(__dirname, '..'),
  plugins: [react()],
  resolve: {
    alias: {
      '@haui/planner-ui': path.resolve(__dirname, '../tv3-planner-ui/src/index.js'),
      '@haui/logo': path.resolve(__dirname, '../tv3-planner-ui/design/prototype/logo/logo.png'),
      '@haui/login-video': path.resolve(__dirname, '../tv3-planner-ui/design/prototype/login/video/login-bg-60fps.mp4'),
      '@haui/login-poster': path.resolve(__dirname, '../tv3-planner-ui/design/prototype/login/video/login-bg-poster.webp')
    }
  },
  server: {
    port: 5173,
    host: '0.0.0.0',
    proxy: {
      '/api': {
        target: process.env.VITE_BACKEND_URL || 'http://localhost:8080',
        changeOrigin: true
      }
    }
  }
});

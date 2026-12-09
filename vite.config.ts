import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'antd-core': ['antd', '@ant-design/icons'],
          'antd-x': ['@ant-design/x'],
          'antv-charts': ['@ant-design/charts'],
          'galacean-3d': ['@galacean/engine']
        }
      }
    }
  }
});

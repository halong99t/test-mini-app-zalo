import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    host: true, // Cho phép truy cập từ thiết bị khác
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom'],
          'zalo-vendor': ['zmp-sdk', 'zmp-ui'],
        },
      },
    },
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'zmp-sdk', 'zmp-ui', 'recoil'],
  },
});

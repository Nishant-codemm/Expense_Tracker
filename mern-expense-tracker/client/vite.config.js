import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
  build: {
    // Split vendor libraries into a separate chunk so the browser can cache them
    // independently from application code.
    rollupOptions: {
      output: {
        manualChunks: {
          // React core
          react: ['react', 'react-dom'],
          // React Router
          router: ['react-router-dom'],
          // Charting library – the largest contributor to bundle size
          recharts: ['recharts'],
        },
      },
    },
  },
});

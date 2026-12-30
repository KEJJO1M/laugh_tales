import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite build & local dev server config for React
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
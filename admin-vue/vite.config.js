import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// Vite config for the Vue Creator Studio on port 5174
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5174,
  },
});
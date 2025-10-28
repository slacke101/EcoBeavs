import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url';
import dotenv from 'dotenv';
dotenv.config();
console.log('Beaver Bus key loaded:', process.env.VITE_BBUS_KEY);

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      'vue-leaflet': '@vue-leaflet/vue-leaflet',
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: {
      '/bbus': {
        target: 'https://api.oregonstate.edu',
        changeOrigin: true,
        rewrite: p => p.replace(/^\/bbus/, '/v1/beaverbus'),
        headers: {
          apikey: process.env.VITE_BBUS_KEY,
        },
      },
    },
  },
});

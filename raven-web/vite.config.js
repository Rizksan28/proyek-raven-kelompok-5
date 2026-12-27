import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  // "@" menunjuk ke folder src, jadi import tidak perlu ../../
  // Vitest: jsdom meniru browser, env Supabase dikosongkan supaya store berjalan di mode lokal.
  test: { environment: 'jsdom', include: ['src/**/*.test.js'], env: { VITE_SUPABASE_URL: '', VITE_SUPABASE_KEY: '' } },
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})

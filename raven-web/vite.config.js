import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [vue(), tailwindcss()],
  // "@" menunjuk ke folder src, jadi import tidak perlu ../../
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})

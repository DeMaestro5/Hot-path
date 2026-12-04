import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // "@/shell/..." instead of "../../shell/...". Must match "paths" in tsconfig.app.json.
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: {
    rollupOptions: {
      output: {
        // three.js is large. Splitting it keeps the first load small, because only the hero imports it.
        manualChunks(id: string) {
          if (id.includes('node_modules/three') || id.includes('@react-three')) return 'three'
          if (id.includes('node_modules/gsap')) return 'gsap'
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom', // simulations are pure and do not need it, component tests do
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
})

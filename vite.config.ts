import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { PAPERS } from './src/catalog'

export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        privacidade: resolve(__dirname, 'privacidade.html'),
        termos: resolve(__dirname, 'termos.html'),
        // uma página para cada papel do catálogo (os HTML ficam na raiz: papel-seda.html etc.)
        ...Object.fromEntries(PAPERS.map((p) => [p.slug!, resolve(__dirname, `${p.slug}.html`)])),
      },
    },
  },
})

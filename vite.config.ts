import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative base: works on GitHub Pages under ANY repo name, because
  // HashRouter keeps the real URL path fixed (routes live after the #).
  base: './',
  plugins: [react(), tailwindcss()],
  // The Firebase SDK chunk (~560 kB, ~170 kB gzipped) is lazy-loaded only for signed-in sync users.
  build: { chunkSizeWarningLimit: 600 },
})

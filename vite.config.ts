import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative base: works on GitHub Pages under ANY repo name, because
  // HashRouter keeps the real URL path fixed (routes live after the #).
  base: './',
  plugins: [react(), tailwindcss()],
})

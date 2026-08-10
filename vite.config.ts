import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves this app from a /Moving/ subpath, but Render (and other
  // host-at-root providers) serve it from /. Render sets RENDER=true during builds.
  base: process.env.RENDER ? '/' : '/Moving/',
  plugins: [react(), tailwindcss()],
})

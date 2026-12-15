import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works under any GitHub Pages path (https://<user>.github.io/<repo>/)
export default defineConfig({
  base: './',
  plugins: [react()],
  server: { port: 3001 }
})

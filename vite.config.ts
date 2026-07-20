import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // User-site repo (luwei0611-netizen.github.io) is served from domain root.
  base: '/',
  plugins: [react()],
})

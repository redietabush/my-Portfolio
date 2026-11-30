import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // three.js lives in its own lazy-loaded chunk, so a larger limit is expected there
    chunkSizeWarningLimit: 1000,
  },
})

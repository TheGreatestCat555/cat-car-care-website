import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    // Sites serves static files from the client directory while the Worker
    // entrypoint remains in dist/server.
    outDir: 'dist/client',
    emptyOutDir: true,
  },
})

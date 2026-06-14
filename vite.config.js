import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Basic Vite config. You normally never need to touch this file.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: true, // automatically opens the website in your browser when you run "npm run dev"
  },
})

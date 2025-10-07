// vite.config.ts or vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(),tailwindcss()
  ],
  server: {
    port: 5173,
    proxy: {
      '/users': 'http://localhost:5001',
      '/reviews': 'http://localhost:5001'
    }
  }
})

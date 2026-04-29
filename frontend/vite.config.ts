import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8080', // Point to your Spring Boot app
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
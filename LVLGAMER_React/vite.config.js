import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Configuración: https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/setup.js'],
    environmentOptions: {
      jsdom: {
        url: 'http://localhost/'
      }
    },
    coverage: {
      enabled: true,
      provider: 'v8',
      reporter: ['html', 'json', 'text']
    }
  }
})

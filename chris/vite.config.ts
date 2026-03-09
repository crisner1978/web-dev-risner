import path from 'path'
import { defineConfig } from 'vite'

export default defineConfig({
  test: {
    setupFiles: ['dotenv/config'],
    testTimeout: 600000
  },
  server: {
    port: 3000
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
})

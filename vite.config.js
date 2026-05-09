import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      // Proxy Solr API calls to avoid CORS issues
      '/solr': {
        target: 'http://localhost:8983',
        changeOrigin: true,
      }
    }
  }
})

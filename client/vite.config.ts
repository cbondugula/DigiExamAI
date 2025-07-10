import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@shared': path.resolve(__dirname, '../shared'),
      '@assets': path.resolve(__dirname, '../attached_assets')
    }
  },
  build: {
    rollupOptions: {
      output: {
        // Force new asset names with timestamp to bust cache
        entryFileNames: `assets/app-${Date.now()}.js`,
        chunkFileNames: `assets/chunk-${Date.now()}-[hash].js`,
        assetFileNames: `assets/style-${Date.now()}.[ext]`
      }
    }
  },
  server: {
    port: 3000,
    host: true,
    strictPort: true,
    hmr: {
      port: 443
    },
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
})
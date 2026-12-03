import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  resolve: {
    alias: { '@shared': fileURLToPath(new URL('./src/shared', import.meta.url)) },
  },
  server: {
    port: 5173,
    // The Go API runs on :8080 (cd backend && go run ./cmd/server)
    proxy: { '/api': { target: 'http://localhost:8080', changeOrigin: true } },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icons/*', 'audio/**/*'],
      manifest: {
        // Disguise (decision: hidden app). Neutral name, icon and colours.
        name: 'Notes',
        short_name: 'Notes',
        description: 'Daily notes',
        start_url: '/',
        display: 'standalone',
        background_color: '#FBF7F1',
        theme_color: '#FBF7F1',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Offline-first: the app shell, lessons, guides and audio are precached.
        globPatterns: ['**/*.{js,css,html,svg,png,json,mp3,m4a,ogg,woff2}'],
        navigateFallbackDenylist: [/^\/api\//, /^\/console/],
        // API calls are never cached: they carry private data.
        runtimeCaching: [],
      },
    }),
  ],
})

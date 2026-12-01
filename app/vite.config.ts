import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/CJB-commentary/' : '/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      useCredentials: true,
      manifestFilename: 'manifest-cjb-v2.webmanifest',
      includeAssets: ['favicon-cjb-v2.png', 'apple-touch-icon-cjb-v2.png'],
      manifest: {
        name: 'CJB 註釋',
        short_name: 'CJB 註釋',
        description: 'Jewish New Testament Commentary 繁體中文閱讀器',
        lang: 'zh-Hant',
        id: './',
        start_url: './',
        scope: './',
        display: 'standalone',
        background_color: '#f6f2e9',
        theme_color: '#9d3a2b',
        icons: [
          { src: 'cjb-icon-192-v2.png', sizes: '192x192', type: 'image/png' },
          { src: 'cjb-icon-512-v2.png', sizes: '512x512', type: 'image/png' },
          { src: 'cjb-icon-512-v2.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,json,png,svg}'],
        maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
        cleanupOutdatedCaches: true,
        skipWaiting: false,
        clientsClaim: true,
      },
    }),
  ],
  server: { port: 5173 },
}))

import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const vendorChunks = [
  ['three', /[\\/]node_modules[\\/]three[\\/]/],
  [
    'r3f',
    /[\\/]node_modules[\\/](@react-three|its-fine|react-reconciler|zustand|suspend-react)[\\/]/,
  ],
  [
    'react',
    /[\\/]node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom|cookie|set-cookie-parser)[\\/]/,
  ],
  ['motion', /[\\/]node_modules[\\/](motion|framer-motion|motion-dom|motion-utils)[\\/]/],
  ['gsap', /[\\/]node_modules[\\/](gsap|@gsap|lenis)[\\/]/],
]

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    // three.js is a single ~750 kB library loaded lazily by the hero canvas only.
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        // Long-lived vendor chunks cache well across deploys; three.js and
        // React Three Fiber stay lazy because only the hero canvas imports them.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          return vendorChunks.find(([, pattern]) => pattern.test(id))?.[0]
        },
      },
    },
  },
})

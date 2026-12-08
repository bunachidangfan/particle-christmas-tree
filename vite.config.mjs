import { defineConfig } from 'vite'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  root: path.resolve(__dirname, 'web'),
  base: './',
  publicDir: path.resolve(__dirname, 'web/public'),
  build: {
    outDir: path.resolve(__dirname, 'preview/手机网页版'),
    emptyOutDir: true,
    assetsInlineLimit: 0,
    sourcemap: false,
    commonjsOptions: {
      include: [/web[\\/]src[\\/]core/, /node_modules/],
      transformMixedEsModules: true
    },
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three']
        }
      }
    }
  }
})

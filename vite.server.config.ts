import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Bundles the page renderer and the blog function with all dependencies included.
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  ssr: { noExternal: true },
  define: { 'process.env.NODE_ENV': '"production"' },
  build: {
    ssr: true,
    outDir: 'dist-server',
    emptyOutDir: false,
    target: 'node22',
    rollupOptions: { output: { entryFileNames: '[name].js', inlineDynamicImports: true } },
  },
})

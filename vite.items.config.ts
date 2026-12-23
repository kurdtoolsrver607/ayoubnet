import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Dedicated self-contained bundle build for /items/ ("دۆزەرەوەی ئایتم")
 * Produces a single zero-chunk-dependency JS + CSS pair inside dist-items/
 * so https://ayoubi.site/items/ always loads instantaneously and offline.
 */
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    outDir: 'dist-items',
    emptyOutDir: true,
    minify: 'esbuild',
    cssCodeSplit: false,
    rollupOptions: {
      input: './src/items/main.tsx',
      output: {
        format: 'es',
        inlineDynamicImports: true,
        entryFileNames: 'bundle.js',
        assetFileNames: (info) => {
          if (info.name && info.name.endsWith('.css')) return 'bundle.css';
          return '[name][extname]';
        },
      },
    },
  },
});

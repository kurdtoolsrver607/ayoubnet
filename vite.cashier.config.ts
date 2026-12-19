import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Dedicated self-contained bundle build for /cashier/
 * Produces a single zero-chunk-dependency JS + CSS pair inside dist-cashier/
 * so https://ayoubi.site/cashier/ always loads with ZERO missing chunk errors.
 */
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    outDir: 'dist-cashier',
    emptyOutDir: true,
    minify: 'esbuild',
    cssCodeSplit: false,
    rollupOptions: {
      input: './src/cashier/main.tsx',
      external: ['/K24KurdishBold-Bold-1.ttf'],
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

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Dedicated self-contained bundle build for /drugs/ (Ayoubi Drugs Secure Gateway)
 * Produces a single zero-chunk-dependency JS + CSS pair inside dist-drugs/
 * so https://ayoubi.site/drugs/ loads fast on every device.
 */
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    target: 'es2018',
    outDir: 'dist-drugs',
    emptyOutDir: true,
    minify: 'esbuild',
    cssCodeSplit: false,
    rollupOptions: {
      input: './src/drugs/main.tsx',
      output: {
        format: 'iife',
        name: 'DrugsApp',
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

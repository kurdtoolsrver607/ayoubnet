import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function staticTradingRoute(): Plugin {
  return {
    name: 'static-trading-route',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const cleanPath = (req.url || '').split('?')[0];
        if (cleanPath === '/trading/widget' || cleanPath === '/trading/widget/' || cleanPath === '/trading/widget/index.html') {
          const htmlPath = path.resolve(process.cwd(), 'trading/widget/index.html');
          if (fs.existsSync(htmlPath)) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache');
            res.end(fs.readFileSync(htmlPath, 'utf-8'));
            return;
          }
        }
        if (cleanPath === '/trading' || cleanPath === '/trading/' || cleanPath === '/trading/index.html') {
          const htmlPath = path.resolve(process.cwd(), 'trading/index.html');
          if (fs.existsSync(htmlPath)) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache');
            res.end(fs.readFileSync(htmlPath, 'utf-8'));
            return;
          }
        }
        if (cleanPath === '/news' || cleanPath === '/news/' || cleanPath === '/news/index.html') {
          const htmlPath = path.resolve(process.cwd(), 'news/index.html');
          if (fs.existsSync(htmlPath)) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache');
            res.end(fs.readFileSync(htmlPath, 'utf-8'));
            return;
          }
        }
        if (cleanPath === '/slfa' || cleanPath === '/slfa/' || cleanPath === '/slfa/index.html') {
          const htmlPath = path.resolve(process.cwd(), 'slfa/index.html');
          if (fs.existsSync(htmlPath)) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache');
            res.end(fs.readFileSync(htmlPath, 'utf-8'));
            return;
          }
        }
        if (cleanPath === '/social' || cleanPath === '/social/' || cleanPath === '/social/index.html') {
          const htmlPath = path.resolve(process.cwd(), 'social/index.html');
          if (fs.existsSync(htmlPath)) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache');
            res.end(fs.readFileSync(htmlPath, 'utf-8'));
            return;
          }
        }
        if (cleanPath.startsWith('/social/') && /\.(wasm|js|webmanifest|json|png|jpg|jpeg|webp|svg)$/i.test(cleanPath)) {
          const safeName = path.basename(cleanPath);
          let assetPath = path.resolve(process.cwd(), 'social', safeName);
          if (!fs.existsSync(assetPath) && safeName === 'sql-wasm.wasm') {
            assetPath = path.resolve(process.cwd(), 'node_modules/sql.js/dist/sql-wasm.wasm');
          }
          if (fs.existsSync(assetPath)) {
            const ext = path.extname(safeName).toLowerCase();
            const mime =
              ext === '.wasm' ? 'application/wasm' :
              ext === '.js' ? 'application/javascript; charset=utf-8' :
              ext === '.webmanifest' || ext === '.json' ? 'application/manifest+json; charset=utf-8' :
              ext === '.png' ? 'image/png' :
              ext === '.webp' ? 'image/webp' :
              ext === '.svg' ? 'image/svg+xml' : 'image/jpeg';
            res.statusCode = 200;
            res.setHeader('Content-Type', mime);
            res.setHeader('Cache-Control', ext === '.js' ? 'no-cache' : 'public, max-age=3600');
            res.end(fs.readFileSync(assetPath));
            return;
          }
        }
        if (cleanPath === '/cashier' || cleanPath === '/cashier/' || cleanPath === '/cashier/index.html') {
          const htmlPath = path.resolve(process.cwd(), 'cashier/index.html');
          if (fs.existsSync(htmlPath)) {
            const rawHtml = fs.readFileSync(htmlPath, 'utf-8');
            server.transformIndexHtml(req.url || '/cashier/', rawHtml)
              .then((transformed) => {
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/html; charset=utf-8');
                res.setHeader('Cache-Control', 'no-cache');
                res.end(transformed);
              })
              .catch(() => {
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/html; charset=utf-8');
                res.setHeader('Cache-Control', 'no-cache');
                res.end(rawHtml);
              });
            return;
          }
        }
        if (cleanPath.startsWith('/cashier/') && /\.(js|css|webmanifest|json|png|jpg|jpeg|webp|svg)$/i.test(cleanPath)) {
          const safeName = path.basename(cleanPath);
          const assetPath = path.resolve(process.cwd(), 'cashier', safeName);
          if (fs.existsSync(assetPath)) {
            const ext = path.extname(safeName).toLowerCase();
            const mime =
              ext === '.js' ? 'application/javascript; charset=utf-8' :
              ext === '.css' ? 'text/css; charset=utf-8' :
              ext === '.webmanifest' || ext === '.json' ? 'application/manifest+json; charset=utf-8' :
              ext === '.png' ? 'image/png' :
              ext === '.webp' ? 'image/webp' :
              ext === '.svg' ? 'image/svg+xml' : 'image/jpeg';
            res.statusCode = 200;
            res.setHeader('Content-Type', mime);
            res.setHeader('Cache-Control', ext === '.js' || ext === '.css' ? 'no-cache' : 'public, max-age=3600');
            res.end(fs.readFileSync(assetPath));
            return;
          }
        }
        if (cleanPath === '/hisaby') {
          const qs = (req.url || '').includes('?') ? (req.url || '').slice((req.url || '').indexOf('?')) : '';
          res.statusCode = 302;
          res.setHeader('Location', '/hisaby/' + qs);
          res.end();
          return;
        }
        if (cleanPath === '/hisaby/' || cleanPath === '/hisaby/index.html') {
          const htmlPath = path.resolve(process.cwd(), 'hisaby/index.html');
          if (fs.existsSync(htmlPath)) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache');
            res.end(fs.readFileSync(htmlPath, 'utf-8'));
            return;
          }
        }
        if (cleanPath.startsWith('/hisaby/') && /\.(js|css|webmanifest|json|png|jpg|jpeg|webp|svg)$/i.test(cleanPath)) {
          const safeName = path.basename(cleanPath);
          const assetPath = path.resolve(process.cwd(), 'hisaby', safeName);
          if (fs.existsSync(assetPath)) {
            const ext = path.extname(safeName).toLowerCase();
            const mime =
              ext === '.js' ? 'application/javascript; charset=utf-8' :
              ext === '.css' ? 'text/css; charset=utf-8' :
              ext === '.webmanifest' || ext === '.json' ? 'application/manifest+json; charset=utf-8' :
              ext === '.png' ? 'image/png' :
              ext === '.webp' ? 'image/webp' :
              ext === '.svg' ? 'image/svg+xml' : 'image/jpeg';
            res.statusCode = 200;
            res.setHeader('Content-Type', mime);
            res.setHeader('Cache-Control', ext === '.js' || ext === '.css' ? 'no-cache' : 'public, max-age=3600');
            res.end(fs.readFileSync(assetPath));
            return;
          }
        }
        if (cleanPath === '/items') {
          const qs = (req.url || '').includes('?') ? (req.url || '').slice((req.url || '').indexOf('?')) : '';
          res.statusCode = 302;
          res.setHeader('Location', '/items/' + qs);
          res.end();
          return;
        }
        if (cleanPath === '/items/' || cleanPath === '/items/index.html') {
          const htmlPath = path.resolve(process.cwd(), 'items/index.html');
          if (fs.existsSync(htmlPath)) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache');
            res.end(fs.readFileSync(htmlPath, 'utf-8'));
            return;
          }
        }
        if (cleanPath.startsWith('/items/') && /\.(js|css|webmanifest|json|png|jpg|jpeg|webp|svg)$/i.test(cleanPath)) {
          const safeName = path.basename(cleanPath);
          const assetPath = path.resolve(process.cwd(), 'items', safeName);
          if (fs.existsSync(assetPath)) {
            const ext = path.extname(safeName).toLowerCase();
            const mime =
              ext === '.js' ? 'application/javascript; charset=utf-8' :
              ext === '.css' ? 'text/css; charset=utf-8' :
              ext === '.webmanifest' || ext === '.json' ? 'application/manifest+json; charset=utf-8' :
              ext === '.png' ? 'image/png' :
              ext === '.webp' ? 'image/webp' :
              ext === '.svg' ? 'image/svg+xml' : 'image/jpeg';
            res.statusCode = 200;
            res.setHeader('Content-Type', mime);
            res.setHeader('Cache-Control', safeName === 'sw.js' || ext === '.js' || ext === '.css' ? 'no-cache' : 'public, max-age=3600');
            res.end(fs.readFileSync(assetPath));
            return;
          }
        }
        if (cleanPath === '/drugs') {
          const qs = (req.url || '').includes('?') ? (req.url || '').slice((req.url || '').indexOf('?')) : '';
          res.statusCode = 302;
          res.setHeader('Location', '/drugs/' + qs);
          res.end();
          return;
        }
        if (cleanPath === '/drugs/' || cleanPath === '/drugs/index.html') {
          const htmlPath = path.resolve(process.cwd(), 'drugs/index.html');
          if (fs.existsSync(htmlPath)) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.setHeader('Cache-Control', 'no-cache');
            res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
            res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
            res.end(fs.readFileSync(htmlPath, 'utf-8'));
            return;
          }
        }
        if (cleanPath.startsWith('/drugs/') && /\.(js|css|webmanifest|json|png|jpg|jpeg|webp|svg|txt)$/i.test(cleanPath)) {
          const safeName = path.basename(cleanPath);
          const drugsDir = path.resolve(process.cwd(), 'drugs');
          const assetPath = path.resolve(drugsDir, safeName);
          if (assetPath.startsWith(drugsDir + path.sep) && fs.existsSync(assetPath)) {
            const ext = path.extname(safeName).toLowerCase();
            const mime =
              ext === '.js' ? 'application/javascript; charset=utf-8' :
              ext === '.css' ? 'text/css; charset=utf-8' :
              ext === '.webmanifest' || ext === '.json' ? 'application/manifest+json; charset=utf-8' :
              ext === '.txt' ? 'text/plain; charset=utf-8' :
              ext === '.png' ? 'image/png' :
              ext === '.webp' ? 'image/webp' :
              ext === '.svg' ? 'image/svg+xml' : 'image/jpeg';
            res.statusCode = 200;
            res.setHeader('Content-Type', mime);
            res.setHeader('Cache-Control', safeName === 'sw.js' || ext === '.js' || ext === '.css' ? 'no-cache' : 'public, max-age=3600');
            res.setHeader('X-Robots-Tag', 'noindex, nofollow');
            res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
            res.end(fs.readFileSync(assetPath));
            return;
          }
        }
        if (cleanPath.startsWith('/news/') && /\.(jpg|jpeg|png|webp|svg)$/i.test(cleanPath)) {
          const safeName = path.basename(cleanPath);
          const assetPath = path.resolve(process.cwd(), 'news', safeName);
          if (fs.existsSync(assetPath)) {
            const ext = path.extname(safeName).toLowerCase();
            const mime =
              ext === '.png' ? 'image/png' :
              ext === '.webp' ? 'image/webp' :
              ext === '.svg' ? 'image/svg+xml' : 'image/jpeg';
            res.statusCode = 200;
            res.setHeader('Content-Type', mime);
            res.setHeader('Cache-Control', 'public, max-age=3600');
            res.end(fs.readFileSync(assetPath));
            return;
          }
        }
        next();
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), staticTradingRoute()],
  define: {
    'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'production'),
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    strictPort: true,
  },
  build: {
    outDir: 'dist',
    minify: 'esbuild',
    rollupOptions: {
      input: {
        app: './src/main.tsx',
        social: './src/social/main.tsx',
      },
      output: {
        entryFileNames: 'assets/[name].js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]',
      },
    },
  },
});

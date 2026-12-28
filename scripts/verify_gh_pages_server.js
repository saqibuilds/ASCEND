const http = require('http');
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const BASE = '/ASCEND/';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.json': 'application/json; charset=utf-8'
};

function existsExactCase(relPath) {
  const parts = relPath.split('/').filter(Boolean);
  let cur = ROOT;
  for (const p of parts) {
    const entries = fs.readdirSync(cur);
    if (!entries.includes(p)) return false;
    cur = path.join(cur, p);
  }
  return fs.statSync(cur).isFile() ? cur : false;
}

// 1. Test sw.js under https://saqibuilds.github.io/ASCEND/ scope
async function testServiceWorker() {
  const swCode = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const handlers = {};
  const cachedUrls = [];

  const swCtx = vm.createContext({
    URL,
    console,
    Request: class MockRequest {
      constructor(url, opts) { this.url = url; this.opts = opts; }
    },
    caches: {
      open: async () => ({
        addAll: async (reqs) => {
          for (const r of reqs) {
            const u = typeof r === 'string' ? r : r.url;
            cachedUrls.push(u);
          }
        }
      }),
      keys: async () => ['old-cache-v0', 'ascend-pwa-v1.0.1'],
      delete: async () => true,
      match: async () => undefined
    },
    self: {
      location: { origin: 'https://saqibuilds.github.io' },
      registration: { scope: 'https://saqibuilds.github.io/ASCEND/' },
      addEventListener: (ev, fn) => { handlers[ev] = fn; },
      skipWaiting: () => Promise.resolve(),
      clients: { claim: () => Promise.resolve() }
    }
  });
  vm.runInContext(swCode, swCtx, { filename: 'sw.js' });

  let installPromise;
  handlers.install({ waitUntil: (p) => { installPromise = p; } });
  await installPromise;

  let activatePromise;
  handlers.activate({ waitUntil: (p) => { activatePromise = p; } });
  await activatePromise;

  console.log('=== SW INSTALL CACHE URLS (scope: /ASCEND/) ===');
  for (const u of cachedUrls) {
    if (!u.startsWith('https://saqibuilds.github.io/ASCEND/')) {
      throw new Error('SW cached URL outside /ASCEND/ scope: ' + u);
    }
    const rel = u.replace('https://saqibuilds.github.io/ASCEND/', '') || 'index.html';
    if (!existsExactCase(rel)) {
      throw new Error('SW cached asset missing on disk (case-sensitive): ' + rel);
    }
    console.log('  OK', u);
  }
  console.log(`SW verified: ${cachedUrls.length} assets cached under /ASCEND/`);
}

// 2. Spin up strict case-sensitive HTTP server mounted at /ASCEND/
function testLocalServer() {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      if (req.url === '/ASCEND') {
        res.writeHead(301, { Location: '/ASCEND/' });
        res.end();
        return;
      }
      if (!req.url.startsWith(BASE)) {
        res.writeHead(404);
        res.end('Not Found');
        return;
      }
      let rel = req.url.slice(BASE.length).split('?')[0];
      if (rel === '' || rel === '/') rel = 'index.html';
      const file = existsExactCase(rel);
      if (!file) {
        res.writeHead(404);
        res.end('404 Missing: ' + rel);
        return;
      }
      const ext = path.extname(file);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(file).pipe(res);
    });

    server.listen(0, '127.0.0.1', async () => {
      const { port } = server.address();
      const baseUrl = `http://127.0.0.1:${port}${BASE}`;
      const pathsToCheck = [
        '', 'index.html', 'manifest.webmanifest', 'sw.js', 'css/styles.css',
        'js/data.js', 'js/store.js', 'js/audio.js', 'js/charts.js', 'js/illustrations.js',
        'js/views/home.js', 'js/views/workout.js', 'js/views/wellness.js', 'js/views/progress.js', 'js/views/profile.js',
        'js/app.js',
        'icons/favicon.png', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'
      ];
      try {
        // Also test /ASCEND redirect
        const redir = await fetch(`http://127.0.0.1:${port}/ASCEND`, { redirect: 'manual' });
        if (redir.status !== 301 || redir.headers.get('location') !== '/ASCEND/') {
          throw new Error('Expected 301 redirect from /ASCEND to /ASCEND/');
        }
        console.log('\n=== LOCAL /ASCEND/ HTTP SERVER TEST ===');
        for (const p of pathsToCheck) {
          const r = await fetch(baseUrl + p);
          const buf = Buffer.from(await r.arrayBuffer());
          if (r.status !== 200 || buf.length === 0) {
            throw new Error(`Failed ${baseUrl + p}: HTTP ${r.status}`);
          }
          console.log(`  200 OK  /ASCEND/${p || '(index)'}  [${r.headers.get('content-type')}]  ${buf.length} B`);
        }
        // Validate manifest JSON fetched over HTTP
        const mfRes = await fetch(baseUrl + 'manifest.webmanifest');
        const mf = await mfRes.json();
        console.log('Manifest parsed OK:', { id: mf.id, start_url: mf.start_url, scope: mf.scope, icons: mf.icons.length });
        server.close(() => resolve());
      } catch (err) {
        server.close(() => reject(err));
      }
    });
  });
}

(async () => {
  await testServiceWorker();
  await testLocalServer();
  console.log('\nALL GITHUB PAGES /ASCEND/ VERIFICATIONS PASSED!');
})().catch((e) => {
  console.error('VERIFICATION FAILED:', e);
  process.exit(1);
});

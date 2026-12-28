/**
 * Builds a single self-contained offline HTML file (ASCEND-standalone.html)
 * with all CSS, JS, and PNG app icons inlined as base64.
 * Runs directly on Android Chrome or desktop with ZERO hosting required!
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');

const favB64 = fs.readFileSync(path.join(ROOT, 'icons/favicon.png')).toString('base64');
const touchB64 = fs.readFileSync(path.join(ROOT, 'icons/apple-touch-icon.png')).toString('base64');
const icon192B64 = fs.readFileSync(path.join(ROOT, 'icons/icon-192.png')).toString('base64');
const icon512B64 = fs.readFileSync(path.join(ROOT, 'icons/icon-512.png')).toString('base64');

const manifestObj = {
  name: 'ASCEND — Personal Fitness Companion',
  short_name: 'ASCEND',
  display: 'standalone',
  orientation: 'portrait',
  background_color: '#08080A',
  theme_color: '#08080A',
  icons: [
    { src: `data:image/png;base64,${icon192B64}`, sizes: '192x192', type: 'image/png' },
    { src: `data:image/png;base64,${icon512B64}`, sizes: '512x512', type: 'image/png' }
  ]
};
const manifestB64 = Buffer.from(JSON.stringify(manifestObj)).toString('base64');

const scripts = [
  'js/data.js',
  'js/store.js',
  'js/audio.js',
  'js/charts.js',
  'js/illustrations.js',
  'js/views/home.js',
  'js/views/workout.js',
  'js/views/wellness.js',
  'js/views/progress.js',
  'js/views/profile.js',
  'js/app.js'
];

const bundledJS = scripts
  .map((rel) => `/* --- ${rel} --- */\n` + fs.readFileSync(path.join(ROOT, rel), 'utf8'))
  .join('\n\n');

let out = html;
out = out.replace('<link rel="manifest" href="./manifest.webmanifest" />', `<link rel="manifest" href="data:application/manifest+json;base64,${manifestB64}" />`);
out = out.replace('<link rel="icon" type="image/png" href="./icons/favicon.png" />', `<link rel="icon" type="image/png" href="data:image/png;base64,${favB64}" />`);
out = out.replace('<link rel="apple-touch-icon" href="./icons/apple-touch-icon.png" />', `<link rel="apple-touch-icon" href="data:image/png;base64,${touchB64}" />`);
out = out.replace('<link rel="stylesheet" href="./css/styles.css" />', `<style>\n${css}\n</style>`);

const scriptTagBlock = scripts.map((s) => `  <script src="./${s}"></script>`).join('\n');
if (!out.includes(scriptTagBlock)) {
  // Flexible fallback replacement
  out = out.replace(/<!-- Core Scripts[\s\S]*?<\/body>/, `<script>\n${bundledJS}\n</script>\n</body>`);
} else {
  out = out.replace(scriptTagBlock, `<script>\n${bundledJS}\n</script>`);
}

const dest = path.join(ROOT, 'ASCEND-standalone.html');
fs.writeFileSync(dest, out, 'utf8');
const kb = Math.round(fs.statSync(dest).size / 1024);
console.log(`Built ${dest} (${kb} KB)`);

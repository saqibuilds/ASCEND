const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

function existsExact(relPath) {
  const clean = relPath.replace(/^\.\//, '');
  if (!clean) return { ok: true, dir: true };
  const parts = clean.split('/').filter(Boolean);
  let cur = root;
  for (const part of parts) {
    const entries = fs.readdirSync(cur);
    if (!entries.includes(part)) return { ok: false, missing: part, in: cur };
    cur = path.join(cur, part);
  }
  return { ok: true, isFile: fs.statSync(cur).isFile(), size: fs.statSync(cur).size };
}

let errors = 0;

// 1. Audit index.html
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const htmlRefs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
console.log('=== index.html references ===');
for (const r of htmlRefs) {
  const res = existsExact(r);
  console.log(`  ${res.ok ? 'OK' : 'MISSING'}  ${r} (${res.size ? res.size + ' B' : res.missing || 'dir'})`);
  if (!res.ok) errors++;
}

// 2. Audit manifest.webmanifest
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
console.log('\n=== manifest.webmanifest references ===');
console.log('  start_url:', manifest.start_url, '->', existsExact(manifest.start_url));
console.log('  scope:', manifest.scope);
for (const icon of manifest.icons) {
  const res = existsExact(icon.src);
  console.log(`  ${res.ok ? 'OK' : 'MISSING'}  ${icon.src} (${icon.sizes} ${icon.purpose})`);
  if (!res.ok) errors++;
}

// 3. Audit sw.js
const sw = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');
const swMatch = sw.match(/CORE_ASSETS\s*=\s*\[([\s\S]*?)\]/);
const swRefs = [...swMatch[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
console.log('\n=== sw.js CORE_ASSETS ===');
for (const r of swRefs) {
  const res = existsExact(r);
  console.log(`  ${res.ok ? 'OK' : 'MISSING'}  ${r}`);
  if (!res.ok) errors++;
}

// 4. Audit CSS external refs / syntax balance
const css = fs.readFileSync(path.join(root, 'css/styles.css'), 'utf8');
const cssRefs = [...css.matchAll(/url\(['"]?([^'")]+)['"]?\)|@import\s+['"]([^'"]+)['"]/g)].map((m) => m[1] || m[2]);
const openB = (css.match(/\{/g) || []).length;
const closeB = (css.match(/\}/g) || []).length;
console.log('\n=== css/styles.css ===');
console.log('  external refs:', cssRefs.length ? cssRefs : 'NONE');
console.log('  brace balance:', openB, 'open /', closeB, 'close', openB === closeB ? 'OK' : 'MISMATCH!');
if (openB !== closeB) errors++;

// 5. Check for accidental absolute / paths in js/
console.log('\n=== js/ hardcoded root-relative URLs ===');
function walkJs(dir) {
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (fs.statSync(full).isDirectory()) walkJs(full);
    else if (entry.endsWith('.js')) {
      const code = fs.readFileSync(full, 'utf8');
      const hits = [...code.matchAll(/fetch\(['"]([^'"]+)['"]\)|register\(['"]([^'"]+)['"]/g)].map((m) => m[1] || m[2]);
      if (hits.length) console.log(' ', path.relative(root, full), '->', hits);
    }
  }
}
walkJs(path.join(root, 'js'));

console.log('\nTOTAL AUDIT ERRORS:', errors);
process.exit(errors ? 1 : 0);

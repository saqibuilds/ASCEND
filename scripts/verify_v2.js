const fs = require('fs');
const path = require('path');
const http = require('http');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');

function existsExact(rel) {
  const clean = rel.replace(/^\.\//, '');
  if (!clean) return true;
  let cur = ROOT;
  for (const part of clean.split('/').filter(Boolean)) {
    if (!fs.readdirSync(cur).includes(part)) return false;
    cur = path.join(cur, part);
  }
  return fs.statSync(cur).isFile() ? cur : false;
}

// 1. Check index.html has NO download icon and exact 5 tabs
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const headerMatch = html.match(/<header[\s\S]*?<\/header>/);
if (headerMatch[0].includes('open-install') || headerMatch[0].includes('Install app')) {
  throw new Error('Download button still present in header!');
}
const navLabels = [...html.matchAll(/<button class="nav-item[\s\S]*?<span>([^<]+)<\/span>/g)].map((m) => m[1]);
if (navLabels.join(',') !== 'HOME,WORKOUT,ACTIVITY,PROGRESS,PROFILE') {
  throw new Error('Unexpected bottom nav tabs: ' + navLabels.join(','));
}
for (const ref of [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1])) {
  if (!existsExact(ref)) throw new Error('Missing index.html asset: ' + ref);
}
console.log('INDEX_HTML_OK: 5 tabs, no header download icon, all refs valid');

// 2. Check manifest & SW assets
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8'));
for (const ic of manifest.icons) {
  if (!existsExact(ic.src)) throw new Error('Missing manifest icon: ' + ic.src);
}
const swCode = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const swArr = [...swCode.match(/CORE_ASSETS\s*=\s*\[([\s\S]*?)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
for (const a of swArr) {
  if (!existsExact(a)) throw new Error('Missing SW asset: ' + a);
}
console.log('MANIFEST_AND_SW_ASSETS_OK:', swArr.length, 'assets');

// 3. CSS brace check
const css = fs.readFileSync(path.join(ROOT, 'css/styles.css'), 'utf8');
const o = (css.match(/\{/g) || []).length, c = (css.match(/\}/g) || []).length;
if (o !== c) throw new Error(`CSS brace mismatch: ${o} / ${c}`);
console.log('CSS_OK:', o, 'balanced rules');

// 4. Full runtime VM test (with v1 -> v2 migration!)
const mem = {
  ascend_saqib_state_v1: JSON.stringify({
    profile: { name: 'Saqib', height: "5'6\"", age: 20 },
    logs: [{ id: 'old1', date: '2026-12-27', title: 'Old Push Day', duration: 40, energy: 4 }],
    pushupTests: [{ id: 'pt1', date: '2026-12-27', variation: 'Standard Push-Ups', reps: 18 }]
  })
};
const els = {
  'app-main': { innerHTML: '' },
  'modal-root': { innerHTML: '' },
  'toast-root': { innerHTML: '' },
  'header-streak': { textContent: '' },
  'live-run-map': { innerHTML: '' },
  'rest-timer-slot': { innerHTML: '' },
  'session-elapsed': { textContent: '' },
  'saved-run-map': { innerHTML: '' }
};
const docL = {}, winL = {};
const ctx = vm.createContext({
  console, Math, Date, JSON, Number, String, Array, Object, Set, Map, RegExp, parseInt, isNaN, isFinite,
  URL,
  setTimeout: () => 1, clearTimeout: () => {}, setInterval: () => 1, clearInterval: () => {},
  localStorage: { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: (k) => { delete mem[k]; } },
  navigator: { onLine: false, serviceWorker: { register: (u, opt) => { console.log('SW_REG_OK:', u, JSON.stringify(opt)); return Promise.resolve(); } } },
  location: { protocol: 'https:', hostname: 'saqibuilds.github.io', pathname: '/ASCEND/' },
  scrollTo: () => {},
  document: {
    documentElement: { setAttribute() {} },
    getElementById: (id) => els[id] || null,
    querySelector: () => ({ content: '' }),
    querySelectorAll: () => [],
    addEventListener: (e, f) => { (docL[e] = docL[e] || []).push(f); }
  },
  addEventListener: (e, f) => { (winL[e] = winL[e] || []).push(f); },
  ASCEND: {}
});
ctx.window = ctx;

for (const f of ['js/data.js', 'js/store.js', 'js/audio.js', 'js/charts.js', 'js/illustrations.js', 'js/running.js', 'js/views/home.js', 'js/views/workout.js', 'js/views/activity.js', 'js/views/progress.js', 'js/views/profile.js', 'js/app.js']) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
}
(winL.load || []).forEach((f) => f());

const A = ctx.ASCEND;

// Verify v1 -> v2 migration preserved old log & pushup record!
if (A.store.get().logs.length !== 1 || A.store.get().logs[0].title !== 'Old Push Day') {
  throw new Error('v1->v2 log migration failed!');
}
if (A.store.getPushupStats().bestSet !== 18) {
  throw new Error('v1->v2 push-up migration failed!');
}
if (A.store.get().profile.weight !== '50–51 kg') {
  throw new Error('Default weight 50-51 kg missing!');
}
console.log('MIGRATION_V1_TO_V2_OK');

// Verify NO pull-ups anywhere in exercises!
if (A.data.exercises.some((e) => e.name.toLowerCase().includes('pull-up'))) {
  throw new Error('Found pull-up in exercise list!');
}
// Verify exact 6 categories and key exercises
const cats = A.data.categories.join(',');
if (cats !== 'Chest,Shoulders,Back,Biceps & Triceps,Legs,Core') {
  throw new Error('Unexpected categories: ' + cats);
}
for (const name of ['Hammer Curls', 'Dumbbell Squeeze Press', 'Dumbbell Front Raises', 'Leg Raises', 'Mountain Climbers', 'Concentration Curls']) {
  if (!A.data.exercises.some((e) => e.name === name)) throw new Error('Missing exercise: ' + name);
}
// Verify every exercise has valid 4-phase SVG demo (play, start, mid, finish)
for (const ex of A.data.exercises) {
  for (const ph of ['play', 'start', 'mid', 'finish']) {
    const svg = A.illustrate(ex.illus, ph);
    if (!svg.startsWith('<svg')) throw new Error(`Bad SVG for ${ex.id} (${ph})`);
  }
}
console.log('EXERCISES_AND_3PHASE_DEMOS_OK:', A.data.exercises.length, 'exercises × 4 modes');

// Verify Home wording
const homeHtml = els['app-main'].innerHTML;
if (!homeHtml.includes('HELLO, SAQIB.') || !homeHtml.includes('BUILD YOUR STRENGTH. OWN YOUR PROGRESS.') || !homeHtml.includes('est.')) {
  throw new Error('Home required copy missing!');
}
console.log('HOME_COPY_OK');

// Test click flows across all 5 tabs & activity modes
function click(attrs) {
  const t = { dataset: attrs, closest: (sel) => (sel === '[data-nav]' && attrs.nav) || (sel === '[data-action]' && attrs.action) ? t : null };
  (docL.click || []).forEach((f) => f({ target: t }));
}
for (const tab of ['workout', 'activity', 'progress', 'profile', 'home']) {
  click({ nav: tab });
  if (!els['app-main'].innerHTML || els['app-main'].innerHTML.length < 300) throw new Error('Tab failed: ' + tab);
}
// Test Running GPS route fallback
click({ action: 'jump-activity', sub: 'running' });
if (!els['app-main'].innerHTML.includes('START RUN')) throw new Error('Running Start button missing');
const routeSvg = A.running.svgRouteFallback([
  { lat: 33.6844, lng: 73.0479 }, { lat: 33.6855, lng: 73.0491 }, { lat: 33.6869, lng: 73.0502 }
]);
if (!routeSvg.includes('<path')) throw new Error('SVG route fallback missing polyline');
// Test Walking sync & kcal estimate
A.store.setWalkingSteps(A.store.todayISO(), 6200, 'manual');
const wk = A.store.getWalkingForDate(A.store.todayISO());
if (wk.steps !== 6200 || wk.distanceKm <= 0 || wk.caloriesEst <= 0) throw new Error('Walking calc failed');
// Test Profile sub-modals (Routine, Nutrition, Wellness)
click({ nav: 'profile' });
click({ action: 'open-nutrition' });
for (const food of ['Eggs', 'Daal', 'Chana', 'Milk', 'Yogurt', 'Chicken', 'Rice', 'Roti', 'Fruits', 'Vegetables']) {
  if (!els['modal-root'].innerHTML.includes(food)) throw new Error('Missing food: ' + food);
}
click({ action: 'open-wellness' });
if (!els['modal-root'].innerHTML.includes('Natural Jaw Anatomy')) throw new Error('Wellness facts missing');
click({ action: 'open-routine' });
if (!els['modal-root'].innerHTML.includes('Weekday')) throw new Error('Routine modal missing');
click({ action: 'close-modal' });
console.log('ALL_FLOWS_OK: Walking, Running fallback, Nutrition, Wellness, Routine');

// 5. Strict case-sensitive HTTP check at /ASCEND/
const MIME = { '.html': 'text/html', '.css': 'text/css', '.js': 'application/javascript', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  if (!req.url.startsWith('/ASCEND/')) { res.writeHead(404); res.end(); return; }
  let rel = req.url.slice('/ASCEND/'.length).split('?')[0] || 'index.html';
  const file = existsExact(rel);
  if (!file) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
server.listen(0, '127.0.0.1', async () => {
  const { port } = server.address();
  try {
    for (const a of swArr) {
      const p = a.replace(/^\.\//, '');
      const r = await fetch(`http://127.0.0.1:${port}/ASCEND/${p}`);
      if (r.status !== 200) throw new Error(`HTTP ${r.status} on /ASCEND/${p}`);
    }
    console.log(`HTTP_SERVER_ASCEND_OK: ${swArr.length}/${swArr.length} assets returned 200 OK`);
    server.close();
  } catch (e) {
    server.close();
    console.error(e);
    process.exit(1);
  }
});

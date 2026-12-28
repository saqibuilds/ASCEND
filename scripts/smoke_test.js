const fs = require('fs');
const vm = require('vm');
const path = require('path');

const root = path.resolve(__dirname, '..');
const mem = {};
const ctx = vm.createContext({
  console, Math, Date, JSON, Number, String, Array, Object, Set, Map, RegExp, parseInt, isNaN,
  localStorage: {
    getItem: (k) => mem[k] || null,
    setItem: (k, v) => { mem[k] = String(v); },
    removeItem: (k) => { delete mem[k]; }
  },
  navigator: {},
  document: { documentElement: { setAttribute() {} }, querySelector() { return null; } },
  ASCEND: {}
});
ctx.window = ctx;

const files = [
  'js/data.js', 'js/store.js', 'js/audio.js', 'js/charts.js', 'js/illustrations.js',
  'js/views/home.js', 'js/views/workout.js', 'js/views/wellness.js', 'js/views/progress.js', 'js/views/profile.js'
];
for (const f of files) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
}

const A = ctx.ASCEND;

// Home hero
const homeHtml = A.views.home();
if (!homeHtml.includes('HELLO, SAQIB.') || !homeHtml.includes('START WORKOUT')) {
  throw new Error('Home hero missing');
}
if (!homeHtml.includes('Your journey. Your discipline. Your progress.')) {
  throw new Error('Tagline missing');
}

// All 7 program days render + illustrations valid
for (let d = 1; d <= 7; d++) {
  A.workoutState.subTab = 'program';
  A.workoutState.selectedDay = d;
  const h = A.views.workout();
  if (!h.includes('Day ' + d)) throw new Error('Day ' + d + ' failed');
  const prog = A.store.getProgramDay(d);
  for (const ex of prog.exercises) {
    const svg = A.illustrate(ex.illus);
    if (!svg.startsWith('<svg')) throw new Error('Invalid svg for ' + ex.id);
  }
}

// Expand exercise
A.workoutState.selectedDay = 1;
A.workoutState.expandedEx = 'd1_std_pu';
if (!A.views.workout().includes('Muscles targeted:')) throw new Error('Expanded exercise failed');

// Push-Up Lab
A.workoutState.subTab = 'pushups';
const puH = A.views.workout();
if (A.data.pushupLab.length !== 8 || !puH.includes('Diamond Push-Ups') || !puH.includes('Pike Push-Ups')) {
  throw new Error('Push-up lab failed');
}

// 5 kg DB Library
A.workoutState.subTab = 'library';
const dbH = A.views.workout();
if (A.data.dbLibrary.length < 18 || !dbH.includes('Fixed-Weight 5 kg Mastery')) {
  throw new Error('DB library failed');
}

// Physique Focus Plans
A.workoutState.subTab = 'physique';
const phH = A.views.workout();
if (A.data.physiquePlans.length !== 6 || !phH.includes('Chest Development')) {
  throw new Error('Physique plans failed');
}

// Wellness tabs
for (const t of ['habits', 'jawline', 'eyes']) {
  A.wellnessState.subTab = t;
  const wH = A.views.wellness();
  if (wH.length < 200) throw new Error('Wellness ' + t + ' too short');
}
if (!A.views.wellness().includes('Hunter Eyes')) throw new Error('Hunter eyes note missing');

// Progress logs, streak, PR & ranges
A.store.update((s) => {
  s.logs.push({ id: 't1', date: A.store.todayISO(), programDay: 1, title: 'Chest, Shoulders & Triceps', kind: 'strength', muscles: ['Chest', 'Shoulders', 'Arms'], duration: 42, pushups: 45, energy: 4, recovery: 4, notes: 'Solid form!' });
  s.logs.push({ id: 't2', date: A.store.isoOffset(1), programDay: 2, title: 'Back & Biceps', kind: 'strength', muscles: ['Back', 'Arms'], duration: 38, pushups: 0, energy: 5, recovery: 4, notes: 'Great squeeze' });
  s.pushupTests.push({ id: 'pu2', date: A.store.todayISO(), variation: 'Standard Push-Ups', reps: 20, note: 'Clean PR' });
});
if (A.store.getCurrentStreak() !== 2) throw new Error('Streak expected 2, got ' + A.store.getCurrentStreak());
if (A.store.getPushupPR() !== 20) throw new Error('PR expected 20');
for (const r of [7, 30, 90]) {
  A.progressState.range = r;
  if (!A.views.progress().includes('Strength & Consistency Report')) throw new Error('Progress ' + r + ' failed');
}

// Profile & export/import roundtrip
const profH = A.views.profile();
if (!profH.includes('Saqib') || !profH.includes('Customize Weekly Schedule')) throw new Error('Profile failed');
const exported = A.store.exportJSON();
A.store.resetAll();
if (A.store.get().logs.length !== 0) throw new Error('Reset failed');
A.store.importJSON(exported);
if (A.store.get().logs.length !== 2) throw new Error('Import roundtrip failed');

// Verify standalone has zero unresolved relative href/src links
const standalone = fs.readFileSync(path.join(root, 'ASCEND-standalone.html'), 'utf8');
if (standalone.includes('href="./') || standalone.includes('src="./')) {
  throw new Error('Unresolved relative asset in standalone!');
}

// Verify all 10 Pakistani food options
for (const food of ['Eggs', 'Daal', 'Chana', 'Milk', 'Yogurt', 'Chicken', 'Rice', 'Roti', 'Seasonal Fruits', 'Vegetables']) {
  if (!A.data.foods.some((f) => f.name.includes(food))) throw new Error('Missing food: ' + food);
}

console.log('ALL SMOKE TESTS PASSED SUCCESSFULLY!');
console.log('Standalone size:', Math.round(standalone.length / 1024), 'KB');
console.log('Program days:', A.data.program.length, '| Push-up variations:', A.data.pushupLab.length, '| DB exercises:', A.data.dbLibrary.length, '| Physique plans:', A.data.physiquePlans.length, '| Foods:', A.data.foods.length);

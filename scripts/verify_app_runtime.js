const fs = require('fs');
const vm = require('vm');
const path = require('path');

const root = path.resolve(__dirname, '..');

// Build a lightweight DOM + browser mock to execute ALL 11 scripts including js/app.js
const listeners = {};
const docListeners = {};
const mem = {};
const storageMock = {
  getItem: (k) => (k in mem ? mem[k] : null),
  setItem: (k, v) => { mem[k] = String(v); },
  removeItem: (k) => { delete mem[k]; }
};

const els = {
  'app-main': { innerHTML: '', querySelectorAll: () => [] },
  'modal-root': { innerHTML: '' },
  'toast-root': { innerHTML: '' },
  'header-streak': { textContent: '' },
  'rest-timer-slot': { innerHTML: '' },
  'session-elapsed': { textContent: '' },
  'eye-timer-display': { textContent: '' }
};

const navButtons = ['home', 'workout', 'wellness', 'progress', 'profile'].map((nav) => ({
  dataset: { nav },
  classList: {
    _s: new Set(),
    toggle(c, on) { if (on) this._s.add(c); else this._s.delete(c); },
    contains(c) { return this._s.has(c); }
  }
}));

const metaTheme = { content: '#08080a' };

const ctx = vm.createContext({
  console, Math, Date, JSON, Number, String, Array, Object, Set, Map, RegExp, parseInt, isNaN,
  setTimeout: () => 1,
  clearTimeout: () => {},
  setInterval: () => 1,
  clearInterval: () => {},
  sessionStorage: { getItem: () => null, setItem: () => {} },
  localStorage: storageMock,
  navigator: {
    serviceWorker: {
      register: (url, opts) => {
        console.log('SW_REGISTER:', url, JSON.stringify(opts || {}));
        return Promise.resolve({ scope: 'https://saqibuilds.github.io/ASCEND/' });
      }
    }
  },
  location: {
    protocol: 'https:',
    hostname: 'saqibuilds.github.io',
    pathname: '/ASCEND/',
    href: 'https://saqibuilds.github.io/ASCEND/'
  },
  document: {
    documentElement: { attrs: {}, setAttribute(k, v) { this.attrs[k] = v; } },
    getElementById: (id) => els[id] || null,
    querySelector: (sel) => (sel === 'meta[name="theme-color"]' ? metaTheme : null),
    querySelectorAll: (sel) => (sel === '.bottom-nav .nav-item' ? navButtons : []),
    addEventListener: (ev, fn) => { (docListeners[ev] = docListeners[ev] || []).push(fn); }
  },
  window: null,
  scrollTo: () => {},
  addEventListener: (ev, fn) => { (listeners[ev] = listeners[ev] || []).push(fn); },
  ASCEND: {}
});
ctx.window = ctx;

const scripts = [
  'js/data.js', 'js/store.js', 'js/audio.js', 'js/charts.js', 'js/illustrations.js',
  'js/views/home.js', 'js/views/workout.js', 'js/views/wellness.js', 'js/views/progress.js', 'js/views/profile.js',
  'js/app.js'
];

for (const f of scripts) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
}

// Fire window 'load' event to trigger SW registration
(listeners.load || []).forEach((fn) => fn());

// Verify Home booted cleanly
if (!els['app-main'].innerHTML.includes('HELLO, SAQIB.')) {
  throw new Error('Home did not render on boot!');
}
console.log('BOOT_HOME_OK, theme:', ctx.document.documentElement.attrs['data-theme'], 'streakChip:', els['header-streak'].textContent);

// Simulate clicking each bottom nav tab
function clickTarget(attrs) {
  const target = {
    dataset: attrs,
    closest(sel) {
      if (sel === '[data-nav]' && attrs.nav) return target;
      if (sel === '[data-action]' && attrs.action) return target;
      return null;
    }
  };
  (docListeners.click || []).forEach((fn) => fn({ target }));
}

for (const tab of ['workout', 'wellness', 'progress', 'profile', 'home']) {
  clickTarget({ nav: tab });
  if (!els['app-main'].innerHTML || els['app-main'].innerHTML.length < 300) {
    throw new Error('Tab failed to render: ' + tab);
  }
}
console.log('ALL_5_TABS_OK');

// Simulate starting a workout, toggling a set (triggers rest timer), and minimizing
clickTarget({ action: 'start-workout', day: '1' });
if (!els['modal-root'].innerHTML.includes('COMPLETE & LOG SESSION')) {
  throw new Error('Active workout modal failed!');
}
clickTarget({ action: 'toggle-set', ei: '0', si: '0' });
if (!els['rest-timer-slot'].innerHTML.includes('REST TIMER')) {
  throw new Error('Rest timer did not start on set completion!');
}
clickTarget({ action: 'rest-adjust', d: '15' });
clickTarget({ action: 'rest-skip' });
clickTarget({ action: 'close-modal' });
console.log('WORKOUT_AND_REST_TIMER_OK');

// Verify active session persisted in localStorage
const saved = JSON.parse(mem['ascend_saqib_state_v1']);
if (!saved.activeSession || !saved.activeSession.exercises[0].sets[0].done) {
  throw new Error('Active session did not persist!');
}
console.log('LOCALSTORAGE_PERSIST_OK');

// Simulate opening Push-Up Lab, DB library, Physique, Routine, Nutrition
clickTarget({ action: 'jump-workout-tab', sub: 'pushups' });
if (!els['app-main'].innerHTML.includes('Max-Rep Test Tracker')) throw new Error('Push-Up Lab failed');
clickTarget({ action: 'jump-workout-tab', sub: 'library' });
if (!els['app-main'].innerHTML.includes('5 Progressive Overload Levers')) throw new Error('DB Library failed');
clickTarget({ action: 'jump-workout-tab', sub: 'physique' });
if (!els['app-main'].innerHTML.includes('Chest Development')) throw new Error('Physique failed');
clickTarget({ action: 'open-routine' });
if (!els['modal-root'].innerHTML.includes('Uni Weekday')) throw new Error('Routine modal failed');
clickTarget({ action: 'open-nutrition' });
if (!els['modal-root'].innerHTML.includes('Affordable Pakistani Food Options')) throw new Error('Nutrition modal failed');
clickTarget({ action: 'close-modal' });
console.log('ALL_MODALS_AND_SUBTABS_OK');

// Verify Progress charts with SVG
clickTarget({ nav: 'progress' });
if (!els['app-main'].innerHTML.includes('<svg')) throw new Error('Progress charts missing SVG');
clickTarget({ action: 'progress-range', range: '90' });
console.log('PROGRESS_CHARTS_OK');

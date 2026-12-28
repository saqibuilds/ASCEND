/* =========================================================
   ASCEND — Persistent State Store (localStorage)
   Handles workouts, Push-Up Lab tests, wellness habits,
   daily routine, active session state, and settings.
   ========================================================= */

window.ASCEND = window.ASCEND || {};

(function () {
  const KEY = 'ascend_saqib_state_v1';

  function todayISO() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function isoOffset(daysAgo) {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function getDefaultState() {
    const today = todayISO();
    return {
      version: 1,
      profile: { ...ASCEND.data.profileDefaults },
      settings: {
        theme: 'lime', // 'lime' | 'emerald' | 'slate'
        difficulty: 'balanced', // 'foundation' | 'balanced' | 'progressive'
        reminderEnabled: false,
        reminderTime: '17:30',
        sound: true,
        vibration: true,
        installDismissed: false,
        // Maps weekday index (0=Sun..6=Sat) -> program day (1..7)
        scheduleMap: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 0: 7 }
      },
      // Completed workout logs
      logs: [],
      // Push-Up Lab max-rep tests (seeded gently with stated 15-20 baseline so user can compare over time)
      pushupTests: [
        {
          id: 'baseline_pu',
          date: today,
          variation: 'Standard Push-Ups',
          reps: 17,
          note: 'Initial profile baseline (15–20 estimated range) — log a live test anytime!'
        }
      ],
      // In-progress active workout session (survives page refresh!)
      activeSession: null,
      // Face & Wellness daily checks keyed by ISO date
      wellnessChecks: {},
      // Hydration glasses per day
      hydration: {},
      // Daily Routine (editable copy of templates)
      routineMode: 'weekday',
      routines: {
        weekday: ASCEND.data.routineTemplates.weekday.map((x) => ({ ...x })),
        weekend: ASCEND.data.routineTemplates.weekend.map((x) => ({ ...x }))
      },
      routineDone: {}, // { '2026-12-28': { r1: true } }
      // Manual custom PR overrides (optional)
      customPRs: {}
    };
  }

  let state = null;
  const listeners = new Set();

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const def = getDefaultState();
        state = {
          ...def,
          ...parsed,
          profile: { ...def.profile, ...(parsed.profile || {}) },
          settings: { ...def.settings, ...(parsed.settings || {}), scheduleMap: { ...def.settings.scheduleMap, ...(parsed.settings?.scheduleMap || {}) } },
          routines: parsed.routines && parsed.routines.weekday ? parsed.routines : def.routines
        };
      } else {
        state = getDefaultState();
        save();
      }
    } catch (_) {
      state = getDefaultState();
    }
    return state;
  }

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch (_) {}
    listeners.forEach((fn) => fn(state));
  }

  ASCEND.store = {
    todayISO,
    isoOffset,

    get() {
      if (!state) load();
      return state;
    },

    update(mutator) {
      if (!state) load();
      mutator(state);
      save();
      return state;
    },

    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },

    getTodayProgramDay() {
      const s = this.get();
      const dow = new Date().getDay(); // 0=Sun..6=Sat
      const dayNum = s.settings.scheduleMap[dow] || 1;
      return ASCEND.data.program.find((p) => p.day === dayNum) || ASCEND.data.program[0];
    },

    getProgramDay(dayNum) {
      return ASCEND.data.program.find((p) => p.day === Number(dayNum)) || ASCEND.data.program[0];
    },

    getNextScheduledDay() {
      const s = this.get();
      const todayDow = new Date().getDay();
      for (let i = 1; i <= 7; i++) {
        const dow = (todayDow + i) % 7;
        const pDay = this.getProgramDay(s.settings.scheduleMap[dow]);
        if (pDay.type === 'strength' || pDay.type === 'recovery') return pDay;
      }
      return ASCEND.data.program[0];
    },

    getCurrentStreak() {
      const s = this.get();
      const trainedDates = new Set(s.logs.map((l) => l.date));
      if (trainedDates.size === 0) return 0;
      let streak = 0;
      let cursor = new Date();
      // If nothing logged today yet, check from yesterday so streak isn't prematurely zeroed mid-day
      if (!trainedDates.has(todayISO())) {
        cursor.setDate(cursor.getDate() - 1);
      }
      while (true) {
        const y = cursor.getFullYear();
        const m = String(cursor.getMonth() + 1).padStart(2, '0');
        const d = String(cursor.getDate()).padStart(2, '0');
        const iso = `${y}-${m}-${d}`;
        if (trainedDates.has(iso)) {
          streak++;
          cursor.setDate(cursor.getDate() - 1);
        } else {
          break;
        }
      }
      return streak;
    },

    getBestStreak() {
      const s = this.get();
      const dates = Array.from(new Set(s.logs.map((l) => l.date))).sort();
      if (dates.length === 0) return 0;
      let best = 1, cur = 1;
      for (let i = 1; i < dates.length; i++) {
        const prev = new Date(dates[i - 1] + 'T00:00:00');
        const next = new Date(dates[i] + 'T00:00:00');
        const diff = Math.round((next - prev) / 86400000);
        if (diff === 1) {
          cur++;
          if (cur > best) best = cur;
        } else if (diff > 1) {
          cur = 1;
        }
      }
      return best;
    },

    getWeeklyCompletion() {
      const s = this.get();
      const now = new Date();
      // Mon-based current week
      const dow = now.getDay();
      const diffToMon = dow === 0 ? 6 : dow - 1;
      const mon = new Date(now);
      mon.setDate(now.getDate() - diffToMon);
      const days = [];
      let completedCount = 0;
      let targetCount = 0;

      for (let i = 0; i < 7; i++) {
        const d = new Date(mon);
        d.setDate(mon.getDate() + i);
        const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const progDay = this.getProgramDay(s.settings.scheduleMap[d.getDay()]);
        const done = s.logs.some((l) => l.date === iso);
        if (progDay.type === 'strength' || progDay.type === 'recovery') targetCount++;
        if (done && progDay.type !== 'rest') completedCount++;
        days.push({
          iso,
          label: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
          isToday: iso === todayISO(),
          done,
          programDay: progDay
        });
      }
      const pct = targetCount > 0 ? Math.round((completedCount / targetCount) * 100) : 0;
      return { days, completedCount, targetCount, pct: Math.min(100, pct) };
    },

    getMuscleBalance(daysRange = 30) {
      const s = this.get();
      const cutoff = isoOffset(daysRange - 1);
      const counts = { Chest: 0, Shoulders: 0, Back: 0, Arms: 0, Legs: 0, Core: 0 };
      s.logs.forEach((log) => {
        if (log.date < cutoff) return;
        const p = this.getProgramDay(log.programDay);
        if (log.muscles && log.muscles.length) {
          log.muscles.forEach((m) => { if (counts[m] !== undefined) counts[m] += 1; });
        } else if (p && p.muscles) {
          p.muscles.forEach((m) => {
            if (counts[m] !== undefined) counts[m] += 1;
            if (m === 'Arms') counts.Arms += 0;
          });
        }
      });
      return counts;
    },

    getPushupPR() {
      const s = this.get();
      if (!s.pushupTests || s.pushupTests.length === 0) return 0;
      return Math.max(...s.pushupTests.map((t) => Number(t.reps) || 0));
    },

    exportJSON() {
      return JSON.stringify(this.get(), null, 2);
    },

    importJSON(raw) {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !parsed.settings) {
        throw new Error('Invalid ASCEND backup file.');
      }
      const def = getDefaultState();
      state = { ...def, ...parsed };
      save();
    },

    resetAll() {
      state = getDefaultState();
      save();
    }
  };
})();

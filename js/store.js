/* =========================================================
   ASCEND 2.0 — Persistent State Store (localStorage)
   Cleanly migrates existing v1 records into v2 schema.
   ========================================================= */

window.ASCEND = window.ASCEND || {};

(function () {
  const KEY_V2 = 'ascend_saqib_state_v2';
  const KEY_V1 = 'ascend_saqib_state_v1';

  function todayISO() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function isoOffset(daysAgo) {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function getDefaultState() {
    return {
      version: 2,
      profile: { ...ASCEND.data.profileDefaults },
      settings: {
        theme: 'lime',
        difficulty: 'balanced',
        reminderEnabled: false,
        reminderTime: '17:30',
        sound: true,
        vibration: true,
        dailyStepGoal: 8000,
        strideMeters: 0.72,
        scheduleMap: { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 0: 7 }
      },
      // Strength & recovery workout history
      logs: [],
      // Intelligent push-up progression log (no forced daily max tests)
      pushupSessions: [
        { id: 'pu_init', date: todayISO(), variation: 'Standard Push-Ups', sets: [15, 13, 12], bestSet: 15, totalReps: 40, note: 'Starting target built from 15–20 capacity' }
      ],
      // Dedicated 5 kg dumbbell progression logs keyed by exercise id
      dbLogs: {}, // { ex_hammer: [{ date, sets:[12,12,12], total:36, best:12 }] }
      // Walking logs keyed by ISO date { steps, distanceKm, activeMin, caloriesEst, source }
      walkingLogs: {},
      // Saved GPS runs (strictly local!)
      runs: [],
      // Active workout session (persists across reloads)
      activeSession: null,
      // Face & Wellness (simplified)
      wellnessChecks: {},
      hydration: {},
      // Daily Routine
      routineMode: 'weekday',
      routines: {
        weekday: ASCEND.data.routineTemplates.weekday.map((x) => ({ ...x })),
        weekend: ASCEND.data.routineTemplates.weekend.map((x) => ({ ...x }))
      },
      routineDone: {}
    };
  }

  let state = null;
  const listeners = new Set();

  function migrateFromV1(v1) {
    const def = getDefaultState();
    const migrated = {
      ...def,
      profile: { ...def.profile, ...(v1.profile || {}), weight: v1.profile?.weight || '50–51 kg' },
      settings: { ...def.settings, ...(v1.settings || {}), scheduleMap: { ...def.settings.scheduleMap, ...(v1.settings?.scheduleMap || {}) } },
      logs: Array.isArray(v1.logs) ? v1.logs : [],
      wellnessChecks: v1.wellnessChecks || {},
      hydration: v1.hydration || {},
      routines: v1.routines?.weekday ? v1.routines : def.routines,
      routineDone: v1.routineDone || {}
    };
    if (Array.isArray(v1.pushupTests) && v1.pushupTests.length) {
      migrated.pushupSessions = v1.pushupTests.map((t) => ({
        id: t.id || ('pu_' + Date.now()),
        date: t.date || todayISO(),
        variation: t.variation || 'Standard Push-Ups',
        sets: [Number(t.reps) || 15],
        bestSet: Number(t.reps) || 15,
        totalReps: Number(t.reps) || 15,
        note: t.note || 'Migrated from v1'
      }));
    }
    return migrated;
  }

  function load() {
    try {
      const rawV2 = localStorage.getItem(KEY_V2);
      if (rawV2) {
        const parsed = JSON.parse(rawV2);
        const def = getDefaultState();
        state = {
          ...def,
          ...parsed,
          profile: { ...def.profile, ...(parsed.profile || {}) },
          settings: { ...def.settings, ...(parsed.settings || {}), scheduleMap: { ...def.settings.scheduleMap, ...(parsed.settings?.scheduleMap || {}) } },
          walkingLogs: parsed.walkingLogs || {},
          runs: Array.isArray(parsed.runs) ? parsed.runs : [],
          dbLogs: parsed.dbLogs || {},
          pushupSessions: Array.isArray(parsed.pushupSessions) ? parsed.pushupSessions : def.pushupSessions
        };
      } else {
        const rawV1 = localStorage.getItem(KEY_V1);
        state = rawV1 ? migrateFromV1(JSON.parse(rawV1)) : getDefaultState();
        save();
      }
    } catch (_) {
      state = getDefaultState();
    }
    return state;
  }

  function save() {
    try { localStorage.setItem(KEY_V2, JSON.stringify(state)); } catch (_) {}
    listeners.forEach((fn) => fn(state));
  }

  function parseWeightKg(str) {
    const m = String(str || '').match(/(\d+(?:\.\d+)?)/);
    return m ? Number(m[1]) : 51;
  }

  ASCEND.store = {
    todayISO,
    isoOffset,
    get() { if (!state) load(); return state; },
    update(mutator) { if (!state) load(); mutator(state); save(); return state; },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },

    getExercise(id) {
      return ASCEND.data.exercises.find((e) => e.id === id) || null;
    },

    getProgramDay(num) {
      return ASCEND.data.program.find((p) => p.day === Number(num)) || ASCEND.data.program[0];
    },

    getTodayProgramDay() {
      const dow = new Date().getDay();
      return this.getProgramDay(this.get().settings.scheduleMap[dow] || 1);
    },

    getCurrentStreak() {
      const s = this.get();
      const active = new Set([
        ...s.logs.map((l) => l.date),
        ...s.runs.map((r) => r.date),
        ...Object.entries(s.walkingLogs).filter(([, w]) => (w.steps || 0) >= 3000).map(([d]) => d)
      ]);
      if (active.size === 0) return 0;
      let streak = 0;
      const c = new Date();
      if (!active.has(todayISO())) c.setDate(c.getDate() - 1);
      while (true) {
        const iso = `${c.getFullYear()}-${String(c.getMonth() + 1).padStart(2, '0')}-${String(c.getDate()).padStart(2, '0')}`;
        if (active.has(iso)) { streak++; c.setDate(c.getDate() - 1); } else break;
      }
      return streak;
    },

    getBestStreak() {
      const s = this.get();
      const dates = Array.from(new Set([...s.logs.map((l) => l.date), ...s.runs.map((r) => r.date)])).sort();
      if (!dates.length) return 0;
      let best = 1, cur = 1;
      for (let i = 1; i < dates.length; i++) {
        const diff = Math.round((new Date(dates[i] + 'T00:00:00') - new Date(dates[i - 1] + 'T00:00:00')) / 86400000);
        if (diff === 1) { cur++; if (cur > best) best = cur; } else if (diff > 1) cur = 1;
      }
      return best;
    },

    /* Walking helpers (clearly distinguishes measured steps vs estimates) */
    getWalkingForDate(iso) {
      const s = this.get();
      const entry = s.walkingLogs[iso] || { steps: 0, source: 'none' };
      const steps = Math.max(0, Number(entry.steps) || 0);
      const stride = Number(s.settings.strideMeters) || 0.72;
      const distanceKm = Number(((steps * stride) / 1000).toFixed(2));
      const activeMin = Math.round(steps / 100);
      const wt = parseWeightKg(s.profile.weight);
      const caloriesEst = Math.round(distanceKm * wt * 0.72); // conservative walk estimate
      return { steps, distanceKm, activeMin, caloriesEst, source: entry.source || 'none' };
    },

    setWalkingSteps(iso, steps, source = 'manual') {
      const clean = Math.max(0, Math.min(100000, Math.round(Number(steps) || 0)));
      this.update((s) => {
        s.walkingLogs[iso] = { steps: clean, source, updatedAt: Date.now() };
      });
    },

    addWalkingSteps(iso, delta, source = 'sensor-foreground') {
      const cur = this.get().walkingLogs[iso]?.steps || 0;
      this.setWalkingSteps(iso, cur + delta, source);
    },

    /* Intelligent Push-Up Progression Engine (gradual, safe, realistic) */
    getPushupStats() {
      const sessions = [...this.get().pushupSessions].sort((a, b) => a.date.localeCompare(b.date));
      const totalReps = sessions.reduce((a, x) => a + (Number(x.totalReps) || 0), 0);
      const bestSet = sessions.length ? Math.max(...sessions.map((x) => Number(x.bestSet) || 0)) : 0;

      const last7Cut = isoOffset(6);
      const prev7Cut = isoOffset(13);
      const thisWk = sessions.filter((x) => x.date >= last7Cut).reduce((a, x) => a + (x.totalReps || 0), 0);
      const prevWk = sessions.filter((x) => x.date >= prev7Cut && x.date < last7Cut).reduce((a, x) => a + (x.totalReps || 0), 0);
      const weeklyDelta = thisWk - prevWk;

      const latest = sessions[sessions.length - 1];
      let nextTarget = '3 × 13 Standard Push-Ups (slow 2s lower)';
      let nextVariation = 'Standard Push-Ups';
      if (latest) {
        const b = Number(latest.bestSet) || 15;
        if (b < 14) {
          nextTarget = `3 × ${Math.min(14, b + 1)} ${latest.variation} (leave 1–2 crisp reps in reserve)`;
          nextVariation = latest.variation;
        } else if (b < 18) {
          nextTarget = `3 × ${b + 1} ${latest.variation} OR 3 × 10 Slow-Tempo (3-1-1)`;
          nextVariation = latest.variation;
        } else if (b < 22) {
          nextTarget = `3 × 12 Slow-Tempo Push-Ups OR 3 × 10 Decline Push-Ups`;
          nextVariation = 'Slow-Tempo Push-Ups';
        } else {
          nextTarget = `3 × 12 Decline Push-Ups + 3 × 8 Pike Push-Ups`;
          nextVariation = 'Decline Push-Ups';
        }
      }

      return { sessions, totalReps, bestSet, thisWk, weeklyDelta, nextTarget, nextVariation };
    },

    /* Intelligent 5 kg Dumbbell Progression Recommendation */
    getDbRecommendation(exId) {
      const ex = this.getExercise(exId);
      const hist = this.get().dbLogs[exId] || [];
      if (!ex) return { target: '3 × 12', best: 0, count: 0 };
      if (!hist.length) return { target: `${ex.sets} × ${ex.reps} (controlled 3s lower)`, best: 0, count: 0 };
      const last = hist[hist.length - 1];
      const best = Math.max(...hist.map((h) => Number(h.best) || 0));
      const nextRep = best + 1;
      const tip = nextRep >= 20
        ? `Hit ${nextRep}s? Slow lowering to 4s or add a 2s peak squeeze!`
        : `Next target: 3 × ${nextRep} clean reps (keep 3s lower)`;
      return { target: tip, best, count: hist.length, last };
    },

    getWeeklyActivityBars() {
      const s = this.get();
      const bars = [];
      for (let i = 6; i >= 0; i--) {
        const iso = isoOffset(i);
        const w = this.getWalkingForDate(iso);
        const wOutMin = s.logs.filter((l) => l.date === iso).reduce((a, l) => a + (Number(l.duration) || 0), 0);
        const runMin = s.runs.filter((r) => r.date === iso).reduce((a, r) => a + Math.round((Number(r.durationSec) || 0) / 60), 0);
        const d = new Date(iso + 'T00:00:00');
        bars.push({
          iso,
          label: d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 2),
          value: w.activeMin + wOutMin + runMin,
          steps: w.steps,
          active: i === 0
        });
      }
      return bars;
    },

    exportJSON() { return JSON.stringify(this.get(), null, 2); },
    importJSON(raw) {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') throw new Error('Invalid backup');
      state = parsed.version === 2 ? { ...getDefaultState(), ...parsed } : migrateFromV1(parsed);
      save();
    },
    resetAll() { state = getDefaultState(); save(); }
  };
})();

/* =========================================================
   ASCEND 2.0 — Clean Progress View
   7 / 30 / 90 days · Workouts, Push-Ups, 5 kg DB, Steps & Runs
   ========================================================= */

window.ASCEND = window.ASCEND || {};
ASCEND.views = ASCEND.views || {};

ASCEND.progressState = ASCEND.progressState || { range: 30 };

ASCEND.views.progress = function () {
  const s = ASCEND.store.get();
  const range = ASCEND.progressState.range;
  const cutoff = ASCEND.store.isoOffset(range - 1);

  const wLogs = s.logs.filter((l) => l.date >= cutoff);
  const runs = s.runs.filter((r) => r.date >= cutoff);
  const runKm = runs.reduce((a, r) => a + (Number(r.distanceKm) || 0), 0);
  const runSec = runs.reduce((a, r) => a + (Number(r.durationSec) || 0), 0);
  const avgRunPace = runKm >= 0.1 ? Math.round(runSec / runKm) : null;

  let stepSum = 0, stepDays = 0;
  for (let i = 0; i < range; i++) {
    const iso = ASCEND.store.isoOffset(i);
    const w = ASCEND.store.getWalkingForDate(iso);
    if (w.steps > 0) { stepSum += w.steps; stepDays++; }
  }
  const avgSteps = stepDays ? Math.round(stepSum / stepDays) : 0;

  const puStats = ASCEND.store.getPushupStats();
  const puPts = puStats.sessions.filter((x) => x.date >= cutoff || puStats.sessions.length <= 3)
    .map((x) => ({ label: x.date.slice(5), value: Number(x.bestSet) || 0 }));

  const walkBars = [];
  const sampleDays = Math.min(14, range);
  for (let i = sampleDays - 1; i >= 0; i--) {
    const iso = ASCEND.store.isoOffset(i);
    walkBars.push({ label: iso.slice(8), value: ASCEND.store.getWalkingForDate(iso).steps, active: i === 0 });
  }

  const longestRun = s.runs.length ? Math.max(...s.runs.map((r) => r.distanceKm || 0)) : 0;
  const bestStepDay = Object.values(s.walkingLogs).length
    ? Math.max(...Object.values(s.walkingLogs).map((w) => w.steps || 0)) : 0;

  // Combined dumbbell rep trend (total logged sets across DB moves)
  const dbRows = ASCEND.data.exercises
    .filter((e) => e.equipment.includes('5 kg') && (s.dbLogs[e.id] || []).length > 0)
    .map((e) => {
      const h = s.dbLogs[e.id];
      return { name: e.name, best: Math.max(...h.map((x) => x.best || 0)), count: h.length };
    });

  return `
    <div class="view-enter">
      <div class="eyebrow">Your Metrics</div>
      <h1 class="page-title">Progress</h1>

      <div class="segmented mt-12">
        ${[7, 30, 90].map((r) => `<button class="seg-btn ${range === r ? 'active' : ''}" data-action="progress-range" data-range="${r}">${r} Days</button>`).join('')}
      </div>

      <!-- 4 Essential KPIs -->
      <div class="grid-2">
        <div class="stat-card">
          <div class="stat-value">${wLogs.length}</div>
          <div class="stat-label">Workouts Completed</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${avgSteps.toLocaleString()}</div>
          <div class="stat-label">Avg Daily Steps</div>
        </div>
        <div class="stat-card">
          <div class="stat-value accent">${runKm.toFixed(1)} <span class="tiny muted">km</span></div>
          <div class="stat-label">Running Distance</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${ASCEND.running.formatPace(avgRunPace)}</div>
          <div class="stat-label">Avg Run Pace (min/km)</div>
        </div>
      </div>

      <!-- Push-Up Chart -->
      <div class="section-head"><h3 class="section-title">Push-Up Progression</h3></div>
      <div class="card card-compact">${ASCEND.charts.lineChart(puPts, { unit: ' reps', minZero: true, height: 140 })}</div>

      <!-- Daily Steps Chart -->
      <div class="section-head"><h3 class="section-title">Daily Steps</h3></div>
      <div class="card card-compact">${ASCEND.charts.barChart(walkBars, { unit: ' steps', height: 132 })}</div>

      <!-- 5 kg DB Highlights -->
      ${dbRows.length ? `
        <div class="section-head"><h3 class="section-title">5 kg Dumbbell Best Sets</h3></div>
        <div class="card stack" style="gap:8px;">
          ${dbRows.slice(0, 6).map((d) => `
            <div class="row-between small" style="padding:7px 10px;border-radius:10px;background:var(--surface-2);">
              <span style="font-weight:600;">${d.name}</span>
              <span class="accent num" style="font-weight:700;">${d.best} reps</span>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <!-- Personal Records -->
      <div class="section-head"><h3 class="section-title">Personal Records</h3></div>
      <div class="grid-2">
        <div class="stat-card"><div class="stat-value accent">${puStats.bestSet}</div><div class="stat-label">Best Push-Up Set</div></div>
        <div class="stat-card"><div class="stat-value">${ASCEND.store.getBestStreak()}</div><div class="stat-label">Best Streak (Days)</div></div>
        <div class="stat-card"><div class="stat-value">${longestRun.toFixed(2)}</div><div class="stat-label">Longest Run (km)</div></div>
        <div class="stat-card"><div class="stat-value">${bestStepDay.toLocaleString()}</div><div class="stat-label">Top Step Day</div></div>
      </div>

      <!-- Recent Workout History -->
      <div class="section-head">
        <h3 class="section-title">Workout History</h3>
        <button class="section-action" data-action="open-manual-log">+ Log</button>
      </div>
      <div class="stack">
        ${s.logs.length === 0
          ? `<div class="card small muted" style="text-align:center;padding:20px;">No workouts logged yet. Complete a session from Home or Workout!</div>`
          : [...s.logs].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 12).map((l) => `
            <div class="card card-compact row-between">
              <div style="flex:1;min-width:0;">
                <div class="small" style="font-weight:700;">${l.title}</div>
                <div class="tiny muted num">${l.date} · ${l.duration || 0} min · Energy ${l.energy || 3}/5</div>
              </div>
              <button class="icon-btn" style="width:28px;height:28px;color:var(--danger);" data-action="delete-log" data-id="${l.id}">×</button>
            </div>
          `).join('')}
      </div>
    </div>
  `;
};

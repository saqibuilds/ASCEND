/* =========================================================
   ASCEND 2.0 — Clean, Minimal Home Dashboard
   Essential hierarchy only: Greeting · Steps · Today's Workout · Weekly Activity
   ========================================================= */

window.ASCEND = window.ASCEND || {};
ASCEND.views = ASCEND.views || {};

ASCEND.views.home = function () {
  const s = ASCEND.store.get();
  const today = ASCEND.store.todayISO();
  const walk = ASCEND.store.getWalkingForDate(today);
  const stepGoal = Number(s.settings.dailyStepGoal) || 8000;
  const stepPct = Math.min(100, Math.round((walk.steps / stepGoal) * 100));

  const todayProg = ASCEND.store.getTodayProgramDay();
  const workoutDone = s.logs.some((l) => l.date === today);
  const inProgress = s.activeSession && s.activeSession.programDay === todayProg.day;
  const todayRuns = s.runs.filter((r) => r.date === today);
  const runKm = todayRuns.reduce((a, r) => a + (Number(r.distanceKm) || 0), 0);
  const runMin = todayRuns.reduce((a, r) => a + Math.round((Number(r.durationSec) || 0) / 60), 0);
  const workoutMin = s.logs.filter((l) => l.date === today).reduce((a, l) => a + (Number(l.duration) || 0), 0);
  const totalActiveMin = walk.activeMin + runMin + workoutMin;
  const totalKcalEst = walk.caloriesEst + todayRuns.reduce((a, r) => a + (r.caloriesEst || 0), 0) + Math.round(workoutMin * 5.2);

  let wPct = workoutDone ? 100 : 0;
  if (inProgress) {
    const t = s.activeSession.exercises.reduce((a, e) => a + e.sets.length, 0);
    const d = s.activeSession.exercises.reduce((a, e) => a + e.sets.filter((x) => x.done).length, 0);
    wPct = t ? Math.round((d / t) * 100) : 0;
  }

  const bars = ASCEND.store.getWeeklyActivityBars();

  return `
    <div class="view-enter">
      <h1 class="hero-greeting">HELLO, ${s.profile.name.toUpperCase()}.</h1>
      <p class="hero-tagline">BUILD YOUR STRENGTH. OWN YOUR PROGRESS.</p>

      <!-- Subtle Personal Snapshot (Editable) -->
      <div class="meta-pills">
        <button class="meta-pill" data-action="open-edit-profile">${s.profile.height}</button>
        ${s.profile.weight ? `<button class="meta-pill" data-action="open-edit-profile">${s.profile.weight}</button>` : ''}
        <button class="meta-pill" data-action="open-edit-profile">5 kg DB · Home</button>
      </div>

      <!-- 1. Daily Steps Hero -->
      <div class="card-hero card-interactive" data-action="jump-activity" data-sub="walking">
        <div class="row-between" style="align-items:center;">
          <div>
            <div class="eyebrow">Today’s Steps</div>
            <div class="steps-big mt-6">${walk.steps.toLocaleString()}</div>
            <div class="small muted mt-6 num">${walk.distanceKm} km · Goal ${stepGoal.toLocaleString()}</div>
          </div>
          ${ASCEND.charts.ring(stepPct, 74, 7, stepPct + '%', 'STEPS')}
        </div>
        <div class="row-between small muted mt-12" style="padding-top:10px;border-top:1px solid var(--border);">
          <span class="num">${totalActiveMin} active min</span>
          <span class="num">~${totalKcalEst} kcal <span class="tiny">(est.)</span></span>
          <span class="accent" style="font-weight:700;">Track →</span>
        </div>
      </div>

      <!-- 2. Single Prominent Today's Workout Card -->
      <div class="section-head">
        <h2 class="section-title">Today’s Workout</h2>
        <button class="section-action" data-nav="workout">Library →</button>
      </div>
      <div class="card">
        <div class="row-between" style="align-items:flex-start;">
          <div style="flex:1;min-width:0;">
            <span class="badge ${workoutDone ? 'badge-ok' : 'badge-accent'}">
              ${workoutDone ? '✓ Completed' : inProgress ? 'In Progress' : 'DAY ' + todayProg.day + ' · ' + todayProg.short}
            </span>
            <h3 style="margin:10px 0 4px;font-size:20px;font-weight:800;letter-spacing:-0.02em;">${todayProg.title}</h3>
            <div class="small muted">${todayProg.exIds.length} exercises · ${todayProg.duration}</div>
          </div>
          ${wPct > 0 ? `<span class="badge badge-accent num">${wPct}%</span>` : ''}
        </div>
        ${todayProg.exIds.length > 0 ? `
          <button class="btn btn-primary btn-full btn-lg mt-16" data-action="start-workout" data-day="${todayProg.day}">
            ${inProgress ? 'RESUME WORKOUT' : workoutDone ? 'TRAIN AGAIN' : 'START WORKOUT'}
          </button>
        ` : `
          <button class="btn btn-secondary btn-full mt-16" data-action="jump-activity" data-sub="running">Log Optional Walk / Run</button>
        `}
      </div>

      <!-- 3. Today's Activity Row -->
      <div class="section-head">
        <h2 class="section-title">Today’s Activity</h2>
      </div>
      <div class="grid-3">
        <div class="stat-card" style="text-align:center;padding:12px 8px;">
          <div class="stat-value" style="font-size:18px;">${(walk.distanceKm + runKm).toFixed(2)}</div>
          <div class="stat-label">km Today</div>
        </div>
        <div class="stat-card" style="text-align:center;padding:12px 8px;">
          <div class="stat-value" style="font-size:18px;">${totalActiveMin}m</div>
          <div class="stat-label">Active Time</div>
        </div>
        <div class="stat-card card-interactive" style="text-align:center;padding:12px 8px;" data-action="jump-activity" data-sub="running">
          <div class="stat-value accent" style="font-size:18px;">${runKm > 0 ? runKm.toFixed(1) + 'k' : 'Go'}</div>
          <div class="stat-label">${runKm > 0 ? 'Run Logged' : 'Start Run'}</div>
        </div>
      </div>

      <!-- 4. Clean 7-Day Weekly Activity Chart -->
      <div class="section-head">
        <h2 class="section-title">Weekly Activity</h2>
        <button class="section-action" data-nav="progress">Progress →</button>
      </div>
      <div class="card card-compact">
        ${ASCEND.charts.barChart(bars, { unit: ' min', height: 132 })}
      </div>
    </div>
  `;
};

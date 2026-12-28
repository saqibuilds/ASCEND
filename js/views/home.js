/* =========================================================
   ASCEND — Home Dashboard View
   ========================================================= */

window.ASCEND = window.ASCEND || {};
ASCEND.views = ASCEND.views || {};

ASCEND.views.home = function () {
  const s = ASCEND.store.get();
  const todayISO = ASCEND.store.todayISO();
  const todayProg = ASCEND.store.getTodayProgramDay();
  const nextProg = ASCEND.store.getNextScheduledDay();
  const weekly = ASCEND.store.getWeeklyCompletion();
  const streak = ASCEND.store.getCurrentStreak();
  const totalWorkouts = s.logs.length;
  const todayDone = s.logs.some((l) => l.date === todayISO);
  const inProgress = s.activeSession && s.activeSession.programDay === todayProg.day;

  // Daily rotating motivational quote
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - startOfYear) / 86400000);
  const quote = ASCEND.data.quotes[dayOfYear % ASCEND.data.quotes.length];

  const dateLabel = now.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  const balance = ASCEND.store.getMuscleBalance(30);
  const maxBal = Math.max(1, ...Object.values(balance));

  // Completion percentage for today's active session or weekly completion
  let heroPct = weekly.pct;
  let heroRingSub = 'WEEK';
  if (inProgress) {
    const totalSets = s.activeSession.exercises.reduce((acc, ex) => acc + ex.sets.length, 0);
    const doneSets = s.activeSession.exercises.reduce((acc, ex) => acc + ex.sets.filter((st) => st.done).length, 0);
    heroPct = totalSets > 0 ? Math.round((doneSets / totalSets) * 100) : 0;
    heroRingSub = 'TODAY';
  } else if (todayDone) {
    heroPct = 100;
    heroRingSub = 'TODAY';
  }

  const showInstallBanner = !s.settings.installDismissed;

  return `
    <div class="view-enter">
      ${showInstallBanner ? `
        <div class="install-banner">
          <div style="width:34px;height:34px;border-radius:10px;background:var(--accent-dim);border:1px solid var(--accent-border);display:grid;place-items:center;color:var(--accent);flex-shrink:0;">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>
          </div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:12.5px;font-weight:700;">Install ASCEND on your phone</div>
            <div class="tiny muted">Zero cost · works offline anytime</div>
          </div>
          <button class="btn btn-primary btn-sm" data-action="open-install">Setup</button>
          <button class="icon-btn" style="width:26px;height:26px;" data-action="dismiss-install" aria-label="Dismiss">×</button>
        </div>
      ` : ''}

      <div class="eyebrow">${dateLabel} · ${ASCEND.data.diffMult[s.settings.difficulty].label.toUpperCase()}</div>
      <h1 class="hero-greeting">HELLO, ${s.profile.name.toUpperCase()}.</h1>
      <p class="hero-tagline">Your journey. Your discipline. Your progress.</p>

      <!-- Today's Workout Hero Card -->
      <div class="card-hero">
        <div class="row-between" style="align-items:flex-start;position:relative;z-index:1;">
          <div style="flex:1;min-width:0;">
            <div class="row wrap" style="gap:6px;">
              <span class="badge badge-accent">DAY ${todayProg.day} · ${todayProg.short}</span>
              ${todayDone ? `<span class="badge badge-ok">✓ Completed</span>` : inProgress ? `<span class="badge badge-warn">In Progress</span>` : ''}
            </div>
            <h2 style="margin:10px 0 4px;font-size:21px;font-weight:800;letter-spacing:-0.02em;line-height:1.18;">${todayProg.title}</h2>
            <p class="small muted" style="margin:0 0 12px;">${todayProg.subtitle}</p>
            <div class="row wrap small muted" style="gap:10px;">
              <span>${todayProg.exercises.length} exercises</span>
              <span>·</span>
              <span>${todayProg.duration}</span>
              <span>·</span>
              <span>5 kg DB / BW</span>
            </div>
          </div>
          ${ASCEND.charts.ring(heroPct, 78, 7, heroPct + '%', heroRingSub)}
        </div>

        <div class="row" style="margin-top:16px;position:relative;z-index:1;">
          <button class="btn btn-primary btn-full btn-lg" data-action="start-workout" data-day="${todayProg.day}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>
            ${inProgress ? 'RESUME WORKOUT' : todayDone ? 'TRAIN AGAIN / REVIEW' : 'START WORKOUT'}
          </button>
        </div>
      </div>

      <!-- 4 Core Metrics -->
      <div class="grid-2 mt-12">
        <div class="stat-card">
          <div class="stat-value">${streak} <span class="small muted" style="font-weight:600;">days</span></div>
          <div class="stat-label">Current Streak</div>
          <div class="stat-sub">Best: ${ASCEND.store.getBestStreak()} days</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${totalWorkouts}</div>
          <div class="stat-label">Completed Workouts</div>
          <div class="stat-sub">${weekly.completedCount}/${weekly.targetCount} this week</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${weekly.pct}%</div>
          <div class="stat-label">Weekly Completion</div>
          <div class="bar-track mt-6"><div class="bar-fill" style="width:${weekly.pct}%"></div></div>
        </div>
        <div class="stat-card card-interactive" data-action="open-day" data-day="${nextProg.day}">
          <div class="stat-value" style="font-size:17px;">Day ${nextProg.day} · ${nextProg.short}</div>
          <div class="stat-label">Next Scheduled</div>
          <div class="stat-sub" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${nextProg.title}</div>
        </div>
      </div>

      <!-- Weekly Activity Summary -->
      <div class="section-head">
        <h3 class="section-title">Weekly Activity Summary</h3>
        <button class="section-action" data-nav="progress">Full history →</button>
      </div>
      <div class="card card-compact">
        <div class="week-strip">
          ${weekly.days.map((d) => `
            <div class="week-day ${d.isToday ? 'today' : ''} ${d.done ? 'done' : ''} ${d.programDay.type === 'rest' ? 'rest' : ''}" data-action="open-day" data-day="${d.programDay.day}">
              <span class="week-day-lbl">${d.label}</span>
              <span class="week-dot">${d.done ? '✓' : d.programDay.day}</span>
              <span class="tiny muted" style="font-size:9px;font-weight:700;">${d.programDay.short}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Aesthetic Physique Snapshot -->
      <div class="section-head">
        <h3 class="section-title">Physique Balance (30d)</h3>
        <button class="section-action" data-action="jump-workout-tab" data-sub="physique">Focus plans →</button>
      </div>
      <div class="card">
        <div class="grid-2" style="gap:12px;">
          ${Object.entries(balance).map(([m, val]) => `
            <div>
              <div class="row-between tiny" style="margin-bottom:5px;">
                <span style="font-weight:700;color:var(--text-2);">${m}</span>
                <span class="muted num">${val} sess</span>
              </div>
              <div class="bar-track"><div class="bar-fill" style="width:${val > 0 ? Math.max(12, Math.round((val / maxBal) * 100)) : 0}%"></div></div>
            </div>
          `).join('')}
        </div>
        ${totalWorkouts === 0 ? `<p class="tiny muted" style="margin:12px 0 0;">Complete your first session to watch all six muscle groups balance over time.</p>` : ''}
      </div>

      <!-- Quick Access -->
      <div class="section-head">
        <h3 class="section-title">Quick Launch</h3>
      </div>
      <div class="quick-grid">
        <button class="quick-tile" data-action="jump-workout-tab" data-sub="pushups">
          <div class="quick-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 17h16"/><path d="M6 13l4-4 4 3 4-5"/></svg>
          </div>
          <div class="quick-title">Push-Up Lab</div>
          <div class="quick-desc">PR: ${ASCEND.store.getPushupPR()} reps · 8 levels</div>
        </button>
        <button class="quick-tile" data-action="jump-workout-tab" data-sub="library">
          <div class="quick-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"/></svg>
          </div>
          <div class="quick-title">5 kg Library</div>
          <div class="quick-desc">20 guided dumbbell moves</div>
        </button>
        <button class="quick-tile" data-action="open-routine">
          <div class="quick-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
          </div>
          <div class="quick-title">Daily Routine</div>
          <div class="quick-desc">Uni-friendly flexible plan</div>
        </button>
        <button class="quick-tile" data-action="open-nutrition">
          <div class="quick-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 20c4-3 7-6.5 7-11a7 7 0 0 0-14 0c0 4.5 3 8 7 11Z"/><path d="M12 9v5"/></svg>
          </div>
          <div class="quick-title">Fuel Guide</div>
          <div class="quick-desc">Affordable Pakistani foods</div>
        </button>
      </div>

      <!-- Daily Motivational Note -->
      <div class="callout mt-16">
        <div class="eyebrow" style="color:var(--accent);margin-bottom:4px;">Today’s Reminder</div>
        <div style="font-size:13.5px;color:var(--text);font-weight:500;">“${quote}”</div>
      </div>
    </div>
  `;
};

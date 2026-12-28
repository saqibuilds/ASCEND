/* =========================================================
   ASCEND — Progress Tracker View
   7 / 30 / 90 day analytics, calendar, PRs, history & reports.
   ========================================================= */

window.ASCEND = window.ASCEND || {};
ASCEND.views = ASCEND.views || {};

ASCEND.progressState = ASCEND.progressState || {
  range: 30, // 7 | 30 | 90
  calMonthOffset: 0
};

ASCEND.views.progress = function () {
  const st = ASCEND.progressState;
  const s = ASCEND.store.get();
  const range = st.range;
  const cutoff = ASCEND.store.isoOffset(range - 1);
  const filtered = s.logs.filter((l) => l.date >= cutoff);

  const totalMin = filtered.reduce((a, l) => a + (Number(l.duration) || 0), 0);
  const expectedSessions = Math.max(1, Math.round((range / 7) * 5)); // ~5 active/strength days/week
  const consistency = Math.min(100, Math.round((filtered.length / expectedSessions) * 100));
  const avgEnergy = filtered.length ? (filtered.reduce((a, l) => a + (Number(l.energy) || 3), 0) / filtered.length).toFixed(1) : '—';
  const streak = ASCEND.store.getCurrentStreak();
  const bestStreak = ASCEND.store.getBestStreak();
  const pushupPR = ASCEND.store.getPushupPR();

  // Activity bar chart points
  let activityBars = [];
  if (range === 7) {
    for (let i = 6; i >= 0; i--) {
      const iso = ASCEND.store.isoOffset(i);
      const dayLogs = s.logs.filter((l) => l.date === iso);
      const dObj = new Date(iso + 'T00:00:00');
      activityBars.push({
        label: dObj.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 2),
        value: dayLogs.reduce((a, l) => a + (Number(l.duration) || 0), 0),
        active: i === 0
      });
    }
  } else {
    const buckets = range === 30 ? 6 : 9;
    const step = Math.ceil(range / buckets);
    for (let b = buckets - 1; b >= 0; b--) {
      const startIso = ASCEND.store.isoOffset((b + 1) * step - 1);
      const endIso = ASCEND.store.isoOffset(b * step);
      const count = s.logs.filter((l) => l.date >= startIso && l.date <= endIso).length;
      activityBars.push({
        label: endIso.slice(5),
        value: count,
        active: b === 0
      });
    }
  }

  // Push-up test progression
  const puPts = [...s.pushupTests]
    .filter((t) => t.date >= cutoff || s.pushupTests.length <= 3)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((t) => ({ label: t.date.slice(5), value: Number(t.reps) || 0 }));

  // Energy vs recovery chart
  const erPts = [...filtered]
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(-12)
    .map((l) => ({ label: l.date.slice(5), a: Number(l.energy) || 3, b: Number(l.recovery) || 3 }));

  // Monthly activity calendar
  const calData = buildCalendar(st.calMonthOffset, s.logs);

  // Muscle balance
  const balance = ASCEND.store.getMuscleBalance(range);
  const maxBal = Math.max(1, ...Object.values(balance));

  return `
    <div class="view-enter">
      <div class="row-between">
        <div>
          <div class="eyebrow">Strength & Consistency</div>
          <h1 class="page-title">Progress</h1>
        </div>
        <button class="btn btn-primary btn-sm" data-action="open-manual-log">+ Log Session</button>
      </div>
      <p class="page-sub">Measured by consistency, reps, and how strong you feel — not body weight.</p>

      <!-- 7 / 30 / 90 Timeframe -->
      <div class="segmented">
        ${[7, 30, 90].map((r) => `
          <button class="seg-btn ${range === r ? 'active' : ''}" data-action="progress-range" data-range="${r}">${r} Days</button>
        `).join('')}
      </div>

      <!-- KPI Grid -->
      <div class="grid-3">
        <div class="stat-card" style="padding:12px 10px;text-align:center;">
          <div class="stat-value" style="font-size:20px;">${filtered.length}</div>
          <div class="stat-label">Sessions</div>
        </div>
        <div class="stat-card" style="padding:12px 10px;text-align:center;">
          <div class="stat-value" style="font-size:20px;">${consistency}%</div>
          <div class="stat-label">Consistency</div>
        </div>
        <div class="stat-card" style="padding:12px 10px;text-align:center;">
          <div class="stat-value" style="font-size:20px;">${totalMin}<span class="tiny muted">m</span></div>
          <div class="stat-label">Active Time</div>
        </div>
      </div>

      <div class="grid-2 mt-10" style="margin-top:10px;">
        <div class="stat-card">
          <div class="stat-value">${streak} <span class="tiny muted">days</span></div>
          <div class="stat-label">Streak (Best: ${bestStreak})</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${avgEnergy}<span class="tiny muted"> / 5</span></div>
          <div class="stat-label">Avg Energy Level</div>
        </div>
      </div>

      <!-- Activity Chart -->
      <div class="section-head">
        <h3 class="section-title">${range === 7 ? 'Active Minutes (7D)' : 'Sessions Trend (' + range + 'D)'}</h3>
      </div>
      <div class="card">
        ${ASCEND.charts.barChart(activityBars, { unit: range === 7 ? ' min' : ' sess', height: 140 })}
      </div>

      <!-- Monthly Calendar -->
      <div class="section-head">
        <h3 class="section-title">Activity Calendar</h3>
        <div class="row" style="gap:6px;">
          <button class="icon-btn" style="width:28px;height:28px;" data-action="cal-shift" data-d="-1">‹</button>
          <span class="small" style="font-weight:700;min-width:92px;text-align:center;">${calData.title}</span>
          <button class="icon-btn" style="width:28px;height:28px;" data-action="cal-shift" data-d="1">›</button>
        </div>
      </div>
      <div class="card card-compact">
        <div class="cal-grid">
          ${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((h) => `<div class="cal-head">${h}</div>`).join('')}
          ${calData.cells.map((c) => c.empty
            ? `<div class="cal-cell empty"></div>`
            : `<button class="cal-cell ${c.isToday ? 'today' : ''} ${c.kind}" data-action="open-cal-day" data-date="${c.iso}">${c.day}</button>`
          ).join('')}
        </div>
        <div class="row mt-12 tiny muted" style="gap:14px;">
          <span class="row" style="gap:5px;"><span style="width:9px;height:9px;border-radius:3px;background:var(--accent-dim);border:1px solid var(--accent-border);"></span>Strength</span>
          <span class="row" style="gap:5px;"><span style="width:9px;height:9px;border-radius:3px;background:rgba(96,165,250,0.18);border:1px solid rgba(96,165,250,0.4);"></span>Recovery/Walk</span>
        </div>
      </div>

      <!-- Push-Up Progression -->
      <div class="section-head">
        <h3 class="section-title">Push-Up Strength Progression</h3>
        <button class="section-action" data-action="open-pu-test">+ Log Test</button>
      </div>
      <div class="card">
        ${ASCEND.charts.lineChart(puPts, { unit: ' reps', minZero: true, height: 148 })}
      </div>

      <!-- Energy vs Recovery -->
      <div class="section-head"><h3 class="section-title">Energy vs Recovery Trend</h3></div>
      <div class="card">
        ${ASCEND.charts.dualLineChart(erPts, { labelA: 'Energy', labelB: 'Recovery' })}
      </div>

      <!-- Personal Records -->
      <div class="section-head"><h3 class="section-title">Personal Records</h3></div>
      <div class="grid-2">
        <div class="stat-card">
          <div class="stat-value accent">${pushupPR}</div>
          <div class="stat-label">Push-Up Max Reps</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${bestStreak}</div>
          <div class="stat-label">Best Streak (Days)</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${s.logs.length}</div>
          <div class="stat-label">Lifetime Workouts</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${s.logs.reduce((a, l) => a + (Number(l.pushups) || 0), 0)}</div>
          <div class="stat-label">Logged Push-Up Reps</div>
        </div>
      </div>

      <!-- Monthly Report Card -->
      <div class="section-head"><h3 class="section-title">Strength & Consistency Report</h3></div>
      <div class="card">
        <div class="row-between mb-8">
          <span class="badge badge-accent">LAST ${range} DAYS</span>
          <span class="tiny muted">${s.profile.name}</span>
        </div>
        <p class="small" style="margin:0 0 10px;color:var(--text-2);">
          ${filtered.length === 0
            ? 'Your report builds automatically as you log sessions. Start Day 1 whenever you are ready — consistency beats perfection.'
            : `You completed <strong>${filtered.length}</strong> sessions totaling <strong>${totalMin} minutes</strong> with a <strong>${consistency}%</strong> consistency score and peak push-up test of <strong>${pushupPR} reps</strong>.`}
        </p>
        <div class="grid-2" style="gap:8px;">
          ${Object.entries(balance).map(([m, v]) => `
            <div>
              <div class="row-between tiny" style="margin-bottom:3px;"><span>${m}</span><span class="muted num">${v}</span></div>
              <div class="bar-track" style="height:5px;"><div class="bar-fill" style="width:${v > 0 ? Math.max(12, Math.round((v / maxBal) * 100)) : 0}%"></div></div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Workout History List -->
      <div class="section-head">
        <h3 class="section-title">Workout History (${s.logs.length})</h3>
      </div>
      <div class="stack">
        ${s.logs.length === 0
          ? `<div class="card small muted" style="text-align:center;padding:24px;">No workouts logged yet. Tap <strong>START WORKOUT</strong> on Home or <strong>+ Log Session</strong> above!</div>`
          : [...s.logs].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 20).map((log) => `
            <div class="card card-compact">
              <div class="row-between" style="align-items:flex-start;">
                <div style="flex:1;min-width:0;">
                  <div class="row" style="gap:6px;">
                    <span class="badge ${log.kind === 'recovery' ? 'badge-info' : 'badge-accent'}">${log.kind === 'recovery' ? 'RECOVERY' : 'STRENGTH'}</span>
                    <span class="tiny muted num">${log.date}</span>
                  </div>
                  <div style="font-size:14px;font-weight:700;margin-top:6px;">${log.title}</div>
                  <div class="tiny muted mt-6 num">${log.duration || 0} min · Energy ${log.energy || 3}/5 · Recovery ${log.recovery || 3}/5${log.pushups ? ` · ${log.pushups} push-ups` : ''}</div>
                  ${log.notes ? `<div class="tiny" style="color:var(--text-2);margin-top:5px;">“${escapeHtml(log.notes)}”</div>` : ''}
                </div>
                <div class="row" style="gap:4px;">
                  <button class="icon-btn" style="width:28px;height:28px;" data-action="edit-log" data-id="${log.id}" title="Edit">✎</button>
                  <button class="icon-btn" style="width:28px;height:28px;color:var(--danger);" data-action="delete-log" data-id="${log.id}" title="Delete">×</button>
                </div>
              </div>
            </div>
          `).join('')}
      </div>
    </div>
  `;
};

function buildCalendar(monthOffset, logs) {
  const now = new Date();
  const target = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
  const year = target.getFullYear();
  const month = target.getMonth();
  const title = target.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  const firstDow = (target.getDay() + 6) % 7; // Mon=0..Sun=6
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = ASCEND.store.todayISO();
  const cells = [];

  for (let i = 0; i < firstDow; i++) cells.push({ empty: true });
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const dayLogs = logs.filter((l) => l.date === iso);
    let kind = '';
    if (dayLogs.some((l) => l.kind !== 'recovery')) kind = 'trained';
    else if (dayLogs.length > 0) kind = 'recovery';
    cells.push({ empty: false, day: d, iso, isToday: iso === today, kind });
  }
  return { title, cells };
}

function escapeHtml(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

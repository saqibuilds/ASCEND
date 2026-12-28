/* =========================================================
   ASCEND 2.0 — Home Workout View
   Sub-tabs: Today | Library (6 categories) | Push-Ups | 5 kg DB
   ========================================================= */

window.ASCEND = window.ASCEND || {};
ASCEND.views = ASCEND.views || {};

ASCEND.workoutState = ASCEND.workoutState || {
  subTab: 'today', // today | library | pushups | db
  selectedDay: null,
  selectedCat: 'Chest',
  expandedId: null,
  demoPhases: {} // { [exId]: 'play' | 'start' | 'mid' | 'finish' }
};

ASCEND.views.workout = function () {
  const st = ASCEND.workoutState;
  const s = ASCEND.store.get();
  if (!st.selectedDay) st.selectedDay = ASCEND.store.getTodayProgramDay().day;

  const tabs = [
    { id: 'today', label: 'Today' },
    { id: 'library', label: 'Library' },
    { id: 'pushups', label: 'Push-Ups' },
    { id: 'db', label: '5 kg DB' }
  ];

  let body = '';
  if (st.subTab === 'today') body = renderTodayProgram(st, s);
  else if (st.subTab === 'library') body = renderLibrary(st);
  else if (st.subTab === 'pushups') body = renderPushups(s);
  else body = renderDumbbellSystem(st, s);

  return `
    <div class="view-enter">
      <div class="eyebrow">Home · 5 kg DB & Bodyweight</div>
      <h1 class="page-title">Workout</h1>
      <div class="segmented mt-12">
        ${tabs.map((t) => `<button class="seg-btn ${st.subTab === t.id ? 'active' : ''}" data-action="workout-subtab" data-sub="${t.id}">${t.label}</button>`).join('')}
      </div>
      ${body}
    </div>
  `;
};

function renderExCard(ex, st, extraBadge = '') {
  const exp = st.expandedId === ex.id;
  const phase = st.demoPhases[ex.id] || 'play';
  return `
    <div class="ex-card ${exp ? 'expanded' : ''}">
      <button class="ex-head" data-action="toggle-ex" data-id="${ex.id}">
        <div class="ex-thumb">${ASCEND.illustrate(ex.illus, 'play')}</div>
        <div class="ex-info">
          <div class="ex-name">${ex.name}</div>
          <div class="ex-meta num">${ex.sets} sets × ${ex.reps} · Rest ${ex.rest}</div>
          <div class="tiny accent mt-6" style="font-weight:600;">${extraBadge || ex.equipment}</div>
        </div>
        <span class="muted" style="font-size:18px;">${exp ? '−' : '+'}</span>
      </button>
      ${exp ? `
        <div class="ex-body">
          ${ASCEND.demoStage(ex.id, ex.illus, phase)}
          <div class="mt-12 small"><strong>Target muscles:</strong> <span class="muted">${ex.muscles}</span></div>
          <div class="mt-8 small"><strong>How to perform:</strong></div>
          <ul class="cue-list">${ex.steps.map((c) => `<li>${c}</li>`).join('')}</ul>
          <div class="mt-8 small"><strong style="color:var(--warn);">Avoid:</strong> <span class="muted">${ex.mistakes.join(' · ')}</span></div>
          <div class="callout mt-12 small"><strong>Progression:</strong> ${ex.prog}</div>
          <div class="tiny muted mt-8"><strong>Easier alternative:</strong> ${ex.alt}</div>
        </div>
      ` : ''}
    </div>
  `;
}

function renderTodayProgram(st, s) {
  const day = ASCEND.store.getProgramDay(st.selectedDay);
  const exercises = day.exIds.map((id) => ASCEND.store.getExercise(id)).filter(Boolean);
  const inProgress = s.activeSession && s.activeSession.programDay === day.day;

  return `
    <div class="chips">
      ${ASCEND.data.program.map((p) => `
        <button class="chip ${p.day === day.day ? 'active' : ''}" data-action="select-program-day" data-day="${p.day}">
          Day ${p.day} · ${p.short}
        </button>
      `).join('')}
    </div>

    <div class="card-hero">
      <span class="badge badge-accent">DAY ${day.day} · ${day.duration}</span>
      <h2 style="margin:10px 0 4px;font-size:21px;font-weight:800;">${day.title}</h2>
      <p class="small muted" style="margin:0 0 14px;">${day.extraNote || `${exercises.length} exercises · Tap any exercise below for an animated demonstration.`}</p>
      ${exercises.length > 0 ? `
        <button class="btn btn-primary btn-full btn-lg" data-action="start-workout" data-day="${day.day}">
          ${inProgress ? 'RESUME DAY ' + day.day : 'START WORKOUT'}
        </button>
      ` : `
        <button class="btn btn-secondary btn-full" data-action="jump-activity" data-sub="running">Open Activity Tracker</button>
      `}
    </div>

    ${exercises.length > 0 ? `
      <div class="section-head"><h3 class="section-title">Warm-Up</h3></div>
      <div class="card card-compact"><ul class="cue-list" style="margin:0;">${day.warmup.map((w) => `<li>${w}</li>`).join('')}</ul></div>

      <div class="section-head"><h3 class="section-title">Exercises (${exercises.length})</h3></div>
      <div class="stack">${exercises.map((ex) => renderExCard(ex, st)).join('')}</div>

      <div class="section-head"><h3 class="section-title">Cooldown</h3></div>
      <div class="card card-compact"><ul class="cue-list" style="margin:0;">${day.cooldown.map((c) => `<li>${c}</li>`).join('')}</ul></div>
    ` : ''}
  `;
}

function renderLibrary(st) {
  const list = ASCEND.data.exercises.filter((e) => e.cat === st.selectedCat);
  return `
    <div class="chips">
      ${ASCEND.data.categories.map((cat) => `
        <button class="chip ${st.selectedCat === cat ? 'active' : ''}" data-action="lib-cat" data-cat="${cat}">${cat}</button>
      `).join('')}
    </div>
    <p class="tiny muted mb-12">Tap any exercise to view the animated demo and Start / Mid / Finish positions. Zero pull-ups (home equipment only).</p>
    <div class="stack">
      ${list.map((ex) => renderExCard(ex, st)).join('')}
    </div>
  `;
}

function renderPushups() {
  const stats = ASCEND.store.getPushupStats();
  const chartPts = stats.sessions.map((x) => ({ label: x.date.slice(5), value: Number(x.bestSet) || 0 }));

  return `
    <div class="card-hero">
      <div class="row-between">
        <div>
          <span class="badge badge-accent">SMART PROGRESSION</span>
          <h2 style="margin:8px 0 4px;font-size:19px;font-weight:800;">Push-Up Progression</h2>
          <p class="small muted" style="margin:0;">Gradual increases based on your actual sets — no forced daily max-rep tests.</p>
        </div>
      </div>
      <div class="callout mt-12 small"><strong>Next target:</strong> ${stats.nextTarget}</div>
      <button class="btn btn-primary btn-full mt-12" data-action="open-pu-log">+ Log Push-Up Session</button>
    </div>

    <div class="grid-3 mt-12">
      <div class="stat-card" style="text-align:center;padding:12px 8px;">
        <div class="stat-value accent" style="font-size:20px;">${stats.bestSet}</div>
        <div class="stat-label">Best Set</div>
      </div>
      <div class="stat-card" style="text-align:center;padding:12px 8px;">
        <div class="stat-value" style="font-size:20px;">${stats.totalReps}</div>
        <div class="stat-label">Total Reps</div>
      </div>
      <div class="stat-card" style="text-align:center;padding:12px 8px;">
        <div class="stat-value" style="font-size:20px;">${stats.weeklyDelta >= 0 ? '+' : ''}${stats.weeklyDelta}</div>
        <div class="stat-label">Weekly Change</div>
      </div>
    </div>

    <div class="section-head"><h3 class="section-title">Progress Graph (Best Set)</h3></div>
    <div class="card">${ASCEND.charts.lineChart(chartPts, { unit: ' reps', minZero: true, height: 148 })}</div>

    <div class="section-head"><h3 class="section-title">Progression Path</h3></div>
    <div class="card stack" style="gap:8px;">
      ${ASCEND.data.pushupLadder.map((step) => `
        <div class="row-between small" style="padding:8px 10px;border-radius:10px;background:var(--surface-2);">
          <div><strong>${step.level}. ${step.name}</strong></div>
          <span class="tiny accent num" style="font-weight:700;">${step.target}</span>
        </div>
      `).join('')}
    </div>

    <div class="section-head"><h3 class="section-title">Previous Records</h3></div>
    <div class="stack">
      ${[...stats.sessions].reverse().slice(0, 8).map((x) => `
        <div class="card card-compact row-between">
          <div>
            <div class="small" style="font-weight:700;">${x.variation} · <span class="accent num">Best ${x.bestSet}</span></div>
            <div class="tiny muted num">${x.date} · Sets: [${x.sets.join(', ')}] · Total ${x.totalReps}</div>
          </div>
          <button class="icon-btn" style="width:28px;height:28px;" data-action="delete-pu-session" data-id="${x.id}">×</button>
        </div>
      `).join('')}
    </div>
  `;
}

function renderDumbbellSystem(st) {
  const dbExercises = ASCEND.data.exercises.filter((e) => e.equipment.includes('5 kg'));
  return `
    <div class="callout mb-12 small">
      <strong>Fixed-Weight 5 kg Overload:</strong> Track your reps below. As sets feel clean, ASCEND recommends gradual reps, 3–4s lowering tempo, pauses, or harder variations — safely.
    </div>
    <div class="stack">
      ${dbExercises.map((ex) => {
        const rec = ASCEND.store.getDbRecommendation(ex.id);
        const exp = st.expandedId === 'db_' + ex.id;
        const phase = st.demoPhases[ex.id] || 'play';
        return `
          <div class="ex-card ${exp ? 'expanded' : ''}">
            <button class="ex-head" data-action="toggle-ex" data-id="db_${ex.id}">
              <div class="ex-thumb">${ASCEND.illustrate(ex.illus, 'play')}</div>
              <div class="ex-info">
                <div class="ex-name">${ex.name}</div>
                <div class="ex-meta">${ex.cat} · Best: ${rec.best > 0 ? rec.best + ' reps' : 'Not logged'}</div>
                <div class="tiny accent mt-6" style="font-weight:600;">${rec.target}</div>
              </div>
              <span class="muted" style="font-size:18px;">${exp ? '−' : '+'}</span>
            </button>
            ${exp ? `
              <div class="ex-body">
                ${ASCEND.demoStage(ex.id, ex.illus, phase)}
                <div class="mt-12 small"><strong>Muscles:</strong> <span class="muted">${ex.muscles}</span></div>
                <ul class="cue-list">${ex.steps.map((c) => `<li>${c}</li>`).join('')}</ul>
                <button class="btn btn-primary btn-full btn-sm mt-12" data-action="open-db-log" data-id="${ex.id}">Log Completed Reps</button>
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

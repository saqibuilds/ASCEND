/* =========================================================
   ASCEND — Workout Hub View
   Sub-tabs: Program | Push-Up Lab | 5 kg Library | Physique
   ========================================================= */

window.ASCEND = window.ASCEND || {};
ASCEND.views = ASCEND.views || {};

ASCEND.workoutState = ASCEND.workoutState || {
  subTab: 'program', // program | pushups | library | physique
  selectedDay: null,
  expandedEx: null,
  dbCategory: 'All',
  dbSearch: ''
};

ASCEND.views.workout = function () {
  const st = ASCEND.workoutState;
  const s = ASCEND.store.get();
  if (!st.selectedDay) st.selectedDay = ASCEND.store.getTodayProgramDay().day;

  const tabs = [
    { id: 'program', label: 'Program' },
    { id: 'pushups', label: 'Push-Up Lab' },
    { id: 'library', label: '5 kg Library' },
    { id: 'physique', label: 'Physique' }
  ];

  let body = '';
  if (st.subTab === 'program') body = renderProgram(st, s);
  else if (st.subTab === 'pushups') body = renderPushupLab(st, s);
  else if (st.subTab === 'library') body = renderDbLibrary(st);
  else body = renderPhysique();

  return `
    <div class="view-enter">
      <div class="eyebrow">Training Engine · Home</div>
      <h1 class="page-title">Workout</h1>
      <p class="page-sub">Bodyweight & one pair of 5 kg dumbbells · ${ASCEND.data.diffMult[s.settings.difficulty].label} volume</p>

      <div class="segmented">
        ${tabs.map((t) => `<button class="seg-btn ${st.subTab === t.id ? 'active' : ''}" data-action="workout-subtab" data-sub="${t.id}">${t.label}</button>`).join('')}
      </div>

      ${body}
    </div>
  `;
};

function renderProgram(st, s) {
  const diff = s.settings.difficulty;
  const day = ASCEND.store.getProgramDay(st.selectedDay);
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
      <div class="row-between" style="align-items:flex-start;">
        <div>
          <span class="badge badge-accent">${day.type.toUpperCase()} · ${day.duration}</span>
          <h2 style="margin:8px 0 4px;font-size:20px;font-weight:800;">Day ${day.day}: ${day.title}</h2>
          <p class="small muted" style="margin:0;">${day.subtitle}</p>
        </div>
      </div>

      <div class="row wrap mt-12" style="gap:6px;">
        ${day.muscles.map((m) => `<span class="badge">${m}</span>`).join('')}
      </div>

      <button class="btn btn-primary btn-full mt-16" data-action="start-workout" data-day="${day.day}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.14v14l11-7-11-7z"/></svg>
        ${inProgress ? 'RESUME DAY ' + day.day : 'START DAY ' + day.day}
      </button>
    </div>

    <!-- Difficulty Switcher -->
    <div class="card card-compact mt-12">
      <div class="row-between mb-8">
        <span class="small" style="font-weight:700;">Volume Level</span>
        <span class="tiny muted">${ASCEND.data.diffMult[diff].desc}</span>
      </div>
      <div class="segmented" style="margin-bottom:0;">
        ${['foundation', 'balanced', 'progressive'].map((lvl) => `
          <button class="seg-btn ${diff === lvl ? 'active' : ''}" data-action="set-difficulty" data-lvl="${lvl}">${ASCEND.data.diffMult[lvl].label}</button>
        `).join('')}
      </div>
    </div>

    <!-- Warm-up -->
    <div class="section-head"><h3 class="section-title">Warm-Up</h3><span class="tiny muted">Before main sets</span></div>
    <div class="card card-compact">
      <ul class="cue-list" style="margin:0;">
        ${day.warmup.map((w) => `<li>${w}</li>`).join('')}
      </ul>
    </div>

    <!-- Exercises -->
    <div class="section-head"><h3 class="section-title">Main Session (${day.exercises.length})</h3><span class="tiny muted">Tap for form guide</span></div>
    <div class="stack">
      ${day.exercises.map((ex) => {
        const exp = st.expandedEx === ex.id;
        return `
          <div class="ex-card ${exp ? 'expanded' : ''}">
            <button class="ex-head" data-action="toggle-ex" data-id="${ex.id}">
              <div class="ex-thumb">${ASCEND.illustrate(ex.illus)}</div>
              <div class="ex-info">
                <div class="ex-name">${ex.name}</div>
                <div class="ex-meta num">${ex.sets[diff]} sets × ${ex.reps[diff]} · Rest ${ex.rest[diff] ? ex.rest[diff] + 's' : 'None'}</div>
                <div class="tiny accent mt-6" style="font-weight:600;">${ex.group} · ${ex.equipment}</div>
              </div>
              <span class="muted" style="font-size:18px;">${exp ? '−' : '+'}</span>
            </button>
            ${exp ? `
              <div class="ex-body">
                <div class="ex-illus-large">${ASCEND.illustrate(ex.illus)}</div>
                <div class="mt-12 small"><strong style="color:var(--text);">Muscles targeted:</strong> <span class="muted">${ex.muscles}</span></div>
                <div class="mt-8 small"><strong style="color:var(--text);">How to perform:</strong></div>
                <ul class="cue-list">${ex.instructions.map((c) => `<li>${c}</li>`).join('')}</ul>
                <div class="mt-8 small"><strong style="color:var(--warn);">Common mistakes:</strong> <span class="muted">${ex.mistakes.join(' · ')}</span></div>
                <div class="mt-8 callout callout-info small"><strong>Easier alternative:</strong> ${ex.alternative}</div>
                <div class="mt-8 tiny muted"><strong>Safety:</strong> ${ex.safety}</div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
    </div>

    <!-- Cooldown -->
    <div class="section-head"><h3 class="section-title">Cooldown & Recovery</h3></div>
    <div class="card card-compact">
      <ul class="cue-list" style="margin:0;">
        ${day.cooldown.map((c) => `<li>${c}</li>`).join('')}
      </ul>
    </div>
  `;
}

function renderPushupLab(st, s) {
  const tests = [...s.pushupTests].sort((a, b) => a.date.localeCompare(b.date));
  const best = ASCEND.store.getPushupPR();
  const chartPts = tests.map((t) => ({
    label: t.date.slice(5),
    value: Number(t.reps) || 0
  }));

  return `
    <div class="card-hero">
      <div class="row-between">
        <div>
          <span class="badge badge-accent">PUSH-UP PROGRESSION LAB</span>
          <h2 style="margin:8px 0 4px;font-size:20px;font-weight:800;">Smart Strength, Not Burnout</h2>
          <p class="small muted" style="margin:0;">Built for your current 15–20 rep range. Progress with quality reps, tempo, and leverage — never endless daily exhaustion.</p>
        </div>
        ${ASCEND.charts.ring(Math.min(100, Math.round((best / 35) * 100)), 72, 6, String(best), 'MAX')}
      </div>
    </div>

    <!-- Push-Up Test & Chart -->
    <div class="section-head">
      <h3 class="section-title">Max-Rep Test Tracker</h3>
      <button class="section-action" data-action="open-pu-test">+ Log Test</button>
    </div>
    <div class="card">
      ${ASCEND.charts.lineChart(chartPts, { unit: ' reps', minZero: true, height: 150, emptyText: 'Log your first push-up test to track progress.' })}
      <div class="divider"></div>
      <div class="stack" style="gap:8px;">
        ${[...tests].reverse().slice(0, 5).map((t) => `
          <div class="row-between small" style="padding:8px 10px;border-radius:10px;background:var(--surface-2);">
            <div>
              <div style="font-weight:700;">${t.variation} — <span class="accent num">${t.reps} reps</span></div>
              <div class="tiny muted">${t.date}${t.note ? ' · ' + t.note : ''}</div>
            </div>
            <button class="icon-btn" style="width:28px;height:28px;" data-action="delete-pu-test" data-id="${t.id}" aria-label="Delete test">×</button>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Progression Ladder -->
    <div class="section-head"><h3 class="section-title">8 Push-Up Variations</h3><span class="tiny muted">Level 1 → 5</span></div>
    <div class="stack">
      ${ASCEND.data.pushupLab.map((v) => {
        const exp = st.expandedEx === v.id;
        return `
          <div class="ex-card ${exp ? 'expanded' : ''}">
            <button class="ex-head" data-action="toggle-ex" data-id="${v.id}">
              <div class="ex-thumb">${ASCEND.illustrate(v.illus)}</div>
              <div class="ex-info">
                <div class="row" style="gap:6px;">
                  <div class="ex-name">${v.name}</div>
                </div>
                <div class="ex-meta">Lvl ${v.level} · ${v.levelLabel} · ${v.setsReps}</div>
              </div>
              <span class="muted" style="font-size:18px;">${exp ? '−' : '+'}</span>
            </button>
            ${exp ? `
              <div class="ex-body">
                <div class="ex-illus-large">${ASCEND.illustrate(v.illus)}</div>
                <div class="mt-12 small"><strong>Target muscles:</strong> <span class="muted">${v.muscles}</span></div>
                <div class="mt-8 small"><strong>Correct technique:</strong></div>
                <ul class="cue-list">${v.technique.map((c) => `<li>${c}</li>`).join('')}</ul>
                <div class="mt-8 small"><strong style="color:var(--warn);">Common mistakes:</strong> <span class="muted">${v.mistakes.join(' · ')}</span></div>
                <div class="mt-8 callout small"><strong>Progression path:</strong> ${v.progression}</div>
                <div class="mt-8 tiny muted"><strong>Easier alternative:</strong> ${v.alternative}</div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderDbLibrary(st) {
  const cats = ['All', 'Chest', 'Shoulders', 'Back', 'Biceps', 'Triceps', 'Legs', 'Core'];
  const q = (st.dbSearch || '').trim().toLowerCase();
  const list = ASCEND.data.dbLibrary.filter((ex) => {
    const catOk = st.dbCategory === 'All' || ex.category === st.dbCategory;
    const qOk = !q || ex.name.toLowerCase().includes(q) || ex.muscles.toLowerCase().includes(q) || ex.category.toLowerCase().includes(q);
    return catOk && qOk;
  });

  return `
    <div class="callout mb-12">
      <div style="font-weight:700;color:var(--text);margin-bottom:4px;">Fixed-Weight 5 kg Mastery</div>
      <div class="tiny muted">No heavier plates needed — increase challenge using slow 3-1-1 tempo, pauses, single-arm/single-leg work, and gradual rep progression.</div>
    </div>

    <div class="search-wrap">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
      <input class="input" id="db-search-input" type="search" placeholder="Search 5 kg exercise or muscle..." value="${escapeAttr(st.dbSearch)}" />
    </div>

    <div class="chips">
      ${cats.map((c) => `<button class="chip ${st.dbCategory === c ? 'active' : ''}" data-action="db-cat" data-cat="${c}">${c}</button>`).join('')}
    </div>

    <div class="stack">
      ${list.length === 0 ? `<div class="card small muted" style="text-align:center;">No exercises match that search.</div>` : list.map((ex) => {
        const exp = st.expandedEx === ex.id;
        return `
          <div class="ex-card ${exp ? 'expanded' : ''}">
            <button class="ex-head" data-action="toggle-ex" data-id="${ex.id}">
              <div class="ex-thumb">${ASCEND.illustrate(ex.illus)}</div>
              <div class="ex-info">
                <div class="ex-name">${ex.name}</div>
                <div class="ex-meta">${ex.category} · ${ex.setsReps} · Rest ${ex.rest}</div>
              </div>
              <span class="muted" style="font-size:18px;">${exp ? '−' : '+'}</span>
            </button>
            ${exp ? `
              <div class="ex-body">
                <div class="ex-illus-large">${ASCEND.illustrate(ex.illus)}</div>
                <div class="mt-12 small"><strong>Muscles:</strong> <span class="muted">${ex.muscles}</span></div>
                <div class="mt-8 small"><strong>Step-by-step:</strong></div>
                <ul class="cue-list">${ex.steps.map((c) => `<li>${c}</li>`).join('')}</ul>
                <div class="mt-8 callout callout-info small"><strong>Easier alternative:</strong> ${ex.alternative}</div>
                <div class="mt-8 tiny muted"><strong>Safety tip:</strong> ${ex.safety}</div>
              </div>
            ` : ''}
          </div>
        `;
      }).join('')}
    </div>

    <div class="section-head"><h3 class="section-title">5 Progressive Overload Levers</h3></div>
    <div class="stack">
      ${ASCEND.data.fixedWeightStrategies.map((strat, i) => `
        <div class="card card-compact">
          <div class="row" style="align-items:flex-start;">
            <span class="badge badge-accent num">0${i + 1}</span>
            <div>
              <div style="font-size:13.5px;font-weight:700;">${strat.title}</div>
              <div class="tiny muted mt-6">${strat.text}</div>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderPhysique() {
  return `
    <div class="callout mb-12">
      <div style="font-weight:700;color:var(--text);margin-bottom:4px;">Balanced Aesthetic Development</div>
      <div class="tiny muted">Built for sustainable strength, posture, and proportionate muscle development at home — without unrealistic timelines or body-weight pressure.</div>
    </div>

    <div class="stack">
      ${ASCEND.data.physiquePlans.map((plan, idx) => `
        <div class="card">
          <div class="row-between mb-8">
            <span class="badge badge-accent">0${idx + 1} · ${plan.tag}</span>
          </div>
          <h3 style="margin:0 0 4px;font-size:17px;font-weight:800;">${plan.title}</h3>
          <p class="small muted" style="margin:0 0 8px;">${plan.goal}</p>
          <div class="tiny accent" style="font-weight:700;margin-bottom:8px;">${plan.weekly}</div>
          <ul class="cue-list" style="margin:0;">
            ${plan.moves.map((m) => `<li>${m}</li>`).join('')}
          </ul>
          <div class="callout callout-info small mt-12"><strong>Form & focus cue:</strong> ${plan.tip}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function escapeAttr(str) {
  return String(str || '').replace(/"/g, '&quot;');
}

/* =========================================================
   ASCEND 2.0 — Main Controller & Interactive Engine
   5 tabs: home | workout | activity | progress | profile
   ========================================================= */

(function () {
  let currentTab = 'home';
  let deferredInstallPrompt = null;
  let elapsedInterval = null;
  let restInterval = null;
  let restRemaining = 0;
  let eyeInterval = null;
  let eyeSec = 0;
  let activeModal = null;
  let motionHandler = null;
  let lastStepAt = 0;

  const $main = () => document.getElementById('app-main');
  const $modal = () => document.getElementById('modal-root');
  const $toast = () => document.getElementById('toast-root');

  function applyTheme() {
    const t = ASCEND.store.get().settings.theme || 'lime';
    document.documentElement.setAttribute('data-theme', t);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = t === 'emerald' ? '#060a09' : t === 'slate' ? '#090c11' : '#070709';
  }

  function showToast(msg) {
    const root = $toast();
    if (!root) return;
    root.innerHTML = `<div class="toast">${msg}</div>`;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => { root.innerHTML = ''; }, 2600);
  }

  function updateHeader() {
    const el = document.getElementById('header-streak');
    if (el) el.textContent = `${ASCEND.store.getCurrentStreak()}d`;
    document.querySelectorAll('.bottom-nav .nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === currentTab);
    });
  }

  function render() {
    applyTheme();
    updateHeader();
    const fn = ASCEND.views[currentTab] || ASCEND.views.home;
    $main().innerHTML = fn();

    // If on Activity → Running, draw live map if Leaflet loaded or SVG fallback
    if (currentTab === 'activity' && ASCEND.activityState.subTab === 'running') {
      ASCEND.running.renderMapInto('live-run-map', ASCEND.running.state.points);
    }
  }

  function navigate(tab) {
    currentTab = tab;
    window.scrollTo({ top: 0, behavior: 'instant' });
    render();
  }

  function openModal(cfg) {
    activeModal = cfg;
    renderModal();
  }

  function closeModal() {
    activeModal = null;
    clearInterval(elapsedInterval);
    clearInterval(eyeInterval);
    $modal().innerHTML = '';
  }

  /* ---------------------------------------------------------
     ACTIVE WORKOUT ENGINE (with animated 3-phase demos)
     --------------------------------------------------------- */
  function startOrResumeWorkout(dayNum) {
    const s = ASCEND.store.get();
    const prog = ASCEND.store.getProgramDay(dayNum);
    if (!s.activeSession || s.activeSession.programDay !== prog.day) {
      ASCEND.store.update((st) => {
        st.activeSession = {
          programDay: prog.day,
          title: prog.title,
          type: prog.type,
          muscles: [...prog.muscles],
          startedAt: Date.now(),
          exercises: prog.exIds.map((id) => {
            const ex = ASCEND.store.getExercise(id);
            const nSets = parseInt(ex?.sets, 10) || 3;
            return {
              id: ex.id,
              name: ex.name,
              illus: ex.illus,
              targetReps: ex.reps,
              restSec: parseInt(ex.rest, 10) || 60,
              steps: ex.steps,
              alt: ex.alt,
              usingAlt: false,
              showDemo: false,
              demoPhase: 'play',
              sets: Array.from({ length: nSets }, () => ({ reps: '', note: '', done: false }))
            };
          })
        };
      });
    }
    openModal({ type: 'active-workout' });
  }

  function startRestTimer(sec) {
    clearInterval(restInterval);
    restRemaining = Math.max(0, Number(sec) || 60);
    updateRestUI();
    restInterval = setInterval(() => {
      restRemaining--;
      if (restRemaining <= 0) {
        clearInterval(restInterval);
        restRemaining = 0;
        ASCEND.audio.chime('done');
        showToast('Rest finished — next set!');
      }
      updateRestUI();
    }, 1000);
  }

  function updateRestUI() {
    const slot = document.getElementById('rest-timer-slot');
    if (!slot) return;
    if (restRemaining <= 0) { slot.innerHTML = ''; return; }
    slot.innerHTML = `
      <div class="timer-banner">
        <div>
          <div class="tiny" style="font-weight:700;letter-spacing:0.08em;">REST TIMER</div>
          <div class="timer-big">${Math.floor(restRemaining / 60)}:${String(restRemaining % 60).padStart(2, '0')}</div>
        </div>
        <div class="row" style="gap:6px;">
          <button class="btn btn-secondary btn-sm" data-action="rest-adjust" data-d="-15">−15s</button>
          <button class="btn btn-secondary btn-sm" data-action="rest-adjust" data-d="15">+15s</button>
          <button class="btn btn-ghost btn-sm" data-action="rest-skip">Skip</button>
        </div>
      </div>
    `;
  }

  function startElapsedTicker() {
    clearInterval(elapsedInterval);
    elapsedInterval = setInterval(() => {
      const el = document.getElementById('session-elapsed');
      const sess = ASCEND.store.get().activeSession;
      if (!el || !sess) return;
      const s = Math.max(0, Math.floor((Date.now() - sess.startedAt) / 1000));
      el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    }, 1000);
  }

  /* ---------------------------------------------------------
     FOREGROUND ACCELEROMETER STEP COUNTER (DeviceMotionEvent)
     Honest active-screen counting only (not background service)
     --------------------------------------------------------- */
  function stopMotionCounter() {
    if (motionHandler) {
      window.removeEventListener('devicemotion', motionHandler);
      motionHandler = null;
    }
    ASCEND.activityState.motionActive = false;
  }

  async function toggleMotionCounter() {
    const st = ASCEND.activityState;
    if (st.motionActive) {
      stopMotionCounter();
      st.motionStatus = 'Stopped. Steps saved for today.';
      render();
      return;
    }
    if (typeof DeviceMotionEvent === 'undefined') {
      st.motionStatus = 'Motion sensor not available on this device/browser.';
      render();
      return;
    }
    if (typeof DeviceMotionEvent.requestPermission === 'function') {
      try {
        const perm = await DeviceMotionEvent.requestPermission();
        if (perm !== 'granted') {
          st.motionStatus = 'Motion permission denied.';
          render();
          return;
        }
      } catch (_) {
        st.motionStatus = 'Unable to request motion permission.';
        render();
        return;
      }
    }
    st.motionActive = true;
    st.motionSessionSteps = 0;
    st.motionStatus = 'Listening to phone motion while screen stays open…';
    let lastMag = 0;
    motionHandler = (ev) => {
      const a = ev.accelerationIncludingGravity;
      if (!a) return;
      const mag = Math.sqrt((a.x || 0) ** 2 + (a.y || 0) ** 2 + (a.z || 0) ** 2);
      const delta = Math.abs(mag - lastMag);
      lastMag = mag;
      const now = Date.now();
      // Simple step peak detector with 340ms debounce
      if (delta > 3.2 && now - lastStepAt > 340) {
        lastStepAt = now;
        st.motionSessionSteps++;
        ASCEND.store.addWalkingSteps(ASCEND.store.todayISO(), 1, 'sensor-foreground');
        if (currentTab === 'activity' && st.subTab === 'walking') render();
      }
    };
    window.addEventListener('devicemotion', motionHandler);
    render();
  }

  /* ---------------------------------------------------------
     MODALS
     --------------------------------------------------------- */
  function renderModal() {
    if (!activeModal) { $modal().innerHTML = ''; return; }
    let html = '';
    switch (activeModal.type) {
      case 'active-workout': html = modalActiveWorkout(); break;
      case 'finish-workout': html = modalFinishWorkout(); break;
      case 'pu-log': html = modalPushupLog(); break;
      case 'db-log': html = modalDbLog(activeModal.exId); break;
      case 'sync-steps': html = modalSyncSteps(); break;
      case 'view-run': html = modalViewRun(activeModal.runId); break;
      case 'manual-log': html = modalManualLog(); break;
      case 'routine': html = modalRoutine(); break;
      case 'nutrition': html = modalNutrition(); break;
      case 'wellness': html = modalWellness(); break;
      case 'edit-profile': html = modalEditProfile(); break;
      case 'install': html = modalInstall(); break;
      case 'reset-confirm': html = modalResetConfirm(); break;
    }
    $modal().innerHTML = html;

    if (activeModal.type === 'active-workout') {
      updateRestUI();
      startElapsedTicker();
    } else if (activeModal.type === 'view-run') {
      const r = ASCEND.store.get().runs.find((x) => x.id === activeModal.runId);
      if (r) {
        ASCEND.running.ensureLeaflet().then(() => ASCEND.running.renderMapInto('saved-run-map', r.points));
        ASCEND.running.renderMapInto('saved-run-map', r.points);
      }
    }
  }

  function modalActiveWorkout() {
    const sess = ASCEND.store.get().activeSession;
    if (!sess) return '';
    const total = sess.exercises.reduce((a, e) => a + e.sets.length, 0);
    const done = sess.exercises.reduce((a, e) => a + e.sets.filter((x) => x.done).length, 0);
    const pct = total ? Math.round((done / total) * 100) : 0;
    const secs = Math.max(0, Math.floor((Date.now() - sess.startedAt) / 1000));
    return `
      <div class="overlay">
        <div class="sheet sheet-full">
          <div class="sheet-header">
            <button class="btn btn-ghost btn-sm" data-action="close-modal">Hide</button>
            <div style="text-align:center;">
              <div class="tiny accent" style="font-weight:800;">DAY ${sess.programDay} · LIVE</div>
              <div class="num small" style="font-weight:700;" id="session-elapsed">${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}</div>
            </div>
            <button class="btn btn-danger btn-sm" data-action="discard-session">End</button>
          </div>
          <div class="sheet-body">
            <div class="row-between mb-8">
              <strong style="font-size:18px;">${sess.title}</strong>
              <span class="badge badge-accent num">${pct}%</span>
            </div>
            <div class="bar-track mb-12"><div class="bar-fill" style="width:${pct}%"></div></div>
            <div id="rest-timer-slot"></div>

            <div class="stack">
              ${sess.exercises.map((ex, ei) => `
                <div class="ex-card ${ex.sets.every((st) => st.done) ? 'completed' : ''}">
                  <div class="ex-head" style="cursor:default;">
                    <div class="ex-thumb" data-action="active-demo" data-ei="${ei}" style="cursor:pointer;">${ASCEND.illustrate(ex.illus, 'play')}</div>
                    <div class="ex-info" data-action="active-demo" data-ei="${ei}" style="cursor:pointer;">
                      <div class="ex-name">${ex.usingAlt ? ex.alt : ex.name}</div>
                      <div class="ex-meta">${ex.targetReps} · Rest ${ex.restSec}s · Tap demo</div>
                    </div>
                    <button class="btn btn-secondary btn-sm" data-action="swap-alt" data-ei="${ei}">${ex.usingAlt ? 'Main' : 'Alt'}</button>
                  </div>
                  ${ex.showDemo ? `<div style="padding:0 12px 10px;">${ASCEND.demoStage('act_' + ei, ex.illus, ex.demoPhase)}</div>` : ''}
                  <div style="padding:0 12px 12px;display:flex;flex-direction:column;gap:6px;">
                    ${ex.sets.map((st, si) => `
                      <div class="set-row ${st.done ? 'done' : ''}">
                        <span class="small num muted" style="text-align:center;font-weight:700;">${si + 1}</span>
                        <input class="set-input" placeholder="Reps" value="${esc(st.reps)}" data-action="set-field" data-ei="${ei}" data-si="${si}" data-field="reps" />
                        <input class="set-input" placeholder="Note" value="${esc(st.note)}" data-action="set-field" data-ei="${ei}" data-si="${si}" data-field="note" />
                        <button class="check-box ${st.done ? 'checked' : ''}" data-action="toggle-set" data-ei="${ei}" data-si="${si}">✓</button>
                      </div>
                    `).join('')}
                    <button class="btn btn-ghost btn-sm" data-action="add-set" data-ei="${ei}">+ Set</button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
          <div class="sheet-footer">
            <button class="btn btn-primary btn-full btn-lg" data-action="open-finish-workout">FINISH & SAVE WORKOUT</button>
          </div>
        </div>
      </div>
    `;
  }

  function modalFinishWorkout() {
    const sess = ASCEND.store.get().activeSession;
    const mins = sess ? Math.max(5, Math.round((Date.now() - sess.startedAt) / 60000)) : 30;
    const energy = activeModal.energy || 4;
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet">
          <div class="sheet-header"><strong>Save Workout</strong><button class="icon-btn" data-action="back-to-active">×</button></div>
          <div class="sheet-body">
            <div class="field"><label>Duration (min)</label><input id="fin-dur" type="number" class="input num" value="${mins}" /></div>
            <div class="field">
              <label>Energy (1–5)</label>
              <div class="rating-row">${[1, 2, 3, 4, 5].map((n) => `<button class="rating-btn ${energy === n ? 'active' : ''}" data-action="fin-energy" data-val="${n}">${n}</button>`).join('')}</div>
            </div>
            <div class="field"><label>Notes (optional)</label><textarea id="fin-notes" class="textarea" placeholder="Felt strong on push-ups..."></textarea></div>
            <button class="btn btn-primary btn-full btn-lg" data-action="confirm-finish-workout">Save Session</button>
          </div>
        </div>
      </div>
    `;
  }

  function modalPushupLog() {
    const vars = ['Standard Push-Ups', 'Wide Push-Ups', 'Incline Push-Ups', 'Decline Push-Ups', 'Slow-Tempo Push-Ups', 'Close-Grip Push-Ups', 'Pike Push-Ups'];
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet">
          <div class="sheet-header"><strong>Log Push-Up Sets</strong><button class="icon-btn" data-action="close-modal">×</button></div>
          <div class="sheet-body">
            <p class="tiny muted" style="margin:0 0 12px;">Enter your completed working sets (comma-separated). Leave 1–2 clean reps in reserve — no forced daily max-rep tests.</p>
            <div class="field"><label>Variation</label><select id="pu-var" class="select">${vars.map((v) => `<option>${v}</option>`).join('')}</select></div>
            <div class="field"><label>Sets Completed (e.g. 15, 13, 12)</label><input id="pu-sets" class="input num" placeholder="15, 13, 12" value="15, 13, 12" /></div>
            <button class="btn btn-primary btn-full" data-action="save-pu-log">Save Push-Up Session</button>
          </div>
        </div>
      </div>
    `;
  }

  function modalDbLog(exId) {
    const ex = ASCEND.store.getExercise(exId);
    if (!ex) return '';
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet">
          <div class="sheet-header"><strong>Log ${ex.name}</strong><button class="icon-btn" data-action="close-modal">×</button></div>
          <div class="sheet-body">
            <p class="tiny muted" style="margin:0 0 12px;">5 kg dumbbells · Enter clean reps completed per set.</p>
            <div class="field"><label>Sets Completed (e.g. 14, 13, 12)</label><input id="db-sets" class="input num" placeholder="14, 13, 12" value="14, 13, 12" /></div>
            <button class="btn btn-primary btn-full" data-action="save-db-log" data-id="${ex.id}">Save Dumbbell Reps</button>
          </div>
        </div>
      </div>
    `;
  }

  function modalSyncSteps() {
    const cur = ASCEND.store.getWalkingForDate(ASCEND.store.todayISO()).steps;
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet">
          <div class="sheet-header"><strong>Sync Daily Steps</strong><button class="icon-btn" data-action="close-modal">×</button></div>
          <div class="sheet-body">
            <p class="tiny muted" style="margin:0 0 12px;">Enter today’s total steps from Google Fit, Samsung Health, or Health Connect. Replaces today’s total cleanly so steps are never double-counted.</p>
            <div class="field"><label>Steps Today</label><input id="sync-steps-val" type="number" min="0" max="100000" class="input num" value="${cur}" /></div>
            <button class="btn btn-primary btn-full" data-action="save-sync-steps">Save Steps</button>
          </div>
        </div>
      </div>
    `;
  }

  function modalViewRun(runId) {
    const run = ASCEND.store.get().runs.find((r) => r.id === runId);
    if (!run) return '';
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet">
          <div class="sheet-header"><strong>${run.distanceKm.toFixed(2)} km Run</strong><button class="icon-btn" data-action="close-modal">×</button></div>
          <div class="sheet-body">
            <div class="run-map-wrap"><div id="saved-run-map" style="width:100%;height:100%;"></div></div>
            <div class="grid-3 mt-16" style="text-align:center;">
              <div><div class="stat-value accent">${run.distanceKm.toFixed(2)}</div><div class="stat-label">km</div></div>
              <div><div class="stat-value">${ASCEND.running.formatDuration(run.durationSec)}</div><div class="stat-label">Duration</div></div>
              <div><div class="stat-value">${ASCEND.running.formatPace(run.avgPaceSec)}</div><div class="stat-label">Avg /km</div></div>
            </div>
            <div class="card card-compact mt-12 tiny muted stack" style="gap:4px;">
              <div>Date: <strong style="color:var(--text);">${run.date}</strong></div>
              <div>Best pace: <strong style="color:var(--text);">${ASCEND.running.formatPace(run.bestPaceSec)} /km</strong></div>
              <div>Calories (est.): <strong style="color:var(--text);">~${run.caloriesEst || 0} kcal</strong></div>
              <div>Start: ${run.startCoord} · Finish: ${run.endCoord}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function modalManualLog() {
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet">
          <div class="sheet-header"><strong>Log Workout</strong><button class="icon-btn" data-action="close-modal">×</button></div>
          <div class="sheet-body">
            <div class="field"><label>Title</label><input id="ml-title" class="input" value="Home Workout" /></div>
            <div class="grid-2">
              <div class="field"><label>Date</label><input id="ml-date" type="date" class="input" value="${ASCEND.store.todayISO()}" /></div>
              <div class="field"><label>Duration (min)</label><input id="ml-dur" type="number" class="input num" value="35" /></div>
            </div>
            <button class="btn btn-primary btn-full" data-action="save-manual-log">Save Workout</button>
          </div>
        </div>
      </div>
    `;
  }

  function modalRoutine() {
    const s = ASCEND.store.get();
    const mode = s.routineMode || 'weekday';
    const items = s.routines[mode] || [];
    const done = s.routineDone[ASCEND.store.todayISO()] || {};
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet sheet-full">
          <div class="sheet-header"><strong>Daily Schedule</strong><button class="icon-btn" data-action="close-modal">×</button></div>
          <div class="sheet-body">
            <div class="segmented">
              <button class="seg-btn ${mode === 'weekday' ? 'active' : ''}" data-action="routine-mode" data-mode="weekday">Weekday</button>
              <button class="seg-btn ${mode === 'weekend' ? 'active' : ''}" data-action="routine-mode" data-mode="weekend">Weekend</button>
            </div>
            <div class="stack">
              ${items.map((it) => `
                <div class="timeline-item ${done[it.id] ? 'done' : ''}">
                  <input type="time" class="input" style="padding:5px 4px;font-size:11.5px;text-align:center;" value="${it.time}" data-action="edit-routine-time" data-id="${it.id}" />
                  <div data-action="toggle-routine" data-id="${it.id}" style="cursor:pointer;">
                    <div style="font-size:13.5px;font-weight:700;">${it.title}</div>
                    <div class="tiny muted">${it.desc}</div>
                  </div>
                  <button class="check-box ${done[it.id] ? 'checked' : ''}" data-action="toggle-routine" data-id="${it.id}">✓</button>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function modalNutrition() {
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet sheet-full">
          <div class="sheet-header"><strong>Nutrition & Recovery</strong><button class="icon-btn" data-action="close-modal">×</button></div>
          <div class="sheet-body">
            <div class="callout mb-12 small">Simple balanced meals with affordable Pakistani staples. No strict diets, calorie targets, or unnecessary supplements.</div>
            <div class="stack">
              ${ASCEND.data.foods.map((f) => `
                <div class="card card-compact row-between">
                  <div>
                    <strong style="font-size:14px;">${f.name}</strong>
                    <div class="tiny muted mt-6">${f.desc}</div>
                  </div>
                  <span class="badge badge-accent">${f.role}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function modalWellness() {
    const s = ASCEND.store.get();
    const today = ASCEND.store.todayISO();
    const checks = s.wellnessChecks[today] || {};
    const water = s.hydration[today] || 0;
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet sheet-full">
          <div class="sheet-header"><strong>Face & Wellness</strong><button class="icon-btn" data-action="close-modal">×</button></div>
          <div class="sheet-body">
            <p class="tiny muted" style="margin:0 0 12px;">Optional daily habits focused on posture, skin care, eye breaks, and natural presentation.</p>

            <!-- Hydration -->
            <div class="card card-compact row-between mb-12">
              <div><div class="small" style="font-weight:700;">Hydration</div><div class="tiny muted num">${water} / 8 glasses</div></div>
              <div class="row" style="gap:6px;">
                <button class="btn btn-secondary btn-sm" data-action="water-delta" data-d="-1">−</button>
                <button class="btn btn-primary btn-sm" data-action="water-delta" data-d="1">+1</button>
              </div>
            </div>

            <!-- 20-20-20 Eye Break -->
            <div class="card card-compact row-between mb-12">
              <div><div class="small" style="font-weight:700;">20-20-20 Eye Break</div><div class="tiny muted">Look 20 ft away for 20s</div></div>
              <button class="btn btn-secondary btn-sm" id="eye-timer-btn" data-action="start-eye-timer">${eyeSec > 0 ? eyeSec + 's' : 'Start 20s'}</button>
            </div>

            <div class="stack mb-12">
              ${ASCEND.data.faceHabits.map((h) => `
                <div class="check-row ${checks[h.id] ? 'done' : ''}" data-action="toggle-wellness" data-id="${h.id}">
                  <div class="check-box ${checks[h.id] ? 'checked' : ''}">✓</div>
                  <div><div class="small" style="font-weight:600;">${h.label}</div><div class="tiny muted">${h.desc}</div></div>
                </div>
              `).join('')}
            </div>

            <div class="section-head"><h3 class="section-title">Jawline & Anatomy Facts</h3></div>
            <div class="stack">
              ${ASCEND.data.jawlineFacts.map((j) => `
                <div class="card card-compact"><div class="small" style="font-weight:700;">${j.title}</div><div class="tiny muted mt-6">${j.body}</div></div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function modalEditProfile() {
    const p = ASCEND.store.get().profile;
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet">
          <div class="sheet-header"><strong>Personal Details</strong><button class="icon-btn" data-action="close-modal">×</button></div>
          <div class="sheet-body">
            <div class="field"><label>Name</label><input id="ep-name" class="input" value="${esc(p.name)}" /></div>
            <div class="grid-2">
              <div class="field"><label>Age</label><input id="ep-age" type="number" class="input num" value="${p.age}" /></div>
              <div class="field"><label>Height</label><input id="ep-height" class="input" value="${esc(p.height)}" /></div>
            </div>
            <div class="field"><label>Weight (optional, editable)</label><input id="ep-weight" class="input" placeholder="e.g. 50–51 kg" value="${esc(p.weight || '')}" /></div>
            <div class="field"><label>Push-Up Capacity</label><input id="ep-pu" class="input" value="${esc(p.pushupEstimate)}" /></div>
            <button class="btn btn-primary btn-full" data-action="save-profile">Save Profile</button>
          </div>
        </div>
      </div>
    `;
  }

  function modalInstall() {
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet">
          <div class="sheet-header"><strong>Install ASCEND PWA</strong><button class="icon-btn" data-action="close-modal">×</button></div>
          <div class="sheet-body">
            ${deferredInstallPrompt ? `<button class="btn btn-primary btn-full mb-12" data-action="trigger-native-install">Install App Now</button>` : ''}
            <p class="small muted">On Android Chrome, open <strong>https://saqibuilds.github.io/ASCEND/</strong>, tap the menu (<strong>⋮</strong>), and select <strong>Install app</strong> or <strong>Add to Home screen</strong>.</p>
            <div class="callout callout-info tiny mt-12"><strong>Note on Native Android:</strong> True background step counting (Health Connect / hardware sensor) and lock-screen GPS foreground services require wrapping this app with Capacitor or building a native Android app. As a standard PWA, ASCEND provides honest foreground tracking and offline storage.</div>
          </div>
        </div>
      </div>
    `;
  }

  function modalResetConfirm() {
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet">
          <div class="sheet-header"><strong style="color:var(--danger);">Reset All Data?</strong><button class="icon-btn" data-action="close-modal">×</button></div>
          <div class="sheet-body">
            <p class="small muted">This clears workouts, push-up progression, steps, runs, and settings on this device. Export a JSON backup first if you want a copy.</p>
            <div class="grid-2 mt-12">
              <button class="btn btn-secondary" data-action="close-modal">Cancel</button>
              <button class="btn btn-danger" data-action="confirm-reset">Yes, Reset</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ---------------------------------------------------------
     EVENT HANDLERS
     --------------------------------------------------------- */
  document.addEventListener('click', (e) => {
    const nav = e.target.closest('[data-nav]');
    if (nav) { navigate(nav.dataset.nav); return; }

    const el = e.target.closest('[data-action]');
    if (!el) return;
    const a = el.dataset.action;

    if (a === 'overlay-close' && e.target === el) { closeModal(); return; }

    switch (a) {
      case 'close-modal': closeModal(); break;
      case 'open-install': openModal({ type: 'install' }); break;
      case 'trigger-native-install':
        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          deferredInstallPrompt.userChoice.finally(() => { deferredInstallPrompt = null; closeModal(); });
        }
        break;
      case 'open-edit-profile': openModal({ type: 'edit-profile' }); break;
      case 'open-routine': openModal({ type: 'routine' }); break;
      case 'open-nutrition': openModal({ type: 'nutrition' }); break;
      case 'open-wellness': openModal({ type: 'wellness' }); break;
      case 'open-manual-log': openModal({ type: 'manual-log' }); break;
      case 'open-pu-log': openModal({ type: 'pu-log' }); break;
      case 'open-db-log': openModal({ type: 'db-log', exId: el.dataset.id }); break;
      case 'open-sync-steps': openModal({ type: 'sync-steps' }); break;
      case 'view-run': openModal({ type: 'view-run', runId: el.dataset.id }); break;
      case 'reset-data': openModal({ type: 'reset-confirm' }); break;

      case 'jump-activity':
        ASCEND.activityState.subTab = el.dataset.sub || 'walking';
        navigate('activity');
        break;
      case 'activity-subtab':
        ASCEND.activityState.subTab = el.dataset.sub;
        render();
        break;

      // Workout tabs & demos
      case 'workout-subtab':
        ASCEND.workoutState.subTab = el.dataset.sub;
        ASCEND.workoutState.expandedId = null;
        render();
        break;
      case 'select-program-day':
        ASCEND.workoutState.selectedDay = Number(el.dataset.day);
        render();
        break;
      case 'lib-cat':
        ASCEND.workoutState.selectedCat = el.dataset.cat;
        ASCEND.workoutState.expandedId = null;
        render();
        break;
      case 'toggle-ex':
        ASCEND.workoutState.expandedId = ASCEND.workoutState.expandedId === el.dataset.id ? null : el.dataset.id;
        render();
        break;
      case 'set-demo-phase': {
        const key = el.dataset.ex;
        const phase = el.dataset.phase;
        if (key.startsWith('act_')) {
          const ei = Number(key.slice(4));
          ASCEND.store.update((s) => { if (s.activeSession?.exercises[ei]) s.activeSession.exercises[ei].demoPhase = phase; });
          renderModal();
        } else {
          ASCEND.workoutState.demoPhases[key] = phase;
          render();
        }
        break;
      }

      // Active workout
      case 'start-workout': startOrResumeWorkout(Number(el.dataset.day)); break;
      case 'active-demo':
        ASCEND.store.update((s) => {
          const ex = s.activeSession?.exercises[Number(el.dataset.ei)];
          if (ex) ex.showDemo = !ex.showDemo;
        });
        renderModal();
        break;
      case 'swap-alt':
        ASCEND.store.update((s) => {
          const ex = s.activeSession?.exercises[Number(el.dataset.ei)];
          if (ex) ex.usingAlt = !ex.usingAlt;
        });
        renderModal();
        break;
      case 'toggle-set': {
        let rest = 0;
        ASCEND.store.update((s) => {
          const ex = s.activeSession?.exercises[Number(el.dataset.ei)];
          if (!ex) return;
          const st = ex.sets[Number(el.dataset.si)];
          st.done = !st.done;
          if (st.done && ex.restSec > 0) rest = ex.restSec;
        });
        ASCEND.audio.chime('tick');
        renderModal();
        if (rest > 0) startRestTimer(rest);
        break;
      }
      case 'add-set':
        ASCEND.store.update((s) => { s.activeSession?.exercises[Number(el.dataset.ei)].sets.push({ reps: '', note: '', done: false }); });
        renderModal();
        break;
      case 'rest-adjust': restRemaining = Math.max(5, restRemaining + Number(el.dataset.d)); updateRestUI(); break;
      case 'rest-skip': clearInterval(restInterval); restRemaining = 0; updateRestUI(); break;
      case 'discard-session':
        clearInterval(restInterval); restRemaining = 0;
        ASCEND.store.update((s) => { s.activeSession = null; });
        closeModal(); render();
        break;
      case 'open-finish-workout': openModal({ type: 'finish-workout', energy: 4 }); break;
      case 'back-to-active': openModal({ type: 'active-workout' }); break;
      case 'fin-energy': activeModal.energy = Number(el.dataset.val); renderModal(); break;
      case 'confirm-finish-workout': {
        const sess = ASCEND.store.get().activeSession;
        if (!sess) break;
        const dur = Math.max(1, Number(document.getElementById('fin-dur')?.value) || 30);
        const notes = (document.getElementById('fin-notes')?.value || '').trim();
        ASCEND.store.update((s) => {
          s.logs.push({ id: 'log_' + Date.now(), date: ASCEND.store.todayISO(), programDay: sess.programDay, title: sess.title, duration: dur, energy: activeModal.energy || 4, notes });
          // Auto-feed any completed push-up sets into Push-Up Progression!
          sess.exercises.forEach((ex) => {
            if (ex.name.toLowerCase().includes('push-up')) {
              const vals = ex.sets.filter((x) => x.done).map((x) => parseInt(x.reps, 10)).filter((n) => n > 0);
              if (vals.length) {
                s.pushupSessions.push({ id: 'pu_' + Date.now() + Math.random().toString(36).slice(2, 5), date: ASCEND.store.todayISO(), variation: ex.name, sets: vals, bestSet: Math.max(...vals), totalReps: vals.reduce((a, b) => a + b, 0) });
              }
            } else if (ex.sets.some((x) => x.done && parseInt(x.reps, 10) > 0)) {
              const vals = ex.sets.filter((x) => x.done).map((x) => parseInt(x.reps, 10)).filter((n) => n > 0);
              if (vals.length) {
                s.dbLogs[ex.id] = s.dbLogs[ex.id] || [];
                s.dbLogs[ex.id].push({ date: ASCEND.store.todayISO(), sets: vals, best: Math.max(...vals), total: vals.reduce((a, b) => a + b, 0) });
              }
            }
          });
          s.activeSession = null;
        });
        clearInterval(restInterval); restRemaining = 0;
        ASCEND.audio.chime('complete');
        closeModal(); showToast('Workout saved!'); render();
        break;
      }

      // Push-Up & DB logging
      case 'save-pu-log': {
        const variation = document.getElementById('pu-var').value;
        const vals = (document.getElementById('pu-sets').value || '').split(',').map((n) => parseInt(n.trim(), 10)).filter((n) => n > 0);
        if (!vals.length) { showToast('Enter rep numbers'); return; }
        ASCEND.store.update((s) => {
          s.pushupSessions.push({ id: 'pu_' + Date.now(), date: ASCEND.store.todayISO(), variation, sets: vals, bestSet: Math.max(...vals), totalReps: vals.reduce((a, b) => a + b, 0) });
        });
        closeModal(); showToast('Push-up session saved!'); render();
        break;
      }
      case 'delete-pu-session':
        ASCEND.store.update((s) => { s.pushupSessions = s.pushupSessions.filter((x) => x.id !== el.dataset.id); });
        render();
        break;
      case 'save-db-log': {
        const id = el.dataset.id;
        const vals = (document.getElementById('db-sets').value || '').split(',').map((n) => parseInt(n.trim(), 10)).filter((n) => n > 0);
        if (!vals.length) { showToast('Enter rep numbers'); return; }
        ASCEND.store.update((s) => {
          s.dbLogs[id] = s.dbLogs[id] || [];
          s.dbLogs[id].push({ date: ASCEND.store.todayISO(), sets: vals, best: Math.max(...vals), total: vals.reduce((a, b) => a + b, 0) });
        });
        closeModal(); showToast('Dumbbell reps logged!'); render();
        break;
      }

      // Walking & Running
      case 'toggle-motion-steps': toggleMotionCounter(); break;
      case 'save-sync-steps': {
        const steps = parseInt(document.getElementById('sync-steps-val').value, 10) || 0;
        ASCEND.store.setWalkingSteps(ASCEND.store.todayISO(), steps, 'manual');
        closeModal(); showToast('Daily steps updated'); render();
        break;
      }
      case 'run-start':
        ASCEND.running.start(() => {
          if (currentTab === 'activity' && ASCEND.activityState.subTab === 'running') {
            const t = document.getElementById('live-run-time');
            const d = document.getElementById('live-run-dist');
            const p = document.getElementById('live-run-pace');
            const k = document.getElementById('live-run-kcal');
            if (t && ASCEND.running.state.status !== 'idle') {
              const r = ASCEND.running.state;
              t.textContent = ASCEND.running.formatDuration(r.elapsedSec);
              d && (d.textContent = r.distanceKm.toFixed(2));
              const avg = r.distanceKm >= 0.05 ? Math.round(r.elapsedSec / r.distanceKm) : null;
              p && (p.textContent = ASCEND.running.formatPace(r.currentPaceSec || avg));
              k && (k.textContent = '~' + ASCEND.running.estCalories(r.distanceKm));
            } else {
              render();
            }
          }
        });
        render();
        break;
      case 'run-pause': ASCEND.running.pause(() => render()); break;
      case 'run-finish':
        ASCEND.running.finish((saved) => {
          ASCEND.audio.chime('complete');
          showToast(saved && saved.distanceKm > 0 ? `Run saved (${saved.distanceKm} km)!` : 'Run ended');
          render();
        });
        break;
      case 'delete-run':
        ASCEND.store.update((s) => { s.runs = s.runs.filter((r) => r.id !== el.dataset.id); });
        render();
        break;

      // Progress
      case 'progress-range': ASCEND.progressState.range = Number(el.dataset.range); render(); break;
      case 'save-manual-log':
        ASCEND.store.update((s) => {
          s.logs.push({ id: 'log_' + Date.now(), date: document.getElementById('ml-date').value || ASCEND.store.todayISO(), title: document.getElementById('ml-title').value || 'Home Workout', duration: Number(document.getElementById('ml-dur').value) || 35, energy: 4 });
        });
        closeModal(); showToast('Workout logged!'); render();
        break;
      case 'delete-log':
        ASCEND.store.update((s) => { s.logs = s.logs.filter((l) => l.id !== el.dataset.id); });
        render();
        break;

      // Routine & Wellness
      case 'routine-mode': ASCEND.store.update((s) => { s.routineMode = el.dataset.mode; }); renderModal(); break;
      case 'toggle-routine': {
        const d = ASCEND.store.todayISO();
        ASCEND.store.update((s) => { s.routineDone[d] = s.routineDone[d] || {}; s.routineDone[d][el.dataset.id] = !s.routineDone[d][el.dataset.id]; });
        renderModal();
        break;
      }
      case 'water-delta': {
        const d = ASCEND.store.todayISO();
        ASCEND.store.update((s) => { s.hydration[d] = Math.max(0, Math.min(20, (s.hydration[d] || 0) + Number(el.dataset.d))); });
        renderModal();
        break;
      }
      case 'toggle-wellness': {
        const d = ASCEND.store.todayISO();
        ASCEND.store.update((s) => { s.wellnessChecks[d] = s.wellnessChecks[d] || {}; s.wellnessChecks[d][el.dataset.id] = !s.wellnessChecks[d][el.dataset.id]; });
        renderModal();
        break;
      }
      case 'start-eye-timer':
        clearInterval(eyeInterval); eyeSec = 20;
        const btn = document.getElementById('eye-timer-btn');
        if (btn) btn.textContent = '20s';
        eyeInterval = setInterval(() => {
          eyeSec--;
          const b = document.getElementById('eye-timer-btn');
          if (eyeSec <= 0) {
            clearInterval(eyeInterval); eyeSec = 0;
            ASCEND.audio.chime('done');
            showToast('Eye break complete!');
            if (b) b.textContent = 'Start 20s';
          } else if (b) b.textContent = eyeSec + 's';
        }, 1000);
        break;

      // Profile & Settings
      case 'save-profile':
        ASCEND.store.update((s) => {
          s.profile.name = (document.getElementById('ep-name').value || 'Saqib').trim();
          s.profile.age = Number(document.getElementById('ep-age').value) || 20;
          s.profile.height = document.getElementById('ep-height').value || "5'6\"";
          s.profile.weight = (document.getElementById('ep-weight').value || '').trim();
          s.profile.pushupEstimate = document.getElementById('ep-pu').value || '15–20 consecutive reps';
        });
        closeModal(); showToast('Profile updated'); render();
        break;
      case 'set-theme': ASCEND.store.update((s) => { s.settings.theme = el.dataset.theme; }); render(); break;
      case 'toggle-setting': {
        const k = el.dataset.key;
        ASCEND.store.update((s) => { s.settings[k] = !s.settings[k]; });
        if (k === 'reminderEnabled' && ASCEND.store.get().settings.reminderEnabled && 'Notification' in window) {
          Notification.requestPermission().catch(() => {});
        }
        render();
        break;
      }
      case 'export-data': {
        const blob = new Blob([ASCEND.store.exportJSON()], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url; link.download = `ascend-backup-${ASCEND.store.todayISO()}.json`;
        document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(url);
        showToast('Backup exported');
        break;
      }
      case 'confirm-reset': ASCEND.store.resetAll(); closeModal(); showToast('Data reset'); render(); break;
    }
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.action === 'set-field') {
      ASCEND.store.update((s) => {
        const ex = s.activeSession?.exercises[Number(t.dataset.ei)];
        if (ex) ex.sets[Number(t.dataset.si)][t.dataset.field] = t.value;
      });
    } else if (t.id === 'setting-step-goal') {
      ASCEND.store.update((s) => { s.settings.dailyStepGoal = Math.max(1000, Number(t.value) || 8000); });
      showToast('Step goal updated');
    } else if (t.id === 'reminder-time') {
      ASCEND.store.update((s) => { s.settings.reminderTime = t.value; });
    } else if (t.dataset.action === 'edit-routine-time') {
      ASCEND.store.update((s) => {
        const mode = s.routineMode || 'weekday';
        const it = s.routines[mode].find((x) => x.id === t.dataset.id);
        if (it) { it.time = t.value; s.routines[mode].sort((x, y) => x.time.localeCompare(y.time)); }
      });
      renderModal();
    } else if (t.id === 'import-json-input' && t.files?.[0]) {
      const r = new FileReader();
      r.onload = () => {
        try { ASCEND.store.importJSON(String(r.result)); showToast('Backup restored!'); render(); }
        catch (_) { showToast('Invalid backup file'); }
      };
      r.readAsText(t.files[0]);
    }
  });

  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstallPrompt = e; });

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' })
        .catch((err) => console.warn('ASCEND SW registration skipped:', err));
    });
  }

  function esc(s) { return String(s || '').replace(/"/g, '&quot;'); }

  render();
})();

/* =========================================================
   ASCEND — App Controller, Active Workout Engine & Modals
   ========================================================= */

(function () {
  let currentTab = 'home';
  let deferredInstallPrompt = null;
  let elapsedInterval = null;
  let restInterval = null;
  let restRemaining = 0;
  let eyeInterval = null;
  let activeModal = null; // { type, ... }
  let nutritionFilter = 'All';

  const $main = () => document.getElementById('app-main');
  const $modal = () => document.getElementById('modal-root');
  const $toast = () => document.getElementById('toast-root');

  function applyTheme() {
    const t = ASCEND.store.get().settings.theme || 'lime';
    document.documentElement.setAttribute('data-theme', t);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = t === 'emerald' ? '#070b0a' : t === 'slate' ? '#0a0d12' : '#08080a';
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
    if (el) {
      const streak = ASCEND.store.getCurrentStreak();
      el.textContent = `🔥 ${streak}d`;
    }
    document.querySelectorAll('.bottom-nav .nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === currentTab);
    });
  }

  function render() {
    applyTheme();
    updateHeader();
    const viewFn = ASCEND.views[currentTab] || ASCEND.views.home;
    $main().innerHTML = viewFn();
    bindSearchInput();
  }

  function navigate(tab) {
    currentTab = tab;
    window.scrollTo({ top: 0, behavior: 'instant' });
    render();
  }

  function bindSearchInput() {
    const inp = document.getElementById('db-search-input');
    if (!inp) return;
    inp.addEventListener('input', (e) => {
      ASCEND.workoutState.dbSearch = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const next = document.getElementById('db-search-input');
      if (next) {
        next.focus();
        try { next.setSelectionRange(pos, pos); } catch (_) {}
      }
    });
  }

  /* ---------------------------------------------------------
     ACTIVE WORKOUT ENGINE
     --------------------------------------------------------- */
  function startOrResumeWorkout(dayNum) {
    const s = ASCEND.store.get();
    const prog = ASCEND.store.getProgramDay(dayNum);
    const diff = s.settings.difficulty;

    if (!s.activeSession || s.activeSession.programDay !== prog.day) {
      ASCEND.store.update((st) => {
        st.activeSession = {
          programDay: prog.day,
          title: prog.title,
          type: prog.type,
          muscles: [...prog.muscles],
          startedAt: Date.now(),
          warmupDone: prog.warmup.map(() => false),
          cooldownDone: prog.cooldown.map(() => false),
          exercises: prog.exercises.map((ex) => {
            const setCount = ex.sets[diff] || 3;
            return {
              id: ex.id,
              name: ex.name,
              illus: ex.illus,
              group: ex.group,
              muscles: ex.muscles,
              targetReps: ex.reps[diff],
              restSec: ex.rest[diff] || 60,
              instructions: ex.instructions,
              alternative: ex.alternative,
              usingAlt: false,
              expanded: false,
              sets: Array.from({ length: setCount }, () => ({
                reps: '',
                note: '',
                done: false
              }))
            };
          })
        };
      });
    }
    openModal({ type: 'active-workout' });
  }

  function startRestTimer(seconds) {
    clearInterval(restInterval);
    restRemaining = Math.max(0, Number(seconds) || 60);
    if (restRemaining <= 0) return;
    updateRestUI();
    restInterval = setInterval(() => {
      restRemaining--;
      if (restRemaining <= 0) {
        clearInterval(restInterval);
        restRemaining = 0;
        ASCEND.audio.chime('done');
        showToast('Rest complete — ready for next set!');
      }
      updateRestUI();
    }, 1000);
  }

  function stopRestTimer() {
    clearInterval(restInterval);
    restRemaining = 0;
    updateRestUI();
  }

  function updateRestUI() {
    const box = document.getElementById('rest-timer-slot');
    if (!box) return;
    if (restRemaining <= 0) {
      box.innerHTML = '';
      return;
    }
    const mm = String(Math.floor(restRemaining / 60)).padStart(1, '0');
    const ss = String(restRemaining % 60).padStart(2, '0');
    box.innerHTML = `
      <div class="timer-banner">
        <div>
          <div class="tiny" style="font-weight:700;color:var(--text-2);letter-spacing:0.08em;">REST TIMER</div>
          <div class="timer-big">${mm}:${ss}</div>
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
      const secs = Math.max(0, Math.floor((Date.now() - sess.startedAt) / 1000));
      const m = Math.floor(secs / 60);
      const s = secs % 60;
      el.textContent = `${m}:${String(s).padStart(2, '0')}`;
    }, 1000);
  }

  function stopElapsedTicker() {
    clearInterval(elapsedInterval);
  }

  /* ---------------------------------------------------------
     MODALS / SHEETS
     --------------------------------------------------------- */
  function openModal(cfg) {
    activeModal = cfg;
    renderModal();
  }

  function closeModal() {
    activeModal = null;
    stopElapsedTicker();
    $modal().innerHTML = '';
  }

  function renderModal() {
    if (!activeModal) { $modal().innerHTML = ''; return; }
    let html = '';
    switch (activeModal.type) {
      case 'active-workout': html = modalActiveWorkout(); break;
      case 'finish-workout': html = modalFinishWorkout(); break;
      case 'pu-test': html = modalPushupTest(); break;
      case 'manual-log': html = modalManualLog(activeModal.logId); break;
      case 'cal-day': html = modalCalDay(activeModal.date); break;
      case 'routine': html = modalRoutine(); break;
      case 'nutrition': html = modalNutrition(); break;
      case 'install': html = modalInstall(); break;
      case 'edit-profile': html = modalEditProfile(); break;
      case 'reset-confirm': html = modalResetConfirm(); break;
    }
    $modal().innerHTML = html;

    if (activeModal.type === 'active-workout') {
      updateRestUI();
      startElapsedTicker();
    }
  }

  function modalActiveWorkout() {
    const s = ASCEND.store.get();
    const sess = s.activeSession;
    if (!sess) return '';
    const prog = ASCEND.store.getProgramDay(sess.programDay);

    const totalSets = sess.exercises.reduce((a, e) => a + e.sets.length, 0);
    const doneSets = sess.exercises.reduce((a, e) => a + e.sets.filter((st) => st.done).length, 0);
    const pct = totalSets ? Math.round((doneSets / totalSets) * 100) : 0;
    const elapsedSec = Math.max(0, Math.floor((Date.now() - sess.startedAt) / 1000));
    const elStr = `${Math.floor(elapsedSec / 60)}:${String(elapsedSec % 60).padStart(2, '0')}`;

    return `
      <div class="overlay">
        <div class="sheet sheet-full">
          <div class="sheet-header">
            <button class="btn btn-ghost btn-sm" data-action="close-modal">Minimize</button>
            <div style="text-align:center;">
              <div class="tiny accent" style="font-weight:800;letter-spacing:0.08em;">DAY ${sess.programDay} · LIVE</div>
              <div class="num small" style="font-weight:700;" id="session-elapsed">${elStr}</div>
            </div>
            <button class="btn btn-danger btn-sm" data-action="discard-session">Discard</button>
          </div>

          <div class="sheet-body">
            <div class="row-between mb-8">
              <div>
                <h2 style="margin:0;font-size:19px;font-weight:800;">${sess.title}</h2>
                <div class="tiny muted num">${doneSets} of ${totalSets} sets completed (${pct}%)</div>
              </div>
              <span class="badge badge-accent num">${pct}%</span>
            </div>
            <div class="bar-track mb-12"><div class="bar-fill" style="width:${pct}%"></div></div>

            <div id="rest-timer-slot"></div>

            <!-- Warm-up Checklist -->
            <div class="eyebrow mb-8">Warm-Up</div>
            <div class="stack mb-12" style="gap:6px;">
              ${prog.warmup.map((w, i) => `
                <div class="check-row ${sess.warmupDone[i] ? 'done' : ''}" data-action="toggle-warmup" data-idx="${i}">
                  <div class="check-box ${sess.warmupDone[i] ? 'checked' : ''}">✓</div>
                  <div class="small">${w}</div>
                </div>
              `).join('')}
            </div>

            <!-- Main Exercises -->
            <div class="eyebrow mb-8">Main Exercises</div>
            <div class="stack mb-12">
              ${sess.exercises.map((ex, ei) => {
                const allDone = ex.sets.every((st) => st.done);
                return `
                  <div class="ex-card ${allDone ? 'completed' : ''} ${ex.expanded ? 'expanded' : ''}">
                    <div class="ex-head" style="cursor:default;">
                      <div class="ex-thumb" data-action="active-toggle-info" data-ei="${ei}" style="cursor:pointer;">${ASCEND.illustrate(ex.illus)}</div>
                      <div class="ex-info" data-action="active-toggle-info" data-ei="${ei}" style="cursor:pointer;">
                        <div class="ex-name">${ex.usingAlt ? ex.alternative : ex.name}</div>
                        <div class="ex-meta">Target: ${ex.targetReps} · Rest ${ex.restSec ? ex.restSec + 's' : '0s'}</div>
                      </div>
                      <button class="btn btn-secondary btn-sm" data-action="swap-alt" data-ei="${ei}" title="Switch to easier alternative">
                        ${ex.usingAlt ? 'Main' : 'Easier'}
                      </button>
                    </div>

                    ${ex.expanded ? `
                      <div style="padding:0 14px 10px;">
                        <div class="ex-illus-large" style="height:126px;margin-top:0;">${ASCEND.illustrate(ex.illus)}</div>
                        <div class="tiny muted mt-8"><strong>Muscles:</strong> ${ex.muscles}</div>
                        <ul class="cue-list tiny">${ex.instructions.map((c) => `<li>${c}</li>`).join('')}</ul>
                      </div>
                    ` : ''}

                    <div style="padding:0 12px 12px;display:flex;flex-direction:column;gap:6px;">
                      <div style="display:grid;grid-template-columns:32px 1fr 1fr 34px;gap:8px;padding:0 10px;" class="tiny muted">
                        <span>SET</span><span style="text-align:center;">REPS</span><span style="text-align:center;">NOTE / TEMPO</span><span style="text-align:center;">✓</span>
                      </div>
                      ${ex.sets.map((set, si) => `
                        <div class="set-row ${set.done ? 'done' : ''}">
                          <span class="small num muted" style="font-weight:700;text-align:center;">${si + 1}</span>
                          <input class="set-input" type="text" placeholder="${ex.targetReps.split(' ')[0]}" value="${escapeAttr(set.reps)}" data-action="set-field" data-ei="${ei}" data-si="${si}" data-field="reps" />
                          <input class="set-input" type="text" placeholder="e.g. clean" value="${escapeAttr(set.note)}" data-action="set-field" data-ei="${ei}" data-si="${si}" data-field="note" />
                          <button class="check-box ${set.done ? 'checked' : ''}" data-action="toggle-set" data-ei="${ei}" data-si="${si}">✓</button>
                        </div>
                      `).join('')}
                      <div class="row mt-6" style="gap:8px;">
                        <button class="btn btn-ghost btn-sm" style="flex:1;" data-action="add-set" data-ei="${ei}">+ Add Set</button>
                        ${ex.restSec > 0 ? `<button class="btn btn-secondary btn-sm" data-action="manual-rest" data-sec="${ex.restSec}">⏱ Rest ${ex.restSec}s</button>` : ''}
                      </div>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>

            <!-- Cooldown Checklist -->
            <div class="eyebrow mb-8">Cooldown</div>
            <div class="stack" style="gap:6px;">
              ${prog.cooldown.map((c, i) => `
                <div class="check-row ${sess.cooldownDone[i] ? 'done' : ''}" data-action="toggle-cooldown" data-idx="${i}">
                  <div class="check-box ${sess.cooldownDone[i] ? 'checked' : ''}">✓</div>
                  <div class="small">${c}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="sheet-footer">
            <button class="btn btn-primary btn-full btn-lg" data-action="open-finish-workout">COMPLETE & LOG SESSION</button>
          </div>
        </div>
      </div>
    `;
  }

  function modalFinishWorkout() {
    const sess = ASCEND.store.get().activeSession;
    if (!sess) return '';
    const mins = Math.max(5, Math.round((Date.now() - sess.startedAt) / 60000));
    const energy = activeModal.energy || 4;
    const recovery = activeModal.recovery || 4;
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet">
          <div class="sheet-header">
            <strong style="font-size:16px;">Finish & Check-In</strong>
            <button class="icon-btn" data-action="back-to-active">×</button>
          </div>
          <div class="sheet-body">
            <div class="callout mb-12">Awesome discipline, Saqib. Log how today felt so your Progress charts stay accurate.</div>
            <div class="field">
              <label>Workout Duration (minutes)</label>
              <input class="input num" id="fin-duration" type="number" min="1" max="240" value="${mins}" />
            </div>
            <div class="field">
              <label>Energy Level (1 = low, 5 = strong)</label>
              <div class="rating-row">
                ${[1, 2, 3, 4, 5].map((n) => `<button class="rating-btn ${energy === n ? 'active' : ''}" data-action="fin-rate" data-field="energy" data-val="${n}">${n}</button>`).join('')}
              </div>
            </div>
            <div class="field">
              <label>Recovery / Readiness (1 = very sore, 5 = fresh)</label>
              <div class="rating-row">
                ${[1, 2, 3, 4, 5].map((n) => `<button class="rating-btn ${recovery === n ? 'active' : ''}" data-action="fin-rate" data-field="recovery" data-val="${n}">${n}</button>`).join('')}
              </div>
            </div>
            <div class="field">
              <label>Personal Notes (optional)</label>
              <textarea class="textarea" id="fin-notes" placeholder="How did form feel? Which move felt stronger today?"></textarea>
            </div>
            <button class="btn btn-primary btn-full btn-lg" data-action="confirm-finish-workout">SAVE WORKOUT</button>
          </div>
        </div>
      </div>
    `;
  }

  function modalPushupTest() {
    const vars = ASCEND.data.pushupLab.map((v) => v.name);
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet">
          <div class="sheet-header">
            <strong style="font-size:16px;">Log Push-Up Max Test</strong>
            <button class="icon-btn" data-action="close-modal">×</button>
          </div>
          <div class="sheet-body">
            <div class="callout callout-info small mb-12">Stop as soon as form breaks (hips sag or partial depth). Clean reps beat forced reps — avoid testing more than once every 1–2 weeks.</div>
            <div class="field">
              <label>Variation</label>
              <select class="select" id="pu-var">${vars.map((v) => `<option value="${v}" ${v === 'Standard Push-Ups' ? 'selected' : ''}>${v}</option>`).join('')}</select>
            </div>
            <div class="grid-2">
              <div class="field">
                <label>Max Clean Reps</label>
                <input class="input num" id="pu-reps" type="number" min="1" max="200" placeholder="e.g. 20" />
              </div>
              <div class="field">
                <label>Date</label>
                <input class="input" id="pu-date" type="date" value="${ASCEND.store.todayISO()}" />
              </div>
            </div>
            <div class="field">
              <label>Notes (optional)</label>
              <input class="input" id="pu-note" type="text" placeholder="e.g. felt solid, clean lockout" />
            </div>
            <button class="btn btn-primary btn-full" data-action="save-pu-test">Save Test Result</button>
          </div>
        </div>
      </div>
    `;
  }

  function modalManualLog(logId) {
    const s = ASCEND.store.get();
    const existing = logId ? s.logs.find((l) => l.id === logId) : null;
    const energy = activeModal.energy ?? (existing ? existing.energy : 4);
    const recovery = activeModal.recovery ?? (existing ? existing.recovery : 4);
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet">
          <div class="sheet-header">
            <strong style="font-size:16px;">${existing ? 'Edit Workout Log' : 'Log Workout / Walk'}</strong>
            <button class="icon-btn" data-action="close-modal">×</button>
          </div>
          <div class="sheet-body">
            <div class="field">
              <label>Session Title</label>
              <input class="input" id="ml-title" type="text" value="${escapeAttr(existing ? existing.title : 'Home Strength Session')}" />
            </div>
            <div class="grid-2">
              <div class="field">
                <label>Date</label>
                <input class="input" id="ml-date" type="date" value="${existing ? existing.date : (activeModal.presetDate || ASCEND.store.todayISO())}" />
              </div>
              <div class="field">
                <label>Type</label>
                <select class="select" id="ml-kind">
                  <option value="strength" ${existing?.kind !== 'recovery' ? 'selected' : ''}>Strength</option>
                  <option value="recovery" ${existing?.kind === 'recovery' ? 'selected' : ''}>Recovery / Walk</option>
                </select>
              </div>
            </div>
            <div class="grid-2">
              <div class="field">
                <label>Duration (min)</label>
                <input class="input num" id="ml-dur" type="number" min="5" max="240" value="${existing ? existing.duration : 35}" />
              </div>
              <div class="field">
                <label>Push-Up Reps (optional)</label>
                <input class="input num" id="ml-pu" type="number" min="0" max="500" value="${existing?.pushups || ''}" placeholder="e.g. 45" />
              </div>
            </div>
            <div class="field">
              <label>Program Day (for muscle tracking)</label>
              <select class="select" id="ml-day">
                ${ASCEND.data.program.map((p) => `<option value="${p.day}" ${(existing?.programDay || 1) === p.day ? 'selected' : ''}>Day ${p.day}: ${p.title}</option>`).join('')}
              </select>
            </div>
            <div class="field">
              <label>Energy (1–5)</label>
              <div class="rating-row">${[1, 2, 3, 4, 5].map((n) => `<button class="rating-btn ${energy === n ? 'active' : ''}" data-action="fin-rate" data-field="energy" data-val="${n}">${n}</button>`).join('')}</div>
            </div>
            <div class="field">
              <label>Recovery / Readiness (1–5)</label>
              <div class="rating-row">${[1, 2, 3, 4, 5].map((n) => `<button class="rating-btn ${recovery === n ? 'active' : ''}" data-action="fin-rate" data-field="recovery" data-val="${n}">${n}</button>`).join('')}</div>
            </div>
            <div class="field">
              <label>Notes</label>
              <textarea class="textarea" id="ml-notes" placeholder="Dumbbell reps, soreness, or quick reflection...">${escapeHtml(existing?.notes || '')}</textarea>
            </div>
            <button class="btn btn-primary btn-full" data-action="save-manual-log" data-id="${existing ? existing.id : ''}">${existing ? 'Update Log' : 'Save Session'}</button>
          </div>
        </div>
      </div>
    `;
  }

  function modalCalDay(date) {
    const logs = ASCEND.store.get().logs.filter((l) => l.date === date);
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet">
          <div class="sheet-header">
            <strong style="font-size:16px;" class="num">${date}</strong>
            <button class="icon-btn" data-action="close-modal">×</button>
          </div>
          <div class="sheet-body">
            ${logs.length === 0
              ? `<p class="small muted">No sessions logged on this date.</p>`
              : logs.map((l) => `
                <div class="card card-compact mb-8">
                  <div style="font-weight:700;">${l.title}</div>
                  <div class="tiny muted num mt-6">${l.duration} min · Energy ${l.energy}/5 · Recovery ${l.recovery}/5</div>
                  ${l.notes ? `<div class="tiny mt-6">${escapeHtml(l.notes)}</div>` : ''}
                </div>
              `).join('')}
            <button class="btn btn-primary btn-full mt-8" data-action="add-log-for-date" data-date="${date}">+ Log Session on ${date}</button>
          </div>
        </div>
      </div>
    `;
  }

  function modalRoutine() {
    const s = ASCEND.store.get();
    const mode = s.routineMode || 'weekday';
    const items = s.routines[mode] || [];
    const today = ASCEND.store.todayISO();
    const doneMap = s.routineDone[today] || {};
    const doneCount = items.filter((i) => doneMap[i.id]).length;

    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet sheet-full">
          <div class="sheet-header">
            <strong style="font-size:16px;">Daily Routine</strong>
            <button class="icon-btn" data-action="close-modal">×</button>
          </div>
          <div class="sheet-body">
            <p class="small muted" style="margin:0 0 12px;">A flexible rhythm built around university life, regular meals, mobility, training, screen breaks, and sleep. Tap any block to mark done, or edit times to fit your day.</p>

            <div class="segmented">
              <button class="seg-btn ${mode === 'weekday' ? 'active' : ''}" data-action="routine-mode" data-mode="weekday">Uni Weekday</button>
              <button class="seg-btn ${mode === 'weekend' ? 'active' : ''}" data-action="routine-mode" data-mode="weekend">Weekend</button>
            </div>

            <div class="row-between small mb-12">
              <span class="muted">Completed today</span>
              <span class="accent num" style="font-weight:700;">${doneCount} / ${items.length}</span>
            </div>

            <div class="stack">
              ${items.map((it) => {
                const checked = !!doneMap[it.id];
                return `
                  <div class="timeline-item ${checked ? 'done' : ''}">
                    <input type="time" class="input" style="padding:5px 4px;font-size:11.5px;text-align:center;" value="${it.time}" data-action="edit-routine-time" data-id="${it.id}" />
                    <div data-action="toggle-routine" data-id="${it.id}" style="cursor:pointer;">
                      <div style="font-size:13.5px;font-weight:700;${checked ? 'text-decoration:line-through;color:var(--text-muted);' : ''}">${it.title}</div>
                      <div class="tiny muted">${it.desc}</div>
                    </div>
                    <button class="check-box ${checked ? 'checked' : ''}" data-action="toggle-routine" data-id="${it.id}">✓</button>
                  </div>
                `;
              }).join('')}
            </div>

            <!-- Add Custom Block -->
            <div class="card card-compact mt-16">
              <div class="small" style="font-weight:700;margin-bottom:8px;">+ Add Flexible Block</div>
              <div class="grid-2" style="margin-bottom:8px;">
                <input id="rt-new-time" class="input" type="time" value="16:00" />
                <input id="rt-new-title" class="input" type="text" placeholder="Block name" />
              </div>
              <input id="rt-new-desc" class="input mb-8" type="text" placeholder="Short note (optional)" />
              <button class="btn btn-secondary btn-full btn-sm" data-action="add-routine-item">Add Block</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function modalNutrition() {
    const roles = ['All', 'Protein', 'Carbs', 'Recovery'];
    const foods = ASCEND.data.foods.filter((f) => nutritionFilter === 'All' || f.role === nutritionFilter);
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet sheet-full">
          <div class="sheet-header">
            <strong style="font-size:16px;">Nutrition & Recovery</strong>
            <button class="icon-btn" data-action="close-modal">×</button>
          </div>
          <div class="sheet-body">
            <div class="callout mb-12">
              <div style="font-weight:700;color:var(--text);">No Strict Diets. No Supplements Needed.</div>
              <div class="tiny muted mt-6">Home-cooked Pakistani meals easily support strength, energy, and recovery on a zero-extra-cost budget.</div>
            </div>

            <div class="section-head" style="margin-top:4px;"><h3 class="section-title">Affordable Pakistani Food Options</h3></div>
            <div class="chips">
              ${roles.map((r) => `<button class="chip ${nutritionFilter === r ? 'active' : ''}" data-action="nutr-filter" data-role="${r}">${r}</button>`).join('')}
            </div>

            <div class="stack">
              ${foods.map((f) => `
                <div class="card card-compact">
                  <div class="row-between">
                    <strong style="font-size:14px;">${f.name}</strong>
                    <span class="badge badge-accent">${f.role}</span>
                  </div>
                  <div class="tiny muted mt-6">${f.desc}</div>
                </div>
              `).join('')}
            </div>

            <div class="section-head"><h3 class="section-title">Simple Daily Meal Rhythm</h3></div>
            <div class="card card-compact stack" style="gap:8px;font-size:13px;">
              <div><strong>Breakfast:</strong> Eggs + whole wheat roti + milk/tea & seasonal fruit</div>
              <div><strong>Lunch:</strong> Daal or chicken + rice/roti + dahi + salad</div>
              <div><strong>Study / Pre-Workout Snack:</strong> Boiled/roasted chana or banana + water</div>
              <div><strong>Dinner:</strong> Home-cooked salan/sabzi + roti + protein side</div>
            </div>

            <div class="section-head"><h3 class="section-title">Why These Habits Matter</h3></div>
            <div class="stack">
              ${ASCEND.data.nutritionPillars.map((p) => `
                <div class="card card-compact">
                  <div style="font-size:13.5px;font-weight:700;">${p.title}</div>
                  <div class="tiny muted mt-6">${p.body}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function modalInstall() {
    const canPrompt = !!deferredInstallPrompt;
    const isFileProto = location.protocol === 'file:';
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet">
          <div class="sheet-header">
            <strong style="font-size:16px;">Install ASCEND on Phone</strong>
            <button class="icon-btn" data-action="close-modal">×</button>
          </div>
          <div class="sheet-body">
            ${canPrompt ? `
              <button class="btn btn-primary btn-full btn-lg mb-12" data-action="trigger-native-install">
                Install ASCEND Now (Native App Icon)
              </button>
            ` : ''}

            <div class="card card-compact mb-12">
              <div class="badge badge-accent mb-8">Option 1 · Zero Hosting (Instant)</div>
              <div class="small muted">Copy <strong style="color:var(--text);">ASCEND-standalone.html</strong> straight onto your Android phone (USB, WhatsApp, or Drive) and open it with Chrome. Everything works 100% offline with persistent saved progress.</div>
              <div class="tiny muted mt-8">Chrome menu (⋮) → <strong>Add to Home screen</strong> pins ASCEND right on your launcher.</div>
            </div>

            <div class="card card-compact mb-12">
              <div class="badge badge-info mb-8">Option 2 · Full Native PWA Install</div>
              <div class="small muted">Android Chrome requires <code>https://</code> to activate offline Service Worker install prompts. Drag the <code>ascend</code> folder once into any free static drop (e.g. Netlify Drop or GitHub Pages) — no code, no credit card, permanently free — then open it on Chrome and tap <strong>Install app</strong>.</div>
            </div>

            ${isFileProto ? `<div class="callout callout-info tiny">You are currently running ASCEND directly from a local file — offline saving works completely via browser storage!</div>` : ''}
            <button class="btn btn-ghost btn-full mt-12" data-action="close-modal">Got it</button>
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
          <div class="sheet-header">
            <strong style="font-size:16px;">Edit Profile</strong>
            <button class="icon-btn" data-action="close-modal">×</button>
          </div>
          <div class="sheet-body">
            <div class="field"><label>Name</label><input class="input" id="ep-name" value="${escapeAttr(p.name)}" /></div>
            <div class="grid-2">
              <div class="field"><label>Age</label><input class="input num" id="ep-age" type="number" value="${p.age}" /></div>
              <div class="field"><label>Height</label><input class="input" id="ep-height" value="${escapeAttr(p.height)}" /></div>
            </div>
            <div class="field"><label>Birthday</label><input class="input" id="ep-bday" value="${escapeAttr(p.birthday)}" /></div>
            <div class="field"><label>Equipment</label><input class="input" id="ep-equip" value="${escapeAttr(p.equipment)}" /></div>
            <div class="field"><label>Objective</label><textarea class="textarea" id="ep-obj">${escapeHtml(p.objective)}</textarea></div>
            <button class="btn btn-primary btn-full" data-action="save-profile">Save Changes</button>
          </div>
        </div>
      </div>
    `;
  }

  function modalResetConfirm() {
    return `
      <div class="overlay" data-action="overlay-close">
        <div class="sheet">
          <div class="sheet-header">
            <strong style="font-size:16px;color:var(--danger);">Reset All Progress?</strong>
            <button class="icon-btn" data-action="close-modal">×</button>
          </div>
          <div class="sheet-body">
            <p class="small muted">This clears workout history, push-up tests, streaks, and wellness check-ins on this device. Consider exporting a JSON backup first.</p>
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
     EVENT DELEGATION
     --------------------------------------------------------- */
  document.addEventListener('click', (e) => {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) {
      navigate(navBtn.dataset.nav);
      return;
    }

    const actEl = e.target.closest('[data-action]');
    if (!actEl) return;
    const action = actEl.dataset.action;

    if (action === 'overlay-close' && e.target === actEl) {
      closeModal();
      return;
    }

    switch (action) {
      case 'close-modal': closeModal(); break;
      case 'open-install': openModal({ type: 'install' }); break;
      case 'dismiss-install':
        ASCEND.store.update((s) => { s.settings.installDismissed = true; });
        render();
        break;
      case 'trigger-native-install':
        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          deferredInstallPrompt.userChoice.finally(() => {
            deferredInstallPrompt = null;
            closeModal();
          });
        }
        break;

      case 'start-workout':
        startOrResumeWorkout(Number(actEl.dataset.day));
        break;
      case 'open-day':
        ASCEND.workoutState.subTab = 'program';
        ASCEND.workoutState.selectedDay = Number(actEl.dataset.day);
        navigate('workout');
        break;
      case 'jump-workout-tab':
        ASCEND.workoutState.subTab = actEl.dataset.sub;
        navigate('workout');
        break;
      case 'workout-subtab':
        ASCEND.workoutState.subTab = actEl.dataset.sub;
        ASCEND.workoutState.expandedEx = null;
        render();
        break;
      case 'select-program-day':
        ASCEND.workoutState.selectedDay = Number(actEl.dataset.day);
        ASCEND.workoutState.expandedEx = null;
        render();
        break;
      case 'toggle-ex':
        ASCEND.workoutState.expandedEx = ASCEND.workoutState.expandedEx === actEl.dataset.id ? null : actEl.dataset.id;
        render();
        break;
      case 'db-cat':
        ASCEND.workoutState.dbCategory = actEl.dataset.cat;
        render();
        break;
      case 'set-difficulty':
        ASCEND.store.update((s) => { s.settings.difficulty = actEl.dataset.lvl; });
        showToast(`Volume set to ${ASCEND.data.diffMult[actEl.dataset.lvl].label}`);
        render();
        break;

      // Active Workout Actions
      case 'toggle-warmup':
        ASCEND.store.update((s) => {
          const i = Number(actEl.dataset.idx);
          s.activeSession.warmupDone[i] = !s.activeSession.warmupDone[i];
        });
        renderModal();
        break;
      case 'toggle-cooldown':
        ASCEND.store.update((s) => {
          const i = Number(actEl.dataset.idx);
          s.activeSession.cooldownDone[i] = !s.activeSession.cooldownDone[i];
        });
        renderModal();
        break;
      case 'active-toggle-info':
        ASCEND.store.update((s) => {
          const ex = s.activeSession.exercises[Number(actEl.dataset.ei)];
          ex.expanded = !ex.expanded;
        });
        renderModal();
        break;
      case 'swap-alt':
        ASCEND.store.update((s) => {
          const ex = s.activeSession.exercises[Number(actEl.dataset.ei)];
          ex.usingAlt = !ex.usingAlt;
        });
        renderModal();
        break;
      case 'toggle-set': {
        const ei = Number(actEl.dataset.ei);
        const si = Number(actEl.dataset.si);
        let restToStart = 0;
        ASCEND.store.update((s) => {
          const ex = s.activeSession.exercises[ei];
          const set = ex.sets[si];
          set.done = !set.done;
          if (set.done && ex.restSec > 0) restToStart = ex.restSec;
        });
        ASCEND.audio.chime('tick');
        renderModal();
        if (restToStart > 0) startRestTimer(restToStart);
        break;
      }
      case 'add-set':
        ASCEND.store.update((s) => {
          s.activeSession.exercises[Number(actEl.dataset.ei)].sets.push({ reps: '', note: '', done: false });
        });
        renderModal();
        break;
      case 'manual-rest':
        startRestTimer(Number(actEl.dataset.sec));
        break;
      case 'rest-adjust':
        restRemaining = Math.max(5, restRemaining + Number(actEl.dataset.d));
        updateRestUI();
        break;
      case 'rest-skip':
        stopRestTimer();
        break;
      case 'discard-session':
        stopRestTimer();
        ASCEND.store.update((s) => { s.activeSession = null; });
        closeModal();
        showToast('Session discarded');
        render();
        break;
      case 'open-finish-workout':
        openModal({ type: 'finish-workout', energy: 4, recovery: 4 });
        break;
      case 'back-to-active':
        openModal({ type: 'active-workout' });
        break;
      case 'fin-rate':
        activeModal[actEl.dataset.field] = Number(actEl.dataset.val);
        renderModal();
        break;
      case 'confirm-finish-workout': {
        const dur = Math.max(1, Number(document.getElementById('fin-duration')?.value) || 30);
        const notes = (document.getElementById('fin-notes')?.value || '').trim();
        const sess = ASCEND.store.get().activeSession;
        if (!sess) break;
        // Count numeric push-up reps logged in session
        let puReps = 0;
        sess.exercises.forEach((ex) => {
          if (ex.name.toLowerCase().includes('push-up')) {
            ex.sets.forEach((st) => {
              const n = parseInt(st.reps, 10);
              if (st.done && !isNaN(n)) puReps += n;
            });
          }
        });
        ASCEND.store.update((s) => {
          s.logs.push({
            id: 'log_' + Date.now(),
            date: ASCEND.store.todayISO(),
            programDay: sess.programDay,
            title: sess.title,
            kind: sess.type === 'recovery' ? 'recovery' : 'strength',
            muscles: sess.muscles,
            duration: dur,
            pushups: puReps,
            energy: activeModal.energy || 4,
            recovery: activeModal.recovery || 4,
            notes
          });
          s.activeSession = null;
        });
        stopRestTimer();
        ASCEND.audio.chime('complete');
        closeModal();
        showToast('Workout saved! Streak updated 🔥');
        render();
        break;
      }

      // Push-Up Lab
      case 'open-pu-test':
        openModal({ type: 'pu-test' });
        break;
      case 'save-pu-test': {
        const variation = document.getElementById('pu-var').value;
        const reps = parseInt(document.getElementById('pu-reps').value, 10);
        const date = document.getElementById('pu-date').value || ASCEND.store.todayISO();
        const note = (document.getElementById('pu-note').value || '').trim();
        if (!reps || reps < 1) { showToast('Enter a valid rep count'); return; }
        ASCEND.store.update((s) => {
          s.pushupTests.push({ id: 'pu_' + Date.now(), date, variation, reps, note });
        });
        ASCEND.audio.chime('complete');
        closeModal();
        showToast(`Logged ${reps} ${variation}!`);
        render();
        break;
      }
      case 'delete-pu-test':
        ASCEND.store.update((s) => {
          s.pushupTests = s.pushupTests.filter((t) => t.id !== actEl.dataset.id);
        });
        render();
        break;

      // Wellness
      case 'wellness-subtab':
        ASCEND.wellnessState.subTab = actEl.dataset.sub;
        render();
        break;
      case 'toggle-wellness': {
        const today = ASCEND.store.todayISO();
        const id = actEl.dataset.id;
        ASCEND.store.update((s) => {
          s.wellnessChecks[today] = s.wellnessChecks[today] || {};
          s.wellnessChecks[today][id] = !s.wellnessChecks[today][id];
        });
        render();
        break;
      }
      case 'water-delta': {
        const today = ASCEND.store.todayISO();
        const d = Number(actEl.dataset.d);
        ASCEND.store.update((s) => {
          s.hydration[today] = Math.max(0, Math.min(20, (s.hydration[today] || 0) + d));
        });
        render();
        break;
      }
      case 'start-eye-timer':
        clearInterval(eyeInterval);
        ASCEND.wellnessState.eyeTimerSec = 20;
        ASCEND.wellnessState.eyeTimerRunning = true;
        render();
        eyeInterval = setInterval(() => {
          ASCEND.wellnessState.eyeTimerSec--;
          const disp = document.getElementById('eye-timer-display');
          if (ASCEND.wellnessState.eyeTimerSec <= 0) {
            clearInterval(eyeInterval);
            ASCEND.wellnessState.eyeTimerRunning = false;
            ASCEND.audio.chime('done');
            showToast('Eye rest complete!');
            if (currentTab === 'wellness') render();
          } else if (disp) {
            disp.textContent = ASCEND.wellnessState.eyeTimerSec + 's';
          }
        }, 1000);
        break;

      // Progress
      case 'progress-range':
        ASCEND.progressState.range = Number(actEl.dataset.range);
        render();
        break;
      case 'cal-shift':
        ASCEND.progressState.calMonthOffset += Number(actEl.dataset.d);
        render();
        break;
      case 'open-cal-day':
        openModal({ type: 'cal-day', date: actEl.dataset.date });
        break;
      case 'open-manual-log':
        openModal({ type: 'manual-log' });
        break;
      case 'add-log-for-date':
        openModal({ type: 'manual-log', presetDate: actEl.dataset.date });
        break;
      case 'edit-log':
        openModal({ type: 'manual-log', logId: actEl.dataset.id });
        break;
      case 'delete-log':
        ASCEND.store.update((s) => { s.logs = s.logs.filter((l) => l.id !== actEl.dataset.id); });
        showToast('Log removed');
        render();
        break;
      case 'save-manual-log': {
        const editId = actEl.dataset.id;
        const pDay = Number(document.getElementById('ml-day').value) || 1;
        const prog = ASCEND.store.getProgramDay(pDay);
        const entry = {
          id: editId || ('log_' + Date.now()),
          date: document.getElementById('ml-date').value || ASCEND.store.todayISO(),
          title: (document.getElementById('ml-title').value || prog.title).trim(),
          kind: document.getElementById('ml-kind').value,
          programDay: pDay,
          muscles: prog.muscles,
          duration: Math.max(1, Number(document.getElementById('ml-dur').value) || 30),
          pushups: Number(document.getElementById('ml-pu').value) || 0,
          energy: activeModal.energy || 4,
          recovery: activeModal.recovery || 4,
          notes: (document.getElementById('ml-notes').value || '').trim()
        };
        ASCEND.store.update((s) => {
          if (editId) {
            const idx = s.logs.findIndex((l) => l.id === editId);
            if (idx >= 0) s.logs[idx] = entry;
          } else {
            s.logs.push(entry);
          }
        });
        closeModal();
        showToast(editId ? 'Log updated' : 'Session saved!');
        render();
        break;
      }

      // Routine & Nutrition
      case 'open-routine':
        openModal({ type: 'routine' });
        break;
      case 'routine-mode':
        ASCEND.store.update((s) => { s.routineMode = actEl.dataset.mode; });
        renderModal();
        break;
      case 'toggle-routine': {
        const today = ASCEND.store.todayISO();
        const id = actEl.dataset.id;
        ASCEND.store.update((s) => {
          s.routineDone[today] = s.routineDone[today] || {};
          s.routineDone[today][id] = !s.routineDone[today][id];
        });
        renderModal();
        break;
      }
      case 'add-routine-item': {
        const time = document.getElementById('rt-new-time').value || '16:00';
        const title = (document.getElementById('rt-new-title').value || '').trim();
        const desc = (document.getElementById('rt-new-desc').value || '').trim();
        if (!title) { showToast('Enter a block title'); return; }
        ASCEND.store.update((s) => {
          const mode = s.routineMode || 'weekday';
          s.routines[mode].push({ id: 'rt_' + Date.now(), time, title, desc });
          s.routines[mode].sort((a, b) => a.time.localeCompare(b.time));
        });
        renderModal();
        break;
      }
      case 'open-nutrition':
        openModal({ type: 'nutrition' });
        break;
      case 'nutr-filter':
        nutritionFilter = actEl.dataset.role;
        renderModal();
        break;

      // Profile & Settings
      case 'open-edit-profile':
        openModal({ type: 'edit-profile' });
        break;
      case 'save-profile':
        ASCEND.store.update((s) => {
          s.profile.name = (document.getElementById('ep-name').value || 'Saqib').trim();
          s.profile.age = Number(document.getElementById('ep-age').value) || 20;
          s.profile.height = document.getElementById('ep-height').value || "5'6\"";
          s.profile.birthday = document.getElementById('ep-bday').value || 'December 3';
          s.profile.equipment = document.getElementById('ep-equip').value || s.profile.equipment;
          s.profile.objective = document.getElementById('ep-obj').value || s.profile.objective;
        });
        closeModal();
        showToast('Profile updated');
        render();
        break;
      case 'set-theme':
        ASCEND.store.update((s) => { s.settings.theme = actEl.dataset.theme; });
        render();
        break;
      case 'toggle-setting': {
        const key = actEl.dataset.key;
        ASCEND.store.update((s) => { s.settings[key] = !s.settings[key]; });
        if (key === 'reminderEnabled' && ASCEND.store.get().settings.reminderEnabled && 'Notification' in window) {
          Notification.requestPermission().catch(() => {});
        }
        render();
        break;
      }
      case 'export-data': {
        const blob = new Blob([ASCEND.store.exportJSON()], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ascend-backup-${ASCEND.store.todayISO()}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast('Backup exported!');
        break;
      }
      case 'reset-data':
        openModal({ type: 'reset-confirm' });
        break;
      case 'confirm-reset':
        ASCEND.store.resetAll();
        closeModal();
        showToast('All progress reset');
        render();
        break;
    }
  });

  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.action === 'set-field') {
      ASCEND.store.update((s) => {
        const ex = s.activeSession?.exercises[Number(t.dataset.ei)];
        if (ex) ex.sets[Number(t.dataset.si)][t.dataset.field] = t.value;
      });
    } else if (t.dataset.action === 'map-day') {
      ASCEND.store.update((s) => {
        s.settings.scheduleMap[Number(t.dataset.dow)] = Number(t.value);
      });
      showToast('Weekly schedule updated');
    } else if (t.dataset.action === 'edit-routine-time') {
      ASCEND.store.update((s) => {
        const mode = s.routineMode || 'weekday';
        const item = s.routines[mode].find((x) => x.id === t.dataset.id);
        if (item) {
          item.time = t.value;
          s.routines[mode].sort((a, b) => a.time.localeCompare(b.time));
        }
      });
      renderModal();
    } else if (t.id === 'reminder-time') {
      ASCEND.store.update((s) => { s.settings.reminderTime = t.value; });
      showToast(`Reminder set for ${t.value}`);
    } else if (t.id === 'import-json-input' && t.files && t.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          ASCEND.store.importJSON(String(reader.result));
          showToast('Backup imported successfully!');
          render();
        } catch (err) {
          showToast('Invalid backup file');
        }
      };
      reader.readAsText(t.files[0]);
    }
  });

  // PWA Install Prompt capture
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
  });

  // Register Service Worker (works on GitHub Pages /ASCEND/ and localhost; safely skipped on file://)
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' })
        .catch((err) => { console.warn('ASCEND SW registration skipped:', err); });
    });
  }

  // Gentle in-app daily reminder check every 60s
  setInterval(() => {
    const s = ASCEND.store.get();
    if (!s.settings.reminderEnabled) return;
    const now = new Date();
    const hhmm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const today = ASCEND.store.todayISO();
    const stampKey = `ascend_reminded_${today}`;
    if (hhmm === s.settings.reminderTime && !sessionStorage.getItem(stampKey)) {
      sessionStorage.setItem(stampKey, '1');
      showToast(`Time for today’s ASCEND session, ${s.profile.name}!`);
      if ('Notification' in window && Notification.permission === 'granted') {
        try { new Notification('ASCEND', { body: `Time to train, ${s.profile.name}!` }); } catch (_) {}
      }
    }
  }, 60000);

  function escapeAttr(str) {
    return String(str || '').replace(/"/g, '&quot;');
  }
  function escapeHtml(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Boot
  render();
})();

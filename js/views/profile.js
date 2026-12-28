/* =========================================================
   ASCEND — Profile, Settings & Life Modules View
   Includes quick launchers for Routine, Nutrition & Install.
   ========================================================= */

window.ASCEND = window.ASCEND || {};
ASCEND.views = ASCEND.views || {};

ASCEND.views.profile = function () {
  const s = ASCEND.store.get();
  const p = s.profile;
  const set = s.settings;

  const themes = [
    { id: 'lime', name: 'Obsidian Lime', color: '#c6f135' },
    { id: 'emerald', name: 'Emerald Dark', color: '#34d399' },
    { id: 'slate', name: 'Slate Volt', color: '#a3e635' }
  ];

  const weekdays = [
    { idx: 1, name: 'Monday' },
    { idx: 2, name: 'Tuesday' },
    { idx: 3, name: 'Wednesday' },
    { idx: 4, name: 'Thursday' },
    { idx: 5, name: 'Friday' },
    { idx: 6, name: 'Saturday' },
    { idx: 0, name: 'Sunday' }
  ];

  return `
    <div class="view-enter">
      <div class="eyebrow">Personal Profile</div>
      <h1 class="page-title">Profile & Settings</h1>
      <p class="page-sub">Configured around your goals, home setup & university schedule.</p>

      <!-- Athlete Card -->
      <div class="card-hero">
        <div class="row" style="gap:14px;">
          <div class="avatar">${p.name.slice(0, 1).toUpperCase()}</div>
          <div style="flex:1;min-width:0;">
            <div class="row-between">
              <h2 style="margin:0;font-size:20px;font-weight:800;">${p.name}</h2>
              <button class="btn btn-secondary btn-sm" data-action="open-edit-profile">Edit</button>
            </div>
            <div class="small muted mt-6">Age ${p.age} (${p.birthday}) · ${p.height} · ${p.location}</div>
            <div class="tiny accent mt-6" style="font-weight:700;">${p.budget} · ${p.equipment}</div>
          </div>
        </div>
        <div class="divider"></div>
        <div class="grid-2" style="gap:10px;font-size:12px;">
          <div><div class="muted tiny">PRIMARY GOAL</div><div style="font-weight:600;margin-top:2px;">${p.objective}</div></div>
          <div><div class="muted tiny">CURRENT PUSH-UPS</div><div style="font-weight:600;margin-top:2px;">${p.pushupEstimate}</div></div>
        </div>
      </div>

      <!-- Lifestyle Modules -->
      <div class="section-head"><h3 class="section-title">Daily Life & Guides</h3></div>
      <div class="stack">
        <div class="card card-compact card-interactive" data-action="open-routine">
          <div class="row-between">
            <div>
              <div style="font-size:14px;font-weight:700;">Daily Routine Scheduler</div>
              <div class="tiny muted">Adjustable university weekday & weekend rhythm</div>
            </div>
            <span class="accent">→</span>
          </div>
        </div>
        <div class="card card-compact card-interactive" data-action="open-nutrition">
          <div class="row-between">
            <div>
              <div style="font-size:14px;font-weight:700;">Nutrition & Recovery Guide</div>
              <div class="tiny muted">Affordable Pakistani foods · no strict diets</div>
            </div>
            <span class="accent">→</span>
          </div>
        </div>
        <div class="card card-compact card-interactive" data-action="open-install">
          <div class="row-between">
            <div>
              <div style="font-size:14px;font-weight:700;">Install ASCEND on Phone</div>
              <div class="tiny muted">Offline setup & Android home screen guide</div>
            </div>
            <span class="accent">→</span>
          </div>
        </div>
      </div>

      <!-- Appearance & Training Settings -->
      <div class="section-head"><h3 class="section-title">Preferences</h3></div>
      <div class="card stack" style="gap:14px;">
        <!-- Theme -->
        <div>
          <div class="small" style="font-weight:700;margin-bottom:8px;">Theme Accent</div>
          <div class="row" style="gap:10px;">
            ${themes.map((t) => `
              <button class="chip ${set.theme === t.id ? 'active' : ''}" data-action="set-theme" data-theme="${t.id}" style="display:inline-flex;align-items:center;gap:6px;">
                <span style="width:10px;height:10px;border-radius:50%;background:${t.color};display:inline-block;"></span>
                ${t.name}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="divider" style="margin:0;"></div>

        <!-- Difficulty -->
        <div>
          <div class="small" style="font-weight:700;margin-bottom:8px;">Exercise Difficulty</div>
          <div class="segmented" style="margin:0;">
            ${['foundation', 'balanced', 'progressive'].map((lvl) => `
              <button class="seg-btn ${set.difficulty === lvl ? 'active' : ''}" data-action="set-difficulty" data-lvl="${lvl}">${ASCEND.data.diffMult[lvl].label}</button>
            `).join('')}
          </div>
        </div>

        <div class="divider" style="margin:0;"></div>

        <!-- Workout Reminders -->
        <div class="row-between">
          <div>
            <div class="small" style="font-weight:700;">Workout Reminder</div>
            <div class="tiny muted">Daily local notification reminder</div>
          </div>
          <button class="toggle ${set.reminderEnabled ? 'on' : ''}" data-action="toggle-setting" data-key="reminderEnabled" aria-label="Toggle reminder"></button>
        </div>
        ${set.reminderEnabled ? `
          <div class="row-between">
            <label class="tiny muted" for="reminder-time">Preferred Time</label>
            <input id="reminder-time" type="time" class="input" style="width:130px;padding:7px 10px;" value="${set.reminderTime}" />
          </div>
        ` : ''}

        <!-- Sound & Vibration -->
        <div class="row-between">
          <div>
            <div class="small" style="font-weight:700;">Timer Sound Chime</div>
            <div class="tiny muted">Subtle offline tone when rest ends</div>
          </div>
          <button class="toggle ${set.sound ? 'on' : ''}" data-action="toggle-setting" data-key="sound" aria-label="Toggle sound"></button>
        </div>
        <div class="row-between">
          <div>
            <div class="small" style="font-weight:700;">Vibration Feedback</div>
            <div class="tiny muted">Gentle buzz on Android devices</div>
          </div>
          <button class="toggle ${set.vibration ? 'on' : ''}" data-action="toggle-setting" data-key="vibration" aria-label="Toggle vibration"></button>
        </div>
      </div>

      <!-- Weekly Schedule Mapping -->
      <div class="section-head"><h3 class="section-title">Customize Weekly Schedule</h3></div>
      <div class="card stack" style="gap:8px;">
        ${weekdays.map((wd) => `
          <div class="row-between">
            <span class="small" style="font-weight:600;width:88px;">${wd.name}</span>
            <select class="select" style="padding:7px 10px;font-size:12.5px;" data-action="map-day" data-dow="${wd.idx}">
              ${ASCEND.data.program.map((pd) => `
                <option value="${pd.day}" ${Number(set.scheduleMap[wd.idx]) === pd.day ? 'selected' : ''}>Day ${pd.day}: ${pd.short} — ${pd.title}</option>
              `).join('')}
            </select>
          </div>
        `).join('')}
      </div>

      <!-- Data Management -->
      <div class="section-head"><h3 class="section-title">Data & Backup</h3></div>
      <div class="card stack" style="gap:10px;">
        <button class="btn btn-secondary btn-full" data-action="export-data">Export Backup (JSON)</button>
        <label class="btn btn-ghost btn-full" style="margin:0;cursor:pointer;">
          Import Backup (JSON)
          <input type="file" accept="application/json" id="import-json-input" style="display:none;" />
        </label>
        <button class="btn btn-danger btn-full" data-action="reset-data">Reset All Progress</button>
      </div>

      <div class="tiny muted mt-16" style="text-align:center;">
        ASCEND v1.0 · Built exclusively for ${p.name}<br/>
        100% offline-capable · Zero tracking · Zero cost
      </div>
    </div>
  `;
};

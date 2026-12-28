/* =========================================================
   ASCEND 2.0 — Clean Profile & Progressive Disclosure Hub
   Personal details · Schedule · Nutrition · Face & Wellness · Settings
   ========================================================= */

window.ASCEND = window.ASCEND || {};
ASCEND.views = ASCEND.views || {};

ASCEND.views.profile = function () {
  const s = ASCEND.store.get();
  const p = s.profile;

  return `
    <div class="view-enter">
      <div class="eyebrow">Account & Preferences</div>
      <h1 class="page-title">Profile</h1>

      <!-- Compact Athlete Card -->
      <div class="card-hero mt-12">
        <div class="row" style="gap:14px;">
          <div class="avatar">${p.name.slice(0, 1).toUpperCase()}</div>
          <div style="flex:1;min-width:0;">
            <div class="row-between">
              <h2 style="margin:0;font-size:20px;font-weight:800;">${p.name}</h2>
              <button class="btn btn-secondary btn-sm" data-action="open-edit-profile">Edit</button>
            </div>
            <div class="small muted mt-6">Age ${p.age} · ${p.height}${p.weight ? ' · ' + p.weight : ''}</div>
            <div class="tiny accent mt-6" style="font-weight:700;">Home · 1 Pair × 5 kg DB · Bodyweight</div>
          </div>
        </div>
      </div>

      <!-- Clean Disclosure Rows -->
      <div class="section-head"><h3 class="section-title">Guides & Daily Care</h3></div>
      <div class="stack">
        <button class="menu-row" data-action="open-routine">
          <div class="menu-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>
          </div>
          <div style="flex:1;">
            <div style="font-size:14px;font-weight:700;">Daily Schedule</div>
            <div class="tiny muted">Adjustable university weekday & weekend plan</div>
          </div>
          <span class="muted">›</span>
        </button>

        <button class="menu-row" data-action="open-nutrition">
          <div class="menu-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20c4-3 7-6.5 7-11a7 7 0 0 0-14 0c0 4.5 3 8 7 11Z"/></svg>
          </div>
          <div style="flex:1;">
            <div style="font-size:14px;font-weight:700;">Nutrition & Recovery</div>
            <div class="tiny muted">Affordable Pakistani foods · no strict diets</div>
          </div>
          <span class="muted">›</span>
        </button>

        <button class="menu-row" data-action="open-wellness">
          <div class="menu-icon">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="8"/><path d="M9 14s1.2 1.2 3 1.2 3-1.2 3-1.2"/></svg>
          </div>
          <div style="flex:1;">
            <div style="font-size:14px;font-weight:700;">Face & Wellness</div>
            <div class="tiny muted">Optional posture, skincare, eye breaks & jawline facts</div>
          </div>
          <span class="muted">›</span>
        </button>
      </div>

      <!-- Reminders & Settings -->
      <div class="section-head"><h3 class="section-title">Settings</h3></div>
      <div class="card stack" style="gap:14px;">
        <div>
          <div class="small" style="font-weight:700;margin-bottom:8px;">Theme</div>
          <div class="row wrap" style="gap:8px;">
            ${[
              { id: 'lime', label: 'Obsidian Lime', c: '#c6f135' },
              { id: 'emerald', label: 'Emerald', c: '#34d399' },
              { id: 'slate', label: 'Slate Volt', c: '#a3e635' }
            ].map((t) => `
              <button class="chip ${s.settings.theme === t.id ? 'active' : ''}" data-action="set-theme" data-theme="${t.id}" style="display:inline-flex;align-items:center;gap:6px;">
                <span style="width:9px;height:9px;border-radius:50%;background:${t.c};"></span>${t.label}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="divider" style="margin:0;"></div>

        <div class="row-between">
          <div>
            <div class="small" style="font-weight:700;">Daily Step Goal</div>
            <div class="tiny muted">Used on Home & Walking tracker</div>
          </div>
          <input id="setting-step-goal" type="number" min="1000" max="30000" step="500" class="input num" style="width:104px;padding:7px 9px;text-align:center;" value="${s.settings.dailyStepGoal}" />
        </div>

        <div class="row-between">
          <div>
            <div class="small" style="font-weight:700;">Workout Reminder</div>
            <div class="tiny muted">Local browser reminder</div>
          </div>
          <button class="toggle ${s.settings.reminderEnabled ? 'on' : ''}" data-action="toggle-setting" data-key="reminderEnabled"></button>
        </div>
        ${s.settings.reminderEnabled ? `
          <div class="row-between">
            <span class="tiny muted">Reminder time</span>
            <input id="reminder-time" type="time" class="input" style="width:126px;padding:7px 10px;" value="${s.settings.reminderTime}" />
          </div>
        ` : ''}

        <div class="row-between">
          <div><div class="small" style="font-weight:700;">Sound & Chime</div><div class="tiny muted">Rest timer finish tone</div></div>
          <button class="toggle ${s.settings.sound ? 'on' : ''}" data-action="toggle-setting" data-key="sound"></button>
        </div>

        <div class="row-between">
          <div><div class="small" style="font-weight:700;">Vibration</div><div class="tiny muted">Gentle haptics on Android</div></div>
          <button class="toggle ${s.settings.vibration ? 'on' : ''}" data-action="toggle-setting" data-key="vibration"></button>
        </div>

        <div class="divider" style="margin:0;"></div>

        <button class="btn btn-secondary btn-full btn-sm" data-action="open-install">PWA Install Guide</button>
        <button class="btn btn-ghost btn-full btn-sm" data-action="export-data">Export Backup (JSON)</button>
        <label class="btn btn-ghost btn-full btn-sm" style="margin:0;cursor:pointer;">
          Import Backup (JSON)
          <input type="file" accept="application/json" id="import-json-input" style="display:none;" />
        </label>
        <button class="btn btn-danger btn-full btn-sm" data-action="reset-data">Reset All Data</button>
      </div>

      <div class="tiny muted mt-16" style="text-align:center;">ASCEND 2.0 · Offline-Ready PWA · Private Local Storage</div>
    </div>
  `;
};

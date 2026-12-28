/* =========================================================
   ASCEND 2.0 — Activity Tab (WALKING | RUNNING)
   Honest PWA capabilities — zero fake background tracking.
   ========================================================= */

window.ASCEND = window.ASCEND || {};
ASCEND.views = ASCEND.views || {};

ASCEND.activityState = ASCEND.activityState || {
  subTab: 'walking', // walking | running
  motionActive: false,
  motionSessionSteps: 0,
  motionStatus: ''
};

ASCEND.views.activity = function () {
  const st = ASCEND.activityState;
  return `
    <div class="view-enter">
      <div class="eyebrow">Daily Movement</div>
      <h1 class="page-title">Activity</h1>
      <div class="segmented mt-12">
        <button class="seg-btn ${st.subTab === 'walking' ? 'active' : ''}" data-action="activity-subtab" data-sub="walking">WALKING</button>
        <button class="seg-btn ${st.subTab === 'running' ? 'active' : ''}" data-action="activity-subtab" data-sub="running">RUNNING</button>
      </div>
      ${st.subTab === 'walking' ? renderWalking(st) : renderRunning()}
    </div>
  `;
};

function renderWalking(st) {
  const s = ASCEND.store.get();
  const today = ASCEND.store.todayISO();
  const walk = ASCEND.store.getWalkingForDate(today);
  const goal = Number(s.settings.dailyStepGoal) || 8000;
  const pct = Math.min(100, Math.round((walk.steps / goal) * 100));

  const bars = [];
  for (let i = 6; i >= 0; i--) {
    const iso = ASCEND.store.isoOffset(i);
    const w = ASCEND.store.getWalkingForDate(iso);
    const d = new Date(iso + 'T00:00:00');
    bars.push({ label: d.toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 2), value: w.steps, active: i === 0 });
  }

  return `
    <div class="card-hero">
      <div class="row-between">
        <div>
          <span class="badge badge-accent">${walk.source === 'sensor-foreground' ? 'MOTION SENSOR' : walk.source === 'manual' ? 'SYNCED / MANUAL' : 'TODAY'}</span>
          <div class="steps-big mt-8">${walk.steps.toLocaleString()}</div>
          <div class="small muted mt-6 num">of ${goal.toLocaleString()} step goal</div>
        </div>
        ${ASCEND.charts.ring(pct, 78, 7, pct + '%', 'GOAL')}
      </div>
      <div class="bar-track mt-12"><div class="bar-fill" style="width:${pct}%"></div></div>
      <div class="grid-3 mt-16" style="text-align:center;">
        <div><div class="stat-value" style="font-size:18px;">${walk.distanceKm}</div><div class="stat-label">km (est.)</div></div>
        <div><div class="stat-value" style="font-size:18px;">${walk.activeMin}m</div><div class="stat-label">Active Time</div></div>
        <div><div class="stat-value" style="font-size:18px;">~${walk.caloriesEst}</div><div class="stat-label">kcal (est.)</div></div>
      </div>
    </div>

    <!-- Foreground Motion Sensor Mode -->
    <div class="section-head"><h3 class="section-title">Phone Step Tracking</h3></div>
    <div class="card stack" style="gap:10px;">
      <div class="row-between">
        <div>
          <div class="small" style="font-weight:700;">Active-Screen Step Counter</div>
          <div class="tiny muted">${st.motionActive ? `Counting live · +${st.motionSessionSteps} this walk` : 'Uses motion sensor while screen stays open.'}</div>
        </div>
        <button class="btn ${st.motionActive ? 'btn-danger' : 'btn-primary'} btn-sm" data-action="toggle-motion-steps">
          ${st.motionActive ? 'Stop' : 'Start'}
        </button>
      </div>
      ${st.motionStatus ? `<div class="tiny muted">${st.motionStatus}</div>` : ''}
      <div class="divider" style="margin:2px 0;"></div>
      <button class="btn btn-secondary btn-full btn-sm" data-action="open-sync-steps">Sync / Update Daily Steps</button>
      <div class="callout callout-info tiny">
        <strong>PWA Limitation Note:</strong> Browsers cannot continuously read Android <strong>Health Connect</strong> or the hardware step-counter sensor when the screen is locked or the app is closed. Use active-screen counting during walks, or sync your daily total from Google Fit / Samsung Health above (no double-counting).
      </div>
    </div>

    <div class="section-head"><h3 class="section-title">7-Day Walking History</h3></div>
    <div class="card card-compact">
      ${ASCEND.charts.barChart(bars, { unit: ' steps', height: 136 })}
    </div>
  `;
}

function renderRunning() {
  const run = ASCEND.running;
  const r = run.state;
  const s = ASCEND.store.get();
  const isLive = r.status === 'running' || r.status === 'paused';
  const avgPace = r.distanceKm >= 0.05 ? Math.round(r.elapsedSec / r.distanceKm) : null;
  const estKcal = run.estCalories(r.distanceKm);

  const gpsText = r.gpsStatus === 'strong' ? `GPS Strong (±${r.gpsAccuracy}m)`
    : r.gpsStatus === 'fair' ? `GPS Fair (±${r.gpsAccuracy}m)`
    : r.gpsStatus === 'weak' ? `GPS Weak (±${r.gpsAccuracy}m)`
    : r.gpsStatus === 'searching' ? 'Acquiring GPS…'
    : r.gpsStatus === 'error' ? 'GPS Error'
    : 'GPS Ready';

  return `
    <!-- Live Map -->
    <div class="run-map-wrap">
      <div class="map-overlay-badge">
        <span class="gps-dot ${r.gpsStatus}"></span>
        <span>${gpsText}</span>
      </div>
      <div id="live-run-map" style="width:100%;height:100%;">
        ${run.svgRouteFallback(r.points, 250)}
      </div>
    </div>

    ${r.gpsError ? `<div class="callout callout-warn small mt-12">${r.gpsError}</div>` : ''}

    <!-- Live Run Metrics -->
    <div class="card mt-12" style="text-align:center;">
      <div class="eyebrow">${r.status === 'paused' ? 'PAUSED' : r.status === 'running' ? 'RECORDING RUN' : 'READY TO RUN'}</div>
      <div class="run-hero-stat mt-6" id="live-run-time">${run.formatDuration(r.elapsedSec)}</div>
      <div class="run-metrics mt-16">
        <div>
          <div class="run-metric-val accent" id="live-run-dist">${r.distanceKm.toFixed(2)}</div>
          <div class="run-metric-lbl">km</div>
        </div>
        <div>
          <div class="run-metric-val" id="live-run-pace">${run.formatPace(r.status === 'running' ? (r.currentPaceSec || avgPace) : avgPace)}</div>
          <div class="run-metric-lbl">min/km</div>
        </div>
        <div>
          <div class="run-metric-val" id="live-run-kcal">~${estKcal}</div>
          <div class="run-metric-lbl">kcal est.</div>
        </div>
      </div>

      <!-- Controls -->
      <div class="mt-20">
        ${r.status === 'idle' ? `
          <button class="btn btn-primary btn-full btn-lg" data-action="run-start">START RUN</button>
          <p class="tiny muted mt-8" style="margin-bottom:0;">Requests location permission when you tap Start. Keep screen on & browser in the foreground — mobile browsers may pause GPS when locked.</p>
        ` : r.status === 'running' ? `
          <div class="grid-2">
            <button class="btn btn-secondary btn-lg" data-action="run-pause">PAUSE</button>
            <button class="btn btn-danger btn-lg" data-action="run-finish">FINISH</button>
          </div>
        ` : `
          <div class="grid-2">
            <button class="btn btn-primary btn-lg" data-action="run-start">RESUME</button>
            <button class="btn btn-danger btn-lg" data-action="run-finish">FINISH</button>
          </div>
        `}
      </div>
    </div>

    ${isLive ? `
      <div class="tiny muted mt-8" style="text-align:center;">
        Average pace: <strong class="num">${run.formatPace(avgPace)} /km</strong> · Route points stay strictly on this device.
      </div>
    ` : ''}

    <!-- Last Completed Run Summary -->
    ${r.lastSavedRun && !isLive ? `
      <div class="section-head"><h3 class="section-title">Run Summary</h3></div>
      <div class="card">
        <div class="row-between mb-8">
          <span class="badge badge-ok">✓ SAVED LOCALLY</span>
          <span class="tiny muted num">${r.lastSavedRun.date}</span>
        </div>
        <div class="grid-3" style="text-align:center;">
          <div><div class="stat-value accent" style="font-size:19px;">${r.lastSavedRun.distanceKm} km</div><div class="stat-label">Distance</div></div>
          <div><div class="stat-value" style="font-size:19px;">${run.formatDuration(r.lastSavedRun.durationSec)}</div><div class="stat-label">Time</div></div>
          <div><div class="stat-value" style="font-size:19px;">${run.formatPace(r.lastSavedRun.avgPaceSec)}</div><div class="stat-label">Avg Pace</div></div>
        </div>
      </div>
    ` : ''}

    <!-- Previous Runs History -->
    <div class="section-head"><h3 class="section-title">Run History (${s.runs.length})</h3></div>
    <div class="stack">
      ${s.runs.length === 0
        ? `<div class="card small muted" style="text-align:center;padding:22px;">No runs recorded yet. Tap <strong>START RUN</strong> outdoors to capture your first GPS route!</div>`
        : [...s.runs].sort((a, b) => b.startedAt - a.startedAt).map((item) => `
          <div class="card card-compact row-between">
            <div style="flex:1;cursor:pointer;" data-action="view-run" data-id="${item.id}">
              <div class="small" style="font-weight:700;">${item.distanceKm.toFixed(2)} km Run · <span class="accent num">${run.formatPace(item.avgPaceSec)}/km</span></div>
              <div class="tiny muted num">${item.date} · ${run.formatDuration(item.durationSec)} · ~${item.caloriesEst || 0} kcal (est.)</div>
            </div>
            <button class="icon-btn" style="width:28px;height:28px;color:var(--danger);" data-action="delete-run" data-id="${item.id}">×</button>
          </div>
        `).join('')}
    </div>
  `;
}

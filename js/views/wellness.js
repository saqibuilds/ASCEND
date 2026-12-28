/* =========================================================
   ASCEND — Face & Wellness View
   Evidence-based habits, jawline myths, eye health & flows.
   ========================================================= */

window.ASCEND = window.ASCEND || {};
ASCEND.views = ASCEND.views || {};

ASCEND.wellnessState = ASCEND.wellnessState || {
  subTab: 'habits', // habits | jawline | eyes
  eyeTimerSec: 0,
  eyeTimerRunning: false
};

ASCEND.views.wellness = function () {
  const st = ASCEND.wellnessState;
  const s = ASCEND.store.get();
  const today = ASCEND.store.todayISO();
  const checks = s.wellnessChecks[today] || {};
  const water = s.hydration[today] || 0;
  const doneCount = ASCEND.data.faceHabits.filter((h) => checks[h.id]).length;
  const pct = Math.round((doneCount / ASCEND.data.faceHabits.length) * 100);

  let body = '';
  if (st.subTab === 'habits') {
    body = `
      <div class="card-hero mb-12">
        <div class="row-between">
          <div>
            <span class="badge badge-accent">DAILY CARE SCORE</span>
            <h2 style="margin:8px 0 4px;font-size:19px;font-weight:800;">Healthy, Natural Presentation</h2>
            <p class="small muted" style="margin:0;">Free, safe daily habits that support skin clarity, posture, and calm presence.</p>
          </div>
          ${ASCEND.charts.ring(pct, 74, 6, doneCount + '/' + ASCEND.data.faceHabits.length, 'DONE')}
        </div>
      </div>

      <!-- Hydration Tracker -->
      <div class="card card-compact mb-12">
        <div class="row-between">
          <div>
            <div style="font-size:13.5px;font-weight:700;">Daily Hydration</div>
            <div class="tiny muted num">${water} / 8 glasses logged today</div>
          </div>
          <div class="row" style="gap:8px;">
            <button class="btn btn-secondary btn-sm" data-action="water-delta" data-d="-1">−</button>
            <button class="btn btn-primary btn-sm" data-action="water-delta" data-d="1">+ Glass</button>
          </div>
        </div>
        <div class="bar-track mt-8"><div class="bar-fill" style="width:${Math.min(100, Math.round((water / 8) * 100))}%"></div></div>
      </div>

      <!-- Daily Habits Checklist -->
      <div class="section-head"><h3 class="section-title">Daily Facial Wellness Checklist</h3></div>
      <div class="stack">
        ${ASCEND.data.faceHabits.map((h) => {
          const isDone = !!checks[h.id];
          return `
            <div class="check-row ${isDone ? 'done' : ''}" data-action="toggle-wellness" data-id="${h.id}">
              <div class="check-box ${isDone ? 'checked' : ''}">✓</div>
              <div style="flex:1;min-width:0;">
                <div style="font-size:13.5px;font-weight:600;color:${isDone ? 'var(--text)' : 'var(--text-2)'};">${h.label}</div>
                <div class="tiny muted">${h.desc}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <!-- Guided Gentle Flows -->
      <div class="section-head"><h3 class="section-title">Gentle Relaxation Flows</h3></div>
      <div class="stack">
        ${ASCEND.data.gentleFlows.map((f) => `
          <div class="card">
            <div style="font-size:14px;font-weight:700;margin-bottom:6px;">${f.title}</div>
            <ul class="cue-list" style="margin:0;">
              ${f.steps.map((step) => `<li>${step}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>
    `;
  } else if (st.subTab === 'jawline') {
    body = `
      <div class="callout callout-info mb-12">
        <div style="font-weight:700;color:var(--text);margin-bottom:3px;">Evidence-Based & Honest</div>
        <div class="tiny muted">No exercises can enlarge adult facial bones or permanently change eye anatomy. Avoid forceful jaw exercises, excessive chewing, or unverified facial gadgets.</div>
      </div>

      <div class="stack">
        ${ASCEND.data.jawlineFacts.map((item) => `
          <div class="card">
            <h3 style="margin:0 0 6px;font-size:15px;font-weight:800;color:var(--text);">${item.title}</h3>
            <p class="small muted" style="margin:0;line-height:1.55;">${item.body}</p>
          </div>
        `).join('')}
      </div>

      <div class="section-head"><h3 class="section-title">What Actually Helps (Free)</h3></div>
      <div class="card">
        <ul class="cue-list" style="margin:0;">
          <li><strong>Posture:</strong> Keeping ears aligned above shoulders immediately presents a stronger, calmer profile.</li>
          <li><strong>Sleep & hydration:</strong> Reduces normal morning puffiness and helps skin look fresher.</li>
          <li><strong>Relaxed jaw:</strong> Keeping teeth slightly apart relieves unnecessary clenching tension.</li>
          <li><strong>Consistent training & nutrition:</strong> Supports overall health, energy, and natural confidence.</li>
        </ul>
      </div>
    `;
  } else {
    body = `
      <!-- 20-20-20 Interactive Screen Break Timer -->
      <div class="card-hero mb-12">
        <div class="row-between">
          <div>
            <span class="badge badge-info">20-20-20 EYE RESET</span>
            <h2 style="margin:8px 0 4px;font-size:18px;font-weight:800;">Quick Screen Break Timer</h2>
            <p class="small muted" style="margin:0;">Look at something ~20 feet away and blink softly for 20 seconds.</p>
          </div>
          <div class="timer-big" id="eye-timer-display">${st.eyeTimerRunning ? st.eyeTimerSec + 's' : '20s'}</div>
        </div>
        <button class="btn btn-primary btn-full mt-12" data-action="start-eye-timer">
          ${st.eyeTimerRunning ? 'Reset 20s Break' : 'Start 20-Second Eye Rest'}
        </button>
      </div>

      <div class="stack">
        ${ASCEND.data.eyeHealthTopics.map((topic) => `
          <div class="card ${topic.highlight ? '' : ''}" style="${topic.highlight ? 'border-color:var(--accent-border);' : ''}">
            ${topic.highlight ? `<span class="badge badge-warn mb-8">Clarity Check</span>` : ''}
            <h3 style="margin:0 0 6px;font-size:15px;font-weight:800;">${topic.title}</h3>
            <p class="small muted" style="margin:0;line-height:1.55;">${topic.body}</p>
          </div>
        `).join('')}
      </div>
    `;
  }

  return `
    <div class="view-enter">
      <div class="eyebrow">Safe Daily Habits</div>
      <h1 class="page-title">Face & Wellness</h1>
      <p class="page-sub">Skincare, posture, eye health & evidence-based education.</p>

      <div class="segmented">
        <button class="seg-btn ${st.subTab === 'habits' ? 'active' : ''}" data-action="wellness-subtab" data-sub="habits">Facial Habits</button>
        <button class="seg-btn ${st.subTab === 'jawline' ? 'active' : ''}" data-action="wellness-subtab" data-sub="jawline">Jawline Facts</button>
        <button class="seg-btn ${st.subTab === 'eyes' ? 'active' : ''}" data-action="wellness-subtab" data-sub="eyes">Eye & Grooming</button>
      </div>

      ${body}

      <!-- Quick Links to Routine & Nutrition -->
      <div class="grid-2 mt-16">
        <button class="quick-tile" data-action="open-routine">
          <div class="quick-title">Daily Routine →</div>
          <div class="quick-desc">Uni & sleep rhythm</div>
        </button>
        <button class="quick-tile" data-action="open-nutrition">
          <div class="quick-title">Nutrition Guide →</div>
          <div class="quick-desc">Skin & muscle fuel</div>
        </button>
      </div>
    </div>
  `;
};

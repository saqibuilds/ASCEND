/* =========================================================
   ASCEND 2.0 — Accurate Animated 3-Phase Exercise Demos
   Supports live animation + static Start / Mid / Finish views.
   Every single exercise in the 6 categories has a dedicated pose.
   ========================================================= */

window.ASCEND = window.ASCEND || {};

(function () {
  const FLOOR = `
    <line x1="18" y1="126" x2="222" y2="126" stroke="rgba(255,255,255,0.14)" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="34" y1="133" x2="206" y2="133" stroke="rgba(255,255,255,0.04)" stroke-width="1" stroke-dasharray="4,6"/>
  `;

  const DB = (x, y, rot = 0) => `
    <g transform="translate(${x},${y}) rotate(${rot})">
      <rect x="-11" y="-2.5" width="22" height="5" rx="1.5" fill="#9a9aa6"/>
      <rect x="-13" y="-6.5" width="5.5" height="13" rx="1.5" fill="var(--accent)"/>
      <rect x="7.5" y="-6.5" width="5.5" height="13" rx="1.5" fill="var(--accent)"/>
    </g>
  `;

  // Phase multiplier: 0 = start, 0.55 = mid, 1 = finish
  function phaseT(phase) {
    if (phase === 'start') return 0;
    if (phase === 'mid') return 0.55;
    if (phase === 'finish') return 1;
    return null; // animated play mode
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  const labelFor = (phase) => phase === 'start' ? 'START POSITION' : phase === 'mid' ? 'MID MOVEMENT' : phase === 'finish' ? 'END / SQUEEZE' : 'ANIMATED DEMO';

  function buildPose(key, phase) {
    const t = phaseT(phase);
    const anim = t === null;
    const f = t === null ? 0.5 : t;

    switch (key) {
      case 'pushup':
      case 'wide_pushup':
      case 'slow_pushup': {
        const drop = lerp(0, 22, f);
        const cls = anim ? 'anim-bob' : '';
        const wide = key === 'wide_pushup';
        return `
          <g class="${cls}">
            <line x1="46" y1="116" x2="104" y2="${84 + drop * 0.65}" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
            <line x1="104" y1="${84 + drop * 0.65}" x2="158" y2="${74 + drop}" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
            <circle cx="174" cy="${66 + drop}" r="9.5" fill="#f5f5f7"/>
            <path d="M152 ${76 + drop} L${wide ? 166 : 158} ${94 + drop * 0.5} L${wide ? 164 : 156} 123" fill="none" stroke="var(--accent)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
            <rect x="122" y="${73 + drop * 0.85}" width="26" height="6" rx="3" fill="var(--accent)" transform="rotate(-10 135 ${76 + drop * 0.85})"/>
          </g>
          ${wide ? `<text x="190" y="118" fill="var(--accent)" font-size="8.5" font-weight="700" text-anchor="middle">WIDE</text>` : ''}
          ${key === 'slow_pushup' ? `<text x="190" y="42" fill="var(--accent)" font-size="9" font-weight="800" text-anchor="middle">3-1-1</text>` : ''}
          <path d="M196 66 L196 92 M191 86 L196 92 L201 86" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" opacity="0.65"/>
        `;
      }

      case 'incline_pushup': {
        const drop = lerp(0, 16, f);
        return `
          <rect x="150" y="92" width="56" height="34" rx="5" fill="#1d1d26" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
          <g class="${anim ? 'anim-bob' : ''}">
            <line x1="46" y1="120" x2="104" y2="${86 + drop * 0.55}" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
            <line x1="104" y1="${86 + drop * 0.55}" x2="156" y2="${58 + drop}" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
            <circle cx="171" cy="${48 + drop}" r="9.5" fill="#f5f5f7"/>
            <line x1="154" y1="${61 + drop}" x2="162" y2="91" stroke="var(--accent)" stroke-width="5.5" stroke-linecap="round"/>
            <circle cx="152" cy="${62 + drop}" r="5.5" fill="var(--accent)"/>
          </g>
        `;
      }

      case 'decline_pushup': {
        const drop = lerp(0, 18, f);
        return `
          <rect x="26" y="92" width="44" height="34" rx="5" fill="#1d1d26" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
          <g class="${anim ? 'anim-bob' : ''}">
            <line x1="56" y1="90" x2="112" y2="${82 + drop * 0.4}" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
            <line x1="112" y1="${82 + drop * 0.4}" x2="164" y2="${86 + drop}" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
            <circle cx="180" cy="${82 + drop}" r="9.5" fill="#f5f5f7"/>
            <line x1="160" y1="${88 + drop}" x2="164" y2="123" stroke="var(--accent)" stroke-width="5.5" stroke-linecap="round"/>
            <circle cx="156" cy="${87 + drop}" r="5.5" fill="var(--accent)"/>
          </g>
        `;
      }

      case 'close_pushup':
      case 'diamond_pushup': {
        const drop = lerp(0, 18, f);
        return `
          <polygon points="146,120 156,110 166,120 156,128" fill="none" stroke="var(--accent)" stroke-width="1.8" opacity="0.65"/>
          <g class="${anim ? 'anim-bob' : ''}">
            <line x1="48" y1="116" x2="104" y2="${84 + drop * 0.5}" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
            <line x1="104" y1="${84 + drop * 0.5}" x2="156" y2="${74 + drop}" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
            <circle cx="172" cy="${66 + drop}" r="9.5" fill="#f5f5f7"/>
            <path d="M148 ${76 + drop} L138 ${96 + drop * 0.4} L154 122" fill="none" stroke="var(--accent)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        `;
      }

      case 'pike_pushup': {
        const drop = lerp(0, 22, f);
        return `
          <g class="${anim ? 'anim-bob' : ''}">
            <line x1="60" y1="122" x2="112" y2="46" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
            <line x1="112" y1="46" x2="152" y2="${80 + drop}" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
            <circle cx="156" cy="${95 + drop * 0.8}" r="9" fill="#f5f5f7"/>
            <path d="M146 ${76 + drop} L164 ${94 + drop * 0.4} L168 123" fill="none" stroke="var(--accent)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="146" cy="${76 + drop}" r="6" fill="var(--accent)"/>
          </g>
        `;
      }

      case 'floor_press':
      case 'squeeze_press': {
        const yOff = lerp(24, -18, f);
        const squeeze = key === 'squeeze_press';
        return `
          <circle cx="72" cy="108" r="9" fill="#f5f5f7"/>
          <line x1="82" y1="114" x2="138" y2="114" stroke="#f5f5f7" stroke-width="8" stroke-linecap="round"/>
          <line x1="138" y1="114" x2="164" y2="92" stroke="#c9c9d2" stroke-width="6" stroke-linecap="round"/>
          <line x1="164" y1="92" x2="178" y2="122" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
          <g class="${anim ? 'anim-press' : ''}">
            <line x1="104" y1="110" x2="104" y2="${74 + yOff}" stroke="var(--accent)" stroke-width="5.5" stroke-linecap="round"/>
            ${squeeze ? DB(100, 68 + yOff, 90) + DB(109, 68 + yOff, 90) : DB(104, 68 + yOff, 0)}
          </g>
          <circle cx="104" cy="106" r="6" fill="var(--accent)" class="${anim ? 'anim-pulse' : ''}"/>
          ${squeeze ? `<text x="150" y="54" fill="var(--accent)" font-size="8.5" font-weight="800">DBs TOGETHER</text>` : ''}
        `;
      }

      case 'shoulder_press': {
        const y = lerp(42, 16, f);
        return `
          <circle cx="120" cy="40" r="9.5" fill="#f5f5f7"/>
          <line x1="120" y1="50" x2="120" y2="92" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
          <line x1="120" y1="92" x2="106" y2="124" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="120" y1="92" x2="134" y2="124" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
          <circle cx="104" cy="56" r="5" fill="var(--accent)"/>
          <circle cx="136" cy="56" r="5" fill="var(--accent)"/>
          <g class="${anim ? 'anim-press' : ''}">
            <path d="M104 56 L88 52 L88 ${y}" fill="none" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M136 56 L152 52 L152 ${y}" fill="none" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
            ${DB(88, y - 3, 0)}
            ${DB(152, y - 3, 0)}
          </g>
        `;
      }

      case 'lateral_raise': {
        const ang = lerp(18, 86, f) * Math.PI / 180;
        const len = 44;
        const lx = 104 - Math.sin(ang) * len;
        const ly = 54 + Math.cos(ang) * len;
        const rx = 136 + Math.sin(ang) * len;
        const ry = 54 + Math.cos(ang) * len;
        return `
          <circle cx="120" cy="34" r="9.5" fill="#f5f5f7"/>
          <line x1="120" y1="44" x2="120" y2="90" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
          <line x1="120" y1="90" x2="106" y2="124" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="120" y1="90" x2="134" y2="124" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
          <circle cx="104" cy="54" r="5.5" fill="var(--accent)"/>
          <circle cx="136" cy="54" r="5.5" fill="var(--accent)"/>
          <g class="${anim ? 'anim-raise' : ''}">
            <line x1="104" y1="54" x2="${lx.toFixed(1)}" y2="${ly.toFixed(1)}" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="136" y1="54" x2="${rx.toFixed(1)}" y2="${ry.toFixed(1)}" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>
            ${DB(lx, ly, 6)}
            ${DB(rx, ry, -6)}
          </g>
        `;
      }

      case 'front_raise': {
        const lift = lerp(38, -2, f);
        return `
          <circle cx="110" cy="34" r="9.5" fill="#f5f5f7"/>
          <line x1="110" y1="44" x2="110" y2="90" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
          <line x1="110" y1="90" x2="102" y2="124" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="110" y1="90" x2="120" y2="124" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
          <circle cx="114" cy="52" r="5.5" fill="var(--accent)"/>
          <g class="${anim ? 'anim-raise' : ''}">
            <line x1="114" y1="52" x2="160" y2="${52 + lift}" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>
            ${DB(164, 52 + lift, 0)}
          </g>
        `;
      }

      case 'reverse_fly': {
        const open = lerp(10, 48, f);
        return `
          <circle cx="120" cy="52" r="9" fill="#f5f5f7"/>
          <line x1="120" y1="62" x2="120" y2="92" stroke="#f5f5f7" stroke-width="8.5" stroke-linecap="round"/>
          <line x1="110" y1="92" x2="104" y2="124" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="130" y1="92" x2="136" y2="124" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
          <circle cx="104" cy="64" r="5" fill="var(--accent)"/>
          <circle cx="136" cy="64" r="5" fill="var(--accent)"/>
          <g class="${anim ? 'anim-press' : ''}">
            <line x1="104" y1="64" x2="${104 - open}" y2="${84 - open * 0.35}" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="136" y1="64" x2="${136 + open}" y2="${84 - open * 0.35}" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>
            ${DB(104 - open, 84 - open * 0.35, 10)}
            ${DB(136 + open, 84 - open * 0.35, -10)}
          </g>
        `;
      }

      case 'bent_row': {
        const pull = lerp(34, 6, f);
        return `
          <line x1="92" y1="124" x2="104" y2="82" stroke="#c9c9d2" stroke-width="6" stroke-linecap="round"/>
          <line x1="104" y1="82" x2="156" y2="56" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
          <circle cx="170" cy="48" r="9.5" fill="#f5f5f7"/>
          <rect x="116" y="58" width="24" height="7" rx="3.5" fill="var(--accent)" transform="rotate(-26 128 62)"/>
          <g class="${anim ? 'anim-press' : ''}">
            <line x1="146" y1="62" x2="138" y2="${66 + pull}" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>
            ${DB(138, 70 + pull, 0)}
          </g>
        `;
      }

      case 'single_row': {
        const pull = lerp(34, 6, f);
        return `
          <rect x="144" y="90" width="46" height="34" rx="5" fill="#1d1d26" stroke="rgba(255,255,255,0.18)"/>
          <line x1="72" y1="124" x2="92" y2="80" stroke="#c9c9d2" stroke-width="6" stroke-linecap="round"/>
          <line x1="92" y1="80" x2="148" y2="62" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
          <line x1="148" y1="62" x2="160" y2="90" stroke="#9a9aa6" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="164" cy="52" r="9" fill="#f5f5f7"/>
          <circle cx="122" cy="64" r="6" fill="var(--accent)"/>
          <g class="${anim ? 'anim-press' : ''}">
            <line x1="124" y1="68" x2="116" y2="${72 + pull}" stroke="var(--accent)" stroke-width="5.2" stroke-linecap="round"/>
            ${DB(116, 76 + pull, 0)}
          </g>
        `;
      }

      case 'superman': {
        const lift = lerp(0, 14, f);
        return `
          <g class="${anim ? 'anim-press' : ''}">
            <line x1="52" y1="${108 - lift}" x2="98" y2="108" stroke="#c9c9d2" stroke-width="6" stroke-linecap="round"/>
            <line x1="98" y1="108" x2="144" y2="108" stroke="var(--accent)" stroke-width="7.5" stroke-linecap="round"/>
            <circle cx="158" cy="${98 - lift * 0.6}" r="9" fill="#f5f5f7"/>
            <line x1="144" y1="104" x2="192" y2="${92 - lift}" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>
          </g>
        `;
      }

      case 'bicep_curl':
      case 'hammer_curl':
      case 'concentration_curl': {
        const ang = lerp(165, 38, f) * Math.PI / 180;
        const elbowX = key === 'concentration_curl' ? 124 : 114;
        const elbowY = 78;
        const fx = elbowX + Math.sin(ang) * 32;
        const fy = elbowY + Math.cos(ang) * 32;
        const isHammer = key === 'hammer_curl';
        const seated = key === 'concentration_curl';
        return `
          ${seated ? `<rect x="74" y="88" width="44" height="36" rx="4" fill="#1d1d26" stroke="rgba(255,255,255,0.16)"/>` : ''}
          <circle cx="106" cy="34" r="9.5" fill="#f5f5f7"/>
          <line x1="106" y1="44" x2="${seated ? 104 : 106}" y2="${seated ? 88 : 92}" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
          ${seated
            ? `<line x1="104" y1="88" x2="140" y2="88" stroke="#c9c9d2" stroke-width="6" stroke-linecap="round"/><line x1="140" y1="88" x2="140" y2="124" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>`
            : `<line x1="106" y1="92" x2="98" y2="124" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/><line x1="106" y1="92" x2="116" y2="124" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>`}
          <line x1="108" y1="50" x2="${elbowX}" y2="${elbowY}" stroke="#f5f5f7" stroke-width="5.5" stroke-linecap="round"/>
          <circle cx="${elbowX - 4}" cy="64" r="5" fill="var(--accent)"/>
          <g>
            <line x1="${elbowX}" y1="${elbowY}" x2="${fx.toFixed(1)}" y2="${fy.toFixed(1)}" stroke="var(--accent)" stroke-width="5" stroke-linecap="round" class="${anim ? 'anim-curl' : ''}"/>
            <g class="${anim ? 'anim-curl' : ''}">${DB(fx, fy, isHammer ? 90 : 0)}</g>
          </g>
          <text x="176" y="42" fill="var(--accent)" font-size="8.5" font-weight="800" text-anchor="middle">${isHammer ? 'NEUTRAL GRIP' : seated ? 'CONCENTRATION' : 'SUPINATED'}</text>
        `;
      }

      case 'tricep_ext': {
        const bend = lerp(38, 0, f);
        return `
          <circle cx="120" cy="46" r="9.5" fill="#f5f5f7"/>
          <line x1="120" y1="56" x2="120" y2="96" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
          <line x1="120" y1="96" x2="108" y2="124" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="120" y1="96" x2="132" y2="124" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="112" y1="56" x2="112" y2="30" stroke="#f5f5f7" stroke-width="5" stroke-linecap="round"/>
          <line x1="128" y1="56" x2="128" y2="30" stroke="#f5f5f7" stroke-width="5" stroke-linecap="round"/>
          <g class="${anim ? 'anim-press' : ''}">
            <line x1="112" y1="30" x2="116" y2="${14 + bend * 0.6}" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="128" y1="30" x2="124" y2="${14 + bend * 0.6}" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>
            ${DB(120, 12 + bend * 0.6, 0)}
          </g>
        `;
      }

      case 'squat':
      case 'db_squat': {
        const depth = lerp(0, 26, f);
        const withDb = key === 'db_squat';
        return `
          <g class="${anim ? 'anim-bob' : ''}">
            <circle cx="${124 - depth * 0.25}" cy="${32 + depth * 0.65}" r="9.5" fill="#f5f5f7"/>
            <line x1="${122 - depth * 0.25}" y1="${42 + depth * 0.65}" x2="${110 - depth * 0.6}" y2="${78 + depth * 0.6}" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
            <line x1="${110 - depth * 0.6}" y1="${78 + depth * 0.6}" x2="${124 + depth * 0.5}" y2="${92 + depth * 0.25}" stroke="var(--accent)" stroke-width="6.5" stroke-linecap="round"/>
            <line x1="${124 + depth * 0.5}" y1="${92 + depth * 0.25}" x2="118" y2="124" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
            <line x1="${120 - depth * 0.25}" y1="${52 + depth * 0.65}" x2="${withDb ? 132 : 154}" y2="${withDb ? 78 + depth * 0.6 : 64 + depth * 0.5}" stroke="#c9c9d2" stroke-width="4.8" stroke-linecap="round"/>
            ${withDb ? DB(132, 82 + depth * 0.6, 0) : ''}
          </g>
        `;
      }

      case 'lunge': {
        const depth = lerp(0, 22, f);
        return `
          <g class="${anim ? 'anim-bob' : ''}">
            <circle cx="120" cy="${28 + depth * 0.5}" r="9.5" fill="#f5f5f7"/>
            <line x1="120" y1="${38 + depth * 0.5}" x2="120" y2="${74 + depth * 0.55}" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
            <line x1="120" y1="${74 + depth * 0.55}" x2="156" y2="${84 + depth * 0.25}" stroke="var(--accent)" stroke-width="6.2" stroke-linecap="round"/>
            <line x1="156" y1="${84 + depth * 0.25}" x2="156" y2="124" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
            <line x1="120" y1="${74 + depth * 0.55}" x2="92" y2="${98 + depth * 0.55}" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
            <line x1="92" y1="${98 + depth * 0.55}" x2="66" y2="120" stroke="#9a9aa6" stroke-width="5" stroke-linecap="round"/>
          </g>
        `;
      }

      case 'rdl': {
        const hinge = lerp(0, 1, f);
        const hipX = 104 - hinge * 12;
        const shX = 108 + hinge * 52;
        const shY = 44 + hinge * 22;
        return `
          <line x1="108" y1="124" x2="${hipX}" y2="82" stroke="var(--accent)" stroke-width="6" stroke-linecap="round"/>
          <line x1="${hipX}" y1="82" x2="${shX}" y2="${shY}" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
          <circle cx="${shX + 12}" cy="${shY - 6}" r="9" fill="#f5f5f7"/>
          <g class="${anim ? 'anim-bob' : ''}">
            <line x1="${shX - 4}" y1="${shY + 4}" x2="${shX - 10}" y2="${shY + 46}" stroke="#c9c9d2" stroke-width="4.8" stroke-linecap="round"/>
            ${DB(shX - 10, shY + 50, 0)}
          </g>
        `;
      }

      case 'calf_raise': {
        const rise = lerp(0, 14, f);
        return `
          <g class="${anim ? 'anim-press' : ''}">
            <circle cx="120" cy="${28 - rise * 0.6}" r="9.5" fill="#f5f5f7"/>
            <line x1="120" y1="${38 - rise * 0.6}" x2="120" y2="${80 - rise * 0.6}" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
            <line x1="120" y1="${80 - rise * 0.6}" x2="112" y2="${122 - rise * 0.6}" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
            <line x1="120" y1="${80 - rise * 0.6}" x2="128" y2="${122 - rise * 0.6}" stroke="var(--accent)" stroke-width="5.5" stroke-linecap="round"/>
            <circle cx="127" cy="${104 - rise * 0.6}" r="5" fill="var(--accent)"/>
          </g>
        `;
      }

      case 'glute_bridge': {
        const hipLift = lerp(0, 32, f);
        return `
          <circle cx="62" cy="116" r="9" fill="#f5f5f7"/>
          <g class="${anim ? 'anim-press' : ''}">
            <line x1="72" y1="120" x2="126" y2="${118 - hipLift}" stroke="var(--accent)" stroke-width="8" stroke-linecap="round"/>
            <line x1="126" y1="${118 - hipLift}" x2="162" y2="${104 - hipLift * 0.55}" stroke="#c9c9d2" stroke-width="6" stroke-linecap="round"/>
            <line x1="162" y1="${104 - hipLift * 0.55}" x2="174" y2="124" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
          </g>
        `;
      }

      case 'plank': {
        return `
          <line x1="52" y1="116" x2="110" y2="94" stroke="#c9c9d2" stroke-width="6" stroke-linecap="round"/>
          <line x1="110" y1="94" x2="166" y2="86" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
          <circle cx="180" cy="80" r="9" fill="#f5f5f7"/>
          <line x1="160" y1="88" x2="160" y2="120" stroke="#c9c9d2" stroke-width="5.2" stroke-linecap="round"/>
          <line x1="160" y1="120" x2="178" y2="120" stroke="#c9c9d2" stroke-width="5.2" stroke-linecap="round"/>
          <rect x="116" y="86" width="32" height="7.5" rx="3.7" fill="var(--accent)" transform="rotate(-9 132 90)" class="${anim ? 'anim-pulse' : ''}"/>
        `;
      }

      case 'reverse_crunch': {
        const curl = lerp(0, 26, f);
        return `
          <circle cx="62" cy="116" r="9" fill="#f5f5f7"/>
          <line x1="72" y1="120" x2="122" y2="${120 - curl * 0.4}" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
          <g class="${anim ? 'anim-press' : ''}">
            <line x1="122" y1="${120 - curl * 0.4}" x2="${122 - curl * 0.55}" y2="${84 - curl * 0.3}" stroke="var(--accent)" stroke-width="6" stroke-linecap="round"/>
            <line x1="${122 - curl * 0.55}" y1="${84 - curl * 0.3}" x2="${148 - curl * 0.5}" y2="74" stroke="#c9c9d2" stroke-width="5.2" stroke-linecap="round"/>
          </g>
        `;
      }

      case 'dead_bug': {
        const ext = lerp(0, 26, f);
        return `
          <circle cx="64" cy="116" r="9" fill="#f5f5f7"/>
          <line x1="74" y1="120" x2="136" y2="120" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
          <rect x="96" y="114" width="26" height="6.5" rx="3" fill="var(--accent)" class="${anim ? 'anim-pulse' : ''}"/>
          <line x1="90" y1="116" x2="${90 - ext * 0.9}" y2="${72 + ext * 0.65}" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>
          <line x1="136" y1="116" x2="${142 + ext}" y2="${82 + ext * 0.7}" stroke="var(--accent)" stroke-width="5.5" stroke-linecap="round"/>
        `;
      }

      case 'leg_raise': {
        const lift = lerp(0, 74, f);
        return `
          <circle cx="60" cy="116" r="9" fill="#f5f5f7"/>
          <line x1="70" y1="120" x2="126" y2="120" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
          <rect x="96" y="114" width="22" height="6.5" rx="3" fill="var(--accent)"/>
          <line x1="126" y1="118" x2="${184 - lift * 0.7}" y2="${116 - lift}" stroke="var(--accent)" stroke-width="6" stroke-linecap="round"/>
        `;
      }

      case 'mountain_climber': {
        const drive = lerp(0, 24, f);
        return `
          <line x1="48" y1="116" x2="108" y2="86" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="108" y1="86" x2="162" y2="78" stroke="#f5f5f7" stroke-width="7.5" stroke-linecap="round"/>
          <circle cx="176" cy="70" r="9" fill="#f5f5f7"/>
          <line x1="158" y1="80" x2="164" y2="123" stroke="#c9c9d2" stroke-width="5.2" stroke-linecap="round"/>
          <line x1="108" y1="88" x2="${118 + drive}" y2="${104 - drive * 0.3}" stroke="var(--accent)" stroke-width="6" stroke-linecap="round" class="${anim ? 'anim-kick' : ''}"/>
        `;
      }

      default:
        return `
          <circle cx="120" cy="40" r="9" fill="#f5f5f7"/>
          <path d="M120 50 Q106 74 120 96" fill="none" stroke="var(--accent)" stroke-width="6.5" stroke-linecap="round"/>
          <line x1="120" y1="96" x2="98" y2="124" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
          <line x1="120" y1="96" x2="142" y2="124" stroke="#c9c9d2" stroke-width="5.5" stroke-linecap="round"/>
        `;
    }
  }

  ASCEND.illustrate = function (key, phase = 'play') {
    const tag = phase !== 'play'
      ? `<text x="14" y="18" fill="var(--accent)" font-size="9" font-weight="800" letter-spacing="1">${labelFor(phase)}</text>`
      : '';
    return `<svg viewBox="0 0 240 144" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${key} ${phase} demonstration">${tag}${FLOOR}${buildPose(key, phase)}</svg>`;
  };

  ASCEND.demoStage = function (exId, illusKey, currentPhase = 'play') {
    const phases = [
      { id: 'play', label: 'Play' },
      { id: 'start', label: 'Start' },
      { id: 'mid', label: 'Mid' },
      { id: 'finish', label: 'Finish' }
    ];
    return `
      <div class="demo-stage" data-phase="${currentPhase}">
        ${ASCEND.illustrate(illusKey, currentPhase)}
        <div class="demo-phases" style="grid-template-columns:repeat(4,1fr);">
          ${phases.map((p) => `
            <button class="phase-btn ${currentPhase === p.id ? 'active' : ''}" data-action="set-demo-phase" data-ex="${exId}" data-phase="${p.id}">${p.label}</button>
          `).join('')}
        </div>
      </div>
    `;
  };
})();

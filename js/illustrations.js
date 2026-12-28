/* =========================================================
   ASCEND — Minimalist Athletic Vector Illustrations
   Clean monochrome geometry + electric lime muscle highlights.
   ========================================================= */

window.ASCEND = window.ASCEND || {};

(function () {
  const BG = `
    <line x1="18" y1="118" x2="202" y2="118" stroke="rgba(255,255,255,0.12)" stroke-width="1.5" stroke-linecap="round"/>
    <line x1="30" y1="124" x2="190" y2="124" stroke="rgba(255,255,255,0.04)" stroke-width="1" stroke-dasharray="4,6"/>
  `;

  const DB = (x, y, r = 0) => `
    <g transform="translate(${x},${y}) rotate(${r})">
      <rect x="-10" y="-2.5" width="20" height="5" rx="1.5" fill="#9a9aa3"/>
      <rect x="-12" y="-6" width="5" height="12" rx="1.5" fill="var(--accent)"/>
      <rect x="7" y="-6" width="5" height="12" rx="1.5" fill="var(--accent)"/>
    </g>
  `;

  const poses = {
    pushup: () => `
      <g class="anim-bob">
        <line x1="48" y1="108" x2="96" y2="78" stroke="#c9c9d1" stroke-width="5" stroke-linecap="round"/>
        <line x1="96" y1="78" x2="148" y2="70" stroke="#f5f5f7" stroke-width="6.5" stroke-linecap="round"/>
        <circle cx="163" cy="64" r="9" fill="#f5f5f7"/>
        <line x1="142" y1="72" x2="148" y2="114" stroke="var(--accent)" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="143" cy="74" r="5" fill="var(--accent)" class="anim-pulse"/>
        <rect x="112" y="71" width="24" height="5" rx="2.5" fill="var(--accent)" transform="rotate(-8 124 73)"/>
      </g>
      <path d="M178 62 L178 82 M173 77 L178 83 L183 77" fill="none" stroke="var(--accent)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0.7"/>
    `,
    incline_pushup: () => `
      <rect x="140" y="86" width="52" height="32" rx="4" fill="#1f1f27" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
      <g class="anim-bob">
        <line x1="46" y1="114" x2="94" y2="82" stroke="#c9c9d1" stroke-width="5" stroke-linecap="round"/>
        <line x1="94" y1="82" x2="146" y2="56" stroke="#f5f5f7" stroke-width="6.5" stroke-linecap="round"/>
        <circle cx="160" cy="46" r="9" fill="#f5f5f7"/>
        <line x1="144" y1="59" x2="152" y2="85" stroke="var(--accent)" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="142" cy="60" r="5" fill="var(--accent)" class="anim-pulse"/>
      </g>
    `,
    decline_pushup: () => `
      <rect x="28" y="86" width="44" height="32" rx="4" fill="#1f1f27" stroke="rgba(255,255,255,0.18)" stroke-width="1.5"/>
      <g class="anim-bob">
        <line x1="54" y1="84" x2="104" y2="80" stroke="#c9c9d1" stroke-width="5" stroke-linecap="round"/>
        <line x1="104" y1="80" x2="152" y2="86" stroke="#f5f5f7" stroke-width="6.5" stroke-linecap="round"/>
        <circle cx="166" cy="84" r="9" fill="#f5f5f7"/>
        <line x1="148" y1="88" x2="152" y2="115" stroke="var(--accent)" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="146" cy="88" r="5.5" fill="var(--accent)" class="anim-pulse"/>
      </g>
    `,
    knee_pushup: () => `
      <g class="anim-bob">
        <line x1="52" y1="112" x2="84" y2="112" stroke="#9a9aa3" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="84" y1="112" x2="100" y2="86" stroke="#c9c9d1" stroke-width="5" stroke-linecap="round"/>
        <line x1="100" y1="86" x2="148" y2="74" stroke="#f5f5f7" stroke-width="6.5" stroke-linecap="round"/>
        <circle cx="162" cy="66" r="9" fill="#f5f5f7"/>
        <line x1="144" y1="76" x2="150" y2="115" stroke="var(--accent)" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="144" cy="77" r="5" fill="var(--accent)" class="anim-pulse"/>
      </g>
    `,
    pike_pushup: () => `
      <g class="anim-bob">
        <line x1="58" y1="114" x2="108" y2="44" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="108" y1="44" x2="142" y2="80" stroke="#f5f5f7" stroke-width="6.5" stroke-linecap="round"/>
        <circle cx="146" cy="96" r="8.5" fill="#f5f5f7"/>
        <line x1="138" y1="78" x2="156" y2="115" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>
        <circle cx="138" cy="76" r="6" fill="var(--accent)" class="anim-pulse"/>
      </g>
    `,
    diamond_pushup: () => `
      <polygon points="110,96 122,82 134,96 122,110" fill="none" stroke="var(--accent)" stroke-width="2.4" class="anim-pulse"/>
      <g transform="translate(0,-14)">
        <line x1="52" y1="100" x2="96" y2="74" stroke="#c9c9d1" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="96" y1="74" x2="148" y2="66" stroke="#f5f5f7" stroke-width="6" stroke-linecap="round"/>
        <circle cx="163" cy="59" r="8.5" fill="#f5f5f7"/>
        <line x1="136" y1="68" x2="128" y2="102" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>
      </g>
    `,
    shoulder_press: () => `
      <circle cx="110" cy="36" r="9" fill="#f5f5f7"/>
      <line x1="110" y1="46" x2="110" y2="86" stroke="#f5f5f7" stroke-width="7" stroke-linecap="round"/>
      <line x1="110" y1="86" x2="96" y2="115" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="110" y1="86" x2="124" y2="115" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="96" cy="52" r="4.5" fill="var(--accent)" class="anim-pulse"/>
      <circle cx="124" cy="52" r="4.5" fill="var(--accent)" class="anim-pulse"/>
      <g class="anim-press">
        <path d="M96 52 L82 40 L82 22" fill="none" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M124 52 L138 40 L138 22" fill="none" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        ${DB(82, 18, 0)}
        ${DB(138, 18, 0)}
      </g>
    `,
    lateral_raise: () => `
      <circle cx="110" cy="32" r="9" fill="#f5f5f7"/>
      <line x1="110" y1="42" x2="110" y2="84" stroke="#f5f5f7" stroke-width="7" stroke-linecap="round"/>
      <line x1="110" y1="84" x2="98" y2="115" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="110" y1="84" x2="122" y2="115" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="96" cy="50" r="5" fill="var(--accent)" class="anim-pulse"/>
      <circle cx="124" cy="50" r="5" fill="var(--accent)" class="anim-pulse"/>
      <line x1="96" y1="50" x2="56" y2="56" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="124" y1="50" x2="164" y2="56" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>
      ${DB(52, 56, 8)}
      ${DB(168, 56, -8)}
      <path d="M62 72 Q52 68 50 62" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="2,3" opacity="0.7"/>
      <path d="M158 72 Q168 68 170 62" fill="none" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="2,3" opacity="0.7"/>
    `,
    tricep_ext: () => `
      <circle cx="110" cy="40" r="9" fill="#f5f5f7"/>
      <line x1="110" y1="50" x2="110" y2="88" stroke="#f5f5f7" stroke-width="7" stroke-linecap="round"/>
      <line x1="110" y1="88" x2="98" y2="115" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="110" y1="88" x2="122" y2="115" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="100" y1="54" x2="102" y2="24" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="120" y1="54" x2="118" y2="24" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>
      <g class="anim-press">${DB(110, 18, 0)}</g>
      <circle cx="100" cy="42" r="4" fill="var(--accent)" class="anim-pulse"/>
      <circle cx="120" cy="42" r="4" fill="var(--accent)" class="anim-pulse"/>
    `,
    chest_press: () => `
      <rect x="64" y="88" width="94" height="8" rx="4" fill="#1f1f27" stroke="rgba(255,255,255,0.16)"/>
      <circle cx="72" cy="76" r="9" fill="#f5f5f7"/>
      <line x1="82" y1="82" x2="132" y2="82" stroke="#f5f5f7" stroke-width="7" stroke-linecap="round"/>
      <line x1="132" y1="82" x2="156" y2="100" stroke="#c9c9d1" stroke-width="5" stroke-linecap="round"/>
      <line x1="156" y1="100" x2="162" y2="115" stroke="#c9c9d1" stroke-width="5" stroke-linecap="round"/>
      <g class="anim-press">
        <line x1="98" y1="80" x2="98" y2="42" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>
        ${DB(98, 36, 0)}
      </g>
      <circle cx="98" cy="78" r="6" fill="var(--accent)" class="anim-pulse"/>
    `,
    bent_row: () => `
      <line x1="86" y1="115" x2="96" y2="76" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="96" y1="76" x2="144" y2="54" stroke="#f5f5f7" stroke-width="7" stroke-linecap="round"/>
      <circle cx="156" cy="46" r="9" fill="#f5f5f7"/>
      <path d="M112 67 L134 62 L138 56" fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="2,3" opacity="0.7"/>
      <g class="anim-bob">
        <line x1="136" y1="58" x2="128" y2="92" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>
        ${DB(128, 96, 0)}
      </g>
      <rect x="108" y="56" width="22" height="7" rx="3.5" fill="var(--accent)" transform="rotate(-24 119 60)" class="anim-pulse"/>
    `,
    single_row: () => `
      <rect x="132" y="84" width="44" height="32" rx="4" fill="#1f1f27" stroke="rgba(255,255,255,0.16)"/>
      <line x1="68" y1="115" x2="86" y2="74" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="86" y1="74" x2="136" y2="58" stroke="#f5f5f7" stroke-width="7" stroke-linecap="round"/>
      <line x1="136" y1="58" x2="148" y2="84" stroke="#9a9aa3" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="150" cy="48" r="8.5" fill="#f5f5f7"/>
      <g class="anim-press">
        <line x1="116" y1="64" x2="108" y2="92" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>
        ${DB(108, 96, 0)}
      </g>
      <circle cx="114" cy="60" r="6" fill="var(--accent)" class="anim-pulse"/>
    `,
    reverse_fly: () => `
      <circle cx="110" cy="48" r="8.5" fill="#f5f5f7"/>
      <line x1="110" y1="57" x2="110" y2="86" stroke="#f5f5f7" stroke-width="8" stroke-linecap="round"/>
      <line x1="100" y1="86" x2="94" y2="115" stroke="#c9c9d1" stroke-width="5" stroke-linecap="round"/>
      <line x1="120" y1="86" x2="126" y2="115" stroke="#c9c9d1" stroke-width="5" stroke-linecap="round"/>
      <circle cx="96" cy="58" r="5" fill="var(--accent)" class="anim-pulse"/>
      <circle cx="124" cy="58" r="5" fill="var(--accent)" class="anim-pulse"/>
      <line x1="96" y1="58" x2="54" y2="66" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="124" y1="58" x2="166" y2="66" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>
      ${DB(50, 68, 12)}
      ${DB(170, 68, -12)}
    `,
    bicep_curl: () => `
      <circle cx="110" cy="30" r="9" fill="#f5f5f7"/>
      <line x1="110" y1="40" x2="110" y2="82" stroke="#f5f5f7" stroke-width="7" stroke-linecap="round"/>
      <line x1="110" y1="82" x2="98" y2="115" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="110" y1="82" x2="122" y2="115" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="96" y1="48" x2="94" y2="74" stroke="#f5f5f7" stroke-width="5" stroke-linecap="round"/>
      <line x1="124" y1="48" x2="126" y2="74" stroke="#f5f5f7" stroke-width="5" stroke-linecap="round"/>
      <g class="anim-press">
        <line x1="94" y1="74" x2="78" y2="54" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="126" y1="74" x2="142" y2="54" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>
        ${DB(76, 52, -20)}
        ${DB(144, 52, 20)}
      </g>
      <circle cx="94" cy="60" r="4.5" fill="var(--accent)" class="anim-pulse"/>
      <circle cx="126" cy="60" r="4.5" fill="var(--accent)" class="anim-pulse"/>
    `,
    superman: () => `
      <g class="anim-press">
        <line x1="48" y1="86" x2="88" y2="96" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="88" y1="96" x2="132" y2="96" stroke="var(--accent)" stroke-width="7" stroke-linecap="round"/>
        <circle cx="144" cy="88" r="8.5" fill="#f5f5f7"/>
        <line x1="132" y1="94" x2="174" y2="78" stroke="var(--accent)" stroke-width="4.8" stroke-linecap="round"/>
        <circle cx="110" cy="96" r="5.5" fill="var(--accent)" class="anim-pulse"/>
      </g>
    `,
    squat: () => `
      <g class="anim-bob">
        <circle cx="118" cy="36" r="9" fill="#f5f5f7"/>
        <line x1="114" y1="46" x2="96" y2="78" stroke="#f5f5f7" stroke-width="7" stroke-linecap="round"/>
        <line x1="96" y1="78" x2="132" y2="86" stroke="var(--accent)" stroke-width="6.5" stroke-linecap="round"/>
        <line x1="132" y1="86" x2="112" y2="115" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="112" y1="54" x2="144" y2="62" stroke="#c9c9d1" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="114" cy="82" r="5.5" fill="var(--accent)" class="anim-pulse"/>
      </g>
    `,
    db_squat: () => `
      <g class="anim-bob">
        <circle cx="116" cy="36" r="9" fill="#f5f5f7"/>
        <line x1="112" y1="46" x2="96" y2="78" stroke="#f5f5f7" stroke-width="7" stroke-linecap="round"/>
        <line x1="96" y1="78" x2="130" y2="86" stroke="var(--accent)" stroke-width="6.5" stroke-linecap="round"/>
        <line x1="130" y1="86" x2="110" y2="115" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="110" y1="52" x2="122" y2="78" stroke="#c9c9d1" stroke-width="4.5" stroke-linecap="round"/>
        ${DB(124, 82, 0)}
      </g>
    `,
    lunge: () => `
      <g class="anim-bob">
        <circle cx="112" cy="32" r="9" fill="#f5f5f7"/>
        <line x1="112" y1="42" x2="112" y2="76" stroke="#f5f5f7" stroke-width="7" stroke-linecap="round"/>
        <line x1="112" y1="76" x2="146" y2="82" stroke="var(--accent)" stroke-width="6" stroke-linecap="round"/>
        <line x1="146" y1="82" x2="146" y2="115" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="112" y1="76" x2="86" y2="104" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="86" y1="104" x2="62" y2="112" stroke="#9a9aa3" stroke-width="4.8" stroke-linecap="round"/>
      </g>
    `,
    rdl: () => `
      <g class="anim-bob">
        <line x1="102" y1="115" x2="96" y2="76" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="96" y1="76" x2="146" y2="54" stroke="#f5f5f7" stroke-width="7" stroke-linecap="round"/>
        <circle cx="158" cy="48" r="8.5" fill="#f5f5f7"/>
        <line x1="138" y1="58" x2="132" y2="96" stroke="#c9c9d1" stroke-width="4.5" stroke-linecap="round"/>
        ${DB(132, 99, 0)}
        <line x1="96" y1="76" x2="102" y2="110" stroke="var(--accent)" stroke-width="5.5" stroke-linecap="round" opacity="0.85"/>
        <circle cx="96" cy="76" r="5.5" fill="var(--accent)" class="anim-pulse"/>
      </g>
    `,
    calf_raise: () => `
      <circle cx="110" cy="28" r="9" fill="#f5f5f7"/>
      <line x1="110" y1="38" x2="110" y2="76" stroke="#f5f5f7" stroke-width="7" stroke-linecap="round"/>
      <g class="anim-press">
        <line x1="110" y1="76" x2="104" y2="111" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="110" y1="76" x2="118" y2="111" stroke="var(--accent)" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="117" cy="96" r="5" fill="var(--accent)" class="anim-pulse"/>
      </g>
    `,
    glute_bridge: () => `
      <g class="anim-press">
        <circle cx="58" cy="108" r="8.5" fill="#f5f5f7"/>
        <line x1="68" y1="112" x2="116" y2="82" stroke="var(--accent)" stroke-width="7.5" stroke-linecap="round"/>
        <line x1="116" y1="82" x2="152" y2="84" stroke="#c9c9d1" stroke-width="6" stroke-linecap="round"/>
        <line x1="152" y1="84" x2="158" y2="115" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="116" cy="82" r="6" fill="var(--accent)" class="anim-pulse"/>
      </g>
    `,
    plank: () => `
      <line x1="50" y1="108" x2="102" y2="88" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="102" y1="88" x2="152" y2="80" stroke="#f5f5f7" stroke-width="7" stroke-linecap="round"/>
      <circle cx="166" cy="76" r="8.5" fill="#f5f5f7"/>
      <line x1="146" y1="84" x2="146" y2="112" stroke="#c9c9d1" stroke-width="5" stroke-linecap="round"/>
      <line x1="146" y1="112" x2="162" y2="112" stroke="#c9c9d1" stroke-width="5" stroke-linecap="round"/>
      <rect x="108" y="81" width="28" height="7" rx="3.5" fill="var(--accent)" transform="rotate(-9 122 84)" class="anim-pulse"/>
    `,
    dead_bug: () => `
      <circle cx="62" cy="108" r="8.5" fill="#f5f5f7"/>
      <line x1="72" y1="111" x2="128" y2="111" stroke="#f5f5f7" stroke-width="7" stroke-linecap="round"/>
      <rect x="92" y="106" width="24" height="6" rx="3" fill="var(--accent)" class="anim-pulse"/>
      <g class="anim-press">
        <line x1="86" y1="109" x2="86" y2="66" stroke="var(--accent)" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="128" y1="109" x2="132" y2="74" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="132" y1="74" x2="162" y2="74" stroke="var(--accent)" stroke-width="5" stroke-linecap="round"/>
      </g>
    `,
    reverse_crunch: () => `
      <circle cx="62" cy="108" r="8.5" fill="#f5f5f7"/>
      <line x1="72" y1="111" x2="118" y2="111" stroke="#f5f5f7" stroke-width="7" stroke-linecap="round"/>
      <g class="anim-press">
        <line x1="118" y1="106" x2="112" y2="72" stroke="var(--accent)" stroke-width="6" stroke-linecap="round"/>
        <line x1="112" y1="72" x2="136" y2="60" stroke="#c9c9d1" stroke-width="5" stroke-linecap="round"/>
      </g>
      <circle cx="102" cy="108" r="5" fill="var(--accent)" class="anim-pulse"/>
    `,
    mobility: () => `
      <circle cx="110" cy="36" r="9" fill="#f5f5f7"/>
      <path d="M110 46 Q96 68 110 90" fill="none" stroke="var(--accent)" stroke-width="6.5" stroke-linecap="round"/>
      <line x1="110" y1="90" x2="90" y2="114" stroke="#c9c9d1" stroke-width="5" stroke-linecap="round"/>
      <line x1="110" y1="90" x2="130" y2="114" stroke="#c9c9d1" stroke-width="5" stroke-linecap="round"/>
      <path d="M108 54 Q138 38 156 54" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" class="anim-pulse"/>
      <circle cx="110" cy="54" r="32" fill="none" stroke="var(--accent)" stroke-width="1" stroke-dasharray="4,5" opacity="0.35"/>
    `,
    walk: () => `
      <g class="anim-bob">
        <circle cx="114" cy="30" r="8.5" fill="#f5f5f7"/>
        <line x1="112" y1="40" x2="108" y2="76" stroke="#f5f5f7" stroke-width="6.5" stroke-linecap="round"/>
        <line x1="108" y1="76" x2="134" y2="114" stroke="var(--accent)" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="108" y1="76" x2="86" y2="114" stroke="#c9c9d1" stroke-width="5.5" stroke-linecap="round"/>
        <line x1="111" y1="48" x2="134" y2="66" stroke="#c9c9d1" stroke-width="4.2" stroke-linecap="round"/>
        <line x1="111" y1="48" x2="90" y2="66" stroke="#c9c9d1" stroke-width="4.2" stroke-linecap="round"/>
      </g>
      <path d="M150 56 L170 56 M164 50 L170 56 L164 62" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
    `,
    breathing: () => `
      <circle cx="110" cy="64" r="34" fill="none" stroke="var(--accent)" stroke-width="1.8" opacity="0.45" class="anim-pulse"/>
      <circle cx="110" cy="64" r="22" fill="var(--accent-dim)" stroke="var(--accent)" stroke-width="2"/>
      <circle cx="110" cy="64" r="6" fill="var(--accent)"/>
    `
  };

  ASCEND.illustrate = function (key) {
    const fn = poses[key] || poses.mobility;
    return `<svg viewBox="0 0 220 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${key} illustration">${BG}${fn()}</svg>`;
  };
})();

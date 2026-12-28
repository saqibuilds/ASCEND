/* =========================================================
   ASCEND — Crisp Responsive SVG Charts & Rings
   Zero external charting libraries; 100% offline.
   ========================================================= */

window.ASCEND = window.ASCEND || {};

ASCEND.charts = {
  ring(percent, size = 84, stroke = 7, centerTop = '', centerSub = '') {
    const p = Math.max(0, Math.min(100, Number(percent) || 0));
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const offset = c - (p / 100) * c;
    return `
      <div class="ring-wrap" style="width:${size}px;height:${size}px;">
        <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="transform:rotate(-90deg);">
          <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--surface-3)" stroke-width="${stroke}" />
          <circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--accent)" stroke-width="${stroke}"
            stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${offset}"
            style="transition:stroke-dashoffset 0.6s var(--ease);" />
        </svg>
        <div class="ring-center">
          <div class="num" style="font-size:${size >= 80 ? 18 : 13}px;font-weight:800;line-height:1;">${centerTop || (Math.round(p) + '%')}</div>
          ${centerSub ? `<div class="tiny muted" style="margin-top:2px;font-weight:600;">${centerSub}</div>` : ''}
        </div>
      </div>
    `;
  },

  lineChart(points, opts = {}) {
    const W = opts.width || 360;
    const H = opts.height || 156;
    const padL = 28, padR = 12, padT = 16, padB = 26;
    const unit = opts.unit || '';
    const color = opts.color || 'var(--accent)';

    if (!points || points.length === 0) {
      return `<div class="muted small" style="padding:26px 0;text-align:center;">${opts.emptyText || 'No data logged yet.'}</div>`;
    }

    const vals = points.map((d) => Number(d.value) || 0);
    const minRaw = opts.minZero ? 0 : Math.min(...vals);
    const maxRaw = Math.max(...vals, minRaw + 1);
    const min = opts.minZero ? 0 : Math.max(0, minRaw - (maxRaw - minRaw) * 0.15);
    const max = maxRaw + (maxRaw - min) * 0.15;
    const range = Math.max(1, max - min);

    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const coords = points.map((p, i) => {
      const x = points.length === 1 ? padL + plotW / 2 : padL + (i / (points.length - 1)) * plotW;
      const y = padT + plotH - ((p.value - min) / range) * plotH;
      return { x, y, label: p.label, value: p.value };
    });

    const lineD = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
    const areaD = coords.length > 1
      ? `${lineD} L${coords[coords.length - 1].x.toFixed(1)},${(padT + plotH).toFixed(1)} L${coords[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} Z`
      : '';

    const gridTicks = [0, 0.5, 1];
    const grid = gridTicks.map((t) => {
      const gy = padT + plotH * (1 - t);
      const gv = Math.round(min + range * t);
      return `
        <line x1="${padL}" y1="${gy.toFixed(1)}" x2="${W - padR}" y2="${gy.toFixed(1)}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3,4"/>
        <text x="${padL - 6}" y="${(gy + 3.5).toFixed(1)}" fill="#8a8a95" font-size="9.5" text-anchor="end" font-family="inherit">${gv}</text>
      `;
    }).join('');

    const step = Math.max(1, Math.ceil(coords.length / 6));
    const labels = coords.filter((_, i) => i === 0 || i === coords.length - 1 || i % step === 0).map((c) =>
      `<text x="${c.x.toFixed(1)}" y="${H - 7}" fill="#8a8a95" font-size="9.5" text-anchor="middle" font-family="inherit">${c.label}</text>`
    ).join('');

    const gradId = 'g_' + Math.random().toString(36).slice(2, 8);
    const dots = coords.map((c) => `
      <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${coords.length <= 14 ? 4 : 2.6}" fill="var(--bg)" stroke="${color}" stroke-width="2">
        <title>${c.label}: ${c.value}${unit}</title>
      </circle>
    `).join('');

    const last = coords[coords.length - 1];
    const lastLabel = `<text x="${Math.min(W - padR, Math.max(padL + 8, last.x)).toFixed(1)}" y="${Math.max(11, last.y - 9).toFixed(1)}" fill="${color}" font-size="10.5" font-weight="800" text-anchor="middle" font-family="inherit">${last.value}${unit}</text>`;

    return `
      <div class="chart-box">
        <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="${color}" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
            </linearGradient>
          </defs>
          ${grid}
          ${areaD ? `<path d="${areaD}" fill="url(#${gradId})"/>` : ''}
          ${coords.length > 1 ? `<path d="${lineD}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>` : ''}
          ${dots}
          ${lastLabel}
          ${labels}
        </svg>
      </div>
    `;
  },

  barChart(bars, opts = {}) {
    const W = opts.width || 360;
    const H = opts.height || 138;
    const padL = 10, padR = 10, padT = 18, padB = 24;
    const maxVal = Math.max(1, ...bars.map((b) => b.value || 0), opts.max || 0);
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const gap = bars.length > 12 ? 3 : 6;
    const barW = Math.max(5, (plotW - gap * (bars.length - 1)) / bars.length);

    const els = bars.map((b, i) => {
      const x = padL + i * (barW + gap);
      const bh = Math.max(b.value > 0 ? 6 : 2, (b.value / maxVal) * plotH);
      const y = padT + plotH - bh;
      const fill = b.active ? 'var(--accent)' : (b.value > 0 ? (opts.color || 'var(--accent)') : 'var(--surface-3)');
      const op = b.value > 0 ? (b.muted ? 0.55 : 0.92) : 0.7;
      const showLbl = bars.length <= 10 || i === 0 || i === bars.length - 1 || i % Math.ceil(bars.length / 7) === 0;
      return `
        <g>
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="${Math.min(5, barW / 2)}" fill="${fill}" opacity="${op}">
            <title>${b.label}: ${b.value}${opts.unit || ''}</title>
          </rect>
          ${b.value > 0 && bars.length <= 7 ? `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" fill="var(--text-2)" font-size="9.5" font-weight="700" text-anchor="middle" font-family="inherit">${b.value}</text>` : ''}
          ${showLbl ? `<text x="${(x + barW / 2).toFixed(1)}" y="${H - 7}" fill="${b.active ? 'var(--accent)' : '#8a8a95'}" font-size="9.5" font-weight="${b.active ? 800 : 500}" text-anchor="middle" font-family="inherit">${b.label}</text>` : ''}
        </g>
      `;
    }).join('');

    return `
      <div class="chart-box">
        <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
          <line x1="${padL}" y1="${padT + plotH}" x2="${W - padR}" y2="${padT + plotH}" stroke="rgba(255,255,255,0.08)"/>
          ${els}
        </svg>
      </div>
    `;
  },

  dualLineChart(points, opts = {}) {
    const W = opts.width || 360;
    const H = opts.height || 148;
    const padL = 24, padR = 12, padT = 22, padB = 26;
    if (!points || points.length === 0) {
      return `<div class="muted small" style="padding:24px 0;text-align:center;">Complete check-ins to view energy vs soreness trend.</div>`;
    }
    const max = 5, min = 1, range = 4;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const xAt = (i) => points.length === 1 ? padL + plotW / 2 : padL + (i / (points.length - 1)) * plotW;
    const yAt = (v) => padT + plotH - ((v - min) / range) * plotH;

    const pathA = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(p.a).toFixed(1)}`).join(' ');
    const pathB = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(i).toFixed(1)},${yAt(p.b).toFixed(1)}`).join(' ');

    const grid = [1, 3, 5].map((v) => `
      <line x1="${padL}" y1="${yAt(v).toFixed(1)}" x2="${W - padR}" y2="${yAt(v).toFixed(1)}" stroke="rgba(255,255,255,0.06)" stroke-dasharray="3,4"/>
      <text x="${padL - 6}" y="${(yAt(v) + 3.5).toFixed(1)}" fill="#8a8a95" font-size="9.5" text-anchor="end">${v}</text>
    `).join('');

    const step = Math.max(1, Math.ceil(points.length / 5));
    const labels = points.filter((_, i) => i === 0 || i === points.length - 1 || i % step === 0).map((p, idx, arr) => {
      const i = points.indexOf(p);
      return `<text x="${xAt(i).toFixed(1)}" y="${H - 7}" fill="#8a8a95" font-size="9.5" text-anchor="middle">${p.label}</text>`;
    }).join('');

    return `
      <div class="chart-box">
        <svg viewBox="0 0 ${W} ${H}">
          <circle cx="${padL + 4}" cy="9" r="3.5" fill="var(--accent)"/>
          <text x="${padL + 12}" y="12.5" fill="var(--text-2)" font-size="10">${opts.labelA || 'Energy'}</text>
          <circle cx="${padL + 72}" cy="9" r="3.5" fill="var(--info)"/>
          <text x="${padL + 80}" y="12.5" fill="var(--text-2)" font-size="10">${opts.labelB || 'Recovery'}</text>
          ${grid}
          ${points.length > 1 ? `<path d="${pathA}" fill="none" stroke="var(--accent)" stroke-width="2.2" stroke-linecap="round"/>` : ''}
          ${points.length > 1 ? `<path d="${pathB}" fill="none" stroke="var(--info)" stroke-width="2.2" stroke-dasharray="4,3" stroke-linecap="round"/>` : ''}
          ${points.map((p, i) => `
            <circle cx="${xAt(i).toFixed(1)}" cy="${yAt(p.a).toFixed(1)}" r="3" fill="var(--accent)"/>
            <circle cx="${xAt(i).toFixed(1)}" cy="${yAt(p.b).toFixed(1)}" r="3" fill="var(--info)"/>
          `).join('')}
          ${labels}
        </svg>
      </div>
    `;
  }
};

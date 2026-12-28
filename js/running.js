/* =========================================================
   ASCEND 2.0 — GPS Running Engine (Geolocation API)
   Free OpenStreetMap tiles via Leaflet (lazy-loaded online)
   + built-in dark SVG GPS route fallback when offline.
   No fake background tracking — foreground browser GPS only.
   ========================================================= */

window.ASCEND = window.ASCEND || {};

(function () {
  const state = {
    status: 'idle', // idle | running | paused
    startedAt: 0,
    elapsedSec: 0,
    pausedAccumSec: 0,
    pauseStartedAt: 0,
    watchId: null,
    tickId: null,
    points: [], // { lat, lng, acc, t }
    distanceKm: 0,
    currentPaceSec: null,
    bestPaceSec: null,
    gpsStatus: 'idle', // idle | searching | strong | fair | weak | error
    gpsAccuracy: null,
    gpsError: '',
    lastSavedRun: null,
    viewingRunId: null,
    leafletMap: null,
    leafletLine: null,
    leafletMarker: null,
    leafletLoaded: false,
    leafletLoading: false
  };

  function haversineKm(a, b) {
    const R = 6371;
    const dLat = (b.lat - a.lat) * Math.PI / 180;
    const dLng = (b.lng - a.lng) * Math.PI / 180;
    const s = Math.sin(dLat / 2) ** 2 +
      Math.cos(a.lat * Math.PI / 180) * Math.cos(b.lat * Math.PI / 180) *
      Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const r = s % 60;
    if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
    return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
  }

  function formatPace(secPerKm) {
    if (!secPerKm || !isFinite(secPerKm) || secPerKm <= 0 || secPerKm > 1800) return '—';
    const m = Math.floor(secPerKm / 60);
    const s = Math.round(secPerKm % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function estCalories(distanceKm) {
    const str = ASCEND.store.get().profile.weight || '51';
    const m = String(str).match(/(\d+(?:\.\d+)?)/);
    const wt = m ? Number(m[1]) : 51;
    return Math.round(distanceKm * wt * 1.03); // conservative running estimate
  }

  function ensureLeaflet() {
    if (state.leafletLoaded || state.leafletLoading || !navigator.onLine) return Promise.resolve(state.leafletLoaded);
    state.leafletLoading = true;
    return new Promise((resolve) => {
      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      css.crossOrigin = '';
      document.head.appendChild(css);

      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.crossOrigin = '';
      script.onload = () => { state.leafletLoaded = true; state.leafletLoading = false; resolve(true); };
      script.onerror = () => { state.leafletLoading = false; resolve(false); };
      document.head.appendChild(script);
    });
  }

  function svgRouteFallback(points, height = 250) {
    if (!points || points.length === 0) {
      return `
        <svg viewBox="0 0 360 ${height}" width="100%" height="${height}" xmlns="http://www.w3.org/2000/svg" style="display:block;background:#090b0f;">
          <defs><pattern id="gridRun" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="rgba(255,255,255,0.045)" stroke-width="1"/></pattern></defs>
          <rect width="360" height="${height}" fill="url(#gridRun)"/>
          <circle cx="180" cy="${height / 2}" r="24" fill="var(--accent-dim)" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4,4"/>
          <circle cx="180" cy="${height / 2}" r="5" fill="var(--accent)"/>
          <text x="180" y="${height / 2 + 44}" fill="#8a8a96" font-size="11.5" font-weight="600" text-anchor="middle" font-family="inherit">GPS route draws here as you move</text>
        </svg>
      `;
    }
    const lats = points.map((p) => p.lat);
    const lngs = points.map((p) => p.lng);
    const minLat = Math.min(...lats), maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs), maxLng = Math.max(...lngs);
    const pad = 34;
    const spanLat = Math.max(0.0005, maxLat - minLat);
    const spanLng = Math.max(0.0005, maxLng - minLng);
    const toX = (lng) => pad + ((lng - minLng) / spanLng) * (360 - pad * 2);
    const toY = (lat) => height - pad - ((lat - minLat) / spanLat) * (height - pad * 2);
    const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${toX(p.lng).toFixed(1)},${toY(p.lat).toFixed(1)}`).join(' ');
    const st = points[0], en = points[points.length - 1];
    return `
      <svg viewBox="0 0 360 ${height}" width="100%" height="${height}" xmlns="http://www.w3.org/2000/svg" style="display:block;background:#090b0f;">
        <defs><pattern id="gridRun2" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="rgba(255,255,255,0.045)" stroke-width="1"/></pattern></defs>
        <rect width="360" height="${height}" fill="url(#gridRun2)"/>
        ${points.length > 1 ? `<path d="${d}" fill="none" stroke="var(--accent)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
        <circle cx="${toX(st.lng).toFixed(1)}" cy="${toY(st.lat).toFixed(1)}" r="6" fill="#34d399" stroke="#08080a" stroke-width="2"/>
        <circle cx="${toX(en.lng).toFixed(1)}" cy="${toY(en.lat).toFixed(1)}" r="6.5" fill="var(--accent)" stroke="#08080a" stroke-width="2"/>
        <text x="14" y="${height - 12}" fill="#8a8a96" font-size="9.5" font-weight="600" font-family="inherit">Route preview (${points.length} GPS pts · local only)</text>
      </svg>
    `;
  }

  function renderMapInto(containerId, points) {
    const el = document.getElementById(containerId);
    if (!el) return;
    if (window.L && navigator.onLine && points && points.length > 0) {
      if (state.leafletMap) {
        try { state.leafletMap.remove(); } catch (_) {}
        state.leafletMap = null;
      }
      el.innerHTML = '';
      try {
        const last = points[points.length - 1];
        const map = L.map(el, { zoomControl: false, attributionControl: true }).setView([last.lat, last.lng], 16);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          className: 'dark-osm-tiles',
          attribution: '&copy; OSM'
        }).addTo(map);
        const latlngs = points.map((p) => [p.lat, p.lng]);
        const line = L.polyline(latlngs, { color: '#c6f135', weight: 4, opacity: 0.95 }).addTo(map);
        L.circleMarker(latlngs[0], { radius: 6, color: '#08080a', weight: 2, fillColor: '#34d399', fillOpacity: 1 }).addTo(map);
        const endMarker = L.circleMarker(latlngs[latlngs.length - 1], { radius: 7, color: '#08080a', weight: 2, fillColor: '#c6f135', fillOpacity: 1 }).addTo(map);
        if (latlngs.length > 1) map.fitBounds(line.getBounds(), { padding: [26, 26], maxZoom: 17 });
        state.leafletMap = map;
        state.leafletLine = line;
        state.leafletMarker = endMarker;
        return;
      } catch (_) {}
    }
    el.innerHTML = svgRouteFallback(points, 240);
  }

  function updateLiveUI(onTick) {
    if (typeof onTick === 'function') onTick();
    if (state.leafletMap && state.leafletLine && state.points.length > 0) {
      const latlngs = state.points.map((p) => [p.lat, p.lng]);
      state.leafletLine.setLatLngs(latlngs);
      state.leafletMarker.setLatLng(latlngs[latlngs.length - 1]);
      state.leafletMap.panTo(latlngs[latlngs.length - 1], { animate: true });
    } else if (document.getElementById('live-run-map')) {
      renderMapInto('live-run-map', state.points);
    }
  }

  ASCEND.running = {
    state,
    formatDuration,
    formatPace,
    estCalories,
    svgRouteFallback,
    renderMapInto,
    ensureLeaflet,

    start(onUpdate) {
      if (!('geolocation' in navigator)) {
        state.gpsStatus = 'error';
        state.gpsError = 'Your browser does not support GPS geolocation.';
        onUpdate && onUpdate();
        return;
      }
      if (state.status === 'idle') {
        state.startedAt = Date.now();
        state.elapsedSec = 0;
        state.pausedAccumSec = 0;
        state.points = [];
        state.distanceKm = 0;
        state.currentPaceSec = null;
        state.bestPaceSec = null;
        state.lastSavedRun = null;
      } else if (state.status === 'paused') {
        state.pausedAccumSec += (Date.now() - state.pauseStartedAt) / 1000;
      }
      state.status = 'running';
      state.gpsStatus = 'searching';
      state.gpsError = '';
      ensureLeaflet().then((ok) => { if (ok) updateLiveUI(onUpdate); });

      if (state.watchId !== null) navigator.geolocation.clearWatch(state.watchId);
      state.watchId = navigator.geolocation.watchPosition(
        (pos) => {
          const acc = pos.coords.accuracy || 999;
          state.gpsAccuracy = Math.round(acc);
          state.gpsStatus = acc <= 15 ? 'strong' : acc <= 35 ? 'fair' : 'weak';
          if (state.status !== 'running') { onUpdate && onUpdate(); return; }
          // Discard very noisy GPS fixes to avoid fake distance spikes
          if (acc > 50) { onUpdate && onUpdate(); return; }

          const pt = { lat: pos.coords.latitude, lng: pos.coords.longitude, acc: state.gpsAccuracy, t: Date.now() };
          const prev = state.points[state.points.length - 1];
          if (prev) {
            const dk = haversineKm(prev, pt);
            const dtSec = Math.max(0.5, (pt.t - prev.t) / 1000);
            const speedMs = (dk * 1000) / dtSec;
            // Filter GPS jitter (< 2m) and impossible teleport jumps (> 12 m/s)
            if (dk >= 0.002 && speedMs <= 12) {
              state.distanceKm += dk;
              state.points.push(pt);
              const instPace = dtSec / dk;
              if (instPace > 150 && instPace < 1200) {
                state.currentPaceSec = instPace;
                if (!state.bestPaceSec || instPace < state.bestPaceSec) state.bestPaceSec = instPace;
              }
            }
          } else {
            state.points.push(pt);
          }
          updateLiveUI(onUpdate);
        },
        (err) => {
          state.gpsStatus = 'error';
          state.gpsError = err.code === 1
            ? 'Location permission denied. Enable location in browser settings to record GPS runs.'
            : 'Unable to acquire GPS signal. Try stepping outdoors with a clear sky view.';
          onUpdate && onUpdate();
        },
        { enableHighAccuracy: true, maximumAge: 3000, timeout: 15000 }
      );

      clearInterval(state.tickId);
      state.tickId = setInterval(() => {
        if (state.status === 'running') {
          state.elapsedSec = Math.floor((Date.now() - state.startedAt) / 1000 - state.pausedAccumSec);
          onUpdate && onUpdate();
        }
      }, 1000);
      onUpdate && onUpdate();
    },

    pause(onUpdate) {
      if (state.status !== 'running') return;
      state.status = 'paused';
      state.pauseStartedAt = Date.now();
      clearInterval(state.tickId);
      onUpdate && onUpdate();
    },

    finish(onDone) {
      if (state.watchId !== null) {
        navigator.geolocation.clearWatch(state.watchId);
        state.watchId = null;
      }
      clearInterval(state.tickId);
      const durationSec = Math.max(1, state.elapsedSec);
      const distanceKm = Number(state.distanceKm.toFixed(2));
      const avgPaceSec = distanceKm >= 0.05 ? Math.round(durationSec / distanceKm) : null;
      const run = {
        id: 'run_' + Date.now(),
        date: ASCEND.store.todayISO(),
        startedAt: state.startedAt || Date.now(),
        durationSec,
        distanceKm,
        avgPaceSec,
        bestPaceSec: distanceKm >= 0.15 ? state.bestPaceSec : null,
        caloriesEst: estCalories(distanceKm),
        points: state.points.slice(0, 600), // compact local storage
        startCoord: state.points[0] ? `${state.points[0].lat.toFixed(4)}, ${state.points[0].lng.toFixed(4)}` : '—',
        endCoord: state.points.length ? `${state.points[state.points.length - 1].lat.toFixed(4)}, ${state.points[state.points.length - 1].lng.toFixed(4)}` : '—'
      };
      if (durationSec >= 5 || state.points.length > 0) {
        ASCEND.store.update((s) => { s.runs.push(run); });
        state.lastSavedRun = run;
      }
      state.status = 'idle';
      state.gpsStatus = 'idle';
      state.points = [];
      state.distanceKm = 0;
      state.elapsedSec = 0;
      onDone && onDone(run);
    }
  };
})();

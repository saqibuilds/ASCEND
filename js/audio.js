/* =========================================================
   ASCEND — Subtle Web Audio Chime & Haptics
   Zero external audio files; works 100% offline.
   ========================================================= */

window.ASCEND = window.ASCEND || {};

ASCEND.audio = {
  _ctx: null,

  _getCtx() {
    if (!this._ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this._ctx = new AC();
    }
    if (this._ctx && this._ctx.state === 'suspended') {
      this._ctx.resume().catch(() => {});
    }
    return this._ctx;
  },

  chime(kind = 'done') {
    const s = ASCEND.store.get();
    if (s.settings.vibration && navigator.vibrate) {
      try {
        if (kind === 'complete') navigator.vibrate([80, 60, 120]);
        else if (kind === 'tick') navigator.vibrate(25);
        else navigator.vibrate([60, 40, 60]);
      } catch (_) {}
    }
    if (!s.settings.sound) return;
    try {
      const ctx = this._getCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = kind === 'complete' ? [523.25, 659.25, 783.99] : kind === 'tick' ? [440] : [587.33, 880];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.11);
        gain.gain.setValueAtTime(0.0001, now + i * 0.11);
        gain.gain.exponentialRampToValueAtTime(0.11, now + i * 0.11 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.11 + 0.28);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.11);
        osc.stop(now + i * 0.11 + 0.3);
      });
    } catch (_) {}
  }
};

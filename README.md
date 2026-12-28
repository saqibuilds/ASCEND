# ASCEND — Personal Fitness Companion (for Saqib)

A zero-dependency, offline-first, mobile-first Progressive Web App designed around **Saqib's** home setup (bodyweight + one pair of 5 kg dumbbells), current push-up baseline (15–20 consecutive reps), university life, and balanced aesthetic physique goals.

## Zero-Host Quick Install (No Server Needed)
1. Copy **`ASCEND-standalone.html`** directly to your Android phone (via USB cable, WhatsApp, or Google Drive).
2. Open it in **Chrome for Android**.
3. Everything works **100% offline** with persistent progress saving in browser storage.
4. Tap Chrome menu (`⋮`) → **Add to Home screen** to pin **ASCEND** to your launcher.

*(Note: Android Chrome only enables full Service Worker `Install app` prompts over `https://`. If you ever want the native-style APK-like PWA prompt, drag the whole `ascend` folder once onto any free static host such as Netlify Drop or GitHub Pages — zero code, zero cost.)*

## Run Locally on PC (Optional)
```powershell
cd C:\Users\SANO\.gemini\antigravity\scratch\ascend
python -m http.server 8080
```
Open `http://localhost:8080` in your browser.

## Rebuild Standalone Bundle
If you edit any file in `css/` or `js/`, rebuild `ASCEND-standalone.html` with:
```powershell
node scripts/build-standalone.js
```

## Included Modules
- **Home Dashboard:** `HELLO, SAQIB.`, circular completion ring, today's workout, streak, weekly activity summary, physique balance, quick launchers, daily motivation.
- **Workout Hub:** 7-day structured program (`Foundation` / `Balanced` / `Progressive`), live **Active Workout Player** (set logger, rest timer with chime & vibration, warm-up/cooldown checklists, one-tap easier alternatives), **Push-Up Lab** (8 variations + max-rep test & chart), **5 kg Dumbbell Library** (20 moves across 7 muscle groups + fixed-weight overload strategies), and **6 Aesthetic Physique Focus Plans**.
- **Face & Wellness:** Daily safe habit checklist, hydration tracker, gentle neck/jaw/eye relaxation flows, evidence-based jawline & mewing facts, 20-20-20 eye-break timer, honest note about "hunter eyes".
- **Progress Tracker:** 7/30/90 day analytics, interactive monthly activity calendar, push-up progression chart, energy vs recovery chart, personal records, editable/deletable history, and strength & consistency report.
- **Profile & Guides:** Editable profile, adjustable Uni Weekday / Weekend **Daily Routine**, zero-cost **Nutrition & Recovery** guide featuring 10 affordable Pakistani foods, theme switcher (Obsidian Lime / Emerald Dark / Slate Volt), weekly schedule mapper, JSON export/import backup, and safe reset.

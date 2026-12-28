/* =========================================================
   ASCEND 2.0 — Personalized Fitness, Wellness & Nutrition Data
   NO pull-ups (no bar). Built for Saqib's 5 kg DBs + bodyweight.
   ========================================================= */

window.ASCEND = window.ASCEND || {};

ASCEND.data = {
  profileDefaults: {
    name: 'Saqib',
    age: 20,
    birthday: 'December 3',
    height: "5'6\"",
    weight: '50–51 kg',
    equipment: 'One pair of 5 kg dumbbells + bodyweight',
    location: 'Home',
    pushupEstimate: '15–20 consecutive reps',
    gymAccess: 'No',
    objective: 'Balanced, athletic, muscular & well-conditioned physique'
  },

  diffMult: {
    foundation: { label: 'Foundation', desc: 'Controlled volume to lock in crisp form.' },
    balanced: { label: 'Balanced', desc: 'Matched to 15–20 consecutive push-ups.' },
    progressive: { label: 'Progressive', desc: 'Extra volume, slower tempo & tighter rests.' }
  },

  /* EXACT 6 REQUESTED CATEGORIES (No Pull-Ups) */
  categories: ['Chest', 'Shoulders', 'Back', 'Biceps & Triceps', 'Legs', 'Core'],

  exercises: [
    // A. CHEST
    { id: 'ex_std_pu', cat: 'Chest', name: 'Standard Push-Ups', illus: 'pushup', equipment: 'Bodyweight', muscles: 'Mid Chest, Front Delts, Triceps, Core', sets: '3', reps: '12–16', rest: '75s',
      steps: ['Hands slightly wider than shoulders under chest line.', 'Keep glutes and abs braced in one straight plank.', 'Lower smoothly with elbows ~45°; press up firmly.'],
      mistakes: ['Flaring elbows to 90°', 'Sagging hips', 'Partial depth'], alt: 'Incline Push-Ups', prog: 'Once 3 × 16 feels clean, shift to Slow-Tempo or Decline Push-Ups.' },
    { id: 'ex_wide_pu', cat: 'Chest', name: 'Wide Push-Ups', illus: 'wide_pushup', equipment: 'Bodyweight', muscles: 'Outer Chest, Front Shoulders', sets: '3', reps: '10–14', rest: '60s',
      steps: ['Place hands ~1.4× shoulder width apart.', 'Lower chest calmly while keeping shoulders away from ears.', 'Squeeze chest inward as you press back up.'],
      mistakes: ['Hands placed painfully wide', 'Dropping head down'], alt: 'Standard Push-Ups', prog: 'Add a 1-second bottom pause before increasing reps.' },
    { id: 'ex_inc_pu', cat: 'Chest', name: 'Incline Push-Ups', illus: 'incline_pushup', equipment: 'Sturdy surface', muscles: 'Lower Chest, Shoulders, Triceps', sets: '2–3', reps: '12–16', rest: '60s',
      steps: ['Hands on a stable bed edge, sofa arm, or counter.', 'Body rigid in a diagonal line.', 'Lower chest softly to the edge and press up cleanly.'],
      mistakes: ['Unstable surface', 'Bending hips'], alt: 'Wall Push-Ups', prog: 'Use as warm-up, control finisher, or lower surface height over time.' },
    { id: 'ex_dec_pu', cat: 'Chest', name: 'Decline Push-Ups', illus: 'decline_pushup', equipment: 'Low step / bed', muscles: 'Upper Chest, Front Delts, Triceps', sets: '3', reps: '8–12', rest: '75s',
      steps: ['Elevate feet on a low sturdy step or bed edge.', 'Brace abs so lower back never arches.', 'Lower upper chest smoothly and press to lockout.'],
      mistakes: ['Feet elevated way too high initially', 'Sagging lower back'], alt: 'Standard Push-Ups', prog: 'Build from 3 × 8 to 3 × 12 with crisp control.' },
    { id: 'ex_slow_pu', cat: 'Chest', name: 'Slow-Tempo Push-Ups', illus: 'slow_pushup', equipment: 'Bodyweight', muscles: 'Full Chest, Delts, Triceps, Core', sets: '3', reps: '8–12 (3-1-1)', rest: '75s',
      steps: ['Take 3 full seconds lowering chest toward floor.', 'Pause 1 second just above the ground without resting.', 'Press up smoothly in 1 second.'],
      mistakes: ['Counting too fast', 'Dropping hips during pause'], alt: 'Incline Slow-Tempo Push-Ups', prog: 'Try 4-second descents to add real strength stimulus with zero equipment.' },
    { id: 'ex_floor_press', cat: 'Chest', name: 'Dumbbell Floor Press', illus: 'floor_press', equipment: '2 × 5 kg DB', muscles: 'Chest, Triceps, Front Delts', sets: '3', reps: '15–20', rest: '60s',
      steps: ['Lie on floor with knees bent, dumbbells above chest.', 'Lower slowly until upper arms lightly tap floor; pause 1s.', 'Press upward smoothly squeezing chest.'],
      mistakes: ['Bouncing elbows off floor', 'Rushing fast reps'], alt: 'Standard Push-Ups', prog: 'Use 3-second lowering phase and add 1–2 reps each week.' },
    { id: 'ex_squeeze_press', cat: 'Chest', name: 'Dumbbell Squeeze Press', illus: 'squeeze_press', equipment: '2 × 5 kg DB', muscles: 'Inner Chest, Triceps, Front Delts', sets: '3', reps: '12–16', rest: '60s',
      steps: ['Press BOTH 5 kg dumbbells firmly together (palms facing).', 'Maintain constant inward squeeze as you lower to chest.', 'Press up steadily without separating weights.'],
      mistakes: ['Relaxing the inward squeeze', 'Losing wrist alignment'], alt: 'Dumbbell Floor Press', prog: 'Keep a 2-second peak squeeze at top of every rep.' },

    // B. SHOULDERS
    { id: 'ex_pike_pu', cat: 'Shoulders', name: 'Pike Push-Ups', illus: 'pike_pushup', equipment: 'Bodyweight', muscles: 'Front & Side Delts, Triceps', sets: '3', reps: '6–10', rest: '75s',
      steps: ['Lift hips high into an inverted V.', 'Lower forehead slightly forward of your hands.', 'Press strongly back up and slightly behind hands.'],
      mistakes: ['Dropping head straight between thumbs'], alt: 'Dumbbell Shoulder Press', prog: 'Add 1 clean rep per session toward 3 × 12.' },
    { id: 'ex_sh_press', cat: 'Shoulders', name: 'Dumbbell Shoulder Press', illus: 'shoulder_press', equipment: '2 × 5 kg DB', muscles: 'Front & Side Delts, Triceps', sets: '3', reps: '12–16', rest: '60s',
      steps: ['Stand or sit tall, ribs down, weights at ear height.', 'Press smoothly overhead without arching back.', 'Lower slowly for 3 full seconds.'],
      mistakes: ['Over-arching lower back', 'Bouncing bottom'], alt: 'Single-Arm Seated Press', prog: 'Progress reps to 18–20 or slow lowering to 4s.' },
    { id: 'ex_lat_raise', cat: 'Shoulders', name: 'Dumbbell Lateral Raises', illus: 'lateral_raise', equipment: '2 × 5 kg DB', muscles: 'Side Deltoids (Shoulder Width)', sets: '3', reps: '10–14', rest: '50s',
      steps: ['Subtle forward lean, soft bend in elbows.', 'Raise arms slightly ahead of torso to shoulder height.', 'Pause 1s at top, lower over 3 seconds.'],
      mistakes: ['Shrugging neck/traps', 'Swinging hips'], alt: 'Bent-Arm Lateral Raises', prog: 'Prioritize strict 3s negatives over fast reps.' },
    { id: 'ex_front_raise', cat: 'Shoulders', name: 'Dumbbell Front Raises', illus: 'front_raise', equipment: '2 × 5 kg DB', muscles: 'Front Deltoids, Upper Chest', sets: '3', reps: '10–14', rest: '50s',
      steps: ['Hold dumbbells in front of thighs, shoulders relaxed.', 'Raise smoothly to shoulder height (one or both arms).', 'Pause briefly, lower slowly with zero momentum.'],
      mistakes: ['Leaning torso backward', 'Raising too high'], alt: 'Alternating Single-Arm Front Raise', prog: 'Slow down the lowering count once 3 × 14 feels easy.' },
    { id: 'ex_rev_fly', cat: 'Shoulders', name: 'Dumbbell Reverse Flyes', illus: 'reverse_fly', equipment: '2 × 5 kg DB', muscles: 'Rear Deltoids, Upper Back Posture', sets: '3', reps: '10–14', rest: '50s',
      steps: ['Hinge hips back ~45–60°, spine flat.', 'Sweep arms out wide leading with backs of hands.', 'Squeeze shoulder blades gently and lower slowly.'],
      mistakes: ['Using heavy swing', 'Standing too upright'], alt: 'Bodyweight Prone T-Raises', prog: 'Add a 1-second hold at the top of each rep.' },

    // C. BACK (No Pull-Ups!)
    { id: 'ex_sa_row', cat: 'Back', name: 'Single-Arm Dumbbell Rows', illus: 'single_row', equipment: '1 × 5 kg DB + support', muscles: 'Lats (Width), Mid-Back, Core', sets: '3', reps: '14–18 / side', rest: '50s',
      steps: ['Support free hand on sturdy bed or chair.', 'Pull elbow smoothly toward hip pocket.', 'Pause 1–2s squeezing back, then stretch forward cleanly.'],
      mistakes: ['Twisting torso', 'Pulling to chest instead of hip'], alt: 'Bent-Over Dumbbell Rows', prog: 'Work up to 22 clean reps/side with 2s squeezes.' },
    { id: 'ex_bent_row', cat: 'Back', name: 'Bent-Over Dumbbell Rows', illus: 'bent_row', equipment: '2 × 5 kg DB', muscles: 'Lats, Rhomboids, Mid Traps, Biceps', sets: '3', reps: '15–20', rest: '60s',
      steps: ['Hinge hips back ~45°, soft knees, flat neutral spine.', 'Drive elbows back toward hips squeezing shoulder blades.', 'Hold top 1–2 seconds, lower slowly.'],
      mistakes: ['Rounding lower back', 'Shrugging up to ears'], alt: 'Single-Arm Supported Row', prog: 'Increase pause duration at the peak squeeze.' },
    { id: 'ex_rev_fly_b', cat: 'Back', name: 'Dumbbell Reverse Flyes', illus: 'reverse_fly', equipment: '2 × 5 kg DB', muscles: 'Rear Delts, Upper Back, Posture', sets: '3', reps: '10–14', rest: '50s',
      steps: ['Hinge forward cleanly with slight elbow bend.', 'Open arms wide squeezing mid-upper back.', 'Lower under steady control.'],
      mistakes: ['Swinging torso upward'], alt: 'Prone Floor Y-T Raises', prog: 'Build smooth 3-second lowering reps.' },
    { id: 'ex_superman', cat: 'Back', name: 'Superman Holds', illus: 'superman', equipment: 'Bodyweight / Mat', muscles: 'Lower Back, Glutes, Upper Back Posture', sets: '3', reps: '25–35s hold', rest: '45s',
      steps: ['Lie face down, arms forward or bent in a W shape.', 'Lift chest, arms & thighs slightly off floor.', 'Look down keeping neck neutral and breathe calmly.'],
      mistakes: ['Cranking neck backward', 'Holding breath'], alt: 'Bird-Dog Hold (hands & knees)', prog: 'Add 5 seconds per week up to 45s holds.' },

    // D. BICEPS & TRICEPS
    { id: 'ex_curl', cat: 'Biceps & Triceps', name: 'Dumbbell Bicep Curls', illus: 'bicep_curl', equipment: '2 × 5 kg DB', muscles: 'Biceps Brachii', sets: '3', reps: '12–16', rest: '50s',
      steps: ['Stand tall, elbows lightly pinned beside ribs, palms forward.', 'Curl cleanly without swinging shoulders.', 'Squeeze peak 1s, lower slowly over 3 full seconds.'],
      mistakes: ['Rocking lower back', 'Dropping arms fast'], alt: 'Alternating Bicep Curls', prog: 'Build up to 18–20 strict 3s-lower reps.' },
    { id: 'ex_hammer', cat: 'Biceps & Triceps', name: 'Hammer Curls', illus: 'hammer_curl', equipment: '2 × 5 kg DB', muscles: 'Biceps, Brachialis & Forearms', sets: '3', reps: '12–16', rest: '50s',
      steps: ['Hold dumbbells with neutral grip (thumbs facing forward/up).', 'Keep elbows steady beside torso as you curl up.', 'Pause at top, lower smoothly over 3 seconds.'],
      mistakes: ['Twisting wrists mid-rep', 'Swinging hips'], alt: 'Alternating Hammer Curls', prog: 'Great forearm & arm-thickness driver — add 1–2 reps weekly.' },
    { id: 'ex_conc_curl', cat: 'Biceps & Triceps', name: 'Concentration Curls', illus: 'concentration_curl', equipment: '1 × 5 kg DB', muscles: 'Isolated Bicep Peak', sets: '3', reps: '12–15 / arm', rest: '45s',
      steps: ['Sit on bed/chair edge, brace elbow against inner thigh.', 'Curl smoothly with zero body momentum.', 'Squeeze hard at top, lower slowly.'],
      mistakes: ['Pulling shoulder upward to cheat'], alt: 'Strict Standing Curl', prog: 'Unmatched way to make 5 kg feel intense.' },
    { id: 'ex_tri_ext', cat: 'Biceps & Triceps', name: 'Overhead Triceps Extensions', illus: 'tricep_ext', equipment: '1 × 5 kg DB (or 2 later)', muscles: 'Triceps (Long Head)', sets: '3', reps: '12–16', rest: '55s',
      steps: ['Hold one dumbbell overhead with both hands.', 'Keep upper arms close to ears as elbows bend behind head.', 'Extend arms smoothly back to start.'],
      mistakes: ['Flaring elbows wide', 'Arching lower back'], alt: 'Close-Grip Incline Push-Ups', prog: 'Progress from 1 × 5 kg to slow 3s stretch, then both DBs.' },
    { id: 'ex_close_pu', cat: 'Biceps & Triceps', name: 'Close-Grip Push-Ups', illus: 'close_pushup', equipment: 'Bodyweight', muscles: 'Triceps, Inner Chest, Front Delts', sets: '3', reps: '8–12', rest: '60s',
      steps: ['Hands directly under shoulders, body rigid.', 'Keep elbows tucked close past your ribs.', 'Press up focusing on straightening the elbows.'],
      mistakes: ['Flaring elbows wide', 'Sagging hips'], alt: 'Close-Grip Incline Push-Ups', prog: 'Work up to 3 × 14 before progressing to Diamond Push-Ups.' },

    // E. LEGS
    { id: 'ex_bw_squat', cat: 'Legs', name: 'Bodyweight Squats', illus: 'squat', equipment: 'Bodyweight', muscles: 'Quads, Glutes, Adductors', sets: '2–3', reps: '15–20', rest: '60s',
      steps: ['Feet shoulder-width, toes turned out slightly.', 'Sit hips back and down keeping heels planted.', 'Drive smoothly up with knees tracking toes.'],
      mistakes: ['Heels lifting', 'Knees caving inward'], alt: 'Bed-Edge Box Squats', prog: 'Slow down the lowering phase to 3 seconds.' },
    { id: 'ex_db_squat', cat: 'Legs', name: 'Dumbbell Squats', illus: 'db_squat', equipment: '2 × 5 kg DB', muscles: 'Quads, Glutes, Core Brace', sets: '3', reps: '12–18', rest: '70s',
      steps: ['Hold dumbbells snug at chest or straight at sides.', 'Lower over 3s, pause 1s at bottom.', 'Press cleanly through full foot to stand.'],
      mistakes: ['Collapsing chest forward'], alt: 'Bodyweight Squats', prog: 'Use 3-1-1 tempo to maximize stimulus from 10 kg total.' },
    { id: 'ex_lunge', cat: 'Legs', name: 'Reverse Lunges', illus: 'lunge', equipment: 'Bodyweight or 2 × 5 kg DB', muscles: 'Quads, Glutes, Hamstrings, Balance', sets: '3', reps: '10–12 / leg', rest: '60s',
      steps: ['Step one foot softly backward into a controlled lunge.', 'Lower until both knees bend comfortably (~90°).', 'Drive through the front heel to stand tall.'],
      mistakes: ['Front heel lifting', 'Pushing off heavily with back leg'], alt: 'Lightly hold wall for balance', prog: 'Hold 5 kg dumbbells once bodyweight feels solid.' },
    { id: 'ex_rdl', cat: 'Legs', name: 'Dumbbell Romanian Deadlifts', illus: 'rdl', equipment: '2 × 5 kg DB', muscles: 'Hamstrings, Glutes, Back Stability', sets: '3', reps: '12–16', rest: '60s',
      steps: ['Soft knees, slide dumbbells close down thighs as hips push back.', 'Pause softly at mid-shin hamstring stretch with flat spine.', 'Squeeze glutes to stand tall.'],
      mistakes: ['Rounding lower back', 'Squatting instead of hinging'], alt: 'Glute Bridges', prog: 'Try single-leg kickstand RDLs when two-leg reaches 20 reps.' },
    { id: 'ex_calf', cat: 'Legs', name: 'Calf Raises', illus: 'calf_raise', equipment: 'BW or 2 × 5 kg DB', muscles: 'Calves', sets: '3', reps: '18–25', rest: '45s',
      steps: ['Rise high onto balls of feet.', 'Pause 2 full seconds at peak contraction.', 'Lower slowly over 3 seconds.'],
      mistakes: ['Fast bouncing reps'], alt: 'Hold wall for balance', prog: 'Advance to single-leg calf raises.' },
    { id: 'ex_bridge', cat: 'Legs', name: 'Glute Bridges', illus: 'glute_bridge', equipment: 'BW (+ optional 5 kg DB)', muscles: 'Glutes, Hamstrings, Core', sets: '3', reps: '15–20', rest: '50s',
      steps: ['Lie on back, feet flat close to hips.', 'Lift hips until shoulders, hips & knees align.', 'Hold 2s squeezing glutes at top.'],
      mistakes: ['Over-arching lower back'], alt: 'Bodyweight two-leg bridge', prog: 'Try single-leg glute bridges.' },

    // F. CORE
    { id: 'ex_plank', cat: 'Core', name: 'Planks', illus: 'plank', equipment: 'Floor / Mat', muscles: 'Deep Abs, Obliques, Shoulders', sets: '3', reps: '35–45s', rest: '45s',
      steps: ['Elbows under shoulders, body in one rigid line.', 'Squeeze glutes & lightly tuck tailbone.', 'Breathe steadily while holding tension.'],
      mistakes: ['Hips sagging', 'Piking hips high'], alt: 'Knee Forearm Plank', prog: 'Add 5–10s per week up to 60s strict holds.' },
    { id: 'ex_rev_crunch', cat: 'Core', name: 'Reverse Crunches', illus: 'reverse_crunch', equipment: 'Floor / Mat', muscles: 'Lower Abs & Pelvic Control', sets: '3', reps: '10–14', rest: '45s',
      steps: ['Lie on back, knees bent.', 'Curl pelvis gently lifting hips 1–2 inches off floor.', 'Lower slowly under control.'],
      mistakes: ['Kicking legs with momentum'], alt: 'Gentle Pelvic Tilts', prog: 'Focus on slow 3-second lowering.' },
    { id: 'ex_deadbug', cat: 'Core', name: 'Dead Bugs', illus: 'dead_bug', equipment: 'Floor / Mat', muscles: 'Deep Core Stability', sets: '3', reps: '8–10 / side', rest: '45s',
      steps: ['Press lower back gently flat against floor.', 'Extend opposite arm & leg slowly without arching.', 'Return smoothly and alternate sides.'],
      mistakes: ['Lower back lifting off mat'], alt: 'Heel Taps Only', prog: 'Hold one 5 kg DB overhead later for extra load.' },
    { id: 'ex_leg_raise', cat: 'Core', name: 'Leg Raises', illus: 'leg_raise', equipment: 'Floor / Mat', muscles: 'Lower Abs & Hip Flexors', sets: '3', reps: '8–12', rest: '45s',
      steps: ['Lie flat, hands softly beside hips.', 'Raise straight legs up smoothly keeping lower back pressed down.', 'Lower slowly stopping right before back arches.'],
      mistakes: ['Swinging legs', 'Arching lower back sharply'], alt: 'Bent-Knee Leg Raises', prog: 'Slow down the lowering count to 3–4 seconds.' },
    { id: 'ex_mtn_climb', cat: 'Core', name: 'Mountain Climbers', illus: 'mountain_climber', equipment: 'Bodyweight', muscles: 'Core, Shoulders, Conditioning', sets: '3', reps: '25–30s', rest: '45s',
      steps: ['Start in a strong straight-arm plank.', 'Drive one knee smoothly toward chest, then switch.', 'Keep hips low and steady.'],
      mistakes: ['Bouncing hips high in the air'], alt: 'Slow Controlled March Climbers', prog: 'Increase time gradually up to 45s clean sets.' }
  ],

  /* Structured 7-Day Program (references exact exercises above — ZERO pull-ups) */
  program: [
    { day: 1, short: 'PUSH', title: 'Chest, Shoulders & Triceps', type: 'strength', duration: '35–40 min', muscles: ['Chest', 'Shoulders', 'Arms'],
      warmup: ['Arm circles — 2 × 20s', 'Wall chest opener — 30s', 'Scapular push-ups — 8 reps'],
      exIds: ['ex_std_pu', 'ex_wide_pu', 'ex_inc_pu', 'ex_pike_pu', 'ex_sh_press', 'ex_lat_raise', 'ex_tri_ext'],
      cooldown: ['Doorway chest stretch — 30s/side', 'Cross-body shoulder stretch — 30s/side'] },
    { day: 2, short: 'PULL', title: 'Back, Biceps & Forearms', type: 'strength', duration: '32–38 min', muscles: ['Back', 'Arms', 'Shoulders'],
      warmup: ['Cat-cow spinal waves — 8 cycles', 'Shoulder blade squeezes — 2 × 12'],
      exIds: ['ex_sa_row', 'ex_bent_row', 'ex_rev_fly_b', 'ex_curl', 'ex_hammer', 'ex_conc_curl', 'ex_superman'],
      cooldown: ['Child’s pose — 45s', 'Gentle forearm stretch — 25s/side'] },
    { day: 3, short: 'WALK', title: 'Recovery & Mobility', type: 'recovery', duration: '20–30 min', muscles: ['Recovery'],
      warmup: ['Gentle shoulder & neck rolls — 60s'],
      exIds: ['ex_superman', 'ex_bridge'],
      extraNote: 'Take a relaxed 20–30 min walk + hip/thoracic mobility.',
      cooldown: ['Slow nasal breathing (4s in, 6s out) — 2 min'] },
    { day: 4, short: 'LEGS', title: 'Legs & Core', type: 'strength', duration: '35–40 min', muscles: ['Legs', 'Core'],
      warmup: ['Hip hinges — 10 reps', 'Half-squats — 10 slow reps'],
      exIds: ['ex_bw_squat', 'ex_db_squat', 'ex_lunge', 'ex_rdl', 'ex_calf', 'ex_bridge', 'ex_plank', 'ex_deadbug', 'ex_rev_crunch'],
      cooldown: ['Quad & hamstring stretch — 30s each'] },
    { day: 5, short: 'FULL', title: 'Full-Body Athletic', type: 'strength', duration: '35–40 min', muscles: ['Chest', 'Back', 'Shoulders', 'Legs', 'Core', 'Arms'],
      warmup: ['Brisk march — 60s', 'Arm & hip circles — 30s each'],
      exIds: ['ex_slow_pu', 'ex_sa_row', 'ex_db_squat', 'ex_sh_press', 'ex_rdl', 'ex_hammer', 'ex_close_pu', 'ex_leg_raise', 'ex_mtn_climb'],
      cooldown: ['Full-body stretch & calm breathing — 2 min'] },
    { day: 6, short: 'RUN', title: 'Active Walk / Easy Run', type: 'recovery', duration: '20–30 min', muscles: ['Recovery'],
      warmup: ['Easy 3-minute brisk walk'],
      exIds: ['ex_calf', 'ex_plank'],
      extraNote: 'Head to Activity → Running or Walking to log your session!',
      cooldown: ['Calf wall stretch — 30s each leg'] },
    { day: 7, short: 'REST', title: 'Full Rest & Reset', type: 'rest', duration: 'Rest day', muscles: ['Recovery'],
      warmup: ['No training scheduled — let muscles rebuild.'],
      exIds: [],
      extraNote: 'Prioritize sleep, balanced home meals, and light stretching.',
      cooldown: ['Review your weekly Progress tab.'] }
  ],

  /* Push-Up Progression Ladder (gradual, smart, no daily max-test spam) */
  pushupLadder: [
    { level: 1, name: 'Incline Push-Ups', target: '3 × 15 clean reps' },
    { level: 2, name: 'Standard Push-Ups', target: '3 × 15 → 3 × 18 reps' },
    { level: 3, name: 'Slow-Tempo Push-Ups (3-1-1)', target: '3 × 10 → 3 × 14 reps' },
    { level: 4, name: 'Wide / Close-Grip Push-Ups', target: '3 × 12 → 3 × 15 reps' },
    { level: 5, name: 'Decline Push-Ups', target: '3 × 10 → 3 × 14 reps' },
    { level: 6, name: 'Pike Push-Ups (Shoulder Focus)', target: '3 × 8 → 3 × 12 reps' }
  ],

  /* Face & Wellness — Simplified & Evidence-Based */
  faceHabits: [
    { id: 'fh_cleanse', label: 'Gentle face wash (AM & PM)', desc: 'Mild cleanser or lukewarm water.' },
    { id: 'fh_sunscreen', label: 'Sun protection / shade outdoors', desc: 'Protects skin tone & long-term health.' },
    { id: 'fh_posture', label: 'Head & neck posture checks', desc: 'Ears aligned over shoulders; phone raised.' },
    { id: 'fh_relax', label: 'Gentle jaw & neck relaxation', desc: 'Teeth slightly apart, shoulders dropped.' },
    { id: 'fh_eye', label: '20-20-20 eye breaks', desc: 'Every 20 min, look 20 ft away for 20s.' },
    { id: 'fh_groom', label: 'Basic grooming & clean pillowcase', desc: 'Simple zero-cost daily habit.' }
  ],

  jawlineFacts: [
    { title: 'Natural Jaw Anatomy', body: 'Jaw shape is determined primarily by genetics, underlying bone structure, and soft tissue. At age 20, natural maturation is still subtle and ongoing.' },
    { title: 'Posture & Relaxation', body: 'Upright head posture, relaxed shoulders, hydration, and good sleep help your natural features look rested and defined — without forceful jaw exercises or excessive chewing.' },
    { title: 'What Mewing Can & Cannot Do', body: 'Gentle tongue rest and calm nasal breathing are simply comfortable posture habits. There is no strong evidence that mewing grows adult facial bones or permanently changes eye anatomy.' }
  ],

  /* Affordable Pakistani Nutrition (no restrictive calorie targets) */
  foods: [
    { name: 'Eggs', role: 'Protein', desc: 'Affordable complete protein — boiled or omelet with roti.' },
    { name: 'Daal', role: 'Protein', desc: 'Budget plant protein & fiber; pair with rice or roti.' },
    { name: 'Chana', role: 'Protein', desc: 'Protein + slow carbs; easy boiled or roasted snack.' },
    { name: 'Milk', role: 'Protein', desc: 'Protein, calcium & hydration.' },
    { name: 'Yogurt (Dahi)', role: 'Recovery', desc: 'Protein, cooling hydration & gut health.' },
    { name: 'Chicken', role: 'Protein', desc: 'Lean staple for muscle repair.' },
    { name: 'Rice', role: 'Carbs', desc: 'Simple workout energy alongside daal or chicken.' },
    { name: 'Roti', role: 'Carbs', desc: 'Whole-wheat steady energy & fiber.' },
    { name: 'Fruits', role: 'Recovery', desc: 'Seasonal bananas, apples, guava, oranges.' },
    { name: 'Vegetables', role: 'Recovery', desc: 'Daily vitamins, fiber & overall wellness.' }
  ],

  routineTemplates: {
    weekday: [
      { id: 'r1', time: '07:15', title: 'Water & Morning Mobility', desc: '5 min neck, shoulder & hip mobility' },
      { id: 'r2', time: '07:45', title: 'Breakfast', desc: 'Eggs + roti + milk/fruit' },
      { id: 'r3', time: '09:00', title: 'University / Study', desc: '20-20-20 eye breaks' },
      { id: 'r4', time: '13:30', title: 'Lunch & Walk', desc: 'Daal/chicken + rice/roti + 10 min walk' },
      { id: 'r5', time: '17:30', title: 'ASCEND Workout / Run', desc: 'Today’s session (30–40 min)' },
      { id: 'r6', time: '19:30', title: 'Balanced Dinner', desc: 'Protein + carbs + sabzi' },
      { id: 'r7', time: '22:45', title: 'Wind-Down & Sleep', desc: 'Aim 7.5–9 hrs recovery' }
    ],
    weekend: [
      { id: 'w1', time: '08:30', title: 'Wake, Water & Light', desc: 'Relaxed start & face wash' },
      { id: 'w2', time: '10:30', title: 'Walk / GPS Run', desc: 'Log outdoors in Activity tab' },
      { id: 'w3', time: '13:30', title: 'Balanced Lunch', desc: 'Home-cooked meal & dahi' },
      { id: 'w4', time: '18:00', title: 'Check Progress Tab', desc: 'Review weekly strength & steps' },
      { id: 'w5', time: '23:00', title: 'Sleep Prep', desc: 'Quiet room & dark screens' }
    ]
  }
};

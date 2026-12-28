/* =========================================================
   ASCEND — Personalized Training, Wellness & Nutrition Data
   Tailored specifically for Saqib (Home · 5 kg DB · Bodyweight)
   ========================================================= */

window.ASCEND = window.ASCEND || {};

ASCEND.data = {
  profileDefaults: {
    name: 'Saqib',
    age: 20,
    birthday: 'December 3',
    height: "5'6\"",
    equipment: 'One pair of 5 kg dumbbells + bodyweight',
    location: 'Home',
    pushupEstimate: '15–20 consecutive reps',
    previousExp: 'Previously ~100 push-ups/day at ages 16–17',
    activity: 'Building consistency',
    objective: 'Strength, muscle, endurance & balanced athletic physique',
    budget: 'Zero (Home only)'
  },

  quotes: [
    'Small, controlled sessions beat heroic workouts you skip tomorrow.',
    'Strength is built in the boring reps you perform with strict form.',
    'Your past capacity proves you can build it again — earn it patiently.',
    'Consistency compounds faster than intensity. Show up and tick the box.',
    'Train the muscles you cannot see in the mirror. That builds posture.',
    'Good sleep and simple food turn effort into actual muscle.',
    'A calm 35-minute session today keeps your momentum alive.',
    'Respect recovery days — muscles grow after the work, not during it.',
    'Slow down the lowering phase. Make those 5 kg feel twice as heavy.',
    'Focus on feeling the target muscle work, not rushing through reps.',
    'You do not need a gym membership to build discipline and strength.',
    'One balanced week turns into a stronger month. Stay steady, Saqib.',
    'Posture, mobility, and sleep sharpen your presence every single day.',
    'Leave 1–2 clean reps in reserve so you recover strong for next time.'
  ],

  /* Helper: returns sets/reps/rest adjusted for difficulty */
  diffMult: {
    foundation: { label: 'Foundation', desc: 'Manageable volume to rebuild habit & crisp form.' },
    balanced: { label: 'Balanced', desc: 'Beginner-to-intermediate pace matched to 15–20 push-ups.' },
    progressive: { label: 'Progressive', desc: 'Extra volume, slower tempo & tighter rests.' }
  },

  /* ---------------------------------------------------------
     COMPLETE 7-DAY PERSONALIZED PROGRAM
     --------------------------------------------------------- */
  program: [
    {
      day: 1,
      short: 'PUSH',
      title: 'Chest, Shoulders & Triceps',
      subtitle: 'Push-up mechanics + all 3 deltoid heads + triceps',
      type: 'strength',
      duration: '40–45 min',
      muscles: ['Chest', 'Shoulders', 'Triceps'],
      focus: 'chest-shoulders-triceps',
      warmup: [
        'Arm circles forward & backward — 2 × 20s each',
        'Wall or doorway chest opener — 30s',
        'Wrist circles & gentle floor leans — 30s',
        'Scapular push-ups (arms straight, squeeze shoulder blades) — 2 × 8'
      ],
      exercises: [
        {
          id: 'd1_std_pu',
          name: 'Standard Push-Ups',
          illus: 'pushup',
          group: 'Chest',
          muscles: 'Chest (mid pecs), Front Delts, Triceps, Core',
          equipment: 'Bodyweight',
          sets: { foundation: 2, balanced: 3, progressive: 4 },
          reps: { foundation: '6–10', balanced: '10–14', progressive: '12–16 (3s lower)' },
          rest: { foundation: 90, balanced: 75, progressive: 60 },
          instructions: [
            'Place hands slightly wider than shoulder width directly under your chest line.',
            'Squeeze glutes and brace your core so body forms one straight plank.',
            'Lower smoothly until your chest nears the floor; elbows ~45° from torso.',
            'Press away firmly while keeping shoulders down away from your ears.'
          ],
          mistakes: ['Flaring elbows straight out to 90°', 'Sagging hips or arching lower back', 'Short half-reps'],
          alternative: 'Incline Push-Ups (hands on sturdy bed/table/wall)',
          safety: 'Keep wrists neutral; stop each set with 1–2 crisp reps left in reserve.'
        },
        {
          id: 'd1_inc_pu',
          name: 'Incline Push-Ups',
          illus: 'incline_pushup',
          group: 'Chest',
          muscles: 'Lower Chest, Shoulders, Triceps',
          equipment: 'Sturdy surface',
          sets: { foundation: 2, balanced: 2, progressive: 3 },
          reps: { foundation: '10–12', balanced: '12–15', progressive: '15–18 (pause bottom)' },
          rest: { foundation: 75, balanced: 60, progressive: 60 },
          instructions: [
            'Place hands firmly on a stable bed edge, sofa arm, desk, or kitchen counter.',
            'Step feet back into a straight diagonal plank.',
            'Lower chest gently to the edge with controlled 2-second tempo.',
            'Press back to full lockout without shrugging shoulders.'
          ],
          mistakes: ['Using a wobbly chair', 'Letting head jut forward ahead of chest'],
          alternative: 'Wall Push-Ups for even lighter load',
          safety: 'Always test that your household surface cannot slide before starting.'
        },
        {
          id: 'd1_knee_pu',
          name: 'Knee Push-Ups (Control Set)',
          illus: 'knee_pushup',
          group: 'Chest',
          muscles: 'Chest, Anterior Delts, Triceps',
          equipment: 'Bodyweight / Mat',
          sets: { foundation: 2, balanced: 2, progressive: 2 },
          reps: { foundation: '8–10', balanced: '10–12', progressive: '12–15 (slow 3-1-1)' },
          rest: { foundation: 60, balanced: 60, progressive: 45 },
          instructions: [
            'Start on knees with hips extended — straight line from knees to head.',
            'Place a folded towel under knees for comfort.',
            'Lower slowly for 3 seconds focusing purely on squeezing your chest.',
            'Great finisher or regression when standard push-ups fatigue.'
          ],
          mistakes: ['Pushing hips backward like a tabletop', 'Rushing fast reps'],
          alternative: 'Wall Push-Ups',
          safety: 'Use padding under knees to avoid joint irritation.'
        },
        {
          id: 'd1_wide_pu',
          name: 'Wide-Grip Push-Ups',
          illus: 'pushup',
          group: 'Chest',
          muscles: 'Outer Chest, Front Shoulders',
          equipment: 'Bodyweight',
          sets: { foundation: 2, balanced: 2, progressive: 3 },
          reps: { foundation: '6–8', balanced: '8–12', progressive: '12–15' },
          rest: { foundation: 75, balanced: 60, progressive: 60 },
          instructions: [
            'Place hands ~1.4× shoulder width apart, fingers slightly turned out.',
            'Lower smoothly keeping chest broad and shoulder blades controlled.',
            'Press up squeezing the chest inward mentally without shrugging.'
          ],
          mistakes: ['Placing hands excessively wide (strains shoulders)', 'Dropping head down'],
          alternative: 'Wide Incline Push-Ups',
          safety: 'Keep depth comfortable if you feel front-shoulder pinching.'
        },
        {
          id: 'd1_close_pu',
          name: 'Close-Grip Push-Ups',
          illus: 'diamond_pushup',
          group: 'Arms',
          muscles: 'Triceps, Inner Chest, Front Delts',
          equipment: 'Bodyweight',
          sets: { foundation: 2, balanced: 2, progressive: 3 },
          reps: { foundation: '6–8', balanced: '8–12', progressive: '10–14' },
          rest: { foundation: 75, balanced: 60, progressive: 60 },
          instructions: [
            'Place hands directly under shoulders (just inside shoulder width).',
            'Tuck elbows close to your ribs as you lower smoothly.',
            'Press up focusing on straightening the elbows cleanly.'
          ],
          mistakes: ['Flaring elbows outward', 'Arching lower back'],
          alternative: 'Close-Grip Knee Push-Ups or Incline Close-Grip',
          safety: 'Keep wrists stacked below shoulders; widen 2–3 cm if wrists ache.'
        },
        {
          id: 'd1_pike_pu',
          name: 'Pike Push-Ups',
          illus: 'pike_pushup',
          group: 'Shoulders',
          muscles: 'Front & Side Shoulders, Upper Chest, Triceps',
          equipment: 'Bodyweight',
          sets: { foundation: 2, balanced: 2, progressive: 3 },
          reps: { foundation: '5–6', balanced: '6–10', progressive: '8–12' },
          rest: { foundation: 90, balanced: 75, progressive: 75 },
          instructions: [
            'From a push-up position, hike hips high into an inverted V shape.',
            'Bend knees slightly if hamstrings feel tight.',
            'Lower the top of your head slightly forward of your hands (triangle path).',
            'Press back strongly up and backward through your shoulders.'
          ],
          mistakes: ['Lowering crown straight between hands', 'Looking backward at feet'],
          alternative: 'Incline Pike Push-Ups or Dumbbell Shoulder Press',
          safety: 'Lower slowly so your head never bumps the floor.'
        },
        {
          id: 'd1_db_press',
          name: 'Dumbbell Shoulder Press',
          illus: 'shoulder_press',
          group: 'Shoulders',
          muscles: 'Anterior & Lateral Deltoids, Triceps, Upper Traps',
          equipment: '2 × 5 kg DB',
          sets: { foundation: 2, balanced: 3, progressive: 4 },
          reps: { foundation: '10–12', balanced: '12–15', progressive: '15–20 (slow 3s lower)' },
          rest: { foundation: 60, balanced: 60, progressive: 50 },
          instructions: [
            'Stand tall or sit upright with core braced, ribs gently tucked.',
            'Start dumbbells at ear height, palms forward or slightly angled in.',
            'Press smoothly overhead until arms extend without locking ribs back.',
            'Lower slowly for 3 full seconds to maximize time under tension with 5 kg.'
          ],
          mistakes: ['Over-arching lower back', 'Bouncing out of bottom'],
          alternative: 'Seated Single-Arm Press for better focus',
          safety: 'Stop immediately if you feel sharp shoulder pinching.'
        },
        {
          id: 'd1_lat_raise',
          name: 'Dumbbell Lateral Raises',
          illus: 'lateral_raise',
          group: 'Shoulders',
          muscles: 'Lateral (Side) Deltoids — key for shoulder width',
          equipment: '2 × 5 kg DB',
          sets: { foundation: 2, balanced: 3, progressive: 4 },
          reps: { foundation: '8–10', balanced: '10–14', progressive: '12–16 (1s pause top)' },
          rest: { foundation: 60, balanced: 50, progressive: 45 },
          instructions: [
            'Hold dumbbells at sides with a slight bend in elbows and subtle torso lean.',
            'Raise arms out slightly in front of your body plane to shoulder height.',
            'Pause for 1 second at the top, then lower slowly for 3 seconds.',
            'Control matters far more than swinging the 5 kg weights.'
          ],
          mistakes: ['Shrugging traps upward', 'Swinging hips for momentum'],
          alternative: 'Bent-arm lateral raises (shorter lever feels lighter)',
          safety: 'Do not raise above shoulder height if it pinches.'
        },
        {
          id: 'd1_tri_ext',
          name: 'Overhead Dumbbell Triceps Extension',
          illus: 'tricep_ext',
          group: 'Arms',
          muscles: 'Triceps (long head & overall arm size)',
          equipment: '1 × 5 kg DB (or both held together)',
          sets: { foundation: 2, balanced: 3, progressive: 3 },
          reps: { foundation: '10–12', balanced: '12–15', progressive: '14–18 (2s stretch)' },
          rest: { foundation: 60, balanced: 60, progressive: 45 },
          instructions: [
            'Hold one 5 kg dumbbell with both hands (or both together when stronger).',
            'Extend overhead with upper arms tucked near your ears.',
            'Bend elbows slowly behind your head for a smooth triceps stretch.',
            'Extend forearms back up keeping upper arms steady.'
          ],
          mistakes: ['Flaring elbows wide', 'Arching lower back'],
          alternative: 'Floor lying single-arm triceps extension',
          safety: 'Start with a single 5 kg dumbbell until elbows feel fully comfortable.'
        }
      ],
      cooldown: [
        'Doorway chest stretch — 30s each side',
        'Cross-body shoulder stretch — 30s each arm',
        'Overhead triceps stretch — 25s each arm',
        'Slow nasal breathing (4s inhale, 6s exhale) — 1 min'
      ]
    },
    {
      day: 2,
      short: 'PULL',
      title: 'Back & Biceps',
      subtitle: 'Upper-back width, thickness, posture & arms',
      type: 'strength',
      duration: '35–42 min',
      muscles: ['Back', 'Arms', 'Shoulders'],
      focus: 'back-biceps',
      warmup: [
        'Cat-cow spinal waves — 8 slow cycles',
        'Shoulder blade squeezes (arms wide) — 2 × 12',
        'Gentle torso rotations — 30s',
        'Light hinge warm-up (hands on hips) — 10 reps'
      ],
      exercises: [
        {
          id: 'd2_bent_row',
          name: 'Dumbbell Bent-Over Rows',
          illus: 'bent_row',
          group: 'Back',
          muscles: 'Lats, Mid-Back (Rhomboids/Traps), Rear Delts, Biceps',
          equipment: '2 × 5 kg DB',
          sets: { foundation: 3, balanced: 3, progressive: 4 },
          reps: { foundation: '12–15', balanced: '15–20 (2s squeeze)', progressive: '18–25 (3s lower)' },
          rest: { foundation: 60, balanced: 60, progressive: 50 },
          instructions: [
            'Hinge forward at the hips ~45° with soft knees and flat neutral spine.',
            'Let dumbbells hang below shoulders, neck relaxed.',
            'Drive elbows back toward your hips and squeeze shoulder blades together.',
            'Hold the squeeze for 1–2 full seconds before lowering slowly.'
          ],
          mistakes: ['Rounding lower back', 'Pulling straight up with shrugging traps'],
          alternative: 'Chest-supported row leaning slightly against high sofa back',
          safety: 'Keep core braced to protect your lower back.'
        },
        {
          id: 'd2_single_row',
          name: 'Single-Arm Dumbbell Rows',
          illus: 'single_row',
          group: 'Back',
          muscles: 'Lats (width), Mid-Back, Core anti-rotation',
          equipment: '1 × 5 kg DB + sturdy support',
          sets: { foundation: 2, balanced: 3, progressive: 4 },
          reps: { foundation: '10–12 / side', balanced: '14–18 / side', progressive: '18–22 / side (pause)' },
          rest: { foundation: 60, balanced: 50, progressive: 45 },
          instructions: [
            'Rest one hand on a sturdy bed edge, chair, or wall for balance.',
            'Keep back flat and pull the opposite dumbbell smoothly toward your hip.',
            'Let the shoulder blade gently stretch forward at the bottom.',
            'Pause at the top for 1–2 seconds for strong mind-muscle connection.'
          ],
          mistakes: ['Twisting your torso to heave the weight', 'Pulling to chest instead of hip'],
          alternative: 'Split-stance hand-on-knee row',
          safety: 'Use both hands cleanly without jerking.'
        },
        {
          id: 'd2_rev_fly',
          name: 'Dumbbell Reverse Flyes',
          illus: 'reverse_fly',
          group: 'Shoulders',
          muscles: 'Rear Deltoids, Upper Back (posture & balanced shoulders)',
          equipment: '2 × 5 kg DB',
          sets: { foundation: 2, balanced: 3, progressive: 3 },
          reps: { foundation: '8–10', balanced: '10–14', progressive: '12–16 (slow)' },
          rest: { foundation: 60, balanced: 50, progressive: 45 },
          instructions: [
            'Hinge forward ~45–60° with chest proud and elbows slightly bent.',
            'Sweep dumbbells wide to the sides, leading with the backs of your hands.',
            'Squeeze shoulder blades gently at the top, lower slowly over 3 seconds.'
          ],
          mistakes: ['Standing upright while swinging', 'Using too much momentum'],
          alternative: 'Bent-elbow reverse fly or prone floor Y-T raises (bodyweight)',
          safety: 'If 5 kg feels too heavy for clean form, try bodyweight prone T-raises.'
        },
        {
          id: 'd2_curl',
          name: 'Dumbbell Bicep Curls',
          illus: 'bicep_curl',
          group: 'Arms',
          muscles: 'Biceps Brachii (front upper arm)',
          equipment: '2 × 5 kg DB',
          sets: { foundation: 2, balanced: 3, progressive: 4 },
          reps: { foundation: '10–12', balanced: '12–15', progressive: '14–18 (3s lower)' },
          rest: { foundation: 60, balanced: 50, progressive: 45 },
          instructions: [
            'Stand tall with elbows pinned lightly to your sides, palms forward.',
            'Curl both dumbbells smoothly without letting elbows swing forward.',
            'Squeeze hard at the top, then lower slowly for 3 full seconds.'
          ],
          mistakes: ['Rocking torso backward', 'Dropping arms fast'],
          alternative: 'Alternating single-arm curls',
          safety: 'Avoid locking knees or leaning back.'
        },
        {
          id: 'd2_hammer',
          name: 'Hammer Curls',
          illus: 'bicep_curl',
          group: 'Arms',
          muscles: 'Brachialis, Biceps, Forearms',
          equipment: '2 × 5 kg DB',
          sets: { foundation: 2, balanced: 3, progressive: 3 },
          reps: { foundation: '10–12', balanced: '12–15', progressive: '15–18 (controlled)' },
          rest: { foundation: 60, balanced: 50, progressive: 45 },
          instructions: [
            'Hold dumbbells with neutral grip (thumbs pointing forward/up).',
            'Curl smoothly keeping elbows steady at your ribs.',
            'Builds arm thickness and forearm strength with zero wrist strain.'
          ],
          mistakes: ['Swinging shoulders', 'Turning wrists halfway'],
          alternative: 'Alternating hammer curls',
          safety: 'Great elbow-friendly curl variation.'
        },
        {
          id: 'd2_rev_curl',
          name: 'Reverse Curls',
          illus: 'bicep_curl',
          group: 'Arms',
          muscles: 'Forearm Extensors, Brachioradialis, Grip',
          equipment: '2 × 5 kg DB (or 1 DB alternating)',
          sets: { foundation: 2, balanced: 2, progressive: 3 },
          reps: { foundation: '8–10', balanced: '10–12', progressive: '12–15' },
          rest: { foundation: 60, balanced: 50, progressive: 45 },
          instructions: [
            'Hold dumbbells with palms facing DOWN (overhand grip).',
            'Keep wrists straight — do not let hands droop.',
            'Curl smoothly to chest height and lower for 3 full seconds.'
          ],
          mistakes: ['Bending wrists sharply', 'Rushing fast reps'],
          alternative: 'Single-arm reverse curl or towel grip hold',
          safety: 'Keep wrists neutral; drop reps if forearms burn hard early.'
        },
        {
          id: 'd2_superman',
          name: 'Superman Holds',
          illus: 'superman',
          group: 'Back',
          muscles: 'Lower Back (Erectors), Glutes, Upper Back Posture',
          equipment: 'Bodyweight / Mat',
          sets: { foundation: 2, balanced: 3, progressive: 3 },
          reps: { foundation: '20s hold', balanced: '25–30s hold', progressive: '35–40s hold' },
          rest: { foundation: 45, balanced: 45, progressive: 40 },
          instructions: [
            'Lie face down with arms extended overhead or bent in a W shape.',
            'Gently lift chest, arms, and thighs a few inches off the floor.',
            'Look down at the floor to keep your neck neutral — breathe steadily.'
          ],
          mistakes: ['Hyperextending neck to stare forward', 'Holding breath'],
          alternative: 'Alternating bird-dog holds on hands & knees',
          safety: 'Aim for gentle length and squeeze, never sharp lower-back pinching.'
        }
      ],
      cooldown: [
        'Child’s pose with arms walked forward — 45s',
        'Seated gentle spinal twist — 30s each side',
        'Wall forearm & bicep stretch — 25s each arm',
        'Deep belly breathing — 1 min'
      ]
    },
    {
      day: 3,
      short: 'MOBILITY',
      title: 'Recovery & Mobility',
      subtitle: 'Restore joints, improve posture, stay lightly active',
      type: 'recovery',
      duration: '20–30 min',
      muscles: ['Posture', 'Mobility'],
      focus: 'recovery',
      warmup: ['2 min easy marching in place or slow room walk', '3 slow shoulder rolls each direction'],
      exercises: [
        {
          id: 'd3_stretch',
          name: 'Gentle Full-Body Stretching',
          illus: 'mobility',
          group: 'Mobility',
          muscles: 'Chest, Hamstrings, Lower Back, Calves',
          equipment: 'Floor space',
          sets: { foundation: 1, balanced: 2, progressive: 2 },
          reps: { foundation: '30s / stretch', balanced: '40s / stretch', progressive: '45s / stretch' },
          rest: { foundation: 20, balanced: 20, progressive: 15 },
          instructions: [
            'Move gently into each stretch until mild tension (never pain).',
            'Breathe slowly through your nose; exhale to soften tight areas.',
            'Include hamstring fold, doorway chest opener, and calf wall stretch.'
          ],
          mistakes: ['Bouncing inside a stretch', 'Forcing range while cold'],
          alternative: 'Seated versions on a chair or bed edge',
          safety: 'Stretch intensity should feel like 5 out of 10.'
        },
        {
          id: 'd3_shoulder',
          name: 'Shoulder Mobility Flow',
          illus: 'mobility',
          group: 'Mobility',
          muscles: 'Rotator Cuff, Upper Back, Shoulder Capsule',
          equipment: 'Wall / Floor',
          sets: { foundation: 2, balanced: 2, progressive: 3 },
          reps: { foundation: '8 slow reps', balanced: '10 slow reps', progressive: '12 slow reps' },
          rest: { foundation: 30, balanced: 30, progressive: 25 },
          instructions: [
            'Perform slow wall slides: back against wall, glide arms up into a Y.',
            'Add controlled arm circles forward and backward keeping ribs down.',
            'Helps counteract desk/phone posture from university study.'
          ],
          mistakes: ['Arching lower back off the wall', 'Rushing through tight spots'],
          alternative: 'Standing floor angel sweeps',
          safety: 'Keep range smooth and pain-free.'
        },
        {
          id: 'd3_hip',
          name: 'Hip Mobility (90/90 & Kneeling Flexor)',
          illus: 'lunge',
          group: 'Mobility',
          muscles: 'Hip Flexors, Glutes, Deep Hip Rotators',
          equipment: 'Towel / Mat',
          sets: { foundation: 2, balanced: 2, progressive: 2 },
          reps: { foundation: '30s / side', balanced: '45s / side', progressive: '60s / side' },
          rest: { foundation: 20, balanced: 20, progressive: 20 },
          instructions: [
            'Kneeling hip flexor stretch: tuck tailbone slightly and gently shift forward.',
            'Seated 90/90 switches: drop both knees smoothly side-to-side.',
            'Relieves stiffness from long sitting hours in lectures.'
          ],
          mistakes: ['Arching lower back instead of tucking pelvis'],
          alternative: 'Standing staggered hip flexor stretch',
          safety: 'Pad the back knee with a folded towel.'
        },
        {
          id: 'd3_thoracic',
          name: 'Thoracic Mobility (Open Books + Cat-Cow)',
          illus: 'mobility',
          group: 'Mobility',
          muscles: 'Mid-Spine (Thoracic), Chest, Rib Cage',
          equipment: 'Floor space',
          sets: { foundation: 2, balanced: 2, progressive: 3 },
          reps: { foundation: '6 / side', balanced: '8 / side', progressive: '10 / side' },
          rest: { foundation: 25, balanced: 25, progressive: 20 },
          instructions: [
            'Lie on side with knees bent together; open top arm across like turning a book page.',
            'Follow your hand with your eyes while breathing out.',
            'Pair with 8 slow cat-cow spinal waves.'
          ],
          mistakes: ['Letting top knee lift off bottom knee'],
          alternative: 'Seated chair rotations',
          safety: 'Stop before discomfort in shoulders or lower back.'
        },
        {
          id: 'd3_walk',
          name: 'Light Outdoor or Indoor Walk',
          illus: 'walk',
          group: 'Recovery',
          muscles: 'Heart, Blood Flow, Recovery, Clear Mind',
          equipment: 'Comfortable shoes',
          sets: { foundation: 1, balanced: 1, progressive: 1 },
          reps: { foundation: '15–20 min', balanced: '20–30 min', progressive: '30–40 min' },
          rest: { foundation: 0, balanced: 0, progressive: 0 },
          instructions: [
            'Keep an easy conversational pace — great on campus or after dinner.',
            'Improves blood flow to sore muscles and clears study fatigue.',
            'Walk upright with relaxed shoulders and gentle arm swing.'
          ],
          mistakes: ['Turning recovery day into an exhausting run'],
          alternative: 'Gentle indoor pacing between study blocks',
          safety: 'Hydrate with water before and after.'
        }
      ],
      cooldown: [
        'Recovery note: Today supports tomorrow’s strength. Prioritize 7.5–9 hrs sleep.',
        '2 minutes of calm nasal breathing before bed.'
      ]
    },
    {
      day: 4,
      short: 'LEGS',
      title: 'Legs & Core',
      subtitle: 'Strong proportionate lower body + core stability',
      type: 'strength',
      duration: '40–45 min',
      muscles: ['Legs', 'Core'],
      focus: 'legs-core',
      warmup: [
        'Bodyweight good mornings (gentle hip hinge) — 10 reps',
        'Leg swings front-to-back holding wall — 10 each side',
        'Slow bodyweight half-squats — 10 reps',
        'Glute bridge warm-up — 8 slow reps'
      ],
      exercises: [
        {
          id: 'd4_bw_squat',
          name: 'Bodyweight Squats',
          illus: 'squat',
          group: 'Legs',
          muscles: 'Quads, Glutes, Adductors',
          equipment: 'Bodyweight',
          sets: { foundation: 2, balanced: 2, progressive: 3 },
          reps: { foundation: '12–15', balanced: '15–20', progressive: '20–25 (3s lower)' },
          rest: { foundation: 60, balanced: 60, progressive: 50 },
          instructions: [
            'Feet roughly shoulder-width apart, toes turned out slightly.',
            'Sit hips back and down keeping chest proud and heels planted.',
            'Track knees gently in line with your toes; rise smoothly.'
          ],
          mistakes: ['Heels lifting off floor', 'Knees caving inward'],
          alternative: 'Box/bed-edge squats to build confidence & depth',
          safety: 'Use a depth that keeps your spine neutral and knees comfortable.'
        },
        {
          id: 'd4_rev_lunge',
          name: 'Reverse Lunges',
          illus: 'lunge',
          group: 'Legs',
          muscles: 'Quads, Glutes, Hamstrings, Balance',
          equipment: 'Bodyweight (or 5 kg DBs later)',
          sets: { foundation: 2, balanced: 3, progressive: 3 },
          reps: { foundation: '8 / leg', balanced: '10–12 / leg', progressive: '12–15 / leg (DB optional)' },
          rest: { foundation: 75, balanced: 60, progressive: 60 },
          instructions: [
            'Step one foot softly backward into a controlled lunge.',
            'Lower until both knees bend comfortably (~90°).',
            'Drive through the front heel/midfoot to return to standing.'
          ],
          mistakes: ['Pushing off heavily with the back leg', 'Front heel lifting'],
          alternative: 'Lightly hold wall/table edge for balance',
          safety: 'Reverse lunges are much kinder on knees than forward lunges.'
        },
        {
          id: 'd4_db_squat',
          name: 'Dumbbell Squats (Goblet / Dual)',
          illus: 'db_squat',
          group: 'Legs',
          muscles: 'Quads, Glutes, Core Brace',
          equipment: '2 × 5 kg DB',
          sets: { foundation: 2, balanced: 3, progressive: 4 },
          reps: { foundation: '10–12', balanced: '12–16 (pause)', progressive: '16–20 (3-1-1 tempo)' },
          rest: { foundation: 75, balanced: 75, progressive: 60 },
          instructions: [
            'Hold dumbbells either at your sides or one/both snug at chest height.',
            'Lower over 3 full seconds, pause 1 second at the bottom.',
            'Drive upward smoothly without locking knees harshly.'
          ],
          mistakes: ['Collapsing chest forward', 'Bouncing out of bottom'],
          alternative: 'Single 5 kg goblet squat',
          safety: 'Tempo makes 10 kg total feel remarkably challenging and safe.'
        },
        {
          id: 'd4_rdl',
          name: 'Dumbbell Romanian Deadlifts (RDLs)',
          illus: 'rdl',
          group: 'Legs',
          muscles: 'Hamstrings, Glutes, Lower-Back Stability',
          equipment: '2 × 5 kg DB',
          sets: { foundation: 2, balanced: 3, progressive: 4 },
          reps: { foundation: '10–12', balanced: '12–16', progressive: '15–20 (2s stretch)' },
          rest: { foundation: 75, balanced: 60, progressive: 60 },
          instructions: [
            'Stand tall holding dumbbells in front of thighs, knees softly bent.',
            'Push hips STRAIGHT backward while sliding dumbbells close down your legs.',
            'Stop when you feel a crisp hamstring stretch (around mid-shin) with flat back.',
            'Squeeze glutes to drive hips back forward smoothly.'
          ],
          mistakes: ['Squatting straight down instead of hinging', 'Rounding spine'],
          alternative: 'Single-leg kickstand RDL (huge stimulus with 5 kg!)',
          safety: 'Keep dumbbells brushing close to your thighs/shins.'
        },
        {
          id: 'd4_calf',
          name: 'Standing Calf Raises',
          illus: 'calf_raise',
          group: 'Legs',
          muscles: 'Calves (Gastrocnemius & Soleus)',
          equipment: 'Bodyweight or 2 × 5 kg DB',
          sets: { foundation: 2, balanced: 3, progressive: 4 },
          reps: { foundation: '15–20', balanced: '18–25', progressive: '15–20 single-leg' },
          rest: { foundation: 45, balanced: 45, progressive: 40 },
          instructions: [
            'Stand tall holding wall lightly for balance if needed.',
            'Rise high onto the balls of your feet, pause 2 full seconds at the top.',
            'Lower smoothly over 3 seconds to feel a gentle stretch.'
          ],
          mistakes: ['Bouncing rapidly up and down'],
          alternative: 'Both legs flat on floor',
          safety: 'Use smooth pauses for much better calf growth.'
        },
        {
          id: 'd4_bridge',
          name: 'Glute Bridges',
          illus: 'glute_bridge',
          group: 'Legs',
          muscles: 'Glutes, Hamstrings, Posterior Core',
          equipment: 'Bodyweight (+ optional 5 kg DB on hips)',
          sets: { foundation: 2, balanced: 3, progressive: 3 },
          reps: { foundation: '12–15', balanced: '15–20 (2s hold)', progressive: '12–15 single-leg' },
          rest: { foundation: 60, balanced: 50, progressive: 45 },
          instructions: [
            'Lie on back, knees bent, feet flat near hips.',
            'Drive through heels to lift hips until shoulders, hips & knees align.',
            'Squeeze glutes hard for 2 seconds at the top; avoid arching lower back.'
          ],
          mistakes: ['Over-arching lower back at top', 'Pushing through toes'],
          alternative: 'Standard two-leg bridge without dumbbell',
          safety: 'Exhale as you lift hips.'
        },
        {
          id: 'd4_plank',
          name: 'Forearm Plank',
          illus: 'plank',
          group: 'Core',
          muscles: 'Deep Abs, Obliques, Shoulders, Glutes',
          equipment: 'Floor / Mat',
          sets: { foundation: 2, balanced: 3, progressive: 3 },
          reps: { foundation: '25–30s', balanced: '35–45s', progressive: '50–60s' },
          rest: { foundation: 60, balanced: 50, progressive: 45 },
          instructions: [
            'Elbows directly under shoulders, body in one rigid line.',
            'Lightly tuck tailbone, squeeze glutes and quads.',
            'Breathe calmly — tension comes from pulling elbows mentally toward toes.'
          ],
          mistakes: ['Hips sagging', 'Piking butt too high', 'Holding breath'],
          alternative: 'Knee forearm plank',
          safety: 'Stop the hold as soon as your lower back begins to sag.'
        },
        {
          id: 'd4_deadbug',
          name: 'Dead Bugs',
          illus: 'dead_bug',
          group: 'Core',
          muscles: 'Anterior Core Stability, Deep Abs',
          equipment: 'Floor / Mat',
          sets: { foundation: 2, balanced: 3, progressive: 3 },
          reps: { foundation: '6 / side', balanced: '8–10 / side', progressive: '12 / side (slow)' },
          rest: { foundation: 45, balanced: 45, progressive: 40 },
          instructions: [
            'Lie on back, arms straight up, knees bent at 90° above hips.',
            'Press lower back gently flat against the floor.',
            'Slowly extend opposite arm and leg away while keeping back flat.',
            'Return smoothly and switch sides.'
          ],
          mistakes: ['Letting lower back arch off floor', 'Rushing limbs'],
          alternative: 'Heel taps only (keep arms steady)',
          safety: 'One of the safest core exercises for spinal health.'
        },
        {
          id: 'd4_revcrunch',
          name: 'Reverse Crunches',
          illus: 'reverse_crunch',
          group: 'Core',
          muscles: 'Lower Abs & Hip Control',
          equipment: 'Floor / Mat',
          sets: { foundation: 2, balanced: 2, progressive: 3 },
          reps: { foundation: '8–10', balanced: '10–14', progressive: '14–18 (slow lower)' },
          rest: { foundation: 50, balanced: 45, progressive: 45 },
          instructions: [
            'Lie on back with knees bent, hands relaxed by sides.',
            'Curl pelvis softly toward ribcage lifting hips 1–2 inches off the floor.',
            'Lower slowly under control — avoid swinging legs.'
          ],
          mistakes: ['Using leg momentum to kick up', 'Dropping hips down hard'],
          alternative: 'Bent-knee pelvic tilts',
          safety: 'Focus on small, controlled pelvic curls rather than giant swings.'
        }
      ],
      cooldown: [
        'Standing quad stretch — 30s each leg',
        'Seated hamstring fold — 35s',
        'Figure-4 glute stretch — 30s each side',
        'Child’s pose & deep breathing — 1 min'
      ]
    },
    {
      day: 5,
      short: 'FULL',
      title: 'Full-Body Athletic',
      subtitle: 'Balanced compound session tying the whole week together',
      type: 'strength',
      duration: '38–42 min',
      muscles: ['Chest', 'Back', 'Shoulders', 'Legs', 'Core', 'Arms'],
      focus: 'full-body',
      warmup: [
        'Jumping jacks or brisk marching — 60s',
        'Arm circles + hip circles — 30s each',
        'World’s greatest stretch — 4 / side',
        'Slow bodyweight squats — 8 reps'
      ],
      exercises: [
        {
          id: 'd5_pu',
          name: 'Slow-Tempo Push-Ups',
          illus: 'pushup',
          group: 'Chest',
          muscles: 'Chest, Front Delts, Triceps, Core',
          equipment: 'Bodyweight',
          sets: { foundation: 2, balanced: 3, progressive: 4 },
          reps: { foundation: '6–8', balanced: '8–12 (3-1-1)', progressive: '10–14 (3-1-1)' },
          rest: { foundation: 75, balanced: 60, progressive: 60 },
          instructions: ['3 seconds lowering, 1 second pause near floor, 1 second crisp press up.', 'Full body rigid like a plank throughout.'],
          mistakes: ['Rushing the descent', 'Sagging hips'],
          alternative: 'Incline slow-tempo push-ups',
          safety: 'Keep 1–2 reps in reserve.'
        },
        {
          id: 'd5_row',
          name: 'Single-Arm Dumbbell Rows',
          illus: 'single_row',
          group: 'Back',
          muscles: 'Lats, Mid-Back, Rear Delts',
          equipment: '1 × 5 kg DB',
          sets: { foundation: 2, balanced: 3, progressive: 3 },
          reps: { foundation: '12 / side', balanced: '15–18 / side', progressive: '18–22 / side' },
          rest: { foundation: 60, balanced: 50, progressive: 45 },
          instructions: ['Brace one hand on sturdy surface, pull elbow toward hip with 1s squeeze.', 'Smooth stretch at the bottom.'],
          mistakes: ['Twisting torso'],
          alternative: 'Bent-over dual rows',
          safety: 'Neutral spine at all times.'
        },
        {
          id: 'd5_squat',
          name: 'Dumbbell Goblet Squats',
          illus: 'db_squat',
          group: 'Legs',
          muscles: 'Quads, Glutes, Core',
          equipment: '1 or 2 × 5 kg DB',
          sets: { foundation: 2, balanced: 3, progressive: 4 },
          reps: { foundation: '12', balanced: '14–16', progressive: '18–20' },
          rest: { foundation: 75, balanced: 60, progressive: 60 },
          instructions: ['Sit tall between hips, heels flat, smooth pause at bottom.'],
          mistakes: ['Knees caving inward'],
          alternative: 'Bodyweight squats',
          safety: 'Move within comfortable knee range.'
        },
        {
          id: 'd5_press',
          name: 'Dumbbell Shoulder Press',
          illus: 'shoulder_press',
          group: 'Shoulders',
          muscles: 'Front & Side Delts, Triceps',
          equipment: '2 × 5 kg DB',
          sets: { foundation: 2, balanced: 3, progressive: 3 },
          reps: { foundation: '10', balanced: '12–15', progressive: '15–18' },
          rest: { foundation: 60, balanced: 60, progressive: 45 },
          instructions: ['Brace core, press smoothly overhead, control the 3-second descent.'],
          mistakes: ['Arching lower back'],
          alternative: 'Single-arm press',
          safety: 'Keep ribs stacked over pelvis.'
        },
        {
          id: 'd5_rdl',
          name: 'Dumbbell RDLs',
          illus: 'rdl',
          group: 'Legs',
          muscles: 'Hamstrings, Glutes, Back',
          equipment: '2 × 5 kg DB',
          sets: { foundation: 2, balanced: 3, progressive: 3 },
          reps: { foundation: '12', balanced: '14–16', progressive: '16–20' },
          rest: { foundation: 60, balanced: 60, progressive: 50 },
          instructions: ['Hinge hips straight back, keep weights close, feel hamstring stretch.'],
          mistakes: ['Rounding lower back'],
          alternative: 'Glute bridges',
          safety: 'Never force range past flat back.'
        },
        {
          id: 'd5_arms_sup',
          name: 'Hammer Curl → Overhead Extension',
          illus: 'bicep_curl',
          group: 'Arms',
          muscles: 'Biceps, Forearms, Triceps',
          equipment: '2 × 5 kg DB',
          sets: { foundation: 2, balanced: 2, progressive: 3 },
          reps: { foundation: '10 + 10', balanced: '12 + 12', progressive: '15 + 15' },
          rest: { foundation: 60, balanced: 50, progressive: 45 },
          instructions: ['Perform controlled hammer curls, rest 10s, then overhead triceps extensions.'],
          mistakes: ['Swinging elbows'],
          alternative: 'Standard single-arm curl',
          safety: 'Keep elbows comfortable.'
        },
        {
          id: 'd5_plank',
          name: 'Forearm Plank + Dead Bug Finisher',
          illus: 'dead_bug',
          group: 'Core',
          muscles: 'Full Core Stability',
          equipment: 'Floor / Mat',
          sets: { foundation: 2, balanced: 2, progressive: 3 },
          reps: { foundation: '25s + 6/side', balanced: '35s + 8/side', progressive: '45s + 10/side' },
          rest: { foundation: 60, balanced: 45, progressive: 45 },
          instructions: ['Hold crisp plank, then flip onto back for slow lower-back-flat dead bugs.'],
          mistakes: ['Sagging lower back'],
          alternative: 'Knee plank',
          safety: 'Steady breathing throughout.'
        }
      ],
      cooldown: [
        'Doorway chest stretch — 30s',
        'Hamstring & hip flexor stretch — 30s each',
        'Child’s pose breathing — 60s'
      ]
    },
    {
      day: 6,
      short: 'ACTIVE',
      title: 'Walk & Posture Mobility',
      subtitle: 'Optional light activity + upper-back reset',
      type: 'recovery',
      duration: '25–35 min',
      muscles: ['Mobility', 'Posture'],
      focus: 'recovery',
      warmup: ['Gentle neck turns & shoulder rolls — 60s'],
      exercises: [
        {
          id: 'd6_walk',
          name: 'Easy Brisk Walk',
          illus: 'walk',
          group: 'Recovery',
          muscles: 'Cardiovascular Health, Active Recovery',
          equipment: 'Comfortable shoes',
          sets: { foundation: 1, balanced: 1, progressive: 1 },
          reps: { foundation: '20 min', balanced: '25–35 min', progressive: '35–45 min' },
          rest: { foundation: 0, balanced: 0, progressive: 0 },
          instructions: ['Relaxed shoulders, tall posture, comfortable breathing pace.'],
          mistakes: ['Checking phone looking straight down the whole walk'],
          alternative: 'Two 12-minute indoor/campus walks',
          safety: 'Hydrate well.'
        },
        {
          id: 'd6_posture',
          name: 'Wall Angels & Chin Tucks',
          illus: 'mobility',
          group: 'Mobility',
          muscles: 'Lower Traps, Deep Neck Flexors, Posture',
          equipment: 'Wall',
          sets: { foundation: 2, balanced: 2, progressive: 3 },
          reps: { foundation: '8 + 8', balanced: '10 + 10', progressive: '12 + 12' },
          rest: { foundation: 30, balanced: 30, progressive: 30 },
          instructions: ['Stand with head, upper back & glutes gently against a wall.', 'Slide elbows up and down smoothly; perform gentle chin tucks (double chin, no strain).'],
          mistakes: ['Forcing neck hard'],
          alternative: 'Seated doorway chest opener',
          safety: 'Subtle movements only.'
        }
      ],
      cooldown: ['Enjoy free time & keep hydration steady.']
    },
    {
      day: 7,
      short: 'REST',
      title: 'Full Rest & Weekly Reset',
      subtitle: 'Let muscles rebuild & review your consistency',
      type: 'rest',
      duration: '10–15 min optional',
      muscles: ['Recovery'],
      focus: 'recovery',
      warmup: ['No formal training today — you earned full recovery.'],
      exercises: [
        {
          id: 'd7_breath',
          name: 'Evening Decompression & Breathing',
          illus: 'breathing',
          group: 'Recovery',
          muscles: 'Nervous System & Sleep Quality',
          equipment: 'Quiet room',
          sets: { foundation: 1, balanced: 1, progressive: 1 },
          reps: { foundation: '5 min', balanced: '5–8 min', progressive: '10 min' },
          rest: { foundation: 0, balanced: 0, progressive: 0 },
          instructions: ['Inhale softly through nose for 4s, exhale slowly for 6s.', 'Review your Progress tab and set a realistic target for Monday.'],
          mistakes: ['Testing max push-ups on a rest day'],
          alternative: 'Light evening stroll',
          safety: 'Sleep 7.5–9 hours to consolidate strength gains.'
        }
      ],
      cooldown: ['Prep clothes & space for Day 1 tomorrow.']
    }
  ],

  /* ---------------------------------------------------------
     PUSH-UP PROGRESSION LAB (8 Variations)
     --------------------------------------------------------- */
  pushupLab: [
    {
      id: 'pu_incline',
      name: 'Incline Push-Ups',
      level: 1,
      levelLabel: 'Foundation',
      illus: 'incline_pushup',
      muscles: 'Lower Chest, Front Delts, Triceps',
      technique: ['Hands on sturdy bed edge, table, or counter.', 'Straight body line from head to heels.', 'Lower chest to edge smoothly, press out cleanly.'],
      mistakes: ['Using unstable furniture', 'Sagging hips', 'Partial depth'],
      setsReps: '3 × 12–18 · Rest 60s',
      progression: 'Lower the hand surface height every 2–3 weeks until confident on the floor.',
      alternative: 'Wall Push-Ups'
    },
    {
      id: 'pu_standard',
      name: 'Standard Push-Ups',
      level: 2,
      levelLabel: 'Core Baseline',
      illus: 'pushup',
      muscles: 'Mid Chest, Anterior Delts, Triceps, Core',
      technique: ['Hands slightly outside shoulder width.', 'Elbows travel ~45° from torso.', 'Chest descends close to floor; lock out cleanly at top.'],
      mistakes: ['Flaring elbows to 90°', 'Dropping hips', 'Rushing bounce reps'],
      setsReps: '3–4 × 10–15 · Rest 75s',
      progression: 'Once you hit 3 × 16 crisp reps, add slow 3-1-1 tempo or advance to Decline/Diamond.',
      alternative: 'Incline or Knee Push-Ups'
    },
    {
      id: 'pu_wide',
      name: 'Wide Push-Ups',
      level: 2,
      levelLabel: 'Chest Emphasis',
      illus: 'pushup',
      muscles: 'Outer Chest, Front Shoulders',
      technique: ['Hands ~1.4× shoulder width, fingers angled slightly outward.', 'Keep shoulder blades controlled down away from ears.', 'Smooth depth without over-stretching the front of shoulders.'],
      mistakes: ['Placing hands excessively wide', 'Head poking forward'],
      setsReps: '2–3 × 8–14 · Rest 60–75s',
      progression: 'Add a 1-second pause at the bottom for greater chest stimulus.',
      alternative: 'Wide Incline Push-Ups'
    },
    {
      id: 'pu_close',
      name: 'Close-Grip Push-Ups',
      level: 3,
      levelLabel: 'Triceps Builder',
      illus: 'diamond_pushup',
      muscles: 'Triceps, Inner Chest, Front Delts',
      technique: ['Hands stacked directly under shoulders.', 'Keep elbows brushing close beside your ribcage.', 'Press smoothly extending triceps at top.'],
      mistakes: ['Letting elbows flare wide', 'Bending at hips'],
      setsReps: '3 × 8–12 · Rest 60–75s',
      progression: 'Gradually bring hands closer until ready for Diamond Push-Ups.',
      alternative: 'Close-Grip Knee Push-Ups'
    },
    {
      id: 'pu_slow',
      name: 'Slow-Tempo Push-Ups (3-1-1)',
      level: 3,
      levelLabel: 'Hypertrophy Driver',
      illus: 'pushup',
      muscles: 'Full Chest, Delts, Triceps, Deep Core',
      technique: ['Lower for a true 3-second count.', 'Pause motionless 1 inch off floor for 1 full second.', 'Press up smoothly in 1 second keeping tension constant.'],
      mistakes: ['Counting too fast', 'Resting chest flat on the floor during pause'],
      setsReps: '3 × 8–12 · Rest 75s',
      progression: 'Work up to 4-2-1 tempo — massive strength & muscle stimulus with zero equipment.',
      alternative: 'Slow-Tempo Incline Push-Ups'
    },
    {
      id: 'pu_decline',
      name: 'Decline Push-Ups',
      level: 4,
      levelLabel: 'Upper Chest',
      illus: 'decline_pushup',
      muscles: 'Upper Chest (Clavicular Pec), Front Delts, Triceps',
      technique: ['Elevate feet on a low sturdy step or sturdy bed edge.', 'Brace abs hard so lower back never sags.', 'Lower chest cleanly toward floor and press back.'],
      mistakes: ['Over-arching lower back', 'Starting with feet way too high'],
      setsReps: '3 × 8–12 · Rest 75–90s',
      progression: 'Start with a low step (15–20 cm) before moving to bed height.',
      alternative: 'Standard Push-Ups with 2s bottom pause'
    },
    {
      id: 'pu_diamond',
      name: 'Diamond Push-Ups',
      level: 4,
      levelLabel: 'Strength & Arms',
      illus: 'diamond_pushup',
      muscles: 'Triceps, Inner Chest, Anterior Delts',
      technique: ['Thumbs and index fingers lightly form a diamond shape under sternum.', 'Keep elbows close to body and torso straight.', 'Stop just short of discomfort in wrists/elbows.'],
      mistakes: ['Placing hands too high near face', 'Hips sagging'],
      setsReps: '2–3 × 6–10 · Rest 90s',
      progression: 'Once 3 × 12 feels clean, try a 2s lowering phase.',
      alternative: 'Close-Grip Push-Ups or Knee Diamond Push-Ups'
    },
    {
      id: 'pu_pike',
      name: 'Pike Push-Ups',
      level: 5,
      levelLabel: 'Shoulder Power',
      illus: 'pike_pushup',
      muscles: 'Shoulders (Front & Lateral), Triceps, Upper Traps',
      technique: ['Hike hips high into an inverted V.', 'Lower forehead slightly IN FRONT of hands creating a tripod.', 'Press back and slightly backward until head clears arms.'],
      mistakes: ['Dropping straight down between thumbs', 'Rounding back heavily'],
      setsReps: '2–3 × 6–10 · Rest 90s',
      progression: 'Work toward deeper range using rolled towels or slight foot elevation later.',
      alternative: 'Incline Pike Push-Ups or DB Shoulder Press'
    }
  ],

  /* ---------------------------------------------------------
     5 KG DUMBBELL WORKOUT LIBRARY (All 7 Muscle Categories)
     --------------------------------------------------------- */
  dbLibrary: [
    {
      id: 'db_chest_press',
      name: 'Floor Dumbbell Chest Press',
      category: 'Chest',
      illus: 'chest_press',
      muscles: 'Chest, Triceps, Front Delts',
      setsReps: '3–4 × 15–20 (3s lower)',
      rest: '60s',
      steps: ['Lie on floor/mat with knees bent and feet flat.', 'Lower dumbbells until backs of upper arms gently touch floor, pause 1s.', 'Press up smoothly squeezing chest together at top.'],
      alternative: 'Standard or Incline Push-Ups',
      safety: 'Floor naturally protects shoulder joints from over-extending.'
    },
    {
      id: 'db_chest_fly',
      name: 'Floor Dumbbell Flyes',
      category: 'Chest',
      illus: 'chest_press',
      muscles: 'Chest (Stretch & Inner Squeeze)',
      setsReps: '3 × 12–16',
      rest: '50s',
      steps: ['Lie on floor holding dumbbells above chest, palms facing each other.', 'Open arms wide in a gentle hugging arc with soft elbows.', 'Tap upper arms gently on floor and hug back up.'],
      alternative: 'Wide-Grip Push-Ups',
      safety: 'Keep slight elbow bend throughout to protect biceps tendon.'
    },
    {
      id: 'db_sh_press',
      name: 'Overhead Shoulder Press',
      category: 'Shoulders',
      illus: 'shoulder_press',
      muscles: 'Front & Side Delts, Triceps',
      setsReps: '3–4 × 12–18 (slow lower)',
      rest: '60s',
      steps: ['Brace core tall, start weights at ear level.', 'Press straight overhead without leaning back.', 'Take 3 full seconds to lower back to start.'],
      alternative: 'Seated Single-Arm Press',
      safety: 'Keep ribs tucked so your lower back stays neutral.'
    },
    {
      id: 'db_lat_raise',
      name: 'Dumbbell Lateral Raises',
      category: 'Shoulders',
      illus: 'lateral_raise',
      muscles: 'Side Deltoids (Width)',
      setsReps: '3–4 × 10–16 (1s pause)',
      rest: '45–60s',
      steps: ['Stand with subtle forward lean and soft elbows.', 'Lift slightly ahead of torso plane to shoulder height.', 'Pause 1 second at top, lower over 3 seconds.'],
      alternative: 'Bent-arm lateral raises (easier lever)',
      safety: 'Never heave with your neck/traps.'
    },
    {
      id: 'db_rear_fly',
      name: 'Bent-Over Reverse Flyes',
      category: 'Shoulders',
      illus: 'reverse_fly',
      muscles: 'Rear Deltoids & Upper Back',
      setsReps: '3 × 10–14',
      rest: '50s',
      steps: ['Hinge forward 45–60° with flat spine.', 'Lift arms wide leading with knuckles/backs of hands.', 'Control the descent smoothly.'],
      alternative: 'Prone floor bodyweight T-raises',
      safety: 'Stop if lower back fatigues before shoulders.'
    },
    {
      id: 'db_bent_row',
      name: 'Bent-Over Dumbbell Rows',
      category: 'Back',
      illus: 'bent_row',
      muscles: 'Lats, Rhomboids, Mid Traps, Biceps',
      setsReps: '3–4 × 15–22 (2s squeeze)',
      rest: '60s',
      steps: ['Hinge hips back, keep back straight and neck neutral.', 'Row elbows toward hips, pause 1–2s squeezing shoulder blades.', 'Lower slowly for full lat stretch.'],
      alternative: 'Chest-supported row on sofa back',
      safety: 'Keep core tight to avoid rounding spine.'
    },
    {
      id: 'db_sa_row',
      name: 'Single-Arm Dumbbell Row',
      category: 'Back',
      illus: 'single_row',
      muscles: 'Lats (Width), Mid-Back, Core',
      setsReps: '3–4 × 14–20 / side',
      rest: '50s',
      steps: ['Support non-working hand on sturdy bed/chair.', 'Pull dumbbell smoothly toward hip pocket.', 'Pause at top, lower smoothly into gentle stretch.'],
      alternative: 'Dual bent-over row',
      safety: 'Avoid twisting hips to gain momentum.'
    },
    {
      id: 'db_pullover',
      name: 'Floor Dumbbell Pullover',
      category: 'Back',
      illus: 'chest_press',
      muscles: 'Lats, Serratus, Chest Stretch',
      setsReps: '3 × 12–15',
      rest: '60s',
      steps: ['Lie on back holding one 5 kg dumbbell with both hands above chest.', 'Slowly reach arms backward overhead with soft elbows.', 'Pull smoothly back above chest engaging lats.'],
      alternative: 'Wall overhead reach stretches',
      safety: 'Only reach as far as your lower back stays calm on floor.'
    },
    {
      id: 'db_bicep_curl',
      name: 'Strict Bicep Curls',
      category: 'Biceps',
      illus: 'bicep_curl',
      muscles: 'Biceps Brachii',
      setsReps: '3–4 × 12–18 (3s lower)',
      rest: '50s',
      steps: ['Elbows softly pinned to ribs, palms forward.', 'Curl up, squeeze peak for 1s, lower for 3s.'],
      alternative: 'Alternating single-arm curl',
      safety: 'No torso swinging.'
    },
    {
      id: 'db_hammer_curl',
      name: 'Hammer Curls',
      category: 'Biceps',
      illus: 'bicep_curl',
      muscles: 'Brachialis, Biceps, Forearms',
      setsReps: '3 × 12–16',
      rest: '45–50s',
      steps: ['Neutral grip (thumbs up).', 'Curl steadily keeping wrists strong and straight.'],
      alternative: 'Cross-body hammer curls',
      safety: 'Very gentle on elbows and wrists.'
    },
    {
      id: 'db_conc_curl',
      name: 'Seated Concentration Curls',
      category: 'Biceps',
      illus: 'bicep_curl',
      muscles: 'Isolated Bicep Peak',
      setsReps: '3 × 12–15 / arm',
      rest: '45s',
      steps: ['Sit on bed edge, brace elbow against inner thigh.', 'Curl smoothly with zero body momentum; pause at top.'],
      alternative: 'Standing strict curl',
      safety: 'Great way to make 5 kg feel intense.'
    },
    {
      id: 'db_rev_curl',
      name: 'Reverse Curls (Forearms)',
      category: 'Biceps',
      illus: 'bicep_curl',
      muscles: 'Forearms, Brachioradialis, Grip',
      setsReps: '2–3 × 10–15',
      rest: '45s',
      steps: ['Palms facing down, wrists rigid and flat.', 'Curl slowly to chest height, lower over 3s.'],
      alternative: 'Farmer holds with dumbbells',
      safety: 'Lower reps if wrists feel fatigued.'
    },
    {
      id: 'db_oh_tri',
      name: 'Overhead Triceps Extension',
      category: 'Triceps',
      illus: 'tricep_ext',
      muscles: 'Triceps Long Head',
      setsReps: '3 × 12–18',
      rest: '50s',
      steps: ['Hold one 5 kg DB overhead with both hands.', 'Bend elbows smoothly behind head, extend back up.'],
      alternative: 'Single-arm floor skull-crusher',
      safety: 'Keep core braced and ribs tucked.'
    },
    {
      id: 'db_kickback',
      name: 'Bent-Over Triceps Kickbacks',
      category: 'Triceps',
      illus: 'bent_row',
      muscles: 'Triceps Lateral Head',
      setsReps: '3 × 12–15 / arm',
      rest: '45s',
      steps: ['Hinge forward, tuck upper arm parallel to torso.', 'Extend forearm straight back, pause 1s squeezing triceps.'],
      alternative: 'Close-grip incline push-ups',
      safety: 'Avoid dropping shoulder downward.'
    },
    {
      id: 'db_goblet',
      name: 'Goblet / Dual Dumbbell Squat',
      category: 'Legs',
      illus: 'db_squat',
      muscles: 'Quads, Glutes, Core',
      setsReps: '3–4 × 14–20 (3-1-1)',
      rest: '60–75s',
      steps: ['Hold weights snugly at chest or sides.', 'Lower over 3s, pause 1s at bottom, drive cleanly up.'],
      alternative: 'Bodyweight squats',
      safety: 'Keep heels down and knees tracking over toes.'
    },
    {
      id: 'db_rdl',
      name: 'Dumbbell Romanian Deadlift',
      category: 'Legs',
      illus: 'rdl',
      muscles: 'Hamstrings, Glutes, Erectors',
      setsReps: '3–4 × 14–20',
      rest: '60s',
      steps: ['Hinge hips backward with weights close to thighs.', 'Pause gently at mid-shin stretch, drive hips forward.'],
      alternative: 'Kickstand single-leg RDL',
      safety: 'Flat spine at all times.'
    },
    {
      id: 'db_split_sq',
      name: 'Dumbbell Reverse Lunges',
      category: 'Legs',
      illus: 'lunge',
      muscles: 'Quads, Glutes, Balance',
      setsReps: '3 × 10–14 / leg',
      rest: '60s',
      steps: ['Hold dumbbells at sides, step smoothly backward.', 'Drive through front foot to stand tall.'],
      alternative: 'Bodyweight reverse lunges',
      safety: 'Great way to double leg load using 5 kg dumbbells!'
    },
    {
      id: 'db_calf',
      name: 'Weighted Calf Raises',
      category: 'Legs',
      illus: 'calf_raise',
      muscles: 'Calves',
      setsReps: '3–4 × 15–22 (2s pause)',
      rest: '45s',
      steps: ['Hold 5 kg DBs at sides, pause 2 full seconds at peak contraction.', 'Try single-leg once two-leg feels easy.'],
      alternative: 'Bodyweight two-leg calf raise',
      safety: 'Hold wall for balance during single-leg sets.'
    },
    {
      id: 'db_carry',
      name: 'Suitcase Carry (Core)',
      category: 'Core',
      illus: 'walk',
      muscles: 'Obliques, Grip, Posture, Traps',
      setsReps: '3 × 30–45s / side',
      rest: '45s',
      steps: ['Hold ONE 5 kg dumbbell at one side while walking slowly upright.', 'Resist leaning sideways — engage opposite obliques & tall posture.'],
      alternative: 'Standing single-arm side hold',
      safety: 'Keep shoulders level.'
    },
    {
      id: 'db_deadbug',
      name: 'Weighted Dead Bug',
      category: 'Core',
      illus: 'dead_bug',
      muscles: 'Deep Abs, Stability',
      setsReps: '3 × 8–10 / side',
      rest: '45s',
      steps: ['Hold one 5 kg DB lightly above chest with both hands.', 'Extend one heel slowly outward keeping lower back glued to floor.'],
      alternative: 'Bodyweight dead bug',
      safety: 'Zero lower-back arching.'
    }
  ],

  fixedWeightStrategies: [
    { title: 'Controlled Tempo (3-1-1)', text: 'Lower for 3 seconds, pause 1 second in the stretch, lift smoothly. Doubles stimulus without heavier plates.' },
    { title: 'Pause & Peak Squeeze', text: 'Hold 1–2 seconds at the hardest point (top of rows, lateral raises, curls, glute bridges).' },
    { title: 'Unilateral Work', text: 'Single-arm rows, single-leg RDLs, lunges & suitcase carries immediately double the challenge per limb.' },
    { title: 'Mechanical Drop Sets', text: 'Finish hard push-ups with incline or knee push-ups; finish lateral raises with bent-arm raises.' },
    { title: 'Gradual Volume Progression', text: 'Add 1–2 clean reps or 1 extra set per week before changing exercise variations.' }
  ],

  /* ---------------------------------------------------------
     6 AESTHETIC PHYSIQUE FOCUS PLANS
     --------------------------------------------------------- */
  physiquePlans: [
    {
      id: 'p_chest',
      title: 'Chest Development',
      tag: 'Upper & Overall Pec',
      goal: 'Build balanced mid, upper and lower chest strength using push-up angles and slow tempo.',
      weekly: 'Trained on Day 1 & Day 5 (~6–9 quality sets/week)',
      moves: ['Standard Push-Ups (mid chest)', 'Decline Push-Ups (upper chest)', 'Incline / Wide Push-Ups (stretch & control)', 'Floor DB Flyes (mind-muscle squeeze)'],
      tip: 'Think about bringing your biceps slightly together as you press up rather than just pushing the floor away.'
    },
    {
      id: 'p_shoulders',
      title: 'Shoulder Development',
      tag: 'All 3 Deltoid Heads',
      goal: 'Round, healthy shoulders that improve posture and frame the upper body naturally.',
      weekly: 'Day 1, Day 2 (rear delts) & Day 5',
      moves: ['Front: Pike Push-Ups & DB Shoulder Press', 'Side: Dumbbell Lateral Raises (3s lower)', 'Rear: Bent-Over Reverse Flyes & Wall Angels'],
      tip: 'Most home programs neglect side and rear delts — keeping all three balanced builds athletic proportions and shoulder health.'
    },
    {
      id: 'p_back',
      title: 'Back Width & Thickness',
      tag: 'Posture & V-Line Strength',
      goal: 'Strengthen lats, mid-traps, and rhomboids to stand taller and counterbalance pushing volume.',
      weekly: 'Day 2 & Day 5 (~8–10 focused sets/week)',
      moves: ['Single-Arm DB Rows (lat width)', 'Bent-Over DB Rows (thickness)', 'Floor DB Pullover (lat stretch)', 'Superman Holds (spinal posture)'],
      tip: 'Pull every row toward your hip pocket with a 1–2 second squeeze between your shoulder blades.'
    },
    {
      id: 'p_arms',
      title: 'Arms & Forearms',
      tag: 'Biceps, Triceps & Grip',
      goal: 'Proportionate arm development using full-range curls, neutral-grip hammers, and long-head triceps work.',
      weekly: 'Day 1 (triceps), Day 2 (biceps/forearms) & Day 5',
      moves: ['Close-Grip & Diamond Push-Ups (triceps)', 'Overhead DB Triceps Extension', 'Strict & Concentration Curls (biceps)', 'Hammer & Reverse Curls (forearms)'],
      tip: 'Your triceps make up the majority of upper-arm size — never skip overhead extensions and close-grip push-ups.'
    },
    {
      id: 'p_core',
      title: 'Core Strength & Stability',
      tag: 'Abs, Obliques & Control',
      goal: 'Solid abdominal strength and pelvic control without neck-straining sit-ups.',
      weekly: 'Day 4, Day 5 & Suitcase Carries',
      moves: ['Forearm Planks (anti-extension)', 'Dead Bugs (deep core)', 'Reverse Crunches (lower abs)', 'Suitcase Carries (obliques & grip)'],
      tip: 'Real athletic core training stabilizes your spine smoothly so every push-up and squat looks crisp.'
    },
    {
      id: 'p_full',
      title: 'Full-Body Conditioning & Posture',
      tag: 'Athletic Presence',
      goal: 'Balanced upper-to-lower strength, easy endurance, and confident upright carriage.',
      weekly: 'Day 3, Day 4, Day 5 & Day 6 walks',
      moves: ['Goblet Squats + Reverse Lunges', 'DB Romanian Deadlifts + Glute Bridges', 'Wall Angels + Thoracic Open Books', '20–35 min brisk walks'],
      tip: 'Strong legs and a calm upright posture change your overall physical presence far more than chasing a single muscle.'
    }
  ],

  /* ---------------------------------------------------------
     FACE & WELLNESS DATA (Evidence-Based, Safe & Honest)
     --------------------------------------------------------- */
  faceHabits: [
    { id: 'fh_cleanse', label: 'Gentle face wash (AM & PM)', desc: 'Lukewarm water + mild fragrance-free cleanser if available.' },
    { id: 'fh_sunscreen', label: 'Sun protection / shade outdoors', desc: 'Helps protect skin tone, texture, and long-term aging.' },
    { id: 'fh_posture', label: 'Head & neck posture checks', desc: 'Ears aligned over shoulders; phone raised higher.' },
    { id: 'fh_neck', label: 'Gentle neck & jaw relaxation', desc: 'Release clenched jaw, teeth slightly apart, shoulders dropped.' },
    { id: 'fh_breathing', label: 'Calm nasal breathing habit', desc: 'Lips softly closed, breathing gently without straining.' },
    { id: 'fh_screen', label: '20-20-20 screen breaks', desc: 'Every 20 min, look 20 ft away for 20s to rest eyes.' },
    { id: 'fh_hygiene', label: 'Clean pillowcase & hands off face', desc: 'Simple zero-cost habit that keeps skin clearer.' },
    { id: 'fh_sleep', label: 'Consistent sleep wind-down', desc: 'Supports skin repair, under-eye freshness & recovery.' }
  ],

  jawlineFacts: [
    {
      title: 'What Determines Natural Facial Structure',
      body: 'Your jawline and facial shape are shaped primarily by underlying bone structure (mandible, maxilla, cheekbones) and natural soft-tissue distribution (skin, fat pads, and resting muscle tone).'
    },
    {
      title: 'Bone Structure vs Soft Tissue',
      body: 'Adult facial bones are largely set by genetics and normal growth into your early twenties. Healthy habits like hydration, restful sleep, consistent training, and lower chronic puffiness can help your natural features look rested and clear — without altering bone geometry.'
    },
    {
      title: 'Genetics & Normal Development',
      body: 'At age 20, subtle natural maturation is still happening. Comparing yourself to heavily lit, angled, or edited social-media photos hides how much lighting, camera lens distance, and posture affect appearance.'
    },
    {
      title: 'Evidence-Based Truth About Mewing',
      body: 'Keeping your tongue resting gently on the palate with lips closed and calm nasal breathing is simply relaxed posture. However, there is no strong clinical evidence that "mewing" or pressing hard expands adult facial bones or permanently reshapes the jawline.'
    }
  ],

  eyeHealthTopics: [
    {
      title: 'About "Hunter Eyes"',
      body: '"Hunter eyes" is an internet appearance label describing specific bone/brow shapes and relaxed gaze — not a trainable anatomical outcome. Natural eye shape is determined by genetics and orbital anatomy.',
      highlight: true
    },
    {
      title: 'Adequate Sleep & Under-Eye Freshness',
      body: 'Consistent 7.5–9 hours of sleep is the most reliable free upgrade for clearer, brighter, less puffy eyes.'
    },
    {
      title: 'Screen Breaks & Eye Relaxation',
      body: 'Long phone or laptop sessions reduce your blink rate and strain eye muscles. Follow the 20-20-20 rule, blink gently, and rest your palms over closed eyes for 30 seconds between study blocks.'
    },
    {
      title: 'Eye Hygiene & Natural Grooming',
      body: 'Avoid rubbing eyes, rinse gently with clean water after dust exposure, keep hair and eyebrows neatly brushed/trimmed for a clean natural frame, and protect eyes from harsh midday glare.'
    },
    {
      title: 'Posture & Presentation',
      body: 'An upright chest, relaxed shoulders, level chin, clean grooming, and steady calm eye contact elevate overall facial presentation far more reliably than any online "looksmaxxing" gimmick.'
    }
  ],

  gentleFlows: [
    {
      title: 'Neck & Jaw Release (2 min)',
      steps: [
        'Drop your shoulders away from your ears; let arms rest heavy.',
        'Keep teeth slightly parted, tongue resting softly behind upper front teeth.',
        'Gently tilt right ear toward right shoulder — hold 20s, switch sides.',
        'Slowly turn chin left and right — 5 calm reps each side.',
        'Finish with 4 soft chin tucks (glide head back subtly, never force).'
      ]
    },
    {
      title: 'Evening Eye Relaxation (90 sec)',
      steps: [
        'Step away from bright screens and soften room lighting.',
        'Blink softly 10 slow times to re-moisten the eye surface.',
        'Rub palms together lightly until warm, cup gently over closed eyes (no pressure) for 30s.',
        'Look toward the farthest dark corner of the room for 20s while exhaling slowly.'
      ]
    }
  ],

  /* ---------------------------------------------------------
     NUTRITION & RECOVERY — Affordable Pakistani Foods
     --------------------------------------------------------- */
  foods: [
    { name: 'Eggs (Anday)', role: 'Protein', desc: 'Complete protein with healthy fats and vitamins. Boiled, omelet, or bhurji with roti makes an affordable powerhouse meal.' },
    { name: 'Daal (Lentils)', role: 'Protein', desc: 'Budget-friendly plant protein & fiber. Pair with rice or roti for a balanced amino-acid profile.' },
    { name: 'Chana (Chickpeas)', role: 'Protein', desc: 'Great protein + slow carbs. Boiled chana chaat or roasted chana works well as a uni snack.' },
    { name: 'Milk (Doodh)', role: 'Protein', desc: 'Provides protein, calcium, and hydration. Simple evening or breakfast pairing with seasonal fruit.' },
    { name: 'Yogurt (Dahi)', role: 'Recovery', desc: 'Protein, gut-friendly cultures, and cooling hydration — pairs cleanly with meals or fruit.' },
    { name: 'Chicken', role: 'Protein', desc: 'Lean, high-protein staple for muscle repair. Simple home-cooked salan, karahi, or grilled pieces.' },
    { name: 'Rice (Chawal)', role: 'Carbs', desc: 'Easy energy to fuel strength workouts and refill muscles afterward. Great alongside daal or chicken.' },
    { name: 'Roti (Whole Wheat)', role: 'Carbs', desc: 'Sustained everyday energy + fiber. Pairs naturally with eggs, sabzi, daal, or chicken.' },
    { name: 'Seasonal Fruits', role: 'Recovery', desc: 'Banana, apple, guava, orange, mango — quick natural energy, potassium, and vitamin C.' },
    { name: 'Vegetables (Sabzi)', role: 'Recovery', desc: 'Micronutrients, fiber, and steady health. Aim to include some sabzi or simple salad daily.' }
  ],

  nutritionPillars: [
    { title: 'Regular Balanced Meals', body: 'Consistent home-cooked meals keep your energy stable for both university classes and training — no strict diets or calorie math required.' },
    { title: 'Protein for Muscle Repair', body: 'Training gives the signal; protein builds the tissue. Include at least one protein food (eggs, daal, chana, chicken, milk, or dahi) at most meals.' },
    { title: 'Carbs & Healthy Fats', body: 'Roti, rice, fruit, and natural cooking fats fuel hard push-ups, mental focus in lectures, and healthy hormone recovery.' },
    { title: 'Simple Hydration', body: 'Sip water steadily across the day, especially around workouts and warm weather. Clear, pale-yellow urine is an easy guide.' },
    { title: 'Sleep & Rest Days', body: 'Strength and muscle actually adapt while you sleep (aim ~7.5–9 hrs) and on Day 3, 6 & 7 recovery windows.' }
  ],

  /* ---------------------------------------------------------
     DAILY ROUTINE TEMPLATES (Adjustable for University Life)
     --------------------------------------------------------- */
  routineTemplates: {
    weekday: [
      { id: 'r1', time: '07:15', title: 'Wake, Water & Light', desc: 'Drink water, wash face, gentle sunlight & posture check' },
      { id: 'r2', time: '07:30', title: 'Morning Mobility (5 min)', desc: 'Shoulder circles, cat-cow, neck & hip opener' },
      { id: 'r3', time: '07:45', title: 'Balanced Breakfast', desc: 'e.g. Eggs + roti + milk/tea & fruit' },
      { id: 'r4', time: '09:00', title: 'University / Study Block 1', desc: '20-20-20 eye breaks every 20 min' },
      { id: 'r5', time: '13:30', title: 'Lunch + Short Walk', desc: 'Home meal (daal/chicken + roti/rice + dahi) + 10 min walk' },
      { id: 'r6', time: '15:30', title: 'Study Block 2', desc: 'Deep focus work, water nearby, phone upright' },
      { id: 'r7', time: '17:30', title: 'ASCEND Workout / Recovery', desc: 'Today’s scheduled session (30–45 min)' },
      { id: 'r8', time: '19:30', title: 'Balanced Dinner', desc: 'Protein + carbs + sabzi; calm screen-free eating' },
      { id: 'r9', time: '21:30', title: 'Light Review & Grooming', desc: 'Quick study wrap-up, gentle face wash & neck relaxation' },
      { id: 'r10', time: '22:45', title: 'Wind-Down & Sleep', desc: 'Dim screens, calm nasal breathing, aim 7.5–9 hrs' }
    ],
    weekend: [
      { id: 'w1', time: '08:30', title: 'Relaxed Wake & Hydration', desc: 'Water, gentle face wash & morning light' },
      { id: 'w2', time: '09:00', title: 'Breakfast', desc: 'Eggs/chana + roti + fruit' },
      { id: 'w3', time: '10:30', title: 'Active Walk / Mobility', desc: '25–35 min walk + shoulder/hip mobility' },
      { id: 'w4', time: '13:30', title: 'Family Lunch', desc: 'Balanced meal & hydration' },
      { id: 'w5', time: '16:00', title: 'Personal Study / Projects', desc: 'Flexible pace with regular eye breaks' },
      { id: 'w6', time: '18:00', title: 'Weekly Progress Review', desc: 'Check streaks, PRs & plan next week in ASCEND' },
      { id: 'w7', time: '20:00', title: 'Dinner & Rest', desc: 'Easy evening with friends/family' },
      { id: 'w8', time: '23:00', title: 'Wind-Down & Sleep', desc: 'Clean pillowcase, dark quiet room' }
    ]
  }
};

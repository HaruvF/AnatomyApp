window.Anatoma = window.Anatoma || {};

(function () {
  const A = window.Anatoma;
  const all = [].concat(
    A.MUSCLES_LOWER || [],
    A.MUSCLES_UPPER || [],
    A.MUSCLES_TRUNK || [],
    A.MUSCLES_FACE || []
  );

  A.MUSCLES = all;
  A.MUSCLE_BY_ID = {};
  for (let i = 0; i < all.length; i++) {
    A.MUSCLE_BY_ID[all[i].id] = all[i];
  }

  A.REGIONS = [
    {
      id: 'full-body',
      label: 'Full Body',
      defaultView: null,
      zoomBox: { x: 75, y: 20, w: 450, h: 1160 }
    },
    {
      id: 'face',
      label: 'Face & Jaw',
      defaultView: 'anterior',
      zoomBox: { x: 215, y: 44, w: 170, h: 152 }
    },
    {
      id: 'head-neck',
      label: 'Neck',
      defaultView: 'anterior',
      zoomBox: { x: 200, y: 120, w: 200, h: 145 }
    },
    {
      id: 'chest-abdomen',
      label: 'Chest & Core',
      defaultView: 'anterior',
      zoomBox: { x: 175, y: 215, w: 250, h: 365 }
    },
    {
      id: 'back-shoulder',
      label: 'Back & Shoulder',
      defaultView: 'posterior',
      zoomBox: { x: 165, y: 185, w: 270, h: 380 }
    },
    {
      id: 'arm-forearm',
      label: 'Arm & Forearm',
      defaultView: 'anterior',
      zoomBox: { x: 85, y: 235, w: 175, h: 465 }
    },
    {
      id: 'gluteal',
      label: 'Gluteal',
      defaultView: 'posterior',
      zoomBox: { x: 175, y: 475, w: 250, h: 215 }
    },
    {
      id: 'thigh',
      label: 'Thigh',
      defaultView: 'anterior',
      zoomBox: { x: 180, y: 535, w: 240, h: 355 }
    },
    {
      id: 'lower-leg',
      label: 'Lower Leg',
      defaultView: 'posterior',
      zoomBox: { x: 185, y: 815, w: 230, h: 350 }
    }
  ];

  A.STACKS = {
    'gluteal-stack': {
      id: 'gluteal-stack',
      name: 'Gluteal & Deep Hip Rotators',
      view: 'posterior',
      zoomBox: { x: 160, y: 470, w: 185, h: 225 },
      boneBase: 'Ilium, Sacrum, Ischium & Greater Trochanter',
      summary: 'Three gluteal tiers cover the deep external rotators and sciatic nerve crossing the hip.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial', muscleIds: ['gluteus-maximus', 'tensor-fasciae-latae'] },
        { depth: 2, key: 'intermediate', label: 'Layer 2 · Intermediate', muscleIds: ['gluteus-medius'] },
        { depth: 3, key: 'deep', label: 'Layer 3 · Deep', muscleIds: ['gluteus-minimus', 'piriformis', 'superior-gemellus', 'obturator-internus', 'inferior-gemellus', 'quadratus-femoris'] }
      ]
    },
    'anterior-thigh-stack': {
      id: 'anterior-thigh-stack',
      name: 'Anterior Thigh & Quadriceps',
      view: 'anterior',
      zoomBox: { x: 168, y: 465, w: 175, h: 420 },
      boneBase: 'Anterior Femoral Shaft, AIIS & Patella',
      summary: 'Sartorius and Rectus Femoris drape across the vasti and iliopsoas complex on the anterior femur.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial', muscleIds: ['sartorius', 'rectus-femoris'] },
        { depth: 2, key: 'intermediate', label: 'Layer 2 · Intermediate', muscleIds: ['vastus-lateralis', 'vastus-medialis', 'psoas-major', 'iliacus'] },
        { depth: 3, key: 'deep', label: 'Layer 3 · Deep', muscleIds: ['vastus-intermedius'] }
      ]
    },
    'medial-thigh-stack': {
      id: 'medial-thigh-stack',
      name: 'Medial Thigh Adductors',
      view: 'anterior',
      zoomBox: { x: 190, y: 555, w: 135, h: 310 },
      boneBase: 'Pubis, Ischial Tuberosity & Linea Aspera',
      summary: 'Three layered adductor planes fan from the pubis to the femur behind Gracilis.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial', muscleIds: ['gracilis', 'pectineus', 'adductor-longus'] },
        { depth: 2, key: 'intermediate', label: 'Layer 2 · Intermediate', muscleIds: ['adductor-brevis'] },
        { depth: 3, key: 'deep', label: 'Layer 3 · Deep', muscleIds: ['adductor-magnus', 'obturator-externus'] }
      ]
    },
    'posterior-thigh-stack': {
      id: 'posterior-thigh-stack',
      name: 'Posterior Thigh (Hamstrings)',
      view: 'posterior',
      zoomBox: { x: 170, y: 590, w: 145, h: 300 },
      boneBase: 'Ischial Tuberosity, Linea Aspera & Fibular Head',
      summary: 'Semitendinosus and Biceps Femoris Long Head sit superficially over Semimembranosus and the Short Head.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial', muscleIds: ['semitendinosus', 'biceps-femoris-long'] },
        { depth: 3, key: 'deep', label: 'Layer 2 · Deep', muscleIds: ['semimembranosus', 'biceps-femoris-short'] }
      ]
    },
    'posterior-leg-stack': {
      id: 'posterior-leg-stack',
      name: 'Posterior Leg (Calf)',
      view: 'posterior',
      zoomBox: { x: 175, y: 815, w: 145, h: 325 },
      boneBase: 'Posterior Tibia, Fibula & Interosseous Membrane',
      summary: 'Gastrocnemius covers Soleus and Plantaris, which in turn shield Popliteus and three deep flexors.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial', muscleIds: ['gastrocnemius'] },
        { depth: 2, key: 'intermediate', label: 'Layer 2 · Intermediate', muscleIds: ['soleus', 'plantaris'] },
        { depth: 3, key: 'deep', label: 'Layer 3 · Deep', muscleIds: ['popliteus', 'tibialis-posterior', 'flexor-digitorum-longus', 'flexor-hallucis-longus'] }
      ]
    },
    'anterior-lateral-leg-stack': {
      id: 'anterior-lateral-leg-stack',
      name: 'Anterior & Lateral Leg',
      view: 'anterior',
      zoomBox: { x: 175, y: 830, w: 145, h: 315 },
      boneBase: 'Anterior Tibia, Fibula & Interosseous Membrane',
      summary: 'Tibialis Anterior, EDL, and Fibularis Longus enclose EHL, Fibularis Tertius, and Fibularis Brevis.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial', muscleIds: ['tibialis-anterior', 'extensor-digitorum-longus', 'fibularis-longus'] },
        { depth: 3, key: 'deep', label: 'Layer 2 · Deep', muscleIds: ['extensor-hallucis-longus', 'fibularis-tertius', 'fibularis-brevis'] }
      ]
    },
    'anterior-arm-stack': {
      id: 'anterior-arm-stack',
      name: 'Anterior Upper Arm & Shoulder',
      view: 'anterior',
      zoomBox: { x: 115, y: 230, w: 175, h: 260 },
      boneBase: 'Anterior Humerus & Subscapular Fossa',
      summary: 'Biceps Brachii and anterior Deltoid overlie Brachialis, Coracobrachialis, and Subscapularis.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial', muscleIds: ['biceps-brachii', 'deltoid'] },
        { depth: 3, key: 'deep', label: 'Layer 2 · Deep', muscleIds: ['brachialis', 'coracobrachialis', 'subscapularis'] }
      ]
    },
    'anterior-forearm-stack': {
      id: 'anterior-forearm-stack',
      name: 'Anterior Forearm Flexors',
      view: 'anterior',
      zoomBox: { x: 75, y: 420, w: 175, h: 255 },
      boneBase: 'Radius, Ulna & Interosseous Membrane',
      summary: 'Classic 3-tier flexor stack matching the forearm reference plate: superficial flexors, FDS, and deep flexors/pronator.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial', muscleIds: ['brachioradialis', 'pronator-teres', 'flexor-carpi-radialis', 'palmaris-longus', 'flexor-carpi-ulnaris'] },
        { depth: 2, key: 'intermediate', label: 'Layer 2 · Intermediate', muscleIds: ['flexor-digitorum-superficialis'] },
        { depth: 3, key: 'deep', label: 'Layer 3 · Deep', muscleIds: ['flexor-digitorum-profundus', 'flexor-pollicis-longus', 'pronator-quadratus'] }
      ]
    },
    'posterior-forearm-stack': {
      id: 'posterior-forearm-stack',
      name: 'Posterior Forearm Extensors',
      view: 'posterior',
      zoomBox: { x: 75, y: 425, w: 175, h: 245 },
      boneBase: 'Posterior Radius & Ulna',
      summary: 'Superficial wrist and finger extensors cover Supinator proximally and Abductor Pollicis Longus distally.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial', muscleIds: ['extensor-carpi-radialis-longus', 'extensor-digitorum', 'extensor-carpi-ulnaris'] },
        { depth: 3, key: 'deep', label: 'Layer 2 · Deep', muscleIds: ['abductor-pollicis-longus', 'supinator'] }
      ]
    },
    'chest-stack': {
      id: 'chest-stack',
      name: 'Anterior Chest Wall',
      view: 'anterior',
      zoomBox: { x: 160, y: 220, w: 175, h: 215 },
      boneBase: 'Sternum, Clavicle & Ribs 1–8',
      summary: 'Pectoralis Major shields Pectoralis Minor and the saw-toothed slips of Serratus Anterior.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial', muscleIds: ['pectoralis-major'] },
        { depth: 3, key: 'deep', label: 'Layer 2 · Deep', muscleIds: ['pectoralis-minor', 'serratus-anterior'] }
      ]
    },
    'abdomen-stack': {
      id: 'abdomen-stack',
      name: 'Anterolateral Abdominal Wall',
      view: 'anterior',
      zoomBox: { x: 185, y: 345, w: 155, h: 265 },
      boneBase: 'Lower Ribs, Linea Alba & Iliac Crest',
      summary: 'Rectus Abdominis anchors the midline while three flat abdominal walls stack diagonally and transversely.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial', muscleIds: ['rectus-abdominis', 'external-oblique'] },
        { depth: 2, key: 'intermediate', label: 'Layer 2 · Intermediate', muscleIds: ['internal-oblique'] },
        { depth: 3, key: 'deep', label: 'Layer 3 · Deep', muscleIds: ['transversus-abdominis'] }
      ]
    },
    'upper-back-stack': {
      id: 'upper-back-stack',
      name: 'Back & Rotator Cuff',
      view: 'posterior',
      zoomBox: { x: 135, y: 180, w: 205, h: 355 },
      boneBase: 'Scapula, Thoracic Spine & Posterior Ribs',
      summary: 'Trapezius, Latissimus Dorsi, and Deltoid layer over Rhomboids, rotator cuff, and Erector Spinae.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial', muscleIds: ['trapezius', 'latissimus-dorsi', 'deltoid'] },
        { depth: 2, key: 'intermediate', label: 'Layer 2 · Intermediate', muscleIds: ['levator-scapulae', 'rhomboids', 'infraspinatus', 'teres-minor', 'teres-major'] },
        { depth: 3, key: 'deep', label: 'Layer 3 · Deep', muscleIds: ['supraspinatus', 'erector-spinae'] }
      ]
    },
    'face-expression-stack': {
      id: 'face-expression-stack',
      name: 'Muscles of Facial Expression',
      view: 'anterior',
      zoomBox: { x: 200, y: 46, w: 165, h: 148 },
      boneBase: 'Frontal, Zygomatic, Maxilla, Nasal & Mandible',
      summary: 'Superficial skin-moving expression muscles around brow, eyes, nose, cheeks, and lips over Corrugator and Buccinator. (Name & Function only.)',
      layers: [
        {
          depth: 1,
          key: 'superficial',
          label: 'Layer 1 · Superficial',
          muscleIds: [
            'occipitofrontalis-frontalis',
            'procerus',
            'orbicularis-oculi',
            'nasalis',
            'levator-labii-superioris',
            'zygomaticus-minor',
            'zygomaticus-major',
            'risorius',
            'orbicularis-oris',
            'depressor-anguli-oris',
            'depressor-labii-inferioris',
            'mentalis'
          ]
        },
        {
          depth: 3,
          key: 'deep',
          label: 'Layer 2 · Deep',
          muscleIds: ['corrugator-supercilii', 'buccinator']
        }
      ]
    },
    'mastication-stack': {
      id: 'mastication-stack',
      name: 'Muscles of Mastication (Jaw)',
      view: 'anterior',
      zoomBox: { x: 192, y: 54, w: 142, h: 136 },
      boneBase: 'Temporal Fossa, Zygomatic Arch & Mandible',
      summary: 'Superficial jaw closers (Temporalis, Masseter) cover the deep Lateral and Medial Pterygoids. (Name & Function only.)',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial', muscleIds: ['temporalis', 'masseter'] },
        { depth: 3, key: 'deep', label: 'Layer 2 · Deep', muscleIds: ['lateral-pterygoid', 'medial-pterygoid'] }
      ]
    },
    'head-neck-stack': {
      id: 'head-neck-stack',
      name: 'Neck & Occiput Muscles',
      view: 'anterior',
      zoomBox: { x: 198, y: 120, w: 185, h: 145 },
      boneBase: 'Occiput, Mastoid Process & Cervical Spine',
      summary: 'Superficial Sternocleidomastoid and Occipitalis overlie the deep Scalenes and Splenius Capitis.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial', muscleIds: ['sternocleidomastoid', 'occipitofrontalis-occipitalis'] },
        { depth: 3, key: 'deep', label: 'Layer 2 · Deep', muscleIds: ['scalenes', 'splenius-capitis'] }
      ]
    }
  };

  function idsWhere(fn) {
    return all.filter(fn).map(function (m) { return m.id; });
  }

  A.QUIZ_AREAS = [
    {
      id: 'muscles-2-pdf',
      label: 'Lower Extremity (Muscles 2 PDF)',
      description: 'All 39 gluteal, thigh, and lower-leg muscles from Dr. Cittana\'s lecture slides.',
      featured: true,
      muscleIds: idsWhere(function (m) { return m.source === 'pdf'; })
    },
    {
      id: 'arm-forearm',
      label: 'Arm, Shoulder & Forearm',
      description: 'Deltoid, rotator cuff, biceps, triceps, flexors, and extensors.',
      featured: true,
      muscleIds: idsWhere(function (m) {
        return m.region === 'arm-forearm' || ['deltoid', 'supraspinatus', 'infraspinatus', 'teres-minor', 'teres-major'].indexOf(m.id) !== -1;
      })
    },
    {
      id: 'forearm',
      label: 'Forearm Only (Flexors & Extensors)',
      description: 'All 14 anterior and posterior forearm muscles.',
      muscleIds: idsWhere(function (m) {
        return m.compartment.indexOf('Forearm') !== -1;
      })
    },
    {
      id: 'gluteal',
      label: 'Gluteal & Hip',
      description: 'Superficial gluteals, TFL, and deep external rotators.',
      muscleIds: idsWhere(function (m) { return m.region === 'gluteal'; })
    },
    {
      id: 'thigh',
      label: 'Thigh (Ant / Med / Post)',
      description: 'Quadriceps, Sartorius, Iliopsoas, Adductors, and Hamstrings.',
      muscleIds: idsWhere(function (m) { return m.region === 'thigh'; })
    },
    {
      id: 'lower-leg',
      label: 'Lower Leg (Ant / Lat / Post)',
      description: 'Dorsiflexors, fibular evertors, gastrocnemius-soleus & deep flexors.',
      muscleIds: idsWhere(function (m) { return m.region === 'lower-leg'; })
    },
    {
      id: 'chest-abdomen',
      label: 'Chest & Abdomen',
      description: 'Pectorals, serratus anterior, rectus abdominis, and oblique layers.',
      muscleIds: idsWhere(function (m) { return m.region === 'chest-abdomen'; })
    },
    {
      id: 'back-shoulder',
      label: 'Back & Rotator Cuff',
      description: 'Trapezius, latissimus, rhomboids, erector spinae & shoulder cuff.',
      muscleIds: idsWhere(function (m) { return m.region === 'back-shoulder'; })
    },
    {
      id: 'face-all',
      label: 'Face — Expression & Mastication',
      description: 'All 19 facial expression and jaw mastication muscles (Name & Function only).',
      featured: true,
      nameFunctionOnly: true,
      muscleIds: idsWhere(function (m) { return m.region === 'face'; })
    },
    {
      id: 'face-expression',
      label: 'Facial Expression Only',
      description: '15 scalp, brow, eye, nose, cheek, lip, and chin muscles (Name & Function only).',
      nameFunctionOnly: true,
      muscleIds: idsWhere(function (m) { return m.compartment === 'Facial Expression'; })
    },
    {
      id: 'face-mastication',
      label: 'Mastication Only',
      description: 'Temporalis, Masseter, Medial & Lateral Pterygoids (Name & Function only).',
      nameFunctionOnly: true,
      muscleIds: idsWhere(function (m) { return m.compartment === 'Mastication'; })
    },
    {
      id: 'head-neck',
      label: 'Head, Face & Neck',
      description: 'Sternocleidomastoid, scalenes, splenius, plus facial & jaw muscles.',
      muscleIds: idsWhere(function (m) { return m.region === 'head-neck' || m.region === 'face'; })
    },
    {
      id: 'all',
      label: 'Full Body Atlas',
      description: 'Every muscle in the entire atlas (' + all.length + ' muscles).',
      muscleIds: all.map(function (m) { return m.id; })
    }
  ];

  A.REFERENCE_PLATES = [
    {
      id: 'full-muscular-system',
      title: 'Full Muscular System (Ant / Post)',
      src: 'assets/references/full-muscular-system.jpg',
      caption: 'Anterior and posterior whole-body cutaway reference plate showing superficial vs. deep layers.'
    },
    {
      id: 'forearm-anterior',
      title: 'Anterior Arm & Forearm Flexors',
      src: 'assets/references/forearm-anterior.jpg',
      caption: 'Layered anterior forearm reference (Biceps, Brachioradialis, wrist flexors, FDS, FDP, FPL, Pronator Quadratus).'
    },
    {
      id: 'leg-muscles',
      title: 'Left Leg (Ant / Lat / Post)',
      src: 'assets/references/leg-muscles.jpg',
      caption: 'Anterior, lateral, and posterior views of thigh and lower-leg compartments.'
    },
    {
      id: 'lateral-muscular-system',
      title: 'Lateral Muscular System',
      src: 'assets/references/lateral-muscular-system.jpg',
      caption: 'Profile overview linking shoulder, trunk obliques, IT band, and forearm extensors.'
    }
  ];
})();

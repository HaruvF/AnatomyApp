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

  // Regions calibrated to 800x1200 (Anterior/Posterior body) & 800x1067 (Face detail)
  A.REGIONS = [
    {
      id: 'full-body',
      label: 'Full Body',
      defaultView: null,
      zoomBox: { x: 60, y: 20, w: 680, h: 1160 }
    },
    {
      id: 'face',
      label: 'Face & Jaw',
      defaultView: 'face',
      zoomBox: { x: 40, y: 30, w: 720, h: 980 }
    },
    {
      id: 'head-neck',
      label: 'Neck',
      defaultView: 'anterior',
      zoomBox: { x: 250, y: 120, w: 300, h: 185 }
    },
    {
      id: 'chest-abdomen',
      label: 'Chest & Core',
      defaultView: 'anterior',
      zoomBox: { x: 230, y: 230, w: 340, h: 370 }
    },
    {
      id: 'back-shoulder',
      label: 'Back & Shoulder',
      defaultView: 'posterior',
      zoomBox: { x: 210, y: 185, w: 380, h: 380 }
    },
    {
      id: 'arm-forearm',
      label: 'Arm & Forearm',
      defaultView: 'anterior',
      zoomBox: { x: 110, y: 235, w: 580, h: 485 }
    },
    {
      id: 'gluteal',
      label: 'Gluteal',
      defaultView: 'posterior',
      zoomBox: { x: 235, y: 490, w: 330, h: 215 }
    },
    {
      id: 'thigh',
      label: 'Thigh',
      defaultView: 'anterior',
      zoomBox: { x: 225, y: 555, w: 350, h: 340 }
    },
    {
      id: 'lower-leg',
      label: 'Lower Leg',
      defaultView: 'posterior',
      zoomBox: { x: 235, y: 825, w: 330, h: 340 }
    }
  ];

  // Stacked muscle regions show Superficial (Left side) alongside Deep (Right side)
  A.STACKS = {
    'gluteal-stack': {
      id: 'gluteal-stack',
      name: 'Gluteal & Deep Hip Rotators',
      view: 'posterior',
      zoomBox: { x: 230, y: 490, w: 345, h: 210 },
      boneBase: 'Ilium, Sacrum, Ischium & Greater Trochanter',
      summary: 'Left side shows Superficial Gluteus Maximus & Medius rim; Right side peels them back to reveal Gluteus Minimus, Piriformis, Gemelli, Obturator Internus & Quadratus Femoris.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial (Left)', muscleIds: ['gluteus-maximus', 'tensor-fasciae-latae'] },
        { depth: 2, key: 'intermediate', label: 'Layer 2 · Intermediate', muscleIds: ['gluteus-medius'] },
        { depth: 3, key: 'deep', label: 'Layer 3 · Deep (Right)', muscleIds: ['gluteus-minimus', 'piriformis', 'superior-gemellus', 'obturator-internus', 'inferior-gemellus', 'quadratus-femoris'] }
      ]
    },
    'anterior-thigh-stack': {
      id: 'anterior-thigh-stack',
      name: 'Anterior Thigh & Quadriceps',
      view: 'anterior',
      zoomBox: { x: 225, y: 525, w: 350, h: 355 },
      boneBase: 'Anterior Femoral Shaft, AIIS & Patella',
      summary: 'Left side displays Sartorius, Rectus Femoris & Vasti; Right side peels them away to expose Psoas Major, Iliacus & deep Vastus Intermedius.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial (Left)', muscleIds: ['sartorius', 'rectus-femoris'] },
        { depth: 2, key: 'intermediate', label: 'Layer 2 · Intermediate', muscleIds: ['vastus-lateralis', 'vastus-medialis', 'psoas-major', 'iliacus'] },
        { depth: 3, key: 'deep', label: 'Layer 3 · Deep (Right)', muscleIds: ['vastus-intermedius'] }
      ]
    },
    'medial-thigh-stack': {
      id: 'medial-thigh-stack',
      name: 'Medial Thigh Adductors',
      view: 'anterior',
      zoomBox: { x: 255, y: 585, w: 295, h: 280 },
      boneBase: 'Pubis, Ischial Tuberosity & Linea Aspera',
      summary: 'Left side shows Gracilis, Pectineus & Adductor Longus; Right side reveals deep Adductor Brevis, Adductor Magnus & Obturator Externus.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial (Left)', muscleIds: ['gracilis', 'pectineus', 'adductor-longus'] },
        { depth: 2, key: 'intermediate', label: 'Layer 2 · Intermediate (Right)', muscleIds: ['adductor-brevis'] },
        { depth: 3, key: 'deep', label: 'Layer 3 · Deep (Right)', muscleIds: ['adductor-magnus', 'obturator-externus'] }
      ]
    },
    'posterior-thigh-stack': {
      id: 'posterior-thigh-stack',
      name: 'Posterior Thigh (Hamstrings)',
      view: 'posterior',
      zoomBox: { x: 235, y: 630, w: 335, h: 265 },
      boneBase: 'Ischial Tuberosity, Linea Aspera & Fibular Head',
      summary: 'Left side displays superficial Semitendinosus & Biceps Femoris Long Head; Right side exposes deep Semimembranosus & Biceps Femoris Short Head.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial (Left)', muscleIds: ['semitendinosus', 'biceps-femoris-long'] },
        { depth: 3, key: 'deep', label: 'Layer 2 · Deep (Right)', muscleIds: ['semimembranosus', 'biceps-femoris-short'] }
      ]
    },
    'posterior-leg-stack': {
      id: 'posterior-leg-stack',
      name: 'Posterior Leg (Calf)',
      view: 'posterior',
      zoomBox: { x: 235, y: 830, w: 335, h: 315 },
      boneBase: 'Posterior Tibia, Fibula & Interosseous Membrane',
      summary: 'Left side shows Gastrocnemius & Soleus tapering into the Achilles tendon; Right side removes them to show Popliteus, Tibialis Posterior, FDL & FHL.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial (Left)', muscleIds: ['gastrocnemius'] },
        { depth: 2, key: 'intermediate', label: 'Layer 2 · Intermediate', muscleIds: ['soleus', 'plantaris'] },
        { depth: 3, key: 'deep', label: 'Layer 3 · Deep (Right)', muscleIds: ['popliteus', 'tibialis-posterior', 'flexor-digitorum-longus', 'flexor-hallucis-longus'] }
      ]
    },
    'anterior-lateral-leg-stack': {
      id: 'anterior-lateral-leg-stack',
      name: 'Anterior & Lateral Leg',
      view: 'anterior',
      zoomBox: { x: 235, y: 865, w: 335, h: 270 },
      boneBase: 'Anterior Tibia, Fibula & Interosseous Membrane',
      summary: 'Left side displays Tibialis Anterior, EDL & Fibularis Longus; Right side reveals deep EHL, Fibularis Brevis & Fibularis Tertius.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial (Left)', muscleIds: ['tibialis-anterior', 'extensor-digitorum-longus', 'fibularis-longus'] },
        { depth: 3, key: 'deep', label: 'Layer 2 · Deep (Right)', muscleIds: ['extensor-hallucis-longus', 'fibularis-tertius', 'fibularis-brevis'] }
      ]
    },
    'anterior-arm-stack': {
      id: 'anterior-arm-stack',
      name: 'Anterior Upper Arm & Shoulder',
      view: 'anterior',
      zoomBox: { x: 165, y: 240, w: 470, h: 245 },
      boneBase: 'Anterior Humerus & Subscapular Fossa',
      summary: 'Left arm shows Deltoid & Biceps Brachii; Right arm peels them back to expose Brachialis, Coracobrachialis & Subscapularis.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial (Left)', muscleIds: ['biceps-brachii', 'deltoid'] },
        { depth: 3, key: 'deep', label: 'Layer 2 · Deep (Right)', muscleIds: ['brachialis', 'coracobrachialis', 'subscapularis'] }
      ]
    },
    'anterior-forearm-stack': {
      id: 'anterior-forearm-stack',
      name: 'Anterior Forearm Flexors',
      view: 'anterior',
      zoomBox: { x: 120, y: 420, w: 560, h: 245 },
      boneBase: 'Radius, Ulna & Interosseous Membrane',
      summary: 'Left forearm shows superficial Brachioradialis, Pronator Teres & wrist flexors; Right forearm exposes intermediate FDS and deep FDP, FPL & Pronator Quadratus.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial (Left)', muscleIds: ['brachioradialis', 'pronator-teres', 'flexor-carpi-radialis', 'palmaris-longus', 'flexor-carpi-ulnaris'] },
        { depth: 2, key: 'intermediate', label: 'Layer 2 · Intermediate (Right)', muscleIds: ['flexor-digitorum-superficialis'] },
        { depth: 3, key: 'deep', label: 'Layer 3 · Deep (Right)', muscleIds: ['flexor-digitorum-profundus', 'flexor-pollicis-longus', 'pronator-quadratus'] }
      ]
    },
    'posterior-forearm-stack': {
      id: 'posterior-forearm-stack',
      name: 'Posterior Forearm Extensors',
      view: 'posterior',
      zoomBox: { x: 120, y: 425, w: 560, h: 235 },
      boneBase: 'Posterior Radius & Ulna',
      summary: 'Left forearm shows superficial wrist & finger extensors; Right forearm exposes deep Supinator and Abductor Pollicis Longus.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial (Left)', muscleIds: ['extensor-carpi-radialis-longus', 'extensor-digitorum', 'extensor-carpi-ulnaris'] },
        { depth: 3, key: 'deep', label: 'Layer 2 · Deep (Right)', muscleIds: ['abductor-pollicis-longus', 'supinator'] }
      ]
    },
    'chest-stack': {
      id: 'chest-stack',
      name: 'Anterior Chest Wall',
      view: 'anterior',
      zoomBox: { x: 230, y: 235, w: 340, h: 230 },
      boneBase: 'Sternum, Clavicle & Ribs 1–8',
      summary: 'Left chest shows Pectoralis Major; Right chest removes it to display Pectoralis Minor and Serratus Anterior over the ribcage.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial (Left)', muscleIds: ['pectoralis-major'] },
        { depth: 3, key: 'deep', label: 'Layer 2 · Deep (Right)', muscleIds: ['pectoralis-minor', 'serratus-anterior'] }
      ]
    },
    'abdomen-stack': {
      id: 'abdomen-stack',
      name: 'Anterolateral Abdominal Wall',
      view: 'anterior',
      zoomBox: { x: 245, y: 350, w: 315, h: 245 },
      boneBase: 'Lower Ribs, Linea Alba & Iliac Crest',
      summary: 'Left abdomen shows Rectus Abdominis & External Oblique; Right abdomen peels back the sheath and outer wall to show Internal Oblique & Transversus Abdominis.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial (Left)', muscleIds: ['rectus-abdominis', 'external-oblique'] },
        { depth: 2, key: 'intermediate', label: 'Layer 2 · Intermediate (Right)', muscleIds: ['internal-oblique'] },
        { depth: 3, key: 'deep', label: 'Layer 3 · Deep (Right)', muscleIds: ['transversus-abdominis'] }
      ]
    },
    'upper-back-stack': {
      id: 'upper-back-stack',
      name: 'Back & Rotator Cuff',
      view: 'posterior',
      zoomBox: { x: 210, y: 180, w: 385, h: 375 },
      boneBase: 'Scapula, Thoracic Spine & Posterior Ribs',
      summary: 'Left back shows Trapezius, Deltoid & Latissimus Dorsi; Right back removes them to expose Levator Scapulae, Rhomboids, Rotator Cuff & Erector Spinae.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial (Left)', muscleIds: ['trapezius', 'latissimus-dorsi', 'deltoid'] },
        { depth: 2, key: 'intermediate', label: 'Layer 2 · Intermediate (Right)', muscleIds: ['levator-scapulae', 'rhomboids', 'infraspinatus', 'teres-minor', 'teres-major'] },
        { depth: 3, key: 'deep', label: 'Layer 3 · Deep (Right)', muscleIds: ['supraspinatus', 'erector-spinae'] }
      ]
    },
    'face-expression-stack': {
      id: 'face-expression-stack',
      name: 'Muscles of Facial Expression',
      view: 'face',
      zoomBox: { x: 60, y: 70, w: 680, h: 740 },
      boneBase: 'Frontal, Zygomatic, Maxilla, Nasal & Mandible',
      summary: 'Left face shows all 12 superficial expression muscles; Right face dissects down to Corrugator Supercilii & Buccinator. (Name & Function only.)',
      layers: [
        {
          depth: 1,
          key: 'superficial',
          label: 'Layer 1 · Superficial (Left)',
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
          label: 'Layer 2 · Deep (Right)',
          muscleIds: ['corrugator-supercilii', 'buccinator']
        }
      ]
    },
    'mastication-stack': {
      id: 'mastication-stack',
      name: 'Muscles of Mastication (Jaw)',
      view: 'face',
      zoomBox: { x: 55, y: 145, w: 690, h: 590 },
      boneBase: 'Temporal Fossa, Zygomatic Arch & Mandible',
      summary: 'Left side shows superficial Temporalis & Masseter; Right side cuts the zygomatic arch & ramus to expose deep Lateral & Medial Pterygoids. (Name & Function only.)',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial (Left)', muscleIds: ['temporalis', 'masseter'] },
        { depth: 3, key: 'deep', label: 'Layer 2 · Deep (Right)', muscleIds: ['lateral-pterygoid', 'medial-pterygoid'] }
      ]
    },
    'head-neck-stack': {
      id: 'head-neck-stack',
      name: 'Neck & Occiput Muscles',
      view: 'anterior',
      zoomBox: { x: 250, y: 120, w: 300, h: 180 },
      boneBase: 'Occiput, Mastoid Process & Cervical Spine',
      summary: 'Left side shows superficial Sternocleidomastoid (and Occipitalis posteriorly); Right side exposes deep Scalenes & Splenius Capitis.',
      layers: [
        { depth: 1, key: 'superficial', label: 'Layer 1 · Superficial (Left)', muscleIds: ['sternocleidomastoid', 'occipitofrontalis-occipitalis'] },
        { depth: 3, key: 'deep', label: 'Layer 2 · Deep (Right)', muscleIds: ['scalenes', 'splenius-capitis'] }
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
      id: 'face-all',
      label: 'Face — Expression & Mastication',
      description: 'All 19 facial expression and jaw mastication muscles (Name & Function only).',
      featured: true,
      nameFunctionOnly: true,
      muscleIds: idsWhere(function (m) { return m.region === 'face'; })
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

window.Anatoma = window.Anatoma || {};

(function () {
  // Photorealistic high-resolution split-dissection plates + matching skeletons
  const ATLAS_PLATES = {
    anterior: {
      width: 800,
      height: 1200,
      midX: 400,
      muscleSrc: 'assets/atlas/anterior-body.jpg',
      skeletonSrc: 'assets/atlas/anterior-skeleton.jpg',
      leftLabel: 'Superficial Layer',
      rightLabel: 'Deep Dissection'
    },
    posterior: {
      width: 800,
      height: 1200,
      midX: 400,
      muscleSrc: 'assets/atlas/posterior-body.jpg',
      skeletonSrc: 'assets/atlas/posterior-skeleton.jpg',
      leftLabel: 'Superficial Layer',
      rightLabel: 'Deep Dissection'
    },
    face: {
      width: 800,
      height: 1067,
      midX: 400,
      muscleSrc: 'assets/atlas/face-detail.jpg',
      skeletonSrc: null,
      leftLabel: 'Superficial Face & Jaw',
      rightLabel: 'Deep Face & Skull'
    }
  };

  function getDefs() {
    return `
      <defs>
        <filter id="glow-select" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="2.6" flood-color="#f59e0b" flood-opacity="0.82"/>
        </filter>
        <filter id="glow-quiz" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="2.8" flood-color="#38bdf8" flood-opacity="0.88"/>
        </filter>
        <marker id="quiz-arrow-head" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M 1 1 L 11 6 L 1 11 L 3.4 6 Z" fill="#38bdf8" stroke="#08101c" stroke-width="0.7"/>
        </marker>
        <marker id="quiz-arrow-correct" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M 1 1 L 11 6 L 1 11 L 3.4 6 Z" fill="#22c55e" stroke="#052e16" stroke-width="0.7"/>
        </marker>
        <marker id="quiz-arrow-wrong" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M 1 1 L 11 6 L 1 11 L 3.4 6 Z" fill="#f43f5e" stroke="#4c0519" stroke-width="0.7"/>
        </marker>
      </defs>
    `;
  }

  window.Anatoma.ATLAS_PLATES = ATLAS_PLATES;
  window.Anatoma.SKELETON = {
    getDefs: getDefs,
    getPlate: function (view) { return ATLAS_PLATES[view] || ATLAS_PLATES.anterior; }
  };
})();

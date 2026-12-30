window.Anatoma = window.Anatoma || {};

(function () {
  const LAYER_ORDER = { deep: 1, intermediate: 2, superficial: 3 };

  function buildMuscleGroupMarkup(muscleId, def, side) {
    const muscle = window.Anatoma.MUSCLE_BY_ID[muscleId];
    if (!muscle || !def) return '';
    const gradId = def.layer === 'deep'
      ? 'url(#muscle-deep)'
      : def.layer === 'intermediate'
        ? 'url(#muscle-intermediate)'
        : 'url(#muscle-superficial)';
    const fiber = def.fiberPattern ? 'url(#' + def.fiberPattern + ')' : '';

    const parts = def.shapes.map(function (shape) {
      if (shape.type === 'tendon') {
        return '<path class="muscle-tendon" d="' + shape.d + '" fill="url(#tendon-grad)" stroke="#6b6356" stroke-width="0.65" stroke-linejoin="round"/>';
      }
      const belly = '<path class="muscle-belly" d="' + shape.d + '" fill="' + gradId + '" stroke="#3c0e11" stroke-width="0.75" stroke-linejoin="round"/>';
      const striation = fiber
        ? '<path class="muscle-fibers" d="' + shape.d + '" fill="' + fiber + '" pointer-events="none"/>'
        : '';
      return belly + striation;
    }).join('');

    return (
      '<g class="muscle-group" data-muscle-id="' + muscleId + '" data-side="' + side + '" data-layer="' + def.layer + '" data-depth="' + muscle.depthRank + '">' +
      parts +
      '</g>'
    );
  }

  function createRenderer(svgEl, options) {
    const A = window.Anatoma;
    const opts = options || {};
    let currentView = null;

    svgEl.innerHTML = (
      A.SKELETON.getDefs() +
      '<g id="viewport-transform">' +
        '<g id="layer-skeleton"></g>' +
        '<g id="layer-muscles-left"></g>' +
        '<g id="layer-muscles-right" transform="translate(600, 0) scale(-1, 1)"></g>' +
        '<g id="layer-quiz-overlay" pointer-events="none"></g>' +
      '</g>'
    );

    const transformGroup = svgEl.querySelector('#viewport-transform');
    const skeletonLayer = svgEl.querySelector('#layer-skeleton');
    const leftLayer = svgEl.querySelector('#layer-muscles-left');
    const rightLayer = svgEl.querySelector('#layer-muscles-right');
    const quizOverlay = svgEl.querySelector('#layer-quiz-overlay');

    function getPathsForView(view) {
      return view === 'posterior' ? A.PATHS_POSTERIOR : A.PATHS_ANTERIOR;
    }

    function buildView(view) {
      if (currentView === view) return;
      currentView = view;
      skeletonLayer.innerHTML = view === 'posterior'
        ? A.SKELETON.buildPosteriorSkeleton()
        : A.SKELETON.buildAnteriorSkeleton();

      const paths = getPathsForView(view);
      const ids = Object.keys(paths).sort(function (a, b) {
        const la = LAYER_ORDER[paths[a].layer] || 2;
        const lb = LAYER_ORDER[paths[b].layer] || 2;
        return la - lb;
      });

      leftLayer.innerHTML = ids.map(function (id) {
        return buildMuscleGroupMarkup(id, paths[id], 'left');
      }).join('');

      rightLayer.innerHTML = ids.map(function (id) {
        return buildMuscleGroupMarkup(id, paths[id], 'right');
      }).join('');
    }

    function getStackMuscleSet(stackId) {
      const set = new Set();
      if (!stackId || !A.STACKS[stackId]) return set;
      const layers = A.STACKS[stackId].layers;
      for (let i = 0; i < layers.length; i++) {
        for (let j = 0; j < layers[i].muscleIds.length; j++) {
          set.add(layers[i].muscleIds[j]);
        }
      }
      return set;
    }

    function renderQuizArrow(targetMuscleId, quizState) {
      quizOverlay.innerHTML = '';
      if (!targetMuscleId) return;
      const paths = getPathsForView(currentView);
      const def = paths[targetMuscleId];
      if (!def || !def.anchor || !def.arrowFrom) return;

      const ax = def.anchor.x;
      const ay = def.anchor.y;
      const fx = def.arrowFrom.x;
      const fy = def.arrowFrom.y;

      const isCorrect = quizState === 'correct';
      const isWrong = quizState === 'wrong';
      const color = isCorrect ? '#22c55e' : isWrong ? '#f43f5e' : '#38bdf8';
      const marker = isCorrect ? 'url(#quiz-arrow-correct)' : isWrong ? 'url(#quiz-arrow-wrong)' : 'url(#quiz-arrow-head)';
      const badgeText = isCorrect ? '✓' : isWrong ? '✕' : '?';

      // Slight graceful curve so the arrow reads cleanly over contours
      const dx = ax - fx;
      const dy = ay - fy;
      const len = Math.hypot(dx, dy) || 1;
      // Shorten start by badge radius (11) and stop tip just before anchor (5)
      const sx = fx + (dx / len) * 11;
      const sy = fy + (dy / len) * 11;
      const ex = ax - (dx / len) * 5;
      const ey = ay - (dy / len) * 5;
      const mx = (sx + ex) / 2;
      const my = (sy + ey) / 2 - Math.min(8, len * 0.08);

      quizOverlay.innerHTML =
        '<g class="quiz-pointer">' +
          '<circle class="quiz-pulse-ring" cx="' + ax + '" cy="' + ay + '" r="6" fill="none" stroke="' + color + '" stroke-width="2"/>' +
          '<circle cx="' + ax + '" cy="' + ay + '" r="3.2" fill="' + color + '" stroke="#0f172a" stroke-width="1"/>' +
          '<path d="M ' + sx.toFixed(1) + ' ' + sy.toFixed(1) + ' Q ' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1) + '" ' +
            'fill="none" stroke="#0b1120" stroke-width="4.4" stroke-linecap="round" opacity="0.72"/>' +
          '<path d="M ' + sx.toFixed(1) + ' ' + sy.toFixed(1) + ' Q ' + mx.toFixed(1) + ' ' + my.toFixed(1) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1) + '" ' +
            'fill="none" stroke="' + color + '" stroke-width="2.4" stroke-linecap="round" marker-end="' + marker + '"/>' +
          '<circle cx="' + fx + '" cy="' + fy + '" r="10.5" fill="' + color + '" stroke="#0b1120" stroke-width="1.8"/>' +
          '<text x="' + fx + '" y="' + (fy + 4.1) + '" text-anchor="middle" fill="#06121f" font-size="12" font-weight="800" font-family="system-ui, -apple-system, sans-serif">' + badgeText + '</text>' +
        '</g>';
    }

    function updateVisualState(state) {
      buildView(state.view);
      const baseOpacity = typeof state.opacity === 'number' ? state.opacity : 1;
      const groups = svgEl.querySelectorAll('.muscle-group');
      const selectedMuscle = state.selectedMuscleId ? A.MUSCLE_BY_ID[state.selectedMuscleId] : null;
      const isQuiz = state.mode === 'quiz';
      const quizMuscle = isQuiz && state.quizTargetId ? A.MUSCLE_BY_ID[state.quizTargetId] : null;
      const activeStackId = !isQuiz && selectedMuscle && state.peelEnabled && selectedMuscle.stackId ? selectedMuscle.stackId : null;
      const stackSet = activeStackId ? getStackMuscleSet(activeStackId) : null;

      for (let i = 0; i < groups.length; i++) {
        const g = groups[i];
        const id = g.getAttribute('data-muscle-id');
        const side = g.getAttribute('data-side');
        const layer = g.getAttribute('data-layer');
        const depth = parseInt(g.getAttribute('data-depth'), 10) || 1;
        const m = A.MUSCLE_BY_ID[id];

        g.classList.remove('muscle-selected', 'muscle-ghost', 'muscle-stack-peer', 'muscle-quiz-target', 'muscle-hover');
        g.style.pointerEvents = 'auto';
        let op = baseOpacity;

        if (isQuiz) {
          if (quizMuscle) {
            if (side === 'left') {
              if (id === quizMuscle.id) {
                g.classList.add('muscle-quiz-target');
                op = 1;
              } else if (depth < quizMuscle.depthRank) {
                // Expose deeper quiz targets clearly by ghosting covering layers
                g.classList.add('muscle-ghost');
                op = 0.08;
                g.style.pointerEvents = 'none';
              } else if (quizMuscle.stackId && m && m.stackId === quizMuscle.stackId) {
                op = 0.56;
              } else {
                op = 0.34;
              }
            } else {
              // Keep mirrored right side softly contextual
              op = depth < quizMuscle.depthRank ? 0.16 : 0.36;
            }
          } else {
            op = 0.45 * baseOpacity;
          }
          g.style.pointerEvents = 'none';
        } else if (activeStackId && stackSet) {
          // Stacked muscle peeling mode
          if (id === selectedMuscle.id) {
            g.classList.add('muscle-selected');
            op = 1;
          } else if (stackSet.has(id)) {
            if (depth < selectedMuscle.depthRank) {
              g.classList.add('muscle-ghost');
              op = 0.12;
              g.style.pointerEvents = 'none';
            } else {
              g.classList.add('muscle-stack-peer');
              op = Math.max(0.45, 0.72 * baseOpacity);
            }
          } else {
            // Soften non-stack surrounding muscles while still allowing tap-to-switch
            op = Math.max(0.2, 0.34 * baseOpacity);
          }
        } else {
          // Standard Explore Layer Mode
          if (state.layerMode === 'cutaway') {
            if (side === 'right' && layer === 'superficial') {
              g.classList.add('muscle-ghost');
              op = 0.07;
              g.style.pointerEvents = 'none';
            }
          } else if (state.layerMode === 'intermediate') {
            if (layer === 'superficial') {
              g.classList.add('muscle-ghost');
              op = 0.09;
              g.style.pointerEvents = 'none';
            }
          } else if (state.layerMode === 'deep') {
            if (layer === 'superficial' || layer === 'intermediate') {
              g.classList.add('muscle-ghost');
              op = 0.07;
              g.style.pointerEvents = 'none';
            }
          } else if (state.layerMode === 'skeleton') {
            op = 0.05;
            g.style.pointerEvents = 'none';
          }

          if (selectedMuscle && id === selectedMuscle.id) {
            g.classList.add('muscle-selected');
            op = 1;
            g.style.pointerEvents = 'auto';
          }
        }

        if (state.hoveredMuscleId && id === state.hoveredMuscleId && !isQuiz && !g.classList.contains('muscle-ghost')) {
          g.classList.add('muscle-hover');
        }

        g.style.opacity = op.toFixed(3);
      }

      if (isQuiz && state.quizTargetId) {
        renderQuizArrow(state.quizTargetId, state.quizAnswerState);
      } else {
        quizOverlay.innerHTML = '';
      }
    }

    function setHoverMuscle(muscleId, isQuiz) {
      const prev = svgEl.querySelectorAll('.muscle-hover');
      for (let i = 0; i < prev.length; i++) {
        prev[i].classList.remove('muscle-hover');
      }
      if (!muscleId || isQuiz) return;
      const matches = svgEl.querySelectorAll('.muscle-group[data-muscle-id="' + muscleId + '"]');
      for (let j = 0; j < matches.length; j++) {
        if (!matches[j].classList.contains('muscle-ghost')) {
          matches[j].classList.add('muscle-hover');
        }
      }
    }

    function getPathData(view, muscleId) {
      const paths = getPathsForView(view);
      return paths[muscleId] || null;
    }

    buildView(opts.initialView || 'anterior');

    return {
      transformGroup: transformGroup,
      buildView: buildView,
      updateVisualState: updateVisualState,
      setHoverMuscle: setHoverMuscle,
      getPathData: getPathData,
      getCurrentView: function () { return currentView; }
    };
  }

  window.Anatoma.createRenderer = createRenderer;
})();

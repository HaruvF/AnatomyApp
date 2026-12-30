window.Anatoma = window.Anatoma || {};

(function () {
  const LAYER_ORDER = { deep: 1, intermediate: 2, superficial: 3 };

  function getToneGradientId(def) {
    const tone = def && def.tone >= 1 && def.tone <= 6 ? def.tone : 1;
    const suffix = def && def.gradDir === 'h' ? '-h' : '';
    return 'url(#muscle-tone-' + tone + suffix + ')';
  }

  function buildMuscleGroupMarkup(muscleId, def, side) {
    const muscle = window.Anatoma.MUSCLE_BY_ID[muscleId];
    if (!muscle || !def) return '';
    const gradId = getToneGradientId(def);
    const fiber = def.fiberPattern ? 'url(#' + def.fiberPattern + ')' : '';

    const parts = def.shapes.map(function (shape) {
      const ruleAttr = shape.fillRule ? ' fill-rule="' + shape.fillRule + '"' : '';
      if (shape.type === 'tendon') {
        return '<path class="muscle-tendon" d="' + shape.d + '"' + ruleAttr + ' fill="url(#tendon-grad)" stroke="#685e50" stroke-width="0.65" stroke-linejoin="round"/>';
      }
      const belly = '<path class="muscle-belly" d="' + shape.d + '"' + ruleAttr + ' fill="' + gradId + '" stroke="#24080a" stroke-width="1.05" stroke-linejoin="round"/>';
      const striation = fiber
        ? '<path class="muscle-fibers" d="' + shape.d + '"' + ruleAttr + ' fill="' + fiber + '" pointer-events="none"/>'
        : '';
      return belly + striation;
    }).join('');

    return (
      '<g class="muscle-group" data-muscle-id="' + muscleId + '" data-side="' + side + '" data-layer="' + def.layer + '" data-depth="' + muscle.depthRank + '" data-surface="' + (def.surfaceVisible ? '1' : '0') + '" data-cutaway-hide="' + (def.cutawayHide ? '1' : '0') + '">' +
      parts +
      '</g>'
    );
  }

  function shortLabel(name) {
    return String(name || '')
      .replace(/\s*\(.*?\)\s*/g, ' ')
      .trim();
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
        '<g id="layer-labels" pointer-events="none"></g>' +
        '<g id="layer-quiz-overlay" pointer-events="none"></g>' +
      '</g>'
    );

    const transformGroup = svgEl.querySelector('#viewport-transform');
    const skeletonLayer = svgEl.querySelector('#layer-skeleton');
    const leftLayer = svgEl.querySelector('#layer-muscles-left');
    const rightLayer = svgEl.querySelector('#layer-muscles-right');
    const labelsLayer = svgEl.querySelector('#layer-labels');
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

    function renderLabels(visibleIds) {
      labelsLayer.innerHTML = '';
      const paths = getPathsForView(currentView);
      const items = [];
      for (let i = 0; i < visibleIds.length; i++) {
        const id = visibleIds[i];
        const m = A.MUSCLE_BY_ID[id];
        const def = paths[id];
        if (!m || !def || !def.anchor) continue;
        const label = shortLabel(m.name);
        const w = Math.max(30, label.length * 3.15 + 7);
        const x = def.anchor.x;
        const y = def.anchor.y;
        items.push(
          '<g class="atlas-label">' +
            '<rect x="' + (x - w / 2).toFixed(1) + '" y="' + (y - 4.8).toFixed(1) + '" width="' + w.toFixed(1) + '" height="9.2" rx="3" fill="#0b1120" fill-opacity="0.82" stroke="#f8fafc" stroke-opacity="0.28" stroke-width="0.4"/>' +
            '<text x="' + x.toFixed(1) + '" y="' + (y + 1.8).toFixed(1) + '" text-anchor="middle" fill="#f8fafc" font-size="5.2" font-weight="600" font-family="system-ui, -apple-system, sans-serif">' + label.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</text>' +
          '</g>'
        );
      }
      labelsLayer.innerHTML = items.join('');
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

      const dx = ax - fx;
      const dy = ay - fy;
      const len = Math.hypot(dx, dy) || 1;
      const sx = fx + (dx / len) * 9.5;
      const sy = fy + (dy / len) * 9.5;
      const ex = ax - (dx / len) * 4.5;
      const ey = ay - (dy / len) * 4.5;

      // Calm, clinical straight leader arrow (no busy bounce/pulse animation)
      quizOverlay.innerHTML =
        '<g class="quiz-pointer">' +
          '<circle cx="' + ax + '" cy="' + ay + '" r="3.2" fill="' + color + '" stroke="#0b1120" stroke-width="1"/>' +
          '<line x1="' + sx.toFixed(1) + '" y1="' + sy.toFixed(1) + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '" stroke="#0b1120" stroke-width="3.6" stroke-linecap="round" opacity="0.72"/>' +
          '<line x1="' + sx.toFixed(1) + '" y1="' + sy.toFixed(1) + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '" stroke="' + color + '" stroke-width="1.9" stroke-linecap="round" marker-end="' + marker + '"/>' +
          '<circle cx="' + fx + '" cy="' + fy + '" r="9" fill="' + color + '" stroke="#0b1120" stroke-width="1.5"/>' +
          '<text x="' + fx + '" y="' + (fy + 3.6) + '" text-anchor="middle" fill="#06121f" font-size="10.5" font-weight="800" font-family="system-ui, -apple-system, sans-serif">' + badgeText + '</text>' +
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
      const visibleLeftIds = [];

      for (let i = 0; i < groups.length; i++) {
        const g = groups[i];
        const id = g.getAttribute('data-muscle-id');
        const side = g.getAttribute('data-side');
        const layer = g.getAttribute('data-layer');
        const depth = parseInt(g.getAttribute('data-depth'), 10) || 1;
        const isSurfaceVisible = g.getAttribute('data-surface') === '1';
        const isCutawayHide = g.getAttribute('data-cutaway-hide') === '1';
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
                g.classList.add('muscle-ghost');
                op = 0.08;
              } else if (depth > quizMuscle.depthRank) {
                op = quizMuscle.stackId && m && m.stackId === quizMuscle.stackId ? 0.14 : 0;
              } else if (quizMuscle.stackId && m && m.stackId === quizMuscle.stackId) {
                op = 0.65;
              } else if (layer === 'superficial' || isSurfaceVisible) {
                op = 0.42;
              } else {
                op = 0.0;
              }
            } else {
              op = layer === 'superficial' || isSurfaceVisible ? 0.34 : 0;
            }
          } else {
            op = (layer === 'superficial' || isSurfaceVisible) ? 0.5 * baseOpacity : 0;
          }
          g.style.pointerEvents = 'none';
        } else if (activeStackId && stackSet) {
          // Focused Stack Peeling: show selected layer + peers cleanly, ghost covering, hide buried
          if (id === selectedMuscle.id) {
            g.classList.add('muscle-selected');
            op = 1;
          } else if (stackSet.has(id)) {
            if (depth < selectedMuscle.depthRank) {
              g.classList.add('muscle-ghost');
              op = 0.10;
              g.style.pointerEvents = 'none';
            } else if (depth > selectedMuscle.depthRank) {
              op = 0.08;
              g.style.pointerEvents = 'none';
            } else {
              g.classList.add('muscle-stack-peer');
              op = Math.max(0.55, 0.86 * baseOpacity);
            }
          } else {
            if (layer === 'superficial' || isSurfaceVisible) {
              op = Math.max(0.16, 0.24 * baseOpacity);
            } else {
              op = 0;
              g.style.pointerEvents = 'none';
            }
          }
        } else {
          // Global Layer Modes (prevents buried deep muscles bleeding through superficial view!)
          if (state.layerMode === 'cutaway') {
            if (side === 'left') {
              if (layer !== 'superficial' && !isSurfaceVisible) {
                op = 0;
                g.style.pointerEvents = 'none';
              }
            } else {
              // Right side cutaway peels superficial & blocking intermediate muscles cleanly
              if (layer === 'superficial') {
                g.classList.add('muscle-ghost');
                op = 0.06;
                g.style.pointerEvents = 'none';
              } else if (isCutawayHide) {
                op = 0;
                g.style.pointerEvents = 'none';
              }
            }
          } else if (state.layerMode === 'superficial') {
            if (layer !== 'superficial' && !isSurfaceVisible) {
              op = 0;
              g.style.pointerEvents = 'none';
            }
          } else if (state.layerMode === 'intermediate') {
            if (layer === 'superficial') {
              g.classList.add('muscle-ghost');
              op = 0.08;
              g.style.pointerEvents = 'none';
            } else if (layer === 'deep') {
              op = 0.14;
              g.style.pointerEvents = 'none';
            }
          } else if (state.layerMode === 'deep') {
            if (layer === 'superficial' || layer === 'intermediate') {
              g.classList.add('muscle-ghost');
              op = 0.07;
              g.style.pointerEvents = 'none';
            }
          } else if (state.layerMode === 'skeleton') {
            op = 0.04;
            g.style.pointerEvents = 'none';
          }

          if (selectedMuscle && id === selectedMuscle.id) {
            g.classList.add('muscle-selected');
            op = 1;
            g.style.pointerEvents = 'auto';
          }
        }

        if (state.hoveredMuscleId && id === state.hoveredMuscleId && !isQuiz && !g.classList.contains('muscle-ghost') && op > 0.05) {
          g.classList.add('muscle-hover');
        }

        g.style.opacity = op.toFixed(3);
        if (side === 'left' && op >= 0.45 && !g.classList.contains('muscle-ghost')) {
          visibleLeftIds.push(id);
        }
      }

      if (!isQuiz && state.showLabels) {
        renderLabels(visibleLeftIds);
      } else {
        labelsLayer.innerHTML = '';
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
        if (!matches[j].classList.contains('muscle-ghost') && parseFloat(matches[j].style.opacity || '1') > 0.05) {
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

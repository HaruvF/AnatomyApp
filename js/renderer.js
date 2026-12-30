window.Anatoma = window.Anatoma || {};

(function () {
  function shortLabel(name) {
    return String(name || '')
      .replace(/\s*\(.*?\)\s*/g, ' ')
      .trim();
  }

  function escAttr(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  }

  function createRenderer(svgEl, options) {
    const A = window.Anatoma;
    const opts = options || {};
    let currentView = null;

    svgEl.innerHTML = (
      A.SKELETON.getDefs() +
      '<g id="viewport-transform">' +
        '<g id="layer-plates"></g>' +
        '<g id="layer-side-mask" pointer-events="none"></g>' +
        '<g id="layer-muscles"></g>' +
        '<g id="layer-side-headers" pointer-events="none"></g>' +
        '<g id="layer-labels" pointer-events="none"></g>' +
        '<g id="layer-quiz-overlay" pointer-events="none"></g>' +
      '</g>'
    );

    const transformGroup = svgEl.querySelector('#viewport-transform');
    const platesLayer = svgEl.querySelector('#layer-plates');
    const sideMaskLayer = svgEl.querySelector('#layer-side-mask');
    const musclesLayer = svgEl.querySelector('#layer-muscles');
    const sideHeadersLayer = svgEl.querySelector('#layer-side-headers');
    const labelsLayer = svgEl.querySelector('#layer-labels');
    const quizOverlay = svgEl.querySelector('#layer-quiz-overlay');

    function getPathsForView(view) {
      if (view === 'posterior') return A.PATHS_POSTERIOR;
      if (view === 'face') return A.PATHS_FACE;
      return A.PATHS_ANTERIOR;
    }

    function buildView(view) {
      if (currentView === view) return;
      currentView = view;
      const plate = A.SKELETON.getPlate(view);
      svgEl.setAttribute('viewBox', '0 0 ' + plate.width + ' ' + plate.height);

      // Photorealistic skeleton base + split-dissection musculature plate
      platesLayer.innerHTML =
        (plate.skeletonSrc
          ? '<image id="plate-skeleton" href="' + plate.skeletonSrc + '" x="0" y="0" width="' + plate.width + '" height="' + plate.height + '" preserveAspectRatio="xMidYMid meet"/>'
          : '') +
        '<image id="plate-muscles" href="' + plate.muscleSrc + '" x="0" y="0" width="' + plate.width + '" height="' + plate.height + '" preserveAspectRatio="xMidYMid meet"/>' +
        // Subtle midline divider cue
        '<line x1="' + plate.midX + '" y1="16" x2="' + plate.midX + '" y2="' + (plate.height - 16) + '" stroke="#f8fafc" stroke-opacity="0.14" stroke-width="1" stroke-dasharray="5 5" pointer-events="none"/>';

      // Clickable transparent anatomical contours right on top of each real illustrated muscle
      const paths = getPathsForView(view);
      const ids = Object.keys(paths);
      const hitMarkup = ids.map(function (id) {
        const def = paths[id];
        const m = A.MUSCLE_BY_ID[id];
        if (!def || !m) return '';
        const ruleAttr = def.fillRule ? ' fill-rule="' + def.fillRule + '"' : '';
        return (
          '<g class="muscle-group" data-muscle-id="' + id + '" data-side="' + def.side + '" data-layer="' + def.layer + '" data-depth="' + m.depthRank + '">' +
            '<path class="muscle-hit" d="' + def.d + '"' + ruleAttr + '/>' +
          '</g>'
        );
      });

      // On anterior full-body view, tapping the head opens the high-detail Face & Jaw plate
      if (view === 'anterior') {
        hitMarkup.push(
          '<g class="face-portal-group" data-open-face="1">' +
            '<ellipse class="face-portal-hit" cx="400" cy="116" rx="64" ry="78"/>' +
          '</g>'
        );
      }

      musclesLayer.innerHTML = hitMarkup.join('');

      // Clean top split-dissection side captions
      sideHeadersLayer.innerHTML =
        '<g class="split-side-caption">' +
          '<rect x="132" y="12" width="156" height="22" rx="11" fill="#0d121a" fill-opacity="0.72" stroke="#f8fafc" stroke-opacity="0.18" stroke-width="1"/>' +
          '<text x="210" y="27" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700" font-family="system-ui, -apple-system, sans-serif">← ' + escAttr(plate.leftLabel) + '</text>' +
        '</g>' +
        '<g class="split-side-caption">' +
          '<rect x="512" y="12" width="156" height="22" rx="11" fill="#0d121a" fill-opacity="0.72" stroke="#f8fafc" stroke-opacity="0.18" stroke-width="1"/>' +
          '<text x="590" y="27" text-anchor="middle" fill="#e2e8f0" font-size="11.5" font-weight="700" font-family="system-ui, -apple-system, sans-serif">' + escAttr(plate.rightLabel) + ' →</text>' +
        '</g>';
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
      const isFace = currentView === 'face';
      const fontSize = isFace ? 11 : 8.6;
      const pillH = isFace ? 18 : 14;
      const charW = isFace ? 6.2 : 4.8;
      const items = [];
      for (let i = 0; i < visibleIds.length; i++) {
        const id = visibleIds[i];
        const m = A.MUSCLE_BY_ID[id];
        const def = paths[id];
        if (!m || !def || !def.anchor) continue;
        const label = shortLabel(m.name);
        const w = Math.max(44, label.length * charW + 10);
        const x = def.anchor.x;
        const y = def.anchor.y;
        items.push(
          '<g class="atlas-label">' +
            '<rect x="' + (x - w / 2).toFixed(1) + '" y="' + (y - pillH / 2).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + pillH + '" rx="' + (pillH / 2) + '" fill="#080d14" fill-opacity="0.86" stroke="#f8fafc" stroke-opacity="0.32" stroke-width="0.7"/>' +
            '<text x="' + x.toFixed(1) + '" y="' + (y + fontSize * 0.35).toFixed(1) + '" text-anchor="middle" fill="#f8fafc" font-size="' + fontSize + '" font-weight="700" font-family="system-ui, -apple-system, sans-serif">' + escAttr(label) + '</text>' +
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
      const badgeR = currentView === 'face' ? 14 : 11;
      const sx = fx + (dx / len) * (badgeR + 1);
      const sy = fy + (dy / len) * (badgeR + 1);
      const ex = ax - (dx / len) * 6;
      const ey = ay - (dy / len) * 6;

      quizOverlay.innerHTML =
        '<g class="quiz-pointer">' +
          '<circle cx="' + ax + '" cy="' + ay + '" r="4.2" fill="' + color + '" stroke="#08101c" stroke-width="1.4"/>' +
          '<line x1="' + sx.toFixed(1) + '" y1="' + sy.toFixed(1) + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '" stroke="#08101c" stroke-width="4.8" stroke-linecap="round" opacity="0.78"/>' +
          '<line x1="' + sx.toFixed(1) + '" y1="' + sy.toFixed(1) + '" x2="' + ex.toFixed(1) + '" y2="' + ey.toFixed(1) + '" stroke="' + color + '" stroke-width="2.5" stroke-linecap="round" marker-end="' + marker + '"/>' +
          '<circle cx="' + fx + '" cy="' + fy + '" r="' + badgeR + '" fill="' + color + '" stroke="#08101c" stroke-width="2"/>' +
          '<text x="' + fx + '" y="' + (fy + badgeR * 0.36).toFixed(1) + '" text-anchor="middle" fill="#06121f" font-size="' + (badgeR * 1.15).toFixed(1) + '" font-weight="800" font-family="system-ui, -apple-system, sans-serif">' + badgeText + '</text>' +
        '</g>';
    }

    function updateVisualState(state) {
      buildView(state.view);
      const plate = A.SKELETON.getPlate(state.view);
      const musclePlateEl = svgEl.querySelector('#plate-muscles');
      const isQuiz = state.mode === 'quiz';
      const baseOpacity = typeof state.opacity === 'number' ? state.opacity : 1;

      // Crossfade muscles plate smoothly down to matching skeleton
      if (musclePlateEl) {
        if (!isQuiz && state.layerMode === 'skeleton') {
          musclePlateEl.style.opacity = plate.skeletonSrc ? '0' : '0.35';
        } else {
          musclePlateEl.style.opacity = isQuiz ? '1' : baseOpacity.toFixed(3);
        }
      }

      // Optional side-dimming veil for Superficial-only or Deep-only focus
      if (!isQuiz && state.layerMode === 'superficial') {
        sideMaskLayer.innerHTML = '<rect x="' + plate.midX + '" y="0" width="' + (plate.width - plate.midX) + '" height="' + plate.height + '" fill="#0d121a" fill-opacity="0.72"/>';
      } else if (!isQuiz && state.layerMode === 'deep') {
        sideMaskLayer.innerHTML = '<rect x="0" y="0" width="' + plate.midX + '" height="' + plate.height + '" fill="#0d121a" fill-opacity="0.72"/>';
      } else {
        sideMaskLayer.innerHTML = '';
      }

      // Hide side headers only during bones-only view
      sideHeadersLayer.style.opacity = (!isQuiz && state.layerMode === 'skeleton') ? '0' : '1';

      const groups = svgEl.querySelectorAll('.muscle-group');
      const selectedMuscle = state.selectedMuscleId ? A.MUSCLE_BY_ID[state.selectedMuscleId] : null;
      const quizMuscle = isQuiz && state.quizTargetId ? A.MUSCLE_BY_ID[state.quizTargetId] : null;
      const activeStackId = !isQuiz && selectedMuscle && state.peelEnabled && selectedMuscle.stackId ? selectedMuscle.stackId : null;
      const stackSet = activeStackId ? getStackMuscleSet(activeStackId) : null;
      const labelIds = [];

      for (let i = 0; i < groups.length; i++) {
        const g = groups[i];
        const id = g.getAttribute('data-muscle-id');
        const side = g.getAttribute('data-side');

        g.classList.remove('muscle-selected', 'muscle-stack-peer', 'muscle-quiz-target', 'muscle-hover', 'muscle-disabled');
        g.style.pointerEvents = 'auto';

        if (isQuiz) {
          g.classList.add('muscle-disabled');
          g.style.pointerEvents = 'none';
          if (quizMuscle && id === quizMuscle.id) {
            g.classList.add('muscle-quiz-target');
          }
        } else {
          if (state.layerMode === 'skeleton') {
            g.classList.add('muscle-disabled');
            g.style.pointerEvents = 'none';
          } else if (state.layerMode === 'superficial' && side === 'right') {
            g.classList.add('muscle-disabled');
            g.style.pointerEvents = 'none';
          } else if (state.layerMode === 'deep' && side === 'left') {
            g.classList.add('muscle-disabled');
            g.style.pointerEvents = 'none';
          } else {
            labelIds.push(id);
          }

          if (selectedMuscle && id === selectedMuscle.id) {
            g.classList.remove('muscle-disabled');
            g.classList.add('muscle-selected');
            g.style.pointerEvents = 'auto';
          } else if (activeStackId && stackSet && stackSet.has(id)) {
            g.classList.add('muscle-stack-peer');
          }

          if (state.hoveredMuscleId && id === state.hoveredMuscleId && !g.classList.contains('muscle-disabled')) {
            g.classList.add('muscle-hover');
          }
        }
      }

      if (!isQuiz && state.showLabels && state.layerMode !== 'skeleton') {
        renderLabels(labelIds);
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
        if (matches[j].style.pointerEvents !== 'none') {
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

window.Anatoma = window.Anatoma || {};

(function () {
  function init() {
    const A = window.Anatoma;
    const svgEl = document.getElementById('anatomy-svg');
    const panelBody = document.getElementById('panel-body');
    const sidePanel = document.getElementById('side-panel');
    const sheetHandle = document.getElementById('sheet-handle');
    const tooltipEl = document.getElementById('hover-tooltip');
    const musclePopupEl = document.getElementById('muscle-popup');
    const zoomReadout = document.getElementById('zoom-readout');
    const refOpenBtn = document.getElementById('ref-open-btn');
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const regionStrip = document.getElementById('region-strip');
    const opacitySlider = document.getElementById('opacity-slider');
    const labelsToggleBtn = document.getElementById('labels-toggle-btn');
    const layerGroup = document.getElementById('layer-controls');
    const exploreControls = document.getElementById('explore-floating-controls');

    const appState = {
      mode: 'explore',          // 'explore' | 'quiz'
      view: 'anterior',         // 'anterior' | 'posterior' | 'face'
      layerMode: 'split',       // 'split' | 'superficial' | 'deep' | 'skeleton'
      opacity: 1,
      showLabels: false,
      selectedMuscleId: null,
      peelEnabled: true,
      hoveredMuscleId: null,
      quizTargetId: null,
      quizAnswerState: null,    // 'pending' | 'correct' | 'wrong'
      sheetState: 'peek'        // 'peek' | 'half' | 'full' (mobile only)
    };

    // Theme persistence
    const savedTheme = (function () {
      try { return localStorage.getItem('anatoma-theme'); } catch (e) { return null; }
    })();
    if (savedTheme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    }
    function syncThemeIcon() {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      themeToggleBtn.textContent = isLight ? '☾' : '☀';
      themeToggleBtn.title = isLight ? 'Switch to Dark Theme' : 'Switch to Light Theme';
    }
    syncThemeIcon();

    themeToggleBtn.addEventListener('click', function () {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      if (isLight) {
        document.documentElement.removeAttribute('data-theme');
        try { localStorage.setItem('anatoma-theme', 'dark'); } catch (e) {}
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        try { localStorage.setItem('anatoma-theme', 'light'); } catch (e) {}
      }
      syncThemeIcon();
    });

    function setMobileSheet(next) {
      appState.sheetState = next;
      sidePanel.classList.remove('sheet-peek', 'sheet-half', 'sheet-full');
      sidePanel.classList.add('sheet-' + next);
    }
    setMobileSheet('peek');

    function getBottomObstructionPx() {
      if (window.innerWidth >= 900) return 0;
      if (appState.sheetState === 'full') return Math.round(window.innerHeight * 0.72);
      if (appState.sheetState === 'half') return Math.round(window.innerHeight * 0.48);
      if (musclePopupEl && !musclePopupEl.classList.contains('hidden')) {
        return Math.round(window.innerHeight * 0.52);
      }
      return 92;
    }

    const renderer = A.createRenderer(svgEl, { initialView: appState.view });

    const viewport = A.createViewport(svgEl, renderer.transformGroup, {
      getBottomObstructionPx: getBottomObstructionPx,
      onZoomChange: function (s) {
        zoomReadout.textContent = Math.round(s * 100) + '%';
      },
      onTap: function (targetEl) {
        if (appState.mode === 'quiz') return;
        const facePortal = targetEl && targetEl.closest ? targetEl.closest('.face-portal-group') : null;
        if (facePortal) {
          hideMusclePopup();
          switchView('face', true);
          return;
        }
        const group = targetEl && targetEl.closest ? targetEl.closest('.muscle-group') : null;
        if (group) {
          const mid = group.getAttribute('data-muscle-id');
          if (mid) {
            selectMuscle(mid);
            return;
          }
        }
        // Tapping empty background dismisses floating popup
        if (musclePopupEl && !musclePopupEl.classList.contains('hidden')) {
          hideMusclePopup();
        }
      }
    });

    function syncPlateViewBox(view) {
      const plate = A.SKELETON.getPlate(view);
      viewport.setViewBox(plate.width, plate.height);
    }

    function refreshCanvas() {
      syncPlateViewBox(appState.view);
      renderer.updateVisualState(appState);
      syncViewButtons();
      syncLayerButtons();
      refOpenBtn.disabled = appState.mode === 'quiz';
      refOpenBtn.title = appState.mode === 'quiz' ? 'Reference plates hidden during Quiz' : 'View Reference Plates';
      exploreControls.classList.toggle('is-hidden', appState.mode === 'quiz');
    }

    function escHtml(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function hideMusclePopup() {
      if (!musclePopupEl) return;
      musclePopupEl.classList.add('hidden');
      musclePopupEl.innerHTML = '';
    }

    function showMusclePopup(muscle, pathData) {
      if (!musclePopupEl || !muscle || appState.mode === 'quiz') {
        hideMusclePopup();
        return;
      }
      const isNameFuncOnly = muscle.fieldsMode === 'name-function';
      const side = pathData && pathData.side === 'right' ? 'right' : 'left';
      const sideLabel = side === 'right' ? 'Deep (Right)' : 'Superficial (Left)';
      const stack = muscle.stackId && A.STACKS[muscle.stackId] ? A.STACKS[muscle.stackId] : null;

      // Place popup on the opposite side of the tapped muscle on desktop so it never obscures it
      musclePopupEl.classList.remove('pos-left', 'pos-right');
      musclePopupEl.classList.add(side === 'left' ? 'pos-right' : 'pos-left');

      const fieldsHtml = isNameFuncOnly
        ? '<div class="mp-row mp-func"><span class="mp-lbl">Function</span><span class="mp-val">' + escHtml(muscle.function) + '</span></div>'
        : '<div class="mp-row mp-nerve"><span class="mp-lbl">Innervation</span><span class="mp-val">' + escHtml(muscle.innervation) + '</span></div>' +
          '<div class="mp-row"><span class="mp-lbl">Origin</span><span class="mp-val">' + escHtml(muscle.origin) + '</span></div>' +
          '<div class="mp-row"><span class="mp-lbl">Insertion</span><span class="mp-val">' + escHtml(muscle.insertion) + '</span></div>' +
          '<div class="mp-row mp-func"><span class="mp-lbl">Function</span><span class="mp-val">' + escHtml(muscle.function) + '</span></div>';

      musclePopupEl.innerHTML =
        '<div class="mp-header">' +
          '<div class="mp-title-wrap">' +
            '<h3 class="mp-title">' + escHtml(muscle.name) + '</h3>' +
            '<div class="mp-meta">' + escHtml(muscle.compartment) + ' · ' + escHtml(sideLabel) + '</div>' +
          '</div>' +
          '<button type="button" class="mp-close" id="mp-close-btn" aria-label="Close popup">✕</button>' +
        '</div>' +
        '<div class="mp-body">' + fieldsHtml + '</div>' +
        '<div class="mp-footer">' +
          (stack
            ? '<button type="button" class="mp-action-btn" id="mp-stack-btn">Layers (' + stack.layers.length + ')</button>'
            : '') +
          '<button type="button" class="mp-action-btn" id="mp-zoom-btn">Zoom In</button>' +
        '</div>';

      musclePopupEl.classList.remove('hidden');

      const closeBtn = musclePopupEl.querySelector('#mp-close-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          hideMusclePopup();
        });
      }
      const zoomBtn = musclePopupEl.querySelector('#mp-zoom-btn');
      if (zoomBtn) {
        zoomBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          if (pathData && pathData.zoomBox) {
            viewport.zoomToBox(pathData.zoomBox, { maxScale: 4.0 });
          }
        });
      }
      const stackBtn = musclePopupEl.querySelector('#mp-stack-btn');
      if (stackBtn) {
        stackBtn.addEventListener('click', function (e) {
          e.stopPropagation();
          if (window.innerWidth < 900) {
            hideMusclePopup();
            setMobileSheet('half');
          }
          const stackEl = panelBody.querySelector('.stack-explorer');
          if (stackEl && stackEl.scrollIntoView) {
            stackEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      }
    }

    function switchView(nextView, shouldReset) {
      const changed = appState.view !== nextView;
      appState.view = nextView;
      if (changed && appState.selectedMuscleId && !renderer.getPathData(nextView, appState.selectedMuscleId)) {
        appState.selectedMuscleId = null;
        hideMusclePopup();
        if (appState.mode === 'explore') inspector.renderWelcome();
      }
      refreshCanvas();
      if (shouldReset) {
        viewport.resetView();
      }
    }

    function selectMuscle(muscleId, opts) {
      const options = opts || {};
      const muscle = A.MUSCLE_BY_ID[muscleId];
      if (!muscle) return;

      appState.selectedMuscleId = muscleId;
      appState.peelEnabled = true;

      // Ensure active layer mode doesn't hide the clicked muscle
      if (appState.layerMode === 'skeleton') {
        appState.layerMode = 'split';
      }

      if (options.switchView !== false) {
        const hasInCurrent = Boolean(renderer.getPathData(appState.view, muscleId));
        if (!hasInCurrent) {
          appState.view = muscle.primaryView;
        }
      }

      refreshCanvas();
      inspector.renderMuscle(muscle, { peelEnabled: appState.peelEnabled });

      const pData = renderer.getPathData(appState.view, muscleId) || renderer.getPathData(muscle.primaryView, muscleId);
      showMusclePopup(muscle, pData);

      if (!options.keepZoom) {
        if (muscle.stackId && A.STACKS[muscle.stackId] && A.STACKS[muscle.stackId].view === appState.view) {
          viewport.zoomToBox(A.STACKS[muscle.stackId].zoomBox, { maxScale: 3.1 });
        } else if (pData && pData.zoomBox) {
          viewport.zoomToBox(pData.zoomBox, { maxScale: 3.4 });
        }
      }
    }

    function clearSelection() {
      appState.selectedMuscleId = null;
      appState.peelEnabled = true;
      hideMusclePopup();
      refreshCanvas();
      inspector.renderWelcome();
      viewport.resetView();
    }

    const inspector = A.createInspector(panelBody, {
      onSelectMuscle: function (id, opts) {
        selectMuscle(id, opts);
      },
      onSearchJump: function (id) {
        const m = A.MUSCLE_BY_ID[id];
        if (!m) return;
        appState.mode = 'explore';
        appState.view = m.primaryView;
        appState.layerMode = 'split';
        selectMuscle(id, { switchView: false, keepZoom: false });
      },
      onOpenStack: function (stackId) {
        const st = A.STACKS[stackId];
        if (!st) return;
        appState.view = st.view;
        appState.layerMode = 'split';
        const firstId = st.layers[0] && st.layers[0].muscleIds[0];
        if (firstId) {
          selectMuscle(firstId, { switchView: false, keepZoom: true });
        }
        viewport.zoomToBox(st.zoomBox, { maxScale: 3.1 });
      },
      onFocusMuscle: function (id) {
        const m = A.MUSCLE_BY_ID[id];
        if (!m) return;
        const pData = renderer.getPathData(appState.view, id);
        if (pData && pData.zoomBox) {
          viewport.zoomToBox(pData.zoomBox, { maxScale: 4.0 });
        }
      },
      onTogglePeel: function () {
        appState.peelEnabled = !appState.peelEnabled;
        refreshCanvas();
        if (appState.selectedMuscleId) {
          inspector.renderMuscle(A.MUSCLE_BY_ID[appState.selectedMuscleId], { peelEnabled: appState.peelEnabled });
        }
      },
      onClearSelection: clearSelection,
      onHoverMuscle: function (id) {
        renderer.setHoverMuscle(id, appState.mode === 'quiz');
      }
    });

    const quiz = A.QUIZ.createQuizController(panelBody, {
      onQuizQuestion: function (muscle, state) {
        appState.quizTargetId = muscle.id;
        appState.quizAnswerState = state;
        appState.view = muscle.primaryView;
        if (window.innerWidth < 900) {
          setMobileSheet('half');
        }
        refreshCanvas();
        const pData = renderer.getPathData(muscle.primaryView, muscle.id);
        if (pData && pData.zoomBox) {
          viewport.zoomToBox(pData.zoomBox, { maxScale: 4.0, paddingPx: 24 });
        }
      },
      onQuizAnswer: function (muscle, isCorrect) {
        appState.quizAnswerState = isCorrect ? 'correct' : 'wrong';
        refreshCanvas();
      },
      onQuizClear: function () {
        appState.quizTargetId = null;
        appState.quizAnswerState = null;
        refreshCanvas();
        viewport.resetView();
      }
    });

    function switchMode(nextMode) {
      if (appState.mode === nextMode) return;
      appState.mode = nextMode;
      tooltipEl.classList.add('hidden');
      inspector.closeRefModal();

      const modeBtns = document.querySelectorAll('.mode-btn');
      for (let i = 0; i < modeBtns.length; i++) {
        modeBtns[i].classList.toggle('is-active', modeBtns[i].getAttribute('data-mode') === nextMode);
      }

      if (nextMode === 'quiz') {
        appState.selectedMuscleId = null;
        appState.quizTargetId = null;
        appState.quizAnswerState = null;
        hideMusclePopup();
        if (window.innerWidth < 900) setMobileSheet('half');
        refreshCanvas();
        quiz.renderSetup();
      } else {
        appState.quizTargetId = null;
        appState.quizAnswerState = null;
        refreshCanvas();
        inspector.renderWelcome();
        viewport.resetView();
      }
    }

    function syncViewButtons() {
      const btns = document.querySelectorAll('[data-view-btn]');
      for (let i = 0; i < btns.length; i++) {
        btns[i].classList.toggle('is-active', btns[i].getAttribute('data-view-btn') === appState.view);
      }
    }

    function syncLayerButtons() {
      const btns = document.querySelectorAll('[data-layer-btn]');
      for (let i = 0; i < btns.length; i++) {
        btns[i].classList.toggle('is-active', btns[i].getAttribute('data-layer-btn') === appState.layerMode);
      }
    }

    // Region quick-zoom pills
    regionStrip.innerHTML = A.REGIONS.map(function (r) {
      return '<button type="button" class="region-pill" data-region-id="' + r.id + '">' + r.label + '</button>';
    }).join('');
    const regionBtns = regionStrip.querySelectorAll('.region-pill');
    for (let i = 0; i < regionBtns.length; i++) {
      regionBtns[i].addEventListener('click', function () {
        const rid = this.getAttribute('data-region-id');
        const reg = A.REGIONS.find(function (r) { return r.id === rid; });
        if (!reg) return;
        if (rid === 'full-body') {
          if (appState.view === 'face') appState.view = 'anterior';
          appState.selectedMuscleId = null;
          if (appState.mode === 'explore') inspector.renderWelcome();
          refreshCanvas();
          viewport.resetView();
        } else {
          if (reg.defaultView) appState.view = reg.defaultView;
          refreshCanvas();
          viewport.zoomToBox(reg.zoomBox, { maxScale: 3.3 });
        }
      });
    }

    // Mode toggle buttons
    const modeBtns = document.querySelectorAll('.mode-btn');
    for (let i = 0; i < modeBtns.length; i++) {
      modeBtns[i].addEventListener('click', function () {
        switchMode(this.getAttribute('data-mode'));
      });
    }

    // Anterior / Posterior / Face view buttons
    const viewBtns = document.querySelectorAll('[data-view-btn]');
    for (let i = 0; i < viewBtns.length; i++) {
      viewBtns[i].addEventListener('click', function () {
        if (appState.mode === 'quiz' && quiz.isActive()) return;
        switchView(this.getAttribute('data-view-btn'), true);
      });
    }

    // Split / Superficial / Deep / Bones buttons
    const layerBtns = layerGroup.querySelectorAll('[data-layer-btn]');
    for (let i = 0; i < layerBtns.length; i++) {
      layerBtns[i].addEventListener('click', function () {
        appState.layerMode = this.getAttribute('data-layer-btn');
        refreshCanvas();
      });
    }

    opacitySlider.addEventListener('input', function () {
      appState.opacity = parseFloat(this.value) / 100;
      if (appState.layerMode === 'skeleton' && appState.opacity > 0.1) {
        appState.layerMode = 'split';
      }
      refreshCanvas();
    });

    if (labelsToggleBtn) {
      labelsToggleBtn.addEventListener('click', function () {
        appState.showLabels = !appState.showLabels;
        labelsToggleBtn.classList.toggle('is-active', appState.showLabels);
        labelsToggleBtn.setAttribute('aria-pressed', appState.showLabels ? 'true' : 'false');
        refreshCanvas();
      });
    }

    // Zoom toolbar
    document.getElementById('zoom-in-btn').addEventListener('click', function () { viewport.zoomIn(); });
    document.getElementById('zoom-out-btn').addEventListener('click', function () { viewport.zoomOut(); });
    document.getElementById('zoom-reset-btn').addEventListener('click', function () { viewport.resetView(); });

    // Reference modal
    refOpenBtn.addEventListener('click', function () {
      if (appState.mode === 'quiz') return;
      inspector.openRefModal();
    });

    // Mobile sheet handle cycling
    sheetHandle.addEventListener('click', function () {
      if (appState.sheetState === 'peek') setMobileSheet('half');
      else if (appState.sheetState === 'half') setMobileSheet('full');
      else setMobileSheet('peek');
    });

    // Desktop hover tooltip (Explore mode only — strictly hidden in Quiz mode)
    svgEl.addEventListener('pointermove', function (e) {
      if (appState.mode === 'quiz' || e.pointerType === 'touch') {
        tooltipEl.classList.add('hidden');
        return;
      }
      const facePortal = e.target && e.target.closest ? e.target.closest('.face-portal-group') : null;
      if (facePortal) {
        tooltipEl.textContent = 'Face & Jaw — Tap to open high-detail Face Atlas';
        tooltipEl.style.left = (e.clientX + 14) + 'px';
        tooltipEl.style.top = (e.clientY - 10) + 'px';
        tooltipEl.classList.remove('hidden');
        return;
      }
      const group = e.target && e.target.closest ? e.target.closest('.muscle-group') : null;
      if (!group || group.style.pointerEvents === 'none') {
        tooltipEl.classList.add('hidden');
        if (appState.hoveredMuscleId) {
          appState.hoveredMuscleId = null;
          renderer.setHoverMuscle(null, false);
        }
        return;
      }
      const mid = group.getAttribute('data-muscle-id');
      const side = group.getAttribute('data-side');
      const m = A.MUSCLE_BY_ID[mid];
      if (!m) return;
      if (appState.hoveredMuscleId !== mid) {
        appState.hoveredMuscleId = mid;
        renderer.setHoverMuscle(mid, false);
      }
      const sideText = side === 'right' ? 'Deep (Right)' : 'Superficial (Left)';
      tooltipEl.textContent = m.name + ' · ' + sideText;
      tooltipEl.style.left = (e.clientX + 14) + 'px';
      tooltipEl.style.top = (e.clientY - 10) + 'px';
      tooltipEl.classList.remove('hidden');
    });

    svgEl.addEventListener('pointerleave', function () {
      tooltipEl.classList.add('hidden');
      appState.hoveredMuscleId = null;
      renderer.setHoverMuscle(null, false);
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', function (e) {
      if (appState.mode === 'quiz') {
        quiz.handleKeydown(e);
      } else if (e.key === 'Escape') {
        hideMusclePopup();
        inspector.closeRefModal();
      }
    });

    // Initial boot
    refreshCanvas();
    inspector.renderWelcome();
    requestAnimationFrame(function () {
      viewport.resetView(0);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

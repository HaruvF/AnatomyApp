window.Anatoma = window.Anatoma || {};

(function () {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function layerLabel(layer) {
    if (layer === 'superficial') return 'Superficial';
    if (layer === 'intermediate') return 'Intermediate';
    return 'Deep';
  }

  function createInspector(containerEl, callbacks) {
    const A = window.Anatoma;
    const cb = callbacks || {};
    let currentQuery = '';
    let activePlateIndex = 0;
    let plateZoomed = false;

    const modalEl = document.getElementById('ref-modal');
    const modalTabsEl = document.getElementById('ref-tabs');
    const modalImgEl = document.getElementById('ref-image');
    const modalCaptionEl = document.getElementById('ref-caption');
    const modalCloseBtn = document.getElementById('ref-close');
    const modalImgWrap = document.getElementById('ref-image-wrap');

    function renderWelcome() {
      const pdfCount = A.MUSCLES.filter(function (m) { return m.source === 'pdf'; }).length;
      const totalCount = A.MUSCLES.length;
      const stackEntries = Object.keys(A.STACKS).map(function (k) { return A.STACKS[k]; });

      containerEl.innerHTML =
        '<div class="inspector-search-wrap">' +
          '<input id="muscle-search-input" class="search-input" type="search" placeholder="Search ' + totalCount + ' muscles, face, nerves…" value="' + esc(currentQuery) + '" autocomplete="off"/>' +
          '<div id="search-results" class="search-results hidden"></div>' +
        '</div>' +
        '<div class="welcome-card">' +
          '<div class="welcome-eyebrow">Photorealistic Split-Layer Atlas</div>' +
          '<h2 class="welcome-title">Tap any muscle to inspect &amp; compare stacked layers</h2>' +
          '<p class="welcome-text">Explore ' + totalCount + ' muscles across <strong>Anterior</strong>, <strong>Posterior</strong>, and high-detail <strong>Face &amp; Jaw</strong> plates — including all <strong>' + pdfCount + ' lower-extremity muscles</strong> from <em>Muscles 2.pdf</em>.</p>' +
          '<div class="welcome-tips">' +
            '<div class="tip-row"><span class="tip-dot"></span><span><strong>Split Dissection:</strong> Left side shows the Superficial layer; Right side exposes Deep muscles side-by-side.</span></div>' +
            '<div class="tip-row"><span class="tip-dot"></span><span><strong>Muscles ↔ Bones:</strong> Drag the Muscles slider or tap Bones to crossfade smoothly to the skeleton.</span></div>' +
            '<div class="tip-row"><span class="tip-dot"></span><span><strong>Quiz Mode:</strong> Pick any area (e.g. Arm, Lower Extremity, or Face) for arrow spotter questions.</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="section-heading">Explore Stacked Regions</div>' +
        '<div class="stack-quick-grid">' +
          stackEntries.map(function (st) {
            return (
              '<button type="button" class="stack-quick-btn" data-stack-id="' + esc(st.id) + '">' +
                '<span class="stack-quick-name">' + esc(st.name) + '</span>' +
                '<span class="stack-quick-meta">' + st.layers.length + ' layers · ' + (st.view === 'anterior' ? 'Anterior' : 'Posterior') + '</span>' +
              '</button>'
            );
          }).join('') +
        '</div>';

      bindSearch();
      const btns = containerEl.querySelectorAll('.stack-quick-btn');
      for (let i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function () {
          const sid = this.getAttribute('data-stack-id');
          if (cb.onOpenStack) cb.onOpenStack(sid);
        });
      }
    }

    function renderStackExplorer(muscle, peelEnabled) {
      if (!muscle.stackId || !A.STACKS[muscle.stackId]) return '';
      const stack = A.STACKS[muscle.stackId];
      const flatIds = [];
      for (let i = 0; i < stack.layers.length; i++) {
        for (let j = 0; j < stack.layers[i].muscleIds.length; j++) {
          flatIds.push(stack.layers[i].muscleIds[j]);
        }
      }
      const idx = flatIds.indexOf(muscle.id);
      const hasPrev = idx > 0;
      const hasNext = idx !== -1 && idx < flatIds.length - 1;

      const layersHtml = stack.layers.map(function (lyr) {
        const itemsHtml = lyr.muscleIds.map(function (mid) {
          const m = A.MUSCLE_BY_ID[mid];
          if (!m) return '';
          const isCurrent = mid === muscle.id;
          const isCovering = peelEnabled && m.depthRank < muscle.depthRank;
          return (
            '<button type="button" class="stack-muscle-item' +
              (isCurrent ? ' is-selected' : '') +
              (isCovering ? ' is-peeled' : '') +
              '" data-select-muscle="' + esc(mid) + '">' +
              '<div class="stack-item-top">' +
                '<span class="stack-item-name">' + esc(m.name) + '</span>' +
                (isCurrent
                  ? '<span class="stack-state-tag active">Selected</span>'
                  : isCovering
                    ? '<span class="stack-state-tag peeled">Peeled</span>'
                    : '') +
              '</div>' +
              '<div class="stack-item-note">' + esc(m.stackNote || m.compartment) + '</div>' +
            '</button>'
          );
        }).join('');

        return (
          '<div class="stack-layer-group depth-' + esc(lyr.key) + '">' +
            '<div class="stack-layer-label">' +
              '<span class="depth-pip depth-' + esc(lyr.key) + '"></span>' +
              '<span>' + esc(lyr.label) + '</span>' +
            '</div>' +
            '<div class="stack-layer-items">' + itemsHtml + '</div>' +
          '</div>'
        );
      }).join('');

      return (
        '<section class="stack-explorer">' +
          '<div class="stack-header">' +
            '<div>' +
              '<div class="stack-eyebrow">Stacked Muscle Region</div>' +
              '<h3 class="stack-title">' + esc(stack.name) + '</h3>' +
            '</div>' +
            '<button type="button" class="peel-toggle-btn' + (peelEnabled ? ' is-on' : '') + '" id="peel-toggle-btn">' +
              (peelEnabled ? 'Stack Outlines ON' : 'Stack Outlines OFF') +
            '</button>' +
          '</div>' +
          '<p class="stack-summary">' + esc(stack.summary) + '</p>' +
          '<div class="stack-steppers">' +
            '<button type="button" class="stepper-btn" id="step-superficial-btn"' + (hasPrev ? '' : ' disabled') + '>↑ Superficial</button>' +
            '<button type="button" class="stepper-btn" id="step-deep-btn"' + (hasNext ? '' : ' disabled') + '>↓ Deeper Layer</button>' +
          '</div>' +
          '<div class="stack-diagram">' +
            layersHtml +
            '<div class="stack-bone-base">' +
              '<span class="bone-icon">🦴</span>' +
              '<span><strong>Deepest Base:</strong> ' + esc(stack.boneBase) + '</span>' +
            '</div>' +
          '</div>' +
        '</section>'
      );
    }

    function renderMuscle(muscle, opts) {
      if (!muscle) {
        renderWelcome();
        return;
      }
      const peelEnabled = opts ? Boolean(opts.peelEnabled) : true;
      const isNameFuncOnly = muscle.fieldsMode === 'name-function';
      const sourceBadge = muscle.source === 'pdf'
        ? '<span class="badge badge-pdf">Muscles 2 PDF</span>'
        : '<span class="badge badge-ref">Reference Plate</span>';
      const modeBadge = isNameFuncOnly
        ? '<span class="badge badge-nf">Name &amp; Function Only</span>'
        : '';

      const detailsHtml = isNameFuncOnly
        ? '<div class="oinf-grid">' +
            '<div class="oinf-box oinf-func">' +
              '<div class="oinf-label">Function</div>' +
              '<div class="oinf-value">' + esc(muscle.function) + '</div>' +
            '</div>' +
          '</div>'
        : '<div class="oinf-grid">' +
            '<div class="oinf-box">' +
              '<div class="oinf-label">Origin</div>' +
              '<div class="oinf-value">' + esc(muscle.origin) + '</div>' +
            '</div>' +
            '<div class="oinf-box">' +
              '<div class="oinf-label">Insertion</div>' +
              '<div class="oinf-value">' + esc(muscle.insertion) + '</div>' +
            '</div>' +
            '<div class="oinf-box oinf-nerve">' +
              '<div class="oinf-label">Innervation</div>' +
              '<div class="oinf-value">' + esc(muscle.innervation) + '</div>' +
            '</div>' +
            '<div class="oinf-box oinf-func">' +
              '<div class="oinf-label">Function</div>' +
              '<div class="oinf-value">' + esc(muscle.function) + '</div>' +
            '</div>' +
          '</div>' +
          (muscle.clinicalNote
            ? '<div class="clinical-note"><span class="clinical-label">Study Pearl</span>' + esc(muscle.clinicalNote) + '</div>'
            : '');

      containerEl.innerHTML =
        '<div class="inspector-search-wrap">' +
          '<input id="muscle-search-input" class="search-input" type="search" placeholder="Search ' + A.MUSCLES.length + ' muscles, face, nerves…" value="' + esc(currentQuery) + '" autocomplete="off"/>' +
          '<div id="search-results" class="search-results hidden"></div>' +
        '</div>' +
        '<article class="muscle-card">' +
          '<div class="muscle-card-top">' +
            '<button type="button" class="back-link-btn" id="back-overview-btn">← All Regions</button>' +
            '<button type="button" class="focus-muscle-btn" id="focus-muscle-btn">Zoom Here</button>' +
          '</div>' +
          '<h2 class="muscle-name">' + esc(muscle.name) + '</h2>' +
          '<div class="badge-row">' +
            '<span class="badge badge-depth depth-' + esc(muscle.layer) + '">' + esc(layerLabel(muscle.layer)) + '</span>' +
            '<span class="badge badge-comp">' + esc(muscle.compartment) + '</span>' +
            (muscle.group && muscle.group !== muscle.compartment ? '<span class="badge badge-group">' + esc(muscle.group) + '</span>' : '') +
            modeBadge +
            sourceBadge +
          '</div>' +
          detailsHtml +
        '</article>' +
        renderStackExplorer(muscle, peelEnabled);

      bindSearch();

      const backBtn = containerEl.querySelector('#back-overview-btn');
      if (backBtn) {
        backBtn.addEventListener('click', function () {
          if (cb.onClearSelection) cb.onClearSelection();
        });
      }
      const focusBtn = containerEl.querySelector('#focus-muscle-btn');
      if (focusBtn) {
        focusBtn.addEventListener('click', function () {
          if (cb.onFocusMuscle) cb.onFocusMuscle(muscle.id);
        });
      }
      const peelBtn = containerEl.querySelector('#peel-toggle-btn');
      if (peelBtn) {
        peelBtn.addEventListener('click', function () {
          if (cb.onTogglePeel) cb.onTogglePeel();
        });
      }

      if (muscle.stackId && A.STACKS[muscle.stackId]) {
        const flatIds = [];
        const layers = A.STACKS[muscle.stackId].layers;
        for (let i = 0; i < layers.length; i++) {
          for (let j = 0; j < layers[i].muscleIds.length; j++) {
            flatIds.push(layers[i].muscleIds[j]);
          }
        }
        const idx = flatIds.indexOf(muscle.id);
        const prevBtn = containerEl.querySelector('#step-superficial-btn');
        const nextBtn = containerEl.querySelector('#step-deep-btn');
        if (prevBtn && idx > 0) {
          prevBtn.addEventListener('click', function () {
            if (cb.onSelectMuscle) cb.onSelectMuscle(flatIds[idx - 1], { keepZoom: true });
          });
        }
        if (nextBtn && idx !== -1 && idx < flatIds.length - 1) {
          nextBtn.addEventListener('click', function () {
            if (cb.onSelectMuscle) cb.onSelectMuscle(flatIds[idx + 1], { keepZoom: true });
          });
        }
      }

      const items = containerEl.querySelectorAll('.stack-muscle-item');
      for (let i = 0; i < items.length; i++) {
        items[i].addEventListener('click', function () {
          const mid = this.getAttribute('data-select-muscle');
          if (cb.onSelectMuscle) cb.onSelectMuscle(mid, { keepZoom: true });
        });
        items[i].addEventListener('mouseenter', function () {
          if (cb.onHoverMuscle) cb.onHoverMuscle(this.getAttribute('data-select-muscle'));
        });
        items[i].addEventListener('mouseleave', function () {
          if (cb.onHoverMuscle) cb.onHoverMuscle(null);
        });
      }
    }

    function filterMuscles(query) {
      const q = (query || '').trim().toLowerCase();
      if (!q) return [];
      return A.MUSCLES.filter(function (m) {
        const haystack = [
          m.name,
          m.region,
          m.compartment,
          m.group,
          m.innervation,
          m.origin,
          m.insertion,
          m.function,
          m.clinicalNote || ''
        ].join(' ').toLowerCase();
        return haystack.indexOf(q) !== -1;
      }).slice(0, 12);
    }

    function bindSearch() {
      const input = containerEl.querySelector('#muscle-search-input');
      const resultsEl = containerEl.querySelector('#search-results');
      if (!input || !resultsEl) return;

      function updateResults() {
        currentQuery = input.value;
        const matches = filterMuscles(currentQuery);
        if (!currentQuery.trim()) {
          resultsEl.classList.add('hidden');
          resultsEl.innerHTML = '';
          return;
        }
        resultsEl.classList.remove('hidden');
        if (matches.length === 0) {
          resultsEl.innerHTML = '<div class="search-empty">No muscles matched "' + esc(currentQuery) + '"</div>';
          return;
        }
        resultsEl.innerHTML = matches.map(function (m) {
          return (
            '<button type="button" class="search-result-btn" data-muscle-id="' + esc(m.id) + '">' +
              '<span class="sr-name">' + esc(m.name) + '</span>' +
              '<span class="sr-meta">' + esc(m.compartment) + ' · ' + esc(layerLabel(m.layer)) + '</span>' +
            '</button>'
          );
        }).join('');

        const rBtns = resultsEl.querySelectorAll('.search-result-btn');
        for (let i = 0; i < rBtns.length; i++) {
          rBtns[i].addEventListener('click', function () {
            const id = this.getAttribute('data-muscle-id');
            currentQuery = '';
            input.value = '';
            resultsEl.classList.add('hidden');
            if (cb.onSearchJump) cb.onSearchJump(id);
          });
        }
      }

      input.addEventListener('input', updateResults);
      input.addEventListener('focus', updateResults);
    }

    // ── Reference Plates Modal ───────────────────────────────
    function renderRefPlate(index) {
      if (!modalEl || !A.REFERENCE_PLATES.length) return;
      activePlateIndex = Math.max(0, Math.min(A.REFERENCE_PLATES.length - 1, index));
      plateZoomed = false;
      const plate = A.REFERENCE_PLATES[activePlateIndex];
      modalImgEl.src = plate.src;
      modalImgEl.alt = plate.title;
      modalImgEl.classList.remove('is-zoomed');
      modalCaptionEl.textContent = plate.caption;
      modalTabsEl.innerHTML = A.REFERENCE_PLATES.map(function (p, i) {
        return (
          '<button type="button" class="ref-tab-btn' + (i === activePlateIndex ? ' is-active' : '') + '" data-idx="' + i + '">' +
            esc(p.title) +
          '</button>'
        );
      }).join('');
      const tabBtns = modalTabsEl.querySelectorAll('.ref-tab-btn');
      for (let i = 0; i < tabBtns.length; i++) {
        tabBtns[i].addEventListener('click', function () {
          renderRefPlate(parseInt(this.getAttribute('data-idx'), 10));
        });
      }
    }

    function openRefModal() {
      if (!modalEl) return;
      renderRefPlate(activePlateIndex);
      modalEl.classList.remove('hidden');
    }

    function closeRefModal() {
      if (!modalEl) return;
      modalEl.classList.add('hidden');
    }

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener('click', closeRefModal);
    }
    if (modalEl) {
      modalEl.addEventListener('click', function (e) {
        if (e.target === modalEl) closeRefModal();
      });
    }
    if (modalImgWrap && modalImgEl) {
      modalImgEl.addEventListener('click', function () {
        plateZoomed = !plateZoomed;
        modalImgEl.classList.toggle('is-zoomed', plateZoomed);
      });
    }

    return {
      renderWelcome: renderWelcome,
      renderMuscle: renderMuscle,
      openRefModal: openRefModal,
      closeRefModal: closeRefModal
    };
  }

  window.Anatoma.createInspector = createInspector;
})();

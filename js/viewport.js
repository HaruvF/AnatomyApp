window.Anatoma = window.Anatoma || {};

(function () {
  const VIEW_W = 600;
  const VIEW_H = 1200;
  const MIN_SCALE = 0.85;
  const MAX_SCALE = 8.0;

  function createViewport(svgEl, transformGroupEl, options) {
    const opts = options || {};
    let state = { scale: 1, tx: 0, ty: 0 };
    let animId = null;
    const pointers = new Map();
    let dragStart = null;
    let pinchStart = null;
    let movedDuringGesture = false;
    let hadMultiTouch = false;

    function clampScale(s) {
      return Math.max(MIN_SCALE, Math.min(MAX_SCALE, s));
    }

    function getSvgMetrics() {
      const rect = svgEl.getBoundingClientRect();
      const cw = Math.max(1, rect.width);
      const ch = Math.max(1, rect.height);
      const fitScale = Math.min(cw / VIEW_W, ch / VIEW_H);
      const offsetX = (cw - VIEW_W * fitScale) / 2;
      const offsetY = (ch - VIEW_H * fitScale) / 2;
      return { rect: rect, cw: cw, ch: ch, fitScale: fitScale, offsetX: offsetX, offsetY: offsetY };
    }

    function clientToViewBox(clientX, clientY) {
      const m = getSvgMetrics();
      const px = clientX - m.rect.left;
      const py = clientY - m.rect.top;
      return {
        x: (px - m.offsetX) / m.fitScale,
        y: (py - m.offsetY) / m.fitScale
      };
    }

    function clampTranslation(scale, tx, ty) {
      const padX = VIEW_W * 0.48 * scale;
      const padY = VIEW_H * 0.42 * scale;
      const minTx = VIEW_W - VIEW_W * scale - padX;
      const maxTx = padX;
      const minTy = VIEW_H - VIEW_H * scale - padY;
      const maxTy = padY;
      return {
        tx: Math.max(minTx, Math.min(maxTx, tx)),
        ty: Math.max(minTy, Math.min(maxTy, ty))
      };
    }

    function applyTransform() {
      transformGroupEl.setAttribute(
        'transform',
        'translate(' + state.tx.toFixed(2) + ' ' + state.ty.toFixed(2) + ') scale(' + state.scale.toFixed(4) + ')'
      );
      if (opts.onZoomChange) {
        opts.onZoomChange(state.scale);
      }
    }

    function cancelAnimation() {
      if (animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    }

    function animateTo(targetScale, targetTx, targetTy, duration) {
      cancelAnimation();
      const clampedScale = clampScale(targetScale);
      const clamped = clampTranslation(clampedScale, targetTx, targetTy);
      const dur = duration == null ? 380 : duration;

      if (dur <= 0) {
        state = { scale: clampedScale, tx: clamped.tx, ty: clamped.ty };
        applyTransform();
        return;
      }

      const start = { scale: state.scale, tx: state.tx, ty: state.ty };
      const t0 = performance.now();

      function tick(now) {
        const elapsed = now - t0;
        const p = Math.min(1, elapsed / dur);
        const ease = 1 - Math.pow(1 - p, 3);
        state.scale = start.scale + (clampedScale - start.scale) * ease;
        state.tx = start.tx + (clamped.tx - start.tx) * ease;
        state.ty = start.ty + (clamped.ty - start.ty) * ease;
        applyTransform();
        if (p < 1) {
          animId = requestAnimationFrame(tick);
        } else {
          animId = null;
        }
      }
      animId = requestAnimationFrame(tick);
    }

    function zoomAtViewBoxPoint(newScale, vx, vy) {
      cancelAnimation();
      const next = clampScale(newScale);
      const ratio = next / state.scale;
      const rawTx = vx - (vx - state.tx) * ratio;
      const rawTy = vy - (vy - state.ty) * ratio;
      const c = clampTranslation(next, rawTx, rawTy);
      state.scale = next;
      state.tx = c.tx;
      state.ty = c.ty;
      applyTransform();
    }

    function zoomToBox(box, zoomOpts) {
      if (!box) return resetView();
      const zOpts = zoomOpts || {};
      const m = getSvgMetrics();

      // Account for bottom sheet obstruction on mobile viewports (< 900px)
      let visibleTop = 44;
      let visibleBottom = m.ch - 18;
      if (window.innerWidth < 900 && opts.getBottomObstructionPx) {
        const obstruct = opts.getBottomObstructionPx() || 0;
        visibleBottom = Math.max(visibleTop + 140, m.ch - obstruct - 12);
      }

      const padPx = zOpts.paddingPx == null ? 24 : zOpts.paddingPx;
      const availW = Math.max(120, m.cw - padPx * 2);
      const availH = Math.max(120, visibleBottom - visibleTop - padPx * 2);

      const scaleX = availW / (box.w * m.fitScale);
      const scaleY = availH / (box.h * m.fitScale);
      const maxAuto = zOpts.maxScale || 5.2;
      const targetScale = clampScale(Math.min(maxAuto, Math.min(scaleX, scaleY)));

      const boxCx = box.x + box.w / 2;
      const boxCy = box.y + box.h / 2;

      const targetPxX = m.cw / 2;
      const targetPxY = visibleTop + (visibleBottom - visibleTop) / 2;
      const targetVx = (targetPxX - m.offsetX) / m.fitScale;
      const targetVy = (targetPxY - m.offsetY) / m.fitScale;

      const tx = targetVx - boxCx * targetScale;
      const ty = targetVy - boxCy * targetScale;

      animateTo(targetScale, tx, ty, zOpts.duration == null ? 420 : zOpts.duration);
    }

    function resetView(duration) {
      zoomToBox({ x: 60, y: 24, w: 480, h: 1152 }, { maxScale: 1.04, duration: duration == null ? 360 : duration, paddingPx: 14 });
    }

    function zoomIn() {
      const m = getSvgMetrics();
      const center = clientToViewBox(m.rect.left + m.cw / 2, m.rect.top + m.ch / 2);
      const next = clampScale(state.scale * 1.32);
      const ratio = next / state.scale;
      animateTo(next, center.x - (center.x - state.tx) * ratio, center.y - (center.y - state.ty) * ratio, 200);
    }

    function zoomOut() {
      const m = getSvgMetrics();
      const center = clientToViewBox(m.rect.left + m.cw / 2, m.rect.top + m.ch / 2);
      const next = clampScale(state.scale / 1.32);
      const ratio = next / state.scale;
      animateTo(next, center.x - (center.x - state.tx) * ratio, center.y - (center.y - state.ty) * ratio, 200);
    }

    function onWheel(e) {
      e.preventDefault();
      const pt = clientToViewBox(e.clientX, e.clientY);
      const factor = e.deltaY < 0 ? 1.14 : 0.88;
      zoomAtViewBoxPoint(state.scale * factor, pt.x, pt.y);
    }

    function onPointerDown(e) {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
      cancelAnimation();
      try {
        svgEl.setPointerCapture(e.pointerId);
      } catch (err) {
        // Ignore capture errors on synthetic events
      }
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointers.size === 1) {
        dragStart = {
          x: e.clientX,
          y: e.clientY,
          tx: state.tx,
          ty: state.ty
        };
        movedDuringGesture = false;
        hadMultiTouch = false;
      } else if (pointers.size === 2) {
        hadMultiTouch = true;
        movedDuringGesture = true;
        const pts = Array.from(pointers.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        const midX = (pts[0].x + pts[1].x) / 2;
        const midY = (pts[0].y + pts[1].y) / 2;
        const midVb = clientToViewBox(midX, midY);
        pinchStart = {
          dist: dist,
          scale: state.scale,
          worldX: (midVb.x - state.tx) / state.scale,
          worldY: (midVb.y - state.ty) / state.scale
        };
      }
    }

    function onPointerMove(e) {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointers.size === 1 && dragStart && !hadMultiTouch) {
        const dxPx = e.clientX - dragStart.x;
        const dyPx = e.clientY - dragStart.y;
        if (Math.hypot(dxPx, dyPx) > 7) {
          movedDuringGesture = true;
        }
        if (movedDuringGesture) {
          const m = getSvgMetrics();
          const c = clampTranslation(
            state.scale,
            dragStart.tx + dxPx / m.fitScale,
            dragStart.ty + dyPx / m.fitScale
          );
          state.tx = c.tx;
          state.ty = c.ty;
          applyTransform();
        }
      } else if (pointers.size === 2 && pinchStart) {
        const pts = Array.from(pointers.values());
        const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
        const midX = (pts[0].x + pts[1].x) / 2;
        const midY = (pts[0].y + pts[1].y) / 2;
        const midVb = clientToViewBox(midX, midY);
        const nextScale = clampScale(pinchStart.scale * (dist / pinchStart.dist));
        const rawTx = midVb.x - pinchStart.worldX * nextScale;
        const rawTy = midVb.y - pinchStart.worldY * nextScale;
        const c = clampTranslation(nextScale, rawTx, rawTy);
        state.scale = nextScale;
        state.tx = c.tx;
        state.ty = c.ty;
        applyTransform();
      }
    }

    function onPointerUp(e) {
      const wasTap = pointers.size === 1 && !movedDuringGesture && !hadMultiTouch;
      const clientX = e.clientX;
      const clientY = e.clientY;
      pointers.delete(e.pointerId);
      if (pointers.size === 0) {
        dragStart = null;
        pinchStart = null;
        if (wasTap && opts.onTap) {
          opts.onTap(e.target, clientX, clientY);
        }
      } else if (pointers.size === 1) {
        pinchStart = null;
        const remaining = Array.from(pointers.values())[0];
        dragStart = {
          x: remaining.x,
          y: remaining.y,
          tx: state.tx,
          ty: state.ty
        };
      }
    }

    svgEl.addEventListener('wheel', onWheel, { passive: false });
    svgEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    applyTransform();

    return {
      zoomIn: zoomIn,
      zoomOut: zoomOut,
      resetView: resetView,
      zoomToBox: zoomToBox,
      getScale: function () { return state.scale; },
      clientToViewBox: clientToViewBox,
      destroy: function () {
        cancelAnimation();
        svgEl.removeEventListener('wheel', onWheel);
        svgEl.removeEventListener('pointerdown', onPointerDown);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerUp);
      }
    };
  }

  window.Anatoma.createViewport = createViewport;
})();

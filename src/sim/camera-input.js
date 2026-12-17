import { tr } from '../i18n/index.js';
// Orbit deltas are local to a preset. Never change a target or robot pose in
// response to a camera gesture. Coalesce events on slower software renderers.
export function bindCamera(canvas, { rotate, zoom, reset, keyboardOnly = false }) {
  canvas.tabIndex = 0;
  canvas.dataset.interactive = '';
  canvas.setAttribute('aria-description',
    tr('Drag or use the arrow keys to orbit. Use plus and minus to zoom. Home restores the overview.'));
  const fingers = new Map();
  let frame = 0, dx = 0, dy = 0, scale = 0;
  function flush() {
    frame = 0;
    if (dx || dy || scale) markAdjusted(canvas);
    if (dx || dy) rotate(dx, dy);
    if (scale) zoom(scale);
    dx = dy = scale = 0;
  }
  function queue(x, y, amount = 0) {
    dx += x;
    dy += y;
    scale += amount;
    if (!frame) frame = requestAnimationFrame(flush);
  }
  function clear() {
    cancelAnimationFrame(frame);
    frame = dx = dy = scale = 0;
    fingers.clear();
    delete canvas.dataset.adjusted;
  }
  const events = {
    pointerdown(e) {
      if (e.button !== 0 || fingers.size >= 2) return;
      canvas.setPointerCapture(e.pointerId);
      fingers.set(e.pointerId, e);
    },
    pointermove(e) {
      const prev = fingers.get(e.pointerId);
      if (!prev) return;
      fingers.set(e.pointerId, e);
      if (fingers.size === 1) {
        queue((prev.clientX - e.clientX) * .008, (e.clientY - prev.clientY) * .006);
      } else {
        const [a, b] = fingers.values();
        const other = a === e ? b : a;
        const span = point => Math.hypot(point.clientX - other.clientX, point.clientY - other.clientY);
        if (span(prev) > 5 && span(e) > 5) queue(0, 0, Math.log(span(e) / span(prev)) / .16);
      }
    },
    lostpointercapture(e) { fingers.delete(e.pointerId); },
    pointercancel(e) { fingers.delete(e.pointerId); },
    pointerup(e) { fingers.delete(e.pointerId); },
    wheel(e) {
      // Preserve browser zoom and vertical page travel on stacked layouts.
      if (e.ctrlKey || e.metaKey || e.altKey ||
        (matchMedia('(max-width: 960px)').matches && !canvas.closest('.is-expanded') && !canvas.matches(':focus'))) return;
      e.preventDefault();
      const delta = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? canvas.clientHeight : 1);
      queue(0, 0, Math.max(-1, Math.min(1, -delta / 100)));
    },
    keydown(e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      switch (e.key) {
        case 'ArrowLeft': queue(-.13, 0); break;
        case 'ArrowRight': queue(.13, 0); break;
        case 'ArrowUp': queue(0, .09); break;
        case 'ArrowDown': queue(0, -.09); break;
        case '+': case '=': queue(0, 0, 1); break;
        case '-': queue(0, 0, -1); break;
        // Let the renderer see the adjusted flag, even if the user started
        // orbiting from the overview and its preset name hasn't changed.
        case 'Home': reset(); clear(); break;
        default: return;
      }
      e.preventDefault();
    },
  };
  const controller = new AbortController();
  for (const [name, fn] of Object.entries(events)) {
    if (keyboardOnly && name !== 'keydown') continue;
    canvas.addEventListener(name, fn, {passive:false, signal:controller.signal});
  }
  return { clear, dispose() { controller.abort(); clear(); } };
}

export function markAdjusted(canvas) {
  if (!canvas.hasAttribute('data-adjusted')) canvas.dataset.adjusted = '';
}

// Shared by the Z-up factory and Y-up expedition scenes, including their
// software equivalents. Use bounded pitch and optical zoom to avoid clipping
// through the table at the closest setting.
export function presetCamera(canvas, render, reset) {
  let yaw = 0, pitch = 0, zoom = 1;
  const clamp = (value, min, max) => Math.max(min, Math.min(value, max));
  const input = bindCamera(canvas, {
    rotate(x, y) { yaw += x; pitch += y; render(); },
    zoom(delta) { zoom = clamp(zoom * Math.exp(delta * .16), .7, 2.8); render(); },
    reset,
  });
  return {
    angles(azimuth, elevation, minPitch, limit = Infinity) {
      yaw = clamp(yaw, -limit, limit);
      pitch = clamp(pitch, minPitch - elevation, Math.PI / 2 - elevation);
      return [azimuth + yaw, elevation + pitch];
    },
    get zoom() { return zoom; },
    reset() { input.clear(); yaw = pitch = 0; zoom = 1; },
    dispose: input.dispose,
  };
}

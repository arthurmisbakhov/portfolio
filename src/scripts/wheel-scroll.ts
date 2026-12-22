export {};

const enabled = matchMedia('(any-pointer: fine) and (prefers-reduced-motion: no-preference)');
let frame = 0;
let target = 0;
let position = 0;
let lastTime = 0;
let nativeUntil = 0;

function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
}

// WheelEvent has no device type. Prefer discrete steps and leave an entire
// precision gesture native, even if one of its deltas looks like a notch.
function isNotch(event: WheelEvent) {
  const amount = Math.abs(event.deltaY);
  if (event.deltaX || !amount) return false;
  if (event.deltaMode === WheelEvent.DOM_DELTA_LINE) return Number.isInteger(amount);
  if (event.deltaMode !== WheelEvent.DOM_DELTA_PIXEL) return false;
  const ticks = Math.abs((event as WheelEvent & { wheelDeltaY?: number }).wheelDeltaY ?? 0);
  // Some browsers report precision scrolling as exactly three ticks per pixel.
  if (ticks === amount * 3) return false;
  if (ticks && ticks % 120 === 0) return true;
  return amount % 100 === 0 || amount % 120 === 0;
}

function advance(time: number) {
  frame = 0;
  if (Math.abs(scrollY - position) > 1 || document.documentElement.hasAttribute('data-summary-scroll-locked')) return;
  const remaining = target - position;
  const elapsed = Math.max(0, time - lastTime);
  lastTime = time;
  position += Math.abs(remaining) < 1 ? remaining : remaining * (1 - Math.exp(-elapsed / 85));
  window.scrollTo({ top: position, behavior: 'instant' });
  if (position !== target) frame = requestAnimationFrame(advance);
}

function onWheel(event: WheelEvent) {
  const now = performance.now();
  if (!isNotch(event)) nativeUntil = now + 250;
  if (now < nativeUntil || event.defaultPrevented || !event.cancelable ||
      event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
      document.documentElement.hasAttribute('data-summary-scroll-locked') ||
      (event.target instanceof Element && event.target.closest('[data-assistant], textarea, select'))) {
    stop();
    return;
  }

  const delta = event.deltaY * (event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 40 : 1);
  if (!frame || (target - scrollY) * delta < 0) {
    target = position = scrollY;
    lastTime = now;
  }
  const max = document.documentElement.scrollHeight - innerHeight;
  target = Math.min(max, Math.max(0, target + delta));
  if (target === scrollY && !frame) return;
  event.preventDefault();
  if (!frame) frame = requestAnimationFrame(advance);
}

function configure() {
  stop();
  if (enabled.matches) window.addEventListener('wheel', onWheel, { passive: false });
  else window.removeEventListener('wheel', onWheel);
}

enabled.addEventListener('change', configure);
window.addEventListener('pointerdown', stop, true);
window.addEventListener('keydown', stop, true);
window.addEventListener('pagehide', stop);
document.addEventListener('portfolio:language', stop);
configure();

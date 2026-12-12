document.querySelectorAll<HTMLElement>('[data-work-carousel]').forEach(section => {
  const rail = section.querySelector<HTMLElement>('[data-work-rail]');
  if (!rail) return;
  const slides = Array.from(rail.querySelectorAll<HTMLElement>('[data-work-slide]'));
  const status = section.querySelector<HTMLElement>('[data-work-status]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let positions: number[] = [];
  let active = 0;
  let frame = 0;
  let scrollFrame = 0;
  let pointer: { id: number; x: number; y: number; scroll: number; lastX: number; time: number; velocity: number; dragging: boolean } | undefined;

  const nearest = (position: number) => positions.reduce((best, value, index) =>
    Math.abs(value - position) < Math.abs(positions[best] - position) ? index : best, 0);

  const updateCurrent = () => {
    scrollFrame = 0;
    const scroll = rail.scrollLeft;
    active = nearest(scroll);
    slides.forEach((slide, index) => {
      const target = positions[index];
      // Scale the visual card, keeping the slide's snap geometry unchanged.
      const neighbor = positions[index + (scroll < target ? -1 : 1)];
      const distance = Math.abs(neighbor === undefined ? positions[1] - positions[0] : neighbor - target);
      const progress = Math.min(1, Math.abs(scroll - target) / Math.max(1, distance));
      const scale = reducedMotion.matches ? (index === active ? 1 : 0.9) : 1 - progress * 0.1;
      slide.style.setProperty('--work-scale', scale.toFixed(5));
    });
  };
  const announce = () => {
    updateCurrent();
    if (status) status.textContent = `${status.dataset.label} ${active + 1} / ${slides.length}`;
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };
  const settle = () => {
    frame = 0;
    delete rail.dataset.freeScroll;
    announce();
  };
  const goTo = (index: number, velocity = 0) => {
    stop();
    const target = positions[Math.max(0, Math.min(slides.length - 1, index))];
    const from = rail.scrollLeft;
    rail.dataset.freeScroll = '';
    if (reducedMotion.matches || Math.abs(target - from) < 1) {
      rail.scrollLeft = target;
      settle();
      return;
    }
    const start = performance.now();
    // Ease out with the release speed, then land exactly on a card edge.
    const distance = target - from;
    const duration = Math.max(280, Math.min(650, Math.abs(distance) * 0.45 + 220));
    const tangent = Math.max(0, Math.min(3, velocity * duration / distance));
    const tick = (time: number) => {
      const t = Math.min(1, (time - start) / duration);
      const eased = (tangent - 2) * t ** 3 + (3 - 2 * tangent) * t ** 2 + tangent * t;
      rail.scrollLeft = from + distance * eased;
      if (t < 1) frame = requestAnimationFrame(tick);
      else settle();
    };
    frame = requestAnimationFrame(tick);
  };
  const release = (event?: PointerEvent, cancelled = false) => {
    if (!pointer || (event && event.pointerId !== pointer.id)) return;
    const released = pointer;
    pointer = undefined;
    delete rail.dataset.dragging;
    if (rail.hasPointerCapture(released.id)) rail.releasePointerCapture(released.id);
    if (!released.dragging) {
      if (rail.hasAttribute('data-free-scroll')) goTo(nearest(rail.scrollLeft));
      return;
    }
    // A pause before release should not produce a fling.
    const velocity = cancelled || performance.now() - released.time > 100 ? 0 : released.velocity;
    const projected = rail.scrollLeft + velocity * 180;
    goTo(nearest(projected), velocity);
  };

  const dragSurfaces = [rail, ...section.querySelectorAll<HTMLElement>('[data-work-drag-surface]')];
  dragSurfaces.forEach(surface => {
    surface.addEventListener('pointerdown', event => {
      // Touch keeps native momentum, scroll snapping, vertical page scroll, and pinch zoom.
      if ((event.pointerType === 'touch' && surface === rail) || event.button !== 0) return;
      stop();
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, scroll: rail.scrollLeft, lastX: event.clientX, time: performance.now(), velocity: 0, dragging: false };
    });
    surface.addEventListener('pointermove', event => {
      if (!pointer || event.pointerId !== pointer.id) return;
      const dx = event.clientX - pointer.x;
      if (!pointer.dragging) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(event.clientY - pointer.y)) return;
        pointer.dragging = true;
        rail.dataset.dragging = '';
        rail.dataset.freeScroll = '';
        rail.setPointerCapture(event.pointerId);
        rail.focus({ preventScroll: true });
      }
      event.preventDefault();
      const now = performance.now();
      const dt = Math.max(1, now - pointer.time);
      const instantaneous = (pointer.lastX - event.clientX) / dt;
      pointer.velocity = dt > 100 ? instantaneous : pointer.velocity * 0.35 + instantaneous * 0.65;
      pointer.lastX = event.clientX;
      pointer.time = now;
      rail.scrollLeft = pointer.scroll - dx;
    });
    surface.addEventListener('pointerup', event => release(event));
    surface.addEventListener('pointercancel', event => release(event, true));
    surface.addEventListener('lostpointercapture', event => release(event, true));
    surface.addEventListener('pointerleave', event => { if (pointer && !pointer.dragging) release(event, true); });
  });
  rail.addEventListener('dragstart', event => event.preventDefault());
  rail.addEventListener('wheel', () => { stop(); delete rail.dataset.freeScroll; }, { passive: true });
  rail.addEventListener('touchstart', () => { stop(); delete rail.dataset.freeScroll; }, { passive: true });
  rail.addEventListener('scroll', () => {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateCurrent);
  }, { passive: true });
  rail.addEventListener('scrollend', () => { if (!frame && !pointer) announce(); });
  rail.addEventListener('keydown', event => {
    const next = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: slides.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    goTo(next);
  });
  window.addEventListener('blur', () => release(undefined, true));
  reducedMotion.addEventListener('change', () => {
    if (frame) goTo(nearest(rail.scrollLeft));
    else updateCurrent();
  });
  new ResizeObserver(() => {
    release(undefined, true);
    stop();
    const gutter = parseFloat(getComputedStyle(rail).paddingLeft);
    const left = rail.getBoundingClientRect().left;
    positions = slides.map((slide, index) => {
      const rect = slide.getBoundingClientRect();
      const start = rect.left - left + rail.scrollLeft;
      return Math.max(0, index === 0 ? start - gutter : start + rect.width / 2 - rail.clientWidth / 2);
    });
    rail.dataset.freeScroll = '';
    rail.scrollLeft = positions[active];
    delete rail.dataset.freeScroll;
    updateCurrent();
  }).observe(rail);
});

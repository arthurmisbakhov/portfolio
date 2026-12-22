const nav = document.querySelector<HTMLElement>('[data-bottom-nav]');
const popup = document.querySelector<HTMLElement>('#summary-popup');
const summary = nav?.querySelector<HTMLButtonElement>('[popovertarget="summary-popup"]');
const summaryTriggers = document.querySelectorAll<HTMLButtonElement>('[data-summary-trigger]');
const hero = document.querySelector<HTMLElement>('.hero');

if (nav && popup && summary) {
  const items = Array.from(nav.querySelectorAll<HTMLAnchorElement>('[data-nav-section]'));
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let lockedScroll: { x: number; y: number } | undefined;

  function updateNavVisibility(open: boolean) {
    // Reveal the navigation once the collage is near the top of the viewport.
    const visible = open || !hero || hero.getBoundingClientRect().bottom <= 64;
    nav!.toggleAttribute('data-visible', visible);
    nav!.inert = !visible;
  }

  function setScrollLocked(locked: boolean) {
    const root = document.documentElement;
    if (locked && !lockedScroll) {
      lockedScroll = { x: window.scrollX, y: window.scrollY };
      // Stop any smooth scroll before fixing the page at its current position.
      window.scrollTo({ left: lockedScroll.x, top: lockedScroll.y, behavior: 'instant' });
      root.style.setProperty('--summary-scroll-top', `${-lockedScroll.y}px`);
      root.setAttribute('data-summary-scroll-locked', '');
    } else if (!locked && lockedScroll) {
      const { x, y } = lockedScroll;
      root.removeAttribute('data-summary-scroll-locked');
      root.style.removeProperty('--summary-scroll-top');
      lockedScroll = undefined;
      window.scrollTo({ left: x, top: y, behavior: 'instant' });
    }
  }

  function update() {
    frame = 0;
    if (!nav || !popup || !summary) return;

    let active: HTMLElement | undefined;
    // The section becomes current once its start reaches the upper third.
    // Resolve targets afresh so a future #about section works without a nav change.
    const activationLine = window.innerHeight * 0.33;
    const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    for (const item of items) {
      const target = document.getElementById(item.dataset.navSection!);
      item.setAttribute('aria-disabled', String(!target));
      if (!target) continue;
      const top = target.getBoundingClientRect().top;
      // The short footer cannot reach the upper third in a tall viewport.
      if (top <= activationLine || (item.dataset.navSection === 'contact' && atPageEnd && top < window.innerHeight)) active = item;
    }

    const open = popup.matches(':popover-open');
    updateNavVisibility(open);
    if (open) active = summary;
    summaryTriggers.forEach(trigger => trigger.setAttribute('aria-expanded', String(open)));

    for (const item of items) {
      if (item === active) item.setAttribute('aria-current', 'location');
      else item.removeAttribute('aria-current');
    }

    const navRect = nav.getBoundingClientRect();

    if (active === summary) {
      nav.dataset.active = 'summary';
    } else if (active) {
      const rect = active.getBoundingClientRect();
      nav.style.setProperty('--active-x', `${rect.left - navRect.left}px`);
      nav.style.setProperty('--active-width', `${rect.width}px`);
      nav.dataset.active = active.dataset.navSection;
    } else {
      delete nav.dataset.active;
    }
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  for (const item of items) {
    item.addEventListener('click', (event) => {
      event.preventDefault();
      const target = document.getElementById(item.dataset.navSection!);
      if (!target) return;
      if (popup.matches(':popover-open')) popup.hidePopover();
      target.scrollIntoView({ behavior: reducedMotion.matches ? 'instant' : 'smooth', block: 'start' });
    });
  }

  popup.addEventListener('beforetoggle', (event) => {
    const open = (event as ToggleEvent).newState === 'open';
    setScrollLocked(open);
    updateNavVisibility(open);
    scheduleUpdate();
  });
  popup.addEventListener('toggle', () => {
    setScrollLocked(popup.matches(':popover-open'));
    scheduleUpdate();
  });
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  document.addEventListener('portfolio:language', scheduleUpdate);
  window.addEventListener('resize', scheduleUpdate);
  const resizeObserver = new ResizeObserver(scheduleUpdate);
  resizeObserver.observe(nav);
  resizeObserver.observe(document.querySelector('main')!);
  document.fonts.ready.then(scheduleUpdate);
  update();
}

import('./summary-glow').then(({ initSummaryGlow }) => initSummaryGlow());

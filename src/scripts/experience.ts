const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll<HTMLElement>('[data-experience]').forEach(job => {
  const button = job.querySelector<HTMLButtonElement>('[data-experience-toggle]');
  const label = job.querySelector<HTMLElement>('[data-experience-label]');
  const details = job.querySelector<HTMLElement>('[data-experience-details]');
  const preview = job.querySelector<HTMLElement>('[data-experience-preview]');
  const full = job.querySelector<HTMLElement>('[data-experience-full]');
  if (!button || !label || !details || !preview || !full) return;

  let animation: Animation | undefined;

  function setExpanded(expanded: boolean, animate = false) {
    const previousHeight = details!.getBoundingClientRect().height;
    animation?.cancel();
    job.dataset.expanded = String(expanded);
    button!.setAttribute('aria-expanded', String(expanded));
    label!.textContent = expanded ? button!.dataset.collapseLabel! : button!.dataset.expandLabel!;
    full!.hidden = !expanded;
    preview!.hidden = expanded;

    if (animate && !reducedMotion.matches) {
      animation = details!.animate([
        { height: `${previousHeight}px`, overflow: 'hidden' },
        { height: `${details!.getBoundingClientRect().height}px`, overflow: 'hidden' },
      ], { duration: 240, easing: 'cubic-bezier(.22, 1, .36, 1)' });
    }
  }

  document.addEventListener('portfolio:language', () => {
    label.textContent = job.dataset.expanded === 'true' ? button.dataset.collapseLabel! : button.dataset.expandLabel!;
  });
  setExpanded(false);
  button.hidden = false;
  button.addEventListener('click', () => setExpanded(button.getAttribute('aria-expanded') !== 'true', true));
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) animation?.cancel(); });
  window.addEventListener('resize', () => animation?.cancel(), { passive: true });
});

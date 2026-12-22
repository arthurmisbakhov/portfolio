export {};

const nav = document.querySelector<HTMLElement>('[data-case-nav]');

if (nav) {
  const desktop = window.matchMedia('(min-width: 1280px)');
  const footer = document.querySelector<HTMLElement>('[data-footer]');
  const getSections = () => Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
    .flatMap(link => {
      const target = document.getElementById(link.hash.slice(1));
      return target ? [{ link, target }] : [];
    });
  let sections = getSections();
  let frame = 0;
  let activeLink: HTMLAnchorElement | undefined;

  const update = () => {
    frame = 0;
    const footerVisible = footer && footer.getBoundingClientRect().top < window.innerHeight;
    const visible = desktop.matches && window.scrollY > 80 && !footerVisible;
    nav.toggleAttribute('data-visible', visible);
    nav.inert = !visible;
    if (!visible) return;

    const offset = Math.min(window.innerHeight * 0.25, 200);
    let active = sections[0];
    for (const section of sections) {
      if (section.target.getBoundingClientRect().top > offset) break;
      active = section;
    }

    if (active && active.link !== activeLink) {
      activeLink?.removeAttribute('aria-current');
      active.link.setAttribute('aria-current', 'location');
      activeLink = active.link;
    }
  };

  const scheduleUpdate = () => {
    if (!frame) frame = window.requestAnimationFrame(update);
  };

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  document.addEventListener('portfolio:language', () => {
    sections = getSections();
    scheduleUpdate();
  });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('pageshow', scheduleUpdate);
  desktop.addEventListener('change', scheduleUpdate);
  update();
}

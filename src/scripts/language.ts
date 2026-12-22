export {};

const root = document.documentElement;
const links = document.querySelectorAll<HTMLAnchorElement>('.header__languages a');
const alternate = Array.from(links).find(link => link.lang !== root.lang);

// Only exchange marked content and attributes. Keep live controls, media and listeners.
function bindings(page: Document) {
  return Array.from(page.querySelectorAll(
    'head title, head meta[name="description"], head meta[property], head meta[name^="twitter:"], ' +
    'head link[rel="canonical"], head link[rel="manifest"], [data-i18n]',
  ), element => {
    const fields = element.getAttribute('data-i18n') ??
      (element.matches('meta') ? 'content' : element.matches('link') ? 'href' : 'children');
    return {
      element,
      fields: fields.split(' '),
    };
  });
}

async function prepare(link: HTMLAnchorElement) {
  const response = await fetch(link.href, { redirect: 'error' });
  if (!response.ok) return;
  const page = new DOMParser().parseFromString(await response.text(), 'text/html');
  if (page.documentElement.lang !== link.lang) return;

  const current = bindings(document);
  const other = bindings(page);
  // A deployment between requests can change the markup. Fall back to the real link.
  if (current.length !== other.length || current.some(({element, fields}, i) =>
    element.tagName !== other[i].element.tagName || fields.join() !== other[i].fields.join()
  )) return;

  return current.map(({element, fields}, i) => {
    const translated = other[i].element;
    return () => {
      for (const field of fields) {
        if (field === 'children') {
          const a = element instanceof HTMLTemplateElement ? element.content : element;
          const b = translated instanceof HTMLTemplateElement ? translated.content : translated;
          const previous = Array.from(a.childNodes);
          a.replaceChildren(...b.childNodes);
          b.replaceChildren(...previous);
        } else {
          const previous = element.getAttribute(field);
          const next = translated.getAttribute(field);
          if (next === null) element.removeAttribute(field);
          else element.setAttribute(field, next);
          if (previous === null) translated.removeAttribute(field);
          else translated.setAttribute(field, previous);
        }
      }
    };
  });
}

function readingPosition() {
  if (scrollY <= 1) return () => window.scrollTo({ top: 0, behavior: 'instant' });
  if (scrollY + innerHeight >= root.scrollHeight - 1) return () => window.scrollTo({ top: root.scrollHeight, behavior: 'instant' });
  const line = innerHeight * 0.35;
  const blocks = document.querySelectorAll('main > section, article figure, .searadar-story__copy, .searadar-story__goal, .about__intro, [data-experience], footer');
  let anchor = blocks[0];
  for (const block of blocks) {
    if (block.getBoundingClientRect().top > line) break;
    anchor = block;
  }
  const before = anchor.getBoundingClientRect();
  const fraction = Math.min(1, Math.max(0, (line - before.top) / before.height));
  return () => {
    const after = anchor.getBoundingClientRect();
    window.scrollBy({ top: after.top - before.top + fraction * (after.height - before.height), behavior: 'instant' });
  };
}

if (alternate) {
  const ready = prepare(alternate).catch(() => undefined);
  let request = 0;
  async function change(link: HTMLAnchorElement) {
    const id = ++request;
    try { localStorage.setItem('portfolio-lang', link.lang); } catch {}
    if (root.lang === link.lang) return;
    const swaps = await ready;
    if (id !== request) return;
    const url = new URL(location.href);
    url.pathname = link.pathname;
    if (!swaps) return location.assign(url);

    const restore = readingPosition();
    history.replaceState(history.state, '', url);
    root.lang = link.lang;
    for (const swap of swaps) swap();
    document.dispatchEvent(new Event('portfolio:language'));
    restore();
  }

  links.forEach(link => link.addEventListener('click', event => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    void change(link);
  }));
  window.addEventListener('popstate', () => {
    const target = Array.from(links).find(link => link.pathname === location.pathname);
    if (target && target.lang !== root.lang) void change(target);
  });
}

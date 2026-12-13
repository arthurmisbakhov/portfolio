const popup = document.querySelector<HTMLElement>('[data-assistant]');
const input = popup?.querySelector<HTMLTextAreaElement>('[data-assistant-input]');
const form = popup?.querySelector<HTMLFormElement>('[data-assistant-form]');
const send = form?.querySelector<HTMLButtonElement>('button[type="submit"]');
const conversation = popup?.querySelector<HTMLElement>('[data-assistant-conversation]');
const messages = popup?.querySelector<HTMLElement>('[data-assistant-messages]');
const suggestions = popup?.querySelector<HTMLElement>('[data-assistant-suggestions]');
const status = popup?.querySelector<HTMLElement>('[data-assistant-status]');

if (popup && input && form && send && conversation && messages && suggestions && status) {
  const root = document.documentElement;
  const viewport = window.visualViewport;
  let viewportFrame = 0;

  function resizeInput() {
    if (!input || !send) return;
    // Measure at the current width, including unbroken words and pasted newlines.
    input.style.height = '0px';
    const maxHeight = Math.min(160, (viewport?.height ?? window.innerHeight) * .25);
    const minHeight = Math.ceil(parseFloat(getComputedStyle(input).lineHeight) + 16);
    const height = Math.max(minHeight, Math.min(input.scrollHeight, maxHeight));
    input.style.height = `${height}px`;
    input.style.overflowY = input.scrollHeight > height ? 'auto' : 'hidden';
    send.disabled = !input.value.trim();
  }

  function updateViewport() {
    viewportFrame = 0;
    if (!popup?.matches(':popover-open')) return;
    const height = viewport?.height ?? window.innerHeight;
    const top = viewport?.offsetTop ?? 0;
    root.style.setProperty('--assistant-viewport-height', `${height}px`);
    root.style.setProperty('--assistant-viewport-top', `${top}px`);
    root.style.setProperty('--assistant-keyboard-offset', `${Math.max(0, window.innerHeight - height - top)}px`);
    resizeInput();
  }

  function scheduleViewport() {
    if (!viewportFrame) viewportFrame = requestAnimationFrame(updateViewport);
  }

  function submitMessage() {
    if (!input || !messages || !suggestions || !status || !conversation) return;
    const text = input.value.trim();
    if (!text) return;
    const message = document.createElement('p');
    message.className = 'assistant__message';
    message.textContent = text;
    messages.append(message);
    suggestions.hidden = true;
    status.hidden = false;
    input.value = '';
    resizeInput();
    conversation.scrollTop = conversation.scrollHeight;
    // No simulated AI replies: the frontend keeps messages locally until a model is connected.
  }

  input.addEventListener('input', resizeInput);
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      form.requestSubmit();
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    submitMessage();
  });
  suggestions.querySelectorAll<HTMLButtonElement>('[data-assistant-question]').forEach(button => {
    button.addEventListener('click', () => {
      input.value = button.textContent?.trim() ?? '';
      resizeInput();
      input.focus({ preventScroll: true });
      input.setSelectionRange(input.value.length, input.value.length);
    });
  });
  popup.addEventListener('toggle', () => {
    if (popup.matches(':popover-open')) {
      updateViewport();
      // Avoid opening the software keyboard before the visitor chooses to type.
      if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) input.focus({ preventScroll: true });
    } else {
      root.style.removeProperty('--assistant-viewport-height');
      root.style.removeProperty('--assistant-viewport-top');
      root.style.removeProperty('--assistant-keyboard-offset');
    }
  });
  viewport?.addEventListener('resize', scheduleViewport);
  viewport?.addEventListener('scroll', scheduleViewport);
  window.addEventListener('resize', scheduleViewport);
  new ResizeObserver(() => { if (popup.matches(':popover-open')) resizeInput(); }).observe(form);
}

export {};

import { mobileExperience, portfolioExcerpt } from '../content/assistant';
import { ask, remember } from './assistant-chat';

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
  let busy = false;
  const unavailable = status.textContent;

  function resizeInput() {
    if (!input || !send) return;
    // Measure at the current width, including unbroken words and pasted newlines.
    input.style.height = '0px';
    const maxHeight = Math.min(160, (viewport?.height ?? window.innerHeight) * .25);
    const minHeight = Math.ceil(parseFloat(getComputedStyle(input).lineHeight) + 16);
    const height = Math.max(minHeight, Math.min(input.scrollHeight, maxHeight));
    input.style.height = `${height}px`;
    input.style.overflowY = input.scrollHeight > height ? 'auto' : 'hidden';
    send.disabled = busy || !input.value.trim();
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

  const questions = suggestions.querySelectorAll<HTMLButtonElement>('[data-assistant-question]');

  async function submitMessage(question?: HTMLButtonElement) {
    if (!input || !messages || !suggestions || !status || !conversation) return;
    const text = (question?.textContent ?? input.value).trim();
    if (busy || !text) return;
    const message = document.createElement('p');
    message.className = 'assistant__message';
    message.textContent = text;
    messages.append(message);
    const preset = question ?? Array.from(questions).find(button => button.textContent?.trim() === text);
    const template = preset?.parentElement?.querySelector('template');
    status.hidden = true;
    if (preset && template) {
      messages.append(template.content.cloneNode(true));
      remember(text, Array.from(template.content.querySelectorAll('p'), p => p.textContent).join('\n'));
      preset.parentElement!.hidden = true;
      suggestions.hidden = Array.from(questions).every(button => button.parentElement?.hidden);
    }
    if (!question) {
      input.value = '';
      resizeInput();
    }
    conversation.scrollTop += message.getBoundingClientRect().top - conversation.getBoundingClientRect().top;
    if (template) return;

    const reply = document.createElement('p');
    reply.className = 'assistant__reply';
    messages.append(reply);
    const local = mobileExperience(text);
    if (local) {
      reply.textContent = local;
      remember(text, local);
      conversation.scrollTop += message.getBoundingClientRect().top - conversation.getBoundingClientRect().top;
      return;
    }

    busy = true;
    questions.forEach(button => button.disabled = true);
    resizeInput();
    const excerpt = portfolioExcerpt(text, root.lang === 'ru' ? 'ru' : 'en');
    const preview = document.createElement('p');
    preview.className = 'assistant__reply';
    const slow = window.setTimeout(() => {
      if (status.hidden) return;
      status.textContent = status.dataset.slow ?? unavailable;
      if (excerpt) {
        preview.textContent = excerpt;
        reply.before(preview);
      }
    }, 8000);
    status.textContent = status.dataset.pending ?? '';
    status.hidden = false;
    try {
      await ask(text, reply, conversation, status, () => preview.remove());
    } catch (error) {
      const code = error instanceof Error ? error.message : '';
      const overloaded = code === '503' || code === '504' || (error instanceof Error && error.name === 'TimeoutError');
      if (reply.textContent?.trim()) {
        status.textContent = status.dataset.interrupted ?? unavailable;
      } else if (overloaded && excerpt) {
        reply.textContent = excerpt;
        remember(text, excerpt);
        status.textContent = status.dataset.overloaded ?? unavailable;
        status.hidden = false;
        return;
      } else {
        reply.remove();
        if (!input.value) message.remove();
        const reason = code === '429' ? status.dataset.limited : overloaded ? status.dataset.overloaded : unavailable;
        status.textContent = reason ?? unavailable;
      }
      status.hidden = false;
      if (!input.value) input.value = text;
    } finally {
      preview.remove();
      window.clearTimeout(slow);
      busy = false;
      questions.forEach(button => button.disabled = false);
      resizeInput();
    }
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
  questions.forEach(button => {
    button.addEventListener('click', () => submitMessage(button));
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

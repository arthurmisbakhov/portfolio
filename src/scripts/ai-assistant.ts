import { mobileExperience, portfolioExcerpt } from '../content/assistant';
import { ask, remember, renderReply } from './assistant-chat';

const popup = document.querySelector<HTMLElement>('[data-assistant]');
const input = popup?.querySelector<HTMLTextAreaElement>('[data-assistant-input]');
const form = popup?.querySelector<HTMLFormElement>('[data-assistant-form]');
const send = form?.querySelector<HTMLButtonElement>('button[type="submit"]');
const conversation = popup?.querySelector<HTMLElement>('[data-assistant-conversation]');
const messages = popup?.querySelector<HTMLElement>('[data-assistant-messages]');
const suggestions = popup?.querySelector<HTMLElement>('[data-assistant-suggestions]');
const status = popup?.querySelector<HTMLElement>('[data-assistant-status]');

async function streamPreset(template: HTMLTemplateElement, reply: HTMLElement, conversation: HTMLElement) {
  const answer = template.content.querySelector<HTMLElement>('.assistant__answer')!.cloneNode(true) as HTMLElement;
  const paragraphs = Array.from(answer.querySelectorAll('p'));
  const card = answer.querySelector('.assistant__case');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let follow = conversation.scrollHeight - conversation.scrollTop - conversation.clientHeight < 32;
  answer.replaceChildren();
  reply.replaceWith(answer);
  answer.setAttribute('aria-busy', 'true');
  let nextWord = performance.now();
  for (const paragraph of paragraphs) {
    const nodes = Array.from(paragraph.childNodes);
    paragraph.replaceChildren();
    for (const node of nodes) {
      // Keep inline tool icons and their names together.
      const parts = node instanceof Text ? node.data.split(/(?<=\s)(?=\S)/u) : [node];
      for (const part of parts) {
        const word = typeof part !== 'string' || /[\p{L}\p{N}]/u.test(part);
        const delay = nextWord - performance.now();
        if (word && delay > 0 && !reducedMotion.matches && !document.hidden && conversation.clientHeight) {
          await new Promise(resolve => window.setTimeout(resolve, delay));
          follow = conversation.scrollHeight - conversation.scrollTop - conversation.clientHeight < 32;
        }
        if (!paragraph.parentNode) answer.append(paragraph);
        paragraph.append(part);
        if (word) nextWord += 22;
        if (follow) conversation.scrollTop = conversation.scrollHeight;
      }
    }
  }
  if (card) answer.append(card);
  answer.removeAttribute('aria-busy');
  if (follow) conversation.scrollTop = conversation.scrollHeight;
}

if (popup && input && form && send && conversation && messages && suggestions && status) {
  const root = document.documentElement;
  const viewport = window.visualViewport;
  let viewportFrame = 0;
  let busy = false;
  document.addEventListener('portfolio:language', () => {
    status.hidden = true;
  });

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

  const updateFades = () => {
    const { scrollTop, scrollHeight, clientHeight } = conversation;
    const fade = (distance: number) => Math.min(56, clientHeight / 4, Math.max(0, distance));
    conversation.style.setProperty('--fade-top', fade(scrollTop) + 'px');
    conversation.style.setProperty('--fade-bottom', fade(scrollHeight - clientHeight - scrollTop) + 'px');
  };
  conversation.addEventListener('scroll', updateFades, { passive: true });
  const observer = new ResizeObserver(updateFades);
  observer.observe(conversation);
  observer.observe(messages);
  observer.observe(suggestions);

  const thinking = popup.querySelector<HTMLTemplateElement>('[data-thinking]')!;
  const questions = suggestions.querySelectorAll<HTMLButtonElement>('[data-assistant-question]');

  async function submitMessage(question?: HTMLButtonElement) {
    if (!input || !messages || !suggestions || !status || !conversation) return;
    const unavailable = status.dataset.unavailable!;
    const text = (question?.textContent ?? input.value).trim();
    if (busy || !text) return;
    const message = document.createElement('p');
    message.className = 'assistant__message';
    message.textContent = text;
    messages.append(message);
    const preset = question ?? Array.from(questions).find(button => button.textContent?.trim() === text);
    const template = preset?.parentElement?.querySelector('template');
    status.hidden = true;
    suggestions.hidden = true;
    if (!question) {
      input.value = '';
      resizeInput();
    }
    const reply = document.createElement('div');
    reply.className = 'assistant__reply';
    const local = template ? undefined : mobileExperience(text);
    if (local) {
      renderReply(reply, local);
      remember(text, local);
    } else {
      if (template) reply.classList.add('assistant__quick');
      reply.append(thinking.content.cloneNode(true));
    }
    messages.append(reply);
    conversation.scrollTop += message.getBoundingClientRect().top - conversation.getBoundingClientRect().top - 56;
    if (local) return;

    busy = true;
    resizeInput();
    try {
      if (template) {
        await new Promise(resolve => window.setTimeout(resolve, 350));
        await streamPreset(template, reply, conversation);
        remember(text, Array.from(template.content.querySelectorAll('p'), p => p.textContent).join('\n'));
        return;
      }
      await ask(text, reply, conversation);
    } catch (error) {
      const excerpt = portfolioExcerpt(text, root.lang === 'ru' ? 'ru' : 'en');
      const code = error instanceof Error ? error.message : '';
      const overloaded = code === '503' || code === '504';
      if (reply.querySelector('p')) {
        status.textContent = status.dataset.interrupted ?? unavailable;
      } else if (overloaded && excerpt) {
        renderReply(reply, excerpt, true);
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
      busy = false;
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

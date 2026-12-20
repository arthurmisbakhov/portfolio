import { contact } from '../content/home';

const endpoint = 'https://portfolio-assistant.arthurmisbakhov.workers.dev/chat';
const links = new Set([
  '/', '/ru/', '/searadar/', '/ru/searadar/', contact.telegram, contact.resume, 'mailto:' + contact.email,
  ...['about', 'apphud', 'more-work', 'contact', 'projects'].flatMap(id => ['/#' + id, '/ru/#' + id]),
]);

function renderReply(node: HTMLElement, text: string) {
  const fragment = document.createDocumentFragment();
  let offset = 0;
  for (const match of text.matchAll(/\[([^\]\n]+)\]\(([^)\s]+)\)/g)) {
    fragment.append(text.slice(offset, match.index));
    const [, label, target] = match;
    let url = target.replace(/^https:\/\/(?:www\.)?arthurmisbakhov\.com(?=\/)/i, '');
    if (links.has(url) && url.startsWith('/')) {
      const path = url.replace(/^\/ru\//, '/');
      const russian = /[а-яё]/i.test(text.replace(/\]\([^)]+\)/g, ''));
      url = russian ? '/ru' + path : path;
    }
    if (links.has(url)) {
      const link = document.createElement('a');
      link.href = url;
      link.textContent = label;
      fragment.append(link);
    } else {
      fragment.append(label);
    }
    offset = match.index + match[0].length;
  }
  fragment.append(text.slice(offset));
  node.replaceChildren(fragment);
}

const history: { role: 'user' | 'assistant'; content: string }[] = [];
export function remember(question: string, answer: string) {
  history.push({ role: 'user', content: question }, { role: 'assistant', content: answer.slice(0, 2000) });
  while (history.length > 8 || new TextEncoder().encode(JSON.stringify(history)).length > 24000) {
    history.splice(0, 2);
  }
}

export async function ask(text: string, reply: HTMLElement, conversation: HTMLElement, status: HTMLElement, onFirstToken: () => void) {
  const response = await fetch(endpoint, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lang: document.documentElement.lang, messages: [...history, { role: 'user', content: text }] }),
    signal: AbortSignal.timeout(75000),
  });
  if (!response.ok || !response.body) throw new Error(String(response.status));
  const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let answer = '';
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    const follow = conversation.scrollHeight - conversation.scrollTop - conversation.clientHeight < 32;
    if (!answer) onFirstToken();
    status.hidden = true;
    answer += value;
    reply.append(value);
    if (follow) conversation.scrollTop = conversation.scrollHeight;
  }
  if (!answer.trim()) throw new Error('Empty answer');
  renderReply(reply, answer);
  remember(text, answer);
}

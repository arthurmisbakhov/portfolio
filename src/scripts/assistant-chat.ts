import { contact } from '../content/home';

const endpoint = 'https://portfolio-assistant.arthurmisbakhov.workers.dev/chat';
const links = new Set([
  '/', '/ru/', '/searadar/', '/ru/searadar/', contact.telegram, contact.resume, 'mailto:' + contact.email,
  ...['about', 'apphud', 'contact', 'projects'].flatMap(id => ['/#' + id, '/ru/#' + id]),
]);

export function renderReply(node: HTMLElement, text: string, excerpt = false) {
  const russian = /[а-яё]/i.test(text.replace(/\]\([^)]+\)/g, ''));
  const paragraphs = text.trim().split(excerpt ? /\n{2,}/ : /(?:\r?\n[ \t]*)+/);
  node.replaceChildren(...paragraphs.map(part => {
    const paragraph = document.createElement('p');
    renderLinks(paragraph, part, russian);
    return paragraph;
  }));
}

function renderLinks(fragment: HTMLElement, text: string, russian: boolean) {
  let offset = 0;
  for (const match of text.matchAll(/\[([^\]\n]+)\]\(([^)\s]+)\)/g)) {
    fragment.append(text.slice(offset, match.index));
    const [, label, target] = match;
    let url = target.replace(/^https:\/\/(?:www\.)?arthurmisbakhov\.com(?=\/)/i, '');
    if (/^(?:\/(?:ru\/)?)?#more-works?$/i.test(url)) url = '/#projects';
    if (links.has(url) && url.startsWith('/')) {
      const path = url.replace(/^\/ru\//, '/');
      url = russian ? '/ru' + path : path;
    }
    if (links.has(url)) {
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = label;
      fragment.append(link);
    } else {
      fragment.append(label);
    }
    offset = match.index + match[0].length;
  }
  fragment.append(text.slice(offset));
}

const history: { role: 'user' | 'assistant'; content: string }[] = [];
export function remember(question: string, answer: string) {
  history.push({ role: 'user', content: question }, { role: 'assistant', content: answer.slice(0, 2000) });
  while (history.length > 8 || new TextEncoder().encode(JSON.stringify(history)).length > 24000) {
    history.splice(0, 2);
  }
}

export async function ask(text: string, reply: HTMLElement, conversation: HTMLElement) {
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
    answer += value;
    if (answer.trim()) renderReply(reply, answer);
    if (follow) conversation.scrollTop = conversation.scrollHeight;
  }
  if (!answer.trim()) throw new Error('Empty answer');
  remember(text, answer);
}

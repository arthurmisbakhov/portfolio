import type { Locale } from './home';

export const assistant = {
  ru: {
    label: 'ИИ-ассистент',
    greeting: 'Привет! Я ИИ-ассистент Артура. Здесь можно будет спросить о его проектах, опыте и подходе к работе.',
    suggestions: ['Над какими проектами работал Артур?', 'Какой у него опыт?', 'Как Артур подходит к сложным задачам?'],
    placeholder: 'Спроси меня...',
    send: 'Отправить сообщение',
    messages: 'Сообщения',
    unavailable: 'ИИ пока не подключён. Ответы появятся позже.',
  },
  en: {
    label: 'AI assistant',
    greeting: 'Hi! I’m Arthur’s AI assistant. Soon you’ll be able to ask about his projects, experience, and approach to work.',
    suggestions: ['What projects has Arthur worked on?', 'What experience does he have?', 'How does Arthur approach complex problems?'],
    placeholder: 'Ask me anything...',
    send: 'Send message',
    messages: 'Messages',
    unavailable: 'AI isn’t connected yet. Replies are coming later.',
  },
} satisfies Record<Locale, {
  label: string;
  greeting: string;
  suggestions: string[];
  placeholder: string;
  send: string;
  messages: string;
  unavailable: string;
}>;

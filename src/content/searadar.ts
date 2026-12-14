import type { Locale } from './home';

export const searadarCase = {
  ru: {
    title: 'SEARADAR — Артур Мисбахов',
    heading: 'Онлайн-сервис по\u00a0подбору и\u00a0бронированию яхт по\u00a0всему миру',
  },
  en: {
    title: 'SEARADAR — Arthur Misbakhov',
    heading: 'An online service for finding and booking yacht charters worldwide',
  },
} satisfies Record<Locale, { title: string; heading: string }>;

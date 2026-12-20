import type { Locale } from './home';

interface AboutCopy {
  heading: string;
  introduction: string;
  approach: string;
  ai: string;
  toolsIntro: string;
  toolsOutro: string;
  experience: string;
  expand: string;
  collapse: string;
  jobs: { company: string; icon: string; role: string; dates: string; summary: string; details: string }[];
}

export const about = {
  ru: {
    heading: 'Обо мне',
    introduction: 'Продуктовый дизайнер из\u00a0Санкт-Петербурга с\u00a0опытом более\u00a05\u00a0лет в\u00a0TravelTech, SaaS, AI, B2C и\u00a0B2B.',
    approach: 'Разбираюсь в\u00a0сложных задачах и\u00a0ищу способы сделать продукты проще и\u00a0удобнее. Экспериментирую с\u00a0визуальным стилем, пробую новые подходы и\u00a0открыт к\u00a0работе в\u00a0других сферах.',
    ai: 'AI\u00a0помогает мне быстро создавать работающие прототипы и\u00a0проверять идеи на\u00a0практике.',
    toolsIntro: 'Для этого использую',
    toolsOutro: 'и другие инструменты.',
    experience: 'Опыт',
    expand: 'Подробнее',
    collapse: 'Свернуть',
    jobs: [
      {
        company: 'Apphud', icon: 'apphud', role: 'Продуктовый дизайнер в\u00a0Apphud', dates: '2025 — 2026',
        summary: 'Платформа для управления подписками и монетизации мобильных приложений.',
        details: 'Работал над редизайном сайта и\u00a0блога, обновил визуальный стиль и\u00a0разработал сайт с\u00a0нуля на\u00a0Framer. Создал иллюстрации и\u00a0Lottie-анимации.',
      },
      {
        company: 'SEARADAR', icon: 'searadar', role: 'Продуктовый дизайнер в\u00a0SEARADAR', dates: '2022 — 2025',
        summary: 'Онлайн сервис аренды яхт. Отвечал за весь дизайн в продукте.',
        details: 'Отвечал за весь дизайн в продукте, от интерфейсов и лендингов до моушена. Разработал еженедельную подборку яхт, которая повысила вовлечённость на\u00a020% и\u00a0ARPU на\u00a05−10%, а\u00a0также оптимизировал квиз для сбора заявок, увеличив конверсию на\u00a05%.',
      },
      {
        company: 'STARTUPS DEV', icon: 'startups-dev', role: 'UI/UX дизайнер в\u00a0STARTUPS DEV', dates: '2021 — 2022',
        summary: 'Проектировал веб-сервисы и\u00a0мобильные приложения для B2B и\u00a0B2C.',
        details: 'Среди проектов сервис аналитики для маркетплейсов, B2B-платформа для оптовых закупок, iOS-приложение для управления задачами и\u00a0RetailTech-приложение для автономной торговли через микромаркеты.',
      },
    ],
  },
  en: {
    heading: 'About me',
    introduction: 'Product designer based in Saint Petersburg with over 5 years of experience in TravelTech, SaaS, AI, B2C, and B2B.',
    approach: 'I work through complex problems and find ways to make products simpler and easier to use. I experiment with visual styles, try new approaches, and am open to working in other industries.',
    ai: 'AI helps me quickly build working prototypes and test ideas in practice.',
    toolsIntro: 'For this I use',
    toolsOutro: 'and other tools.',
    experience: 'Experience',
    expand: 'Read more',
    collapse: 'Show less',
    jobs: [
      {
        company: 'Apphud', icon: 'apphud', role: 'Product Designer at Apphud', dates: '2025 — 2026',
        summary: 'A subscription management and monetization platform for mobile apps.',
        details: 'Redesigned the website and blog, refreshed the visual style, and built the website from scratch in Framer. Created illustrations and Lottie animations.',
      },
      {
        company: 'SEARADAR', icon: 'searadar', role: 'Product Designer at SEARADAR', dates: '2022 — 2025',
        summary: 'An online yacht charter service. I owned design across the product.',
        details: 'Owned design across the product, from interfaces and landing pages to motion. Designed weekly yacht collections that increased engagement by 20% and ARPU by 5–10%, and improved the lead generation quiz, increasing conversion by 5%.',
      },
      {
        company: 'STARTUPS DEV', icon: 'startups-dev', role: 'UI/UX Designer at STARTUPS DEV', dates: '2021 — 2022',
        summary: 'Designed web services and mobile apps for B2B and B2C.',
        details: 'Projects included a marketplace analytics service, a B2B wholesale platform, an iOS task management app, and a RetailTech app for unattended shopping through micro markets.',
      },
    ],
  },
} satisfies Record<Locale, AboutCopy>;

export const tools = [
  { name: 'Codex', icon: 'codex' },
  { name: 'Claude', icon: 'claude' },
  { name: 'Grok Build', icon: 'grok-build' },
  { name: 'Paper', icon: 'paper' },
];

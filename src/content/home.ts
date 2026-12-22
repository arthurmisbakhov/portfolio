export type Locale = 'en' | 'ru';

export const contact = {
  telegram: 'https://t.me/arthuruix',
  email: 'arthur.uix@gmail.com',
  resume: 'https://drive.google.com/file/d/15-v7a-03oHLX2l06ctW-tu7NPoiedKbJ/view?usp=sharing',
};

export const footer = {
  ru: {
    heading: 'Есть идея для проекта?',
    description: 'Напиши мне. Буду рад познакомиться, обсудить задачу и\u00a0подумать, чем могу помочь.',
    email: 'Почта',
    copyEmail: 'Скопировать почту',
    copied: 'Скопирована',
    copyError: 'Не удалось скопировать. Почта:',
    timeLabel: 'Время в Санкт-Петербурге',
  },
  en: {
    heading: 'Have a project in mind?',
    description: 'Drop me a line. I’d love to get to know you, hear about your project, and see how I can help.',
    email: 'Email',
    copyEmail: 'Copy email address',
    copied: 'Copied',
    copyError: 'Couldn’t copy. Email:',
    timeLabel: 'Local time, UTC+3',
  },
} satisfies Record<Locale, Record<'heading' | 'description' | 'email' | 'copyEmail' | 'copied' | 'copyError' | 'timeLabel', string>>;

export const apphud = {
  ru: {
    description: 'Платформа аналитики и управления подписками для мобильных приложений. Редизайн сайта, его разработка на Framer, дизайн иллюстраций и Lottie-анимаций.',
    comingSoon: 'Скоро',
    webAlt: 'Сайт Apphud — платформа монетизации мобильных приложений',
    phoneAlt: 'Экран подписки мобильного приложения с пробным периодом',
    videoTitle: 'Анимация логотипа Apphud',
  },
  en: {
    description: 'An analytics and subscription management platform for mobile apps. Website redesign and development in Framer, illustrations, and Lottie animations.',
    comingSoon: 'Coming soon',
    webAlt: 'Apphud website — mobile app monetization platform',
    phoneAlt: 'Mobile app subscription screen with a free trial',
    videoTitle: 'Apphud logo animation',
  },
} satisfies Record<Locale, Record<'description' | 'comingSoon' | 'webAlt' | 'phoneAlt' | 'videoTitle', string>>;

export const searadar = {
  ru: {
    description: 'Онлайн сервис аренды яхт. Отвечал за весь дизайн в\u00a0продукте, от\u00a0интерфейсов и\u00a0лендингов до\u00a0моушена.',
    revenue: 'Рост среднего дохода на\u00a0пользователя (ARPU)',
    engagement: 'Рост вовлечённости пользователей после запуска подборок яхт',
    viewCase: 'Смотреть кейс',
    webAlt: 'Страница бронирования яхты SEARADAR',
    phoneAlt: 'Мобильный сайт SEARADAR с поиском яхт',
    assistantAlt: 'AI-ассистент SEARADAR для вопросов о бронировании',
    videoTitle: 'Стеклянный логотип SEARADAR',
  },
  en: {
    description: 'An online yacht charter service. I owned design across the product, from interfaces and landing pages to motion.',
    revenue: 'Increase in average revenue per user (ARPU)',
    engagement: 'Increase in user engagement after launching yacht collections',
    viewCase: 'View case',
    webAlt: 'SEARADAR yacht booking page',
    phoneAlt: 'SEARADAR mobile yacht search',
    assistantAlt: 'SEARADAR AI assistant for booking questions',
    videoTitle: 'SEARADAR glass logo',
  },
} satisfies Record<Locale, Record<'description' | 'revenue' | 'engagement' | 'viewCase' | 'webAlt' | 'phoneAlt' | 'assistantAlt' | 'videoTitle', string>>;

export const home = {
  ru: {
    title: 'Артур Мисбахов',
    description: 'Продуктовый дизайнер с опытом 5+ лет. Продумываю сложные сценарии, проектирую интерфейсы и использую ИИ, чтобы превращать дизайн в функциональные продукты.',
    heading: 'Продуктовый дизайнер с\u00a0опытом 5+ лет. Продумываю сложные сценарии, проектирую интерфейсы и\u00a0использую ИИ, чтобы превращать дизайн в\u00a0функциональные продукты.',
    industries: 'TravelTech, Saas, AI, B2B, B2C',
    telegram: 'Телеграм',
    askAi: 'Спросить ИИ',
    resume: 'Резюме',
  },
  en: {
    title: 'Arthur Misbakhov',
    description: 'Product designer with 5+ years of experience. I think through complex user flows, design interfaces, and use AI to turn designs into functional products.',
    heading: 'Product designer with 5+ years of experience. I think through complex user flows, design interfaces, and use AI to turn designs into functional products.',
    industries: 'TravelTech, Saas, AI, B2B, B2C',
    telegram: 'Telegram',
    askAi: 'Ask AI',
    resume: 'CV',
  },
} satisfies Record<Locale, {
  title: string;
  description: string;
  heading: string;
  industries: string;
  telegram: string;
  askAi: string;
  resume: string;
}>;

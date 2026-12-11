export type Locale = 'en' | 'ru';

export const contact = {
  telegram: 'https://t.me/arthuruix',
  resume: 'https://drive.google.com/file/d/1mlVxoP1hclSr9lvZ9MxePMEoz7DCBCBq/view',
};

export const home = {
  ru: {
    title: 'Артур Мисбахов — продуктовый дизайнер',
    description: 'Продуктовый дизайнер с опытом 5+ лет. Интерфейсы, сложные сценарии и функциональные продукты.',
    heading: 'Продуктовый дизайнер с\u00a0опытом 5+ лет. Продумываю сложные сценарии, проектирую интерфейсы и\u00a0использую ИИ, чтобы превращать дизайн в\u00a0функциональные продукты.',
    industries: 'TravelTech, Saas, AI, B2B, B2C',
    telegram: 'Написать в Telegram',
    resume: 'Резюме',
  },
  en: {
    title: 'Arthur Misbakhov — Product Designer',
    description: 'Product designer with 5+ years of experience. Interfaces, complex user flows, and functional products.',
    heading: 'Product designer with 5+ years of experience. I think through complex user flows, design interfaces, and use AI to turn designs into functional products.',
    industries: 'TravelTech, Saas, AI, B2B, B2C',
    telegram: 'Message on Telegram',
    resume: 'Résumé',
  },
} satisfies Record<Locale, {
  title: string;
  description: string;
  heading: string;
  industries: string;
  telegram: string;
  resume: string;
}>;

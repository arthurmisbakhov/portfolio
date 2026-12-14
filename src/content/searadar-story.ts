import type { Locale } from './home';

interface StorySection {
  id: string;
  heading: string;
  paragraphs: string[];
  images: number;
  afterFirstImage?: string;
}

interface SearadarStory {
  contextHeading: string;
  context: string[];
  responsibilitiesHeading: string;
  responsibilities: string;
  goal: string;
  caption: string;
  sections: StorySection[];
}

export const searadarStory = {
  ru: {
    contextHeading: 'Контекст',
    context: [
      'SEARADAR помогает находить и бронировать яхты для путешествий. Выбор зависит от направления, дат, бюджета и состава компании. Пользователь может найти яхту самостоятельно или ответить на вопросы о поездке и получить персональную подборку.',
      'Я работал над обоими сценариями, от первого знакомства с сервисом до бронирования и оплаты. Параллельно занимался мобильным приложением, брендингом и маркетинговыми материалами.',
    ],
    responsibilitiesHeading: 'Мои обязанности',
    responsibilities: 'Я продумывал сценарии, проектировал интерфейсы и собирал прототипы вместе с командами продукта и разработки. С командами маркетинга и продаж работал над квизами, еженедельными подборками, рассылками и рекламными материалами.',
    goal: 'Главная задача была сделать поиск и бронирование яхт проще и удобнее',
    caption: 'Разбираюсь в сложных задачах и ищу способы сделать продукты проще и удобнее.',
    sections: [
      {
        id: 'web-app',
        heading: 'Веб-приложение',
        paragraphs: ['Я переработал главную страницу, поиск, страницу яхты, бронирование, оплату и личный кабинет. Работа затронула не только внешний вид экранов, но и многие сценарии внутри продукта.'],
        images: 3,
        afterFirstImage: 'Основное внимание уделял пути от поиска до оплаты. Важно было помочь пользователю сравнить яхты, разобраться в условиях аренды и пройти бронирование без лишних шагов.',
      },
      {
        id: 'personal-selections',
        heading: 'Персональные подборки',
        paragraphs: [
          'Персональные подборки были одним из путей к бронированию внутри веб-приложения. Пользователь проходил квиз, рассказывал о планах и оставлял заявку. Затем получал ссылку на подборку яхт под свой запрос в WhatsApp или по почте.',
          'Я работал над интерфейсом подборки и дальнейшими шагами: просмотром предложений, выбором яхты и переходом к бронированию.',
        ],
        images: 2,
      },
      {
        id: 'quiz',
        heading: 'Квиз форма',
        paragraphs: [
          'Через квизы сервис собирал информацию для персональных подборок. Пользователи переходили в них из рекламы, соцсетей и email-рассылок, отвечали на вопросы о поездке и оставляли контакты.',
          'Работа с квизами шла постоянно. Вместе с командой мы пробовали разные вопросы, их порядок и варианты подачи, проверяли, как изменения влияют на конверсию и удержание пользователей.',
        ],
        images: 2,
      },
      {
        id: 'mobile-app',
        heading: 'Мобильное приложение',
        paragraphs: [
          'Я работал над MVP приложения для пользователей, которые уже бронировали через SEARADAR. Главной задачей было сократить количество шагов и сделать повторное бронирование проще.',
          'В приложении также были квиз, бонусная программа и акции. Я проектировал эти разделы и их связь с основным сценарием бронирования.',
        ],
        images: 2,
      },
      {
        id: 'marketing',
        heading: 'Коммуникации и маркетинг',
        paragraphs: [
          'Каждую неделю мы выпускали подборки лучших предложений в формате лендинга с email-рассылкой и материалами для соцсетей. Команда продаж определяла яхты и регионы, маркетинг готовил контент. Я отвечал за дизайн, сборку материалов и запуск подборки к нужной дате.',
          'Помимо еженедельных подборок, я работал над другими лендингами, рассылками и рекламными материалами. Также создавал motion-видео о том, как работает сервис.',
        ],
        images: 2,
        afterFirstImage: 'Помимо еженедельных подборок, я работал над другими лендингами, рассылками и рекламными материалами. Также создавал motion-видео о том, как работает сервис.',
      },
      {
        id: 'branding',
        heading: 'Брендинг',
        paragraphs: ['Я обновил логотип и переработал фирменный стиль SEARADAR. Брендинг развивался вместе с продуктом и постепенно находил отражение в интерфейсах, иллюстрациях, motion и маркетинговых материалах.'],
        images: 2,
      },
    ],
  },
  en: {
    contextHeading: 'Context',
    context: [
      'SEARADAR helps people find and book yachts for their trips. The choice depends on the destination, dates, budget, and group size. Users can search on their own or answer a few questions about their trip to receive a personalized selection.',
      'I worked on both journeys, from discovering the service to booking and payment. Alongside this, I worked on the mobile app, branding, and marketing materials.',
    ],
    responsibilitiesHeading: 'My responsibilities',
    responsibilities: 'I mapped user journeys, designed interfaces, and built prototypes with the product and engineering teams. With marketing and sales, I worked on quizzes, weekly yacht selections, emails, and advertising materials.',
    goal: 'The main goal was to make finding and booking a yacht simpler and easier',
    caption: 'I work through complex problems and find ways to make products simpler and easier to use.',
    sections: [
      {
        id: 'web-app',
        heading: 'Web app',
        paragraphs: ['I redesigned the homepage, search, yacht details, booking, payment, and user account. The work went beyond the visual design of individual screens to improve many of the product’s user journeys.'],
        images: 3,
        afterFirstImage: 'I focused on the journey from search to payment. The aim was to help users compare yachts, understand charter terms, and complete a booking without unnecessary steps.',
      },
      {
        id: 'personal-selections',
        heading: 'Personalized selections',
        paragraphs: [
          'Personalized selections were one route to booking within the web app. Users completed a quiz, shared their travel plans, and submitted a request. They then received a link to a selection of yachts matching their needs via WhatsApp or email.',
          'I worked on the selection interface and the next steps: reviewing offers, choosing a yacht, and moving on to booking.',
        ],
        images: 2,
      },
      {
        id: 'quiz',
        heading: 'Quiz form',
        paragraphs: [
          'Quizzes collected the information needed for personalized selections. Users arrived from ads, social media, and email campaigns, answered questions about their trip, and left their contact details.',
          'We continuously refined the quizzes. Together with the team, I tested different questions, their order, and presentation, checking how the changes affected conversion and user retention.',
        ],
        images: 2,
      },
      {
        id: 'mobile-app',
        heading: 'Mobile app',
        paragraphs: [
          'I worked on an MVP app for customers who had already booked through SEARADAR. The main goal was to reduce the number of steps and make repeat bookings easier.',
          'The app also included a quiz, a loyalty program, and promotions. I designed these sections and how they connected to the main booking journey.',
        ],
        images: 2,
      },
      {
        id: 'marketing',
        heading: 'Communications and marketing',
        paragraphs: [
          'Every week, we published a selection of the best offers as a landing page, with an email campaign and social media materials. Sales chose the yachts and regions, while marketing prepared the content. I handled design, production, and launching each selection on time.',
          'Beyond the weekly selections, I worked on other landing pages, emails, and advertising materials. I also created motion videos explaining how the service works.',
        ],
        images: 2,
        afterFirstImage: 'Beyond the weekly selections, I worked on other landing pages, emails, and advertising materials. I also created motion videos explaining how the service works.',
      },
      {
        id: 'branding',
        heading: 'Branding',
        paragraphs: ['I updated the SEARADAR logo and reworked its visual identity. The brand evolved alongside the product and gradually appeared across interfaces, illustrations, motion, and marketing materials.'],
        images: 2,
      },
    ],
  },
} satisfies Record<Locale, SearadarStory>;

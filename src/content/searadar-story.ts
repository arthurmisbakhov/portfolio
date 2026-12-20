import type { Locale } from './home';

interface StorySection {
  id: string;
  heading: string;
  paragraphs: string[];
  images: Array<{ src: string; alt: string; width: number; height: number; caption?: string } | null>;
  afterFirstImage?: string;
}

interface SearadarStory {
  contextHeading: string;
  context: string[];
  goal: string;
  caption: string;
  sections: StorySection[];
}

const webAppImage = { src: '/images/searadar/sr-01.webp', width: 1200, height: 874 };
const searchImage = { src: '/images/searadar/sr-02.webp', width: 1200, height: 658 };
const yachtImage = { src: '/images/searadar/sr-03.webp', width: 1200, height: 658 };
const selectionsImage = { src: '/images/searadar/selections.webp', width: 1200, height: 874 };
const quizMobileImage = { src: '/images/searadar/sr-quiz-01.webp', width: 1200, height: 728 };
const quizDesktopImage = { src: '/images/searadar/sr-quiz-02.webp', width: 1200, height: 775 };
const appHomeImage = { src: '/images/searadar/app-01.webp', width: 1200, height: 728 };
const appBookingImage = { src: '/images/searadar/app-02.webp', width: 1200, height: 728 };
const brandingImage = { src: '/images/searadar/branding.webp', width: 1232, height: 1521 };

export const searadarStory = {
  ru: {
    contextHeading: 'Контекст',
    context: [
      'SEARADAR помогает находить и бронировать яхты для путешествий. Выбор зависит от направления, дат, бюджета и состава компании. Пользователь может найти яхту самостоятельно или ответить на вопросы о поездке и получить персональную подборку.',
      'Я работал над обоими сценариями, от первого знакомства с сервисом до бронирования и оплаты. Параллельно занимался мобильным приложением, брендингом и маркетинговыми материалами.',
    ],
    goal: 'Главная задача была сделать поиск и бронирование яхт проще и удобнее',
    caption: 'Разбираюсь в сложных задачах и ищу способы сделать продукты проще и удобнее.',
    sections: [
      {
        id: 'web-app',
        heading: 'Веб-приложение',
        paragraphs: ['Я переработал главную страницу, поиск, страницу яхты, бронирование, оплату и личный кабинет. Работа затронула не только внешний вид экранов, но и многие сценарии внутри продукта.'],
        images: [
          { ...webAppImage, alt: 'Главная страница SEARADAR с поиском яхт', caption: 'Главная страница и поиск яхт' },
          { ...yachtImage, alt: 'Фотографии яхты, доступные даты и расчёт стоимости аренды на компьютере и телефоне', caption: 'Карточка яхты и условия чартера' },
          { ...searchImage, alt: 'Список яхт с ценами и фильтрами на компьютере и телефоне', caption: 'Результаты поиска яхт и фильтры' },
        ],
        afterFirstImage: 'Основное внимание уделял пути от поиска до оплаты. Важно было помочь пользователю сравнить яхты, разобраться в условиях аренды и пройти бронирование без лишних шагов.',
      },
      {
        id: 'personal-selections',
        heading: 'Персональные подборки',
        paragraphs: [
          'Персональные подборки были одним из путей к бронированию внутри веб-приложения. Пользователь проходил квиз, рассказывал о планах и оставлял заявку. Затем получал ссылку на подборку яхт под свой запрос в WhatsApp или по почте.',
          'Я работал над интерфейсом подборки и дальнейшими шагами: просмотром предложений, выбором яхты и переходом к бронированию.',
        ],
        images: [{ ...selectionsImage, alt: 'Катамараны в Хорватии и Греции с ценами и вариантами маршрутов', caption: 'Персональная подборка яхт и маршрутов' }],
      },
      {
        id: 'quiz',
        heading: 'Квиз форма',
        paragraphs: [
          'Через квизы сервис собирал информацию для персональных подборок. Пользователи переходили в них из рекламы, соцсетей и email-рассылок, отвечали на вопросы о поездке и оставляли контакты.',
          'Работа с квизами шла постоянно. Вместе с командой мы пробовали разные вопросы, их порядок и варианты подачи, проверяли, как изменения влияют на конверсию и удержание пользователей.',
        ],
        images: [
          { ...quizMobileImage, alt: 'Выбор направления и типа яхты в квизе на телефоне', caption: 'Выбор направления и типа яхты' },
          { ...quizDesktopImage, alt: 'Выбор дат путешествия в квизе на компьютере', caption: 'Календарь и гибкие даты поездки' },
        ],
      },
      {
        id: 'mobile-app',
        heading: 'Мобильное приложение',
        paragraphs: [
          'Я работал над MVP приложения для пользователей, которые уже бронировали через SEARADAR. Главной задачей было сократить количество шагов и сделать повторное бронирование проще.',
          'В приложении также были квиз, бонусная программа и акции. Я проектировал эти разделы и их связь с основным сценарием бронирования.',
        ],
        images: [
          { ...appHomeImage, alt: 'Баланс Boatcoins и статус бронирования на главном экране приложения', caption: 'Баланс Boatcoins и главный экран приложения' },
          { ...appBookingImage, alt: 'Детали бронирования и график платежей', caption: 'Детали бронирования и график платежей' },
        ],
      },
      {
        id: 'branding',
        heading: 'Брендинг и маркетинг',
        paragraphs: [
          'Я обновил логотип и переработал фирменный стиль SEARADAR, который развивался вместе с продуктом. Работал над лендингами, email-рассылками, материалами для соцсетей и рекламы, создавал motion-видео о работе сервиса.',
          'Вместе с командами продаж и маркетинга каждую неделю выпускал подборки лучших предложений. Продажи выбирали яхты и регионы, маркетинг готовил контент, а я отвечал за дизайн и сборку лендинга, рассылки и материалов для соцсетей к дате запуска.',
        ],
        images: [{ ...brandingImage, alt: 'Логотип SEARADAR, сайт на компьютере и телефоне, рекламные макеты с предложениями по аренде яхт' }],
      },
    ],
  },
  en: {
    contextHeading: 'Context',
    context: [
      'SEARADAR helps people find and book yachts for their trips. The choice depends on the destination, dates, budget, and group size. Users can search on their own or answer a few questions about their trip to receive a personalized selection.',
      'I worked on both journeys, from discovering the service to booking and payment. Alongside this, I worked on the mobile app, branding, and marketing materials.',
    ],
    goal: 'The main goal was to make finding and booking a yacht simpler and easier',
    caption: 'I work through complex problems and find ways to make products simpler and easier to use.',
    sections: [
      {
        id: 'web-app',
        heading: 'Web app',
        paragraphs: ['I redesigned the homepage, search, yacht details, booking, payment, and user account. The work went beyond the visual design of individual screens to improve many of the product’s user journeys.'],
        images: [
          { ...webAppImage, alt: 'SEARADAR homepage with yacht search', caption: 'Homepage and yacht search' },
          { ...yachtImage, alt: 'Yacht photos, available dates and price breakdown on desktop and mobile', caption: 'Yacht details and charter terms' },
          { ...searchImage, alt: 'Yacht listings with prices and filters on desktop and mobile', caption: 'Yacht search results and filters' },
        ],
        afterFirstImage: 'I focused on the journey from search to payment. The aim was to help users compare yachts, understand charter terms, and complete a booking without unnecessary steps.',
      },
      {
        id: 'personal-selections',
        heading: 'Personalized selections',
        paragraphs: [
          'Personalized selections were one route to booking within the web app. Users completed a quiz, shared their travel plans, and submitted a request. They then received a link to a selection of yachts matching their needs via WhatsApp or email.',
          'I worked on the selection interface and the next steps: reviewing offers, choosing a yacht, and moving on to booking.',
        ],
        images: [{ ...selectionsImage, alt: 'Catamarans in Croatia and Greece with prices and suggested routes', caption: 'Personalized yacht selection and suggested routes' }],
      },
      {
        id: 'quiz',
        heading: 'Quiz form',
        paragraphs: [
          'Quizzes collected the information needed for personalized selections. Users arrived from ads, social media, and email campaigns, answered questions about their trip, and left their contact details.',
          'We continuously refined the quizzes. Together with the team, I tested different questions, their order, and presentation, checking how the changes affected conversion and user retention.',
        ],
        images: [
          { ...quizMobileImage, alt: 'Choosing a destination and yacht type in the mobile quiz', caption: 'Destination and yacht type selection' },
          { ...quizDesktopImage, alt: 'Selecting travel dates in the desktop quiz', caption: 'Calendar and flexible travel dates' },
        ],
      },
      {
        id: 'mobile-app',
        heading: 'Mobile app',
        paragraphs: [
          'I worked on an MVP app for customers who had already booked through SEARADAR. The main goal was to reduce the number of steps and make repeat bookings easier.',
          'The app also included a quiz, a loyalty program, and promotions. I designed these sections and how they connected to the main booking journey.',
        ],
        images: [
          { ...appHomeImage, alt: 'Boatcoins balance and booking status on the app home screen', caption: 'Boatcoins balance and app home screen' },
          { ...appBookingImage, alt: 'Booking details and payment schedule', caption: 'Booking details and payment schedule' },
        ],
      },
      {
        id: 'branding',
        heading: 'Branding and marketing',
        paragraphs: [
          'I updated the SEARADAR logo and redesigned the visual identity, which evolved alongside the product. I worked on landing pages, email campaigns, social media posts, and ads, and created motion graphics videos explaining how the service works.',
          'Each week, I worked with the sales and marketing teams to publish a selection of the best deals. Sales chose the yachts and regions, marketing prepared the content, and I designed and built the landing page, email, and social media assets in time for launch.',
        ],
        images: [{ ...brandingImage, alt: 'SEARADAR logo, desktop and mobile website, and ads for yacht charters' }],
      },
    ],
  },
} satisfies Record<Locale, SearadarStory>;

import { about } from './about';
import type { Locale } from './home';

export const assistant = {
  ru: {
    label: 'ИИ-ассистент',
    greeting: 'Привет! Я ИИ-ассистент Артура. Спроси о его проектах, опыте или подходе к работе.',
    suggestions: [
      {
        question: 'Как Артур решает сложные задачи?',
        answer: [
          'Сначала Артур разбирается, как работает бизнес, чего хотят пользователи и какие ограничения есть у продукта.',
          'Затем разбивает сложные сценарии на отдельные шаги, ищет, что можно упростить, и проверяет идеи на прототипах.',
          'Например, в SEARADAR Артур работал над тем, чтобы упростить весь путь от поиска яхты до бронирования и оплаты.',
        ],
        card: { href: '/ru/searadar/' },
      },
      {
        question: 'В чём сильные стороны Артура?',
        answer: [
          'Артуру нравятся нестандартные задачи и продукты со сложной логикой. Ему интересно погружаться в бизнес, понимать, как устроены внутренние процессы, откуда приходят пользователи и что влияет на их решения.',
          'Он легко переключается между исследованиями, проектированием интерфейсов, визуальным дизайном и маркетингом. Это помогает ему видеть продукт целиком и учитывать, как решения в одной его части влияют на другие.',
          'Например, для еженедельных подборок яхт в SEARADAR Артур оформил рассылку и собрал лендинг. После запуска подборок вовлечённость выросла на 20%.',
        ],
        card: { href: '/ru/searadar/' },
      },
      {
        question: 'Как Артур использует ИИ в работе?',
        answer: [
          'Артур активно использует ИИ на разных этапах работы, от поиска идей до создания работающих продуктов.',
          'С помощью ИИ он собирает интерактивные прототипы, проверяет сложные сценарии и экспериментирует с интерфейсами и анимациями прямо в коде.',
          'В том числе это портфолио Артур создал с помощью Codex и Paper.',
        ],
      },
    ],
    placeholder: 'Спроси меня...',
    send: 'Отправить сообщение',
    messages: 'Сообщения',
    pending: 'Думаю',
    overloaded: 'Сервис ИИ перегружен. Попробуй чуть позже.',
    interrupted: 'Ответ прервался. Можно повторить вопрос.',
    limited: 'Слишком много вопросов. Попробуй через минуту.',
    unavailable: 'Не удалось получить ответ. Проверь подключение к интернету. Возможно, провайдер ограничивает доступ к сервису.',
  },
  en: {
    label: 'AI assistant',
    greeting: 'Hi! I’m Arthur’s AI assistant. Ask me about his projects, experience or design process.',
    suggestions: [
      {
        question: 'How does Arthur tackle complex problems?',
        answer: [
          'Arthur starts by learning how the business works, what users want and what constraints the product team faces.',
          'He then breaks complex flows into individual steps, looks for ways to simplify them and tests his ideas with prototypes.',
          'At SEARADAR, for example, he worked on making the entire booking process easier, from finding a yacht to paying for the trip.',
        ],
        card: { href: '/searadar/' },
      },
      {
        question: 'What are Arthur’s strengths?',
        answer: [
          'Arthur enjoys unusual challenges and products with complex logic. He likes to understand how a business runs, where users come from and what shapes their decisions.',
          'He moves easily between research, interaction design, visual design and marketing. That helps him see how a decision in one part of the product affects the rest.',
          'At SEARADAR, for example, Arthur designed the email and built the landing page for a weekly roundup of yacht deals. Engagement rose by 20% after launch.',
        ],
        card: { href: '/searadar/' },
      },
      {
        question: 'How does Arthur use AI in his work?',
        answer: [
          'Arthur uses AI throughout his design process, from exploring ideas to building working products.',
          'He builds interactive prototypes, tests complex user flows and experiments with interfaces and animations directly in code.',
          'He also built this portfolio with Codex and Paper.',
        ],
      },
    ],
    placeholder: 'Ask me anything...',
    send: 'Send message',
    messages: 'Messages',
    pending: 'Thinking',
    overloaded: 'The AI service is busy. Please try again shortly.',
    interrupted: 'The answer was interrupted. You can retry your question.',
    limited: 'Too many requests. Try again in a minute.',
    unavailable: 'Couldn’t get a reply. Check your internet connection. Your provider may be restricting access to the service.',
  },
} satisfies Record<Locale, {
  label: string;
  greeting: string;
  suggestions: {
    question: string;
    answer: string[];
    card?: { href: string };
  }[];
  placeholder: string;
  send: string;
  messages: string;
  pending: string;
  overloaded: string;
  interrupted: string;
  limited: string;
  unavailable: string;
}>;

// Only direct questions about mobile experience. Leave specifics and follow-ups to the model.
export function mobileExperience(question: string) {
  const text = question.toLowerCase().replace(/[?!.,]/g, ' ').trim().replace(/\s+/g, ' ');
  if (/^(?:(?:привет|здравствуйте) )?(?:(?:есть|если|был)(?: ли)? )?(?:у артура )?опыт (?:работы )?(?:с |в )?(?:мобилками|мобильными приложениями|мобильных продуктах|мобильными продуктами|мобильном дизайне)(?: у артура)?$/.test(text)) {
    return 'Да. В SEARADAR Артур проектировал приложение для повторного бронирования яхт.\n\nВ STARTUPS DEV работал над iOS-приложением для управления задачами и приложением для покупок в микромаркетах.';
  }
  if (/^(?:does (?:arthur|he) have (?:any )?(?:experience (?:with|in) mobile apps|mobile (?:app |design )?experience)|has (?:arthur|he) worked on mobile apps)$/.test(text)) {
    return 'Yes. At SEARADAR, Arthur designed an app for repeat yacht bookings.\n\nAt STARTUPS DEV, he worked on an iOS task manager and a shopping app for micro markets.';
  }
}

export function portfolioExcerpt(question: string, lang: Locale) {
  const copy = about[lang];
  const jobs = copy.jobs.filter(job => question.toLowerCase().includes(job.company.toLowerCase())
    || (job.icon === 'searadar' && /traveltech|яхт|квиз|yacht|quiz|arpu/i.test(question))
    || (job.icon === 'apphud' && /framer|lottie|монетизац|monetization/i.test(question))
    || (job.icon === 'startups-dev' && /retailtech|микромаркет|micro market/i.test(question)));
  const excerpt = jobs.length
    ? jobs.map(job => [job.role, job.dates.replace(' — ', '–'), job.details].join('\n')).join('\n\n')
    : /опыт|стаж|работал|experience|career/i.test(question) ? copy.introduction : '';
  if (excerpt) return (lang === 'ru' ? 'Из раздела «Обо мне»\n\n' : 'From “About me”\n\n') + excerpt;
}

export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
  price: string;
}

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
}

export interface IncludeItem {
  title: string;
  description: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  subtitle: string;
  features: string[];
  actionLabel: string;
  isFeatured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ProjectItem {
  name: string;
  description: string;
  url: string;
}

export const TELEGRAM_URL = "https://t.me/double_cumboy";
export const PHONE_URL = "tel:+79679391527";

export const marqueeItems = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Vercel",
  "Figma",
];

export const services: ServiceItem[] = [
  {
    id: "01",
    icon: "⚡",
    title: "Лендинг",
    description:
      "Одностраничный сайт для услуг, акций или продуктов. Быстро, чисто, с конверсией - без лишнего.",
    price: "5 000 - 15 000 ₽",
  },
  {
    id: "02",
    icon: "🏢",
    title: "Бизнес-сайт",
    description:
      "5-15 страниц: компания, каталог, блог. Уникальный дизайн, SEO, управление контентом.",
    price: "20 000 - 60 000 ₽",
  },
  {
    id: "03",
    icon: "🚀",
    title: "Веб-приложение",
    description:
      "Личный кабинет, SaaS, маркетплейс. Полный стек: база данных, API, авторизация, оплата.",
    price: "от 80 000 ₽",
  },
];

export const processSteps: ProcessStep[] = [
  {
    id: "01",
    title: "Созвон",
    description: "15 мин, бесплатно. Обсуждаем задачу и ожидания.",
  },
  {
    id: "02",
    title: "Оценка",
    description: "Точная цена и сроки. Фиксируем объем письменно.",
  },
  {
    id: "03",
    title: "Предоплата",
    description: "50% до старта. Остаток - при сдаче сайта.",
  },
  {
    id: "04",
    title: "Разработка",
    description: "Промежуточные показы. До 2 раундов правок.",
  },
  {
    id: "05",
    title: "Запуск",
    description: "Деплой, доступы. 7 дней гарантии бесплатно.",
  },
];

export const includes: IncludeItem[] = [
  {
    title: "Уникальный дизайн",
    description: "Никаких шаблонов - дизайн под ваш бренд и аудиторию.",
  },
  {
    title: "Мобильная версия",
    description: "Идеально на телефоне, планшете и компьютере.",
  },
  {
    title: "Высокая скорость загрузки",
    description:
      "Современный стек - сайт грузится мгновенно, Google это ценит.",
  },
  {
    title: "Размещение в интернете",
    description: "Деплой на Vercel бесплатно или на выделенный сервер.",
  },
  {
    title: "Инструкция по управлению",
    description: "Объясню как обновлять контент без программиста.",
  },
  {
    title: "7 дней гарантии",
    description: "Правки после сдачи - бесплатно в течение недели.",
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: "Старт",
    price: "5-15 тыс",
    subtitle: "одна страница",
    actionLabel: "Заказать",
    features: [
      "Лендинг до 5 секций",
      "Форма заявки",
      "Мобильная версия",
      "Деплой на Vercel",
      "Срок: 3-7 дней",
    ],
  },
  {
    name: "Бизнес",
    price: "20-60 тыс",
    subtitle: "многостраничный сайт",
    actionLabel: "Заказать",
    isFeatured: true,
    features: [
      "5-15 страниц",
      "Уникальный дизайн",
      "SEO-оптимизация",
      "Управление контентом",
      "2 раунда правок",
      "Срок: 2-4 недели",
    ],
  },
  {
    name: "Продукт",
    price: "от 80 тыс",
    subtitle: "веб-приложение",
    actionLabel: "Обсудить",
    features: [
      "Личный кабинет / SaaS",
      "Авторизация и API",
      "Онлайн-оплата",
      "База данных",
      "Деплой на VPS",
    ],
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "Почему 50% предоплата?",
    answer:
      "Предоплата защищает обе стороны: вы уверены, что я начну работу, я уверен, что работа будет оплачена. Остаток платите только когда приняли готовый сайт.",
  },
  {
    question: "Сколько раундов правок включено?",
    answer:
      "В лендинг входит 1 раунд, в бизнес-сайт - 2 раунда. Дополнительные правки - 2 000 ₽/час. Поэтому важно на старте зафиксировать ТЗ.",
  },
  {
    question: "Смогу ли я сам обновлять сайт?",
    answer:
      "Да. Подключаю удобную CMS - добавлять новости, менять тексты и фото можно без программиста. Записываю инструкцию и объясняю лично.",
  },
  {
    question: "Где будет размещен сайт?",
    answer:
      "По умолчанию деплою на Vercel - бесплатно и надежно. Если нужен свой сервер или домен - помогу настроить. Хостинг на моем VPS от 800 ₽/мес.",
  },
  {
    question: "Делаете ли вы дизайн с нуля?",
    answer:
      "Да, полностью. Никаких купленных шаблонов - уникальный дизайн под ваш бизнес. Если есть брендбук - работаю в рамках него.",
  },
  {
    question: "Как происходит передача сайта?",
    answer:
      "Передаю все исходники кода, доступы к хостингу, домену и CMS. Сайт полностью ваш - никаких зависимостей от меня.",
  },
];

export const projectItems: ProjectItem[] = [
  {
    name: "Napoli — Зеркала и интерьер",
    description:
      "Премиальные зеркала на заказ: каталог, калькулятор, акцент на качестве и установке.",
    url: "https://zerkalanapoli.ru/",
  },
  {
    name: "Тойхана — Банкетные залы",
    description:
      "Каталог и бронирование банкетных залов Махачкалы и Дагестана с фильтрами и заявками.",
    url: "https://toyhana.vercel.app/",
  },
];

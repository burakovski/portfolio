export type ExperienceProject = {
  name: string;
  domain?: string;
  description: string;
  result?: string | null;
  link?: string | null;
};

export type ExperienceItem = {
  id: string;
  period: string;
  role: string;
  company: string;
  employment: string;
  /** Короткий intro компании; скрывается, если ровно один проект */
  intro?: string;
  /** Доп. блок под проектами (лид, процессы и т.п.) */
  note?: string;
  projects: ExperienceProject[];
};

/** Опыт: компания → проекты (актуально на 2026). */
export const experience: ExperienceItem[] = [
  {
    id: "dreamsoft-2025",
    period: "Фев 2025 — н.в.",
    role: "Product Designer",
    company: "DreamSoft",
    employment: "Full-time · Remote · Belarus",
    intro:
      "B2B SaaS и Telegram Mini Apps: 0→1 продукты, CRM, геймификация, доведение до продакшена.",
    projects: [
      {
        name: "CRM KIT",
        domain: "LegalTech",
        description:
          "Web-сервис для услуг банкротства физлиц (0→1): лид → суд, аналитика менеджеров, документ-конструктор, кабинет клиента.",
        result: "+30–40% пропускной способности без роста штата",
      },
      {
        name: "Alaman.app",
        domain: "FinTech, Mini App",
        description:
          "Геймификация водителей Яндекс Такси: миссии, дуэли, мультивалютная экономика (тенге, баллы парка, XP), RU/KZ/EN.",
      },
      {
        name: "Конструктор онлайн-магазинов",
        domain: "Mini App",
        description: "0→1 продукт для рынка Казахстана.",
      },
      {
        name: "PayDala",
        domain: "Mini App",
        description: "Редизайн p2p-платежей без банков.",
      },
    ],
  },
  {
    id: "ontico",
    period: "Июн 2025 — Дек 2025",
    role: "Product Designer",
    company: "Ontico (Oleg Bunin Conferences)",
    employment: "Contract · Remote · AI / EdTech",
    projects: [
      {
        name: "OnticoGPT",
        domain: "AI Assistant for Engineers",
        description:
          "0→1 продукт на RAG-архитектуре поверх базы 6000+ докладов IT-конференций. Trust UX: источники, таймкоды, feedback loops — совместно с PM и ML.",
        result:
          "MVP за 6 месяцев, 500+ пользователей, 1500+ запросов, retention 10,6%, 40% проходят целевой сценарий",
        link: "/cases/onticogpt",
      },
      {
        name: "Дизайн-система",
        description: "Пересборка на токенах и Figma Variables.",
      },
      {
        name: "Landing Factory",
        description:
          "Сборка лендингов для 20+ ивентов/год — за 1 день без потери качества.",
      },
    ],
  },
  {
    id: "jsnake",
    period: "Июн 2023 — Апр 2025",
    role: "Product Designer · Team Lead",
    company: "JSnake",
    employment: "Full-time · Remote · Manufacturing B2B SaaS",
    note: "Дополнительно: Agile UX-процесс, метрики, дизайн-ревью; лидирование 2 mid-дизайнеров, база знаний и чек-листы для команды.",
    projects: [
      {
        name: "Floks.pro",
        domain: "Manufacturing SaaS",
        description:
          "E2E дизайн платформы управления производством (0→1): прозрачность процессов, mobile-first, валидация гипотез через Airtable.",
        result: "Внедрение на 2 заводах, +5% производительности",
        link: "/cases/floks",
      },
      {
        name: "ДС Лесрук",
        domain: "Design System",
        description:
          "Дизайн-система на токенах, Figma Variables, документация в Storybook.",
      },
    ],
  },
  {
    id: "dreamsoft-lead",
    period: "Авг 2022 — Июн 2023",
    role: "Product Designer · Team Lead",
    company: "DreamSoft",
    employment: "Full-time · Remote · Belarus",
    note: "Дополнительно: дизайн-система на MUI, выстроен процесс и 1:1, подготовка mid-дизайнеров.",
    projects: [
      {
        name: "Эльдорадо",
        domain: "Retail, Mobile",
        description:
          "Редизайн mobile-приложения для продавцов сети — новые фичи подбора и выдачи товаров.",
        result: "−15% времени подбора, запуск в 230+ магазинах",
        link: "/cases/eldorado",
      },
      {
        name: "М.Видео",
        domain: "Retail",
        description: "Веб-сервис главной кассы на готовой библиотеке компонентов.",
      },
      {
        name: "ERP/CRM коворкингов",
        domain: "0→1",
        description: "Автоматизация работы коворкингов с нуля.",
      },
    ],
  },
  {
    id: "dreamsoft-ux",
    period: "Дек 2021 — Авг 2022",
    role: "UX/UI Designer",
    company: "DreamSoft",
    employment: "Full-time · Remote · Belarus",
    projects: [
      {
        name: "FTR.Dealing",
        domain: "FinTech, Trading Terminal",
        description:
          "E2E дизайн торгового терминала (мониторы, блоттер, чаты) — альтернатива Refinitiv/Bloomberg.",
      },
      {
        name: "Сеть фитнес-центров",
        domain: "Web/Mobile",
        description: "Дизайн продукта для сети.",
      },
      {
        name: "Внутренний hiring-инструмент",
        description: "~+30% скорости обработки HR-данных.",
      },
    ],
  },
  {
    id: "dreamsoft-bsa",
    period: "Сен 2021 — Дек 2021",
    role: "Business System Analyst",
    company: "DreamSoft",
    employment: "Belarus",
    intro:
      "ТЗ, концепты, инструкции; моделирование процессов и прототипирование. Описание структур БД и GET/POST контрактов для интеграций.",
    projects: [],
  },
  {
    id: "carbon-games",
    period: "Авг 2021 — Фев 2022",
    role: "UX/UI Designer",
    company: "TheCarbonGames · Upwork",
    employment: "Freelance · Remote · Chicago / Dubai",
    projects: [
      {
        name: "TheCarbonGames",
        domain: "Mobile, Eco Transport",
        description:
          "Приложение карпулинга и эко-транспорта. Pitch decks для инвесторов, коммуникация с заказчиком на английском.",
        result: "1 место Dubai Expo 2022 (категория Eco Transport)",
      },
    ],
  },
  {
    id: "typography",
    period: "Авг 2010 — Окт 2021",
    role: "Главный инженер",
    company: "Могилёвская областная типография",
    employment: "Full-time · Могилёв",
    intro:
      "Инженерный бэкграунд, который лёг в основу системного подхода к продуктовому дизайну: техзадания для разработчиков ПО, автоматизация процессов, модернизация оборудования, управление персоналом, охрана труда.",
    projects: [],
  },
];

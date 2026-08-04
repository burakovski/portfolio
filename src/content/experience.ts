import type { Localized } from "@/lib/i18n";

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
  intro?: string;
  note?: string;
  projects: ExperienceProject[];
};

export const experience: Localized<ExperienceItem[]> = {
  ru: [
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
  ],
  en: [
    {
      id: "dreamsoft-2025",
      period: "Feb 2025 — present",
      role: "Product Designer",
      company: "DreamSoft",
      employment: "Full-time · Remote · Belarus",
      intro:
        "B2B SaaS and Telegram Mini Apps: 0→1 products, CRM, gamification, shipping to production.",
      projects: [
        {
          name: "CRM KIT",
          domain: "LegalTech",
          description:
            "Web service for personal bankruptcy (0→1): lead → court, manager analytics, document builder, client cabinet.",
          result: "+30–40% throughput without headcount growth",
        },
        {
          name: "Alaman.app",
          domain: "FinTech, Mini App",
          description:
            "Gamification for Yandex Taxi drivers: missions, duels, multi-currency economy (tenge, fleet points, XP), RU/KZ/EN.",
        },
        {
          name: "Online store builder",
          domain: "Mini App",
          description: "0→1 product for the Kazakhstan market.",
        },
        {
          name: "PayDala",
          domain: "Mini App",
          description: "Redesign of bankless p2p payments.",
        },
      ],
    },
    {
      id: "ontico",
      period: "Jun 2025 — Dec 2025",
      role: "Product Designer",
      company: "Ontico (Oleg Bunin Conferences)",
      employment: "Contract · Remote · AI / EdTech",
      projects: [
        {
          name: "OnticoGPT",
          domain: "AI Assistant for Engineers",
          description:
            "0→1 product on RAG over 6000+ IT conference talks. Trust UX: sources, timestamps, feedback loops — with PM and ML.",
          result:
            "MVP in 6 months, 500+ users, 1500+ queries, retention 10.6%, 40% complete the target scenario",
          link: "/cases/onticogpt",
        },
        {
          name: "Design system",
          description: "Rebuild on tokens and Figma Variables.",
        },
        {
          name: "Landing Factory",
          description:
            "Landing assembly for 20+ events/year — in 1 day without quality loss.",
        },
      ],
    },
    {
      id: "jsnake",
      period: "Jun 2023 — Apr 2025",
      role: "Product Designer · Team Lead",
      company: "JSnake",
      employment: "Full-time · Remote · Manufacturing B2B SaaS",
      note: "Also: Agile UX process, metrics, design reviews; leading 2 mid designers, knowledge base and checklists for the team.",
      projects: [
        {
          name: "Floks.pro",
          domain: "Manufacturing SaaS",
          description:
            "E2E design of a production management platform (0→1): process transparency, mobile-first, hypothesis validation via Airtable.",
          result: "Rolled out at 2 plants, +5% productivity",
          link: "/cases/floks",
        },
        {
          name: "Lesruk DS",
          domain: "Design System",
          description:
            "Token-based design system, Figma Variables, Storybook docs.",
        },
      ],
    },
    {
      id: "dreamsoft-lead",
      period: "Aug 2022 — Jun 2023",
      role: "Product Designer · Team Lead",
      company: "DreamSoft",
      employment: "Full-time · Remote · Belarus",
      note: "Also: MUI design system, process and 1:1s, mentoring mid designers.",
      projects: [
        {
          name: "Eldorado",
          domain: "Retail, Mobile",
          description:
            "Mobile redesign for store associates — new picking and fulfillment features.",
          result: "−15% pick time, rolled out to 230+ stores",
          link: "/cases/eldorado",
        },
        {
          name: "M.Video",
          domain: "Retail",
          description: "Main-checkout web service on an existing component library.",
        },
        {
          name: "Coworking ERP/CRM",
          domain: "0→1",
          description: "Coworking operations automation from scratch.",
        },
      ],
    },
    {
      id: "dreamsoft-ux",
      period: "Dec 2021 — Aug 2022",
      role: "UX/UI Designer",
      company: "DreamSoft",
      employment: "Full-time · Remote · Belarus",
      projects: [
        {
          name: "FTR.Dealing",
          domain: "FinTech, Trading Terminal",
          description:
            "E2E trading terminal design (monitors, blotter, chats) — Refinitiv/Bloomberg alternative.",
        },
        {
          name: "Fitness chain",
          domain: "Web/Mobile",
          description: "Product design for a fitness network.",
        },
        {
          name: "Internal hiring tool",
          description: "~+30% HR data processing speed.",
        },
      ],
    },
    {
      id: "dreamsoft-bsa",
      period: "Sep 2021 — Dec 2021",
      role: "Business System Analyst",
      company: "DreamSoft",
      employment: "Belarus",
      intro:
        "Specs, concepts, guides; process modeling and prototyping. DB structures and GET/POST contracts for integrations.",
      projects: [],
    },
    {
      id: "carbon-games",
      period: "Aug 2021 — Feb 2022",
      role: "UX/UI Designer",
      company: "TheCarbonGames · Upwork",
      employment: "Freelance · Remote · Chicago / Dubai",
      projects: [
        {
          name: "TheCarbonGames",
          domain: "Mobile, Eco Transport",
          description:
            "Carpooling and eco-mobility app. Investor pitch decks, English client communication.",
          result: "1st place Dubai Expo 2022 (Eco Transport)",
        },
      ],
    },
    {
      id: "typography",
      period: "Aug 2010 — Oct 2021",
      role: "Chief Engineer",
      company: "Mogilev Regional Printing House",
      employment: "Full-time · Mogilev",
      intro:
        "Engineering background that shaped a systems approach to product design: specs for software vendors, process automation, equipment upgrades, people management, workplace safety.",
      projects: [],
    },
  ],
};

import type { Localized } from "@/lib/i18n";

type Achievement = {
  id: string;
  title: string;
  eyebrow: string;
  body: string;
  links: readonly { label: string; href: string }[];
};

export const achievements: Localized<readonly Achievement[]> = {
  ru: [
    {
      id: "ontico-mvp",
      title: "AI-продукт с нуля за 6 месяцев",
      eyebrow: "0→1 · OnticoGPT",
      body: "Спроектировал AI-ассистента для инженеров (0→1) на RAG-архитектуре поверх базы 6000+ докладов IT-конференций. 500+ пользователей и 1500+ запросов в первый месяц без платного маркетинга. Retention 10,6%, 40% проходят целевой сценарий",
      links: [{ label: "Кейс", href: "/cases/onticogpt" }],
    },
    {
      id: "eldorado-scale",
      title: "Редизайн для 230+ магазинов Эльдорадо",
      eyebrow: "Retail · Мобильное приложение",
      body: "Редизайн и новые фичи подбора/выдачи товаров для сети из 500+ магазинов. −15% времени подбора, рост adoption мобильной выдачи",
      links: [{ label: "Кейс", href: "/cases/eldorado" }],
    },
    {
      id: "dreamdesign",
      title: "Открыл школу UX/UI дизайна",
      eyebrow: "20+ выпускников · DreamDesign",
      body: "Совместно с DreamSoft обучаю UX/UI дизайнеров до Junior — от практики до трудоустройства через Discord-платформу",
      links: [{ label: "Discord", href: "https://discord.gg/dnxJkBFJuE" }],
    },
    {
      id: "dubai",
      title: "1 место на Dubai Expo 2022",
      eyebrow: "Mobility · TheCarbonGames",
      body: "Категория Eco Transport — мобильное приложение для карпулинга и эко-транспорта, разработано с нуля. Контракт с сетью банков в Дубае",
      links: [
        {
          label: "Expo page",
          href: "https://www.thecarbongames.com/about-us",
        },
      ],
    },
    {
      id: "eskviz",
      title: "Запустил студию с нуля",
      eyebrow: "Full-cycle веб-разработка · Eskviz",
      body: "E2E-подход, но с полной ответственностью за результат: сайты и лендинги под ключ — дизайн, разработка, SEO-продвижение, запуск рекламы — для бизнеса в Беларуси, России и Казахстане",
      links: [
        { label: "eskviz.com", href: "https://eskviz.com" },
        { label: "Telegram", href: "https://t.me/EskvizBot" },
      ],
    },
  ],
  en: [
    {
      id: "ontico-mvp",
      title: "AI product from scratch in 6 months",
      eyebrow: "0→1 · OnticoGPT",
      body: "Designed an AI assistant for engineers (0→1) on a RAG stack over 6000+ IT conference talks. 500+ users and 1500+ queries in month one with no paid marketing. Retention 10.6%, 40% complete the target scenario",
      links: [{ label: "Case", href: "/cases/onticogpt" }],
    },
    {
      id: "eldorado-scale",
      title: "Redesign for 230+ Eldorado stores",
      eyebrow: "Retail · Mobile app",
      body: "Redesign and new picking/fulfillment features for a 500+ store network. −15% pick time, higher mobile fulfillment adoption",
      links: [{ label: "Case", href: "/cases/eldorado" }],
    },
    {
      id: "dreamdesign",
      title: "Launched a UX/UI design school",
      eyebrow: "20+ graduates · DreamDesign",
      body: "With DreamSoft I train UX/UI designers to Junior — practice through job placement via a Discord platform",
      links: [{ label: "Discord", href: "https://discord.gg/dnxJkBFJuE" }],
    },
    {
      id: "dubai",
      title: "1st place at Dubai Expo 2022",
      eyebrow: "Mobility · TheCarbonGames",
      body: "Eco Transport category — a carpooling and eco-mobility app built from scratch. Contract with a Dubai banking network",
      links: [
        {
          label: "Expo page",
          href: "https://www.thecarbongames.com/about-us",
        },
      ],
    },
    {
      id: "eskviz",
      title: "Launched a studio from scratch",
      eyebrow: "Full-cycle web · Eskviz",
      body: "End-to-end ownership: turnkey sites and landings — design, build, SEO, ads — for businesses in Belarus, Russia, and Kazakhstan",
      links: [
        { label: "eskviz.com", href: "https://eskviz.com" },
        { label: "Telegram", href: "https://t.me/EskvizBot" },
      ],
    },
  ],
};

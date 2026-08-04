import type { Locale, Localized } from "@/lib/i18n";

export type CaseCategory =
  | "web"
  | "mobile"
  | "miniapp"
  | "website"
  | "ds"
  | "ai";

export type CaseCard = {
  slug: string;
  title: string;
  client: string;
  period: string;
  role: string;
  category: CaseCategory;
  categoryLabel: string;
  domain: string;
  summary: string;
  cover: string;
  metrics?: { label: string; value: string }[];
};

type CategoryFilter = { id: CaseCategory | "all"; label: string };

export const categoryFilters: Localized<readonly CategoryFilter[]> = {
  ru: [
    { id: "all", label: "Все" },
    { id: "web", label: "Веб-сервисы" },
    { id: "mobile", label: "Мобильные" },
    { id: "miniapp", label: "Миниаппы" },
    { id: "website", label: "Веб-сайты" },
    { id: "ds", label: "Дизайн-системы" },
    { id: "ai", label: "ИИ" },
  ],
  en: [
    { id: "all", label: "All" },
    { id: "web", label: "Web services" },
    { id: "mobile", label: "Mobile" },
    { id: "miniapp", label: "Mini apps" },
    { id: "website", label: "Websites" },
    { id: "ds", label: "Design systems" },
    { id: "ai", label: "AI" },
  ],
};

/** Публичные кейсы на сайте. Остальные временно скрыты. */
export const PUBLISHED_CASE_SLUGS = [
  "onticogpt",
  "eldorado",
  "my-lawyer",
  "floks",
] as const;

export type PublishedCaseSlug = (typeof PUBLISHED_CASE_SLUGS)[number];

const allCasesRu: CaseCard[] = [
  {
    slug: "onticogpt",
    title: "OnticoGPT",
    client: "Ontico (Oleg Bunin Conferences)",
    period: "Июнь 2025 — Декабрь 2025",
    role: "Product Designer",
    category: "ai",
    categoryLabel: "AI / DevTools",
    domain: "AI / B2B SaaS / Developer Tools",
    summary:
      "0→1 AI-ассистент для инженеров на RAG поверх 6000+ докладов IT-конференций. MVP за 6 месяцев: доверие к ответам через источники и таймкоды.",
    cover: "/cases/onticogpt/01-ontico.webp",
    metrics: [
      { label: "Users (мес. 1)", value: "500+" },
      { label: "Queries", value: "1500+" },
      { label: "Retention 2м", value: "10.6%" },
    ],
  },
  {
    slug: "eldorado",
    title: "Подбор и выдача товаров",
    client: "Эльдорадо",
    period: "Апрель 2023 — Сентябрь 2023",
    role: "Product Designer",
    category: "mobile",
    categoryLabel: "Мобильное приложение",
    domain: "Retail / Mobile / Logistics",
    summary:
      "Редизайн Android-приложения для продавцов сети: поиск и выдача товаров со складов в 500+ магазинах. UI-kit с нуля, юзабилити-тесты, запуск в 230+ магазинах.",
    cover: "/cases/eldorado/01-eldorado.webp",
    metrics: [
      { label: "Время подбора", value: "−15%" },
      { label: "Выдача через app", value: "15% → 35%" },
      { label: "Подбор через app", value: "2% → 21%" },
    ],
  },
  {
    slug: "my-lawyer",
    title: "Мой юрист",
    client: "DreamSoft",
    period: "2026",
    role: "Product Designer",
    category: "mobile",
    categoryLabel: "Mobile / PWA",
    domain: "LegalTech / White Label / B2B2C",
    summary:
      "0→1 White Label кабинет клиента банкротства поверх Bitrix24. За 2 месяца продаж: 7 юркомпаний и 50+ скачиваний в Google Play.",
    cover: "/cases/my-lawyer/01-my-lawyer.webp",
    metrics: [
      { label: "B2B-клиенты", value: "7" },
      { label: "Google Play", value: "50+" },
      { label: "Период", value: "2 мес." },
    ],
  },
  {
    slug: "floks",
    title: "Floks.pro",
    client: "Лесрук / ДСТ Урал",
    period: "Январь 2024 — Декабрь 2024",
    role: "Product Designer",
    category: "web",
    categoryLabel: "Веб-сервис",
    domain: "Manufacturing / B2B SaaS",
    summary:
      "0→1 веб-сервис прозрачности производства. Mobile-first, валидация гипотез через Airtable, внедрение на двух заводах, рост производительности >5%.",
    cover: "/cases/floks/01-floks.webp",
    metrics: [
      { label: "Производительность", value: "+5%" },
      { label: "Экономия на единицу", value: "≈4 ч" },
      { label: "Внедрения", value: "2 завода" },
    ],
  },
  {
    slug: "lesruk-ds",
    title: "Дизайн-система Лесрук",
    client: "Лесрук",
    period: "Апрель 2024 — Июнь 2024",
    role: "Product Designer",
    category: "ds",
    categoryLabel: "Дизайн-система",
    domain: "Design System / Web / Storybook",
    summary:
      "ДС на токенах и Ant Design: Base → Alias → Component, Figma Variables, Storybook, гайды и чек-листы. Ускорение фронтенда и онбординг дизайнеров.",
    cover: "/media/cases/lesruk-ds.svg",
  },
  {
    slug: "ftr-dealing",
    title: "Терминал FTR.Dealing",
    client: "FTR.Dealing",
    period: "Январь 2022 — Октябрь 2022",
    role: "Product Designer",
    category: "web",
    categoryLabel: "Веб-сервис",
    domain: "B2B / FinTech",
    summary:
      "Высоконагруженный терминал для брокеров как альтернатива Refinitiv/Bloomberg: мониторы, блоттер, чаты, UI-kit. +35% данных на мониторах, поиск ×3 быстрее.",
    cover: "/media/cases/ftr-dealing.svg",
    metrics: [
      { label: "Данные на экране", value: "+35%" },
      { label: "Скорость поиска", value: "×3" },
    ],
  },
  {
    slug: "kit-crm",
    title: "CRM KIT · БФЛ",
    client: "DreamSoft / KIT",
    period: "Февраль 2025 — 2026",
    role: "Product Designer",
    category: "web",
    categoryLabel: "Веб-сервис",
    domain: "LegalTech / CRM / B2B SaaS",
    summary:
      "0→1 CRM для банкротства физлиц: лид → суд, аналитика, документ-конструктор, кабинет клиента. +30–40% пропускной способности без роста штата.",
    cover: "/media/cases/kit-crm.svg",
    metrics: [
      { label: "Throughput дел", value: "+30–40%" },
      { label: "Запуск", value: "первые продажи" },
    ],
  },
  {
    slug: "alaman",
    title: "Alaman.app",
    client: "DreamSoft",
    period: "Ноябрь 2025 — н.в.",
    role: "Product Designer",
    category: "miniapp",
    categoryLabel: "Telegram Mini App",
    domain: "FinTech / Gamification / B2B2C",
    summary:
      "Mini App для водителей такси в Казахстане: байга, миссии, дуэли, магазин, мультивалютная экономика и интеграция с Яндекс Такси. RU/KZ/EN.",
    cover: "/media/cases/alaman.svg",
  },
];

const allCasesEn: CaseCard[] = [
  {
    slug: "onticogpt",
    title: "OnticoGPT",
    client: "Ontico (Oleg Bunin Conferences)",
    period: "June 2025 — December 2025",
    role: "Product Designer",
    category: "ai",
    categoryLabel: "AI / DevTools",
    domain: "AI / B2B SaaS / Developer Tools",
    summary:
      "0→1 AI assistant for engineers on RAG over 6000+ IT conference talks. MVP in 6 months: answer trust via sources and timestamps.",
    cover: "/cases/onticogpt/01-ontico.webp",
    metrics: [
      { label: "Users (mo. 1)", value: "500+" },
      { label: "Queries", value: "1500+" },
      { label: "Retention 2mo", value: "10.6%" },
    ],
  },
  {
    slug: "eldorado",
    title: "Product picking & fulfillment",
    client: "Eldorado",
    period: "April 2023 — September 2023",
    role: "Product Designer",
    category: "mobile",
    categoryLabel: "Mobile app",
    domain: "Retail / Mobile / Logistics",
    summary:
      "Android redesign for store associates: find and fulfill stock across 500+ stores. UI kit from scratch, usability tests, rolled out to 230+ stores.",
    cover: "/cases/eldorado/01-eldorado.webp",
    metrics: [
      { label: "Pick time", value: "−15%" },
      { label: "Fulfillment via app", value: "15% → 35%" },
      { label: "Picking via app", value: "2% → 21%" },
    ],
  },
  {
    slug: "my-lawyer",
    title: "My Lawyer",
    client: "DreamSoft",
    period: "2026",
    role: "Product Designer",
    category: "mobile",
    categoryLabel: "Mobile / PWA",
    domain: "LegalTech / White Label / B2B2C",
    summary:
      "0→1 white-label bankruptcy client cabinet on Bitrix24. In 2 months of sales: 7 law firms and 50+ Google Play downloads.",
    cover: "/cases/my-lawyer/01-my-lawyer.webp",
    metrics: [
      { label: "B2B clients", value: "7" },
      { label: "Google Play", value: "50+" },
      { label: "Period", value: "2 mo." },
    ],
  },
  {
    slug: "floks",
    title: "Floks.pro",
    client: "Lesruk / DST Ural",
    period: "January 2024 — December 2024",
    role: "Product Designer",
    category: "web",
    categoryLabel: "Web service",
    domain: "Manufacturing / B2B SaaS",
    summary:
      "0→1 production-transparency web service. Mobile-first, hypothesis validation via Airtable, rolled out at two plants, productivity +5%+.",
    cover: "/cases/floks/01-floks.webp",
    metrics: [
      { label: "Productivity", value: "+5%" },
      { label: "Time saved / unit", value: "≈4 h" },
      { label: "Rollouts", value: "2 plants" },
    ],
  },
  {
    slug: "lesruk-ds",
    title: "Lesruk design system",
    client: "Lesruk",
    period: "April 2024 — June 2024",
    role: "Product Designer",
    category: "ds",
    categoryLabel: "Design system",
    domain: "Design System / Web / Storybook",
    summary:
      "Token-based DS on Ant Design: Base → Alias → Component, Figma Variables, Storybook, guides and checklists. Faster frontend and designer onboarding.",
    cover: "/media/cases/lesruk-ds.svg",
  },
  {
    slug: "ftr-dealing",
    title: "FTR.Dealing terminal",
    client: "FTR.Dealing",
    period: "January 2022 — October 2022",
    role: "Product Designer",
    category: "web",
    categoryLabel: "Web service",
    domain: "B2B / FinTech",
    summary:
      "High-load broker terminal as a Refinitiv/Bloomberg alternative: monitors, blotter, chats, UI kit. +35% data on monitors, search ×3 faster.",
    cover: "/media/cases/ftr-dealing.svg",
    metrics: [
      { label: "On-screen data", value: "+35%" },
      { label: "Search speed", value: "×3" },
    ],
  },
  {
    slug: "kit-crm",
    title: "CRM KIT · Bankruptcy",
    client: "DreamSoft / KIT",
    period: "February 2025 — 2026",
    role: "Product Designer",
    category: "web",
    categoryLabel: "Web service",
    domain: "LegalTech / CRM / B2B SaaS",
    summary:
      "0→1 CRM for personal bankruptcy: lead → court, analytics, document builder, client cabinet. +30–40% case throughput without headcount growth.",
    cover: "/media/cases/kit-crm.svg",
    metrics: [
      { label: "Case throughput", value: "+30–40%" },
      { label: "Launch", value: "first sales" },
    ],
  },
  {
    slug: "alaman",
    title: "Alaman.app",
    client: "DreamSoft",
    period: "November 2025 — present",
    role: "Product Designer",
    category: "miniapp",
    categoryLabel: "Telegram Mini App",
    domain: "FinTech / Gamification / B2B2C",
    summary:
      "Mini App for taxi drivers in Kazakhstan: races, missions, duels, shop, multi-currency economy, Yandex Taxi integration. RU/KZ/EN.",
    cover: "/media/cases/alaman.svg",
  },
];

const published = new Set<string>(PUBLISHED_CASE_SLUGS);

function publishedFrom(all: CaseCard[]): CaseCard[] {
  return PUBLISHED_CASE_SLUGS.map((slug) => {
    const item = all.find((c) => c.slug === slug);
    if (!item) throw new Error(`Missing published case: ${slug}`);
    return item;
  });
}

export const casesLocalized: Localized<CaseCard[]> = {
  ru: publishedFrom(allCasesRu),
  en: publishedFrom(allCasesEn),
};

/** Default RU list for server / SSR metadata */
export const cases: CaseCard[] = casesLocalized.ru;

export function isPublishedCase(slug: string): slug is PublishedCaseSlug {
  return published.has(slug);
}

export function getCase(slug: string, locale: Locale = "ru") {
  if (!isPublishedCase(slug)) return undefined;
  return casesLocalized[locale].find((c) => c.slug === slug);
}

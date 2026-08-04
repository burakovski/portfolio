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

export const categoryFilters: { id: CaseCategory | "all"; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "web", label: "Веб-сервисы" },
  { id: "mobile", label: "Мобильные" },
  { id: "miniapp", label: "Миниаппы" },
  { id: "website", label: "Веб-сайты" },
  { id: "ds", label: "Дизайн-системы" },
  { id: "ai", label: "ИИ" },
];

/** Публичные кейсы на сайте. Остальные временно скрыты. */
export const PUBLISHED_CASE_SLUGS = ["onticogpt", "eldorado", "floks"] as const;

export type PublishedCaseSlug = (typeof PUBLISHED_CASE_SLUGS)[number];

const allCases: CaseCard[] = [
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
    cover: "/cases/onticogpt/01-ontico.png",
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
    cover: "/cases/eldorado/01-eldorado.png",
    metrics: [
      { label: "Время подбора", value: "−15%" },
      { label: "Выдача через app", value: "15% → 35%" },
      { label: "Подбор через app", value: "2% → 21%" },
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
    cover: "/cases/floks/01-floks.png",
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

const published = new Set<string>(PUBLISHED_CASE_SLUGS);

export const cases: CaseCard[] = PUBLISHED_CASE_SLUGS.map((slug) => {
  const item = allCases.find((c) => c.slug === slug);
  if (!item) throw new Error(`Missing published case: ${slug}`);
  return item;
});

export function isPublishedCase(slug: string): slug is PublishedCaseSlug {
  return published.has(slug);
}

export function getCase(slug: string) {
  if (!isPublishedCase(slug)) return undefined;
  return cases.find((c) => c.slug === slug);
}

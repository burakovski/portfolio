import type { Localized } from "@/lib/i18n";

export const site = {
  name: "Сергей Бураковский",
  nameEn: "Siarhei Burakouski",
  role: "Product Designer · Senior",
  url: "https://siarheiburakouski.eskviz.com",
  /** RU/CIS HR unlock (utm_campaign=hr) */
  hrUnlock: "https://siarheiburakouski.eskviz.com/hr",
  /** EU/EN HR unlock — English UI + utm_campaign=hr_eu */
  hrUnlockEu: "https://siarheiburakouski.eskviz.com/hr/en",
  telegram: "https://t.me/siarheiburakouski",
  email: "siarheiburakouski@eskviz.com",
  linkedin: "https://www.linkedin.com/in/siarheiburakouski",
  behance: "https://www.behance.net/burakovskidf84",
  dribbble: "https://dribbble.com/siarheiburakouski",
  cvRu: "/cv/cv-ru-designer-burakouski.pdf",
  cvEng: "/cv/cv-en-designer-burakouski.pdf",
  figmaDemo:
    "https://www.figma.com/design/YneDBlKoN6cielAvOmh16L/%F0%9F%8F%A0-Casa-Feliz-%C2%B7-UI-design?node-id=3387-56829",
} as const;

/** Title / OG / Twitter — share + default document meta */
export const siteMeta = {
  title: "Сергей Бураковский — Senior Product Designer",
  description:
    "30+ E2E и 0→1 кейсов в CRM, FinTech и SaaS — системный подход, AI и MCP-инструменты в работе. Кейсы внутри",
} as const;

/** Секции горизонтального скролла на главной — только они в header */
export const homeNavItems = [
  { href: "/#hero", id: "hero", label: "Intro", labelEn: "Intro", roman: "I" },
  {
    href: "/#cases",
    id: "cases",
    label: "Кейсы",
    labelEn: "Cases",
    roman: "II",
  },
  {
    href: "/#process",
    id: "process",
    label: "Процесс",
    labelEn: "Process",
    roman: "III",
  },
  {
    href: "/#achievements",
    id: "achievements",
    label: "Достижения",
    labelEn: "Achievements",
    roman: "IV",
  },
  {
    href: "/#social",
    id: "social",
    label: "Контакты",
    labelEn: "Contacts",
    roman: "V",
  },
  {
    href: "/#contact",
    id: "contact",
    label: "Связаться",
    labelEn: "Contact",
    roman: "VI",
  },
] as const;

export const navChrome = {
  ru: {
    downloadCv: "Скачать CV",
    about: "Обо мне",
    menu: "Меню",
    close: "Закрыть",
  },
  en: {
    downloadCv: "Download CV",
    about: "About",
    menu: "Menu",
    close: "Close",
  },
} as const;

type AboutLink = {
  label: string;
  href: string;
  download?: true;
};

export const aboutLinks: Localized<readonly AboutLink[]> = {
  ru: [
    { label: "Опыт", href: "/experience" },
    { label: "Образование", href: "/education" },
    { label: "Стек", href: "/stack" },
    { label: "Навыки", href: "/skills" },
    {
      label: "Скачать CV",
      href: "/cv/cv-ru-designer-burakouski.pdf",
      download: true,
    },
  ],
  en: [
    { label: "Experience", href: "/experience" },
    { label: "Education", href: "/education" },
    { label: "Stack", href: "/stack" },
    { label: "Skills", href: "/skills" },
    {
      label: "Download CV",
      href: "/cv/cv-en-designer-burakouski.pdf",
      download: true,
    },
  ],
};

/** @deprecated use homeNavItems */
export const navItems = homeNavItems;

type HeroCopy = {
  titles: readonly string[];
  lead: string;
  mission: string;
  proof: string;
  roles: readonly string[];
};

export const hero: Localized<HeroCopy> = {
  ru: {
    titles: ["PRODUCT", "DESIGNER", "MENTOR", "SHIPPER"],
    lead: "Берусь за задачи любой степени неопределённости — и довожу до релиза.",
    mission:
      "Системное инженерное мышление, встроенное в процесс работы с AI и MCP-инструментами. 30+ проектов в CRM, FinTech, SaaS",
    proof:
      "30+ реализованных проектов. Аудит и оптимизация запутанных решений — в логичные, лаконичные и удобные продукты.",
    roles: [
      "UX designer",
      "UI designer",
      "Product designer",
      "Ментор",
      "Интервьюер",
    ],
  },
  en: {
    titles: ["PRODUCT", "DESIGNER", "MENTOR", "SHIPPER"],
    lead: "I take on work at any level of ambiguity — and ship it.",
    mission:
      "Systems engineering mindset, built into how I work with AI and MCP tools. 30+ projects across CRM, FinTech, SaaS",
    proof:
      "30+ shipped projects. Auditing and untangling messy solutions into clear, concise, usable products.",
    roles: [
      "UX designer",
      "UI designer",
      "Product designer",
      "Mentor",
      "Interviewer",
    ],
  },
};

type ImpactPart = { text: string; accent: boolean };
type ImpactWord = { parts: readonly ImpactPart[] };

export const impactStatement: Localized<{ words: readonly ImpactWord[] }> = {
  ru: {
    words: [
      { parts: [{ text: "БОЛЕЕ", accent: false }] },
      { parts: [{ text: "30", accent: true }] },
      { parts: [{ text: "ПРОЕКТОВ", accent: false }] },
      { parts: [{ text: "ВРЕЛИЗЕ", accent: true }] },
      { parts: [{ text: "В", accent: false }, { text: "CRM", accent: true }] },
      { parts: [{ text: "FINTECH", accent: false }] },
      { parts: [{ text: "&", accent: false }] },
      { parts: [{ text: "SAAS", accent: true }] },
    ],
  },
  en: {
    words: [
      { parts: [{ text: "MORE", accent: false }, { text: "THAN", accent: false }] },
      { parts: [{ text: "30", accent: true }] },
      { parts: [{ text: "PROJECTS", accent: false }] },
      { parts: [{ text: "SHIPPED", accent: true }] },
      { parts: [{ text: "IN", accent: false }, { text: "CRM", accent: true }] },
      { parts: [{ text: "FINTECH", accent: false }] },
      { parts: [{ text: "&", accent: false }] },
      { parts: [{ text: "SAAS", accent: true }] },
    ],
  },
};

export const aboutIntro: Localized<readonly string[]> = {
  ru: [
    "Меня зовут Сергей Бураковский, я Product Designer из Беларуси (GMT+3). До дизайна десять лет проработал инженером, что определило мой системный подход, с которым я работал на 30+ проектах в CRM, FinTech и SaaS, а также в Eco и Health Tech.",
    "С неопределённостью на входе сталкиваюсь постоянно — раскладываю задачу на понятные шаги и довожу до релиза.",
    "Есть самозанятость в Беларуси, ГПХ в России — открыт к работе с любой страной, если удалённый формат и разница часовых поясов не проблема.",
    "Если у вас есть проект, над которым было бы интересно посотрудничать — пишите, обсудим",
  ],
  en: [
    "I’m Siarhei Burakouski, a Product Designer from Belarus (GMT+3). Before design I spent ten years as an engineer — that systems mindset shaped how I’ve shipped 30+ projects across CRM, FinTech, SaaS, Eco, and Health Tech.",
    "Ambiguity on intake is normal for me — I break the brief into clear steps and take it to release.",
    "I’m set up as a sole trader in Belarus and can work under Russian civil contracts — open to any country if remote work and time zones are fine.",
    "If you have a project worth collaborating on — write me, let’s talk.",
  ],
};

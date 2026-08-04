export const site = {
  name: "Сергей Бураковский",
  nameEn: "Siarhei Burakouski",
  role: "Product Designer · Senior",
  telegram: "https://t.me/siarheiburakouski",
  email: "hello@eskviz.com",
  linkedin: "https://www.linkedin.com/in/siarheiburakouski",
  behance: "https://www.behance.net/burakovskidf84",
  dribbble: "https://dribbble.com/siarheiburakouski",
  cvRu: "/cv/cv-ru-product-designer-siarhei%20burakouski.pdf",
  cvEng: "/cv/cv-eng-product-designer-siarhei%20burakouski.pdf",
  figmaDemo:
    "https://www.figma.com/design/YneDBlKoN6cielAvOmh16L/%F0%9F%8F%A0-Casa-Feliz-%C2%B7-UI-design?node-id=3387-56829",
} as const;

/** Секции горизонтального скролла на главной — только они в header */
export const homeNavItems = [
  { href: "/#hero", id: "hero", label: "Intro", roman: "I" },
  { href: "/#cases", id: "cases", label: "Кейсы", roman: "II" },
  { href: "/#process", id: "process", label: "Процесс", roman: "III" },
  {
    href: "/#achievements",
    id: "achievements",
    label: "Достижения",
    roman: "IV",
  },
  { href: "/#social", id: "social", label: "Контакты", roman: "V" },
  { href: "/#contact", id: "contact", label: "Связаться", roman: "VI" },
] as const;

/** Хаб «Обо мне» */
export const aboutLinks = [
  { label: "Опыт", href: "/experience" },
  { label: "Образование", href: "/education" },
  { label: "Стек", href: "/stack" },
  { label: "Навыки", href: "/skills" },
  {
    label: "Скачать CV",
    href: "/cv/cv-ru-product-designer-siarhei%20burakouski.pdf",
    download: true as const,
  },
] as const;

/** @deprecated use homeNavItems */
export const navItems = homeNavItems;

export const hero = {
  // Product Designer / Mentor — роли; Shipper как смысловой ярлык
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
} as const;

export const impactStatement = {
  lines: [
    { text: "БОЛЕЕ", accent: false },
    { text: "30", accent: true },
    { text: "ПРОЕКТОВ", accent: false },
    { text: "В РЕЛИЗЕ", accent: true },
    { text: "В", accent: false },
    { text: "CRM", accent: true },
    { text: "FINTECH", accent: false },
    { text: "&", accent: false },
    { text: "SAAS", accent: true },
  ],
} as const;

export const aboutIntro = [
  "Меня зовут Сергей Бураковский, я Product Designer из Беларуси (GMT+3). До дизайна десять лет проработал инженером, что определило мой системный подход, с которым я работал на 30+ проектах в CRM, FinTech и SaaS, а также в Eco и Health Tech.",
  "С неопределённостью на входе сталкиваюсь постоянно — раскладываю задачу на понятные шаги и довожу до релиза.",
  "Есть самозанятость в Беларуси, ГПХ в России — открыт к работе с любой страной, если удалённый формат и разница часовых поясов не проблема.",
  "Если у вас есть проект, над которым было бы интересно посотрудничать — пишите, обсудим.",
] as const;

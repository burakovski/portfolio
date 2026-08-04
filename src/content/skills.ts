export type SkillGroup = {
  title: string;
  items: readonly string[];
};

export const skillGroups: readonly SkillGroup[] = [
  {
    title: "Research & Flows",
    items: [
      "User Flows, CJM, JTBD — с ошибочными и fallback-ветвями для web и mobile",
      "UX-исследования: глубинные интервью, юзабилити-тесты, перевод фидбэка в задачи",
    ],
  },
  {
    title: "AI Interfaces",
    items: [
      "UX AI-интерфейсов: стриминг ответов, уверенность модели, таймауты и fallback UI",
      "Conversational UI и Prompt Design: семантический поиск, цитирование источников",
      "AI/ML продукты: accuracy / precision / recall, разбор AI-инцидентов",
      "Запуск AI: мониторинг в проде",
    ],
  },
  {
    title: "UI & Prototyping",
    items: [
      "Hi-fi в Figma: accessibility, микровзаимодействия, motion",
      "Прототипы от low-fi до интерактивных hi-fi (Figma, Cursor)",
    ],
  },
  {
    title: "Design Systems",
    items: [
      "Design Tokens, Figma Variables, Token Studio, AntD / shadcn / MUI",
    ],
  },
  {
    title: "Product & Metrics",
    items: [
      "Метрики и KPI: UX Metrics, retention, конверсия онбординга, фреймворки приоритизации",
      "Role-based B2B SaaS: CRM, ERP, дашборды, админки",
    ],
  },
  {
    title: "Process & Leadership",
    items: [
      "Дизайн-процесс: ревью, чеклисты, синк с PM/dev до production",
      "Менторство дизайнеров, стандарты качества, база знаний",
      "Защита решений перед стейкхолдерами, работа с неопределённостью, гипотеза → MVP",
    ],
  },
] as const;

export const languages = [{ name: "Английский", level: "B2" }] as const;

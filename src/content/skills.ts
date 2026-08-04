import type { Localized } from "@/lib/i18n";

export type SkillGroup = {
  title: string;
  items: readonly string[];
};

export const skillGroups: Localized<readonly SkillGroup[]> = {
  ru: [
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
  ],
  en: [
    {
      title: "Research & Flows",
      items: [
        "User Flows, CJM, JTBD — with error and fallback branches for web and mobile",
        "UX research: deep interviews, usability tests, turning feedback into work",
      ],
    },
    {
      title: "AI Interfaces",
      items: [
        "AI interface UX: streaming answers, model confidence, timeouts and fallback UI",
        "Conversational UI & Prompt Design: semantic search, source citation",
        "AI/ML products: accuracy / precision / recall, AI incident teardown",
        "AI launch: production monitoring",
      ],
    },
    {
      title: "UI & Prototyping",
      items: [
        "Hi-fi in Figma: accessibility, micro-interactions, motion",
        "Prototypes from low-fi to interactive hi-fi (Figma, Cursor)",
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
        "Metrics & KPI: UX Metrics, retention, onboarding conversion, prioritization frameworks",
        "Role-based B2B SaaS: CRM, ERP, dashboards, admin panels",
      ],
    },
    {
      title: "Process & Leadership",
      items: [
        "Design process: reviews, checklists, PM/dev sync through production",
        "Mentoring designers, quality standards, knowledge base",
        "Defending decisions with stakeholders, working with ambiguity, hypothesis → MVP",
      ],
    },
  ],
};

export const languages: Localized<readonly { name: string; level: string }[]> = {
  ru: [{ name: "Английский", level: "B2" }],
  en: [{ name: "English", level: "B2" }],
};

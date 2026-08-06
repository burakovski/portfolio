import type { Localized } from "@/lib/i18n";

type ProcessPhase = {
  id: string;
  label: string;
  labelLocal: string;
  activities: readonly string[];
};

/** Public card meta — no destination URLs (those live in process-artifact-urls). */
export type ProcessExample = {
  id: string;
  tag: string;
  title: string;
  description: string;
};

export const processPhases: Localized<readonly ProcessPhase[]> = {
  ru: [
    {
      id: "discover",
      label: "Discover",
      labelLocal: "Исследование",
      activities: [
        "Бизнес-анализ и desk research",
        "AI-агенты для сбора и структурирования базы исследований",
        "Интервью со стейкхолдерами и пользователями",
        "Конкурентный анализ / бенчмаркинг",
        "CJM, JTBD, оценка текущих flows",
      ],
    },
    {
      id: "define",
      label: "Define & Ideate",
      labelLocal: "Анализ и идеи",
      activities: [
        "Формулировка проблем и гипотез",
        "AI для быстрой генерации и проверки вариантов гипотез",
        "Метрики успеха с бизнесом",
        "User Flows, IA, Feature Map",
        "Приоритизация (RICE / MoSCoW)",
      ],
    },
    {
      id: "design",
      label: "Design",
      labelLocal: "Дизайн",
      activities: [
        "Концепт и вайрфреймы",
        "Hi-fi прототипы в Figma",
        "Cursor / Claude Code для быстрой сборки интерактивных прототипов и MVP",
        "UI-kit / токены / дизайн-система",
        "Спеки и сопровождение разработки",
      ],
    },
    {
      id: "test",
      label: "Test & Launch",
      labelLocal: "Тест и запуск",
      activities: [
        "Usability-тесты (Maze, мысли вслух)",
        "AI для синтеза и приоритизации инсайтов из тестов",
        "Итерации по инсайтам",
        "Дизайн-ревью на устройствах",
        "Метрики после релиза",
      ],
    },
  ],
  en: [
    {
      id: "discover",
      label: "Discover",
      labelLocal: "Research",
      activities: [
        "Business analysis & desk research",
        "AI agents to collect and structure a research base",
        "Stakeholder and user interviews",
        "Competitive analysis / benchmarking",
        "CJM, JTBD, current-flow audit",
      ],
    },
    {
      id: "define",
      label: "Define & Ideate",
      labelLocal: "Analysis & ideas",
      activities: [
        "Problem and hypothesis framing",
        "AI to generate and stress-test hypothesis options fast",
        "Success metrics with the business",
        "User Flows, IA, Feature Map",
        "Prioritization (RICE / MoSCoW)",
      ],
    },
    {
      id: "design",
      label: "Design",
      labelLocal: "Design",
      activities: [
        "Concept and wireframes",
        "Hi-fi prototypes in Figma",
        "Cursor / Claude Code for fast interactive prototypes and MVPs",
        "UI kit / tokens / design system",
        "Specs and design support through build",
      ],
    },
    {
      id: "test",
      label: "Test & Launch",
      labelLocal: "Test & launch",
      activities: [
        "Usability tests (Maze, think-aloud)",
        "AI to synthesize and prioritize test insights",
        "Iterations from insights",
        "Device design reviews",
        "Post-release metrics",
      ],
    },
  ],
};

export const processExamples: Localized<readonly ProcessExample[]> = {
  ru: [
    {
      id: "ux-research",
      tag: "Google Sheets",
      title: "UX Research на Discovery",
      description: "База исследований, собираемая через AI-агентов",
    },
    {
      id: "competitive-analysis",
      tag: "Figma Slides",
      title: "Конкурентный анализ",
      description: "Пример анализа на проекте мобильного приложения 0→1",
    },
    {
      id: "user-flow",
      tag: "Figma Jam",
      title: "User Flow",
      description:
        "Проект KIT CRM, сервис для юридических компаний по банкротству физлиц",
    },
    {
      id: "design-system",
      tag: "Figma",
      title: "Design System",
      description:
        "Дизайн-система на токенах и модах, на базе shadcn с собственной структурой компонентов, layout'ов и шаблонов",
    },
    {
      id: "kit-design",
      tag: "Figma",
      title: "Design",
      description:
        "Дизайн продукта КИТ CRM для юридических компаний в сфере банкротства физлиц — на базе библиотеки компонентов с фреймворком MUI",
    },
    {
      id: "cabinet-deck",
      tag: "Figma Slides",
      title: "Презентация ЛК",
      description:
        "Презентация личного кабинета для B2B-клиентов в юридической сфере",
    },
    {
      id: "kit-site",
      tag: "GitLab",
      title: "Многостраничный сайт",
      description:
        "Vibecoded сайт для экосистемы банкротства. Собрано через AI-инструменты (Cursor/Claude Code) — от идеи до рабочей версии, без ручного кодирования",
    },
  ],
  en: [
    {
      id: "ux-research",
      tag: "Google Sheets",
      title: "UX Research on Discovery",
      description: "Research base assembled with AI agents",
    },
    {
      id: "competitive-analysis",
      tag: "Figma Slides",
      title: "Competitive analysis",
      description: "Example from a 0→1 mobile app project",
    },
    {
      id: "user-flow",
      tag: "Figma Jam",
      title: "User Flow",
      description:
        "KIT CRM — a service for law firms handling personal bankruptcy",
    },
    {
      id: "design-system",
      tag: "Figma",
      title: "Design System",
      description:
        "Token- and mode-based design system on shadcn with a custom component, layout, and template structure",
    },
    {
      id: "kit-design",
      tag: "Figma",
      title: "Design",
      description:
        "KIT CRM product design for law firms in personal bankruptcy — built on an MUI component library",
    },
    {
      id: "cabinet-deck",
      tag: "Figma Slides",
      title: "Client cabinet deck",
      description: "Client cabinet presentation for B2B legal clients",
    },
    {
      id: "kit-site",
      tag: "GitLab",
      title: "Multi-page site",
      description:
        "Vibe-coded site for a bankruptcy ecosystem. Built with AI tools (Cursor/Claude Code) — idea to working version without hand-coding",
    },
  ],
};

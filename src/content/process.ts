import type { Localized } from "@/lib/i18n";

type ProcessPhase = {
  id: string;
  label: string;
  labelLocal: string;
  activities: readonly string[];
};

type ProcessExample = {
  tag: string;
  title: string;
  description: string;
  href: string;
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
      tag: "Google Sheets",
      title: "UX Research на Discovery",
      description: "База исследований, собираемая через AI-агентов",
      href: "https://docs.google.com/spreadsheets/d/19-spf0AmUazGxzbA1wlFtuymg43b0sP3OJlGwTKRcxA/edit?usp=sharing",
    },
    {
      tag: "Figma Slides",
      title: "Конкурентный анализ",
      description: "Пример анализа на проекте мобильного приложения 0→1",
      href: "https://www.figma.com/deck/hmRUaP31eUZQWuVOBhyV8l",
    },
    {
      tag: "Figma Jam",
      title: "User Flow",
      description:
        "Проект KIT CRM, сервис для юридических компаний по банкротству физлиц",
      href: "https://www.figma.com/board/Sz6hSEdj4RpWmWklzVHQBV/User-flow?node-id=333-1535&p=f&t=nyhtuGdnAa04XYos-11",
    },
    {
      tag: "Figma",
      title: "Design System",
      description:
        "Дизайн-система на токенах и модах, на базе shadcn с собственной структурой компонентов, layout'ов и шаблонов",
      href: "https://www.figma.com/design/id4Disv9DDkRI11bYPLjjh/WowDao-UI--Copy-?node-id=0-1&p=f&t=eXc3YfhytcVFzgGQ-11",
    },
    {
      tag: "Figma",
      title: "Design",
      description:
        "Дизайн продукта КИТ CRM для юридических компаний в сфере банкротства физлиц — на базе библиотеки компонентов с фреймворком MUI",
      href: "https://www.figma.com/design/51S0IxyUGGuqD2W0wX3TFa/%F0%9F%90%8B-KIT-%D0%91%D0%A4%D0%9B-%C2%B7-UI-design--Copy-?node-id=6-6183&p=f&t=Jbzl7Uzt7EXbiZui-11",
    },
    {
      tag: "Figma Slides",
      title: "Презентация ЛК",
      description:
        "Презентация личного кабинета для B2B-клиентов в юридической сфере",
      href: "https://www.figma.com/deck/zzkqtsOrRbveblhPL3r6Uf",
    },
    {
      tag: "GitLab",
      title: "Многостраничный сайт",
      description:
        "Vibecoded сайт для экосистемы банкротства. Собрано через AI-инструменты (Cursor/Claude Code) — от идеи до рабочей версии, без ручного кодирования",
      href: "https://gitlab.com/burakovskiserje/kit-corporate",
    },
  ],
  en: [
    {
      tag: "Google Sheets",
      title: "UX Research on Discovery",
      description: "Research base assembled with AI agents",
      href: "https://docs.google.com/spreadsheets/d/19-spf0AmUazGxzbA1wlFtuymg43b0sP3OJlGwTKRcxA/edit?usp=sharing",
    },
    {
      tag: "Figma Slides",
      title: "Competitive analysis",
      description: "Example from a 0→1 mobile app project",
      href: "https://www.figma.com/deck/hmRUaP31eUZQWuVOBhyV8l",
    },
    {
      tag: "Figma Jam",
      title: "User Flow",
      description:
        "KIT CRM — a service for law firms handling personal bankruptcy",
      href: "https://www.figma.com/board/Sz6hSEdj4RpWmWklzVHQBV/User-flow?node-id=333-1535&p=f&t=nyhtuGdnAa04XYos-11",
    },
    {
      tag: "Figma",
      title: "Design System",
      description:
        "Token- and mode-based design system on shadcn with a custom component, layout, and template structure",
      href: "https://www.figma.com/design/id4Disv9DDkRI11bYPLjjh/WowDao-UI--Copy-?node-id=0-1&p=f&t=eXc3YfhytcVFzgGQ-11",
    },
    {
      tag: "Figma",
      title: "Design",
      description:
        "KIT CRM product design for law firms in personal bankruptcy — built on an MUI component library",
      href: "https://www.figma.com/design/51S0IxyUGGuqD2W0wX3TFa/%F0%9F%90%8B-KIT-%D0%91%D0%A4%D0%9B-%C2%B7-UI-design--Copy-?node-id=6-6183&p=f&t=Jbzl7Uzt7EXbiZui-11",
    },
    {
      tag: "Figma Slides",
      title: "Client cabinet deck",
      description: "Client cabinet presentation for B2B legal clients",
      href: "https://www.figma.com/deck/zzkqtsOrRbveblhPL3r6Uf",
    },
    {
      tag: "GitLab",
      title: "Multi-page site",
      description:
        "Vibe-coded site for a bankruptcy ecosystem. Built with AI tools (Cursor/Claude Code) — idea to working version without hand-coding",
      href: "https://gitlab.com/burakovskiserje/kit-corporate",
    },
  ],
};

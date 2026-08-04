import type { DeepStringify, Localized } from "@/lib/i18n";

/** Hardcoded narrative strings from case body TSX (not shared chrome — see ui.ts). */

const _onticoBodyCopy = {
  ru: {
    sections: {
      overview: { eyebrow: "01 · Исследование", title: "Project", accent: "overview" },
      process: { eyebrow: "Процесс", title: "От discover", accent: "до launch" },
      solution: { eyebrow: "02 · Решение", title: "Не ещё один", accent: "AI-чат" },
      research: { eyebrow: "03 · Исследования", title: "Ограничения", accent: "до старта" },
      preUi: { eyebrow: "04 · Pre-UI", title: "Юзабилити до", accent: "интерфейса" },
      iterations: { eyebrow: "05 · Итерации", title: "Данные → диагноз →", accent: "решение" },
      results: { eyebrow: "Результаты", title: "Что", accent: "получили" },
    },
    headings: {
      problem: "Проблема",
      task: "Задача",
      limits: "Ограничения",
      hypotheses: "Гипотезы",
      successMetrics: "Метрики успеха",
      learnings: "Чему научил проект",
    },
    solutionLead:
      "Вместо «очередного AI-чата» OnticoGPT спроектирован как рабочий инструмент для принятия инженерных решений, где интерфейс — ключ к доверию.",
    audiencePrefix: "Аудитория: ",
    constraints: {
      product: "Продуктовые",
      launch: "Контекст запуска",
      start: "Точка старта",
      volume: "Объём",
    },
    preUi: {
      contextLabel: "На pre-UI версии продукта",
      intro:
        "До проектирования интерфейса у нас уже был работающий RAG-чат — без навигации, без дизайна, просто текстовый ввод, на котором было запущено тестирование",
      hypothesisLabel: "Гипотеза",
      resultLabel: "Вывод",
      insightLabel: "Инсайт",
    },
    moscow: {
      title: "Приоритезация по MoSCoW",
      intro:
        "После тестирования на pre-UI версии и интервью с экспертами накопился большой список фич и задач. Вместе с product manager мы приоритизировали их по MoSCoW — чтобы определить скоуп MVP и не уйти в бесконечную доработку до запуска",
    },
    iterationsLead: "Сначала всё, что влияет на доверие к ответу, затем — на удержание",
    iteration1: {
      label: "Итерация 1",
      title: "Навигация и чат",
      findingsTitle: "Ключевые выводы после итерации #1",
      findingsLead:
        "Первая итерация тестировалась внутри команды и на конференции TeamLead Conf 2025. Результаты показали что продукт работает — но удерживает не всех",
    },
    iteration2: {
      label: "Итерация 2",
      title: "Онбординг, источники, навигация по знаниям",
      findingsTitle: "Ключевые выводы",
      findingsLead:
        "Вторая итерация запущена — сбор метрик в процессе. Первые наблюдения показывают рост глубины использования: пользователи возвращаются к истории чатов и используют фильтры для уточнения запросов.",
    },
    decisionLabels: {
      problem: "Проблема",
      solution: "Решение",
      result: "Результат",
      process: "Процесс",
    },
    aria: {
      navigation: "Навигация",
      chatDesign: "Дизайн чата",
      feedback: "Обратная связь",
    },
    alts: {
      meme: "Сравнение Google, YouTube, ChatGPT и OnticoGPT",
      brand: "OnticoGPT — продукт для инженеров",
      flow: "User flow OnticoGPT",
      phoneWelcome: "Mobile welcome OnticoGPT",
      navSystem: "Навигация личного кабинета",
      feedbackUi: "Форма оценки ответа",
      conf: "TeamLead Conf 2025",
      devices: "Сценарии OnticoGPT на устройствах",
      onboarding: "Product Tour онбординг",
      sources: "Side panel источников",
      filters: "Фильтры в строке запроса",
      feedback: "Оценка ответа OnticoGPT",
    },
    flowCaption: "Сценарий: retrieval → generating → done · источники · фидбек",
    footerBrand: "OnticoGPT",
  },
  en: {
    sections: {
      overview: { eyebrow: "01 · Discovery", title: "Project", accent: "overview" },
      process: { eyebrow: "Process", title: "From discover", accent: "to launch" },
      solution: { eyebrow: "02 · Solution", title: "Not another", accent: "AI chat" },
      research: { eyebrow: "03 · Research", title: "Constraints", accent: "before kickoff" },
      preUi: { eyebrow: "04 · Pre-UI", title: "Usability before", accent: "the interface" },
      iterations: { eyebrow: "05 · Iterations", title: "Data → diagnosis →", accent: "solution" },
      results: { eyebrow: "Results", title: "What we", accent: "delivered" },
    },
    headings: {
      problem: "Problem",
      task: "Goal",
      limits: "Constraints",
      hypotheses: "Hypotheses",
      successMetrics: "Success metrics",
      learnings: "What the project taught me",
    },
    solutionLead:
      "Rather than “yet another AI chat,” OnticoGPT was designed as a working tool for engineering decisions—where the interface is the key to trust.",
    audiencePrefix: "Audience: ",
    constraints: {
      product: "Product",
      launch: "Launch context",
      start: "Starting point",
      volume: "Scope",
    },
    preUi: {
      contextLabel: "On the pre-UI product version",
      intro:
        "Before designing the interface we already had a working RAG chat—no navigation, no design, just a text input that we used for testing",
      hypothesisLabel: "Hypothesis",
      resultLabel: "Outcome",
      insightLabel: "Insight",
    },
    moscow: {
      title: "MoSCoW prioritization",
      intro:
        "After pre-UI testing and expert interviews we had a long list of features and tasks. Together with the product manager we prioritized them with MoSCoW—to define MVP scope and avoid endless pre-launch polish",
    },
    iterationsLead: "First everything that affects answer trust, then retention",
    iteration1: {
      label: "Iteration 1",
      title: "Navigation and chat",
      findingsTitle: "Key takeaways after iteration #1",
      findingsLead:
        "The first iteration was tested internally and at TeamLead Conf 2025. Results showed the product works—but it doesn't retain everyone",
    },
    iteration2: {
      label: "Iteration 2",
      title: "Onboarding, sources, knowledge navigation",
      findingsTitle: "Key takeaways",
      findingsLead:
        "The second iteration is live—metrics collection in progress. Early observations show deeper usage: people return to chat history and use filters to refine queries.",
    },
    decisionLabels: {
      problem: "Problem",
      solution: "Solution",
      result: "Result",
      process: "Process",
    },
    aria: {
      navigation: "Navigation",
      chatDesign: "Chat design",
      feedback: "Feedback",
    },
    alts: {
      meme: "Comparison of Google, YouTube, ChatGPT, and OnticoGPT",
      brand: "OnticoGPT — product for engineers",
      flow: "OnticoGPT user flow",
      phoneWelcome: "OnticoGPT mobile welcome",
      navSystem: "Personal account navigation",
      feedbackUi: "Answer rating form",
      conf: "TeamLead Conf 2025",
      devices: "OnticoGPT scenarios across devices",
      onboarding: "Product Tour onboarding",
      sources: "Sources side panel",
      filters: "Query bar filters",
      feedback: "OnticoGPT answer rating",
    },
    flowCaption: "Flow: retrieval → generating → done · sources · feedback",
    footerBrand: "OnticoGPT",
  },
} as const;
export const onticoBodyCopy: Localized<DeepStringify<(typeof _onticoBodyCopy)["ru"]>> = _onticoBodyCopy as unknown as Localized<DeepStringify<(typeof _onticoBodyCopy)["ru"]>>;

const _eldoradoBodyCopy = {
  ru: {
    sections: {
      overview: { eyebrow: "01 · Исследование", title: "Project", accent: "overview" },
      process: { eyebrow: "Процесс", title: "От discover", accent: "до launch" },
      solution: { eyebrow: "02 · Решение", title: "Гипотезы и", accent: "метрики" },
      research: { eyebrow: "03 · Исследования", title: "Исследования и", accent: "аналитика" },
      iterations: { eyebrow: "04 · Итерации", title: "Дизайн", accent: "итерации" },
      usability: { eyebrow: "05 · Тестирование", title: "Юзабилити и", accent: "гипотезы" },
      launch: { eyebrow: "06 · Запуск", title: "Тестирование и", accent: "запуск" },
      results: { eyebrow: "Результаты", title: "Что", accent: "получили" },
    },
    headings: {
      problem: "Проблема",
      task: "Задача",
      platform: "Платформа",
      hypotheses: "Гипотезы",
      successMetrics: "Метрики успеха",
    },
    platformDisplay: "Android · TSD",
    alts: {
      researchAudit: "Проблемы навигации в старом приложении",
      researchWide: "Аудит предыдущего приложения Eldorado",
      brandMock: "Визуальная концепция приложения Eldorado",
      iter1Devices: "Подбор и раскладка на устройствах",
      usabilityPhone: "Прототип для юзабилити-тестирования",
      afterUsability: "Экраны после юзабилити",
      conclusions: "Итерации интерфейса после юзабилити",
      iter2: "Поиск, профиль и домашний экран",
      iter3: "Сценарии выдачи заказов",
      delivery: "Выдача заказов в приложении",
      screenflow: "Screen flow сложных сценариев",
      finale: "Финальные экраны приложения Eldorado",
    },
    footerBrand: "Eldorado",
  },
  en: {
    sections: {
      overview: { eyebrow: "01 · Discovery", title: "Project", accent: "overview" },
      process: { eyebrow: "Process", title: "From discover", accent: "to launch" },
      solution: { eyebrow: "02 · Solution", title: "Hypotheses and", accent: "metrics" },
      research: { eyebrow: "03 · Research", title: "Research and", accent: "analytics" },
      iterations: { eyebrow: "04 · Iterations", title: "Design", accent: "iterations" },
      usability: { eyebrow: "05 · Testing", title: "Usability and", accent: "hypotheses" },
      launch: { eyebrow: "06 · Launch", title: "Testing and", accent: "rollout" },
      results: { eyebrow: "Results", title: "What we", accent: "delivered" },
    },
    headings: {
      problem: "Problem",
      task: "Goal",
      platform: "Platform",
      hypotheses: "Hypotheses",
      successMetrics: "Success metrics",
    },
    platformDisplay: "Android · TSD",
    alts: {
      researchAudit: "Navigation issues in the legacy app",
      researchWide: "Audit of the previous Eldorado app",
      brandMock: "Eldorado app visual concept",
      iter1Devices: "Picking and putaway across devices",
      usabilityPhone: "Usability testing prototype",
      afterUsability: "Screens after usability testing",
      conclusions: "Interface iterations after usability testing",
      iter2: "Search, profile, and home screen",
      iter3: "Order handoff scenarios",
      delivery: "Order handoff in the app",
      screenflow: "Screen flow for complex scenarios",
      finale: "Final Eldorado app screens",
    },
    footerBrand: "Eldorado",
  },
} as const;
export const eldoradoBodyCopy: Localized<DeepStringify<(typeof _eldoradoBodyCopy)["ru"]>> = _eldoradoBodyCopy as unknown as Localized<DeepStringify<(typeof _eldoradoBodyCopy)["ru"]>>;

const _floksBodyCopy = {
  ru: {
    sections: {
      overview: { eyebrow: "01 · Исследование", title: "Project", accent: "overview" },
      process: { eyebrow: "Процесс", title: "От discover", accent: "до launch" },
      solution: { eyebrow: "02 · Решение", title: "Гипотезы и", accent: "метрики" },
      approach1: { eyebrow: "03 · Подход #1", title: "Исследование и", accent: "гипотезы" },
      approach2: { eyebrow: "04 · Подход #2", title: "Глубинное интервью и", accent: "новые гипотезы" },
      results: { eyebrow: "Результаты", title: "Что", accent: "получили" },
    },
    headings: {
      problem: "Проблема",
      task: "Задача",
      platform: "Платформа",
      hypotheses: "Гипотезы",
      successMetrics: "Метрики успеха",
      scenarioHypothesis: "Гипотеза:",
      scenarioMetrics: "Метрики:",
    },
    platformDisplay: "PWA · Desktop web",
    alts: {
      discovery: "Исследование и начальные гипотезы Floks",
      solution: "Юзабилити и проверка гипотез Floks",
      usability: "Глубинные интервью Floks",
      iter1: "Итерация #1 · MVP на No-Code платформе",
      iter3: "Итерация #3 · Диспетчер / desktop",
      finale: "Финальные экраны Floks",
    },
    iterAltPattern: "{title} · {subtitle}",
    footerBrand: "Floks.pro",
  },
  en: {
    sections: {
      overview: { eyebrow: "01 · Discovery", title: "Project", accent: "overview" },
      process: { eyebrow: "Process", title: "From discover", accent: "to launch" },
      solution: { eyebrow: "02 · Solution", title: "Hypotheses and", accent: "metrics" },
      approach1: { eyebrow: "03 · Approach #1", title: "Research and", accent: "hypotheses" },
      approach2: { eyebrow: "04 · Approach #2", title: "Depth interviews and", accent: "new hypotheses" },
      results: { eyebrow: "Results", title: "What we", accent: "delivered" },
    },
    headings: {
      problem: "Problem",
      task: "Goal",
      platform: "Platform",
      hypotheses: "Hypotheses",
      successMetrics: "Success metrics",
      scenarioHypothesis: "Hypothesis:",
      scenarioMetrics: "Metrics:",
    },
    platformDisplay: "PWA · Desktop web",
    alts: {
      discovery: "Floks research and initial hypotheses",
      solution: "Floks usability and hypothesis validation",
      usability: "Floks depth interviews",
      iter1: "Iteration #1 · No-code MVP",
      iter3: "Iteration #3 · Dispatcher / desktop",
      finale: "Final Floks screens",
    },
    iterAltPattern: "{title} · {subtitle}",
    footerBrand: "Floks.pro",
  },
} as const;
export const floksBodyCopy: Localized<DeepStringify<(typeof _floksBodyCopy)["ru"]>> = _floksBodyCopy as unknown as Localized<DeepStringify<(typeof _floksBodyCopy)["ru"]>>;

const _myLawyerBodyCopy = {
  ru: {
    sections: {
      overview: { eyebrow: "01 · Исследование", title: "Project", accent: "overview" },
      process: { eyebrow: "Процесс", title: "От discover", accent: "до launch" },
      context: { eyebrow: "02 · Контекст" },
      fork: { eyebrow: "03 · Развилка" },
      decisions: { eyebrow: "04 · Решения", title: "Шесть продуктовых", accent: "решений" },
      results: { eyebrow: "Результаты", title: "Что", accent: "получили" },
    },
    headings: {
      problem: "Проблема",
      task: "Задача",
      limits: "Ограничения",
      learnings: "Чему научил проект",
      constraintsArchitecture: "Ограничения, которые задали архитектуру",
    },
    contextGoalPrefix: "Цель: ",
    decisionsLead:
      "От интеграции с CRM до White Label — решения, которые держат продукт на разных юркомпаниях без ломки их процессов",
    alts: {
      logo: "Мой юрист",
      context: "Контекст продукта «Мой юрист»",
      fork: "Ключевая развилка: перевод смысла, а не CRM",
      decisionB: "Статусы и сценарии клиента",
      decisionA: "Интеграция кабинета с Bitrix24",
      finale: "Финальные экраны «Мой юрист»",
    },
  },
  en: {
    sections: {
      overview: { eyebrow: "01 · Discovery", title: "Project", accent: "overview" },
      process: { eyebrow: "Process", title: "From discover", accent: "to launch" },
      context: { eyebrow: "02 · Context" },
      fork: { eyebrow: "03 · Fork in the road" },
      decisions: { eyebrow: "04 · Decisions", title: "Six product", accent: "decisions" },
      results: { eyebrow: "Results", title: "What we", accent: "delivered" },
    },
    headings: {
      problem: "Problem",
      task: "Goal",
      limits: "Constraints",
      learnings: "What the project taught me",
      constraintsArchitecture: "Constraints that shaped the architecture",
    },
    contextGoalPrefix: "Goal: ",
    decisionsLead:
      "From CRM integration to White Label—decisions that let the product serve different law firms without breaking their workflows",
    alts: {
      logo: "My Lawyer",
      context: "My Lawyer product context",
      fork: "Key fork: translate meaning, not the CRM",
      decisionB: "Client statuses and scenarios",
      decisionA: "Cabinet integration with Bitrix24",
      finale: "Final My Lawyer screens",
    },
  },
} as const;
export const myLawyerBodyCopy: Localized<DeepStringify<(typeof _myLawyerBodyCopy)["ru"]>> = _myLawyerBodyCopy as unknown as Localized<DeepStringify<(typeof _myLawyerBodyCopy)["ru"]>>;


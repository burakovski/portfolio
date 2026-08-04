/** Localized case story: floks-story */
import type { DeepStringify, Localized } from "@/lib/i18n";

const floksStoryRu = {
  slug: "floks",
  title: "Floks.pro",
  subtitle: "Прозрачность производства",
  client: "Лесрук / ДСТ Урал",
  period: "Январь 2024 — Декабрь 2024",
  role: "Product Designer",
  workType: "0→1 web · Mobile-first",
  platform: ["PWA для производственных сотрудников", "Веб для менеджеров и планировщиков на десктопе"],

  heroResult: {
    title: "Коротко о результате",
    lead: "0→1 сервис прозрачности производства: валидация через Airtable → внедрение на двух заводах → рост производительности.",
    items: [
      "Производительность +5%",
      "≈4 часа экономии на единицу",
      "Внедрение на 2 заводах",
    ],
  },

  overview: {
    lead:
      "Веб-сервис для оптимизации производственных процессов с разной спецификой.",
    bullets: [
      "Первое внедрение: ДСТ Урал — производство дорожно-строительной техники (600 единиц в год, 1200 сотрудников)",
    ],
  },

  problemLead:
    "На большинстве производств, включая ДСТ Урал, часто возникает проблема потери информации при изготовлении заказа между этапами:",
  problem: [
    "Заказ появляется в 1С, но после отправки в производство его текущее состояние становится непрозрачным",
    "Отделы работают изолированно, и между ними нет единой системы координации",
    "Данные о статусе задач передаются устно или в разрозненных Google таблицах, что приводит к искажениям",
    "Решения принимаются на основе устаревшей информации — фактический статус заказа известен только на этапе отгрузки в 1С",
  ],

  task: [
    "Обеспечить отслеживание прогресса сборки в реальном времени",
    "Выявлять повторяющиеся проблемы в процессе сборки",
    "Улучшить коммуникацию между отделами, минимизируя потери информации",
  ],

  process: [
    {
      id: "discover",
      label: "Discover",
      labelRu: "Исследование",
      activities: [
        "Бизнес-анализ",
        "Конкурентный анализ",
        "Интервью со стейкхолдерами",
        "Оценка текущих процессов",
        "Вводный бриф",
        "Изучение контекста",
        "Изучение no-code платформ",
      ],
    },
    {
      id: "define",
      label: "Define & Ideate",
      labelRu: "Анализ и идеи",
      activities: [
        "Формулировка проблем и целей",
        "Идентификация болевых точек",
        "Определение метрик успеха",
        "Сценарии проблем",
        "Генерация идей",
        "User Flows",
        "Информационная архитектура",
        "Анализ референсов",
        "Моделирование БД в Airtable",
        "Создание интерфейса в Airtable",
      ],
    },
    {
      id: "design",
      label: "Design",
      labelRu: "Дизайн",
      activities: [
        "Концепт дизайна",
        "Вайрфрейминг",
        "Hi-fi прототипирование",
        "Дизайн-система",
        "Работа в дизайн-спринте",
      ],
    },
    {
      id: "test",
      label: "Test & Launch",
      labelRu: "Тест и запуск",
      activities: [
        "Юзабилити-тестирование",
        "Тестирование через Maze",
        "Итерации",
        "Проверка гипотез",
        "Повторное тестирование",
      ],
    },
  ],

  solutionLead: "Гипотезы и метрики были сформированы на основе:",
  solutionLeadBullets: [
    "анализа текущих процессов в производственном отделе",
    "моего исследования и интервью с ключевыми сотрудниками",
  ],
  solutionMetricsNote:
    "Метрики были определены совместно с product owner для оценки эффективности предлагаемых изменений и их влияния на производственные показатели",

  hypotheses: [
    "Мы считаем, что запуск инструмента для отслеживания проблем в реальном времени для команды ОТК приведёт к более быстрой передаче информации о дефектах сборщикам, что в итоге сократит задержки в производстве и повысит скорость сборки серийной техники.",
  ],

  successMetrics: [
    "Среднее время сборки одной серийной единицы должно снизиться на 5% после внедрения решения",
  ],

  approach1: {
    title: "Подход #1",
    subtitle: "Исследование и начальные гипотезы",
    lead: "Я начал с кабинетного исследования и интервью с руководителем управления процессами, чтобы определить основные проблемы.",
    keyFindingsIntro: "Ключевые выводы:",
    keyFindings: [
      "Построен user flow производственного процесса",
      "Разработаны первые вайрфреймы интерфейса",
      "Обсуждены технические ограничения с разработчиками",
    ],
    constraintsIntro: "Эти сессии помогли выявить болевые точки и ограничения использования:",
    constraints: [
      "Внедрение ограничено участком окончательной сборки, основной фокус — серийное производство",
      "Сотрудники будут использовать мобильные телефоны и ТСД",
      "Слабое интернет-соединение в цехе",
      "Мастера одновременно курируют несколько сборочных постов",
      "Контроль качества осуществляется поэтапно, в разрезе сборочных участков",
    ],
    usabilityTitle: "Юзабилити-тестирование и проверка гипотез",
    usabilityStagesIntro: "Этапы тестирования:",
    usabilityStages: [
      "Сформулировал продуктовые гипотезы",
      "Создал Hi-Fi прототип в Figma",
      "Согласовал методологию тестирования с бизнес-стейкхолдерами",
      "Провели удалённое юзабилити-тестирование через Maze",
    ],
    scenarios: [
      {
        title: "1. Отклонение качества узла инспектором ОТК",
        hypothesis:
          "Если сценарий «Отклонение узла» реализован понятно, не менее 70% инспекторов ОТК смогут самостоятельно отклонить нужный узел конкретной машины без посторонней помощи",
        metrics: [
          "% пользователей, завершивших сценарий без подсказок",
          "Количество ошибок / неверных нажатий",
          "Среднее время выполнения сценария",
        ],
      },
      {
        title: "2. Просмотр и принятие отклонённой задачи сборщиком",
        hypothesis:
          "Если интерфейс просмотра отклонённых задач логично связан с комментарием инспектора, не менее 60% мастеров смогут найти и понять комментарий, а затем принять задачу в работу",
        metrics: [
          "% мастеров, успешно нашедших комментарий",
          "Среднее время на принятие задачи",
        ],
      },
      {
        title: "3. Передача задачи на контроль качества от сборки",
        hypothesis:
          "Если кнопки и статусные метки интуитивно понятны, не менее 70% мастеров смогут передать задачу обратно на контроль качества самостоятельно после её выполнения.",
        metrics: [
          "% успешных завершений без подсказок",
          "Ошибки при выборе статуса или действия",
          "Время от открытия задачи до передачи",
        ],
      },
    ],
  },

  approach2: {
    title: "Подход #2",
    subtitle: "Глубинное интервью и новые гипотезы",
    lead: "Я провёл дополнительные интервью с руководителями подразделений, чтобы глубже понять проблемы",
    findings: [
      {
        title: "Проблема:",
        subtitle: "идеальный сценарий ≠ реальный процесс",
        paragraphs: [
          "Во время первоначальных юзабилити-тестов пользователи успешно проходили базовые сценарии.",
          "Однако стало ясно, что протестированные флоу охватывали только идеальные условия, не учитывая множество критичных нюансов реального производственного процесса.",
          "На этом этапе в проект был вовлечён начальник ОТК. После интервью с ним мы получили полное понимание того, как процессы функционируют в реальных условиях",
        ],
      },
      {
        title: "Ключевые расхождения с нашими первоначальными гипотезами",
        bullets: [
          "Тестируемые user flows учитывали только «идеальные» сценарии, упуская важные сложности реальной среды",
          "Реальный процесс включает в себя множество вариантов, исключений и специфических зависимостей, которые не были учтены в изначальном флоу",
        ],
      },
      {
        title: "Инсайты",
        bullets: [
          "Процесс сборки зависит от 4 подразделений",
          "Контроль качества обязателен трижды на разных стадиях сборки",
          "В некоторых случаях машина должна быть отправлена обратно к конструкторам для исправлений на основании определённых замечаний",
        ],
      },
    ],
  },

  iterations: [
    {
      title: "Итерация #1",
      subtitle: "MVP на No-Code платформе",
      goalLead: "Цель:",
      goal: "Быстро протестировать гипотезы и оцифровать рабочий процесс без масштабной разработки",
      columns: [
        {
          title: "1 Разработка в Airtable",
          bullets: [
            "Отразил ключевые этапы производственного процесса в таблицах Airtable",
            "Подготовил среду для интеграции Airtable с CRM-системой завода",
            "Собрал кастомные интерфейсы для каждого подразделения",
            {
              text: "Написал скрипты с использованием OpenAI для кнопок интерфейса, которые:",
              nested: [
                "запускали таймеры",
                "изменяли статусы",
                "ставили отметки времени",
              ],
            },
            "Настроил роли и уровни доступа для разных типов пользователей",
          ],
        },
        {
          title: "2 Автоматизация и уведомления",
          bullets: [
            "Создал интеграции через Zapier",
            "Разработал чат-бота в Telegram",
            "Соединил Telegram и Airtable через Zapier",
            "Добавил чат-бота в рабочие группы для уведомлений сотрудников о статусах задач",
          ],
        },
        {
          title: "3 Проверка гипотез",
          bullets: [
            "Совместно с аналитиками запустил тестирование в подразделениях",
            "Прошёл полную логическую цепочку процессов и проверил начальные гипотезы",
          ],
        },
      ],
    },
    {
      title: "Итерация #2",
      subtitle: "Сервис для каждого сотрудника",
      goalLead: "Цель:",
      goal: "Разработать стабильную и масштабируемую версию веб-интерфейса на основе проблем, выявленных с помощью интервью с пользователями и постоянной обратной связи через Intercom",
      goalExtra:
        "MVP на Airtable уже не мог покрыть все сценарии и не подходил для большого количества пользователей",
      afterFirstShot: {
        lead: "Во время пилотного запуска мы зафиксировали сокращение времени выполнения не только для серийного производства, но и для нестандартных сборок, благодаря:",
        bullets: [
          "прозрачному отслеживанию статусов и замечаний по качеству",
          "более быстрой передаче информации между подразделениями",
          "улучшенной вовлечённости сотрудников в процессы контроля качества",
        ],
      },
      columns: [
        {
          title: "UI Design",
          bullets: [
            "Разработал пользовательский интерфейс на основе разработанной дизайн-системы",
            "Создал подробные сценарии экранов для каждого отдела",
            "Оптимизировал интерфейс для работы с большим объёмом данных для диспетчера",
            "Адаптировал интерфейс под использование как на мобильных устройствах, так и на десктопе",
            "Реализовал визуализацию задач в виде Канбан-доски",
          ],
        },
        {
          title: "Developer Handoff",
          bullets: [
            "Обеспечил логичную последовательность переходов между экранами и задачами",
            "Связал интерфейс с реальными данными и запустил тестирование в подразделениях",
          ],
        },
      ],
    },
    {
      title: "Итерация #3",
      subtitle: "Диспетчер / desktop",
      goalLead: "Цель:",
      goal: "Большой объём задач на десктопе: канбан всех задач, sticky-карточка, CTA всегда в зоне доступа",
      columns: [
        {
          title: "Что сделал",
          bullets: [
            "Канбан всех задач",
            "Sticky-карточка задачи, CTA всегда в зоне доступа",
          ],
        },
      ],
    },
  ],

  resultsLead:
    "Мы оптимизировали производственные процессы, повысили прозрачность и улучшили взаимодействие между отделами — что привело к заметному росту эффективности",
  results: [
    "Упростили сбор данных: сотрудники фиксируют статусы через понятную и доступную цифровую форму",
    "Добавили визуализацию хода сборки в реальном времени, что повысило прозрачность производства",
    "Улучшили обмен информацией между отделами, сократив потери данных и ускорив координацию",
    "Повысили точность планирования благодаря надёжному отслеживанию статусов",
    "Сократили среднее время производства на 4 часа на одну единицу техники за счёт уменьшения простоев между этапами",
    "Увеличили пропускную способность по технике более чем на 5%, что повысило общую производительность",
  ],

  media: {
    logoLesruk: "/cases/floks/lt-lesruk.svg",
    logoFloks: "/cases/floks/lt-floks.svg",

    discoveryShot: "/cases/floks/02-floks.webp",
    solutionShot: "/cases/floks/03-floks.webp",
    usabilityShot: "/cases/floks/04-floks.webp",

    iter1Shot: "/cases/floks/05-floks.webp",
    iter2Shot: "/cases/floks/06-floks.webp",
    iter2bShot: "/cases/floks/07-floks.webp",
    iter3Shot: "/cases/floks/08-floks.webp",

    finaleShot: "/cases/floks/09-floks.webp",

    fav: "/cases/floks/fav-floks.svg",
  },
} as const;

const floksStoryEn = {
  slug: "floks",
  title: "Floks.pro",
  subtitle: "Production transparency",
  client: "Lesruk / DST Ural",
  period: "January 2024 — December 2024",
  role: "Product Designer",
  workType: "0→1 web · Mobile-first",
  platform: ["PWA for production staff", "Web for managers and planners on desktop"],

  heroResult: {
    title: "Results at a glance",
    lead: "0→1 production transparency service: Airtable validation → rollout at two plants → productivity growth.",
    items: [
      "Productivity +5%",
      "≈4 hours saved per unit",
      "Deployed at 2 plants",
    ],
  },

  overview: {
    lead:
      "Web service to optimize production processes with different operational specifics.",
    bullets: [
      "First deployment: DST Ural — road construction equipment manufacturing (600 units/year, 1,200 employees)",
    ],
  },

  problemLead:
    "At most plants, including DST Ural, information is often lost between production stages when fulfilling an order:",
  problem: [
    "An order appears in 1C, but after it enters production its current state becomes opaque",
    "Departments work in silos with no unified coordination system",
    "Task status data is passed verbally or in scattered Google Sheets, leading to distortion",
    "Decisions are made on outdated information—the actual order status is known only at 1C shipment stage",
  ],

  task: [
    "Enable real-time assembly progress tracking",
    "Surface recurring assembly issues",
    "Improve cross-department communication and minimize information loss",
  ],

  process: [
    {
      id: "discover",
      label: "Discover",
      labelRu: "Research",
      activities: [
        "Business analysis",
        "Competitive analysis",
        "Stakeholder interviews",
        "Current process assessment",
        "Kickoff brief",
        "Context study",
        "No-code platform research",
      ],
    },
    {
      id: "define",
      label: "Define & Ideate",
      labelRu: "Analysis & ideas",
      activities: [
        "Problem and goal framing",
        "Pain point identification",
        "Success metric definition",
        "Problem scenarios",
        "Idea generation",
        "User Flows",
        "Information architecture",
        "Reference analysis",
        "Database modeling in Airtable",
        "Airtable interface build",
      ],
    },
    {
      id: "design",
      label: "Design",
      labelRu: "Design",
      activities: [
        "Design concept",
        "Wireframing",
        "Hi-fi prototyping",
        "Design system",
        "Design sprint work",
      ],
    },
    {
      id: "test",
      label: "Test & Launch",
      labelRu: "Test & launch",
      activities: [
        "Usability testing",
        "Maze testing",
        "Iterations",
        "Hypothesis validation",
        "Retesting",
      ],
    },
  ],

  solutionLead: "Hypotheses and metrics were formed based on:",
  solutionLeadBullets: [
    "analysis of current processes in the production department",
    "my research and interviews with key employees",
  ],
  solutionMetricsNote:
    "Metrics were defined together with the product owner to evaluate proposed changes and their impact on production KPIs",

  hypotheses: [
    "We believe that launching a real-time issue tracking tool for the QC team will lead to faster defect information reaching assemblers, which will ultimately cut production delays and increase serial equipment assembly speed.",
  ],

  successMetrics: [
    "Average assembly time per serial unit should drop by 5% after solution deployment",
  ],

  approach1: {
    title: "Approach #1",
    subtitle: "Research and initial hypotheses",
    lead: "I started with desk research and interviews with the process management lead to identify core problems.",
    keyFindingsIntro: "Key findings:",
    keyFindings: [
      "Built user flow of the production process",
      "Developed first interface wireframes",
      "Discussed technical constraints with developers",
    ],
    constraintsIntro: "These sessions helped surface pain points and usage constraints:",
    constraints: [
      "Rollout limited to final assembly area; main focus — serial production",
      "Staff will use mobile phones and TSD devices",
      "Weak internet connection on the shop floor",
      "Supervisors oversee several assembly stations at once",
      "Quality control runs stage-by-stage across assembly areas",
    ],
    usabilityTitle: "Usability testing and hypothesis validation",
    usabilityStagesIntro: "Testing stages:",
    usabilityStages: [
      "Formulated product hypotheses",
      "Created hi-fi prototype in Figma",
      "Aligned testing methodology with business stakeholders",
      "Ran remote usability testing via Maze",
    ],
    scenarios: [
      {
        title: "1. QC inspector rejects a component",
        hypothesis:
          "If the “Reject component” scenario is clear, at least 70% of QC inspectors can independently reject the right component on a specific machine without help",
        metrics: [
          "% of users who complete the scenario without hints",
          "Number of errors / wrong taps",
          "Average scenario completion time",
        ],
      },
      {
        title: "2. Assembler views and accepts a rejected task",
        hypothesis:
          "If the rejected-task view is logically linked to the inspector's comment, at least 60% of supervisors can find and understand the comment, then accept the task",
        metrics: [
          "% of supervisors who successfully find the comment",
          "Average time to accept the task",
        ],
      },
      {
        title: "3. Assembly sends task back to QC",
        hypothesis:
          "If buttons and status labels are intuitive, at least 70% of supervisors can send a completed task back to QC on their own.",
        metrics: [
          "% of successful completions without hints",
          "Errors when choosing status or action",
          "Time from opening task to handoff",
        ],
      },
    ],
  },

  approach2: {
    title: "Approach #2",
    subtitle: "Depth interviews and new hypotheses",
    lead: "I ran additional interviews with department heads to understand problems more deeply",
    findings: [
      {
        title: "Problem:",
        subtitle: "ideal scenario ≠ real process",
        paragraphs: [
          "During initial usability tests users successfully completed basic scenarios.",
          "However it became clear that tested flows covered only ideal conditions, missing many critical nuances of real production.",
          "At this stage the QC lead joined the project. After interviewing him we got a full picture of how processes work in real conditions",
        ],
      },
      {
        title: "Key gaps vs our initial hypotheses",
        bullets: [
          "Tested user flows covered only “ideal” scenarios, missing important real-environment complexity",
          "The real process includes many variants, exceptions, and specific dependencies not accounted for in the initial flow",
        ],
      },
      {
        title: "Insights",
        bullets: [
          "Assembly depends on 4 departments",
          "Quality control is mandatory three times at different assembly stages",
          "In some cases the machine must go back to designers for fixes based on specific remarks",
        ],
      },
    ],
  },

  iterations: [
    {
      title: "Iteration #1",
      subtitle: "MVP on a no-code platform",
      goalLead: "Goal:",
      goal: "Quickly test hypotheses and digitize the workflow without large-scale development",
      columns: [
        {
          title: "1 Airtable development",
          bullets: [
            "Mapped key production process stages in Airtable tables",
            "Prepared environment for Airtable integration with the plant CRM",
            "Built custom interfaces for each department",
            {
              text: "Wrote OpenAI-powered scripts for interface buttons that:",
              nested: [
                "start timers",
                "change statuses",
                "stamp timestamps",
              ],
            },
            "Configured roles and access levels for different user types",
          ],
        },
        {
          title: "2 Automation and notifications",
          bullets: [
            "Created Zapier integrations",
            "Built a Telegram chatbot",
            "Connected Telegram and Airtable via Zapier",
            "Added the chatbot to work groups for task status notifications",
          ],
        },
        {
          title: "3 Hypothesis validation",
          bullets: [
            "Launched testing in departments together with analysts",
            "Walked the full process chain and validated initial hypotheses",
          ],
        },
      ],
    },
    {
      title: "Iteration #2",
      subtitle: "A service for every employee",
      goalLead: "Goal:",
      goal: "Build a stable, scalable web interface based on problems found through user interviews and ongoing Intercom feedback",
      goalExtra:
        "The Airtable MVP could no longer cover all scenarios and wasn't suitable for a large user base",
      afterFirstShot: {
        lead: "During the pilot we recorded time savings not only for serial production but also for custom builds, thanks to:",
        bullets: [
          "transparent status and quality remark tracking",
          "faster information handoff between departments",
          "improved staff engagement in quality control processes",
        ],
      },
      columns: [
        {
          title: "UI Design",
          bullets: [
            "Designed the user interface based on the design system",
            "Created detailed screen scenarios for each department",
            "Optimized the dispatcher interface for large data volumes",
            "Adapted the interface for mobile and desktop use",
            "Implemented Kanban task visualization",
          ],
        },
        {
          title: "Developer Handoff",
          bullets: [
            "Ensured logical screen and task transition sequence",
            "Connected the interface to live data and launched department testing",
          ],
        },
      ],
    },
    {
      title: "Iteration #3",
      subtitle: "Dispatcher / desktop",
      goalLead: "Goal:",
      goal: "High task volume on desktop: kanban of all tasks, sticky card, CTA always in reach",
      columns: [
        {
          title: "What I did",
          bullets: [
            "Kanban of all tasks",
            "Sticky task card, CTA always in reach",
          ],
        },
      ],
    },
  ],

  resultsLead:
    "We optimized production processes, increased transparency, and improved cross-department collaboration—leading to a noticeable efficiency gain",
  results: [
    "Simplified data capture: staff record statuses through a clear, accessible digital form",
    "Added real-time assembly progress visualization, increasing production transparency",
    "Improved information exchange between departments, cutting data loss and speeding coordination",
    "Improved planning accuracy through reliable status tracking",
    "Cut average production time by 4 hours per unit by reducing idle time between stages",
    "Increased equipment throughput by more than 5%, boosting overall productivity",
  ],

  media: {
    logoLesruk: "/cases/floks/lt-lesruk.svg",
    logoFloks: "/cases/floks/lt-floks.svg",

    discoveryShot: "/cases/floks/02-floks.webp",
    solutionShot: "/cases/floks/03-floks.webp",
    usabilityShot: "/cases/floks/04-floks.webp",

    iter1Shot: "/cases/floks/05-floks.webp",
    iter2Shot: "/cases/floks/06-floks.webp",
    iter2bShot: "/cases/floks/07-floks.webp",
    iter3Shot: "/cases/floks/08-floks.webp",

    finaleShot: "/cases/floks/09-floks.webp",

    fav: "/cases/floks/fav-floks.svg",
  },
} as const;

export type FloksStory = DeepStringify<typeof floksStoryRu>;

export const floksStory: Localized<FloksStory> = {
  ru: floksStoryRu,
  en: floksStoryEn,
};

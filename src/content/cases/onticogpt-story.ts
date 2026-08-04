/** Localized case story: onticogpt-story */
import type { DeepStringify, Localized } from "@/lib/i18n";

const onticoStoryRu = {
  slug: "onticogpt",
  title: "OnticoGPT",
  subtitle: "AI-ассистент для инженеров",
  client: "Ontico (Oleg Bunin Conferences)",
  period: "Июнь 2025 — Ноябрь 2025",
  role: "Product Designer",
  workType: "0→1 · Product UX",
  platform: "Web, mobile-first · RAG · один AI-модуль",

  heroResult: {
    title: "Коротко о результате",
    lead: "MVP спроектирован и запущен с нуля за 6 месяцев. Без платного маркетинга:",
    items: [
      "500+ пользователей, 1 500+ запросов за первый месяц",
      "Retention 10,6% в первые два месяца после релиза",
      "40% пользователей доходят до целевого сценария",
    ],
  },

  overview: {
    lead: "OnticoGPT — кастомный AI-ассистент для CTO, архитекторов и инженеров, работающий на базе RAG-архитектуры и закрытой базы из 6 000+ технических докладов ведущих IT-конференций",
    taskIntro:
      "Моя задача заключалась в проектировании продукта с нуля (0→1):",
    taskItems: [
      "исследование аудитории и анализ пользовательских сценариев",
      "UX и UI интерфейса чата",
      "логика доверия к ответам: источники, индикаторы актуальности, fallback-состояния",
      "валидация MVP на реальных пользователях",
    ],
    closing:
      "Проект стартовал с гипотезы, что инженерные и архитектурные решения в компаниях часто принимаются на основе фрагментированной информации: статей, слухов, частных консультаций и субъективного опыта. При этом Ontico уже обладал уникальным активом — закрытой базой фронтирных докладов, которая практически не использовалась как продукт",
  },

  contribution: [
    "Исследование аудитории и пользовательских сценариев",
    "UX/UI интерфейса чата",
    "Логика доверия: источники, индикаторы актуальности, fallback",
    "Валидация MVP на реальных пользователях",
  ],

  problem: [
    "Инженеры тратят десятки часов на поиск, просмотр и осмысление докладов",
    "Решения принимаются на неполной или устаревшей информации",
    "Ошибки на этапе выбора технологий приводят к срывам сроков и перерасходу бюджета",
    "Существующие AI-чаты не всегда вызывают доверие: даже если модель отвечает верно, пользователь не сразу может это проверить, что снижает Trust & Acceptance",
  ],

  taskLead: "Создать AI-ассистент, который:",
  task: [
    "даёт проверяемые ответы только на основе базы Ontico",
    "обеспечивает Faithfulness — каждый тезис подкреплён ссылкой на первоисточник",
    "компенсирует слабые места RAG-архитектуры через интерфейс: индикаторы уверенности, источники и fallback-сценарии",
    "помогает обсуждать инженерные решения, а не просто получать советы",
    "вызывает доверие у CTO и техлидов",
    "масштабируется в B2C и B2B модель",
  ],

  limits: [
    "Web-приложение, mobile-first",
    "Один AI-модуль (без light/pro режимов)",
    "RAG-архитектура",
  ],

  process: [
    {
      id: "discover",
      label: "Discover",
      labelRu: "Исследование",
      activities: [
        "Бизнес-анализ",
        "Анализ пользовательских сценариев",
        "Анализ конкурентов",
        "Интервью с внутренними экспертами Ontico",
        "Ключевые вопросы и сомнения аудитории",
      ],
    },
    {
      id: "define",
      label: "Define & Ideate",
      labelRu: "Анализ и идеи",
      activities: [
        "Роль UI в снижении галлюцинаций",
        "Сценарии: поиск → обсуждение → внедрение",
        "IA · User Flows · MoSCoW",
        "Анализ референсов",
      ],
    },
    {
      id: "design",
      label: "Design",
      labelRu: "Дизайн",
      activities: [
        "UX-проектирование · концепт",
        "Hi-fi прототипирование",
        "Новая навигация",
        "Состояния ошибок и ожидания генерации",
        "Обратная связь",
      ],
    },
    {
      id: "test",
      label: "Test & Launch",
      labelRu: "Тест и запуск",
      activities: [
        "Внутреннее usability-тестирование",
        "Итерации · повторное тестирование",
        "Доступность и адаптивность",
        "Финальное дизайн-ревью",
      ],
    },
  ],

  hypotheses: [
    {
      believe:
        "Мы считаем, что использование закрытой базы докладов Ontico для CTO, архитекторов и техлидов",
      effect:
        "приведёт к получению более релевантных и практико-ориентированных ответов,",
      outcome:
        "что в итоге сократит время принятия технических решений и снизит риск ошибок при выборе технологий",
    },
    {
      believe:
        "Мы считаем, что показ источников с точными таймингами докладов в каждом ответе",
      effect:
        "обеспечит Faithfulness — верность первоисточнику — и приведёт к росту Trust & Perceived Accuracy у инженеров и технических лидов,",
      outcome:
        "что в итоге повысит готовность использовать продукт в реальных рабочих сценариях и при принятии архитектурных решений",
    },
    {
      believe:
        "Мы считаем, что сбор сегментированной обратной связи по каждому ответу",
      effect: "приведёт к улучшению Precision и качества генерации,",
      outcome:
        "что в итоге повысит точность системы и уровень доверия к продукту в долгосрочной перспективе",
    },
  ],

  successMetrics: [
    { label: "Уникальные пользователи", value: "рост базы" },
    { label: "Запросы", value: "1000+ / мес. 1" },
    { label: "Retention", value: "8%" },
    { label: "Целевой сценарий", value: "50%" },
  ],

  audience:
    "Инженеры на стадии поиска, выбора или внедрения технологических решений",

  constraints: {
    product: [
      "Встроить в существующий личный кабинет, не сломав текущий UX",
      "Опираться на существующую дизайн-систему Ontico",
    ],
    launch: [
      "OnticoGPT — первый из четырёх новых продуктов в личном кабинете",
      "Навигация должна выдержать появление ещё трёх продуктов",
    ],
    start: "Уже был работающий RAG-чат без UI — можно тестировать на реальных пользователях",
    volume: [
      "5 глубинных интервью · 3 сегмента · 60–75 мин",
      "5 модерируемых usability-сессий на pre-UI версии",
      "20+ guerrilla-тестов (первая реакция и вопросы)",
    ],
  },

  preUiTests: [
    {
      hypothesis:
        "Ответ без ссылки на источник будет принят как достаточный",
      result: "Не подтвердилась",
      insight:
        "Первый вопрос всегда «откуда это?» — даже при убедительном ответе. Без источника ответ воспринимается как галлюцинация",
    },
    {
      hypothesis:
        "Пользователь поймёт, что AI формирует ответ, без индикатора загрузки",
      result: "Не подтвердилась",
      insight:
        "Пустой экран = зависание. Через 3–5 сек повторно нажимали отправку или обновляли страницу",
    },
    {
      hypothesis: "Сплошной текст без структуры — достаточно",
      result: "Не подтвердилась",
      insight:
        "При большом ответе сканируют, а не читают. Без структуры теряются тезисы; ждут читаемость как у документации",
    },
  ],

  moscow: {
    must: [
      "Ссылка на источник с таймкодом",
      "Форматирование ответа (тезисы, заголовки, списки)",
      "Индикатор генерации",
      "Лайк / дизлайк",
    ],
    should: [
      "Фильтры в строке запроса",
      "История чатов с поиском",
      "Онбординг",
      "Удаление запроса",
    ],
    could: ["Детализированная форма фидбека", "Папки для чатов"],
  },

  legacyInsight:
    "Модель уверенно ответила по докладу 2018 года — пользователь принял его за актуальный. Это обосновало Legacy Badge для материалов старше 3 лет и обязательный показ года источника",

  iterations: [
    {
      title: "Итерация 1 · Навигация и чат",
      goal: "Закрыть все Must Have до публичного запуска",
      decisions: [
        {
          title: "Навигация",
          sections: [
            {
              label: "Проблема",
              paragraphs: [
                "Существующая навигация личного кабинета проектировалась под один продукт.",
                "С появлением OnticoGPT — первого из четырёх запланированных модулей — стало очевидно: текущая структура не масштабируется.",
                "Нужно было найти решение которое не сломает опыт существующих пользователей и выдержит появление остальных трёх продуктов",
              ],
            },
            {
              label: "Процесс",
              paragraphs: [
                "Сравнил три UX-паттерна.",
                "Важно было сохранить видимость всех продуктов внутри экосистемы и не усложнять разработку:",
              ],
              bullets: [
                "табы теряли discoverability при росте числа модулей",
                "двухуровневое меню увеличивало сложность реализации",
                "drill-down навигация позволяла разделить контексты и сохранить доступ ко всем продуктам без лишнего шума",
              ],
              afterBullets: [
                "Решение проверялось на desktop и mobile — пользователи быстрее ориентировались в drill-down сценарии и двухуровневом меню",
              ],
            },
            {
              label: "Результат",
              paragraphs: [
                "Выбран drill-down подход, так как это было быстрее реализуемо с учетом текущей разработки.",
                "Решение, принятое на старте, определило архитектуру всего личного кабинета — навигация выдержала запуск OnticoGPT и заложила фундамент для трёх следующих продуктов",
              ],
            },
          ],
        },
        {
          title: "Дизайн чата",
          sections: [
            {
              label: "Проблема",
              paragraphs: [
                "Пустой экран во время Retrieval воспринимался как зависание — через 3–5 секунд пользователи перезагружали страницу или повторно отправляли запрос.",
                "Проблема была не в скорости модели, а в отсутствии сигнала что система работает",
              ],
            },
            {
              label: "Решение",
              paragraphs: [
                "Три последовательных состояния вместо одного экрана ожидания:",
              ],
              bullets: [
                "пока модель ищет в базе — логотип вращается и показывает саркастичные фразы из архивных поисков, это снимает тревогу",
                "когда Retrieval завершается и начинается генерация — текст появляется построчно в моноширном шрифте, пользователь видит поток данных в реальном времени",
                "после завершения — интерфейс переключается в читаемый режим: обычный текст, заголовки, источники, быстрые действия",
              ],
            },
            {
              label: "Результат",
              paragraphs: [
                "Повторные отправки запроса во время ожидания сократились.",
                "Время генерации не изменилось, но субъективное ощущение ожидания перестало влиять на отток",
              ],
            },
          ],
        },
        {
          title: "Обратная связь",
          sections: [
            {
              label: "Проблема",
              paragraphs: [
                "Стандартный лайк/дизлайк давал сигнал но не объяснял причину. Команда получала размытую оценку без контекста — непонятно где именно ошиблась система: галлюцинация, нерелевантный источник или устаревшие данные.",
                "Оценка должна была напрямую улучшать Retrieval-логику, а не просто фиксировать недовольство",
              ],
            },
            {
              label: "Решение",
              paragraphs: [
                "Оставили лайк/дизлайк как быстрый сигнал",
                "Добавили развёрнутую форму обратной связи с тремя критериями",
                "Каждый критерий передаётся команде для настройки Retrieval",
              ],
            },
            {
              label: "Результат",
              paragraphs: [
                "Два уровня фидбека закрыли два разных сценария:",
              ],
              bullets: [
                "быстрая оценка для большинства и полная обратная связь от тех кто готов её дать",
                "команда получила данные с контекстом",
              ],
            },
          ],
        },
      ],
      findings: [
        "Пользователи не понимали, с чего начать",
        "Продукт воспринимался как обычный ChatGPT",
        "Лайк/дизлайк не объяснял причину",
        "Отсутствие состояния генерации читалось как зависание",
      ],
      metrics: [
        {
          label: "Activation rate",
          value: "40%",
          note: "Проходят целевой сценарий — нужен онбординг для остальных 60%",
        },
        {
          label: "Запросов / пользователя",
          value: "~3",
          note: "1500 / 500 — низкая глубина, нужны фильтры и история",
        },
        {
          label: "Early retention",
          value: "10,6%",
          note: "Есть ядро лояльных — растить через возврат к прошлому ресёрчу",
        },
      ],
    },
    {
      title: "Итерация 2 · Онбординг, источники, навигация по знаниям",
      goal:
        "Цель: увеличить активацию и повторное использование продукта за счёт снижения барьера входа и глубины работы с контентом",
      decisions: [
        {
          title: "Онбординг",
          sections: [
            {
              label: "Проблема",
              paragraphs: [
                "Новые пользователи не понимали что именно умеет OnticoGPT и чем он отличается от обычного ChatGPT.",
                "Без контекста первый запрос был либо слишком общим либо вообще не отправлялся — пользователь закрывал продукт не попробовав",
              ],
            },
            {
              label: "Решение",
              paragraphs: [
                "Через product tour рассказали ключевые возможности:",
              ],
              bullets: [
                "закрытая база докладов",
                "источники с таймкодами",
                "фильтры по году и теме",
              ],
              afterBullets: [
                "Выбрал формат Product Tour, а не Welcome Screens. Пользователь видит продукт и объяснение одновременно, без переключения контекста",
              ],
            },
            {
              label: "Результат",
              paragraphs: [
                "Пользователи воспринимали результат как проверяемый, а не как очередную генерацию из интернета",
              ],
            },
          ],
        },
        {
          title: "Источники из ответа",
          sections: [
            {
              label: "Проблема",
              paragraphs: [
                "Correctness модели — 0.493 при ContextRelevance 0.655: Retrieval находил нужные доклады, но LLM пересказывала их неточно почти в половине случаев.",
                "Ссылка на доклад без контекста не давала доверия — пользователь не понимал насколько релевантен источник пока не открывал его отдельно.",
                "Плюс видео из конференций — это отдельный продукт со своей логикой навигации. Смешивать два продукта в одном интерфейсе было нельзя.",
              ],
            },
            {
              label: "Решение",
              paragraphs: [
                "Side Panel со списком всех источников ответа.",
                "Пользователь видит доклады, год, конференцию и таймкод — и уже сам решает какой открыть",
              ],
            },
            {
              label: "Результат",
              paragraphs: [
                "Инженер верифицирует источник внутри интерфейса не разрывая сценарий — и только если нужно уходит в видео",
              ],
            },
          ],
        },
        {
          title: "Поиск по истории и фильтры",
          sections: [
            {
              label: "Проблема",
              paragraphs: [
                "История чатов накапливалась, но найти нужный диалог было сложно — пользователь не всегда помнит как именно формулировал запрос.",
                "Без поиска история превращалась в свалку из которой ничего не достать",
              ],
            },
            {
              label: "Решение",
              paragraphs: [
                "Поиск работает по тексту запросов и ответов — не только по названию чата.",
                "Пользователь вводит любое слово из темы и находит нужный диалог даже если не помнит точную формулировку",
              ],
            },
            {
              label: "Результат",
              paragraphs: [
                "Пользователи начали возвращаться к старым диалогам и накапливать контекст между сессиями",
              ],
            },
          ],
        },
      ],
      findings: [
        "Activation rate и запросы на пользователя растут",
        "Early retention в наблюдении",
        "Пользователи используют фильтры и историю чатов",
      ],
      metrics: [],
    },
  ],

  results: [
    "MVP запущен и валидирован на реальных сценариях",
    "1 500+ запросов и 500+ пользователей за первый месяц без маркетинга",
    "Retention 10,6% в первые два месяца после релиза",
    "40% пользователей проходят целевой сценарий",
  ],

  learnings: [
    "Тестирование на pre-UI версии дало больше, чем любой прототип",
    "Для инженерного AI-продукта важнее не удобство, а Trust & Perceived Accuracy",
    "Решение по навигации в первой итерации определило архитектуру кабинета на четыре продукта вперёд",
    "Precision и Recall определяют состояния интерфейса — их нужно закладывать до запуска",
  ],

  quote: "Практика — это не подготовка. Это и есть работа.",

  media: {
    meme: "/cases/onticogpt/02-ontico.webp",
    brand: "/cases/onticogpt/03-ontico.webp",
    flow: "/cases/onticogpt/04-ontico.webp",
    legacyUi: "/cases/onticogpt/05-ontico.webp",
    phoneWelcome: "/cases/onticogpt/06-ontico.webp",
    navSystem: "/cases/onticogpt/07-ontico.webp",
    devices: "/cases/onticogpt/08-ontico.webp",
    chatStates: "/cases/onticogpt/09-ontico.mp4",
    feedbackUi: "/cases/onticogpt/10-ontico.webp",
    conf: "/cases/onticogpt/11-ontico.webp",
    onboarding: "/cases/onticogpt/12-ontico.webp",
    sources: "/cases/onticogpt/13-ontico.webp",
    desktopChat: "/cases/onticogpt/14-ontico.webp",
    filters: "/cases/onticogpt/15-ontico.webp",
    feedback: "/cases/onticogpt/16-ontico.webp",
    logo: "/cases/onticogpt/lt-onticogpt.svg",
    logoMark: "/cases/onticogpt/lt-ontico.svg",
    fav: "/cases/onticogpt/fav-onticogpt.svg",
  },
} as const;

const onticoStoryEn = {
  slug: "onticogpt",
  title: "OnticoGPT",
  subtitle: "AI assistant for engineers",
  client: "Ontico (Oleg Bunin Conferences)",
  period: "June 2025 — November 2025",
  role: "Product Designer",
  workType: "0→1 · Product UX",
  platform: "Web, mobile-first · RAG · single AI module",

  heroResult: {
    title: "Results at a glance",
    lead: "MVP designed and launched from scratch in 6 months. With no paid marketing:",
    items: [
      "500+ users, 1,500+ queries in the first month",
      "10.6% retention in the first two months after release",
      "40% of users reach the target scenario",
    ],
  },

  overview: {
    lead: "OnticoGPT is a custom AI assistant for CTOs, architects, and engineers built on RAG architecture and a private library of 6,000+ technical talks from leading IT conferences",
    taskIntro:
      "My job was to design the product from scratch (0→1):",
    taskItems: [
      "audience research and user scenario analysis",
      "chat interface UX and UI",
      "answer trust logic: sources, freshness indicators, fallback states",
      "MVP validation with real users",
    ],
    closing:
      "The project started from the hypothesis that engineering and architecture decisions in companies are often made on fragmented information: articles, rumors, private consultations, and subjective experience. Meanwhile Ontico already had a unique asset—a private library of frontier talks that was barely used as a product",
  },

  contribution: [
    "Audience research and user scenarios",
    "Chat interface UX/UI",
    "Trust logic: sources, freshness indicators, fallback",
    "MVP validation with real users",
  ],

  problem: [
    "Engineers spend dozens of hours searching, watching, and digesting talks",
    "Decisions are made on incomplete or outdated information",
    "Technology choice mistakes lead to missed deadlines and budget overruns",
    "Existing AI chats don't always earn trust: even when the model answers correctly, users can't verify it quickly, which lowers Trust & Acceptance",
  ],

  taskLead: "Build an AI assistant that:",
  task: [
    "delivers verifiable answers based only on the Ontico library",
    "ensures Faithfulness—every claim backed by a primary source",
    "compensates for RAG weaknesses through the interface: confidence indicators, sources, and fallback scenarios",
    "helps discuss engineering decisions, not just get advice",
    "earns trust from CTOs and tech leads",
    "scales into B2C and B2B models",
  ],

  limits: [
    "Web app, mobile-first",
    "Single AI module (no light/pro modes)",
    "RAG architecture",
  ],

  process: [
    {
      id: "discover",
      label: "Discover",
      labelRu: "Research",
      activities: [
        "Business analysis",
        "User scenario analysis",
        "Competitive analysis",
        "Interviews with Ontico internal experts",
        "Key audience questions and doubts",
      ],
    },
    {
      id: "define",
      label: "Define & Ideate",
      labelRu: "Analysis & ideas",
      activities: [
        "UI's role in reducing hallucinations",
        "Scenarios: search → discussion → adoption",
        "IA · User Flows · MoSCoW",
        "Reference analysis",
      ],
    },
    {
      id: "design",
      label: "Design",
      labelRu: "Design",
      activities: [
        "UX design · concept",
        "Hi-fi prototyping",
        "New navigation",
        "Error and generation-wait states",
        "Feedback",
      ],
    },
    {
      id: "test",
      label: "Test & Launch",
      labelRu: "Test & launch",
      activities: [
        "Internal usability testing",
        "Iterations · retesting",
        "Accessibility and responsive",
        "Final design review",
      ],
    },
  ],

  hypotheses: [
    {
      believe:
        "We believe that using Ontico's private talk library for CTOs, architects, and tech leads",
      effect:
        "will lead to more relevant, practice-oriented answers,",
      outcome:
        "which will ultimately shorten technical decision time and reduce technology choice risk",
    },
    {
      believe:
        "We believe that showing sources with exact talk timestamps in every answer",
      effect:
        "will ensure Faithfulness—fidelity to the primary source—and increase Trust & Perceived Accuracy among engineers and technical leads,",
      outcome:
        "which will ultimately raise willingness to use the product in real work scenarios and architecture decisions",
    },
    {
      believe:
        "We believe that collecting segmented feedback on each answer",
      effect: "will improve Precision and generation quality,",
      outcome:
        "which will ultimately increase system accuracy and long-term product trust",
    },
  ],

  successMetrics: [
    { label: "Unique users", value: "base growth" },
    { label: "Queries", value: "1000+ / mo. 1" },
    { label: "Retention", value: "8%" },
    { label: "Target scenario", value: "50%" },
  ],

  audience:
    "Engineers at the search, selection, or adoption stage of technology decisions",

  constraints: {
    product: [
      "Embed in the existing personal account without breaking current UX",
      "Build on Ontico's existing design system",
    ],
    launch: [
      "OnticoGPT is the first of four new products in the personal account",
      "Navigation must support three more products coming",
    ],
    start: "A working RAG chat without UI already existed—we could test on real users",
    volume: [
      "5 depth interviews · 3 segments · 60–75 min",
      "5 moderated usability sessions on pre-UI version",
      "20+ guerrilla tests (first reaction and questions)",
    ],
  },

  preUiTests: [
    {
      hypothesis:
        "An answer without a source link will be accepted as sufficient",
      result: "Not confirmed",
      insight:
        "The first question is always “where did this come from?”—even with a convincing answer. Without a source the answer reads as a hallucination",
    },
    {
      hypothesis:
        "Users will understand the AI is generating an answer without a loading indicator",
      result: "Not confirmed",
      insight:
        "Blank screen = frozen app. After 3–5 seconds they resubmit or refresh the page",
    },
    {
      hypothesis: "Plain unstructured text is enough",
      result: "Not confirmed",
      insight:
        "On long answers they scan, not read. Without structure they lose key points; they expect documentation-level readability",
    },
  ],

  moscow: {
    must: [
      "Source link with timestamp",
      "Answer formatting (theses, headings, lists)",
      "Generation indicator",
      "Like / dislike",
    ],
    should: [
      "Query bar filters",
      "Chat history with search",
      "Onboarding",
      "Delete query",
    ],
    could: ["Detailed feedback form", "Chat folders"],
  },

  legacyInsight:
    "The model confidently answered from a 2018 talk—the user took it as current. This justified a Legacy Badge for materials older than 3 years and mandatory display of source year",

  iterations: [
    {
      title: "Iteration 1 · Navigation and chat",
      goal: "Ship all Must Have before public launch",
      decisions: [
        {
          title: "Navigation",
          sections: [
            {
              label: "Problem",
              paragraphs: [
                "The existing personal account navigation was designed for one product.",
                "With OnticoGPT—the first of four planned modules—it became clear: the current structure doesn't scale.",
                "We needed a solution that wouldn't break the experience for existing users and would support the other three products",
              ],
            },
            {
              label: "Process",
              paragraphs: [
                "Compared three UX patterns.",
                "It was important to keep all products visible inside the ecosystem without adding development complexity:",
              ],
              bullets: [
                "tabs lost discoverability as modules grew",
                "two-level menu increased implementation complexity",
                "drill-down navigation separated contexts and kept access to all products without extra noise",
              ],
              afterBullets: [
                "The solution was tested on desktop and mobile—users oriented faster in drill-down and two-level menu scenarios",
              ],
            },
            {
              label: "Result",
              paragraphs: [
                "Chose drill-down as the fastest path given current development.",
                "The early decision defined the architecture of the whole personal account—navigation survived OnticoGPT launch and laid the foundation for the next three products",
              ],
            },
          ],
        },
        {
          title: "Chat design",
          sections: [
            {
              label: "Problem",
              paragraphs: [
                "A blank screen during Retrieval felt like a freeze—after 3–5 seconds users refreshed or resubmitted.",
                "The issue wasn't model speed but the lack of a signal that the system was working",
              ],
            },
            {
              label: "Solution",
              paragraphs: [
                "Three sequential states instead of one waiting screen:",
              ],
              bullets: [
                "while the model searches the library—the logo spins and shows sarcastic phrases from archive searches, easing anxiety",
                "when Retrieval finishes and generation starts—text appears line by line in monospace, users see the data stream in real time",
                "after completion—the interface switches to readable mode: regular text, headings, sources, quick actions",
              ],
            },
            {
              label: "Result",
              paragraphs: [
                "Resubmits during waiting dropped.",
                "Generation time didn't change, but subjective wait stopped driving churn",
              ],
            },
          ],
        },
        {
          title: "Feedback",
          sections: [
            {
              label: "Problem",
              paragraphs: [
                "Standard like/dislike gave a signal but not the reason. The team got a blurry score without context—unclear where the system failed: hallucination, irrelevant source, or stale data.",
                "The rating had to directly improve Retrieval logic, not just record dissatisfaction",
              ],
            },
            {
              label: "Solution",
              paragraphs: [
                "Kept like/dislike as a quick signal",
                "Added a detailed feedback form with three criteria",
                "Each criterion goes to the team for Retrieval tuning",
              ],
            },
            {
              label: "Result",
              paragraphs: [
                "Two feedback levels covered two different scenarios:",
              ],
              bullets: [
                "quick rating for most and full feedback from those willing to give it",
                "the team got contextual data",
              ],
            },
          ],
        },
      ],
      findings: [
        "Users didn't know where to start",
        "The product felt like regular ChatGPT",
        "Like/dislike didn't explain the reason",
        "Missing generation state read as a freeze",
      ],
      metrics: [
        {
          label: "Activation rate",
          value: "40%",
          note: "Reach target scenario—onboarding needed for the other 60%",
        },
        {
          label: "Queries / user",
          value: "~3",
          note: "1500 / 500 — low depth, filters and history needed",
        },
        {
          label: "Early retention",
          value: "10.6%",
          note: "A loyal core exists—grow through return to past research",
        },
      ],
    },
    {
      title: "Iteration 2 · Onboarding, sources, knowledge navigation",
      goal:
        "Goal: increase activation and repeat use by lowering the entry barrier and deepening content engagement",
      decisions: [
        {
          title: "Onboarding",
          sections: [
            {
              label: "Problem",
              paragraphs: [
                "New users didn't understand what OnticoGPT can do and how it differs from regular ChatGPT.",
                "Without context the first query was either too broad or never sent—the user closed the product without trying",
              ],
            },
            {
              label: "Solution",
              paragraphs: [
                "Product tour explained key capabilities:",
              ],
              bullets: [
                "private talk library",
                "sources with timestamps",
                "filters by year and topic",
              ],
              afterBullets: [
                "Chose Product Tour over Welcome Screens. Users see the product and explanation at once, without context switching",
              ],
            },
            {
              label: "Result",
              paragraphs: [
                "Users treated the output as verifiable, not as another internet generation",
              ],
            },
          ],
        },
        {
          title: "Sources from the answer",
          sections: [
            {
              label: "Problem",
              paragraphs: [
                "Model Correctness was 0.493 with ContextRelevance 0.655: Retrieval found the right talks, but the LLM paraphrased them inaccurately almost half the time.",
                "A talk link without context didn't build trust—the user couldn't gauge relevance until opening it separately.",
                "Plus conference video is a separate product with its own navigation logic. Mixing two products in one interface wasn't an option.",
              ],
            },
            {
              label: "Solution",
              paragraphs: [
                "Side Panel listing all answer sources.",
                "Users see talks, year, conference, and timestamp—and decide which to open",
              ],
            },
            {
              label: "Result",
              paragraphs: [
                "Engineers verify sources inside the interface without breaking flow—and only go to video when needed",
              ],
            },
          ],
        },
        {
          title: "History search and filters",
          sections: [
            {
              label: "Problem",
              paragraphs: [
                "Chat history piled up but finding the right dialogue was hard—users don't always remember exact wording.",
                "Without search history became a dump you couldn't retrieve anything from",
              ],
            },
            {
              label: "Solution",
              paragraphs: [
                "Search works across query and answer text—not just chat title.",
                "Users enter any word from the topic and find the dialogue even if they don't remember the exact phrasing",
              ],
            },
            {
              label: "Result",
              paragraphs: [
                "Users started returning to old dialogues and building context across sessions",
              ],
            },
          ],
        },
      ],
      findings: [
        "Activation rate and queries per user are growing",
        "Early retention under observation",
        "Users use filters and chat history",
      ],
      metrics: [],
    },
  ],

  results: [
    "MVP launched and validated on real scenarios",
    "1,500+ queries and 500+ users in the first month with no marketing",
    "10.6% retention in the first two months after release",
    "40% of users complete the target scenario",
  ],

  learnings: [
    "Pre-UI testing delivered more than any prototype",
    "For an engineering AI product, Trust & Perceived Accuracy matter more than convenience",
    "The navigation decision in iteration 1 defined personal account architecture for four products ahead",
    "Precision and Recall define interface states—they need to be designed before launch",
  ],

  quote: "Practice is not preparation. It is the work.",

  media: {
    meme: "/cases/onticogpt/02-ontico.webp",
    brand: "/cases/onticogpt/03-ontico.webp",
    flow: "/cases/onticogpt/04-ontico.webp",
    legacyUi: "/cases/onticogpt/05-ontico.webp",
    phoneWelcome: "/cases/onticogpt/06-ontico.webp",
    navSystem: "/cases/onticogpt/07-ontico.webp",
    devices: "/cases/onticogpt/08-ontico.webp",
    chatStates: "/cases/onticogpt/09-ontico.mp4",
    feedbackUi: "/cases/onticogpt/10-ontico.webp",
    conf: "/cases/onticogpt/11-ontico.webp",
    onboarding: "/cases/onticogpt/12-ontico.webp",
    sources: "/cases/onticogpt/13-ontico.webp",
    desktopChat: "/cases/onticogpt/14-ontico.webp",
    filters: "/cases/onticogpt/15-ontico.webp",
    feedback: "/cases/onticogpt/16-ontico.webp",
    logo: "/cases/onticogpt/lt-onticogpt.svg",
    logoMark: "/cases/onticogpt/lt-ontico.svg",
    fav: "/cases/onticogpt/fav-onticogpt.svg",
  },
} as const;

export type OnticoStory = DeepStringify<typeof onticoStoryRu>;

export const onticoStory: Localized<OnticoStory> = {
  ru: onticoStoryRu,
  en: onticoStoryEn,
};

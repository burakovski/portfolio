/** Localized case story: eldorado-story */
import type { DeepStringify, Localized } from "@/lib/i18n";

const eldoradoStoryRu = {
  slug: "eldorado",
  title: "Эльдорадо",
  subtitle: "Подбор и выдача товаров",
  client: "Eldorado",
  period: "Апрель 2023 — Сентябрь 2023",
  role: "Product designer",
  workType: "Редизайн · Mobile Android",
  platform:
    "Мобильное приложение для Android, совместимое с физическими TSD-устройствами с кнопочным управлением",

  heroResult: {
    title: "Коротко о результате",
    lead: "Редизайн приложения для продавцов сети. За 2 месяца после релиза — на 230+ магазинах из 500:",
    items: [
      "Среднее время комплектации −15% за 3 месяца после запуска",
      "Выдача через app: 15% → 35%",
      "Подбор через app: 2% → 21%",
    ],
  },

  overview: {
    lead: "Эльдорадо — один из крупнейших розничных продавцов электроники и бытовой техники, с инфраструктурой:",
    bullets: [
      "500+ физических магазинов",
      "2,000+ сотрудников в торговых залах",
      "20,000+ единиц товара ежедневно подбираются и передаются клиентам",
    ],
  },

  problem: [
    "Отсутствие адресного хранения товаров, из-за чего было сложно находить позиции",
    "Передача заказа зависела от единственного POS-терминала, который часто был занят оформлением продаж",
    "Подбор товаров осуществлялся вручную по распечатанным листам, которые печатались только на стационарных компьютерах",
  ],

  task: [
    "Ускорить подбор товаров для онлайн-заказов",
    "Улучшить процесс передачи заказов",
    "Упростить складские процессы в сети магазинов",
  ],

  platformNote:
    "Мобильное приложение для Android, совместимое с физическими TSD-устройствами с кнопочным управлением",

  process: [
    {
      id: "discover",
      label: "Discover",
      labelRu: "Исследование",
      activities: [
        "Бизнес-анализ",
        "Оценка существующего продукта",
        "Анализ конкурентов",
        "Интервью со стейкхолдерами",
        "Оценка текущих user flows",
        "Онбординг-бриф",
        "Изучение контекста",
      ],
    },
    {
      id: "define",
      label: "Define & Ideate",
      labelRu: "Анализ и идеи",
      activities: [
        "Карта функций",
        "User flows и IA",
        "Референсы и идеология",
        "Приоритизация гипотез",
        "Сценарии подбора и выдачи",
        "Адаптация под TSD",
        "Согласование с бизнесом",
        "Scope итераций",
      ],
    },
    {
      id: "design",
      label: "Design",
      labelRu: "Дизайн",
      activities: [
        "UI-kit с нуля",
        "Hi-fi прототипы",
        "Навигация и home",
        "Сценарии подбора",
        "Сценарии выдачи",
        "Состояния сканирования",
      ],
    },
    {
      id: "test",
      label: "Test & Launch",
      labelRu: "Тест и запуск",
      activities: [
        "Юзабилити в Maze",
        "Повторный раунд «мысли вслух»",
        "Ревью на эмуляторе и устройствах",
        "Jira-фиксы с BA и PO",
        "Звуковой фидбек сканирования",
        "Запуск в 230+ магазинах",
      ],
    },
  ],

  solutionLead:
    "На основе инсайтов, полученных от бизнес-аналитика, интервью с ключевыми стейкхолдерами, была сформулирована серия гипотез, а также были определены чёткие метрики успеха для отслеживания эффекта от внедрённых решений",

  hypotheses: [
    "Добавление функции подбора по товарам позволит ускорить процесс подбора заказов на 10%, так как сотрудники смогут быстрее находить нужные позиции",
    "Внедрение функции выдачи товаров для юридических лиц и shop-to-shop сократит среднее время данной выдачи на 5%, поскольку процесс станет более структурированным и удобным для сотрудников",
  ],

  successMetrics: [
    "Средняя скорость подбора заявки",
    "Средняя скорость выдачи s2s",
    "Средняя скорость выдачи для юрлиц",
    "Процент выдачи через мобильное приложение",
    "Процент подбора заявок через мобильное приложение",
  ],

  research: {
    lead: "Редизайн начался с эвристической оценки предыдущего мобильного приложения, разработанного для Eldorado.",
    auditIntro: "Аудит выявил ряд проблем с удобством использования:",
    audit: [
      "Кнопка «гамбургер-меню» располагалась в левом верхнем углу, что снижало доступность",
      "Нижняя панель навигации динамически менялась в разных разделах, нарушая общие UX-паттерны",
      "Несогласованная визуальная иерархия и устаревший стиль пользовательского интерфейса",
    ],
    interviews:
      "Чтобы глубже понять потребности пользователей, я провёл качественные интервью с ключевыми стейкхолдерами, аналитиками и старшими продавцами.",
    insightsIntro: "Полученные инсайты:",
    insights: [
      "У рабочего мобильного устройства нет привязанного сотрудника, необходима быстрая авторизация",
      "В большинстве магазинов нет адресного хранения, из-за чего поиск товаров занимал больше времени",
      "Видимость остатков на складе была критически важна для точной сборки заказов",
      "Для заказов с самовывозом важнее был статус готовности, чем номер заказа",
    ],
  },

  iterationsIntro:
    "Для разработки пользовательского интерфейса мы следовали бренд-гайдлайнам клиента и собрали визуальные референсы, чтобы согласовать визуальную концепцию",

  iterations: [
    {
      title: "Итерация #1",
      subtitle:
        "Редизайн подбора по заявкам и разработка новой фичи подбор и раскладка товаров",
      goalLead: "Цель:",
      goal: "Упростить и ускорить процесс комплектации товаров, а также улучшить устаревшую навигацию в приложении.",
      goalExtra:
        "Процесс комплектации был одной из ключевых болевых точек в предыдущей версии приложения. Я сосредоточился на двух направлениях:",
      columns: [
        {
          title: "1 Изменения навигации",
          bullets: [
            "Меню-гамбургер в левом верхнем углу затрудняло переход между разделами",
            "Нижняя навигационная панель менялась в зависимости от раздела, что нарушало привычную логику",
          ],
        },
        {
          title: "2 Редизайн интерфейса комплектации заказов",
          paragraphs: [
            "Упростил интерфейс и сделал его более интуитивно понятным, добавив возможность ускоренного поиска и фильтрации товаров",
          ],
        },
        {
          title: "+ Новый функционал подбор и раскладка товаров",
          paragraphs: [
            "Ввёл визуальное отображение местоположения товаров на складе и оптимизировал процесс их поиска с помощью мобильных устройств.",
            "Также на этом этапе я принял во внимание, что сотрудники работают с кнопочными TSD устройствами",
          ],
        },
      ],
    },
    {
      title: "Итерация #2",
      subtitle:
        "Разработка поиска заказов и заявок, экрана профиля и домашнего экрана",
      goalLead: "Цель:",
      goal: "Упростить поиск заказов и заявок, а также создать более персонализированный и удобный интерфейс для сотрудников",
      columns: [
        {
          title: "Поиск заказов и заявок",
          paragraphs: [
            "Реализована новая система поиска, позволяющая быстро находить нужные заказы и заявки",
          ],
        },
        {
          title: "Профиль и домашний экран",
          paragraphs: [
            "Спроектирован персонализированный интерфейс: домашний экран теперь отображает текущие задачи и актуальную информацию о статусе",
          ],
        },
      ],
    },
    {
      title: "Итерация #3",
      subtitle: "Оптимизация выдачи заказов",
      goalLead: "Цель:",
      goal: "Ускорить выдачу, в том числе для юрлиц и shop-to-shop, и сделать сканирование надёжным в условиях зала",
      columns: [
        {
          title: "Оптимизации интерфейса выдачи заказов",
          paragraphs: [
            "Создание интуитивно понятного интерфейса с упрощением выдачи заказов",
          ],
        },
        {
          title: "Проектировании и внедрении новых сценариев выдачи",
          paragraphs: ["Выдача для shop-to-shop заказов и b2b клиентов"],
        },
      ],
    },
  ],

  usability: {
    lead: "После приоритизации идей я построил user flows и создал hi-fi прототипы для юзабилити тестирования.",
    stagesIntro: "Этапы тестирования:",
    stages: [
      "Сформулировал продуктовые гипотезы",
      "Создал Hi-Fi прототип в Figma",
      "Согласовал методологию тестирования с бизнес-стейкхолдерами",
      "Провёл удалённое тестирование удобства использования через Maze",
    ],
  },

  conclusions: {
    title: "Ключевые выводы и итерации",
    lead: "Результаты юзабилити-тестирования выявили несколько направлений для улучшения:",
    items: [
      "Удалить лишние экраны, чтобы упростить пользовательский путь",
      "Добавить визуальную обратную связь (подсветку) при свайпе для отображения списка товаров",
      "Поменять местами CTA на экране товара, так как изначальные варианты не соответствовали ожиданиям пользователей",
      "Заменить кнопку с иконкой для переключения режимов комплектования на кнопку с подписью для повышения понятности",
      "Провести второй раунд юзабилити-тестирования после внедрения изменений для подтверждения улучшений",
    ],
  },

  screenflow: {
    title: "Screen Flow",
    lead: "Для сложных сценариев я разработал схемы экранов, которые использовались всей командой",
  },

  launch: {
    lead: "Во время релиза я проводил дизайн-ревью в эмуляторе Android Studio, а также на реальных устройствах под управлением Android 11 и 13, чтобы убедиться в совместимости с разными экранами и типами устройств.",
    duringIntro: "В ходе тестирования:",
    during: [
      "Были выявлены несоответствия и оформлены задачи в Jira для их устранения",
      "Все улучшения обсуждались с бизнес-аналитиком и продуктовым владельцем",
      "Одним из значимых UX-улучшений стала реализация звуковой обратной связи при сканировании штрихкодов — повысило удобство работы сотрудников склада",
    ],
  },

  results: [
    "Среднее время комплектации −15% за 3 месяца после запуска",
    "Выдача через app: 15% → 35%",
    "Подбор через app: 2% → 21%",
    "Запуск в 230+ магазинах сети",
  ],

  media: {
    hero: "/cases/eldorado/01-eldorado.webp",
    researchAudit: "/cases/eldorado/02-eldorado-2.webp",
    researchWide: "/cases/eldorado/03-eldorado.webp",
    brandMock: "/cases/eldorado/04-eldorado.webp",
    iter1Devices: "/cases/eldorado/05-eldorado.webp",
    usabilityPhone: "/cases/eldorado/06-eldorado.webp",
    afterUsability: "/cases/eldorado/07-eldorado.webp",
    conclusions: "/cases/eldorado/08-eldorado.webp",
    iter2: "/cases/eldorado/09-eldorado.webp",
    iter3: "/cases/eldorado/10-eldorado.webp",
    delivery: "/cases/eldorado/11-eldorado.webp",
    screenflow: "/cases/eldorado/12-eldorado.webp",
    finale: "/cases/eldorado/13-eldorado.webp",
    logo: "/cases/eldorado/dt-eldorado.svg",
    fav: "/cases/eldorado/fav-eldorado.svg",
  },
} as const;

const eldoradoStoryEn = {
  slug: "eldorado",
  title: "Eldorado",
  subtitle: "Picking and order handoff",
  client: "Eldorado",
  period: "April 2023 — September 2023",
  role: "Product designer",
  workType: "Redesign · Mobile Android",
  platform:
    "Android mobile app compatible with physical TSD devices with button controls",

  heroResult: {
    title: "Results at a glance",
    lead: "Seller app redesign. Two months after release — across 230+ of 500 stores:",
    items: [
      "Average picking time −15% three months after launch",
      "Handoff via app: 15% → 35%",
      "Picking via app: 2% → 21%",
    ],
  },

  overview: {
    lead: "Eldorado is one of the largest electronics and home appliance retailers, with infrastructure:",
    bullets: [
      "500+ physical stores",
      "2,000+ floor staff",
      "20,000+ items picked and handed to customers daily",
    ],
  },

  problem: [
    "No address-based storage, making items hard to locate",
    "Order handoff depended on a single POS terminal often busy with sales",
    "Picking was done manually from printed lists available only on desktop computers",
  ],

  task: [
    "Speed up picking for online orders",
    "Improve order handoff process",
    "Simplify warehouse workflows across the store network",
  ],

  platformNote:
    "Android mobile app compatible with physical TSD devices with button controls",

  process: [
    {
      id: "discover",
      label: "Discover",
      labelRu: "Research",
      activities: [
        "Business analysis",
        "Existing product assessment",
        "Competitive analysis",
        "Stakeholder interviews",
        "Current user flow review",
        "Onboarding brief",
        "Context study",
      ],
    },
    {
      id: "define",
      label: "Define & Ideate",
      labelRu: "Analysis & ideas",
      activities: [
        "Feature map",
        "User flows and IA",
        "References and design direction",
        "Hypothesis prioritization",
        "Picking and handoff scenarios",
        "TSD adaptation",
        "Business alignment",
        "Iteration scope",
      ],
    },
    {
      id: "design",
      label: "Design",
      labelRu: "Design",
      activities: [
        "UI kit from scratch",
        "Hi-fi prototypes",
        "Navigation and home",
        "Picking scenarios",
        "Handoff scenarios",
        "Scanning states",
      ],
    },
    {
      id: "test",
      label: "Test & Launch",
      labelRu: "Test & launch",
      activities: [
        "Maze usability testing",
        "Second think-aloud round",
        "Emulator and device review",
        "Jira fixes with BA and PO",
        "Scan sound feedback",
        "Rollout to 230+ stores",
      ],
    },
  ],

  solutionLead:
    "Based on insights from the business analyst and interviews with key stakeholders, we formulated a set of hypotheses and defined clear success metrics to track the impact of shipped solutions",

  hypotheses: [
    "Adding item-based picking will speed up order picking by 10%, as staff can locate items faster",
    "Handoff for legal entities and shop-to-shop will cut average handoff time by 5%, because the process becomes more structured and easier for staff",
  ],

  successMetrics: [
    "Average order picking speed",
    "Average shop-to-shop handoff speed",
    "Average legal-entity handoff speed",
    "Share of handoffs via mobile app",
    "Share of order picking via mobile app",
  ],

  research: {
    lead: "The redesign started with a heuristic evaluation of the previous Eldorado mobile app.",
    auditIntro: "The audit surfaced several usability issues:",
    audit: [
      "Hamburger menu in the top-left corner reduced accessibility",
      "Bottom navigation changed dynamically across sections, breaking common UX patterns",
      "Inconsistent visual hierarchy and outdated UI style",
    ],
    interviews:
      "To understand user needs more deeply, I ran qualitative interviews with key stakeholders, analysts, and senior sales staff.",
    insightsIntro: "Key insights:",
    insights: [
      "Work devices aren't tied to a single employee—fast login is required",
      "Most stores lack address storage, so finding items took longer",
      "Warehouse stock visibility was critical for accurate order assembly",
      "For pickup orders, readiness status mattered more than order number",
    ],
  },

  iterationsIntro:
    "For UI development we followed the client's brand guidelines and gathered visual references to align on the visual concept",

  iterations: [
    {
      title: "Iteration #1",
      subtitle:
        "Order picking redesign and new pick-and-putaway feature",
      goalLead: "Goal:",
      goal: "Simplify and speed up item assembly, and improve outdated app navigation.",
      goalExtra:
        "Order assembly was one of the key pain points in the previous app. I focused on two directions:",
      columns: [
        {
          title: "1 Navigation changes",
          bullets: [
            "Top-left hamburger menu made switching sections harder",
            "Bottom navigation changed by section, breaking familiar logic",
          ],
        },
        {
          title: "2 Order assembly UI redesign",
          paragraphs: [
            "Simplified the interface and made it more intuitive, adding quick search and item filtering",
          ],
        },
        {
          title: "+ New pick-and-putaway feature",
          paragraphs: [
            "Added visual warehouse location for items and optimized search via mobile devices.",
            "At this stage I also accounted for staff working with button-controlled TSD devices",
          ],
        },
      ],
    },
    {
      title: "Iteration #2",
      subtitle:
        "Order and request search, profile screen, and home screen",
      goalLead: "Goal:",
      goal: "Simplify order and request search and create a more personalized, convenient interface for staff",
      columns: [
        {
          title: "Order and request search",
          paragraphs: [
            "Built a new search system to quickly find orders and requests",
          ],
        },
        {
          title: "Profile and home screen",
          paragraphs: [
            "Designed a personalized interface: home screen shows current tasks and up-to-date status information",
          ],
        },
      ],
    },
    {
      title: "Iteration #3",
      subtitle: "Order handoff optimization",
      goalLead: "Goal:",
      goal: "Speed up handoff—including for legal entities and shop-to-shop—and make scanning reliable on the floor",
      columns: [
        {
          title: "Handoff UI optimizations",
          paragraphs: [
            "Created an intuitive handoff interface with simplified order delivery",
          ],
        },
        {
          title: "New handoff scenario design and rollout",
          paragraphs: ["Handoff for shop-to-shop orders and B2B clients"],
        },
      ],
    },
  ],

  usability: {
    lead: "After prioritizing ideas I built user flows and created hi-fi prototypes for usability testing.",
    stagesIntro: "Testing stages:",
    stages: [
      "Formulated product hypotheses",
      "Created hi-fi prototype in Figma",
      "Aligned testing methodology with business stakeholders",
      "Ran remote usability testing via Maze",
    ],
  },

  conclusions: {
    title: "Key findings and iterations",
    lead: "Usability testing results highlighted several improvement areas:",
    items: [
      "Remove extra screens to simplify the user path",
      "Add visual feedback (highlight) on swipe to reveal the item list",
      "Swap CTAs on the product screen—original variants didn't match user expectations",
      "Replace icon-only mode toggle with a labeled button for clarity",
      "Run a second usability round after changes to confirm improvements",
    ],
  },

  screenflow: {
    title: "Screen Flow",
    lead: "For complex scenarios I developed screen maps used by the whole team",
  },

  launch: {
    lead: "During release I ran design review in Android Studio emulator and on real devices running Android 11 and 13 to verify compatibility across screens and device types.",
    duringIntro: "During testing:",
    during: [
      "Discrepancies were found and logged in Jira for fixes",
      "All improvements were discussed with the business analyst and product owner",
      "One significant UX improvement was sound feedback on barcode scan—improving warehouse staff workflow",
    ],
  },

  results: [
    "Average picking time −15% three months after launch",
    "Handoff via app: 15% → 35%",
    "Picking via app: 2% → 21%",
    "Rollout to 230+ stores in the network",
  ],

  media: {
    hero: "/cases/eldorado/01-eldorado.webp",
    researchAudit: "/cases/eldorado/02-eldorado-2.webp",
    researchWide: "/cases/eldorado/03-eldorado.webp",
    brandMock: "/cases/eldorado/04-eldorado.webp",
    iter1Devices: "/cases/eldorado/05-eldorado.webp",
    usabilityPhone: "/cases/eldorado/06-eldorado.webp",
    afterUsability: "/cases/eldorado/07-eldorado.webp",
    conclusions: "/cases/eldorado/08-eldorado.webp",
    iter2: "/cases/eldorado/09-eldorado.webp",
    iter3: "/cases/eldorado/10-eldorado.webp",
    delivery: "/cases/eldorado/11-eldorado.webp",
    screenflow: "/cases/eldorado/12-eldorado.webp",
    finale: "/cases/eldorado/13-eldorado.webp",
    logo: "/cases/eldorado/dt-eldorado.svg",
    fav: "/cases/eldorado/fav-eldorado.svg",
  },
} as const;

export type EldoradoStory = DeepStringify<typeof eldoradoStoryRu>;

export const eldoradoStory: Localized<EldoradoStory> = {
  ru: eldoradoStoryRu,
  en: eldoradoStoryEn,
};

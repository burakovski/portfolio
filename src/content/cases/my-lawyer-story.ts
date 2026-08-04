/** Localized case story: my-lawyer-story */
import type { DeepStringify, Localized } from "@/lib/i18n";

const myLawyerStoryRu = {
  slug: "my-lawyer",
  title: "Мой юрист",
  subtitle: "Личный кабинет клиента процедуры банкротства",
  client: "DreamSoft",
  period: "2026",
  role: "Product Designer",
  workType: "0→1 · Product UX",
  platform: "Android · iOS · PWA · White Label",

  heroResult: {
    title: "Коротко о результате",
    lead: "За первые два месяца после запуска продаж:",
    items: [
      "7 B2B-клиентов — юридических компаний, подключивших продукт",
      "50+ скачиваний приложения в Google Play",
      "White Label кабинет: Android, iOS, PWA поверх Bitrix24",
    ],
  },

  overview: {
    lead: "«Мой юрист» — White Label приложение для юридических компаний в сфере банкротства физических лиц. Интегрируется с Bitrix24 и даёт клиенту персональный кабинет: статус процедуры, общение с компанией, обмен документами, контроль платежей",
    taskIntro: "Моя задача — спроектировать продукт с нуля (0→1):",
    taskItems: [
      "архитектура и пользовательские сценарии клиента и компании",
      "модель статусов, чата, документов и платежей поверх CRM",
      "White Label: бренд компании после авторизации по коду клиента",
      "дизайн-система и передача в разработку под Android, iOS и PWA",
    ],
    closing:
      "Продукт в открытой продаже и используется клиентами нескольких юридических компаний. Без кода клиента виден экран входа и брендированная обёртка; полный кабинет — по демо-доступу или скринкасту",
  },

  productLinks: [
    {
      label: "Веб-сайт продукта",
      href: "https://app.arbitrkit.ru/",
      badge: "/cases/my-lawyer/store-web-light.svg",
    },
    {
      label: "PWA",
      href: "https://m.arbitrkit.ru/",
      badge: "/cases/my-lawyer/store-rustore-light.svg",
    },
    {
      label: "Google Play",
      href: "https://play.google.com/store/apps/details?id=kmmapp.service.bflmobile&hl=ru",
      badge: "/cases/my-lawyer/store-google-play-light.svg",
    },
    {
      label: "RuStore",
      href: "https://www.rustore.ru/catalog/app/kmmapp.service.bflmobile",
      badge: "/cases/my-lawyer/store-appstore-light.svg",
    },
  ],

  problem: [
    "Клиент месяцами не понимает, что происходит с делом после договора",
    "Одни и те же вопросы каждый день: статус, документы, следующий этап",
    "Общение расползается по Telegram, WhatsApp, звонкам и почте",
    "Менеджер прыгает между CRM, мессенджерами и файлами ради простых действий",
  ],

  taskLead: "Создать единое пространство для клиента и компании, которое:",
  task: [
    "даёт клиенту понятный статус процедуры без «языка CRM»",
    "оставляет сотрудников в привычном Bitrix24",
    "собирает чат, документы и платежи в одной точке контакта",
    "работает как White Label под бренд каждой юркомпании",
    "масштабируется за пределы первой интеграции с Bitrix24",
  ],

  limits: [
    "Нельзя менять рабочие процессы сотрудников в CRM",
    "У каждой компании своя воронка и статусы",
    "Одно приложение — много брендов (White Label)",
    "Архитектура должна допускать другие CRM, не только Bitrix24",
  ],

  process: [
    {
      id: "discover",
      label: "Discover",
      labelRu: "Исследование",
      activities: [
        "Путь клиента в процедуре БФЛ",
        "Разбор Bitrix24 у юркомпаний",
        "Боли менеджеров и клиентов",
        "Карта каналов коммуникации",
      ],
    },
    {
      id: "define",
      label: "Define & Ideate",
      labelRu: "Анализ и идеи",
      activities: [
        "Клиентский слой поверх CRM",
        "Модель статусов и маппинг",
        "White Label и роли",
        "IA · User Flows · MVP scope",
      ],
    },
    {
      id: "design",
      label: "Design",
      labelRu: "Дизайн",
      activities: [
        "UX кабинета и чата",
        "Документы и платежи",
        "Дизайн-система",
        "Адаптив mobile → desktop",
      ],
    },
    {
      id: "launch",
      label: "Handoff & Launch",
      labelRu: "Передача и запуск",
      activities: [
        "Спеки и handoff",
        "Стор-релизы Android / iOS",
        "PWA и веб-версия",
        "Коммерческий запуск",
      ],
    },
  ],

  context: {
    title: "Месяцы неопределённости",
    accent: "на другом конце CRM",
    paragraphs: [
      "Процедура банкротства физлиц длится от нескольких месяцев до года и больше. Для клиента это время почти полного неведения — после подписания договора он не понимает, что происходит с его делом. Один и тот же набор вопросов повторяется изо дня в день: что сейчас происходит, все ли документы отправлены, когда следующий этап, почему никто не связывался",
      "При этом юридические компании работают в Bitrix24, а с клиентами общаются вразнобой — Telegram, WhatsApp, звонки, почта. Информация расползается по каналам, а менеджеры ежедневно отвечают на одни и те же вопросы вручную",
    ],
    highlight:
      "Проблема была не в нехватке информации — а в отсутствии единой точки контакта. Клиент не видит статус своего дела. Менеджер переключается между CRM, мессенджерами и документами. Даже простое действие — запросить недостающий файл — требует нескольких инструментов сразу",
    goal: "Создать единое пространство для клиента и компании, не трогая рабочие процессы сотрудников — все специалисты остаются в привычном Bitrix24, а приложение становится клиентским слоем поверх CRM",
  },

  fork: {
    title: "Не переводить CRM,",
    accent: "а переводить смысл",
    lead: "Самая частая ошибка в похожих решениях — показать клиенту саму CRM в упрощённом виде. Мы пошли в обратную сторону: не клиент должен понимать Bitrix24 — приложение должно переводить внутренние процессы компании на понятный ему язык",
    closing:
      "Эта идея легла в основу почти каждого решения в проекте — от статусов до документов и платежей",
  },

  constraints: [
    {
      title: "Интеграция поверх CRM",
      text: "Менять процессы сотрудников было нельзя — все действия остаются в Bitrix24. Приложение — слой для клиента, а не второе рабочее место менеджера",
    },
    {
      title: "Разные компании — разные процессы",
      text: "У каждой юркомпании своя воронка, статусы и сопровождение. Фиксированный набор этапов процедуры не подошёл бы ни одной из них универсально",
    },
    {
      title: "White Label",
      text: "Одно приложение — множество компаний. После авторизации клиент видит логотип, цвета и название своей юркомпании, как будто продукт сделан специально для неё",
    },
    {
      title: "Масштаб за пределы Bitrix24",
      text: "Первая интеграция — Bitrix24, но архитектура должна допускать собственную CRM компании (KIT CRM) и другие системы",
    },
  ],

  decisions: [
    {
      title: "Bitrix24 — единственное рабочее место",
      sections: [
        {
          label: "Проблема",
          paragraphs: [
            "Если заставить менеджера открывать второе окно «для клиента», продукт не приживётся — сотрудники останутся в привычных чатах и CRM",
          ],
        },
        {
          label: "Решение",
          paragraphs: [
            "Двусторонняя интеграция: статусы, задачи, файлы и переписка синхронизируются с Bitrix24. Чат клиента живёт внутри CRM у менеджера — ответ пишется там же, где ведётся дело",
          ],
          bullets: [
            "менеджеру не нужно отдельное приложение для общения",
            "история диалога и вложения не разъезжаются по мессенджерам",
            "действия в кабинете клиента отражаются в привычных сущностях CRM",
          ],
        },
        {
          label: "Результат",
          paragraphs: [
            "Компания сохраняет рабочий контур в Bitrix24, а клиент получает единую точку контакта без «второго мира» для сотрудников",
          ],
        },
      ],
    },
    {
      title: "Статусы, которые понимает клиент",
      sections: [
        {
          label: "Проблема",
          paragraphs: [
            "CRM-воронка написана языком юриста и менеджера. Показать её клиенту «как есть» — значит усилить тревогу, а не снять её",
          ],
        },
        {
          label: "Решение",
          paragraphs: [
            "Клиентские этапы процедуры вместо сырой воронки Bitrix. Внутренние статусы компании маппятся на понятные шаги: что сейчас происходит и что будет дальше",
          ],
          bullets: [
            "настраиваемое соответствие этапов под процесс каждой компании",
            "прогресс и следующий шаг без жаргона CRM",
            "единый язык между кабинетом и ожиданиями клиента",
          ],
        },
        {
          label: "Результат",
          paragraphs: [
            "Клиент видит смысл процедуры, а не внутреннюю кухню воронки — меньше однотипных вопросов «что сейчас с моим делом?»",
          ],
        },
      ],
    },
    {
      title: "Общение без мессенджеров",
      sections: [
        {
          label: "Проблема",
          paragraphs: [
            "Telegram и WhatsApp удобны привычкой, но рвут контекст дела: файлы теряются, статусы не привязаны, история не связана с CRM",
          ],
        },
        {
          label: "Решение",
          paragraphs: [
            "Встроенный чат как основной канал. Документы и запросы — часть переписки и статуса дела, а не отдельный «диск» без контекста",
          ],
        },
        {
          label: "Результат",
          paragraphs: [
            "Диалог, файлы и статус живут в одном месте — и у клиента в кабинете, и у менеджера в CRM",
          ],
        },
      ],
    },
    {
      title: "Документы как процесс",
      sections: [
        {
          label: "Проблема",
          paragraphs: [
            "Список файлов без статусов не отвечает на вопрос клиента: что ещё нужно, что уже принято, что на проверке",
          ],
        },
        {
          label: "Решение",
          paragraphs: [
            "Статусная модель документа: требуется → загружен → проверяется → принят. Запрос недостающего файла — действие в процессе, а не письмо «пришлите ещё раз»",
          ],
        },
        {
          label: "Результат",
          paragraphs: [
            "Клиент видит прогресс по пакету документов; менеджер меньше гоняет одни и те же запросы через мессенджеры",
          ],
        },
      ],
    },
    {
      title: "Платежи как часть доверия",
      sections: [
        {
          label: "Проблема",
          paragraphs: [
            "Деньги без связи с этапом процедуры усиливают ощущение «я плачу в чёрный ящик»",
          ],
        },
        {
          label: "Решение",
          paragraphs: [
            "Платежи и график визуально связаны с прогрессом процедуры: что оплачено, что впереди, как это стыкуется с текущим этапом",
          ],
        },
        {
          label: "Результат",
          paragraphs: [
            "Снимается часть финансовой тревоги — клиент видит связь оплаты и движения дела, а не только сумму",
          ],
        },
      ],
    },
    {
      title: "White Label без отдельных сборок",
      sections: [
        {
          label: "Проблема",
          paragraphs: [
            "Отдельное приложение под каждую юркомпанию не масштабируется: сторы, поддержка, обновления",
          ],
        },
        {
          label: "Решение",
          paragraphs: [
            "Одна кодовая база и кастомизация после входа по коду клиента: логотип, цвета, название компании. Брендинг подтягивается из настроек интеграции",
          ],
        },
        {
          label: "Результат",
          paragraphs: [
            "Клиент воспринимает кабинет как продукт «своей» компании; вендор масштабирует одну платформу на многих клиентов",
          ],
        },
      ],
    },
  ],

  resultsLead:
    "За первые два месяца после запуска продаж продукт вышел к юридическим компаниям и пользователям в сторах",
  resultMetrics: [
    {
      value: "7",
      label: "B2B-клиентов",
      note: "Юридические компании, подключившие продукт",
    },
    {
      value: "50+",
      label: "Скачиваний",
      note: "Google Play за первые два месяца",
    },
  ],
  results: [
    "7 B2B-клиентов — юридических компаний, подключивших продукт",
    "50+ скачиваний приложения в Google Play",
    "Масштабируемый White Label продукт с интеграцией в Bitrix24",
    "Единое пространство сопровождения клиента без смены внутренних процессов компании",
    "Кабинет: статус, чат, документы и платежи в одном контуре",
    "Релизы: Android, iOS, PWA и веб — продукт в открытой продаже",
  ],

  learnings: [
    "Клиентский слой поверх CRM сильнее «урезанной CRM в приложении» — переводить смысл процессов, а не экраны Bitrix",
    "White Label и настраиваемый маппинг статусов — условие, без которого продукт не сядет на разные юркомпании",
    "Чат и документы должны жить в одном процессе: иначе снова появляются параллельные мессенджеры",
  ],

  media: {
    cover: "/cases/my-lawyer/01-my-lawyer.webp",
    context: "/cases/my-lawyer/02-my-lawyer.webp",
    fork: "/cases/my-lawyer/03-my-lawyer-2.mp4",
    decisionA: "/cases/my-lawyer/04-my-lawyer.webp",
    decisionB: "/cases/my-lawyer/05-my-lawyer.webp",
    finale: "/cases/my-lawyer/06-my-lawyer.webp",
    logo: "/cases/my-lawyer/lt-my-lawyer.svg",
    logoDark: "/cases/my-lawyer/dt-my-lawyer.svg",
    fav: "/cases/my-lawyer/fav-my-lawyer.svg",
  },
} as const;

const myLawyerStoryEn = {
  slug: "my-lawyer",
  title: "My Lawyer",
  subtitle: "Client portal for personal bankruptcy proceedings",
  client: "DreamSoft",
  period: "2026",
  role: "Product Designer",
  workType: "0→1 · Product UX",
  platform: "Android · iOS · PWA · White Label",

  heroResult: {
    title: "Results at a glance",
    lead: "In the first two months after sales launch:",
    items: [
      "7 B2B clients — law firms that onboarded the product",
      "50+ app downloads on Google Play",
      "White Label portal: Android, iOS, PWA on top of Bitrix24",
    ],
  },

  overview: {
    lead: "My Lawyer is a White Label app for law firms handling personal bankruptcy. It integrates with Bitrix24 and gives clients a personal account: procedure status, communication with the firm, document exchange, and payment tracking",
    taskIntro: "My job was to design the product from scratch (0→1):",
    taskItems: [
      "architecture and user scenarios for client and firm",
      "status, chat, document, and payment model on top of CRM",
      "White Label: firm branding after login with a client code",
      "design system and handoff for Android, iOS, and PWA development",
    ],
    closing:
      "The product is publicly available and used by clients of several law firms. Without a client code users see the login screen and branded shell; the full portal is available via demo access or screencast",
  },

  productLinks: [
    {
      label: "Product website",
      href: "https://app.arbitrkit.ru/",
      badge: "/cases/my-lawyer/store-web-light.svg",
    },
    {
      label: "PWA",
      href: "https://m.arbitrkit.ru/",
      badge: "/cases/my-lawyer/store-rustore-light.svg",
    },
    {
      label: "Google Play",
      href: "https://play.google.com/store/apps/details?id=kmmapp.service.bflmobile&hl=ru",
      badge: "/cases/my-lawyer/store-google-play-light.svg",
    },
    {
      label: "RuStore",
      href: "https://www.rustore.ru/catalog/app/kmmapp.service.bflmobile",
      badge: "/cases/my-lawyer/store-appstore-light.svg",
    },
  ],

  problem: [
    "For months after signing, clients don't understand what's happening with their case",
    "The same questions every day: status, documents, next step",
    "Communication spreads across Telegram, WhatsApp, calls, and email",
    "Managers jump between CRM, messengers, and files for simple actions",
  ],

  taskLead: "Create a single space for client and firm that:",
  task: [
    "gives clients a clear procedure status without CRM jargon",
    "keeps staff in their familiar Bitrix24",
    "brings chat, documents, and payments into one touchpoint",
    "works as White Label under each law firm's brand",
    "scales beyond the first Bitrix24 integration",
  ],

  limits: [
    "Cannot change staff workflows in CRM",
    "Each firm has its own pipeline and statuses",
    "One app — many brands (White Label)",
    "Architecture must allow CRMs other than Bitrix24",
  ],

  process: [
    {
      id: "discover",
      label: "Discover",
      labelRu: "Research",
      activities: [
        "Client journey in personal bankruptcy",
        "Bitrix24 setup review at law firms",
        "Manager and client pain points",
        "Communication channel map",
      ],
    },
    {
      id: "define",
      label: "Define & Ideate",
      labelRu: "Analysis & ideas",
      activities: [
        "Client layer on top of CRM",
        "Status model and mapping",
        "White Label and roles",
        "IA · User Flows · MVP scope",
      ],
    },
    {
      id: "design",
      label: "Design",
      labelRu: "Design",
      activities: [
        "Portal and chat UX",
        "Documents and payments",
        "Design system",
        "Mobile → desktop responsive",
      ],
    },
    {
      id: "launch",
      label: "Handoff & Launch",
      labelRu: "Handoff & launch",
      activities: [
        "Specs and handoff",
        "Android / iOS store releases",
        "PWA and web version",
        "Commercial launch",
      ],
    },
  ],

  context: {
    title: "Months of uncertainty",
    accent: "on the other side of CRM",
    paragraphs: [
      "Personal bankruptcy proceedings last from several months to a year or more. For the client it's a stretch of near-total opacity—after signing the contract they don't understand what's happening with their case. The same set of questions repeats day after day: what's going on now, were all documents sent, when is the next step, why hasn't anyone called",
      "Meanwhile law firms work in Bitrix24 and talk to clients across a mess of channels—Telegram, WhatsApp, calls, email. Information scatters across touchpoints, and managers answer the same questions manually every day",
    ],
    highlight:
      "The problem wasn't missing information—it was the lack of a single point of contact. The client can't see their case status. The manager switches between CRM, messengers, and documents. Even a simple action—requesting a missing file—requires several tools at once",
    goal: "Create a single space for client and firm without touching staff workflows—all specialists stay in Bitrix24, and the app becomes the client layer on top of CRM",
  },

  fork: {
    title: "Don't translate the CRM,",
    accent: "translate the meaning",
    lead: "The most common mistake in similar products is showing the client the CRM itself in a simplified form. We went the other way: the client shouldn't have to understand Bitrix24—the app should translate the firm's internal processes into language they understand",
    closing:
      "This idea underpinned almost every decision in the project—from statuses to documents and payments",
  },

  constraints: [
    {
      title: "Integration on top of CRM",
      text: "Staff workflows couldn't change—all actions stay in Bitrix24. The app is a client layer, not a second workspace for managers",
    },
    {
      title: "Different firms — different processes",
      text: "Each law firm has its own pipeline, statuses, and support model. A fixed set of procedure stages wouldn't fit any of them universally",
    },
    {
      title: "White Label",
      text: "One app — many firms. After login the client sees their law firm's logo, colors, and name, as if the product were built specifically for them",
    },
    {
      title: "Scale beyond Bitrix24",
      text: "First integration is Bitrix24, but the architecture must allow a firm's own CRM (KIT CRM) and other systems",
    },
  ],

  decisions: [
    {
      title: "Bitrix24 as the only workspace",
      sections: [
        {
          label: "Problem",
          paragraphs: [
            "If you force managers to open a second window “for the client,” the product won't stick—staff will stay in familiar chats and CRM",
          ],
        },
        {
          label: "Solution",
          paragraphs: [
            "Two-way integration: statuses, tasks, files, and messages sync with Bitrix24. The client chat lives inside CRM for the manager—replies are written where the case is managed",
          ],
          bullets: [
            "managers don't need a separate app for communication",
            "dialogue history and attachments don't scatter across messengers",
            "actions in the client portal reflect in familiar CRM entities",
          ],
        },
        {
          label: "Result",
          paragraphs: [
            "The firm keeps its working loop in Bitrix24, and the client gets a single touchpoint without a “second world” for staff",
          ],
        },
      ],
    },
    {
      title: "Statuses the client understands",
      sections: [
        {
          label: "Problem",
          paragraphs: [
            "The CRM pipeline is written in lawyer and manager language. Showing it to the client as-is increases anxiety instead of reducing it",
          ],
        },
        {
          label: "Solution",
          paragraphs: [
            "Client-facing procedure stages instead of raw Bitrix funnel. Internal firm statuses map to clear steps: what's happening now and what comes next",
          ],
          bullets: [
            "configurable stage mapping per firm's process",
            "progress and next step without CRM jargon",
            "shared language between portal and client expectations",
          ],
        },
        {
          label: "Result",
          paragraphs: [
            "The client sees the meaning of the procedure, not the funnel's inner workings—fewer repetitive “what's happening with my case?” questions",
          ],
        },
      ],
    },
    {
      title: "Communication without messengers",
      sections: [
        {
          label: "Problem",
          paragraphs: [
            "Telegram and WhatsApp are convenient by habit, but they break case context: files get lost, statuses aren't linked, history isn't tied to CRM",
          ],
        },
        {
          label: "Solution",
          paragraphs: [
            "Built-in chat as the primary channel. Documents and requests are part of the conversation and case status, not a separate “drive” without context",
          ],
        },
        {
          label: "Result",
          paragraphs: [
            "Dialogue, files, and status live in one place—for the client in the portal and for the manager in CRM",
          ],
        },
      ],
    },
    {
      title: "Documents as a process",
      sections: [
        {
          label: "Problem",
          paragraphs: [
            "A file list without statuses doesn't answer the client's question: what's still needed, what's accepted, what's under review",
          ],
        },
        {
          label: "Solution",
          paragraphs: [
            "Document status model: required → uploaded → under review → accepted. Requesting a missing file is an in-process action, not another “please send again” message",
          ],
        },
        {
          label: "Result",
          paragraphs: [
            "The client sees document pack progress; the manager sends fewer duplicate requests through messengers",
          ],
        },
      ],
    },
    {
      title: "Payments as part of trust",
      sections: [
        {
          label: "Problem",
          paragraphs: [
            "Money disconnected from procedure stage reinforces the feeling of “paying into a black box”",
          ],
        },
        {
          label: "Solution",
          paragraphs: [
            "Payments and schedule visually linked to procedure progress: what's paid, what's ahead, how it ties to the current stage",
          ],
        },
        {
          label: "Result",
          paragraphs: [
            "Some financial anxiety goes away—the client sees the link between payment and case movement, not just the amount",
          ],
        },
      ],
    },
    {
      title: "White Label without separate builds",
      sections: [
        {
          label: "Problem",
          paragraphs: [
            "A separate app per law firm doesn't scale: stores, support, updates",
          ],
        },
        {
          label: "Solution",
          paragraphs: [
            "One codebase and customization after login with a client code: logo, colors, firm name. Branding pulls from integration settings",
          ],
        },
        {
          label: "Result",
          paragraphs: [
            "The client perceives the portal as their firm's product; the vendor scales one platform across many clients",
          ],
        },
      ],
    },
  ],

  resultsLead:
    "In the first two months after sales launch the product reached law firms and store users",
  resultMetrics: [
    {
      value: "7",
      label: "B2B clients",
      note: "Law firms that onboarded the product",
    },
    {
      value: "50+",
      label: "Downloads",
      note: "Google Play in the first two months",
    },
  ],
  results: [
    "7 B2B clients — law firms that onboarded the product",
    "50+ app downloads on Google Play",
    "Scalable White Label product with Bitrix24 integration",
    "Unified client support space without changing internal firm workflows",
    "Portal: status, chat, documents, and payments in one loop",
    "Releases: Android, iOS, PWA, and web — product in open sales",
  ],

  learnings: [
    "A client layer on top of CRM beats “CRM lite in an app”—translate process meaning, not Bitrix screens",
    "White Label and configurable status mapping are prerequisites for serving different law firms",
    "Chat and documents must live in one process—otherwise parallel messengers reappear",
  ],

  media: {
    cover: "/cases/my-lawyer/01-my-lawyer.webp",
    context: "/cases/my-lawyer/02-my-lawyer.webp",
    fork: "/cases/my-lawyer/03-my-lawyer-2.mp4",
    decisionA: "/cases/my-lawyer/04-my-lawyer.webp",
    decisionB: "/cases/my-lawyer/05-my-lawyer.webp",
    finale: "/cases/my-lawyer/06-my-lawyer.webp",
    logo: "/cases/my-lawyer/lt-my-lawyer.svg",
    logoDark: "/cases/my-lawyer/dt-my-lawyer.svg",
    fav: "/cases/my-lawyer/fav-my-lawyer.svg",
  },
} as const;

export type MyLawyerStory = DeepStringify<typeof myLawyerStoryRu>;

export const myLawyerStory: Localized<MyLawyerStory> = {
  ru: myLawyerStoryRu,
  en: myLawyerStoryEn,
};

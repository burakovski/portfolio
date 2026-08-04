import type { Localized } from "@/lib/i18n";

type EducationItem = {
  period: string;
  title: string;
  org: string;
  detail: string;
  href: string;
};

export const education: Localized<readonly EducationItem[]> = {
  ru: [
    {
      period: "2024",
      title: "Product Designer",
      org: "Product Heroes · Илья Красинский",
      detail:
        "Продуктовые и бизнес-решения на основе цифр: метрики, приоритизация, unit-экономика.",
      href: "https://heroes.camp/",
    },
    {
      period: "2021 — 2022",
      title: "UX/UI Designer",
      org: "EPAM Systems",
      detail: "Курс с менторством на учебном проекте.",
      href: "https://wearecommunity.io/communities/designspot-community",
    },
    {
      period: "2021",
      title: "UX/UI Designer",
      org: "Google (Coursera)",
      detail: "7 курсов и три полноценных проекта.",
      href: "https://www.coursera.org/professional-certificates/google-ux-design",
    },
    {
      period: "2020 — 2021",
      title: "Веб и дизайн мобильных приложений",
      org: "IT-Academy",
      detail: "Ментор Max Osichka (Flo Health, ex. Fitbit).",
      href: "https://it-academy.by/",
    },
    {
      period: "2018 — 2019",
      title: "Оптимизация производства",
      org: "IPM Business School",
      detail:
        "Практика с Дмитрием Бенько (CEO REFA INDUSTRY NAVIGATOR QUOTIENT).",
      href: "https://www.ipm.by/",
    },
    {
      period: "2004 — 2009",
      title: "Бакалавриат",
      org: "БГТУ",
      detail: "Полиграфическое оборудование и системы обработки информации.",
      href: "https://belstu.by/",
    },
  ],
  en: [
    {
      period: "2024",
      title: "Product Designer",
      org: "Product Heroes · Ilya Krasinsky",
      detail:
        "Product and business decisions from numbers: metrics, prioritization, unit economics.",
      href: "https://heroes.camp/",
    },
    {
      period: "2021 — 2022",
      title: "UX/UI Designer",
      org: "EPAM Systems",
      detail: "Mentored course on a training project.",
      href: "https://wearecommunity.io/communities/designspot-community",
    },
    {
      period: "2021",
      title: "UX/UI Designer",
      org: "Google (Coursera)",
      detail: "7 courses and three full projects.",
      href: "https://www.coursera.org/professional-certificates/google-ux-design",
    },
    {
      period: "2020 — 2021",
      title: "Web & mobile app design",
      org: "IT-Academy",
      detail: "Mentor Max Osichka (Flo Health, ex. Fitbit).",
      href: "https://it-academy.by/",
    },
    {
      period: "2018 — 2019",
      title: "Production optimization",
      org: "IPM Business School",
      detail:
        "Practice with Dmitry Benko (CEO REFA INDUSTRY NAVIGATOR QUOTIENT).",
      href: "https://www.ipm.by/",
    },
    {
      period: "2004 — 2009",
      title: "Bachelor’s degree",
      org: "BSTU",
      detail: "Printing equipment and information processing systems.",
      href: "https://belstu.by/",
    },
  ],
};

export const certificates = ["EPAM", "Google", "IT-Academy", "Heroes Camp"] as const;

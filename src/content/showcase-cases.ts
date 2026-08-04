import {
  PUBLISHED_CASE_SLUGS,
  casesLocalized,
  type CaseCard,
} from "@/content/cases-data";
import type { Locale, Localized } from "@/lib/i18n";

export type ShowcaseCase = Pick<
  CaseCard,
  | "slug"
  | "title"
  | "client"
  | "domain"
  | "summary"
  | "cover"
  | "role"
  | "period"
  | "categoryLabel"
> & {
  coverTitle: string;
  coverHeadline: string;
  logo: string;
  logoClassName: string;
};

const ORDER = PUBLISHED_CASE_SLUGS;

const COVER_BY_SLUG: Record<(typeof ORDER)[number], string> = {
  onticogpt: "/cases/onticogpt/01-ontico.webp",
  eldorado: "/cases/eldorado/01-eldorado.webp",
  "my-lawyer": "/cases/my-lawyer/01-my-lawyer.webp",
  floks: "/cases/floks/01-floks.webp",
};

const COVER_CHROME: Record<
  (typeof ORDER)[number],
  { logo: string; logoClassName: string }
> = {
  onticogpt: {
    logo: "/cases/onticogpt/dt-ontico.svg",
    logoClassName: "h-7 md:h-8",
  },
  eldorado: {
    logo: "/cases/eldorado/dt-eldorado.svg",
    logoClassName: "h-[2.625rem] md:h-12",
  },
  "my-lawyer": {
    logo: "/cases/my-lawyer/dt-my-lawyer.svg",
    logoClassName: "h-[2.3rem] md:h-[2.875rem]",
  },
  floks: {
    logo: "/cases/floks/dt-lesruk.svg",
    logoClassName: "h-14 md:h-16",
  },
};

const COVER_COPY: Localized<
  Record<(typeof ORDER)[number], Pick<ShowcaseCase, "coverTitle" | "coverHeadline">>
> = {
  ru: {
    onticogpt: {
      coverTitle: "OnticoGPT",
      coverHeadline: "AI-ассистент для конференций",
    },
    eldorado: {
      coverTitle: "Eldorado",
      coverHeadline: "Приложение подбора товаров",
    },
    "my-lawyer": {
      coverTitle: "Мой юрист",
      coverHeadline: "Кабинет клиента банкротства",
    },
    floks: {
      coverTitle: "Floks",
      coverHeadline: "Прозрачность производства",
    },
  },
  en: {
    onticogpt: {
      coverTitle: "OnticoGPT",
      coverHeadline: "AI assistant for conferences",
    },
    eldorado: {
      coverTitle: "Eldorado",
      coverHeadline: "Product picking app",
    },
    "my-lawyer": {
      coverTitle: "My Lawyer",
      coverHeadline: "Bankruptcy client cabinet",
    },
    floks: {
      coverTitle: "Floks",
      coverHeadline: "Production transparency",
    },
  },
};

function buildShowcase(locale: Locale): ShowcaseCase[] {
  return ORDER.map((slug) => {
    const base = casesLocalized[locale].find((c) => c.slug === slug);
    if (!base) throw new Error(`Missing case: ${slug}`);
    const copy = COVER_COPY[locale][slug];
    const chrome = COVER_CHROME[slug];
    return {
      slug: base.slug,
      title: base.title,
      client: base.client,
      domain: base.domain,
      summary: base.summary,
      cover: COVER_BY_SLUG[slug],
      role: base.role,
      period: base.period,
      categoryLabel: base.categoryLabel,
      coverTitle: copy.coverTitle,
      coverHeadline: copy.coverHeadline,
      logo: chrome.logo,
      logoClassName: chrome.logoClassName,
    };
  });
}

export const showcaseCasesLocalized: Localized<ShowcaseCase[]> = {
  ru: buildShowcase("ru"),
  en: buildShowcase("en"),
};

/** Default RU for static imports */
export const showcaseCases = showcaseCasesLocalized.ru;

export function getShowcaseCases(locale: Locale) {
  return showcaseCasesLocalized[locale];
}

export function getShowcaseCase(slug: string, locale: Locale = "ru") {
  return showcaseCasesLocalized[locale].find((c) => c.slug === slug);
}

/** Fallback chrome для кейсов вне showcase-ленты */
export function caseCoverChrome(slug: string, locale: Locale = "ru") {
  const show = getShowcaseCase(slug, locale);
  if (show) {
    return {
      cover: show.cover,
      coverTitle: show.coverTitle,
      coverHeadline: show.coverHeadline,
      logo: show.logo,
      logoClassName: show.logoClassName,
      summary: show.summary,
      client: show.client,
      role: show.role,
      categoryLabel: show.categoryLabel,
      domain: show.domain,
    };
  }
  const base = casesLocalized[locale].find((c) => c.slug === slug);
  if (!base) return null;
  return {
    cover: base.cover,
    coverTitle: base.title,
    coverHeadline: base.summary,
    logo: "",
    logoClassName: "h-7 md:h-8",
    summary: base.summary,
    client: base.client,
    role: base.role,
    categoryLabel: base.categoryLabel,
    domain: base.domain,
  };
}

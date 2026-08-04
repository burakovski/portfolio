import { PUBLISHED_CASE_SLUGS, cases, type CaseCard } from "@/content/cases-data";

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
  /** Крупный title на обложке (как ACHETERDUNEUF на рефе) */
  coverTitle: string;
  /** Заголовок правого блока */
  coverHeadline: string;
  /** Логотип бренда (dark theme dt-*) */
  logo: string;
  /** Tailwind height classes for cover logo */
  logoClassName: string;
};

const ORDER = PUBLISHED_CASE_SLUGS;

const COVER_BY_SLUG: Record<(typeof ORDER)[number], string> = {
  onticogpt: "/cases/onticogpt/01-ontico.png",
  eldorado: "/cases/eldorado/01-eldorado.png",
  floks: "/cases/floks/01-floks.png",
};

const COVER_COPY: Record<
  (typeof ORDER)[number],
  Pick<ShowcaseCase, "coverTitle" | "coverHeadline" | "logo" | "logoClassName">
> = {
  onticogpt: {
    coverTitle: "OnticoGPT",
    coverHeadline: "AI-ассистент для конференций",
    logo: "/cases/onticogpt/dt-ontico.svg",
    logoClassName: "h-7 md:h-8",
  },
  eldorado: {
    coverTitle: "Eldorado",
    coverHeadline: "Приложение подбора товаров",
    logo: "/cases/eldorado/dt-eldorado.svg",
    // ×1.5 от базовых h-7 / md:h-8
    logoClassName: "h-[2.625rem] md:h-12",
  },
  floks: {
    coverTitle: "Floks",
    coverHeadline: "Прозрачность производства",
    logo: "/cases/floks/dt-lesruk.svg",
    // ×2 от базовых h-7 / md:h-8
    logoClassName: "h-14 md:h-16",
  },
};

export const showcaseCases: ShowcaseCase[] = ORDER.map((slug) => {
  const base = cases.find((c) => c.slug === slug);
  if (!base) throw new Error(`Missing case: ${slug}`);
  const copy = COVER_COPY[slug];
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
    logo: copy.logo,
    logoClassName: copy.logoClassName,
  };
});

export function getShowcaseCase(slug: string) {
  return showcaseCases.find((c) => c.slug === slug);
}

/** Fallback chrome для кейсов вне showcase-ленты */
export function caseCoverChrome(slug: string) {
  const show = getShowcaseCase(slug);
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
  const base = cases.find((c) => c.slug === slug);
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

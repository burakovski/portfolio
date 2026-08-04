"use client";

import { CaseHero } from "@/components/case-hero";
import { EldoradoCaseBody } from "@/components/cases/eldorado-case-body";
import { FloksCaseBody } from "@/components/cases/floks-case-body";
import { MyLawyerCaseBody } from "@/components/cases/my-lawyer-case-body";
import { OnticoCaseBody } from "@/components/cases/ontico-case-body";
import { useLocale } from "@/components/locale-provider";
import { casesLocalized } from "@/content/cases-data";
import { eldoradoStory } from "@/content/cases/eldorado-story";
import { floksStory } from "@/content/cases/floks-story";
import { myLawyerStory } from "@/content/cases/my-lawyer-story";
import { onticoStory } from "@/content/cases/onticogpt-story";
import { caseCoverChrome } from "@/content/showcase-cases";
import { t, type Locale } from "@/lib/i18n";
import type { CaseHeroResult } from "@/components/case-hero";

type Props = {
  slug: string;
  enterFromCover: boolean;
  prevSlug: string;
  nextSlug: string;
};

function heroResultForSlug(slug: string, locale: Locale): CaseHeroResult | undefined {
  switch (slug) {
    case "onticogpt":
      return t(locale, onticoStory).heroResult;
    case "eldorado":
      return t(locale, eldoradoStory).heroResult;
    case "my-lawyer":
      return t(locale, myLawyerStory).heroResult;
    case "floks":
      return t(locale, floksStory).heroResult;
    default:
      return undefined;
  }
}

export function CasePageView({
  slug,
  enterFromCover,
  prevSlug,
  nextSlug,
}: Props) {
  const { locale } = useLocale();
  const cases = casesLocalized[locale];
  const chrome = caseCoverChrome(slug, locale)!;
  const prev = cases.find((c) => c.slug === prevSlug)!;
  const next = cases.find((c) => c.slug === nextSlug)!;
  const nav = {
    prev: { slug: prev.slug, title: prev.title },
    next: { slug: next.slug, title: next.title },
  };

  return (
    <main className="bg-ink text-snow">
      <CaseHero
        slug={slug}
        cover={chrome.cover}
        coverTitle={chrome.coverTitle}
        coverHeadline={chrome.coverHeadline}
        summary={chrome.summary}
        client={chrome.client}
        role={chrome.role}
        categoryLabel={chrome.categoryLabel}
        domain={chrome.domain}
        logo={chrome.logo}
        logoClassName={chrome.logoClassName}
        enterFromCover={enterFromCover}
        resultBrief={heroResultForSlug(slug, locale)}
      />

      {slug === "onticogpt" ? (
        <OnticoCaseBody {...nav} />
      ) : slug === "eldorado" ? (
        <EldoradoCaseBody {...nav} />
      ) : slug === "my-lawyer" ? (
        <MyLawyerCaseBody {...nav} />
      ) : slug === "floks" ? (
        <FloksCaseBody {...nav} />
      ) : null}
    </main>
  );
}

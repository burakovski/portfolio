import Link from "next/link";
import type { CaseStudyContent } from "@/case-study/types/case-study";
import { CaseHeader } from "./case-header";
import { CaseNavigation } from "./case-navigation";
import { CaseTags } from "./case-tags";
import { ContentBlock } from "./content-block";
import { HypothesisList } from "./hypothesis-list";
import { IterationSection } from "./iteration-section";
import { ProcessSection } from "./process-section";
import { SectionHeading } from "./section-heading";

type Props = {
  content: CaseStudyContent;
  backHref?: string;
  backLabel?: string;
};

export function CaseStudyPage({
  content,
  backHref = "/",
  backLabel = "← На главную",
}: Props) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <main className="mx-auto flex w-full max-w-[var(--case-max-width)] flex-1 flex-col gap-[var(--case-gap-large)] px-[var(--case-margin)] py-[var(--case-block-padding)]">
        <header className="flex flex-col gap-6 border-b border-border-subtle pb-10">
          {backHref ? (
            <Link
              href={backHref}
              className="w-fit text-sm font-light text-foreground-secondary transition-colors hover:text-foreground"
            >
              {backLabel}
            </Link>
          ) : null}
          <h1 className="max-w-4xl text-4xl font-medium tracking-tight text-foreground sm:text-5xl sm:leading-[1.15] sm:tracking-[-0.25px] md:text-6xl md:leading-[72px]">
            {content.meta.title}
          </h1>
        </header>

        <CaseHeader meta={content.meta} />
        <ProcessSection process={content.process} />

        <section className="flex flex-col gap-[var(--case-gap-gutter)]">
          <SectionHeading number="02" heading="Контекст и проблема" />
          <div className="flex flex-col gap-4">
            <ContentBlock block={content.context.aboutProduct} />
            <ContentBlock block={content.context.problem} />
            <ContentBlock block={content.context.task} />
            <ContentBlock block={content.context.platformAndConstraints} />
          </div>
        </section>

        <section className="flex flex-col gap-[var(--case-gap-gutter)]">
          <SectionHeading number="03" heading="Discover: исследование и аналитика" />
          <div className="flex flex-col gap-4">
            <ContentBlock block={content.discover.entryPoint} />
            {content.discover.methods.map((method) => (
              <ContentBlock key={method.title} block={method} />
            ))}
            <ContentBlock block={content.discover.artifacts} />
            <ContentBlock block={content.discover.keyInsights} />
          </div>
        </section>

        <section className="flex flex-col gap-[var(--case-gap-gutter)]">
          <SectionHeading number="04" heading="Гипотезы, OKR и метрики" />
          <div className="flex flex-col gap-4">
            <article className="rounded-2xl bg-surface-block px-5 py-4 sm:px-6 sm:py-5">
              <h4 className="text-lg font-normal text-foreground">OKR</h4>
              <p className="mt-3 text-base font-light leading-relaxed text-foreground-secondary">
                <span className="text-foreground">Objective:</span>{" "}
                {content.hypotheses.okr.objective}
              </p>
              <ul className="mt-3 list-disc space-y-0 pl-5 text-base font-light text-foreground-secondary">
                {content.hypotheses.okr.keyResults.map((kr) => (
                  <li key={kr}>{kr}</li>
                ))}
              </ul>
            </article>
            <article className="rounded-2xl bg-surface-block px-5 py-4 sm:px-6 sm:py-5">
              <h4 className="text-lg font-normal text-foreground">Гипотезы</h4>
              <HypothesisList hypotheses={content.hypotheses.hypotheses} />
            </article>
            <ContentBlock block={content.hypotheses.kpi} />
          </div>
        </section>

        <section className="flex flex-col gap-[var(--case-gap-gutter)]">
          <SectionHeading number="05" heading="Define & Ideate: анализ и генерация решений" />
          <div className="flex flex-col gap-4">
            <ContentBlock block={content.ideation.featureMap} />
            <ContentBlock block={content.ideation.userFlowsAndIa} />
            <ContentBlock block={content.ideation.referencesAndIdeation} />
          </div>
        </section>

        <section className="flex flex-col gap-[var(--case-gap-gutter)]">
          <SectionHeading number="06" heading="Приоритизация" />
          <div className="flex flex-col gap-4">
            <ContentBlock block={content.prioritization.method} />
            <ContentBlock block={content.prioritization.iterationScope} />
          </div>
        </section>

        <section className="flex flex-col gap-[var(--case-gap-gutter)]">
          <SectionHeading number="07" heading="Итерации" />
          <div className="flex flex-col gap-10">
            {content.iterations.map((iteration, index) => (
              <IterationSection
                key={iteration.title}
                iteration={iteration}
                index={index}
              />
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-[var(--case-gap-gutter)]">
          <SectionHeading number="08" heading="Результаты" />
          <div className="flex flex-col gap-4">
            <ContentBlock block={content.results.productResults} />
            <ContentBlock block={content.results.businessResults} />
            <ContentBlock block={content.results.learnings} />
          </div>
        </section>

        <CaseTags tags={content.tags} />
        <CaseNavigation navigation={content.navigation} />
      </main>
    </div>
  );
}

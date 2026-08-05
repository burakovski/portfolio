"use client";

import Link from "next/link";
import { CaseShot } from "@/components/cases/case-shot";
import { CaseTickRuler } from "@/components/cases/case-tick-ruler";
import { useLocale } from "@/components/locale-provider";
import { floksBodyCopy } from "@/content/cases/case-body-copy";
import { floksStory } from "@/content/cases/floks-story";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { t } from "@/lib/i18n";
import { HrAccessGate } from "@/components/access/hr-access-gate";

type NavCase = { slug: string; title: string };

type Props = {
  prev: NavCase;
  next: NavCase;
};

function SectionTitle({
  eyebrow,
  title,
  accent,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-[0.65rem] font-bold tracking-[0.18em] uppercase text-accent">
        {eyebrow}
      </p>
      <h2 className="mega mt-2 text-[clamp(1.8rem,4.5vw,3.4rem)] text-ink">
        {title}{" "}
        {accent ? <span className="accent">{accent}</span> : null}
      </h2>
      <div
        aria-hidden
        className="mt-5 h-1.5 w-full max-w-md bg-gradient-to-r from-accent to-transparent"
      />
    </div>
  );
}

function BulletList({
  items,
}: {
  items: readonly (
    | string
    | { text: string; nested?: readonly string[] }
  )[];
}) {
  return (
    <ul className="space-y-0 font-sans text-base leading-relaxed text-ink/75">
      {items.map((item) => {
        const text = typeof item === "string" ? item : item.text;
        const nested = typeof item === "string" ? undefined : item.nested;
        return (
          <li key={text} className="flex gap-2">
            <span className="shrink-0 font-semibold text-ink/70" aria-hidden>
              •
            </span>
            <span>
              {text}
              {nested?.length ? (
                <ul className="mt-1 space-y-0">
                  {nested.map((n) => (
                    <li key={n} className="flex gap-2">
                      <span className="shrink-0 text-ink/50" aria-hidden>
                        –
                      </span>
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function ResultsCards({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2">
      {items.map((item, i) => (
        <li
          key={item}
          className="flex items-baseline gap-4 border border-line-dark border-l-4 border-l-accent bg-paper px-5 py-5 md:px-6 md:py-6"
        >
          <span
            aria-hidden
            className="shrink-0 font-display text-[1.05rem] font-extrabold tabular-nums leading-snug text-accent md:text-[1.1rem] md:leading-relaxed"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <p className="font-sans text-base leading-snug font-medium text-ink md:text-[1.05rem] md:leading-relaxed">
            {item}
          </p>
        </li>
      ))}
    </ul>
  );
}

function IterColumns({
  columns,
}: {
  columns: readonly {
    title: string;
    bullets?: readonly (
      | string
      | { text: string; nested?: readonly string[] }
    )[];
  }[];
}) {
  return (
    <div className="mt-10 grid gap-10 md:grid-cols-3">
      {columns.map((col) => (
        <div key={col.title}>
          <h4 className="font-display text-lg font-extrabold uppercase tracking-tight">
            {col.title}
          </h4>
          {col.bullets ? (
            <div className="mt-4">
              <BulletList items={col.bullets} />
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export function FloksCaseBody({ prev, next }: Props) {
  const { locale } = useLocale();
  const s = t(locale, floksStory);
  const copy = t(locale, floksBodyCopy);
  const u = ui[locale];

  return (
    <div className="bg-paper text-ink">
      {/* 01 · Исследование */}
      <section className="relative px-4 pt-20 pb-20 md:px-8 md:pt-28 md:pb-28 lg:px-10">
        <div className="md:max-w-[min(100%,42rem)]">
          <SectionTitle
            eyebrow={copy.sections.overview.eyebrow}
            title={copy.sections.overview.title}
            accent={copy.sections.overview.accent}
          />
          <div className="mt-8 flex flex-wrap items-center gap-6 md:gap-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.media.logoLesruk}
              alt={locale === "en" ? "Lesruk" : "Лесрук"}
              className="h-[2.625rem] w-auto md:h-12"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.media.logoFloks}
              alt="Floks"
              className="h-[2.625rem] w-auto md:h-12"
            />
            <p className="font-sans text-base font-semibold leading-relaxed text-ink/75">
              {s.client}
            </p>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5">
            <div>
              <dt className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-ink/40">
                {u.period}
              </dt>
              <dd className="mt-1 font-sans text-base leading-relaxed text-ink/75">
                {s.period}
              </dd>
            </div>
            <div>
              <dt className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-ink/40">
                {u.role}
              </dt>
              <dd className="mt-1 font-sans text-base leading-relaxed text-ink/75">
                {s.role}
              </dd>
            </div>
            <div>
              <dt className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-ink/40">
                {u.type}
              </dt>
              <dd className="mt-1 font-sans text-base leading-relaxed text-ink/75">
                {s.workType}
              </dd>
            </div>
            <div>
              <dt className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-ink/40">
                {u.platform}
              </dt>
              <dd className="mt-1 font-sans text-base leading-relaxed text-ink/75">
                {copy.platformDisplay}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-10 max-w-3xl space-y-5 font-sans text-base leading-relaxed text-ink/75">
          <p>{s.overview.lead}</p>
          <BulletList items={s.overview.bullets} />
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h3 className="font-display text-xl font-extrabold uppercase tracking-tight">
              {u.problem}
            </h3>
            <p className="mt-5 font-sans text-base leading-relaxed text-ink/75">
              {s.problemLead}
            </p>
            <div className="mt-4">
              <BulletList items={s.problem} />
            </div>
          </div>
          <div className="md:col-span-4">
            <h3 className="font-display text-xl font-extrabold uppercase tracking-tight">
              {u.task}
            </h3>
            <div className="mt-5">
              <BulletList items={s.task} />
            </div>
          </div>
          <div className="md:col-span-4">
            <h3 className="font-display text-xl font-extrabold uppercase tracking-tight">
              {copy.headings.platform}
            </h3>
            <div className="mt-5">
              <BulletList items={s.platform} />
            </div>
          </div>
        </div>
      </section>

      {/* Процесс */}
      <section className="relative border-y border-line-dark bg-paper-deep/50 px-4 pt-20 md:px-8 lg:px-10">
        <SectionTitle
          eyebrow={copy.sections.process.eyebrow}
          title={copy.sections.process.title}
          accent={copy.sections.process.accent}
        />
        <div
          data-case-tick-start
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {s.process.map((phase, i) => (
            <article
              key={phase.id}
              className="border border-line-dark bg-paper p-5"
            >
              <p className="font-display text-accent">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3
                {...(i === 0 ? { "data-case-tick-end": true } : {})}
                className="mt-2 font-display text-lg font-extrabold uppercase tracking-tight"
              >
                {phase.label}
              </h3>
              <p className="mt-1 text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-ink/40">
                {phase.labelRu}
              </p>
              <ul className="mt-4 space-y-0 font-sans text-base leading-relaxed text-ink/75">
                {phase.activities.map((a) => (
                  <li key={a}>· {a}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <CaseTickRuler className="mt-16" />
      </section>

      <HrAccessGate>
        {/* 02 · Решение */}
        <section className="px-4 py-20 md:px-8 md:py-24 lg:px-10">
        <SectionTitle
          eyebrow={copy.sections.solution.eyebrow}
          title={copy.sections.solution.title}
          accent={copy.sections.solution.accent}
        />
        <div className="mt-8 max-w-3xl space-y-4 font-sans text-base leading-relaxed text-ink/75">
          <p>{s.solutionLead}</p>
          <BulletList items={s.solutionLeadBullets} />
          <p>{s.solutionMetricsNote}</p>
        </div>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="font-display text-xl font-extrabold uppercase tracking-tight">
              {u.hypotheses}
            </h3>
            {s.hypotheses.length === 1 ? (
              <p className="mt-5 font-sans text-base leading-relaxed text-ink/75">
                {s.hypotheses[0]}
              </p>
            ) : (
              <ol className="mt-5 space-y-4 font-sans text-base leading-relaxed text-ink/75">
                {s.hypotheses.map((h, i) => (
                  <li key={h} className="flex items-start gap-3">
                    <span className="font-display text-sm font-extrabold leading-relaxed text-accent">
                      {i + 1}.
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ol>
            )}
          </div>
          <div>
            <h3 className="font-display text-xl font-extrabold uppercase tracking-tight">
              {u.successMetrics}
            </h3>
            {s.successMetrics.length === 1 ? (
              <p className="mt-5 font-sans text-base leading-relaxed text-ink/75">
                {s.successMetrics[0]}
              </p>
            ) : (
              <ol className="mt-5 space-y-3 font-sans text-base leading-relaxed text-ink/75">
                {s.successMetrics.map((m, i) => (
                  <li key={m} className="flex items-start gap-3">
                    <span className="font-display text-sm font-extrabold leading-relaxed text-accent">
                      {i + 1}.
                    </span>
                    <span>{m}</span>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      </section>

      {/* 03 · Подход #1 */}
      <section className="border-t border-line-dark px-4 py-20 md:px-8 md:py-24 lg:px-10">
        <SectionTitle
          eyebrow={copy.sections.approach1.eyebrow}
          title={copy.sections.approach1.title}
          accent={copy.sections.approach1.accent}
        />
        <div className="mt-8 max-w-3xl space-y-4 font-sans text-base leading-relaxed text-ink/75">
          <p>{s.approach1.lead}</p>
          <p className="font-semibold text-ink/90">{s.approach1.keyFindingsIntro}</p>
          <BulletList items={s.approach1.keyFindings} />
          <p className="pt-2">{s.approach1.constraintsIntro}</p>
          <BulletList items={s.approach1.constraints} />
        </div>
      </section>

      <div className="bg-ink py-12 md:py-16">
        <CaseShot
          src={s.media.discoveryShot}
          alt={copy.alts.discovery}
          mode="inset"
          cursor="magnify"
        />
      </div>

      <section className="px-4 py-16 md:px-8 lg:px-10">
        <h3 className="font-display text-[clamp(1.25rem,2.5vw,1.75rem)] font-extrabold uppercase leading-[1.05] tracking-tight text-accent">
          {s.approach1.usabilityTitle}
        </h3>
        <p className="mt-4 max-w-3xl font-sans text-base leading-relaxed text-ink/75">
          {s.approach1.usabilityStagesIntro}
        </p>
        <div className="mt-4 max-w-3xl">
          <BulletList items={s.approach1.usabilityStages} />
        </div>
      </section>

      <CaseShot
        src={s.media.solutionShot}
        alt={copy.alts.solution}
        mode="bleed"
        cursor="scroll"
      />

      <section className="px-4 py-12 md:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-3">
          {s.approach1.scenarios.map((sc) => (
            <div key={sc.title}>
              <h4 className="font-display text-lg font-extrabold uppercase tracking-tight">
                {sc.title}
              </h4>
              <p className="mt-4 font-semibold text-ink/90">{copy.headings.scenarioHypothesis}</p>
              <p className="mt-2 font-sans text-base leading-relaxed text-ink/75">
                {sc.hypothesis}
              </p>
              <p className="mt-5 font-semibold text-ink/90">{copy.headings.scenarioMetrics}</p>
              <div className="mt-2">
                <BulletList items={sc.metrics} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <CaseShot
        src={s.media.usabilityShot}
        alt={copy.alts.usability}
        mode="bleed"
        cursor="scroll"
      />

      <section className="px-4 py-12 md:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-3">
          {s.approach2.findings.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-lg font-extrabold uppercase tracking-tight">
                {col.title}
              </h4>
              {"subtitle" in col && col.subtitle ? (
                <p className="mt-2 font-display text-base font-extrabold uppercase tracking-tight text-ink/80">
                  {col.subtitle}
                </p>
              ) : null}
              {"paragraphs" in col && col.paragraphs ? (
                <div className="mt-4 space-y-3 font-sans text-base leading-relaxed text-ink/75">
                  {col.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              ) : null}
              {"bullets" in col && col.bullets ? (
                <div className="mt-4">
                  <BulletList items={col.bullets} />
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <CaseShot
        src={s.media.iter1Shot}
        alt={copy.alts.iter1}
        mode="bleed"
        cursor="magnify"
        surface="paper"
      />

      {/* 04 · Подход #2 */}
      <section className="border-t border-line-dark px-4 py-16 md:px-8 lg:px-10">
        <SectionTitle
          eyebrow={copy.sections.approach2.eyebrow}
          title={copy.sections.approach2.title}
          accent={copy.sections.approach2.accent}
        />
        <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-ink/75">
          {s.approach2.lead}
        </p>
      </section>

      {/* Итерации */}
      {s.iterations.map((it, idx) => {
        const shots =
          idx === 0
            ? []
            : idx === 1
              ? [s.media.iter2Shot, s.media.iter2bShot]
              : [];
        const leadShot = idx === 1 ? shots[0] : null;
        const restShots = idx === 1 ? shots.slice(1) : shots;
        const mid =
          "afterFirstShot" in it && it.afterFirstShot
            ? it.afterFirstShot
            : null;
        return (
          <div key={it.title} className="border-t border-line-dark">
            {leadShot ? (
              <CaseShot
                src={leadShot}
                alt={copy.iterAltPattern
                  .replace("{title}", it.title)
                  .replace("{subtitle}", it.subtitle)}
                mode="bleed"
                cursor="scroll"
              />
            ) : null}
            {mid ? (
              <div className="px-4 py-12 md:px-8 lg:px-10">
                <p className="max-w-3xl font-sans text-base leading-relaxed text-ink/75">
                  {mid.lead}
                </p>
                <div className="mt-4 max-w-3xl">
                  <BulletList items={mid.bullets} />
                </div>
              </div>
            ) : null}
            {restShots.map((src) => (
              <CaseShot
                key={src}
                src={src}
                alt={copy.iterAltPattern
                  .replace("{title}", it.title)
                  .replace("{subtitle}", it.subtitle)}
                mode="bleed"
                cursor="scroll"
              />
            ))}
            <div className="px-4 py-12 md:px-8 lg:px-10">
              <p className="text-[0.65rem] font-bold tracking-[0.16em] uppercase text-accent">
                {it.title}
              </p>
              <h3 className="mt-2 font-display text-[clamp(1.4rem,3vw,2.2rem)] font-extrabold uppercase tracking-tight">
                {it.subtitle}
              </h3>
              <div className="mt-4 max-w-3xl space-y-3 font-sans text-base leading-relaxed text-ink/75">
                <p className="font-semibold text-ink/90">{it.goalLead}</p>
                <p>{it.goal}</p>
                {"goalExtra" in it && it.goalExtra ? <p>{it.goalExtra}</p> : null}
              </div>
              <IterColumns columns={it.columns} />
            </div>
            {idx === 1 ? (
              <>
                <CaseShot
                  src={s.media.iter3Shot}
                  alt={copy.alts.iter3}
                  mode="bleed"
                  cursor="scroll"
                  surface="paper"
                />
                <CaseShot
                  src={s.media.finaleShot}
                  alt={copy.alts.finale}
                  mode="bleed"
                  cursor="scroll"
                  surface="paper"
                />
              </>
            ) : null}
          </div>
        );
      })}

      {/* Результаты */}
      <section className="px-4 py-20 md:px-8 md:py-28 lg:px-10">
        <SectionTitle
          eyebrow={copy.sections.results.eyebrow}
          title={copy.sections.results.title}
          accent={copy.sections.results.accent}
        />
        <p className="mt-6 max-w-3xl font-sans text-base leading-relaxed text-ink/75">
          {s.resultsLead}
        </p>
        <ResultsCards items={s.results} />
      </section>

      </HrAccessGate>

      <footer className="case-force-ink border-t border-line">
        <div className="px-4 pt-24 pb-14 md:px-8 md:pt-28 md:pb-16 lg:px-10">
          <div className="flex flex-col items-center text-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.media.fav}
              alt=""
              className="h-14 w-14 md:h-16 md:w-16"
            />
            <p className="mt-8 text-[0.65rem] font-bold tracking-[0.18em] uppercase text-snow/45 md:mt-10">
              {s.client} · {s.period}
            </p>
            <p className="mt-6 max-w-3xl font-display text-[clamp(1.6rem,4vw,3rem)] font-extrabold uppercase leading-[1.1] tracking-tight text-snow md:mt-8">
              {u.ctaQuestions}{" "}
              <span className="accent">{u.ctaQuestionsAccent}</span>
            </p>
            <p className="mt-4 max-w-md font-sans text-base leading-relaxed text-snow/55 md:mt-5">
              {u.ctaBody}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-5 md:mt-12 md:gap-6">
              <a
                href={site.telegram}
                target="_blank"
                rel="noreferrer"
                className="btn-cta inline-flex"
              >
                {u.write}
              </a>
              <Link
                href="/#cases"
                className="inline-flex items-center px-5 py-3 text-[0.7rem] font-bold tracking-[0.16em] uppercase text-snow/70 transition-colors hover:text-accent"
              >
                {u.allCases}
              </Link>
            </div>
          </div>

          <nav
            aria-label={u.neighborCases}
            className="mt-20 grid gap-4 border-t border-line pt-12 md:mt-24 md:grid-cols-2 md:pt-14"
          >
            <Link
              href={`/cases/${prev.slug}`}
              className="group border border-line p-5 transition-colors hover:border-accent"
            >
              <p className="text-[0.62rem] tracking-[0.16em] uppercase text-snow/40">
                {u.prevCase}
              </p>
              <p className="mt-1 font-display text-xl font-extrabold uppercase text-snow transition-colors group-hover:text-accent">
                {prev.title}
              </p>
            </Link>
            <Link
              href={`/cases/${next.slug}`}
              className="group border border-line p-5 transition-colors hover:border-accent md:text-right"
            >
              <p className="text-[0.62rem] tracking-[0.16em] uppercase text-snow/40">
                {u.nextCase}
              </p>
              <p className="mt-1 font-display text-xl font-extrabold uppercase text-snow transition-colors group-hover:text-accent">
                {next.title}
              </p>
            </Link>
          </nav>

          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-10 text-[0.62rem] font-semibold tracking-[0.14em] uppercase text-snow/35 sm:flex-row">
            <Link href="/" className="transition-colors hover:text-snow">
              {u.home}
            </Link>
            <p>{copy.footerBrand}</p>
            <Link href="/#contact" className="transition-colors hover:text-snow">
              {u.contactLabel}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

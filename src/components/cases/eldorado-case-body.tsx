"use client";

import Image from "next/image";
import Link from "next/link";
import { CaseShot } from "@/components/cases/case-shot";
import { CaseTickRuler } from "@/components/cases/case-tick-ruler";
import { useLocale } from "@/components/locale-provider";
import { eldoradoBodyCopy } from "@/content/cases/case-body-copy";
import { eldoradoStory } from "@/content/cases/eldorado-story";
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

function FindingsList({
  items,
  className = "mt-8 space-y-0",
}: {
  items: readonly string[];
  className?: string;
}) {
  return (
    <ol className={className}>
      {items.map((item, i) => (
        <li
          key={item}
          className="flex gap-4 border-b border-line-dark py-5 first:border-t"
        >
          <span
            className="mt-0.5 shrink-0 font-display text-[0.75rem] font-extrabold tabular-nums text-accent"
            aria-hidden
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="font-sans text-base leading-relaxed text-ink/80">
            {item}
          </span>
        </li>
      ))}
    </ol>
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

function BulletList({
  items,
  tone = "ink",
}: {
  items: readonly string[];
  tone?: "ink" | "snow";
}) {
  const text = tone === "ink" ? "text-ink/75" : "text-snow/70";
  const mark = tone === "ink" ? "text-ink/70" : "text-snow/55";
  return (
    <ul className={`space-y-0 font-sans text-base leading-relaxed ${text}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-2">
          <span className={`shrink-0 font-semibold ${mark}`} aria-hidden>
            •
          </span>
          <span>{item}</span>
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
    bullets?: readonly string[];
    paragraphs?: readonly string[];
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
          {col.paragraphs ? (
            <div className="mt-4 space-y-3 font-sans text-base leading-relaxed text-ink/75">
              {col.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}

export function EldoradoCaseBody({ prev, next }: Props) {
  const { locale } = useLocale();
  const s = t(locale, eldoradoStory);
  const copy = t(locale, eldoradoBodyCopy);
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
          <div className="mt-8 flex flex-wrap items-center gap-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.media.logo}
              alt="Eldorado"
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
            <div className="mt-5">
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
            <p className="mt-5 font-sans text-base leading-relaxed text-ink/75">
              {s.platformNote}
            </p>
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
        <p className="mt-8 max-w-3xl font-sans text-base leading-relaxed text-ink/75">
          {s.solutionLead}
        </p>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="font-display text-xl font-extrabold uppercase tracking-tight">
              {u.hypotheses}
            </h3>
            <ol className="mt-5 space-y-4 font-sans text-base leading-relaxed text-ink/75">
              {s.hypotheses.map((h, i) => (
                <li key={h} className="flex items-start gap-3">
                  <span className="font-display text-sm font-extrabold text-accent leading-relaxed">
                    {i + 1}.
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="font-display text-xl font-extrabold uppercase tracking-tight">
              {u.successMetrics}
            </h3>
            <ol className="mt-5 space-y-3 font-sans text-base leading-relaxed text-ink/75">
              {s.successMetrics.map((m, i) => (
                <li key={m} className="flex items-start gap-3">
                  <span className="font-display text-sm font-extrabold text-accent leading-relaxed">
                    {i + 1}.
                  </span>
                  <span>{m}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 03 · Исследования */}
      <section className="border-t border-line-dark px-4 py-20 md:px-8 md:py-24 lg:px-10">
        <SectionTitle
          eyebrow={copy.sections.research.eyebrow}
          title={copy.sections.research.title}
          accent={copy.sections.research.accent}
        />
        <div className="mt-8 max-w-3xl space-y-4 font-sans text-base leading-relaxed text-ink/75">
          <p>{s.research.lead}</p>
          <p>{s.research.auditIntro}</p>
          <BulletList items={s.research.audit} />
        </div>
      </section>

      <section className="px-4 py-16 md:px-8 lg:px-10">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="max-w-3xl space-y-4 font-sans text-base leading-relaxed text-ink/75 lg:col-span-6">
            <p>{s.research.interviews}</p>
            <p>{s.research.insightsIntro}</p>
            <BulletList items={s.research.insights} />
          </div>
          <figure className="overflow-hidden bg-paper lg:col-span-6">
            <Image
              src={s.media.researchAudit}
              alt={copy.alts.researchAudit}
              width={1200}
              height={1600}
              className="h-auto w-full"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </figure>
        </div>
      </section>

      {/* 04 · Итерации intro */}
      <section className="border-t border-line-dark px-4 py-16 md:px-8 lg:px-10">
        <SectionTitle
          eyebrow={copy.sections.iterations.eyebrow}
          title={copy.sections.iterations.title}
          accent={copy.sections.iterations.accent}
        />
        <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-ink/75">
          {s.iterationsIntro}
        </p>
      </section>

      <CaseShot
        src={s.media.researchWide}
        alt={copy.alts.researchWide}
        mode="bleed"
        cursor="scroll"
      />

      {/* Итерация 1 */}
      <div className="border-t border-line-dark">
        <div className="px-4 py-12 md:px-8 lg:px-10">
          <p className="text-[0.65rem] font-bold tracking-[0.16em] uppercase text-accent">
            {s.iterations[0]!.title}
          </p>
          <h3 className="mt-2 font-display text-[clamp(1.4rem,3vw,2.2rem)] font-extrabold uppercase tracking-tight">
            {s.iterations[0]!.subtitle}
          </h3>
          <div className="mt-4 max-w-3xl space-y-3 font-sans text-base leading-relaxed text-ink/75">
            <p className="font-semibold text-ink/90">{s.iterations[0]!.goalLead}</p>
            <p>{s.iterations[0]!.goal}</p>
            <p>{s.iterations[0]!.goalExtra}</p>
          </div>
          <IterColumns columns={s.iterations[0]!.columns} />
        </div>

        <div className="bg-ink py-12 md:py-16">
          <CaseShot
            src={s.media.brandMock}
            alt={copy.alts.brandMock}
            mode="bleed"
            cursor="scroll"
          />
          <CaseShot
            src={s.media.iter1Devices}
            alt={copy.alts.iter1Devices}
            mode="inset"
            cursor="magnify"
          />
        </div>
      </div>

      {/* 05 · Юзабилити */}
      <section className="border-t border-line-dark px-4 py-20 md:px-8 md:py-24 lg:px-10">
        <SectionTitle
          eyebrow={copy.sections.usability.eyebrow}
          title={copy.sections.usability.title}
          accent={copy.sections.usability.accent}
        />
        <div className="mt-8 max-w-3xl space-y-4 font-sans text-base leading-relaxed text-ink/75">
          <p>{s.usability.lead}</p>
          <p>{s.usability.stagesIntro}</p>
          <BulletList items={s.usability.stages} />
        </div>
      </section>

      <CaseShot
        src={s.media.usabilityPhone}
        alt={copy.alts.usabilityPhone}
        mode="bleed"
        cursor="scroll"
      />

      {/* Выводы */}
      <section className="px-4 py-20 md:px-8 md:py-24 lg:px-10">
        <h3 className="font-display text-[clamp(1.25rem,2.5vw,1.75rem)] font-extrabold uppercase leading-[1.05] tracking-tight text-accent">
          {s.conclusions.title}
        </h3>
        <p className="mt-4 max-w-3xl font-sans text-base leading-relaxed text-ink/75">
          {s.conclusions.lead}
        </p>
        <div className="mt-8 grid items-start gap-10 min-[1201px]:grid-cols-12">
          <div className="min-[1201px]:col-span-6">
            <FindingsList items={s.conclusions.items} className="space-y-0" />
          </div>
          <figure className="overflow-hidden bg-paper min-[1201px]:col-span-6">
            <Image
              src={s.media.afterUsability}
              alt={copy.alts.afterUsability}
              width={1920}
              height={1200}
              className="h-auto w-full"
              sizes="(min-width: 1201px) 50vw, 100vw"
            />
          </figure>
        </div>
      </section>

      <CaseShot
        src={s.media.conclusions}
        alt={copy.alts.conclusions}
        mode="bleed"
        cursor="scroll"
      />

      {/* Итерация 2 */}
      <div className="border-t border-line-dark">
        <div className="px-4 py-12 md:px-8 lg:px-10">
          <p className="text-[0.65rem] font-bold tracking-[0.16em] uppercase text-accent">
            {s.iterations[1]!.title}
          </p>
          <h3 className="mt-2 font-display text-[clamp(1.4rem,3vw,2.2rem)] font-extrabold uppercase tracking-tight">
            {s.iterations[1]!.subtitle}
          </h3>
          <div className="mt-4 max-w-3xl space-y-3 font-sans text-base leading-relaxed text-ink/75">
            <p className="font-semibold text-ink/90">{s.iterations[1]!.goalLead}</p>
            <p>{s.iterations[1]!.goal}</p>
          </div>
          <IterColumns columns={s.iterations[1]!.columns} />
        </div>
        <CaseShot
          src={s.media.iter2}
          alt={copy.alts.iter2}
          mode="bleed"
          cursor="scroll"
        />
      </div>

      {/* Итерация 3 */}
      <div className="border-t border-line-dark">
        <div className="px-4 py-12 md:px-8 lg:px-10">
          <p className="text-[0.65rem] font-bold tracking-[0.16em] uppercase text-accent">
            {s.iterations[2]!.title}
          </p>
          <h3 className="mt-2 font-display text-[clamp(1.4rem,3vw,2.2rem)] font-extrabold uppercase tracking-tight">
            {s.iterations[2]!.subtitle}
          </h3>
          <div className="mt-4 max-w-3xl space-y-3 font-sans text-base leading-relaxed text-ink/75">
            <p className="font-semibold text-ink/90">{s.iterations[2]!.goalLead}</p>
            <p>{s.iterations[2]!.goal}</p>
          </div>
          <IterColumns columns={s.iterations[2]!.columns} />
        </div>
        <CaseShot
          src={s.media.iter3}
          alt={copy.alts.iter3}
          mode="bleed"
          cursor="scroll"
        />
      </div>

      {/* Screen flow */}
      <section className="border-t border-line-dark px-4 py-16 md:px-8 lg:px-10">
        <h3 className="font-display text-[clamp(1.4rem,3vw,2.2rem)] font-extrabold uppercase tracking-tight">
          {s.screenflow.title}
        </h3>
        <p className="mt-4 max-w-2xl font-sans text-base leading-relaxed text-ink/75">
          {s.screenflow.lead}
        </p>
      </section>

      <CaseShot
        src={s.media.delivery}
        alt={copy.alts.delivery}
        mode="bleed"
        cursor="magnify"
      />

      {/* 06 · Launch */}
      <section className="border-t border-line-dark px-4 py-20 md:px-8 md:py-24 lg:px-10">
        <SectionTitle
          eyebrow={copy.sections.launch.eyebrow}
          title={copy.sections.launch.title}
          accent={copy.sections.launch.accent}
        />
        <div className="mt-8 max-w-3xl space-y-4 font-sans text-base leading-relaxed text-ink/75">
          <p>{s.launch.lead}</p>
          <p>{s.launch.duringIntro}</p>
          <BulletList items={s.launch.during} />
        </div>
      </section>

      <CaseShot
        src={s.media.screenflow}
        alt={copy.alts.screenflow}
        mode="bleed"
        cursor="scroll"
      />

      {/* Results */}
      <section className="px-4 py-20 md:px-8 md:py-28 lg:px-10">
        <SectionTitle
          eyebrow={copy.sections.results.eyebrow}
          title={copy.sections.results.title}
          accent={copy.sections.results.accent}
        />
        <ResultsCards items={s.results} />
      </section>

      <CaseShot
        src={s.media.finale}
        alt={copy.alts.finale}
        mode="bleed"
        cursor="scroll"
      />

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

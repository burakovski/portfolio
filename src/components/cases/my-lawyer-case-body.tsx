"use client";

import Link from "next/link";
import { CaseShot } from "@/components/cases/case-shot";
import { CaseTickRuler } from "@/components/cases/case-tick-ruler";
import { useLocale } from "@/components/locale-provider";
import { myLawyerBodyCopy } from "@/content/cases/case-body-copy";
import { myLawyerStory } from "@/content/cases/my-lawyer-story";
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

function DecisionCard({
  title,
  sections,
  overlap = false,
}: {
  title: string;
  sections: readonly {
    label: string;
    paragraphs: readonly string[];
    bullets?: readonly string[];
    afterBullets?: readonly string[];
  }[];
  overlap?: boolean;
}) {
  return (
    <article
      className={
        overlap
          ? "relative z-10 flex h-full flex-col justify-center px-4 py-12 md:px-8 lg:px-10"
          : "case-force-ink flex h-full flex-col justify-center px-4 py-12 md:px-8 lg:px-10"
      }
    >
      {overlap ? (
        <div
          aria-hidden
          className="case-overlap-shade pointer-events-none absolute inset-y-0 -right-[20%] left-0"
        />
      ) : null}
      <h4 className="relative font-display text-[clamp(1.4rem,3vw,2.2rem)] font-extrabold uppercase tracking-tight">
        {title}
      </h4>
      <div className="relative mt-5 space-y-6 font-sans text-base leading-relaxed">
        {sections.map((block) => (
          <div key={block.label}>
            <p className="font-semibold tracking-[0.04em] text-snow">
              {block.label}
            </p>
            <div className="mt-2 space-y-3 text-snow/70">
              {block.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {block.bullets?.length ? (
                <ul className="space-y-0">
                  {block.bullets.map((b) => (
                    <li key={b}>· {b}</li>
                  ))}
                </ul>
              ) : null}
              {"afterBullets" in block && block.afterBullets?.length
                ? block.afterBullets.map((p) => <p key={p}>{p}</p>)
                : null}
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}

function FindingsList({ items }: { items: readonly string[] }) {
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

/** Кейс «Мой юрист» — раскладка в духе Ontico. */
export function MyLawyerCaseBody({ prev, next }: Props) {
  const { locale } = useLocale();
  const s = t(locale, myLawyerStory);
  const copy = t(locale, myLawyerBodyCopy);
  const u = ui[locale];
  const [d0, d1, d2, d3, d4, d5] = s.decisions;

  return (
    <div className="bg-paper text-ink">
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
              alt={copy.alts.logo}
              className="h-10 w-auto md:h-12"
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
                {s.platform}
              </dd>
            </div>
          </dl>
        </div>

        <div className="mt-10 max-w-3xl space-y-5 font-sans text-base leading-relaxed text-ink/75">
          <p>{s.overview.lead}</p>
          <div>
            <p>{s.overview.taskIntro}</p>
            <ul className="mt-3 space-y-0">
              {s.overview.taskItems.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="shrink-0 font-semibold text-ink/70" aria-hidden>
                    •
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <p>{s.overview.closing}</p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {s.productLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex transition-opacity hover:opacity-80"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={link.badge}
                  alt={link.label}
                  className="h-10 w-auto"
                />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <h3 className="font-display text-xl font-extrabold uppercase tracking-tight">
              {u.problem}
            </h3>
            <ul className="mt-5 space-y-0 font-sans text-base leading-relaxed text-ink/75">
              {s.problem.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="shrink-0 font-semibold text-ink/70" aria-hidden>
                    •
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <h3 className="font-display text-xl font-extrabold uppercase tracking-tight">
              {u.task}
            </h3>
            <p className="mt-5 font-sans text-base leading-relaxed text-ink/75">
              {s.taskLead}
            </p>
            <ul className="mt-3 space-y-0 font-sans text-base leading-relaxed text-ink/75">
              {s.task.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="shrink-0 font-semibold text-ink/70" aria-hidden>
                    •
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-4">
            <h3 className="font-display text-xl font-extrabold uppercase tracking-tight">
              {u.constraints}
            </h3>
            <ul className="mt-5 space-y-0 font-sans text-base leading-relaxed text-ink/75">
              {s.limits.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="shrink-0 font-semibold text-ink/70" aria-hidden>
                    •
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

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
        <section className="px-4 py-20 md:px-8 md:py-24 lg:px-10">
        <SectionTitle
          eyebrow={copy.sections.context.eyebrow}
          title={s.context.title}
          accent={s.context.accent}
        />
        <div className="mt-8 max-w-3xl space-y-5 font-sans text-base leading-relaxed text-ink/75">
          {s.context.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="border-l-4 border-accent bg-paper-deep/40 px-5 py-4 font-medium text-ink/85">
            {s.context.highlight}
          </p>
          <p>
            <span className="font-semibold text-ink/90">{copy.contextGoalPrefix}</span>
            {s.context.goal}
          </p>
        </div>
        </section>

      <CaseShot
        src={s.media.context}
        alt={copy.alts.context}
        mode="bleed"
        cursor="scroll"
        surface="paper"
      />

      <section className="px-4 py-20 md:px-8 md:py-24 lg:px-10">
        <SectionTitle
          eyebrow={copy.sections.fork.eyebrow}
          title={s.fork.title}
          accent={s.fork.accent}
        />
        <div className="mt-8 max-w-3xl space-y-5 font-sans text-base leading-relaxed text-ink/75">
          <p>{s.fork.lead}</p>
          <p>{s.fork.closing}</p>
        </div>

        <h3 className="mt-16 font-display text-xl font-extrabold uppercase tracking-tight">
          {copy.headings.constraintsArchitecture}
        </h3>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {s.constraints.map((c) => (
            <article
              key={c.title}
              className="border border-line-dark bg-paper p-5"
            >
              <h4 className="font-display text-sm font-extrabold tracking-[0.12em] uppercase text-accent">
                {c.title}
              </h4>
              <p className="mt-3 font-sans text-base leading-relaxed text-ink/75">
                {c.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-4 py-16 md:px-8 md:py-20 lg:px-10">
        <SectionTitle
          eyebrow={copy.sections.decisions.eyebrow}
          title={copy.sections.decisions.title}
          accent={copy.sections.decisions.accent}
        />
        <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-ink/75">
          {copy.decisionsLead}
        </p>
      </section>

      <div className="case-force-ink">
        <DecisionCard {...d0!} />
      </div>

      <div className="case-force-ink">
        <DecisionCard {...d1!} />
      </div>

      <CaseShot
        src={s.media.decisionB}
        alt={copy.alts.decisionB}
        mode="bleed"
        cursor="scroll"
        surface="ink"
      />

      <div className="case-force-ink">
        <DecisionCard {...d2!} />
      </div>

      <CaseShot
        src={s.media.decisionA}
        alt={copy.alts.decisionA}
        mode="bleed"
        cursor="scroll"
        surface="ink"
      />

      <div className="case-force-ink">
        <DecisionCard {...d3!} />
      </div>

      <CaseShot
        src={s.media.fork}
        poster="/cases/my-lawyer/03-my-lawyer.webp"
        alt={copy.alts.fork}
        mode="bleed"
        cursor="scroll"
        surface="ink"
      />

      <div className="case-force-ink">
        <DecisionCard {...d4!} />
      </div>

      <CaseShot
        src={s.media.finale}
        alt={copy.alts.finale}
        mode="bleed"
        cursor="scroll"
        surface="ink"
      />

      <div className="case-force-ink">
        <DecisionCard {...d5!} />
      </div>

      <section className="px-4 py-20 md:px-8 md:py-28 lg:px-10">
        <SectionTitle
          eyebrow={copy.sections.results.eyebrow}
          title={copy.sections.results.title}
          accent={copy.sections.results.accent}
        />
        <p className="mt-6 max-w-3xl font-sans text-base leading-relaxed text-ink/75">
          {s.resultsLead}
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {s.resultMetrics.map((m) => (
            <div
              key={m.label}
              className="border border-line-dark bg-paper px-5 py-6 md:px-6"
            >
              <p className="font-display text-4xl font-extrabold text-accent md:text-5xl">
                {m.value}
              </p>
              <p className="mt-2 text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-ink/40">
                {m.label}
              </p>
              <p className="mt-3 font-sans text-base leading-relaxed text-ink/75">
                {m.note}
              </p>
            </div>
          ))}
        </div>
        <FindingsList items={s.results} />

        <h3 className="mt-16 font-display text-xl font-extrabold uppercase tracking-tight">
          {u.learned}
        </h3>
        <ul className="mt-6 space-y-0">
          {s.learnings.map((l) => (
            <li
              key={l}
              className="border-l-2 border-accent pl-4 font-sans text-base leading-relaxed text-ink/75"
            >
              {l}
            </li>
          ))}
        </ul>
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
        </div>
      </footer>
    </div>
  );
}

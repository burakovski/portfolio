"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { CaseShot } from "@/components/cases/case-shot";
import { CaseTickRuler } from "@/components/cases/case-tick-ruler";
import { useLocale } from "@/components/locale-provider";
import { onticoBodyCopy } from "@/content/cases/case-body-copy";
import { onticoStory } from "@/content/cases/onticogpt-story";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";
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
  problem,
  solution,
  result,
  sections,
  overlap = false,
  labels,
}: {
  title: string;
  problem?: string;
  solution?: string;
  result?: string;
  sections?: readonly {
    label: string;
    paragraphs: readonly string[];
    bullets?: readonly string[];
    afterBullets?: readonly string[];
  }[];
  /** Текст наезжает на медиа: градиент под контентом */
  overlap?: boolean;
  labels: { problem: string; solution: string; result: string };
}) {
  const blocks =
    sections ??
    ([
      { label: labels.problem, paragraphs: [problem!] },
      { label: labels.solution, paragraphs: [solution!] },
      { label: labels.result, paragraphs: [result!] },
    ] as const);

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
        {blocks.map((block) => (
          <div key={block.label}>
            <p className="font-semibold tracking-[0.04em] text-snow">
              {block.label}
            </p>
            <div className="mt-2 space-y-3 text-snow/70">
              {block.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {"bullets" in block && block.bullets?.length ? (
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

function CaseVideo({
  src,
  caption,
  videoRef,
  stacked,
}: {
  src: string;
  caption?: string;
  videoRef?: RefObject<HTMLVideoElement | null>;
  /** Full-width above card — keep frame, no side crop from tall cells */
  stacked?: boolean;
}) {
  return (
    <figure
      className={
        stacked ? "w-full bg-ink" : "flex h-full w-full flex-col bg-ink"
      }
    >
      <video
        ref={videoRef}
        src={src}
        className={
          stacked
            ? "aspect-video h-auto w-full object-cover"
            : "h-full w-full object-cover"
        }
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
      {caption ? (
        <figcaption className="px-4 py-3 text-center text-[0.65rem] font-semibold tracking-[0.16em] uppercase">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

/**
 * 2-col + object-cover crops landscape video on the sides when the cell is tall.
 * If that would happen — stack video above the decision card.
 */
function VideoDecisionSplit({
  src,
  "aria-label": ariaLabel,
  children,
}: {
  src: string;
  "aria-label"?: string;
  children: ReactNode;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stack, setStack] = useState(true);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const MIN_H = 36 * 16; // md:min-h-[36rem]

    const update = () => {
      const vw = video.videoWidth;
      const vh = video.videoHeight;
      if (!vw || !vh) {
        setStack(true);
        return;
      }
      const videoAr = vw / vh;
      const twoCol = window.matchMedia("(min-width: 768px)").matches;
      if (!twoCol) {
        setStack(true);
        return;
      }
      const colW = section.clientWidth / 2;
      // Cover crops left/right when cell aspect < video aspect
      const cellAr = colW / MIN_H;
      setStack(cellAr < videoAr);
    };

    update();
    video.addEventListener("loadedmetadata", update);
    const ro = new ResizeObserver(update);
    ro.observe(section);
    window.addEventListener("resize", update);
    return () => {
      video.removeEventListener("loadedmetadata", update);
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel}
      className={cn(
        "case-force-ink grid",
        stack
          ? "grid-cols-1"
          : "md:min-h-[36rem] md:grid-cols-2 md:items-stretch",
      )}
    >
      <div className={stack ? "w-full" : "min-h-[16rem] md:min-h-0"}>
        <CaseVideo src={src} videoRef={videoRef} stacked={stack} />
      </div>
      {children}
    </section>
  );
}

/** Паддинг + опциональный fade краёв в чёрный. */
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

/** Паддинг + опциональный fade краёв в чёрный. */
function MediaPad({
  children,
  fade = false,
  pad = true,
  stretch = false,
}: {
  children: ReactNode;
  fade?: boolean;
  pad?: boolean;
  stretch?: boolean;
}) {
  return (
    <div
      className={[
        "flex min-h-[16rem] md:min-h-0",
        stretch ? "h-full items-stretch" : "items-center",
        pad ? "p-10" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div
        className={[
          "w-full",
          stretch ? "h-full" : "",
          fade ? "case-media-fade" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {children}
      </div>
    </div>
  );
}

/** Кейс Ontico — порядок и раскладка кадров как в old-portfolio PDF. */
export function OnticoCaseBody({ prev, next }: Props) {
  const { locale } = useLocale();
  const s = t(locale, onticoStory);
  const copy = t(locale, onticoBodyCopy);
  const u = ui[locale];

  return (
    <div className="bg-paper text-ink">
      {/* 01 · Текст до первой картинки (после hero) */}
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
              src={s.media.logoMark}
              alt="Ontico"
              className="h-8 w-auto"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={s.media.logo}
              alt="OnticoGPT"
              className="h-12 w-auto"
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

      {/* 02 · Решение + мем справа */}
      <HrAccessGate>
        {/* 02 · Решение + мем справа */}
        <section className="px-4 py-20 md:px-8 md:py-24 lg:px-10">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <SectionTitle
                eyebrow={copy.sections.solution.eyebrow}
                title={copy.sections.solution.title}
                accent={copy.sections.solution.accent}
              />
              <p className="mt-8 max-w-3xl font-sans text-base leading-relaxed text-ink/75">
                {copy.solutionLead}
              </p>

              <h3 className="mt-10 font-display text-xl font-extrabold uppercase tracking-tight">
                {u.hypotheses}
              </h3>
              <div className="mt-5 space-y-4">
                {s.hypotheses.map((h, i) => (
                  <article
                    key={h.believe}
                    className="border border-line-dark bg-paper p-5"
                  >
                    <p className="font-display text-sm font-extrabold text-accent">
                      H{i + 1}
                    </p>
                    <div className="mt-3 space-y-2 font-sans text-base leading-relaxed text-ink/75">
                      <p>{h.believe}</p>
                      <p>{h.effect}</p>
                      <p>{h.outcome}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <figure className="lg:col-span-6 lg:sticky lg:top-28">
              <div className="overflow-hidden bg-ink shadow-[0_20px_60px_rgba(5,5,5,0.25)]">
                <Image
                  src={s.media.meme}
                  alt={copy.alts.meme}
                  width={1920}
                  height={1200}
                  className="h-auto w-full"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
            </figure>
          </div>

          <h3 className="mt-16 font-display text-xl font-extrabold uppercase tracking-tight">
            {u.successMetrics}
          </h3>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.successMetrics.map((m) => (
              <div
                key={m.label}
                className="border border-line-dark bg-paper px-5 py-6"
              >
                <p className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-ink/40">
                  {m.label}
                </p>
                <p className="mt-2 font-display text-2xl font-extrabold text-accent">
                  {m.value}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-6 font-sans text-base leading-relaxed text-ink/75">
            {copy.audiencePrefix}{s.audience}
          </p>
        </section>

      <CaseShot
        src={s.media.brand}
        alt={copy.alts.brand}
        mode="bleed"
        cursor="scroll"
      />

      {/* 03 · Research → flow inset */}
      <section className="px-4 py-20 md:px-8 lg:px-10">
        <SectionTitle
          eyebrow={copy.sections.research.eyebrow}
          title={copy.sections.research.title}
          accent={copy.sections.research.accent}
        />
        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <div className="space-y-8 md:col-span-5">
            <div>
              <h3 className="font-display text-sm font-extrabold tracking-[0.12em] uppercase text-accent">
                {copy.constraints.product}
              </h3>
              <ul className="mt-3 space-y-0 font-sans text-base leading-relaxed text-ink/75">
                {s.constraints.product.map((x) => (
                  <li key={x}>· {x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-sm font-extrabold tracking-[0.12em] uppercase text-accent">
                {copy.constraints.launch}
              </h3>
              <ul className="mt-3 space-y-0 font-sans text-base leading-relaxed text-ink/75">
                {s.constraints.launch.map((x) => (
                  <li key={x}>· {x}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display text-sm font-extrabold tracking-[0.12em] uppercase text-accent">
                {copy.constraints.start}
              </h3>
              <p className="mt-3 font-sans text-base leading-relaxed text-ink/75">
                {s.constraints.start}
              </p>
            </div>
            <div>
              <h3 className="font-display text-sm font-extrabold tracking-[0.12em] uppercase text-accent">
                {copy.constraints.volume}
              </h3>
              <ul className="mt-3 space-y-0 font-sans text-base leading-relaxed text-ink/75">
                {s.constraints.volume.map((x) => (
                  <li key={x}>· {x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-ink py-12 md:py-16">
        <CaseShot
          src={s.media.flow}
          alt={copy.alts.flow}
          mode="inset"
          caption={copy.flowCaption}
          cursor="magnify"
        />
      </div>

      {/* 04 · Pre-UI → legacy UI */}
      <section className="border-y border-line-dark bg-paper-deep/40 px-4 py-20 md:px-8 lg:px-10">
        <SectionTitle
          eyebrow={copy.sections.preUi.eyebrow}
          title={copy.sections.preUi.title}
          accent={copy.sections.preUi.accent}
        />
        <p className="mt-6 max-w-3xl text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-ink/40">
          {copy.preUi.contextLabel}
        </p>
        <p className="mt-3 max-w-3xl font-sans text-base leading-relaxed text-ink/75">
          {copy.preUi.intro}
        </p>

        <div className="mt-12 space-y-4">
          {s.preUiTests.map((row) => (
            <article
              key={row.hypothesis}
              className="grid gap-4 border border-line-dark bg-paper p-5 md:grid-cols-12 md:gap-6"
            >
              <div className="md:col-span-4">
                <p className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-ink/40">
                  {copy.preUi.hypothesisLabel}
                </p>
                <p className="mt-2 font-sans text-base leading-relaxed text-ink/75">
                  {row.hypothesis}
                </p>
              </div>
              <div className="md:col-span-2">
                <p className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-ink/40">
                  {copy.preUi.resultLabel}
                </p>
                <p className="mt-2 font-sans text-base font-extrabold leading-relaxed text-accent">
                  {row.result}
                </p>
              </div>
              <div className="md:col-span-6">
                <p className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-ink/40">
                  {copy.preUi.insightLabel}
                </p>
                <p className="mt-2 font-sans text-base leading-relaxed text-ink/75">
                  {row.insight}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 max-w-3xl">
          <h3 className="font-display text-[clamp(1.25rem,2.5vw,1.75rem)] font-extrabold uppercase leading-[1.05] tracking-tight text-ink">
            {copy.moscow.title}
          </h3>
          <p className="mt-4 font-sans text-base leading-relaxed text-ink/75">
            {copy.moscow.intro}
          </p>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {(
            [
              ["Must have", s.moscow.must],
              ["Should have", s.moscow.should],
              ["Could have", s.moscow.could],
            ] as const
          ).map(([label, items]) => (
            <div key={label} className="border border-line-dark bg-paper p-5">
              <h3 className="font-display text-sm font-extrabold tracking-[0.12em] uppercase text-accent">
                {label}
              </h3>
              <ul className="mt-4 space-y-0 font-sans text-base leading-relaxed text-ink/75">
                {items.map((item) => (
                  <li key={item}>· {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="mt-10 max-w-3xl border-l-4 border-accent bg-paper px-5 py-4 font-sans text-base leading-relaxed text-ink/75">
          {s.legacyInsight}
        </p>
      </section>

      {/* 05 · Итерации */}
      <section className="px-4 py-20 md:px-8 md:py-24 lg:px-10">
        <SectionTitle
          eyebrow={copy.sections.iterations.eyebrow}
          title={copy.sections.iterations.title}
          accent={copy.sections.iterations.accent}
        />
        <p className="mt-6 max-w-2xl font-sans text-base leading-relaxed text-ink/75">
          {copy.iterationsLead}
        </p>
      </section>

      {/* Итерация 1: phone → split → metrics */}
      <div className="border-t border-line-dark">
        <div className="px-4 py-12 md:px-8 lg:px-10">
          <p className="text-[0.65rem] font-bold tracking-[0.16em] uppercase text-accent">
            {copy.iteration1.label}
          </p>
          <h3 className="mt-2 font-display text-[clamp(1.4rem,3vw,2.2rem)] font-extrabold uppercase tracking-tight">
            {copy.iteration1.title}
          </h3>
          <p className="mt-3 max-w-2xl font-sans text-base leading-relaxed text-ink/75">
            {s.iterations[0]!.goal}
          </p>
        </div>

        <CaseShot
          src={s.media.phoneWelcome}
          alt={copy.alts.phoneWelcome}
          mode="bleed"
          cursor="scroll"
        />

        <section
          aria-label={copy.aria.navigation}
          className="case-force-ink grid overflow-hidden md:min-h-[40rem] md:grid-cols-[2fr_3fr] md:items-stretch"
        >
          <div className="relative z-10 md:w-[120%]">
            <DecisionCard {...s.iterations[0]!.decisions[0]!} overlap labels={copy.decisionLabels} />
          </div>
          <MediaPad>
            <CaseShot
              src={s.media.navSystem}
              alt={copy.alts.navSystem}
              mode="bleed"
            />
          </MediaPad>
        </section>

        <VideoDecisionSplit
          aria-label={copy.aria.chatDesign}
          src={s.media.chatStates}
        >
          <DecisionCard
            {...s.iterations[0]!.decisions[1]!}
            labels={copy.decisionLabels}
          />
        </VideoDecisionSplit>

        <section
          aria-label={copy.aria.feedback}
          className="case-force-ink grid md:min-h-[36rem] md:grid-cols-2 md:items-stretch"
        >
          <DecisionCard {...s.iterations[0]!.decisions[2]!} labels={copy.decisionLabels} />
          <MediaPad pad={false} fade>
            <CaseShot
              src={s.media.feedbackUi}
              alt={copy.alts.feedbackUi}
              mode="bleed"
            />
          </MediaPad>
        </section>

        <div className="px-4 py-12 md:px-8 lg:px-10">
          <h3 className="font-display text-[clamp(1.25rem,2.5vw,1.75rem)] font-extrabold uppercase leading-[1.05] tracking-tight text-accent">
            {copy.iteration1.findingsTitle}
          </h3>
          <p className="mt-4 max-w-3xl font-sans text-base leading-relaxed text-ink/75">
            {copy.iteration1.findingsLead}
          </p>
          <FindingsList items={s.iterations[0]!.findings} />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {s.iterations[0]!.metrics.map((m) => (
              <div key={m.label} className="border border-line-dark p-5">
                <p className="font-display text-3xl font-extrabold text-accent">
                  {m.value}
                </p>
                <p className="mt-1 text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-ink/40">
                  {m.label}
                </p>
                <p className="mt-3 font-sans text-base leading-relaxed text-ink/75">
                  {m.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Итерация 2: conf → header → split → findings */}
      <div className="border-t border-line-dark">
        <CaseShot
          src={s.media.conf}
          alt={copy.alts.conf}
          mode="bleed"
          cursor="scroll"
        />

        <div className="px-4 py-12 md:px-8 lg:px-10">
          <p className="text-[0.65rem] font-bold tracking-[0.16em] uppercase text-accent">
            {copy.iteration2.label}
          </p>
          <h3 className="mt-2 font-display text-[clamp(1.4rem,3vw,2.2rem)] font-extrabold uppercase tracking-tight">
            {copy.iteration2.title}
          </h3>
          <p className="mt-3 max-w-2xl font-sans text-base leading-relaxed text-ink/75">
            {s.iterations[1]!.goal}
          </p>
        </div>

        <CaseShot
          src={s.media.devices}
          alt={copy.alts.devices}
          mode="bleed"
          cursor="scroll"
        />

        <div className="case-force-ink grid md:grid-cols-2 md:items-stretch">
          <DecisionCard {...s.iterations[1]!.decisions[0]!} labels={copy.decisionLabels} />
          <MediaPad pad={false}>
            <CaseShot
              src={s.media.onboarding}
              alt={copy.alts.onboarding}
              mode="bleed"
            />
          </MediaPad>
        </div>

        <div className="case-force-ink grid md:grid-cols-2 md:items-stretch">
          <MediaPad pad={false}>
            <CaseShot
              src={s.media.sources}
              alt={copy.alts.sources}
              mode="bleed"
            />
          </MediaPad>
          <DecisionCard {...s.iterations[1]!.decisions[1]!} labels={copy.decisionLabels} />
        </div>

        <div className="case-force-ink grid md:grid-cols-2 md:items-stretch">
          <DecisionCard {...s.iterations[1]!.decisions[2]!} labels={copy.decisionLabels} />
          <MediaPad pad={false}>
            <CaseShot
              src={s.media.filters}
              alt={copy.alts.filters}
              mode="bleed"
            />
          </MediaPad>
        </div>

        <div className="px-4 py-12 md:px-8 lg:px-10">
          <h3 className="font-display text-[clamp(1.25rem,2.5vw,1.75rem)] font-extrabold uppercase leading-[1.05] tracking-tight text-accent">
            {copy.iteration2.findingsTitle}
          </h3>
          <p className="mt-4 max-w-3xl font-sans text-base leading-relaxed text-ink/75">
            {copy.iteration2.findingsLead}
          </p>
          <FindingsList items={s.iterations[1]!.findings} />
        </div>
      </div>

      <CaseShot
        src={s.media.feedback}
        alt={copy.alts.feedback}
        mode="bleed"
        cursor="scroll"
      />

      <section className="px-4 py-20 md:px-8 md:py-28 lg:px-10">
        <SectionTitle
          eyebrow={copy.sections.results.eyebrow}
          title={copy.sections.results.title}
          accent={copy.sections.results.accent}
        />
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

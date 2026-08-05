"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { processExamples, processPhases } from "@/content/process";
import { ui } from "@/content/ui";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { useHrAccess } from "@/lib/hr-access";
import { RequestAccessModal } from "@/components/access/request-access-modal";

export function ProcessPanel() {
  const { locale } = useLocale();
  const phases = t(locale, processPhases);
  const examples = t(locale, processExamples);
  const u = ui[locale];

  const hasAccess = useHrAccess();
  const [requestOpen, setRequestOpen] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const phasesRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const [lit, setLit] = useState(0);
  const [stackPhases, setStackPhases] = useState(false);

  const totalItems = useMemo(
    () => phases.reduce((n, p) => n + p.activities.length, 0),
    [phases],
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    section.dataset.processTotal = String(totalItems);
    section.dataset.processLit = section.dataset.processLit ?? "0";
    section.dataset.processLine = section.dataset.processLine ?? "0";

    const lineEl = lineRef.current;
    const applyLine = (v: number) => {
      if (!lineEl) return;
      lineEl.style.transform = `scaleX(${Math.max(0, Math.min(1, v))})`;
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.dataset.processLit = String(totalItems);
      section.dataset.processLine = "1";
      const id = window.setTimeout(() => {
        setLit(totalItems);
        applyLine(1);
      }, 0);
      return () => window.clearTimeout(id);
    }

    const syncFromDom = () => {
      setLit(Number(section.dataset.processLit || 0));
      applyLine(Number(section.dataset.processLine || 0));
    };

    const onLit = (e: Event) => {
      const detail = (e as CustomEvent<{ lit: number }>).detail;
      setLit(detail?.lit ?? Number(section.dataset.processLit || 0));
    };

    const onLine = (e: Event) => {
      const detail = (e as CustomEvent<{ line: number }>).detail;
      applyLine(detail?.line ?? Number(section.dataset.processLine || 0));
    };

    const boot = window.setTimeout(() => syncFromDom(), 0);
    section.addEventListener("processlit", onLit);
    section.addEventListener("processline", onLine);
    return () => {
      window.clearTimeout(boot);
      section.removeEventListener("processlit", onLit);
      section.removeEventListener("processline", onLine);
    };
  }, [totalItems]);

  useEffect(() => {
    const intro = introRef.current;
    const phases = phasesRef.current;
    if (!intro || !phases) return;

    const mq = window.matchMedia("(min-width: 900px)");

    const rectsOverlap = (a: DOMRect, b: DOMRect, margin = 6) =>
      !(
        a.right < b.left + margin ||
        a.left > b.right - margin ||
        a.bottom < b.top + margin ||
        a.top > b.bottom - margin
      );

    const check = () => {
      if (!mq.matches) {
        setStackPhases(false);
        return;
      }
      const accent = intro.querySelector<HTMLElement>(".accent");
      const title = accent ?? intro.querySelector("h2");
      if (!title) {
        setStackPhases(false);
        return;
      }
      setStackPhases(rectsOverlap(title.getBoundingClientRect(), phases.getBoundingClientRect()));
    };

    const ro = new ResizeObserver(check);
    ro.observe(intro);
    ro.observe(phases);
    mq.addEventListener("change", check);
    window.addEventListener("resize", check);
    check();
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", check);
      window.removeEventListener("resize", check);
    };
  }, [locale, u.processAccent, u.processTitle]);

  const phaseRanges = useMemo(
    () =>
      phases.map((phase, i) => {
        const start = phases
          .slice(0, i)
          .reduce((sum, p) => sum + p.activities.length, 0);
        return { start, end: start + phase.activities.length };
      }),
    [phases],
  );

  return (
    <section
      ref={sectionRef}
      id="process"
      className="panel noise bg-ink text-snow"
      data-process-total={totalItems}
      data-process-lit={lit}
    >
      <div className="relative z-[2] grid min-h-dvh grid-cols-1 gap-10 px-4 py-24 md:grid-cols-12 md:px-8 lg:px-10">
        <div
          ref={introRef}
          className={cn("min-w-0", stackPhases ? "md:col-span-12" : "md:col-span-4")}
        >
          <p className="eyebrow mb-3">{u.processEyebrow}</p>
          <h2 className="mega max-w-full text-[clamp(1.75rem,9vw,4.2rem)]">
            {u.processTitle}{" "}
            <span className="accent">{u.processAccent}</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-snow/70">
            {u.processLead}
          </p>
        </div>

        <div
          ref={phasesRef}
          className={cn(
            "grid gap-3 md:grid-cols-2",
            stackPhases ? "md:col-span-12" : "md:col-span-8",
          )}
        >
          {phases.map((phase, i) => {
            const { start, end } = phaseRanges[i];
            const complete = lit >= end;

            return (
              <article
                key={phase.id}
                className={cn(
                  "border p-5 transition-[background-color,border-color] duration-300 ease-out",
                  complete
                    ? "border-accent/35 bg-accent/10"
                    : "border-line bg-white/[0.02]",
                )}
              >
                <h3 className="font-display text-lg font-extrabold uppercase tracking-tight text-accent md:text-xl">
                  0{i + 1} · {phase.label} / {phase.labelLocal}
                </h3>
                <ul className="mt-4 space-y-0">
                  {phase.activities.map((a, j) => {
                    const active = start + j < lit;
                    return (
                      <li
                        key={a}
                        className={cn(
                          "border-l-2 pl-3 text-sm text-snow/75 transition-[border-color] duration-200 ease-out",
                          active ? "border-accent" : "border-line",
                        )}
                      >
                        {a}
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="md:col-span-12">
          <p className="mb-4 text-[0.65rem] font-semibold tracking-[0.18em] uppercase text-accent">
            <span className="relative inline-block pb-1.5">
              {u.artifacts}
              <span
                ref={lineRef}
                aria-hidden
                className="absolute bottom-0 left-0 h-[2px] w-full bg-accent will-change-transform"
                style={{ transformOrigin: "left center" }}
              />
            </span>
          </p>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {examples.map((ex) => {
              const external = ex.href.startsWith("http");
              const key = `${ex.tag}-${ex.title}`;
              const locked =
                external &&
                !hasAccess &&
                ex.title !== "Design System" &&
                (ex.tag === "Google Sheets" ||
                  ex.tag === "Figma Slides" ||
                  ex.tag === "Figma Jam" ||
                  ex.tag === "Figma");
              if (locked) {
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setRequestOpen(true)}
                    className="group flex flex-col border border-line p-4 text-left transition-colors hover:border-accent"
                  >
                    <ExampleBody ex={ex} />
                  </button>
                );
              }
              if (external) {
                return (
                  <a
                    key={key}
                    href={ex.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex flex-col border border-line p-4 transition-colors hover:border-accent"
                  >
                    <ExampleBody ex={ex} />
                  </a>
                );
              }
              return (
                <Link
                  key={key}
                  href={ex.href}
                  className="group flex flex-col border border-line p-4 transition-colors hover:border-accent"
                >
                  <ExampleBody ex={ex} />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
      <RequestAccessModal open={requestOpen} onClose={() => setRequestOpen(false)} />
    </section>
  );
}

function ExampleBody({
  ex,
}: {
  ex: { tag: string; title: string; description: string };
}) {
  return (
    <>
      <span className="text-[0.6rem] font-bold tracking-[0.16em] uppercase text-accent">
        {ex.tag}
      </span>
      <span className="mt-2 font-display text-lg font-extrabold uppercase tracking-tight group-hover:text-accent">
        {ex.title} ↗
      </span>
      <span className="mt-2 text-sm text-snow/65">{ex.description}</span>
    </>
  );
}

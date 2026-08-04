"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { processExamples, processPhases } from "@/content/process";
import { cn } from "@/lib/utils";

export function ProcessPanel() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const [lit, setLit] = useState(0);

  const totalItems = useMemo(
    () => processPhases.reduce((n, p) => n + p.activities.length, 0),
    [],
  );

  const artifactsReady = lit >= totalItems;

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
      setLit(totalItems);
      applyLine(1);
      return;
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

    syncFromDom();
    section.addEventListener("processlit", onLit);
    section.addEventListener("processline", onLine);
    return () => {
      section.removeEventListener("processlit", onLit);
      section.removeEventListener("processline", onLine);
    };
  }, [totalItems]);

  let itemIndex = 0;

  return (
    <section
      ref={sectionRef}
      id="process"
      className="panel noise bg-ink text-snow"
      data-process-total={totalItems}
      data-process-lit={lit}
    >
      <div className="relative z-[2] grid min-h-dvh grid-cols-1 gap-10 px-4 py-24 md:grid-cols-12 md:px-8 lg:px-10">
        <div className="md:col-span-4">
          <p className="eyebrow mb-3">III · Процесс</p>
          <h2 className="mega text-[clamp(2.2rem,5vw,4.2rem)]">
            Мой <span className="accent">процесс</span>
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-snow/70">
            Разбираю сложную задачу на управляемые шаги — от гипотезы до метрик
            после релиза. Ниже — фазы процесса и примеры, как это выглядело на
            реальных проектах
          </p>
        </div>

        <div className="grid gap-3 md:col-span-8 md:grid-cols-2">
          {processPhases.map((phase, i) => {
            const start = itemIndex;
            const end = start + phase.activities.length;
            itemIndex = end;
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
                  0{i + 1} · {phase.label} / {phase.labelRu}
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
          <p
            className={cn(
              "mb-4 text-[0.65rem] font-semibold tracking-[0.18em] uppercase transition-colors duration-300 ease-out",
              artifactsReady ? "text-accent" : "text-mute",
            )}
          >
            <span className="relative inline-block pb-1.5">
              Артефакты работы
              <span
                ref={lineRef}
                aria-hidden
                className="absolute bottom-0 left-0 h-[2px] w-full bg-accent will-change-transform"
                style={{ transformOrigin: "left center" }}
              />
            </span>
          </p>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {processExamples.map((ex) => {
              const external = ex.href.startsWith("http");
              const key = `${ex.tag}-${ex.title}`;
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
    </section>
  );
}

function ExampleBody({
  ex,
}: {
  ex: (typeof processExamples)[number];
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

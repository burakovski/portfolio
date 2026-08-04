"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useLocale } from "@/components/locale-provider";
import { experience, type ExperienceProject } from "@/content/experience";
import { ui } from "@/content/ui";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function ExperienceTimeline() {
  const { locale } = useLocale();
  const jobs = t(locale, experience);
  const u = ui[locale];
  const [lit, setLit] = useState(1);

  const total = useMemo(
    () =>
      jobs.reduce((n, job) => {
        if (job.projects.length > 0) return n + job.projects.length;
        return n + (job.intro ? 1 : 0);
      }, 0),
    [jobs],
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.setTimeout(() => setLit(total), 0);
      return () => window.clearTimeout(id);
    }

    let raf = 0;

    const sync = () => {
      const nodes = Array.from(
        document.querySelectorAll<HTMLElement>("[data-exp-hl]"),
      );
      if (!nodes.length) return;

      if (window.scrollY < 12) {
        setLit(1);
        return;
      }

      const doc = document.documentElement;
      const scrollBottom = window.scrollY + window.innerHeight;
      const pageBottom = doc.scrollHeight - 48;
      if (scrollBottom >= pageBottom) {
        setLit(nodes.length);
        return;
      }

      const trigger = window.innerHeight * 0.72;
      let count = 0;
      for (const node of nodes) {
        if (node.getBoundingClientRect().top < trigger) count += 1;
        else break;
      }
      setLit(Math.max(1, count));
    };

    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        sync();
      });
    };

    const boot = window.setTimeout(() => sync(), 0);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.clearTimeout(boot);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [total]);

  const jobMeta = useMemo(
    () =>
      jobs.map((job, i) => {
        const showIntro =
          Boolean(job.intro) &&
          (job.projects.length === 0 || job.projects.length > 1);
        const start = jobs.slice(0, i).reduce((sum, j) => {
          const intro =
            Boolean(j.intro) &&
            (j.projects.length === 0 || j.projects.length > 1);
          return (
            sum +
            (j.projects.length > 0 ? j.projects.length : intro ? 1 : 0)
          );
        }, 0);
        return { start, showIntro };
      }),
    [jobs],
  );

  return (
    <div className="mt-12 border-t border-line">
      {jobs.map((job, i) => {
        const { start, showIntro } = jobMeta[i];

        return (
          <article
            key={job.id}
            className="grid gap-3 border-b border-line py-8 md:grid-cols-[9.5rem_1fr]"
          >
            <p className="text-[0.7rem] font-bold tracking-[0.14em] uppercase text-accent">
              {job.period}
            </p>
            <div>
              <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight">
                {job.role}
              </h2>
              <p className="mt-1 text-sm font-semibold text-snow/85">
                {job.company}
                <span className="text-mute"> · {job.employment}</span>
              </p>

              {showIntro ? (
                <p
                  data-exp-hl={job.projects.length === 0 ? start : undefined}
                  className={cn(
                    "mt-3 text-sm leading-relaxed text-snow/70 italic",
                    job.projects.length === 0 &&
                      "border-l-2 pl-3 transition-[border-color] duration-200 ease-out",
                    job.projects.length === 0 &&
                      (start < lit ? "border-accent" : "border-line"),
                  )}
                >
                  {job.intro}
                </p>
              ) : null}

              {job.projects.length > 0 ? (
                <ul className="mt-5 space-y-0">
                  {job.projects.map((project, j) => (
                    <ProjectCard
                      key={`${job.id}-${project.name}`}
                      project={project}
                      index={start + j}
                      active={start + j < lit}
                      caseLink={u.caseLink}
                    />
                  ))}
                </ul>
              ) : null}

              {job.note ? (
                <p className="mt-5 text-sm leading-relaxed text-snow/55">
                  {job.note}
                </p>
              ) : null}
            </div>
          </article>
        );
      })}
    </div>
  );
}

function ProjectCard({
  project,
  index,
  active,
  caseLink,
}: {
  project: ExperienceProject;
  index: number;
  active: boolean;
  caseLink: string;
}) {
  return (
    <li
      data-exp-hl={index}
      className={cn(
        "border-l-2 pl-3 transition-[border-color] duration-200 ease-out",
        active ? "border-accent" : "border-line",
      )}
    >
      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className="text-accent" aria-hidden>
          →
        </span>
        <span className="font-display text-base font-extrabold uppercase tracking-tight">
          {project.name}
        </span>
        {project.domain ? (
          <span className="rounded-sm border border-line px-1.5 py-0.5 text-[0.58rem] font-bold tracking-[0.12em] uppercase text-snow/55">
            {project.domain}
          </span>
        ) : null}
      </div>
      <p className="mt-1.5 text-sm leading-relaxed text-snow/75">
        {project.description}
      </p>
      {project.result ? (
        <p className="mt-1.5 text-sm font-semibold text-accent">{project.result}</p>
      ) : null}
      {project.link ? (
        <Link
          href={project.link}
          className="mt-2 inline-block text-[0.65rem] font-bold tracking-[0.14em] uppercase text-accent underline underline-offset-4"
        >
          {caseLink}
        </Link>
      ) : null}
    </li>
  );
}

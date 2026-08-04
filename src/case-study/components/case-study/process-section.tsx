import type { CaseStudyProcess } from "@/case-study/types/case-study";
import { cn } from "@/case-study/lib/utils";
import { phasePillStyles } from "./case-study-styles";
import { SectionHeading } from "./section-heading";

type Props = {
  process: CaseStudyProcess;
  className?: string;
};

export function ProcessSection({ process, className }: Props) {
  return (
    <section
      aria-labelledby="case-process-heading"
      className={cn("flex flex-col gap-[var(--case-gap-gutter)]", className)}
    >
      <SectionHeading number="01" heading="Процесс" />

      {process.intro ? (
        <p className="max-w-3xl text-base font-light leading-relaxed text-foreground-secondary">
          {process.intro}
        </p>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-2">
        {process.phases.map((phase) => (
          <div
            key={phase.id}
            className="rounded-[2rem] border border-border-subtle bg-surface-elevated p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-baseline gap-2">
              <span
                className={cn(
                  "inline-flex rounded-full px-4 py-1.5 text-sm font-medium",
                  phasePillStyles[phase.color],
                )}
              >
                {phase.label}
              </span>
              <span className="text-sm font-light text-foreground-secondary">
                / {phase.labelRu}
              </span>
            </div>

            <ul className="mt-4 space-y-0" role="list">
              {phase.activities.map((activity) => (
                <li
                  key={activity}
                  className="flex gap-3 text-sm font-light leading-relaxed text-foreground-secondary"
                >
                  <span
                    aria-hidden
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-foreground-secondary"
                  />
                  <span>{activity}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

import type { CaseStudyIteration } from "@/case-study/types/case-study";
import { cn } from "@/case-study/lib/utils";
import { ContentBlock } from "./content-block";
import { DesignDecisions } from "./design-decisions";
import { Checklist } from "./checklist";

type Props = {
  iteration: CaseStudyIteration;
  index: number;
  className?: string;
};

export function IterationSection({ iteration, index, className }: Props) {
  const { testing } = iteration;

  return (
    <section className={cn("flex flex-col gap-[var(--case-gap-small)]", className)}>
      <h3 className="text-2xl font-normal leading-tight text-foreground sm:text-[2rem] sm:leading-10">
        Итерация {index + 1}: {iteration.title}
      </h3>
      <p className="text-base font-light text-foreground-secondary">{iteration.goal}</p>

      <div className="mt-2 flex flex-col gap-4">
        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-foreground-secondary">
            Дизайн-решения
          </p>
          <DesignDecisions items={iteration.designDecisions} />
        </div>

        <ContentBlock block={testing} />
        {testing.artifacts?.length ? <Checklist items={testing.artifacts} /> : null}

        <ContentBlock block={iteration.conclusions} />
        <ContentBlock block={iteration.metrics} />
      </div>
    </section>
  );
}

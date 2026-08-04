import type { CaseStudyBlock } from "@/case-study/types/case-study";
import { cn } from "@/case-study/lib/utils";
import { Checklist } from "./checklist";

type Props = {
  block: CaseStudyBlock;
  className?: string;
};

export function ContentBlock({ block, className }: Props) {
  return (
    <article
      className={cn(
        "rounded-2xl bg-surface-block px-5 py-4 sm:px-6 sm:py-5",
        className,
      )}
    >
      <h4 className="text-lg font-normal leading-snug text-foreground">{block.title}</h4>

      {block.body ? (
        <p className="mt-3 whitespace-pre-line text-base font-light leading-relaxed text-foreground-secondary">
          {block.body}
        </p>
      ) : null}

      {block.bullets?.length ? (
        <ul className="mt-3 list-disc space-y-0 pl-5 text-base font-light leading-relaxed text-foreground-secondary">
          {block.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}

      {block.checklist?.length ? <Checklist items={block.checklist} /> : null}
    </article>
  );
}

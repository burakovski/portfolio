import type { CaseStudyTag } from "@/case-study/types/case-study";
import { cn } from "@/case-study/lib/utils";
import { tagStyles } from "./case-study-styles";

type Props = {
  tags: CaseStudyTag[];
  className?: string;
};

export function CaseTags({ tags, className }: Props) {
  return (
    <section
      aria-labelledby="case-tags-heading"
      className={cn("flex flex-col gap-[var(--case-gap-small)]", className)}
    >
      <h2
        id="case-tags-heading"
        className="text-sm font-medium uppercase tracking-widest text-foreground-secondary"
      >
        Теги для быстрого поиска
      </h2>
      <ul className="flex flex-wrap gap-2" role="list">
        {tags.map((tag) => (
          <li key={tag.label}>
            <span
              className={cn(
                "inline-block rounded-lg px-3 py-1.5 text-sm font-medium",
                tagStyles[tag.color],
              )}
            >
              {tag.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

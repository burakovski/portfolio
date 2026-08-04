import type { CaseStudyChecklistItem } from "@/case-study/types/case-study";
import { cn } from "@/case-study/lib/utils";

type Props = {
  items: CaseStudyChecklistItem[];
  className?: string;
};

export function Checklist({ items, className }: Props) {
  return (
    <ul className={cn("mt-3 flex flex-wrap gap-x-4 gap-y-2", className)} role="list">
      {items.map((item) => (
        <li key={item.label} className="inline-flex items-center gap-2 text-sm font-light text-foreground">
          <span
            aria-hidden
            className={cn(
              "inline-flex size-4 shrink-0 items-center justify-center rounded border text-[10px] leading-none",
              item.checked
                ? "border-[var(--icon-green)] bg-[var(--icon-green)] text-background"
                : "border-border-subtle bg-transparent",
            )}
          >
            {item.checked ? "✓" : null}
          </span>
          <span className={item.checked ? undefined : "text-foreground-secondary"}>
            {item.label}
          </span>
        </li>
      ))}
    </ul>
  );
}

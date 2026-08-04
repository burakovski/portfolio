import Link from "next/link";
import type { CaseStudyContent } from "@/case-study/types/case-study";
import { cn } from "@/case-study/lib/utils";

type Props = Pick<CaseStudyContent, "navigation">;

export function CaseNavigation({ navigation }: Props) {
  if (!navigation?.prev && !navigation?.next) return null;

  return (
    <nav
      aria-label="Навигация по кейсам"
      className="flex flex-col gap-4 border-t border-border-subtle pt-10 sm:flex-row sm:justify-between"
    >
      {navigation.prev ? (
        <Link
          href={`/cases/${navigation.prev.slug}`}
          className={cn(
            "group flex max-w-md flex-col gap-1 rounded-2xl border border-border-subtle",
            "bg-surface-elevated px-5 py-4 transition-colors hover:border-foreground/20",
          )}
        >
          <span className="text-xs font-medium uppercase tracking-wide text-foreground-secondary">
            ← Предыдущий кейс
          </span>
          <span className="text-base font-medium text-foreground group-hover:underline">
            {navigation.prev.title}
          </span>
        </Link>
      ) : (
        <span />
      )}

      {navigation.next ? (
        <Link
          href={`/cases/${navigation.next.slug}`}
          className={cn(
            "group flex max-w-md flex-col gap-1 rounded-2xl border border-border-subtle",
            "bg-surface-elevated px-5 py-4 text-right transition-colors hover:border-foreground/20",
            !navigation.prev ? "sm:ml-auto" : "",
          )}
        >
          <span className="text-xs font-medium uppercase tracking-wide text-foreground-secondary">
            Следующий кейс →
          </span>
          <span className="text-base font-medium text-foreground group-hover:underline">
            {navigation.next.title}
          </span>
        </Link>
      ) : null}
    </nav>
  );
}

import type { CaseStudyMeta } from "@/case-study/types/case-study";
import { cn } from "@/case-study/lib/utils";

type Props = {
  meta: CaseStudyMeta;
  className?: string;
};

const fields: { key: keyof Omit<CaseStudyMeta, "title">; label: string }[] = [
  { key: "client", label: "Заказчик" },
  { key: "period", label: "Период" },
  { key: "role", label: "Роль" },
  { key: "workType", label: "Тип работы" },
];

export function CaseHeader({ meta, className }: Props) {
  return (
    <section
      aria-labelledby="case-header-meta"
      className={cn("flex flex-col gap-[var(--case-gap-small)]", className)}
    >
      <h2 id="case-header-meta" className="sr-only">
        Шапка кейса
      </h2>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {fields.map(({ key, label }) => (
          <div
            key={key}
            className="rounded-2xl border border-border-subtle bg-surface-elevated px-5 py-4"
          >
            <p className="text-xs font-medium uppercase tracking-wide text-foreground-secondary">
              {label}
            </p>
            <p className="mt-2 text-base font-light leading-snug text-foreground">{meta[key]}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

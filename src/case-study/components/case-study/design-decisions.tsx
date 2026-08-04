import type { CaseStudyDesignDecision } from "@/case-study/types/case-study";

type Props = {
  items: CaseStudyDesignDecision[];
};

export function DesignDecisions({ items }: Props) {
  return (
    <div className="mt-4 flex flex-col gap-4">
      {items.map((item, index) => (
        <article
          key={`${item.problem}-${index}`}
          className="rounded-2xl bg-surface-block px-5 py-4 sm:px-6 sm:py-5"
        >
          <dl className="space-y-3 text-sm font-light leading-relaxed">
            <DecisionRow label="Проблема" value={item.problem} />
            <DecisionRow label="Решение" value={item.solution} />
            <DecisionRow label="Результат" value={item.result} />
            {item.alternatives ? (
              <DecisionRow label="Альтернативы" value={item.alternatives} />
            ) : null}
          </dl>
        </article>
      ))}
    </div>
  );
}

function DecisionRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs font-medium uppercase tracking-wide text-foreground-secondary">
        {label}
      </dt>
      <dd className="mt-1 text-foreground-secondary">{value}</dd>
    </div>
  );
}

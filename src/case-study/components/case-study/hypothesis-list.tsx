import type { CaseStudyHypothesis } from "@/case-study/types/case-study";

type Props = {
  hypotheses: CaseStudyHypothesis[];
};

export function HypothesisList({ hypotheses }: Props) {
  return (
    <ul className="mt-3 space-y-0" role="list">
      {hypotheses.map((item, index) => (
        <li
          key={`${item.if}-${index}`}
          className="rounded-2xl bg-surface-block px-5 py-4 text-sm font-light leading-relaxed text-foreground-secondary sm:px-6 sm:py-5"
        >
          <p>
            <span className="text-foreground">Если</span> {item.if}
          </p>
          <p className="mt-2">
            <span className="text-foreground">то</span> {item.then}
          </p>
          <p className="mt-2">
            <span className="text-foreground">потому что</span> {item.because}
          </p>
        </li>
      ))}
    </ul>
  );
}

import type { CaseStudyContent } from "@/case-study/types/case-study";

// Hidden template / draft case studies — not routed while unpublished.
export const cases: CaseStudyContent[] = [];

export function getCaseBySlug(slug: string): CaseStudyContent | undefined {
  return cases.find((item) => item.slug === slug);
}

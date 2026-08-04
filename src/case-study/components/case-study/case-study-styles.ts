import type {
  CaseStudyPhaseColor,
  CaseStudySectionIcon,
  CaseStudyTagColor,
} from "@/case-study/types/case-study";

export const phasePillStyles: Record<CaseStudyPhaseColor, string> = {
  purple: "bg-[var(--phase-purple)] text-[var(--phase-purple-text)]",
  green: "bg-[var(--phase-green)] text-[var(--phase-green-text)]",
  blue: "bg-[var(--phase-blue)] text-[var(--phase-blue-text)]",
  mint: "bg-[var(--phase-mint)] text-[var(--phase-mint-text)]",
};

export const sectionIconStyles: Record<CaseStudySectionIcon, string> = {
  purple: "bg-[var(--icon-purple)]",
  green: "bg-[var(--icon-green)]",
  orange: "bg-[var(--icon-orange)]",
  blue: "bg-[var(--icon-blue)]",
  mint: "bg-[var(--icon-mint)]",
  teal: "bg-[var(--icon-teal)]",
};

export const tagStyles: Record<CaseStudyTagColor, string> = {
  purple: "bg-[var(--tag-purple-bg)] text-[var(--tag-purple-text)]",
  sky: "bg-[var(--tag-sky-bg)] text-[var(--tag-sky-text)]",
  orange: "bg-[var(--tag-orange-bg)] text-[var(--tag-orange-text)]",
  blue: "bg-[var(--tag-blue-bg)] text-[var(--tag-blue-text)]",
  green: "bg-[var(--tag-green-bg)] text-[var(--tag-green-text)]",
  red: "bg-[var(--tag-red-bg)] text-[var(--tag-red-text)]",
  violet: "bg-[var(--tag-violet-bg)] text-[var(--tag-violet-text)]",
};

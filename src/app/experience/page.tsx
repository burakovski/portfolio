import type { Metadata } from "next";
import { ExperiencePageView } from "@/components/experience-page-view";

export const metadata: Metadata = {
  title: "Опыт",
  description:
    "Product Designer · Senior — DreamSoft, Ontico, JSnake, B2B SaaS, AI, FinTech, CRM.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return <ExperiencePageView />;
}

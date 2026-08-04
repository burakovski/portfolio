import type { Metadata } from "next";
import { SkillsPageView } from "@/components/skills-page-view";

export const metadata: Metadata = {
  title: "Навыки",
  description: "Навыки Product Designer — UX, UI, research, AI/MCP, delivery.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return <SkillsPageView />;
}

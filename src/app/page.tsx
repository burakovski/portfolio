import type { Metadata } from "next";
import { AchievementsPanel } from "@/components/sections/achievements-panel";
import { CasesPanel } from "@/components/sections/cases-panel";
import { CtaPanel } from "@/components/sections/cta-panel";
import { HeroPanel } from "@/components/sections/hero-panel";
import { ProcessPanel } from "@/components/sections/process-panel";
import { SocialPanel } from "@/components/sections/social-panel";
import { HashScrollSync } from "@/components/hash-scroll-sync";
import { HorizontalScroll } from "@/components/horizontal-scroll";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="h-dvh overflow-hidden max-[899px]:h-auto max-[899px]:overflow-visible">
      <HashScrollSync />
      <HorizontalScroll>
        <HeroPanel />
        <CasesPanel />
        <ProcessPanel />
        <AchievementsPanel />
        <SocialPanel />
        <CtaPanel />
      </HorizontalScroll>
    </main>
  );
}

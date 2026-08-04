"use client";

import { CasesShowcase } from "@/components/cases-showcase";

export function CasesPanel() {
  return (
    <section id="cases" className="panel cases-panel noise bg-ink text-snow">
      <div className="relative z-[2] w-full">
        <CasesShowcase />
      </div>
    </section>
  );
}

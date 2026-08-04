"use client";

import Link from "next/link";
import { useLocale } from "@/components/locale-provider";
import { ui } from "@/content/ui";
import { cn } from "@/lib/utils";

type SectionId = "experience" | "education" | "stack" | "skills";

export function AboutSectionNav({
  current,
  tone = "dark",
}: {
  current: SectionId;
  tone?: "dark" | "light";
}) {
  const { locale } = useLocale();
  const u = ui[locale];

  const sections = [
    { id: "experience" as const, label: u.aboutNav.experience, href: "/experience" },
    { id: "education" as const, label: u.aboutNav.education, href: "/education" },
    { id: "stack" as const, label: u.aboutNav.stack, href: "/stack" },
    { id: "skills" as const, label: u.aboutNav.skills, href: "/skills" },
  ];

  const index = sections.findIndex((s) => s.id === current);
  const next = index >= 0 ? sections[index + 1] : undefined;
  const ghost =
    tone === "light" ? "btn-ghost text-ink" : "btn-ghost text-snow/70";

  return (
    <div className="mt-10 flex flex-wrap gap-4">
      <Link href="/about" className={cn("btn-ghost", tone === "light" && "text-ink")}>
        {u.aboutNav.back}
      </Link>
      {next ? (
        <Link href={next.href} className={ghost}>
          {next.label} →
        </Link>
      ) : null}
    </div>
  );
}

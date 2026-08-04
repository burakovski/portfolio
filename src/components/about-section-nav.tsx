import Link from "next/link";
import { cn } from "@/lib/utils";

const sections = [
  { id: "experience", label: "Опыт", href: "/experience" },
  { id: "education", label: "Образование", href: "/education" },
  { id: "stack", label: "Стек", href: "/stack" },
  { id: "skills", label: "Навыки", href: "/skills" },
] as const;

type SectionId = (typeof sections)[number]["id"];

export function AboutSectionNav({
  current,
  tone = "dark",
}: {
  current: SectionId;
  tone?: "dark" | "light";
}) {
  const index = sections.findIndex((s) => s.id === current);
  const next = index >= 0 ? sections[index + 1] : undefined;
  const ghost =
    tone === "light" ? "btn-ghost text-ink" : "btn-ghost text-snow/70";

  return (
    <div className="mt-10 flex flex-wrap gap-4">
      <Link href="/about" className={cn("btn-ghost", tone === "light" && "text-ink")}>
        ← Обо мне
      </Link>
      {next ? (
        <Link href={next.href} className={ghost}>
          {next.label} →
        </Link>
      ) : null}
    </div>
  );
}

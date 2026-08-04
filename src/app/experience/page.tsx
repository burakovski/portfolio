import Link from "next/link";
import { AboutSectionNav } from "@/components/about-section-nav";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { site } from "@/content/site";

export const metadata = {
  title: "Опыт работы — Siarhei Burakouski",
  description:
    "Product Designer · Senior — опыт в DreamSoft, Ontico, JSnake, B2B SaaS, AI, FinTech, CRM.",
};

export default function ExperiencePage() {
  return (
    <main className="bg-ink text-snow">
      <div className="mx-auto max-w-4xl px-4 pb-24 pt-28 md:px-8">
        <p className="eyebrow">
          <Link href="/about" className="crumb-link">
            Обо мне
          </Link>
          {" · "}
          Опыт
        </p>
        <h1 className="mega mt-3 text-[clamp(2.4rem,7vw,4.5rem)]">
          Опыт <span className="accent">работы</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-snow/70">
          Путь от инженера до продуктового дизайнера — с фокусом на B2B/B2E, AI и
          лидирование команд. Подробности — в{" "}
          <a
            href={site.cvRu}
            download
            className="underline decoration-accent underline-offset-4"
          >
            CV
          </a>
          .
        </p>

        <ExperienceTimeline />

        <AboutSectionNav current="experience" />
      </div>
    </main>
  );
}

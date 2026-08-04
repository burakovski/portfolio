import Link from "next/link";
import { AboutSectionNav } from "@/components/about-section-nav";
import { certificates, education } from "@/content/education";

export const metadata = {
  title: "Образование — Siarhei Burakouski",
};

export default function EducationPage() {
  return (
    <main className="bg-paper text-ink">
      <div className="mx-auto max-w-4xl px-4 pb-24 pt-28 md:px-8">
        <p className="text-[0.7rem] font-semibold tracking-[0.22em] uppercase text-accent">
          <Link href="/about" className="crumb-link">
            Обо мне
          </Link>
          {" · "}
          Образование
        </p>
        <h1 className="mega mt-3 text-[clamp(2.4rem,7vw,4.5rem)]">
          Образование
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-ink/70">
          Продуктовые и UX-курсы + инженерный бэкграунд. Сертификаты:{" "}
          {certificates.join(" · ")}.
        </p>

        <div className="mt-12 space-y-0 border-t border-line-dark">
          {education.map((item) => (
            <a
              key={item.title + item.period}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="grid gap-2 border-b border-line-dark py-6 transition-colors hover:bg-paper-deep/50 md:grid-cols-[8rem_1fr]"
            >
              <p className="text-[0.7rem] font-bold tracking-[0.14em] uppercase text-accent">
                {item.period}
              </p>
              <div>
                <h2 className="font-display text-xl font-extrabold uppercase tracking-tight">
                  {item.title} ↗
                </h2>
                <p className="mt-1 text-sm font-semibold text-ink/80">{item.org}</p>
                <p className="mt-2 text-sm text-ink/65">{item.detail}</p>
              </div>
            </a>
          ))}
        </div>

        <AboutSectionNav current="education" tone="light" />
      </div>
    </main>
  );
}

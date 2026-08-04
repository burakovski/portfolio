import Link from "next/link";
import { aboutIntro, aboutLinks, site } from "@/content/site";

export const metadata = {
  title: "Обо мне — Siarhei Burakouski",
  description: "Опыт, образование, стек, навыки и CV Product Designer.",
};

export default function AboutPage() {
  return (
    <main className="relative min-h-dvh bg-ink text-snow noise">
      <div className="relative z-[2] grid min-h-dvh grid-cols-1 content-center gap-12 px-4 py-24 md:grid-cols-12 md:px-8 lg:px-10">
        <div className="md:col-span-6">
          <p className="eyebrow mb-4">Профиль</p>
          <h1 className="mega text-[clamp(2rem,5.5vw,4.5rem)]">
            Обо <span className="accent">мне</span>
          </h1>
          <div className="mt-8 max-w-xl space-y-4 font-sans text-base font-medium leading-relaxed normal-case tracking-normal text-snow/80">
            {aboutIntro.map((p) => (
              <p key={p.slice(0, 32)}>{p}</p>
            ))}
          </div>
          <a
            href={site.telegram}
            target="_blank"
            rel="noreferrer"
            className="btn-cta mt-8"
          >
            Написать
          </a>
        </div>

        <div className="md:col-span-6">
          <p className="mb-6 text-sm text-snow/70">
            Карьера, обучение, инструменты и CV
          </p>
          <ul className="space-y-0">
            {aboutLinks.map((item) => {
              if ("download" in item && item.download) {
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      download
                      className="group flex items-center justify-between border-b border-line py-3"
                    >
                      <span className="font-display text-2xl font-extrabold uppercase tracking-tight transition-colors group-hover:text-accent">
                        {item.label}
                      </span>
                      <span className="text-accent">↓</span>
                    </a>
                  </li>
                );
              }

              return (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group flex items-center justify-between border-b border-line py-3"
                  >
                    <span className="font-display text-2xl font-extrabold uppercase tracking-tight transition-colors group-hover:text-accent">
                      {item.label}
                    </span>
                    <span className="text-accent">↗</span>
                  </Link>
                </li>
              );
            })}
            <li className="pt-4">
              <Link href="/#hero" className="about-back">
                <span className="about-back__arrow" aria-hidden>
                  ←
                </span>
                На главную
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </main>
  );
}

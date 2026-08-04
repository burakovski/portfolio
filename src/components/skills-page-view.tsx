"use client";

import Link from "next/link";
import { AboutSectionNav } from "@/components/about-section-nav";
import { useLocale } from "@/components/locale-provider";
import { languages, skillGroups } from "@/content/skills";
import { ui } from "@/content/ui";
import { t } from "@/lib/i18n";

export function SkillsPageView() {
  const { locale } = useLocale();
  const groups = t(locale, skillGroups);
  const langs = t(locale, languages);
  const u = ui[locale];

  return (
    <main className="bg-ink text-snow">
      <div className="mx-auto max-w-4xl px-4 pb-24 pt-28 md:px-8">
        <p className="eyebrow">
          <Link href="/about" className="crumb-link">
            {u.breadcrumbsAbout}
          </Link>
          {" · "}
          {u.aboutNav.skills}
        </p>
        <h1 className="mega mt-3 text-[clamp(2.4rem,7vw,4.5rem)]">
          {u.skillsTitle} <span className="accent">{u.skillsTitleAccent}</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-snow/70">{u.skillsLead}</p>

        <div className="mt-12 space-y-10">
          {groups.map((group, i) => {
            const base = groups
              .slice(0, i)
              .reduce((sum, g) => sum + g.items.length, 0);
            return (
              <section key={group.title}>
                <h2 className="font-display text-sm font-extrabold tracking-[0.14em] uppercase text-accent">
                  {group.title}
                </h2>
                <ol className="mt-4 space-y-0">
                  {group.items.map((skill, j) => (
                    <li
                      key={skill}
                      className="flex gap-4 border-b border-line pb-4"
                    >
                      <span className="font-display text-accent">
                        {String(base + j + 1).padStart(2, "0")}
                      </span>
                      <p className="text-sm leading-relaxed text-snow/85">
                        {skill}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}
        </div>

        <div className="mt-10 border border-line p-5">
          <p className="text-[0.65rem] font-bold tracking-[0.16em] uppercase text-accent">
            {u.languages}
          </p>
          {langs.map((l) => (
            <p
              key={l.name}
              className="mt-2 font-display text-xl font-extrabold uppercase"
            >
              {l.name} · {l.level}
            </p>
          ))}
        </div>

        <AboutSectionNav current="skills" />
      </div>
    </main>
  );
}

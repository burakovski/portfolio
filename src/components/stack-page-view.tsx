"use client";

import Link from "next/link";
import { AboutSectionNav } from "@/components/about-section-nav";
import { useLocale } from "@/components/locale-provider";
import { stackGroups } from "@/content/stack";
import { ui } from "@/content/ui";
import { t } from "@/lib/i18n";

export function StackPageView() {
  const { locale } = useLocale();
  const groups = t(locale, stackGroups);
  const u = ui[locale];

  return (
    <main className="bg-ink text-snow">
      <div className="mx-auto max-w-4xl px-4 pb-24 pt-28 md:px-8">
        <p className="eyebrow">
          <Link href="/about" className="crumb-link">
            {u.breadcrumbsAbout}
          </Link>
          {" · "}
          {u.aboutNav.stack}
        </p>
        <h1 className="mega mt-3 text-[clamp(2.4rem,7vw,4.5rem)]">
          {u.stackTitle} <span className="accent">{u.stackTitleAccent}</span>
        </h1>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {groups.map((group) => (
            <section key={group.title} className="border border-line p-5">
              <h2 className="font-display text-2xl font-extrabold uppercase text-accent">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-0">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-l-2 border-accent/50 pl-3 text-sm leading-relaxed text-snow/80"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <AboutSectionNav current="stack" />
      </div>
    </main>
  );
}

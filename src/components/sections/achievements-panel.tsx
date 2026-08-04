"use client";

import Link from "next/link";
import { PhotoFrame } from "@/components/photo-frame";
import { useLocale } from "@/components/locale-provider";
import { achievements } from "@/content/achievements";
import { ui } from "@/content/ui";
import { t } from "@/lib/i18n";

export function AchievementsPanel() {
  const { locale } = useLocale();
  const items = t(locale, achievements);
  const u = ui[locale];

  return (
    <section id="achievements" className="panel relative bg-paper text-ink max-[899px]:overflow-visible md:overflow-hidden">
      <div className="relative z-[2] grid min-h-dvh grid-cols-1 gap-8 px-4 py-24 md:grid-cols-12 md:items-start md:gap-x-8 md:gap-y-6 md:px-8 lg:px-10">
        <div className="min-w-0 md:col-span-5">
          <p className="mb-3 text-[0.7rem] font-semibold tracking-[0.22em] uppercase text-accent">
            {u.achievementsEyebrow}
          </p>
          <h2 className="mega max-w-full text-[clamp(1.75rem,9.5vw,4.8rem)] text-ink">
            {u.achievementsTitle}
          </h2>
          <p
            aria-hidden
            className="mt-6 max-w-full font-display text-[clamp(2.25rem,14vw,8rem)] font-extrabold uppercase leading-[0.85] tracking-tight text-transparent"
            style={{ WebkitTextStroke: "1px rgba(5,5,5,0.18)" }}
          >
            Proof
          </p>
        </div>

        {/* spacer — keeps title row full-width on md+ so list starts with the photo */}
        <div className="hidden md:col-span-7 md:block" aria-hidden />

        <div className="max-w-md md:col-span-5">
          <PhotoFrame
            src="/media/placeholders/portrait-color-action-2.webp"
            alt="Style reference: color action photo"
            tone="color"
            className="aspect-[4/3] w-full"
          />
        </div>

        <div className="grid gap-4 md:col-span-7 md:content-start min-w-0">
          {items.map((item) => (
            <article
              key={item.id}
              className="border border-line-dark bg-paper-deep/40 p-5"
            >
              <h3 className="max-w-full break-words font-display text-xl font-extrabold uppercase tracking-tight sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-2 text-[0.62rem] font-bold tracking-[0.16em] uppercase text-accent">
                {item.eyebrow}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/75">{item.body}</p>
              <div className="mt-3 flex flex-wrap gap-4">
                {item.links.map((l) =>
                  l.href.startsWith("http") ? (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[0.65rem] font-bold tracking-[0.14em] uppercase text-ink underline decoration-accent underline-offset-4"
                    >
                      {l.label} ↗
                    </a>
                  ) : (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="text-[0.65rem] font-bold tracking-[0.14em] uppercase text-ink underline decoration-accent underline-offset-4"
                    >
                      {l.label} ↗
                    </Link>
                  ),
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

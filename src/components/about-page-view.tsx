"use client";

import Link from "next/link";
import { CvDownloadLink } from "@/components/cv-download-link";
import { useLocale } from "@/components/locale-provider";
import { aboutIntro, aboutLinks, site } from "@/content/site";
import { ui } from "@/content/ui";
import { t } from "@/lib/i18n";

export function AboutPageView() {
  const { locale } = useLocale();
  const intro = t(locale, aboutIntro);
  const links = t(locale, aboutLinks);
  const u = ui[locale];

  return (
    <main className="relative min-h-dvh bg-ink text-snow noise min-[900px]:h-dvh min-[900px]:max-h-dvh min-[900px]:overflow-hidden">
      <div className="relative z-[2] grid min-h-dvh grid-cols-1 content-center gap-12 px-4 py-24 md:grid-cols-12 md:px-8 lg:px-10 min-[900px]:h-full min-[900px]:max-h-full min-[900px]:grid-rows-1 min-[900px]:content-stretch min-[900px]:items-stretch min-[900px]:overflow-hidden">
        <div className="md:col-span-6 min-[900px]:flex min-[900px]:min-h-0 min-[900px]:items-center">
          <div className="w-full min-[900px]:max-h-full min-[900px]:overflow-y-auto min-[900px]:overscroll-contain [scrollbar-width:thin]">
            <p className="eyebrow mb-4">{u.profile}</p>
            <h1 className="mega text-[clamp(2rem,5.5vw,4.5rem)]">
              {u.aboutMe} <span className="accent">{u.aboutMeAccent}</span>
            </h1>
            <div className="mt-8 max-w-xl space-y-4 font-sans text-base font-medium leading-relaxed normal-case tracking-normal text-snow/80">
              {intro.map((p) => (
                <p key={p.slice(0, 32)}>{p}</p>
              ))}
            </div>
            <a
              href={site.telegram}
              target="_blank"
              rel="noreferrer"
              className="btn-cta mt-8"
            >
              {u.writeBtn}
            </a>
          </div>
        </div>

        <div className="md:col-span-6 min-[900px]:flex min-[900px]:min-h-0 min-[900px]:items-center">
          <div className="w-full">
            <p className="mb-6 text-sm text-snow/70">{u.aboutLinksLead}</p>
            <ul className="space-y-0">
              {links.map((item) => {
                if ("download" in item && item.download) {
                  return (
                    <li key={item.label}>
                      <CvDownloadLink className="group flex items-center justify-between border-b border-line py-3">
                        <span className="font-display text-2xl font-extrabold uppercase tracking-tight transition-colors group-hover:text-accent">
                          {item.label}
                        </span>
                        <span className="text-accent">↓</span>
                      </CvDownloadLink>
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
                  {u.toHome}
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}

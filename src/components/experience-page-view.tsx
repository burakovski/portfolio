"use client";

import Link from "next/link";
import { AboutSectionNav } from "@/components/about-section-nav";
import { CvDownloadLink } from "@/components/cv-download-link";
import { ExperienceTimeline } from "@/components/experience-timeline";
import { useLocale } from "@/components/locale-provider";
import { ui } from "@/content/ui";

export function ExperiencePageView() {
  const { locale } = useLocale();
  const u = ui[locale];

  return (
    <main className="bg-ink text-snow">
      <div className="mx-auto max-w-4xl px-4 pb-24 pt-28 md:px-8">
        <p className="eyebrow">
          <Link href="/about" className="crumb-link">
            {u.breadcrumbsAbout}
          </Link>
          {" · "}
          {u.aboutNav.experience}
        </p>
        <h1 className="mega mt-3 text-[clamp(2.4rem,7vw,4.5rem)]">
          {u.experienceTitle}{" "}
          <span className="accent">{u.experienceTitleAccent}</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-snow/70">
          {u.experienceLead}{" "}
          <CvDownloadLink className="underline decoration-accent underline-offset-4">
            CV
          </CvDownloadLink>
          .
        </p>

        <ExperienceTimeline />

        <AboutSectionNav current="experience" />
      </div>
    </main>
  );
}

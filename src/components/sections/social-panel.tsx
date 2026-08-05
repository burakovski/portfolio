"use client";

import { impactStatement, site } from "@/content/site";
import { ui } from "@/content/ui";
import { CvDownloadLink } from "@/components/cv-download-link";
import { SocialHeadlineDistort } from "@/components/social-headline-distort";
import { useLocale } from "@/components/locale-provider";
import { t } from "@/lib/i18n";

export function SocialPanel() {
  const { locale } = useLocale();
  const impact = t(locale, impactStatement);
  const u = ui[locale];

  const social = [
    { label: "Telegram", href: site.telegram, external: true as const, icon: "↗" },
    { label: "LinkedIn", href: site.linkedin, external: true as const, icon: "↗" },
    {
      label: u.emailLabel,
      href: `mailto:${site.email}`,
      icon: "↗",
    },
  ];

  return (
    <section id="social" className="panel noise bg-ink text-snow">
      <div className="relative z-[2] grid min-h-dvh grid-cols-1 content-center gap-12 px-4 py-24 md:grid-cols-12 md:px-8 lg:px-10">
        <div className="min-w-0 overflow-x-clip md:col-span-6">
          <p className="eyebrow mb-4">{u.socialEyebrow}</p>
          <SocialHeadlineDistort className="mega max-w-full text-[clamp(1.5rem,min(6.5vw,3.75rem),3.75rem)] leading-[0.92]">
            {impact.words.map((word, i) => (
              <span
                key={i}
                className="mr-[0.22em] inline-block max-w-full whitespace-nowrap"
              >
                {word.parts.map((part, j) => (
                  <span key={j} className={part.accent ? "accent" : undefined}>
                    {part.text}
                  </span>
                ))}
              </span>
            ))}
          </SocialHeadlineDistort>
        </div>
        <div className="relative z-[3] min-w-0 md:col-span-6">
          <p className="mb-6 text-sm text-snow/70">{u.socialLead}</p>
          <ul className="space-y-0">
            {social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  {...("external" in item && item.external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="group flex items-center justify-between border-b border-line py-3"
                >
                  <span className="min-w-0 break-words font-display text-2xl font-extrabold uppercase tracking-tight transition-colors group-hover:text-accent">
                    {item.label}
                  </span>
                  <span className="text-accent">{item.icon}</span>
                </a>
              </li>
            ))}
            <li>
              <CvDownloadLink className="group flex items-center justify-between border-b border-line py-3">
                <span className="min-w-0 break-words font-display text-2xl font-extrabold uppercase tracking-tight transition-colors group-hover:text-accent">
                  {u.saveCv}
                </span>
                <span className="text-accent">↗</span>
              </CvDownloadLink>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

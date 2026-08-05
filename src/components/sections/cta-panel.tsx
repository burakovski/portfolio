"use client";

import Image from "next/image";
import { ContactHeadlineDistort } from "@/components/contact-headline-distort";
import { useLocale } from "@/components/locale-provider";
import { site } from "@/content/site";
import { ui } from "@/content/ui";

export function CtaPanel() {
  const { locale } = useLocale();
  const u = ui[locale];

  return (
    <section id="contact" className="panel noise relative bg-ink text-snow">
      <div className="absolute inset-0 opacity-35">
        <Image
          src="/media/placeholders/texture-dark-grain.webp"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>
      <div className="relative z-[2] flex min-h-dvh flex-col items-center justify-center px-4 py-24 text-center md:px-8">
        <p className="eyebrow mb-6">{u.ctaEyebrow}</p>
        <ContactHeadlineDistort className="mega flex max-w-full flex-wrap justify-center gap-x-[0.22em] text-center text-[clamp(1.05rem,5.4vw,4.25rem)]">
          <span className="whitespace-nowrap">{u.ctaOpen}</span>
          <span className="accent whitespace-nowrap">{u.ctaOffers}</span>
        </ContactHeadlineDistort>
        <p className="mt-6 max-w-lg text-sm leading-relaxed text-snow/75">
          {u.ctaBodyHome}
        </p>
        <div className="relative z-10 mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href={site.telegram}
            target="_blank"
            rel="noreferrer"
            className="btn-cta"
          >
            Telegram · @{site.telegram.split("/").pop()}
          </a>
          <a href={`mailto:${site.email}`} className="btn-ghost text-snow">
            {site.email}
          </a>
        </div>
        <p className="mt-16 text-[0.62rem] tracking-[0.18em] uppercase text-mute">
          © {new Date().getFullYear()} {site.nameEn}
        </p>
      </div>
    </section>
  );
}

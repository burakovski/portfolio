"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { useLocale } from "@/components/locale-provider";
import { ui } from "@/content/ui";
import {
  mountPermanentLiquid,
  type LiquidHost,
} from "@/lib/liquid-host";
import { useHideLogoOnTitleOverlap } from "@/lib/use-hide-logo-on-title-overlap";

import { CASE_ENTER_KEY, clearCaseCoverEnter } from "@/lib/case-enter";

export { CASE_ENTER_KEY };

export type CaseHeroResult = {
  title: string;
  lead: string;
  items: readonly string[];
};

export type { LiquidHost };

type Props = {
  slug: string;
  cover: string;
  coverTitle: string;
  coverHeadline: string;
  summary: string;
  client: string;
  role: string;
  categoryLabel: string;
  domain: string;
  logo: string;
  logoClassName: string;
  enterFromCover?: boolean;
  resultBrief?: CaseHeroResult;
};

/** Media + title/logo: один слой каждый, permanent liquid. */
export function CaseHero({
  slug,
  cover,
  coverTitle,
  coverHeadline,
  summary,
  client,
  role,
  categoryLabel,
  domain,
  logo,
  logoClassName,
  enterFromCover = false,
  resultBrief,
}: Props) {
  const { locale } = useLocale();
  const u = ui[locale];
  const mediaRef = useRef<HTMLDivElement>(null);
  const chromeRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const logoRef = useRef<HTMLImageElement>(null);
  const hideLogo = useHideLogoOnTitleOverlap(titleRef, logoRef, [
    slug,
    coverTitle,
    logo,
    logoClassName,
  ]);

  useEffect(() => {
    if (!enterFromCover) return;
    window.history.replaceState(null, "", `/cases/${slug}`);
    clearCaseCoverEnter();
  }, [enterFromCover, slug]);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cleanups: Array<() => void> = [];
    for (const el of [mediaRef.current, chromeRef.current]) {
      if (el) cleanups.push(mountPermanentLiquid(el as LiquidHost));
    }
    return () => {
      for (const c of cleanups) c();
    };
  }, []);

  const rise = enterFromCover
    ? "case-hero__cover case-hero__cover--rise"
    : "case-hero__cover";

  return (
    <section
      data-case-hero-cursor
      className="case-hero relative min-h-dvh overflow-hidden bg-ink text-snow"
    >
      <div
        className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${rise}`}
      >
        <div
          ref={mediaRef}
          data-case-hero-distort
          className="absolute inset-0"
          style={{ transform: "translateZ(0)" }}
        >
          <Image
            src={cover}
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-ink/20"
          />
          <div
            aria-hidden
            className="case-hero__crumb-shade pointer-events-none absolute top-0 left-0"
          />
          <div
            aria-hidden
            className="cases-showcase__text-shade pointer-events-none absolute inset-y-0 right-0 hidden md:block"
          />
        </div>
      </div>

      <div
        ref={chromeRef}
        data-case-hero-distort
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{ transform: "translateZ(0)" }}
      >
        <h1
          ref={titleRef}
          className="cases-showcase__cover-title absolute bottom-5 left-4 max-w-[70%] font-display font-extrabold uppercase leading-[0.85] tracking-tight md:bottom-8 md:left-8 lg:left-10"
        >
          {coverTitle}
        </h1>
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            ref={logoRef}
            src={logo}
            alt=""
            aria-hidden={hideLogo}
            className={`absolute right-5 bottom-5 w-auto md:right-8 md:bottom-8 lg:right-10 ${logoClassName}${hideLogo ? " invisible" : ""}`}
          />
        ) : null}
      </div>

      <nav
        className={
          enterFromCover
            ? "case-hero__crumbs case-hero__crumbs--in absolute top-24 right-5 left-5 z-20 md:top-28 md:right-8 md:left-8 lg:right-10 lg:left-10"
            : "case-hero__crumbs absolute top-24 right-5 left-5 z-20 md:top-28 md:right-8 md:left-8 lg:right-10 lg:left-10"
        }
        aria-label={u.breadcrumbs}
      >
        <p className="eyebrow">
          <Link href="/" className="crumb-link">
            {u.home}
          </Link>
          {" · "}
          <Link href="/#cases" className="crumb-link">
            {u.cases}
          </Link>
          {" · "}
          <span className="text-snow/55">{coverTitle}</span>
        </p>
      </nav>

      {/* Positions match showcase chrome — stay put on cover→case */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="absolute top-[18%] right-5 hidden w-[min(22rem,32vw)] md:right-8 md:block lg:right-10">
          <p className="font-display text-[clamp(1.1rem,1.8vw,1.75rem)] font-extrabold uppercase leading-[1.05] tracking-tight">
            {coverHeadline}
          </p>
          <p className="mt-4 text-[0.68rem] leading-relaxed font-medium tracking-[0.06em] uppercase text-snow/85">
            {summary}
          </p>
          <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 text-[0.62rem] font-semibold tracking-[0.14em] uppercase">
            <dt className="text-snow/45">{u.client}</dt>
            <dd>{client}</dd>
            <dt className="text-snow/45">{u.role}</dt>
            <dd>{role}</dd>
            <dt className="text-snow/45">{u.type}</dt>
            <dd>{categoryLabel}</dd>
            <dt className="text-snow/45">{u.domain}</dt>
            <dd>{domain}</dd>
          </dl>

          {resultBrief ? (
            <div
              className={
                enterFromCover
                  ? "case-hero__result case-hero__result--enter mt-8 border-t border-snow/15 pt-6"
                  : "mt-8 border-t border-snow/15 pt-6"
              }
            >
              <p className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-accent">
                {resultBrief.title}
              </p>
              <p className="mt-3 font-sans text-[0.8rem] leading-relaxed text-snow/80">
                {resultBrief.lead}
              </p>
              <ul className="mt-4 space-y-0 divide-y divide-snow/12 border-y border-snow/12">
                {resultBrief.items.map((item, i) => (
                  <li key={item} className="flex items-start gap-3 py-3">
                    <span
                      className="mt-0.5 font-display text-[0.7rem] font-extrabold tabular-nums text-accent"
                      aria-hidden
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-sans text-[0.8rem] leading-snug text-snow/90">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="absolute right-4 bottom-24 max-w-[11rem] md:hidden">
          <p className="font-display text-sm font-extrabold uppercase leading-tight tracking-tight">
            {coverHeadline}
          </p>
          <p className="mt-2 line-clamp-4 text-[0.58rem] leading-snug tracking-[0.04em] uppercase text-snow/80">
            {summary}
          </p>
        </div>
      </div>
    </section>
  );
}

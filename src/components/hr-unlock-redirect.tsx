"use client";

import { useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import {
  defaultHrLandingHref,
  resolveHrLandingHref,
  setHrAccessCookieClient,
  setHrLocaleClient,
  type HrUnlockVariant,
} from "@/lib/hr-unlock";
import { site } from "@/content/site";

type Props = {
  variant?: HrUnlockVariant;
};

/** Sets HR cookie (+ locale for EU) and redirects. Page HTML still exposes OG to crawlers. */
export function HrUnlockRedirect({ variant = "default" }: Props) {
  const searchParams = useSearchParams();
  const fallback = useMemo(
    () => defaultHrLandingHref(site.url, variant),
    [variant],
  );

  useEffect(() => {
    setHrAccessCookieClient();
    if (variant === "eu") {
      setHrLocaleClient("en");
    }
    const href = resolveHrLandingHref({
      origin: window.location.origin,
      nextParam: searchParams.get("next"),
      referrer: document.referrer,
      variant,
    });
    window.location.replace(href);
  }, [searchParams, variant]);

  const copy =
    variant === "eu"
      ? {
          title: "Opening portfolio…",
          link: "Continue to site",
        }
      : {
          title: "Открываю портфолио…",
          link: "Перейти на сайт",
        };

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-ink px-6 text-center text-snow">
      <p className="font-display text-lg font-extrabold uppercase tracking-tight">
        {copy.title}
      </p>
      <a href={fallback} className="text-sm text-accent underline underline-offset-4">
        {copy.link}
      </a>
    </main>
  );
}

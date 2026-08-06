"use client";

import { useEffect, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import {
  defaultHrLandingHref,
  resolveHrLandingHref,
  setHrAccessCookieClient,
} from "@/lib/hr-unlock";
import { site } from "@/content/site";

/** Sets HR cookie and redirects. Page HTML above this still exposes OG to crawlers. */
export function HrUnlockRedirect() {
  const searchParams = useSearchParams();
  const fallback = useMemo(() => defaultHrLandingHref(site.url), []);

  useEffect(() => {
    setHrAccessCookieClient();
    const href = resolveHrLandingHref({
      origin: window.location.origin,
      nextParam: searchParams.get("next"),
      referrer: document.referrer,
    });
    window.location.replace(href);
  }, [searchParams]);

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-ink px-6 text-center text-snow">
      <p className="font-display text-lg font-extrabold uppercase tracking-tight">
        Открываю портфолио…
      </p>
      <a href={fallback} className="text-sm text-accent underline underline-offset-4">
        Перейти на сайт
      </a>
    </main>
  );
}

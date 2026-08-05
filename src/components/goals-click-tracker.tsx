"use client";

import { useEffect } from "react";
import { site } from "@/content/site";
import {
  trackCvDownload,
  trackEmailClick,
  trackTelegramClick,
} from "@/lib/analytics";

function isPortfolioTelegram(href: string) {
  return (
    href === site.telegram ||
    href.startsWith(`${site.telegram}?`) ||
    href.includes("t.me/siarheiburakouski")
  );
}

function isCvHref(href: string) {
  return href.includes("/cv/") && href.toLowerCase().endsWith(".pdf");
}

/** Delegate clicks → Metrika/GA goals (telegram, CV, mailto). */
export function GoalsClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!anchor) return;

      const href = anchor.href || anchor.getAttribute("href") || "";
      if (!href) return;

      if (href.startsWith("mailto:")) {
        trackEmailClick();
        return;
      }
      if (isPortfolioTelegram(href)) {
        trackTelegramClick();
        return;
      }
      if (isCvHref(href)) {
        trackCvDownload();
      }
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}

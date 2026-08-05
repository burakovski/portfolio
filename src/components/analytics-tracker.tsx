"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { trackPageView } from "@/lib/analytics";

export function AnalyticsTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const isFirst = useRef(true);

  useEffect(() => {
    // First page_view comes from gtag('config') — skip duplicate on mount.
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    const search = searchParams?.toString();
    const path = search ? `${pathname}?${search}` : pathname;
    trackPageView(path, document.title);
  }, [pathname, searchParams]);

  return null;
}

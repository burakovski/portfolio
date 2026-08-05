"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * `key={pathname}` restarts enter CSS on every client navigation.
 * Cover→case (`?enter=1`) stays instant for the liquid handoff.
 */
export default function Template({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const fromCover =
    typeof window !== "undefined" &&
    pathname.startsWith("/cases/") &&
    new URLSearchParams(window.location.search).get("enter") === "1";

  return (
    <div
      key={pathname}
      className={fromCover ? "page-shell" : "page-shell page-shell--enter"}
      suppressHydrationWarning
    >
      {children}
    </div>
  );
}

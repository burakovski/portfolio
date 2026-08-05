"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { trackHrUnlock } from "@/lib/analytics";

const SESSION_KEY = "hr_unlock_tracked";

/** Fire once after /hr redirect lands with utm_campaign=hr. */
export function HrUnlockTracker() {
  const searchParams = useSearchParams();
  const sent = useRef(false);

  useEffect(() => {
    if (sent.current) return;
    if (searchParams?.get("utm_campaign") !== "hr") return;
    if (typeof sessionStorage !== "undefined") {
      if (sessionStorage.getItem(SESSION_KEY) === "1") return;
      sessionStorage.setItem(SESSION_KEY, "1");
    }
    sent.current = true;
    trackHrUnlock();
  }, [searchParams]);

  return null;
}

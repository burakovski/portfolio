"use client";

import { useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { trackHrUnlock } from "@/lib/analytics";
import { HR_UTM } from "@/lib/hr-unlock";

const SESSION_PREFIX = "hr_unlock_tracked:";

/** Fire once after /hr or /hr/en redirect lands with matching utm_campaign. */
export function HrUnlockTracker() {
  const searchParams = useSearchParams();
  const sent = useRef(false);

  useEffect(() => {
    if (sent.current) return;
    const campaign = searchParams?.get("utm_campaign");
    if (campaign !== HR_UTM.default.utm_campaign && campaign !== HR_UTM.eu.utm_campaign) {
      return;
    }
    const method = campaign === HR_UTM.eu.utm_campaign ? "hr_link_eu" : "hr_link";
    const sessionKey = `${SESSION_PREFIX}${campaign}`;
    if (typeof sessionStorage !== "undefined") {
      if (sessionStorage.getItem(sessionKey) === "1") return;
      sessionStorage.setItem(sessionKey, "1");
    }
    sent.current = true;
    trackHrUnlock(method);
  }, [searchParams]);

  return null;
}

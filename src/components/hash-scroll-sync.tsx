"use client";

import { useEffect } from "react";
import { gotoPortfolioPanel } from "@/lib/goto-panel";

/** Maps hash links (#cases etc.) to horizontal panel scroll on desktop. */
export function HashScrollSync() {
  useEffect(() => {
    const scrollToHash = () => {
      const id = window.location.hash.replace("#", "");
      if (!id) return;
      if (!document.getElementById(id)) return;
      gotoPortfolioPanel(id);
    };

    scrollToHash();
    window.addEventListener("hashchange", scrollToHash);
    return () => window.removeEventListener("hashchange", scrollToHash);
  }, []);

  return null;
}

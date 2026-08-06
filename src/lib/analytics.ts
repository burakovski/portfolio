declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    ym?: (id: number, action: string, ...args: unknown[]) => void;
  }
}

type YmFn = ((id: number, action: string, ...args: unknown[]) => void) & {
  a?: IArguments[];
};

const gaId = process.env.NEXT_PUBLIC_GA_ID;
const ymId = process.env.NEXT_PUBLIC_YM_ID
  ? Number(process.env.NEXT_PUBLIC_YM_ID)
  : undefined;

/** Official gtag stub shape — queue until gtag.js loads. */
function ensureGtag(): ((...args: unknown[]) => void) | undefined {
  if (typeof window === "undefined") return undefined;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      window.dataLayer?.push(arguments);
    };
  }
  return window.gtag;
}

/** Queue until Metrika tag.js loads (same stub shape as official snippet). */
function ensureYm(): YmFn | undefined {
  if (typeof window === "undefined" || !ymId) return undefined;
  if (typeof window.ym !== "function") {
    const ym = function (this: YmFn) {
      // eslint-disable-next-line prefer-rest-params
      (ym.a = ym.a || []).push(arguments);
    } as YmFn;
    window.ym = ym;
  }
  return window.ym as YmFn;
}

export function trackPageView(path: string, title?: string) {
  if (gaId) {
    ensureGtag()?.("config", gaId, {
      page_path: path,
      page_title: title,
    });
  }

  if (ymId) {
    ensureYm()?.(ymId, "hit", path, { title });
  }
}

/** Metrika JS-goal / GA event identifiers. */
export const analyticsGoals = {
  telegramClick: "telegram_click",
  cvDownload: "cv_download",
  emailClick: "email_click",
  /** Fired after /hr or /hr/en unlock landing; see `method` param. */
  hrUnlock: "hr_unlock",
} as const;

export function trackEvent(
  eventName: string,
  params?: Record<string, unknown>,
) {
  if (gaId) {
    ensureGtag()?.("event", eventName, params);
  }

  if (ymId) {
    ensureYm()?.(ymId, "reachGoal", eventName, params);
  }
}

export function trackTelegramClick() {
  trackEvent(analyticsGoals.telegramClick);
}

export function trackCvDownload() {
  trackEvent(analyticsGoals.cvDownload);
}

export function trackEmailClick() {
  trackEvent(analyticsGoals.emailClick);
}

export function trackHrUnlock(method: "hr_link" | "hr_link_eu" = "hr_link") {
  trackEvent(analyticsGoals.hrUnlock, {
    method,
  });
}

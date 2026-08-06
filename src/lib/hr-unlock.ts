import { site } from "@/content/site";
import { HR_ACCESS_COOKIE } from "@/lib/hr-access-cookie";

/** Campaign so GA4/Metrika can separate /hr unlocks from organic visits. */
export const HR_UTM = {
  utm_source: "hr_link",
  utm_medium: "unlock",
  utm_campaign: "hr",
} as const;

export const HR_COOKIE_MAX_AGE = 60 * 60 * 24 * 30;

export function withHrAttribution(href: string): string {
  const target = new URL(href);
  for (const [key, value] of Object.entries(HR_UTM)) {
    if (!target.searchParams.has(key)) {
      target.searchParams.set(key, value);
    }
  }
  return target.href;
}

/** Default post-/hr landing (absolute). */
export function defaultHrLandingHref(origin: string = site.url as string): string {
  return withHrAttribution(new URL("/", origin).href);
}

/** Resolve redirect target in the browser after /hr unlock. */
export function resolveHrLandingHref(opts: {
  origin: string;
  nextParam: string | null;
  referrer: string;
}): string {
  const { origin, nextParam, referrer } = opts;
  const next = nextParam?.trim();

  if (next?.startsWith("/") && !next.startsWith("//")) {
    return withHrAttribution(new URL(next, origin).href);
  }

  if (referrer) {
    try {
      const ref = new URL(referrer);
      if (ref.origin === origin && !ref.pathname.includes("/hr")) {
        return withHrAttribution(ref.href);
      }
    } catch {
      /* ignore */
    }
  }

  return defaultHrLandingHref(origin);
}

/** Client-side cookie (httpOnly is false so Process gate can read it). */
export function setHrAccessCookieClient() {
  if (typeof document === "undefined") return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${HR_ACCESS_COOKIE}=1; Path=/; Max-Age=${HR_COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
}

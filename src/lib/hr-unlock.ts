import { site } from "@/content/site";
import { HR_ACCESS_COOKIE } from "@/lib/hr-access-cookie";

export type HrUnlockVariant = "default" | "eu";

/** Campaigns so GA4/Metrika can separate unlocks from organic + RU vs EU HR. */
export const HR_UTM = {
  default: {
    utm_source: "hr_link",
    utm_medium: "unlock",
    utm_campaign: "hr",
  },
  eu: {
    utm_source: "hr_link_eu",
    utm_medium: "unlock",
    utm_campaign: "hr_eu",
    utm_content: "europe_en",
  },
} as const satisfies Record<
  HrUnlockVariant,
  Record<string, string>
>;

export const HR_COOKIE_MAX_AGE = 60 * 60 * 24 * 30;

export const HR_LOCALE_STORAGE_KEY = "portfolio-locale";

export function withHrAttribution(
  href: string,
  variant: HrUnlockVariant = "default",
): string {
  const target = new URL(href);
  const utm = HR_UTM[variant];
  for (const [key, value] of Object.entries(utm)) {
    if (!target.searchParams.has(key)) {
      target.searchParams.set(key, value);
    }
  }
  return target.href;
}

/** Default post-/hr landing (absolute). */
export function defaultHrLandingHref(
  origin: string = site.url as string,
  variant: HrUnlockVariant = "default",
): string {
  return withHrAttribution(new URL("/", origin).href, variant);
}

/** Resolve redirect target in the browser after /hr unlock. */
export function resolveHrLandingHref(opts: {
  origin: string;
  nextParam: string | null;
  referrer: string;
  variant?: HrUnlockVariant;
}): string {
  const { origin, nextParam, referrer, variant = "default" } = opts;
  const next = nextParam?.trim();

  if (next?.startsWith("/") && !next.startsWith("//")) {
    return withHrAttribution(new URL(next, origin).href, variant);
  }

  if (referrer) {
    try {
      const ref = new URL(referrer);
      if (ref.origin === origin && !ref.pathname.includes("/hr")) {
        return withHrAttribution(ref.href, variant);
      }
    } catch {
      /* ignore */
    }
  }

  return defaultHrLandingHref(origin, variant);
}

/** Client-side cookie (httpOnly is false so Process gate can read it). */
export function setHrAccessCookieClient() {
  if (typeof document === "undefined") return;
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${HR_ACCESS_COOKIE}=1; Path=/; Max-Age=${HR_COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
}

/** Force site language for EU HR link (LocaleProvider reads this key). */
export function setHrLocaleClient(locale: "ru" | "en") {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(HR_LOCALE_STORAGE_KEY, locale);
  document.documentElement.lang = locale;
}

export const HR_UNLOCK_PATHS = {
  default: "/hr",
  eu: "/hr/en",
} as const;

export function hrUnlockPublicUrl(variant: HrUnlockVariant = "default"): string {
  return `${site.url}${HR_UNLOCK_PATHS[variant]}`;
}

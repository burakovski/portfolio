import { NextResponse } from "next/server";
import { site } from "@/content/site";
import { HR_ACCESS_COOKIE } from "@/lib/hr-access-cookie";

/** Campaign so GA4/Metrika can separate /hr unlocks from organic visits. */
export const HR_UTM = {
  utm_source: "hr_link",
  utm_medium: "unlock",
  utm_campaign: "hr",
} as const;

function requestOrigin(req: Request): string {
  try {
    return new URL(req.url).origin;
  } catch {
    return site.url;
  }
}

function withHrAttribution(href: string): string {
  const target = new URL(href);
  for (const [key, value] of Object.entries(HR_UTM)) {
    if (!target.searchParams.has(key)) {
      target.searchParams.set(key, value);
    }
  }
  return target.href;
}

/** Absolute same-origin URL only — relative strings 500 on Vercel. */
function safeRedirectHref(req: Request): string {
  const origin = requestOrigin(req);
  const url = new URL(req.url);
  const next = url.searchParams.get("next")?.trim();
  const referer = req.headers.get("referer");

  if (next?.startsWith("/") && !next.startsWith("//")) {
    return withHrAttribution(new URL(next, origin).href);
  }

  if (referer) {
    try {
      const ref = new URL(referer);
      if (ref.origin === origin && !ref.pathname.includes("/hr")) {
        return withHrAttribution(ref.href);
      }
    } catch {
      /* ignore */
    }
  }

  return withHrAttribution(new URL("/", origin).href);
}

export async function GET(req: Request) {
  const res = NextResponse.redirect(safeRedirectHref(req), 307);
  res.cookies.set(HR_ACCESS_COOKIE, "1", {
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    sameSite: "lax",
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
  });
  return res;
}

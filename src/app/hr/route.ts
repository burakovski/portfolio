import { NextResponse } from "next/server";
import { site } from "@/content/site";
import { HR_ACCESS_COOKIE } from "@/lib/hr-access-cookie";

function requestOrigin(req: Request): string {
  try {
    return new URL(req.url).origin;
  } catch {
    return site.url;
  }
}

/** Absolute same-origin URL only — relative strings 500 on Vercel. */
function safeRedirectHref(req: Request): string {
  const origin = requestOrigin(req);
  const url = new URL(req.url);
  const next = url.searchParams.get("next")?.trim();
  const referer = req.headers.get("referer");

  if (next?.startsWith("/") && !next.startsWith("//")) {
    return new URL(next, origin).href;
  }

  if (referer) {
    try {
      const ref = new URL(referer);
      if (ref.origin === origin && !ref.pathname.includes("/hr")) {
        return ref.href;
      }
    } catch {
      /* ignore */
    }
  }

  return new URL("/", origin).href;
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

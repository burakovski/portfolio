import { NextResponse } from "next/server";
import { HR_ACCESS_COOKIE } from "@/lib/hr-access-cookie";

function safeRedirectTarget(req: Request): URL {
  const url = new URL(req.url);
  const next = url.searchParams.get("next")?.trim();
  const referer = req.headers.get("referer");

  if (next?.startsWith("/") && !next.startsWith("//")) {
    return new URL(next, url.origin);
  }

  if (referer) {
    try {
      const ref = new URL(referer);
      if (ref.origin === url.origin && !ref.pathname.includes("/hr")) {
        return ref;
      }
    } catch {
      /* ignore bad referer */
    }
  }

  return new URL("/", url.origin);
}

export async function GET(req: Request) {
  const target = safeRedirectTarget(req);
  const res = NextResponse.redirect(target);
  res.cookies.set(HR_ACCESS_COOKIE, "1", {
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
    sameSite: "lax",
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
  });
  return res;
}

import { NextResponse } from "next/server";
import { HR_ACCESS_COOKIE } from "@/lib/hr-access-cookie";

export async function GET(req: Request) {
  const url = new URL(req.url);

  const next = url.searchParams.get("next");
  const referer = req.headers.get("referer");

  const redirectTo =
    (next && next.trim()) || (referer && !referer.includes("/hr") ? referer : "/");

  const res = NextResponse.redirect(redirectTo);
  res.cookies.set(HR_ACCESS_COOKIE, "1", {
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
    sameSite: "lax",
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
  });

  return res;
}


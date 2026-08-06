import type { NextConfig } from "next";

/** Soft CSP for Next on Vercel — allow GA4 + Yandex Metrika. */
const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  "style-src 'self' 'unsafe-inline'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://mc.yandex.ru https://mc.yandex.com https://yastatic.net",
  "connect-src 'self' https:",
  "frame-src https://mc.yandex.ru https://mc.yandex.com",
  "child-src https://mc.yandex.ru https://mc.yandex.com blob:",
  "worker-src 'self' blob:",
  "media-src 'self' blob:",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // CORP same-origin on ALL paths breaks Telegram/social OG embeds of /og.png
  // (ERR_BLOCKED_BY_RESPONSE). Apply only to app HTML, not public share assets.
];

const corpSameOrigin = {
  key: "Cross-Origin-Resource-Policy",
  value: "same-origin",
} as const;

const corpCrossOrigin = {
  key: "Cross-Origin-Resource-Policy",
  value: "cross-origin",
} as const;

const nextConfig: NextConfig = {
  experimental: {
    externalDir: true,
  },
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/og.png",
        headers: [corpCrossOrigin],
      },
      {
        source: "/apple-touch-icon.png",
        headers: [corpCrossOrigin],
      },
      {
        source: "/favicon.ico",
        headers: [corpCrossOrigin],
      },
      // Documents / app routes keep CORP; static share images above override.
      {
        source: "/",
        headers: [corpSameOrigin],
      },
      {
        source: "/hr",
        headers: [corpSameOrigin],
      },
      {
        source: "/hr/en",
        headers: [corpSameOrigin],
      },
      {
        source: "/about",
        headers: [corpSameOrigin],
      },
      {
        source: "/cases/:path*",
        headers: [corpSameOrigin],
      },
    ];
  },
};

export default nextConfig;

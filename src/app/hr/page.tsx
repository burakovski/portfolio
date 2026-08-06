import type { Metadata } from "next";
import { Suspense } from "react";
import { HrUnlockRedirect } from "@/components/hr-unlock-redirect";
import { site, siteMeta } from "@/content/site";
import { defaultHrLandingHref } from "@/lib/hr-unlock";

const hrUrl = `${site.url}/hr`;
const landing = defaultHrLandingHref(site.url);

/**
 * HTML 200 with Open Graph — Telegram follows /hr 307 and scrapes `/`,
 * but hh.ru / weak crawlers often only read the first URL. Pure redirects
 * have no meta tags, so previews fail there.
 */
export const metadata: Metadata = {
  title: siteMeta.title,
  description: siteMeta.description,
  alternates: { canonical: site.url },
  openGraph: {
    title: siteMeta.title,
    description: siteMeta.description,
    url: hrUrl,
    siteName: site.name,
    images: [
      {
        url: "/og.png?v=2",
        width: 2400,
        height: 1260,
        alt: siteMeta.title,
      },
    ],
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteMeta.title,
    description: siteMeta.description,
    images: ["/og.png?v=2"],
  },
};

export default function HrPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-dvh items-center justify-center bg-ink text-snow">
          <a href={landing} className="text-accent underline underline-offset-4">
            Перейти на сайт
          </a>
        </main>
      }
    >
      <HrUnlockRedirect />
    </Suspense>
  );
}

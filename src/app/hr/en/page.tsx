import type { Metadata } from "next";
import { Suspense } from "react";
import { HrUnlockRedirect } from "@/components/hr-unlock-redirect";
import { site } from "@/content/site";
import { defaultHrLandingHref, hrUnlockPublicUrl } from "@/lib/hr-unlock";

const hrUrl = hrUnlockPublicUrl("eu");
const landing = defaultHrLandingHref(site.url, "eu");

const titleEn = "Siarhei Burakouski — Senior Product Designer";
const descriptionEn =
  "30+ E2E and 0→1 cases in CRM, FinTech, and SaaS — systems thinking, AI, and design systems. Cases inside.";

/**
 * EU HR unlock: full access cookie + English locale + distinct UTM (hr_eu).
 * HTML 200 with OG for crawlers that don't follow client redirect.
 */
export const metadata: Metadata = {
  title: titleEn,
  description: descriptionEn,
  alternates: { canonical: site.url },
  openGraph: {
    title: titleEn,
    description: descriptionEn,
    url: hrUrl,
    siteName: site.nameEn,
    images: [
      {
        url: "/og.png?v=2",
        width: 2400,
        height: 1260,
        alt: titleEn,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: titleEn,
    description: descriptionEn,
    images: ["/og.png?v=2"],
  },
};

export default function HrEnPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-dvh items-center justify-center bg-ink text-snow">
          <a href={landing} className="text-accent underline underline-offset-4">
            Continue to site
          </a>
        </main>
      }
    >
      <HrUnlockRedirect variant="eu" />
    </Suspense>
  );
}

import type { Metadata } from "next";
import { Suspense } from "react";
import { Manrope, Unbounded } from "next/font/google";
import { AnalyticsTracker } from "@/components/analytics-tracker";
import { GoalsClickTracker } from "@/components/goals-click-tracker";
import { GoogleAnalytics } from "@/components/google-analytics";
import { HrUnlockTracker } from "@/components/hr-unlock-tracker";
import { LocaleProvider } from "@/components/locale-provider";
import { SiteNav } from "@/components/site-nav";
import { SmoothCursor } from "@/components/smooth-cursor";
import { YandexMetrika } from "@/components/yandex-metrika";
import { site, siteMeta } from "@/content/site";
import "./globals.css";

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const yandexVerification = process.env.NEXT_PUBLIC_YANDEX_VERIFICATION;

const display = Unbounded({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["600", "700", "800", "900"],
  display: "swap",
  adjustFontFallback: true,
  preload: true,
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  adjustFontFallback: true,
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: siteMeta.title,
    template: `%s · ${site.name}`,
  },
  description: siteMeta.description,
  openGraph: {
    title: siteMeta.title,
    description: siteMeta.description,
    url: site.url,
    siteName: site.name,
    images: [
      {
        // ?v= busts Telegram/social preview cache after CORP fix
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
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo/mark-accent.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  ...(googleVerification || yandexVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(yandexVerification ? { yandex: yandexVerification } : {}),
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: `${site.nameEn} — Product Designer`,
        inLanguage: ["ru", "en"],
      },
      {
        "@type": "Person",
        "@id": `${site.url}/#person`,
        name: site.nameEn,
        alternateName: site.name,
        url: site.url,
        jobTitle: "Product Designer",
        email: site.email,
        sameAs: [site.telegram, site.linkedin, site.behance, site.dribbble],
      },
    ],
  };

  return (
    <html
      lang="ru"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink text-snow">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <GoogleAnalytics />
        <YandexMetrika />
        <Suspense fallback={null}>
          <AnalyticsTracker />
          <HrUnlockTracker />
        </Suspense>
        <GoalsClickTracker />
        <LocaleProvider>
          <SiteNav />
          {children}
          <SmoothCursor />
        </LocaleProvider>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Manrope, Unbounded } from "next/font/google";
import { LocaleProvider } from "@/components/locale-provider";
import { PageTransition } from "@/components/page-transition";
import { SiteNav } from "@/components/site-nav";
import { SmoothCursor } from "@/components/smooth-cursor";
import { site } from "@/content/site";
import "./globals.css";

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
  title: "Siarhei Burakouski — Product Designer",
  description:
    "Senior Product Designer · B2B SaaS, FinTech, CRM, AI. E2E and 0→1 case studies.",
  openGraph: {
    title: "Siarhei Burakouski — Product Designer",
    description:
      "Senior Product Designer · B2B SaaS, FinTech, CRM, AI. E2E and 0→1 case studies.",
    url: site.url,
    siteName: site.nameEn,
    images: [
      {
        url: "/og.png",
        width: 2400,
        height: 1260,
        alt: `${site.nameEn} — Product Designer · Mentor · Shipper`,
      },
    ],
    locale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Siarhei Burakouski — Product Designer",
    description:
      "Senior Product Designer · B2B SaaS, FinTech, CRM, AI. E2E and 0→1 case studies.",
    images: ["/og.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo/mark-accent.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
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
        <LocaleProvider>
          <SiteNav />
          <PageTransition>{children}</PageTransition>
          <SmoothCursor />
        </LocaleProvider>
      </body>
    </html>
  );
}

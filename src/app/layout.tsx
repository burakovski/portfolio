import type { Metadata } from "next";
import { Manrope, Unbounded } from "next/font/google";
import { PageTransition } from "@/components/page-transition";
import { SiteNav } from "@/components/site-nav";
import { SmoothCursor } from "@/components/smooth-cursor";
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
  title: "Siarhei Burakouski — Product Designer",
  description:
    "Senior Product Designer · B2B SaaS, FinTech, CRM, AI. E2E и 0→1 кейсы.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink text-snow">
        <SiteNav />
        <PageTransition>{children}</PageTransition>
        <SmoothCursor />
      </body>
    </html>
  );
}

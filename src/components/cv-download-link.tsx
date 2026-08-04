"use client";

import type { ReactNode } from "react";
import { useLocale } from "@/components/locale-provider";
import { navChrome } from "@/content/site";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  children?: ReactNode;
  onClick?: () => void;
};

export function CvDownloadLink({ className, children, onClick }: Props) {
  const { locale, cvHref } = useLocale();
  const label = children ?? navChrome[locale].downloadCv;
  const fileName =
    locale === "en"
      ? "cv-eng-product-designer-siarhei-burakouski.pdf"
      : "cv-ru-product-designer-siarhei-burakouski.pdf";

  return (
    <a
      href={cvHref}
      download={fileName}
      onClick={onClick}
      className={cn(className)}
    >
      {label}
    </a>
  );
}

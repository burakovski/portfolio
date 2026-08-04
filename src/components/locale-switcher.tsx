"use client";

import { useLocale } from "@/components/locale-provider";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  /** Крупнее в fullscreen mobile menu */
  size?: "nav" | "menu";
};

export function LocaleSwitcher({ className, size = "nav" }: Props) {
  const { locale, setLocale } = useLocale();

  const toggle = () => setLocale(locale === "ru" ? "en" : "ru");

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={locale === "ru" ? "Switch to English" : "Переключить на русский"}
      className={cn(
        "inline-flex items-center uppercase transition-colors",
        size === "nav"
          ? "gap-1.5 text-[0.65rem] font-bold tracking-[0.18em]"
          : "gap-3 font-display text-xl font-extrabold tracking-tight",
        className,
      )}
    >
      <span
        className={
          locale === "en"
            ? "text-accent"
            : size === "nav"
              ? "text-snow/35"
              : "text-snow/40"
        }
      >
        EN
      </span>
      <span
        aria-hidden
        className={size === "nav" ? "text-snow/25" : "text-snow/30"}
      >
        /
      </span>
      <span
        className={
          locale === "ru"
            ? "text-accent"
            : size === "nav"
              ? "text-snow/35"
              : "text-snow/40"
        }
      >
        RU
      </span>
    </button>
  );
}

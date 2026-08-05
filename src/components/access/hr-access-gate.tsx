"use client";

import { Children, ReactNode } from "react";
import { useLocale } from "@/components/locale-provider";
import { site } from "@/content/site";
import { useHrAccess } from "@/lib/hr-access";

export function HrAccessGate({
  children,
  lockedTitle,
}: {
  children: ReactNode;
  lockedTitle?: string;
}) {
  const { locale } = useLocale();
  const access = useHrAccess();

  if (access) return <>{children}</>;

  const arr = Children.toArray(children);
  const nextSection = arr[0] ?? null;

  if (!nextSection) return null;

  return (
    <div className="relative">
      <div className="pointer-events-none">{nextSection}</div>

      {/* Fade overlay for only the next section */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/0 via-ink/100 to-ink/100"
      />

      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="relative z-[2] max-w-xl rounded border border-line-dark bg-ink/70 p-6 text-snow backdrop-blur">
          <h2 className="font-display text-[clamp(1.25rem,3.2vw,2rem)] font-extrabold uppercase tracking-tight">
            {lockedTitle ??
              (locale === "en"
                ? "The full version of the case is available on request"
                : "Полная версия кейса с решениями, метриками и выводами доступна по запросу")}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-snow/75">
            {locale === "en"
              ? "Write me on Telegram — I'll send a link with full access"
              : "Напишите в Telegram — пришлю ссылку с полным доступом"}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a
              href={site.telegram}
              target="_blank"
              rel="noreferrer"
              className="btn-cta inline-flex"
            >
              Написать в Telegram ↗
            </a>
            <a
              href={`mailto:${site.email}`}
              className="btn-ghost text-snow inline-flex"
            >
              Написать на почту
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}


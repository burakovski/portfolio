"use client";

import { useLocale } from "@/components/locale-provider";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function RequestAccessModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { locale } = useLocale();

  if (!open) return null;

  const copy =
    locale === "en"
      ? {
          title: "Access is limited",
          lead: "Write me on Telegram or by email — I'll send a link with full access to cases and process artifacts",
          telegramBtn: "write in telegram",
          emailBtn: "write on email",
          close: "Close",
        }
      : {
          title: "Доступ ограничен",
          lead: "Напишите мне в Telegram или на почту — пришлю ссылку с полным доступом к кейсам и артефактам процесса",
          telegramBtn: "написать в telegram",
          emailBtn: "написать на почту",
          close: "Закрыть",
        };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/70 p-4"
      role="dialog"
      aria-modal="true"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={cn(
          "w-full max-w-md rounded border border-line bg-paper p-6 text-ink",
          "shadow-[0_25px_80px_rgba(0,0,0,0.45)]",
        )}
      >
        <h3 className="font-display text-xl font-extrabold uppercase tracking-tight">
          {copy.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-ink/70">{copy.lead}</p>

        <div className="mt-6 flex flex-col gap-3">
          <a
            href={site.telegram}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost text-ink inline-flex w-full justify-center"
          >
            {copy.telegramBtn} ↗
          </a>
          <a
            href={`mailto:${site.email}`}
            className="btn-cta inline-flex w-full justify-center"
          >
            {copy.emailBtn} ↗
          </a>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded border border-line py-2 text-sm font-semibold text-ink/70 transition-colors hover:border-accent hover:text-ink"
        >
          {copy.close}
        </button>
      </div>
    </div>
  );
}


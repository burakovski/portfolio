"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  mountPermanentLiquid,
  type LiquidHost,
} from "@/lib/liquid-host";

type CursorMode = "scroll" | "magnify";

type Props = {
  src: string;
  alt: string;
  caption?: string;
  mode?: "bleed" | "inset" | "wide";
  /** scroll = liquid + «скроль вниз»; magnify = лупа того же размера */
  cursor?: CursorMode;
  /** Растянуть на высоту родителя (object-cover) */
  fillHeight?: boolean;
};

/**
 * Кадр кейса. cursor=scroll — permanent liquid для SmoothCursor.
 */
export function CaseShot({
  src,
  alt,
  caption,
  mode = "bleed",
  cursor,
  fillHeight = false,
}: Props) {
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cursor !== "scroll") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = mediaRef.current as LiquidHost | null;
    if (!el) return;
    return mountPermanentLiquid(el);
  }, [cursor]);

  const wrap =
    mode === "bleed"
      ? fillHeight
        ? "h-full w-full"
        : "w-full"
      : mode === "wide"
        ? "mx-auto w-full max-w-[1680px] px-4 md:px-8 lg:px-10"
        : "mx-auto w-full max-w-4xl px-4 md:px-8";

  return (
    <figure
      className={wrap}
      data-case-scroll-cursor={cursor === "scroll" ? "true" : undefined}
      data-case-magnify-cursor={cursor === "magnify" ? "true" : undefined}
    >
      <div
        ref={mediaRef}
        data-case-shot-distort={cursor === "scroll" ? "true" : undefined}
        className={
          fillHeight
            ? "relative h-full min-h-[16rem] overflow-hidden bg-ink"
            : mode === "bleed"
              ? "overflow-hidden bg-ink"
              : "overflow-hidden bg-ink shadow-[0_20px_60px_rgba(5,5,5,0.25)]"
        }
        style={cursor === "scroll" ? { transform: "translateZ(0)" } : undefined}
      >
        {fillHeight ? (
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
            data-case-magnify-src={cursor === "magnify" ? "true" : undefined}
          />
        ) : (
          <Image
            src={src}
            alt={alt}
            width={1920}
            height={1200}
            className="h-auto w-full"
            sizes="100vw"
            data-case-magnify-src={cursor === "magnify" ? "true" : undefined}
          />
        )}
      </div>
      {caption ? (
        <figcaption className="mt-3 px-4 text-center text-[0.65rem] font-semibold tracking-[0.16em] uppercase text-ink/45 md:px-0">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

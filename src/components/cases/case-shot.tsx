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
  /** Фон под медиа: ink (default) или paper */
  surface?: "ink" | "paper";
  /** Poster for video src (defaults to .webp sibling) */
  poster?: string;
};

const VIDEO_RE = /\.(mp4|webm|ogg)($|\?)/i;
const PLAY_RATIO = 0.8;

function isVideoSrc(src: string) {
  return VIDEO_RE.test(src);
}

function defaultPoster(src: string) {
  return src.replace(VIDEO_RE, ".webp");
}

/**
 * Кадр кейса. cursor=scroll — permanent liquid для SmoothCursor.
 * Video: plays only when ≥80% of the frame is in view.
 */
export function CaseShot({
  src,
  alt,
  caption,
  mode = "bleed",
  cursor,
  fillHeight = false,
  surface = "ink",
  poster,
}: Props) {
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const video = isVideoSrc(src);

  useEffect(() => {
    if (cursor !== "scroll") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = mediaRef.current as LiquidHost | null;
    if (!el) return;
    return mountPermanentLiquid(el);
  }, [cursor]);

  useEffect(() => {
    if (!video) return;
    const el = videoRef.current;
    if (!el) return;

    let playedOnce = false;

    const sync = (ratio: number) => {
      if (ratio >= PLAY_RATIO) {
        if (playedOnce) return;
        playedOnce = true;
        void el.play().catch(() => {
          playedOnce = false;
        });
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;
        sync(entry.intersectionRatio);
      },
      { threshold: [0, PLAY_RATIO, 1] },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.pause();
    };
  }, [video, src]);

  const wrap =
    mode === "bleed"
      ? fillHeight
        ? "h-full w-full"
        : "w-full"
      : mode === "wide"
        ? "mx-auto w-full max-w-[1680px] px-4 md:px-8 lg:px-10"
        : "mx-auto w-full max-w-4xl px-4 md:px-8";

  const bg = surface === "paper" ? "bg-paper" : "bg-ink";
  const videoPoster = poster ?? (video ? defaultPoster(src) : undefined);

  return (
    <figure
      className={wrap}
      data-case-scroll-cursor={cursor === "scroll" ? "true" : undefined}
      data-case-magnify-cursor={cursor === "magnify" ? "true" : undefined}
    >
      {/*
        Фон снаружи distort-слоя: SVG liquid filter иначе «пробивает» дырки
        до родительского bg-paper при наведении.
      */}
      <div className={fillHeight ? `relative h-full min-h-[16rem] ${bg}` : bg}>
        <div
          ref={mediaRef}
          data-case-shot-distort={cursor === "scroll" ? "true" : undefined}
          className={
            fillHeight
              ? "absolute inset-0 overflow-hidden"
              : mode === "bleed"
                ? "overflow-hidden"
                : "overflow-hidden shadow-[0_20px_60px_rgba(5,5,5,0.25)]"
          }
          style={cursor === "scroll" ? { transform: "translateZ(0)" } : undefined}
        >
          {video ? (
            <video
              ref={videoRef}
              src={src}
              poster={videoPoster}
              aria-label={alt}
              className={
                fillHeight
                  ? "h-full w-full object-cover"
                  : "h-auto w-full"
              }
              muted
              playsInline
              preload="metadata"
              data-case-magnify-src={cursor === "magnify" ? "true" : undefined}
            />
          ) : fillHeight ? (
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
      </div>
      {caption ? (
        <figcaption className="mt-3 px-4 text-center text-[0.65rem] font-semibold tracking-[0.16em] uppercase text-ink/45 md:px-0">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

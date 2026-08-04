"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { LiquidDistort } from "liquid-distort";

type Props = {
  children: ReactNode;
  className?: string;
};

/**
 * Liquid на заголовке social: filter всегда на элементе,
 * чтобы не прыгала высота при наведении (create/destroy в SmoothCursor).
 */
export function SocialHeadlineDistort({ children, className }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const effect = new LiquidDistort(el, {
      radius: (Math.round(96 * 2.2) / 2) * 1.5,
      strength: 100,
      mode: "swirl",
      shape: "circle",
      falloff: "linear",
      trigger: "always",
      spring: false,
      follow: 0.96,
      decay: 0,
      velocityBoost: 0,
      resolution: 0.35,
      tail: 0,
    });

    return () => effect.destroy();
  }, []);

  return (
    <h2
      ref={ref}
      data-social-distort
      className={className}
      style={{ transform: "translateZ(0)" }}
    >
      {children}
    </h2>
  );
}

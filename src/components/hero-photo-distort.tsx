"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { LiquidDistort } from "liquid-distort";

type Props = {
  children: ReactNode;
  className?: string;
};

/**
 * Локальный liquid-warp под курсором (как на wonjyou) — только внутри фото.
 */
export function HeroPhotoDistort({ children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const effect = new LiquidDistort(el, {
      radius: 110 * 1.5,
      strength: 55 * 1.5,
      mode: "swirl",
      shape: "circle",
      falloff: "linear",
      trigger: "hover",
      spring: false,
      follow: 0.88,
      decay: 0.35,
      velocityBoost: 0,
      resolution: 0.35,
      tail: 0,
    });

    return () => effect.destroy();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

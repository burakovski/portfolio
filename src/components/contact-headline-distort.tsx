"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  mountPermanentLiquid,
  type LiquidHost,
} from "@/lib/liquid-host";

type Props = {
  children: ReactNode;
  className?: string;
};

/** Liquid только на h2 контакта — не на всю секцию. */
export function ContactHeadlineDistort({ children, className }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current as LiquidHost | null;
    if (!el) return;
    return mountPermanentLiquid(el);
  }, []);

  return (
    <h2
      ref={ref}
      data-contact-distort
      className={className}
      style={{ transform: "translateZ(0)" }}
    >
      {children}
    </h2>
  );
}

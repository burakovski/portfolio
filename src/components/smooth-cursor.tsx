"use client";

import { useEffect, useRef } from "react";
import { useLocale } from "@/components/locale-provider";
import { ui } from "@/content/ui";
import {
  LIQUID_RADIUS,
  LIQUID_STRENGTH,
  queryLiquidHosts,
  setHostsLiquid,
  type LiquidHost,
} from "@/lib/liquid-host";

const SIZE_SM = 24;
const SIZE_LG = Math.round(96 * 2.2);
const RADIUS_PAD = 1.5;
const LERP_SM = 0.14;
const LERP_LG = 0.055;
const MORPH_SPEED = 0.1;
const MAGNIFY_ZOOM = 2.25;

type MorphKind = "none" | "cases" | "contact" | "scroll" | "magnify";
type LiquidZone = "none" | "cases" | "case-hero" | "shot" | "contact";

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function hit(el: HTMLElement | null, x: number, y: number) {
  if (!el) return false;
  const r = el.getBoundingClientRect();
  return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
}

function hitDeep(selector: string, x: number, y: number): HTMLElement | null {
  const nodes = document.querySelectorAll<HTMLElement>(selector);
  for (const node of nodes) {
    if (hit(node, x, y)) return node;
  }
  return null;
}

/**
 * Lag-круг. Liquid — только permanent hosts (strength).
 * magnify — тот же размер круга, фон = увеличенный фрагмент img.
 */
export function SmoothCursor() {
  const ref = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const { locale } = useLocale();
  const localeRef = useRef(locale);

  useEffect(() => {
    localeRef.current = locale;
  }, [locale]);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = ref.current;
    const label = labelRef.current;
    if (!el || !label) return;

    let mx = -200;
    let my = -200;
    let x = -200;
    let y = -200;
    let morph = 0;
    let targetMorph = 0;
    let kind: MorphKind = "none";
    let targetKind: MorphKind = "none";
    let liquidZone: LiquidZone = "none";
    let activeShot: LiquidHost | null = null;
    let raf = 0;

    const hostsFor = (zone: LiquidZone): LiquidHost[] => {
      if (zone === "cases") return queryLiquidHosts("[data-cases-distort]");
      if (zone === "case-hero")
        return queryLiquidHosts("[data-case-hero-distort]");
      if (zone === "contact")
        return queryLiquidHosts("[data-contact-distort]");
      if (zone === "shot" && activeShot) return [activeShot];
      return [];
    };

    const clearShotLiquid = () => {
      if (activeShot) {
        activeShot.__liquidDistort?.setOptions({ strength: 0 });
        activeShot = null;
      }
    };

    const setZone = (zone: LiquidZone, strength: number, radius: number) => {
      if (liquidZone && liquidZone !== zone) {
        setHostsLiquid(hostsFor(liquidZone), 0, LIQUID_RADIUS);
        if (liquidZone === "shot") clearShotLiquid();
      }
      liquidZone = zone;
      if (zone !== "none") {
        setHostsLiquid(hostsFor(zone), strength, radius);
      }
    };

    const clearLiquid = () => {
      if (liquidZone !== "none") {
        setHostsLiquid(hostsFor(liquidZone), 0, LIQUID_RADIUS);
      }
      clearShotLiquid();
      liquidZone = "none";
    };

    const applyMagnify = (size: number, t: number, cx: number, cy: number) => {
      const host = hitDeep("[data-case-magnify-cursor]", mx, my);
      const img = host?.querySelector<HTMLImageElement>(
        "img[data-case-magnify-src], img",
      );
      if (!host || !img || t < 0.15) {
        el.style.backgroundImage = "";
        el.style.backgroundSize = "";
        el.style.backgroundPosition = "";
        return false;
      }
      const rect = img.getBoundingClientRect();
      const url = img.currentSrc || img.src;
      const zx = rect.width * MAGNIFY_ZOOM;
      const zy = rect.height * MAGNIFY_ZOOM;
      // Семпл от центра круга (cx/cy), не от pointer — иначе лаг = «двойная» картинка
      const relX = (cx - rect.left) / Math.max(rect.width, 1);
      const relY = (cy - rect.top) / Math.max(rect.height, 1);
      const half = size / 2;
      el.style.mixBlendMode = "normal";
      el.style.opacity = "1";
      el.style.background = "";
      el.style.backgroundColor = "#050505";
      el.style.backgroundImage = `url("${url}")`;
      el.style.backgroundRepeat = "no-repeat";
      el.style.backgroundSize = `${zx}px ${zy}px`;
      el.style.backgroundPosition = `${-relX * zx + half}px ${-relY * zy + half}px`;
      el.style.border = "1px solid rgba(255,255,255,0.45)";
      el.style.boxShadow = "0 12px 40px rgba(0,0,0,0.45)";
      el.style.backdropFilter = "none";
      el.style.setProperty("-webkit-backdrop-filter", "none");
      return true;
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      el.style.opacity = "1";

      const cover = document.querySelector<HTMLElement>("[data-cases-distort]");
      const socialHeadline = document.querySelector<HTMLElement>(
        "[data-social-distort]",
      );
      const caseHero = document.querySelector<HTMLElement>(
        "[data-case-hero-cursor]",
      );
      const contactHeadline = document.querySelector<HTMLElement>(
        "[data-contact-distort]",
      );
      const scrollShot = hitDeep("[data-case-scroll-cursor]", mx, my);
      const magnifyShot = hitDeep("[data-case-magnify-cursor]", mx, my);

      const overCases = hit(cover, mx, my);
      const overSocialHeadline = hit(socialHeadline, mx, my);
      const overCaseHero = hit(caseHero, mx, my);
      const overContact = hit(contactHeadline, mx, my);

      if (overCases) {
        targetMorph = 1;
        targetKind = "cases";
      } else if (overSocialHeadline) {
        targetMorph = 1;
        targetKind = "cases";
        clearLiquid();
      } else if (overCaseHero) {
        targetMorph = 1;
        targetKind = "scroll";
      } else if (magnifyShot) {
        targetMorph = 1;
        targetKind = "magnify";
        clearLiquid();
      } else if (scrollShot) {
        targetMorph = 1;
        targetKind = "scroll";
        const distort = scrollShot.querySelector<HTMLElement>(
          "[data-case-shot-distort]",
        ) as LiquidHost | null;
        if (distort && distort !== activeShot) {
          clearShotLiquid();
          activeShot = distort;
          liquidZone = "shot";
        }
      } else if (overContact) {
        targetMorph = 1;
        targetKind = "contact";
      } else {
        targetMorph = 0;
        targetKind = "none";
      }
    };

    const onLeave = () => {
      el.style.opacity = "0";
      targetMorph = 0;
      targetKind = "none";
      clearLiquid();
      el.style.backgroundImage = "";
    };

    const tick = () => {
      morph += (targetMorph - morph) * MORPH_SPEED;
      if (Math.abs(targetMorph - morph) < 0.002) morph = targetMorph;

      if (targetKind !== "none" && morph > 0.2) kind = targetKind;
      if (targetKind === "none" && morph < 0.2) kind = "none";

      const t = easeOutCubic(morph);
      const lerp = LERP_SM + (LERP_LG - LERP_SM) * t;
      x += (mx - x) * lerp;
      y += (my - y) * lerp;

      const size = SIZE_SM + (SIZE_LG - SIZE_SM) * t;
      const half = size / 2;
      const radius = (size / 2) * RADIUS_PAD;

      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
      el.style.transform = `translate3d(${x - half}px, ${y - half}px, 0)`;

      const magnifying =
        (kind === "magnify" || targetKind === "magnify") &&
        applyMagnify(size, t, x, y);

      const spectral =
        !magnifying &&
        t > 0.35 &&
        (kind === "scroll" ||
          kind === "cases" ||
          targetKind === "scroll" ||
          targetKind === "cases");

      if (!magnifying) {
        el.style.backgroundImage = "";
        const fill = 1 - t;
        if (spectral) {
          const pulse = Math.sin(performance.now() / 380) * 10;
          const hue = 18 + pulse;
          el.style.background = "transparent";
          el.style.mixBlendMode = "normal";
          el.style.border = "1px solid rgba(255,255,255,0.5)";
          el.style.backdropFilter = `hue-rotate(${hue}deg) saturate(1.45) contrast(1.12) brightness(1.06)`;
          el.style.setProperty(
            "-webkit-backdrop-filter",
            `hue-rotate(${hue}deg) saturate(1.45) contrast(1.12) brightness(1.06)`,
          );
          el.style.boxShadow = [
            "inset 3px 0 10px rgba(0, 190, 255, 0.28)",
            "inset -3px 0 10px rgba(255, 45, 120, 0.24)",
            "inset 0 2px 8px rgba(255, 210, 60, 0.12)",
            "0 0 18px rgba(255, 77, 0, 0.18)",
          ].join(", ");
        } else if (fill > 0.05) {
          el.style.background = `rgba(255,255,255,${fill})`;
          el.style.mixBlendMode = "difference";
          el.style.border = "0";
          el.style.boxShadow = "none";
          el.style.backdropFilter = "none";
          el.style.setProperty("-webkit-backdrop-filter", "none");
        } else {
          el.style.background = "transparent";
          el.style.mixBlendMode = "normal";
          el.style.border = "1px solid rgba(255,255,255,0.55)";
          el.style.boxShadow = "none";
          el.style.backdropFilter = "none";
          el.style.setProperty("-webkit-backdrop-filter", "none");
        }
      }

      label.style.opacity = String(
        magnifying ? 0 : Math.max(0, (t - 0.4) / 0.6),
      );
      if (kind === "contact") {
        label.textContent = ui[localeRef.current].cursorContact;
        label.style.fontSize = "0.52rem";
        label.style.letterSpacing = "0.12em";
        label.style.maxWidth = "5.5rem";
        label.style.textAlign = "center";
        label.style.lineHeight = "1.25";
        label.style.whiteSpace = "normal";
      } else if (kind === "scroll") {
        label.textContent = ui[localeRef.current].cursorScroll;
        label.style.fontSize = "0.52rem";
        label.style.letterSpacing = "0.14em";
        label.style.maxWidth = "5rem";
        label.style.textAlign = "center";
        label.style.lineHeight = "1.25";
        label.style.whiteSpace = "normal";
      } else if (kind === "magnify") {
        label.textContent = "";
      } else {
        label.textContent = "VIEW";
        label.style.fontSize = "0.62rem";
        label.style.letterSpacing = "0.22em";
        label.style.maxWidth = "none";
        label.style.lineHeight = "1";
        label.style.whiteSpace = "nowrap";
      }

      const overCasesNow = hit(
        document.querySelector<HTMLElement>("[data-cases-distort]"),
        mx,
        my,
      );
      const overHeroNow = hit(
        document.querySelector<HTMLElement>("[data-case-hero-cursor]"),
        mx,
        my,
      );
      const overScrollShot = hitDeep("[data-case-scroll-cursor]", mx, my);
      const overContactNow = hit(
        document.querySelector<HTMLElement>("[data-contact-distort]"),
        mx,
        my,
      );

      if (overCasesNow && (targetKind === "cases" || kind === "cases")) {
        setZone("cases", LIQUID_STRENGTH * Math.max(t, 0.001), radius);
      } else if (
        overHeroNow &&
        (targetKind === "scroll" || kind === "scroll")
      ) {
        setZone("case-hero", LIQUID_STRENGTH * Math.max(t, 0.001), radius);
      } else if (
        overContactNow &&
        (targetKind === "contact" || kind === "contact")
      ) {
        setZone("contact", LIQUID_STRENGTH * Math.max(t, 0.001), radius);
      } else if (
        overScrollShot &&
        (targetKind === "scroll" || kind === "scroll")
      ) {
        const distort = overScrollShot.querySelector<HTMLElement>(
          "[data-case-shot-distort]",
        ) as LiquidHost | null;
        if (distort) {
          if (activeShot && activeShot !== distort) {
            activeShot.__liquidDistort?.setOptions({ strength: 0 });
          }
          activeShot = distort;
          liquidZone = "shot";
          setHostsLiquid([distort], LIQUID_STRENGTH * Math.max(t, 0.001), radius);
        }
      } else if (liquidZone !== "none") {
        setHostsLiquid(hostsFor(liquidZone), LIQUID_STRENGTH * t, radius);
        if (t < 0.02) clearLiquid();
      }

      raf = requestAnimationFrame(tick);
    };

    el.style.opacity = "0";
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("blur", onLeave);
    document.documentElement.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("blur", onLeave);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      clearLiquid();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      data-smooth-cursor
      className="pointer-events-none fixed top-0 left-0 z-[9999] hidden items-center justify-center overflow-hidden rounded-full md:flex"
      style={{
        width: SIZE_SM,
        height: SIZE_SM,
        opacity: 0,
        background: "#fff",
        mixBlendMode: "difference",
        willChange: "transform, width, height",
      }}
    >
      <span
        ref={labelRef}
        className="select-none text-[0.62rem] font-bold tracking-[0.22em] text-white uppercase"
        style={{
          opacity: 0,
          textShadow: "0 1px 10px rgba(0,0,0,0.5)",
        }}
      >
        VIEW
      </span>
    </div>
  );
}

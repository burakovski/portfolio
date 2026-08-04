"use client";

import { useLayoutEffect, useRef } from "react";
import { useLocale } from "@/components/locale-provider";
import { hero, site } from "@/content/site";
import { t } from "@/lib/i18n";

/** фото = mega × 1.4 (desktop) */
const PHOTO_SCALE = 1.4;
const PHOTO_AR = 2772 / 4714;
const MOBILE_MQ = "(max-width: 899px)";

function syncPhotoToMega(section: HTMLElement, list: HTMLElement) {
  const megaH = Math.round(list.getBoundingClientRect().height);
  if (megaH < 8) return;

  const mobile = window.matchMedia(MOBILE_MQ).matches;
  let photoH: number;
  let photoW: number;

  if (mobile) {
    const heroH = section.clientHeight || window.innerHeight;
    const heroW = section.clientWidth || window.innerWidth;
    photoH = Math.min(megaH * 1.2, heroH * 0.62);
    photoW = photoH * PHOTO_AR;
    const maxW = heroW * 0.55;
    if (photoW > maxW) {
      photoW = maxW;
      photoH = photoW / PHOTO_AR;
    }
  } else {
    photoH = megaH * PHOTO_SCALE;
    photoW = photoH * PHOTO_AR;
  }

  section.style.setProperty("--hero-mega-h", `${megaH}px`);
  section.style.setProperty("--hero-photo-h", `${Math.round(photoH)}px`);
  section.style.setProperty("--hero-photo-w", `${Math.round(photoW)}px`);

  const wrap = section.querySelector<HTMLElement>("[data-hero-photo]");
  if (wrap) {
    wrap.dataset.ready = "1";
    if (mobile) {
      // Top-align photo with left text block (eyebrow + mega)
      const text = wrap.parentElement?.querySelector<HTMLElement>(
        "[data-hero-text]",
      );
      const parent = wrap.offsetParent as HTMLElement | null;
      const anchor = text ?? list;
      if (parent) {
        const top =
          anchor.getBoundingClientRect().top - parent.getBoundingClientRect().top;
        wrap.style.top = `${Math.max(0, Math.round(top))}px`;
        wrap.style.transform = "none";
      }
    } else {
      wrap.style.top = "";
      wrap.style.transform = "";
    }
  }

  const meet = section.querySelector<HTMLElement>("[data-hero-meet]");
  const product = list.querySelector<HTMLElement>("[data-mega-product]");
  if (!meet || !product) return;

  const meetSize = mobile
    ? Math.min(Math.round(photoH * 0.22), Math.round(section.clientWidth * 0.28))
    : Math.round(photoH * 0.2);
  meet.style.fontSize = `${meetSize}px`;

  void meet.offsetHeight;
  const sr = section.getBoundingClientRect();
  const meetH = meet.getBoundingClientRect().height;
  const productTop = product.getBoundingClientRect().top;
  meet.style.top = `${Math.round(productTop - sr.top - meetH)}px`;
}

/**
 * После fonts.ready — CSS scaleY-рост PRODUCT → SHIPPER.
 */
export function HeroMega() {
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const list = listRef.current;
    if (!root || !list) return;

    const section = root.closest<HTMLElement>("#hero");
    if (!section) return;

    let raf = 0;
    let revealed = false;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const sync = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => syncPhotoToMega(section, list));
    };

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      syncPhotoToMega(section, list);
      // следующий кадр — чтобы браузер зафиксировал scaleY(0.02), потом анимация
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          list.dataset.fontsReady = "1";
          section.dataset.heroReady = "1";
          sync();
        });
      });
    };

    const boot = async () => {
      if (reduceMotion) {
        list.dataset.fontsReady = "1";
        section.dataset.heroReady = "1";
        revealed = true;
        syncPhotoToMega(section, list);
        return;
      }
      try {
        await Promise.race([
          document.fonts.ready,
          new Promise<void>((r) => setTimeout(r, 500)),
        ]);
        await new Promise<void>((r) => requestAnimationFrame(() => r()));
      } catch {
        /* ignore */
      }
      reveal();
    };

    void boot();

    const ro = new ResizeObserver(() => {
      if (!revealed) return;
      sync();
    });
    ro.observe(list);
    ro.observe(section);
    window.addEventListener("resize", sync);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", sync);
    };
  }, []);

  const { locale } = useLocale();
  const h = t(locale, hero);

  return (
    <div
      ref={rootRef}
      data-hero-text
      className="pointer-events-none relative z-10 w-full max-w-full min-[900px]:w-max"
    >
      <h1 className="sr-only">
        {site.nameEn} — Product Designer
      </h1>
      <p className="eyebrow mb-6">I · Intro</p>
      <ul
        ref={listRef}
        className="mega hero-mega-type w-full max-w-full space-y-1 text-accent min-[900px]:w-max"
      >
        <li className="max-w-full min-[900px]:w-max">
          <span
            data-mega-product
            data-mega-word
            className="inline-block max-w-full whitespace-nowrap"
          >
            PRODUCT
          </span>
        </li>
        <li className="hero-mega-mid w-full max-w-full min-[900px]:w-max">
          <span
            data-mega-word
            className="hero-mega-designer inline-block max-w-full whitespace-nowrap"
          >
            DESIGNER
          </span>
          <div className="hero-copy space-y-2 font-sans text-[16px] font-semibold leading-snug normal-case tracking-normal">
            <p className="text-pretty text-snow/75">{h.lead}</p>
            <p className="text-pretty text-snow/90">{h.mission}</p>
          </div>
          <span
            data-mega-word
            className="hero-mega-mentor inline-block max-w-full whitespace-nowrap"
          >
            MENTOR
          </span>
        </li>
        <li className="max-w-full min-[900px]:w-max">
          <span
            data-mega-word
            className="inline-block max-w-full whitespace-nowrap"
          >
            SHIPPER
          </span>
        </li>
      </ul>
    </div>
  );
}

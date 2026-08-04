"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { armCaseCoverEnter } from "@/lib/case-enter";
import { getShowcaseCases } from "@/content/showcase-cases";
import { useLocale } from "@/components/locale-provider";
import { ui } from "@/content/ui";
import {
  mountPermanentLiquid,
  type LiquidHost,
} from "@/lib/liquid-host";
import { useHideLogoOnTitleOverlap } from "@/lib/use-hide-logo-on-title-overlap";

/** vh scroll fuel per project */
const UNIT_VH = 220;
const MOBILE_MQ = "(max-width: 899px)";
/** Длительность авто-волны между кейсами */
const WAVE_MS = 1100;
const WAVE_POINTS = 64;

function clamp(n: number, a = 0, b = 1) {
  return Math.min(b, Math.max(a, n));
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

function readProgress(panel: HTMLElement): number {
  if (window.matchMedia(MOBILE_MQ).matches) {
    const max = Math.max(1, panel.offsetHeight - window.innerHeight);
    return clamp(-panel.getBoundingClientRect().top / max);
  }
  const max = panel.scrollHeight - panel.clientHeight;
  return max > 0 ? clamp(panel.scrollTop / max) : 0;
}

/** Одна плавная sine-волна + лёгкая гармоника (liquid), снизу вверх */
function liquidWaveClip(peel: number, timeSec: number): string {
  const y0 = 100 - peel * 100;
  const amp = peel * (1 - peel) * 7; // %
  const amp2 = amp * 0.28;
  const phase = timeSec * 2.1;
  const pts: string[] = ["0% 0%", "100% 0%"];

  for (let i = WAVE_POINTS; i >= 0; i--) {
    const u = i / WAVE_POINTS;
    const x = u * 100;
    const w =
      Math.sin(u * Math.PI * 2 + phase) * amp +
      Math.sin(u * Math.PI * 4 + phase * 1.35) * amp2;
    pts.push(`${x.toFixed(2)}% ${(y0 + w).toFixed(2)}%`);
  }
  return `polygon(${pts.join(",")})`;
}

type Phase = {
  index: number;
  /** Что под волной: destination на переходе, иначе preload следующего */
  underIndex: number;
  /** 0 = тексты по центру, 1 = уехали наверх */
  introLift: number;
  expand: number;
  peel: number;
  /** Текущий (уходящий) слой: 1.2 → 1.0 */
  coverScale: number;
  /** Нижний (входящий) слой: 1.2 на волне — без скачка после swap */
  underScale: number;
  overall: number;
  waving: boolean;
};

/** Первый сегмент скролла (в единицах p*count): lift → expand → zoom */
const INTRO_LIFT_END = 0.28;
const INTRO_EXPAND_END = 0.68;
/** Cover zoom: старт после expand/волны → финиш в конце сегмента */
const COVER_SCALE_FROM = 1.2;
const COVER_SCALE_TO = 1;
/** На последнем кейсе: доля сегмента на zoom, остальное — shrink карточки к старту */
const LAST_ZOOM_END = 0.55;

/** Клик по обложке: картинка → чёрный перед открытием кейса */
const EXIT_FADE_MS = 1100;

/**
 * Sticky stage. Scroll → expand, scale −10%, progress.
 * Волна между кейсами — авто-анимация на стыке сегментов прогресса.
 */
export function CasesShowcase() {
  const { locale } = useLocale();
  const showcaseCases = getShowcaseCases(locale);
  const u = ui[locale];
  const [phase, setPhase] = useState<Phase>({
    index: 0,
    underIndex: Math.min(1, showcaseCases.length - 1),
    introLift: 0,
    expand: 0,
    peel: 0,
    coverScale: COVER_SCALE_FROM,
    underScale: COVER_SCALE_FROM,
    overall: 0,
    waving: false,
  });
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const peelRef = useRef<HTMLDivElement>(null);
  const distortRef = useRef<HTMLDivElement>(null);
  const displayProgress = useRef(0);
  const caseIndex = useRef(0);
  const waving = useRef(false);
  const waveStart = useRef(0);
  const waveFrom = useRef(0);
  const waveTo = useRef(Math.min(1, showcaseCases.length - 1));
  const peelHoldUntil = useRef(0);
  const navigatingRef = useRef(false);
  const reduceMotion = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  /** После волны / expand: title+logo снизу, описание fade-in */
  const [chromeReady, setChromeReady] = useState(false);
  const [exiting, setExiting] = useState(false);
  const router = useRouter();

  const count = showcaseCases.length;

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = distortRef.current as LiquidHost | null;
    if (!el) return;
    return mountPermanentLiquid(el);
  }, []);

  useEffect(() => {
    const blocked =
      phase.waving || phase.peel > 0.02 || phase.expand < 0.99;
    if (blocked || reduceMotion) {
      const id = window.setTimeout(
        () => setChromeReady(!blocked && reduceMotion),
        0,
      );
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => setChromeReady(true), 40);
    return () => window.clearTimeout(id);
  }, [phase.index, phase.waving, phase.peel, phase.expand, reduceMotion]);

  useEffect(() => {
    const panel = document.getElementById("cases");
    if (!panel) return;

    panel.classList.remove("panel--fit");

    let raf = 0;
    let lastSent = "";
    const PROGRESS_LERP = reduceMotion ? 1 : 0.16;

    const paintFills = (overall: number) => {
      for (let i = 0; i < count; i++) {
        const el = fillRefs.current[i];
        if (!el) continue;
        el.style.transform = `scaleX(${clamp(overall * count - i)})`;
      }
    };

    const tick = (now: number) => {
      if (navigatingRef.current) {
        raf = requestAnimationFrame(tick);
        return;
      }
      const target = readProgress(panel);
      displayProgress.current +=
        (target - displayProgress.current) * PROGRESS_LERP;
      if (Math.abs(target - displayProgress.current) < 0.00015) {
        displayProgress.current = target;
      }

      const p = displayProgress.current;
      // Нижние полоски: только «развёрнутый» просмотр кейсов —
      // без intro-expand первого и shrink последнего.
      const pBarsStart = INTRO_EXPAND_END / count;
      const pBarsEnd = (count - 1 + LAST_ZOOM_END) / count;
      const pBars = clamp(
        (p - pBarsStart) / Math.max(1e-6, pBarsEnd - pBarsStart),
      );
      paintFills(pBars);

      // Intro: сначала поднимаем тексты, потом expand карточки, потом zoom 1.2→1.0
      const u = p * count;
      let introLift = reduceMotion
        ? 1
        : easeOutCubic(clamp(u / INTRO_LIFT_END));
      let expand = reduceMotion
        ? 1
        : easeOutCubic(
            clamp((u - INTRO_LIFT_END) / (INTRO_EXPAND_END - INTRO_LIFT_END)),
          );

      // Желаемый кейс по скроллу (стык сегментов прогресса = integer)
      const desired = Math.min(count - 1, Math.floor(p * count + 1e-8));

      if (!waving.current && !reduceMotion) {
        if (desired > caseIndex.current) {
          waving.current = true;
          waveStart.current = now;
          waveFrom.current = caseIndex.current;
          waveTo.current = caseIndex.current + 1;
        } else if (desired < caseIndex.current) {
          // скролл назад — без волны, сразу предыдущий
          caseIndex.current = desired;
        }
      } else if (reduceMotion) {
        caseIndex.current = desired;
      }

      let peel = 0;
      let index = caseIndex.current;
      let showDestinationUnder = false;

      if (waving.current) {
        const t = clamp((now - waveStart.current) / WAVE_MS);
        peel = easeInOutCubic(t);
        index = waveFrom.current;
        showDestinationUnder = true;
        if (t >= 1) {
          caseIndex.current = waveTo.current;
          index = waveTo.current;
          waving.current = false;
          // Держим fully-peeled пока React сменит src — без вспышки старого кадра
          peelHoldUntil.current = now + 64;
          peel = 1;
        }
      } else if (now < peelHoldUntil.current) {
        peel = 1;
        index = caseIndex.current;
        showDestinationUnder = true;
      }

      // Under = destination на волне/hold. НЕ index+1 — иначе вспышка 3-го кейса.
      const underIndex = showDestinationUnder
        ? waveTo.current
        : Math.min(count - 1, index + 1);

      const isLast = index === count - 1;
      const segStart = index / count;
      const segEnd = (index + 1) / count;
      const local = clamp((p - segStart) / Math.max(1e-6, segEnd - segStart));

      /** Zoom-out 0→1 для кейса idx при текущем p (без учёта волны). */
      const zoomOutFor = (idx: number) => {
        if (expand < 0.99) return 0;
        const s0 = idx / count;
        const s1 = (idx + 1) / count;
        const loc = clamp((p - s0) / Math.max(1e-6, s1 - s0));
        if (idx === count - 1) return clamp(loc / LAST_ZOOM_END);
        const zoomStart = idx === 0 ? INTRO_EXPAND_END : 0;
        return clamp((loc - zoomStart) / Math.max(1e-6, 1 - zoomStart));
      };

      // Картинка 1.2 → 1.0. На последнем: zoom в первой половине сегмента,
      // затем карточка shrink к стартовому размеру (expand 1→0).
      let zoomOut = 0;
      if (waving.current) {
        // Уходящий слой уже «дозумлен»; входящий (under) считает свой zoom по скроллу
        zoomOut = 1;
      } else if (expand >= 0.99) {
        zoomOut = zoomOutFor(index);
        if (isLast) {
          const shrinkT = clamp(
            (local - LAST_ZOOM_END) / Math.max(1e-6, 1 - LAST_ZOOM_END),
          );
          const shrinkEase = easeInOutCubic(shrinkT);
          expand = 1 - shrinkEase;
          // Тексты «Мои кейсы» обратно в вертикальный центр
          introLift = 1 - shrinkEase;
        }
      }

      const coverScale =
        COVER_SCALE_FROM + (COVER_SCALE_TO - COVER_SCALE_FROM) * zoomOut;
      // Во время волны/hold under = destination: scale как у него будет после swap —
      // иначе после волны скачок 1.2 → coverScale(local).
      const underScale = showDestinationUnder
        ? COVER_SCALE_FROM +
          (COVER_SCALE_TO - COVER_SCALE_FROM) * zoomOutFor(waveTo.current)
        : COVER_SCALE_FROM;

      const peelEl = peelRef.current;
      if (peelEl) {
        if (peel >= 0.999) {
          // Полностью скрыт текущий слой (виден under)
          peelEl.style.clipPath = "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)";
        } else if (peel > 0.001) {
          peelEl.style.clipPath = liquidWaveClip(peel, now / 1000);
        } else {
          peelEl.style.clipPath = "none";
        }
      }

      const next: Phase = {
        index,
        underIndex,
        introLift,
        expand,
        peel,
        coverScale,
        underScale,
        overall: p,
        waving: waving.current,
      };
      const key = `${next.index}|${next.underIndex}|${next.introLift.toFixed(3)}|${next.expand.toFixed(3)}|${next.peel.toFixed(3)}|${next.coverScale.toFixed(3)}|${next.waving}`;
      if (key !== lastSent) {
        lastSent = key;
        setPhase(next);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [count, reduceMotion]);

  const current = showcaseCases[phase.index]!;
  const under = showcaseCases[phase.underIndex]!;
  const coverTitleRef = useRef<HTMLHeadingElement>(null);
  const coverLogoRef = useRef<HTMLImageElement>(null);
  const hideCoverLogo = useHideLogoOnTitleOverlap(coverTitleRef, coverLogoRef, [
    current.slug,
    current.coverTitle,
    current.logo,
    current.logoClassName,
    chromeReady,
  ]);

  const expand = phase.expand;
  const introLift = phase.introLift;
  const peel = phase.peel;
  const coverScale = phase.coverScale;
  const underScale = phase.underScale;

  const cardW = 32 + 68 * expand;
  const cardH = 32 + 68 * expand;
  const cardRight = 6 * (1 - expand);
  const cardTop = (100 - cardH) / 2;
  const radius = 22 * (1 - expand);

  // Тексты: центр экрана → top-24
  const introTop = `calc(${(1 - introLift) * 50}% + ${introLift * 6}rem)`;
  const introTy = `${(1 - introLift) * -50}%`;

  const openCase = (slug: string) => {
    navigatingRef.current = true;
    armCaseCoverEnter(slug);

    if (reduceMotion) {
      router.push(`/cases/${slug}`);
      return;
    }

    setExiting(true);
    window.setTimeout(() => {
      router.push(`/cases/${slug}?enter=1`);
    }, EXIT_FADE_MS);
  };

  const onCoverClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    openCase(current.slug);
  };

  return (
    <>
      {/* Parent height = scroll fuel; sticky stage pins for expand/wave */}
      <div
        className="relative w-full"
        style={{ height: `${count * UNIT_VH}vh` }}
      >
        <div className="cases-showcase pointer-events-none sticky top-0 z-[2] flex h-dvh w-full flex-col">
        <div className="relative min-h-0 flex-1">
          <div
            className="absolute left-4 z-10 max-w-[min(100%,24rem)] pr-4 md:left-8 md:max-w-md lg:left-10"
            style={{
              top: introTop,
              transform: `translateY(${introTy})`,
              opacity: clamp(1 - expand * 2.2),
            }}
          >
            <p className="eyebrow mb-3">{u.casesEyebrow}</p>
            <h2 className="mega max-w-full text-[clamp(1.75rem,9vw,4.2rem)]">
              {u.casesTitle} <span className="accent">{u.casesTitleAccent}</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-snow/70">
              {u.casesLead}
            </p>
          </div>

          <div
            ref={distortRef}
            data-cases-distort
            className="pointer-events-auto absolute overflow-hidden bg-ink"
            style={{
              width: `${cardW}%`,
              height: `${cardH}%`,
              right: `${cardRight}%`,
              top: `${cardTop}%`,
              borderRadius: `${radius}px`,
              transform: "translateZ(0)",
            }}
          >
            <Link
              href={`/cases/${current.slug}`}
              className="absolute inset-0 z-[5]"
              aria-label={`${u.viewCase} ${current.title}`}
              onClick={onCoverClick}
            />

            {/* Next / under — на волне scale = destination (без скачка после swap) */}
            <div
              className="absolute inset-0"
              style={{
                transform: `scale(${underScale})`,
                transformOrigin: "center center",
              }}
            >
              <Image
                src={under.cover}
                alt=""
                fill
                className="object-cover"
                sizes="100vw"
              />
            </div>

            {/* Current — clip волны */}
            <div
              ref={peelRef}
              className="cases-showcase__peel absolute inset-0"
            >
              <div
                className="absolute inset-0"
                data-warping={peel > 0.02 && peel < 0.98 ? "1" : "0"}
                style={{
                  transform: `scale(${coverScale})`,
                  transformOrigin: "center center",
                }}
              >
                <Image
                  src={current.cover}
                  alt={current.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="100vw"
                />
                {peel > 0.02 && peel < 0.98 ? (
                  <>
                    <div
                      aria-hidden
                      className="cases-showcase__chroma cases-showcase__chroma--r"
                      style={{
                        backgroundImage: `url(${current.cover})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        transform: "translate3d(-8px, -3px, 0)",
                      }}
                    />
                    <div
                      aria-hidden
                      className="cases-showcase__chroma cases-showcase__chroma--b"
                      style={{
                        backgroundImage: `url(${current.cover})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        transform: "translate3d(8px, 3px, 0)",
                      }}
                    />
                    <div
                      aria-hidden
                      className="cases-showcase__grain absolute inset-0"
                    />
                  </>
                ) : null}
              </div>
            </div>

          {exiting ? (
            <div
              aria-hidden
              className="cases-showcase__exit-veil pointer-events-none absolute inset-0 z-[3] bg-ink"
            />
          ) : null}

            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-ink/55 via-transparent to-ink/20"
            />

            <div
              className="pointer-events-none absolute inset-0 z-10 overflow-hidden text-snow"
              style={{ opacity: clamp(expand * 1.5) }}
            >
              {/* Затемнение справа под текстовым блоком — на всю высоту */}
              <div
                aria-hidden
                className="cases-showcase__text-shade cases-showcase__chrome-fade pointer-events-none absolute inset-y-0 right-0 hidden md:block"
                data-ready={chromeReady ? "1" : "0"}
              />

              <p
                className="cases-showcase__chrome-fade absolute top-5 right-5 text-[0.62rem] font-semibold tracking-[0.18em] uppercase text-snow/80 md:top-8 md:right-8"
                data-ready={chromeReady ? "1" : "0"}
              >
                {String(phase.index + 1).padStart(2, "0")} —{" "}
                {String(count).padStart(2, "0")}
              </p>

              <h3
                ref={coverTitleRef}
                className="cases-showcase__cover-title cases-showcase__chrome-rise absolute bottom-5 left-4 max-w-[70%] font-display font-extrabold uppercase leading-[0.85] tracking-tight md:bottom-8 md:left-8 lg:left-10"
                data-ready={chromeReady ? "1" : "0"}
              >
                {current.coverTitle}
              </h3>

              <div
                className="cases-showcase__chrome-fade absolute top-[18%] right-5 hidden w-[min(22rem,32vw)] md:right-8 md:block lg:right-10"
                data-ready={chromeReady ? "1" : "0"}
              >
                <p className="font-display text-[clamp(1.1rem,1.8vw,1.75rem)] font-extrabold uppercase leading-[1.05] tracking-tight">
                  {current.coverHeadline}
                </p>
                <p className="mt-4 text-[0.68rem] leading-relaxed font-medium tracking-[0.06em] uppercase text-snow/85">
                  {current.summary}
                </p>
                <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 text-[0.62rem] font-semibold tracking-[0.14em] uppercase">
                  <dt className="text-snow/45">{u.client}</dt>
                  <dd>{current.client}</dd>
                  <dt className="text-snow/45">{u.role}</dt>
                  <dd>{current.role}</dd>
                  <dt className="text-snow/45">{u.type}</dt>
                  <dd>{current.categoryLabel}</dd>
                  <dt className="text-snow/45">{u.domain}</dt>
                  <dd>{current.domain}</dd>
                </dl>
              </div>

              <div
                className="cases-showcase__chrome-fade absolute right-4 bottom-24 max-w-[11rem] md:hidden"
                data-ready={chromeReady ? "1" : "0"}
              >
                <p className="font-display text-sm font-extrabold uppercase leading-tight tracking-tight">
                  {current.coverHeadline}
                </p>
                <p className="mt-2 line-clamp-4 text-[0.58rem] leading-snug tracking-[0.04em] uppercase text-snow/80">
                  {current.summary}
                </p>
              </div>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={coverLogoRef}
                src={current.logo}
                alt=""
                data-ready={chromeReady ? "1" : "0"}
                aria-hidden={hideCoverLogo}
                className={`cases-showcase__chrome-rise absolute right-5 bottom-5 w-auto md:right-8 md:bottom-8 lg:right-10 ${current.logoClassName}${hideCoverLogo ? " invisible" : ""}`}
              />
            </div>
          </div>
        </div>

        <div className="relative z-20 flex shrink-0 items-center gap-2 px-4 pb-5 md:px-8 lg:px-10">
          {showcaseCases.map((c, i) => (
            <div
              key={c.slug}
              className="relative h-px flex-1 overflow-hidden bg-snow/20"
              aria-hidden
            >
              <span
                ref={(node) => {
                  fillRefs.current[i] = node;
                }}
                className="absolute inset-y-0 left-0 w-full origin-left bg-snow will-change-transform"
                style={{ transform: "scaleX(0)" }}
              />
            </div>
          ))}
        </div>
        </div>
      </div>

      <svg width="0" height="0" className="absolute" aria-hidden>
        <defs>
          <filter id="cases-red">
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
            />
          </filter>
          <filter id="cases-blue">
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
            />
          </filter>
          <filter
            id="cases-wave-distort"
            x="-6%"
            y="-6%"
            width="112%"
            height="112%"
          >
            <feTurbulence
              type="turbulence"
              baseFrequency="0.008 0.02"
              numOctaves="2"
              seed="3"
              result="noise"
            >
              <animate
                attributeName="baseFrequency"
                dur="3.5s"
                values="0.008 0.02;0.012 0.028;0.008 0.02"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="18"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
    </>
  );
}

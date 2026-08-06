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
const WAVE_MS = 1700;
const WAVE_POINTS = 80;
/** Дольше держим fully-peeled после swap — без вспышки */
const PEEL_HOLD_MS = 120;

function clamp(n: number, a = 0, b = 1) {
  return Math.min(b, Math.max(a, n));
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
}

/** Более мягкий ease, чем cubic — меньше «рывков» в середине волны */
function smootherstep(t: number) {
  const x = clamp(t);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

function segmentLocal(p: number, idx: number, count: number) {
  const s0 = idx / count;
  const s1 = (idx + 1) / count;
  return clamp((p - s0) / Math.max(1e-6, s1 - s0));
}

/** Первый сегмент: lift → expand карточки → zoom обложки — всё от скролла */
function firstSegmentExpand(u: number) {
  return easeInOutCubic(
    clamp((u - INTRO_LIFT_END) / (INTRO_EXPAND_END - INTRO_LIFT_END)),
  );
}

function firstCoverZoom(u: number) {
  return clamp((u - INTRO_EXPAND_END) / (1 - INTRO_EXPAND_END));
}

function lastCoverZoom(local: number) {
  return clamp(local / LAST_ZOOM_END);
}

function lastSegmentShrink(local: number) {
  return clamp((local - LAST_ZOOM_END) / (1 - LAST_ZOOM_END));
}

function readProgress(panel: HTMLElement): number {
  if (window.matchMedia(MOBILE_MQ).matches) {
    // Layout viewport height — more stable than innerHeight when the URL bar toggles
    const vh = document.documentElement.clientHeight || window.innerHeight;
    const max = Math.max(1, panel.offsetHeight - vh);
    const top = panel.getBoundingClientRect().top + window.scrollY;
    return clamp((window.scrollY - top) / max);
  }
  const max = panel.scrollHeight - panel.clientHeight;
  return max > 0 ? clamp(panel.scrollTop / max) : 0;
}

/** Одна плавная sine-волна + гармоника (liquid), снизу вверх */
function liquidWaveClip(peel: number, timeSec: number, points = WAVE_POINTS): string {
  const y0 = 100 - peel * 100;
  // Шире и мягче гребень; amp растёт быстрее на старте (sqrt), чтобы не было «плоского ножа»
  const envelope = Math.sin(Math.PI * peel);
  const amp = envelope * 9;
  const amp2 = amp * 0.32;
  const phase = timeSec * 1.35;
  const pts: string[] = ["0% 0%", "100% 0%"];

  for (let i = points; i >= 0; i--) {
    const u = i / points;
    const x = u * 100;
    const w =
      Math.sin(u * Math.PI * 2 + phase) * amp +
      Math.sin(u * Math.PI * 3.2 + phase * 1.2) * amp2;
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
    coverScale: COVER_SCALE_FROM,
    underScale: COVER_SCALE_FROM,
    overall: 0,
    waving: false,
  });
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const peelRef = useRef<HTMLDivElement>(null);
  const underLayerRef = useRef<HTMLDivElement>(null);
  const warpLayerRef = useRef<HTMLDivElement>(null);
  const fxRef = useRef<HTMLDivElement>(null);
  const distortRef = useRef<HTMLDivElement>(null);
  const displayProgress = useRef(0);
  const caseIndex = useRef(0);
  const waving = useRef(false);
  const waveStart = useRef(0);
  const waveFrom = useRef(0);
  const waveTo = useRef(Math.min(1, showcaseCases.length - 1));
  const peelHoldUntil = useRef(0);
  const displayPeel = useRef(0);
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
  const [casesInView, setCasesInView] = useState(true);
  const trackRef = useRef<HTMLDivElement>(null);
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
    const track = trackRef.current;
    if (!track) return;
    const io = new IntersectionObserver(
      ([entry]) => setCasesInView(entry?.isIntersecting ?? false),
      { threshold: 0.05 },
    );
    io.observe(track);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const blocked = phase.waving || phase.expand < 0.99;
    if (blocked || reduceMotion) {
      const id = window.setTimeout(
        () => setChromeReady(!blocked && reduceMotion),
        0,
      );
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => setChromeReady(true), 40);
    return () => window.clearTimeout(id);
  }, [phase.index, phase.waving, phase.expand, reduceMotion]);

  useEffect(() => {
    const panel = document.getElementById("cases");
    if (!panel) return;
    if (!casesInView) return;

    panel.classList.remove("panel--fit");

    const mobile = window.matchMedia(MOBILE_MQ).matches;
    let raf = 0;
    let lastSent = "";
    // Mobile: no lerp — sticky scroll + smoothing = jitter with URL-bar resize
    const PROGRESS_LERP = reduceMotion || mobile ? 1 : 0.16;
    const wavePoints = mobile ? 28 : WAVE_POINTS;
    const phasePrecision = mobile ? 2 : 3;

    /**
     * Полоски = просмотр кейса после fullscreen.
     * Первый: fill только после expand (firstCoverZoom), не во время lift/expand.
     */
    const paintFills = (p: number) => {
      for (let i = 0; i < count; i++) {
        const el = fillRefs.current[i];
        if (!el) continue;
        const segStart = i / count;
        const segEnd = (i + 1) / count;
        let fill = 0;
        if (p >= segEnd) {
          fill = 1;
        } else if (p > segStart) {
          const local = (p - segStart) / Math.max(1e-6, segEnd - segStart);
          if (i === 0) {
            // local уже 0→1 в первом сегменте (= u); не умножать на count
            fill = firstCoverZoom(local);
          } else if (i === count - 1) {
            fill =
              lastSegmentShrink(local) >= 1 ? 1 : lastCoverZoom(local);
          } else {
            fill = clamp(local);
          }
        }
        el.style.transform = `scaleX(${fill})`;
      }
    };

    // Sync immediately when re-entering view
    displayProgress.current = readProgress(panel);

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

      // Intro: lift + expand первого кейса — от скролла (двунаправленно)
      const u = p * count;
      const onFirstSeg = p < 1 / count - 1e-4;
      let introLift = reduceMotion
        ? 1
        : easeOutCubic(clamp(u / INTRO_LIFT_END));

      let expand = 1;
      if (!reduceMotion && onFirstSeg && caseIndex.current === 0) {
        expand = firstSegmentExpand(u);
      }

      paintFills(p);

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

      let peelTarget = 0;
      let index = caseIndex.current;
      let showDestinationUnder = false;

      if (waving.current) {
        const t = clamp((now - waveStart.current) / WAVE_MS);
        peelTarget = smootherstep(t);
        index = waveFrom.current;
        showDestinationUnder = true;
        if (t >= 1) {
          caseIndex.current = waveTo.current;
          index = waveTo.current;
          waving.current = false;
          // Держим fully-peeled пока React сменит src — без вспышки старого кадра
          peelHoldUntil.current = now + PEEL_HOLD_MS;
          peelTarget = 1;
        }
      } else if (now < peelHoldUntil.current) {
        peelTarget = 1;
        index = caseIndex.current;
        showDestinationUnder = true;
      }

      // Только снизу вверх: на волне — peel растёт; после hold — мгновенный сброс (без обратной волны)
      if (waving.current) {
        displayPeel.current = peelTarget;
      } else if (now < peelHoldUntil.current) {
        displayPeel.current = 1;
      } else {
        displayPeel.current = 0;
      }
      const peel = displayPeel.current;

      // Under = destination на волне/hold. НЕ index+1 — иначе вспышка 3-го кейса.
      const underIndex = showDestinationUnder
        ? waveTo.current
        : Math.min(count - 1, index + 1);

      const isLast = index === count - 1;
      const local = segmentLocal(p, index, count);

      const shrinkAmt =
        !reduceMotion && isLast ? lastSegmentShrink(local) : 0;
      if (shrinkAmt > 0) {
        const t = easeInOutCubic(shrinkAmt);
        expand = 1 - t;
        introLift = 1 - t;
      }

      /** Zoom-out 0→1 для средних кейсов (скролл). */
      const zoomOutForMiddle = (idx: number) => {
        if (expand < 0.99) return 0;
        return segmentLocal(p, idx, count);
      };

      const coverZoomForCase = (idx: number) => {
        const loc = segmentLocal(p, idx, count);
        if (idx === 0) return firstCoverZoom(loc);
        if (idx === count - 1) return lastCoverZoom(loc);
        return zoomOutForMiddle(idx);
      };

      // Картинка 1.2 → 1.0 — scroll-driven на всех сегментах
      let zoomOut = 0;
      if (waving.current) {
        zoomOut = 1;
      } else if (index === 0) {
        zoomOut = onFirstSeg ? firstCoverZoom(u) : 1;
      } else if (index === count - 1) {
        zoomOut = lastCoverZoom(local);
      } else {
        zoomOut = zoomOutForMiddle(index);
      }

      const coverScale =
        COVER_SCALE_FROM + (COVER_SCALE_TO - COVER_SCALE_FROM) * zoomOut;
      const destZoom = showDestinationUnder
        ? coverZoomForCase(waveTo.current)
        : 0;
      const underScale = showDestinationUnder
        ? COVER_SCALE_FROM +
          (COVER_SCALE_TO - COVER_SCALE_FROM) * destZoom
        : COVER_SCALE_FROM;

      // На hold current уже destination — scale как у under (до сброса peel)
      const paintCoverScale =
        !waving.current && now < peelHoldUntil.current
          ? underScale
          : coverScale;

      const peelEl = peelRef.current;
      if (peelEl) {
        if (peel >= 0.999) {
          peelEl.style.clipPath = "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)";
        } else if (peel > 0.001) {
          peelEl.style.clipPath = liquidWaveClip(peel, now / 1000, wavePoints);
        } else {
          peelEl.style.clipPath = "none";
        }
      }

      // Scale через RAF — синхронно с peel, без кадра React-лага
      const warpEl = warpLayerRef.current;
      if (warpEl) {
        warpEl.style.transform = `scale(${paintCoverScale})`;
        warpEl.style.transformOrigin = "center center";
      }
      const underEl = underLayerRef.current;
      if (underEl) {
        underEl.style.transform = `scale(${underScale})`;
        underEl.style.transformOrigin = "center center";
      }

      // Warp/chroma через DOM — без React re-render на каждом кадре peel
      const warping = peel > 0.02 && peel < 0.98;
      if (warpEl) {
        warpEl.dataset.warping = warping ? "1" : "0";
      }
      const fxEl = fxRef.current;
      if (fxEl) {
        const fxOpacity = warping
          ? Math.sin(Math.PI * clamp((peel - 0.02) / 0.96))
          : 0;
        fxEl.style.opacity = String(fxOpacity);
      }

      const next: Phase = {
        index,
        underIndex,
        introLift,
        expand,
        coverScale: paintCoverScale,
        underScale,
        overall: p,
        waving: waving.current || now < peelHoldUntil.current,
      };
      // peel НЕ в ключе — иначе сотни setState и скачки волны
      const key = `${next.index}|${next.underIndex}|${next.introLift.toFixed(phasePrecision)}|${next.expand.toFixed(phasePrecision)}|${next.coverScale.toFixed(4)}|${next.underScale.toFixed(4)}|${next.waving}`;
      if (key !== lastSent) {
        lastSent = key;
        setPhase(next);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [count, reduceMotion, casesInView]);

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
        ref={trackRef}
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
            className={`absolute overflow-hidden bg-ink${casesInView ? " pointer-events-auto" : " pointer-events-none"}`}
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
              ref={underLayerRef}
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
                ref={warpLayerRef}
                className="absolute inset-0"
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
                {/* FX всегда в DOM — opacity крутит RAF (без mount/unmount скачков) */}
                <div
                  ref={fxRef}
                  aria-hidden
                  className="cases-showcase__wave-fx pointer-events-none absolute inset-0"
                  style={{ opacity: 0 }}
                >
                  <div
                    className="cases-showcase__chroma cases-showcase__chroma--r"
                    style={{
                      backgroundImage: `url(${current.cover})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      transform: "translate3d(-8px, -3px, 0)",
                    }}
                  />
                  <div
                    className="cases-showcase__chroma cases-showcase__chroma--b"
                    style={{
                      backgroundImage: `url(${current.cover})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      transform: "translate3d(8px, 3px, 0)",
                    }}
                  />
                  <div className="cases-showcase__grain absolute inset-0" />
                </div>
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
              scale="11"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
    </>
  );
}

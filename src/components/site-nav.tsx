"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { homeNavItems, navChrome, site } from "@/content/site";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { CvDownloadLink } from "@/components/cv-download-link";
import { useLocale } from "@/components/locale-provider";
import { getPanelStride } from "@/lib/panel-stride";
import { gotoPortfolioPanel } from "@/lib/goto-panel";
import { cn } from "@/lib/utils";

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function linkFillRatio(nav: HTMLElement, id: string): number {
  const link = nav.querySelector<HTMLElement>(`[data-nav-id="${id}"]`);
  if (!link) return 0;
  const navRect = nav.getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();
  if (navRect.width <= 0) return 0;
  return Math.min(1, Math.max(0, (linkRect.right - navRect.left) / navRect.width));
}

const MOBILE_MQ = "(max-width: 899px)";

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  /** Mobile: hide after past hero when scrolling down; show on scroll up */
  const [navHidden, setNavHidden] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const lastScrollY = useRef(0);
  const home = pathname === "/";
  const { locale } = useLocale();
  const chrome = navChrome[locale];

  useEffect(() => {
    if (!home) {
      if (progressRef.current) {
        progressRef.current.style.transform = "scaleX(0)";
      }
      return;
    }

    const rail = document.getElementById("portfolio-hscroll");
    const nav = navRef.current;
    const line = progressRef.current;
    if (!rail || !nav || !line) return;

    const update = () => {
      const panels = Array.from(
        rail.querySelectorAll<HTMLElement>(":scope > .panel[id]"),
      );
      if (!panels.length) return;

      const stride = getPanelStride(rail) || 1;
      const maxIndex = panels.length - 1;
      const raw = rail.scrollLeft / stride;
      const i0 = Math.min(maxIndex, Math.max(0, Math.floor(raw + 1e-6)));
      const i1 = Math.min(maxIndex, i0 + 1);
      const t = Math.min(1, Math.max(0, raw - i0));

      const id0 = panels[i0]?.id || homeNavItems[0].id;
      const id1 = panels[i1]?.id || id0;

      const active = panels[Math.min(maxIndex, Math.max(0, Math.round(raw)))];
      if (active?.id) setActiveId(active.id);

      const fill0 = linkFillRatio(nav, id0);
      const fill1 = linkFillRatio(nav, id1);
      const progress = lerp(fill0, fill1, t);
      line.style.transform = `scaleX(${progress})`;
    };

    update();
    rail.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      rail.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [home]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_MQ);
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      if (!mq.matches || open) {
        setNavHidden(false);
        lastScrollY.current = window.scrollY;
        return;
      }

      const y = window.scrollY;
      const delta = y - lastScrollY.current;

      if (!home) {
        if (y < 24) {
          setNavHidden(false);
        } else if (delta > 6) {
          setNavHidden(true);
        } else if (delta < -6) {
          setNavHidden(false);
        }
      } else {
        const hero = document.getElementById("hero");
        const pastHero = hero
          ? hero.getBoundingClientRect().bottom <= 8
          : y > window.innerHeight * 0.85;

        if (!pastHero) {
          setNavHidden(false);
        } else if (delta > 6) {
          setNavHidden(true);
        } else if (delta < -6) {
          setNavHidden(false);
        }
      }

      lastScrollY.current = y;
    };

    const onMq = () => {
      if (!mq.matches) setNavHidden(false);
      onScroll();
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("scroll", onScroll);
      mq.removeEventListener("change", onMq);
    };
  }, [open, home, pathname]);

  const close = () => setOpen(false);

  const goHomeSection = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    close();
    if (!home) return;
    e.preventDefault();
    window.history.pushState(null, "", `/#${id}`);
    gotoPortfolioPanel(id);
  };

  const hideChrome = navHidden && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-300 ease-out",
        hideChrome ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <div
        className={cn(
          "relative z-[60] flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8",
          open ? "bg-ink" : "bg-ink/40 backdrop-blur-sm",
        )}
      >
        <Link
          href="/"
          onClick={close}
          className="inline-flex items-center gap-1.5 font-display text-sm font-extrabold tracking-[0.18em] uppercase text-snow"
        >
          {site.nameEn.split(" ")[0]}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo/mark-accent.svg"
            alt=""
            width={16}
            height={16}
            aria-hidden
            className="h-4 w-auto translate-y-[-0.05em]"
          />
        </Link>

        <nav
          ref={navRef}
          className="relative hidden pb-2 xl:block"
          aria-label="Sections"
        >
          <div className="flex items-center gap-7">
            {homeNavItems.map((item) => {
              const active = home && activeId === item.id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-nav-id={item.id}
                  onClick={(e) => goHomeSection(e, item.id)}
                  className={cn(
                    "text-[0.62rem] font-semibold tracking-[0.16em] uppercase transition-colors duration-500 ease-out",
                    active
                      ? "text-snow"
                      : "text-snow/30 hover:text-snow/55",
                  )}
                  aria-current={active ? "true" : undefined}
                >
                  <span
                    className={cn(
                      "mr-2 transition-colors duration-500 ease-out",
                      active ? "text-accent" : "text-snow/20",
                    )}
                  >
                    {item.roman}
                  </span>
                  {locale === "en" ? item.labelEn : item.label}
                </Link>
              );
            })}
          </div>

          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-snow/15"
          />
          <span
            ref={progressRef}
            aria-hidden
            className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left bg-accent will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </nav>

        <div className="flex items-center gap-4">
          <LocaleSwitcher className="hidden sm:inline-flex" />
          <CvDownloadLink className="hidden text-[0.65rem] font-bold tracking-[0.18em] uppercase text-snow transition-colors hover:text-accent sm:inline" />
          <Link
            href="/about"
            className="hidden text-[0.65rem] font-bold tracking-[0.18em] uppercase text-snow transition-colors hover:text-accent sm:inline"
          >
            {chrome.about}
          </Link>
          <a
            href={site.telegram}
            target="_blank"
            rel="noreferrer"
            className="link-accent hidden text-[0.65rem] font-bold tracking-[0.18em] uppercase sm:inline"
          >
            Telegram ↗
          </a>
          <button
            type="button"
            className="border border-snow/40 px-3 py-2 text-[0.65rem] font-bold tracking-[0.16em] uppercase text-snow xl:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? chrome.close : chrome.menu}
          </button>
        </div>
      </div>

      {/* Fullscreen mobile menu — inert when closed (LH aria-hidden-focus) */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-[55] flex h-dvh w-screen flex-col bg-ink xl:hidden",
          "transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none [&_*]:pointer-events-none -translate-y-2 opacity-0",
        )}
        aria-hidden={!open}
        {...(!open ? { inert: true as const } : {})}
      >
        <div className="flex min-h-0 flex-1 flex-col px-4 pt-24 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-6">
          <nav
            className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto"
            aria-label="Mobile"
          >
            {homeNavItems.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={(e) => goHomeSection(e, item.id)}
                  className={cn(
                    "font-display text-[clamp(1.75rem,8vw,2.5rem)] font-extrabold uppercase tracking-tight transition-all duration-500",
                    open
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0",
                    home && activeId === item.id ? "text-accent" : "text-snow",
                  )}
                  style={{
                    transitionDelay: open ? `${80 + i * 40}ms` : "0ms",
                  }}
                >
                  <span className="mr-2 text-accent/80">{item.roman}.</span>
                  {locale === "en" ? item.labelEn : item.label}
                </Link>
              ))}
          </nav>

          <div
            className={cn(
              "mt-auto flex flex-col gap-4 border-t border-snow/15 pt-6 transition-all duration-500",
              open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
            style={{ transitionDelay: open ? "220ms" : "0ms" }}
          >
            <LocaleSwitcher size="menu" />
            <CvDownloadLink
              onClick={close}
              className="font-display text-xl font-extrabold uppercase tracking-tight text-snow"
            />
            <Link
              href="/about"
              onClick={close}
              className="font-display text-xl font-extrabold uppercase tracking-tight text-snow"
            >
              {chrome.about}
            </Link>
            <a
              href={site.telegram}
              target="_blank"
              rel="noreferrer"
              onClick={close}
              className="link-accent font-display text-xl font-extrabold uppercase tracking-tight"
            >
              Telegram ↗
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

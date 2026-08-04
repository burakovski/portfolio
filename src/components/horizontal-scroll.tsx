"use client";

import { useEffect, useRef } from "react";
import { getPanelStride, panelOffset } from "@/lib/panel-stride";

const MOBILE_MQ = "(max-width: 899px)";
const EDGE = 8;
const SNAP = 6;
const OVERFLOW_MIN = 32;
/** How fast scroll catches the target (0–1). Lower = smoother */
const LERP = 0.12;
/** Soften raw wheel spikes */
const WHEEL_SCALE = 0.72;
/** Wheel delta needed to light / dim one process line */
const PROCESS_LIT_THRESH = 42;
/** Total wheel delta to stretch artifacts underline 0→1 */
const PROCESS_LINE_RANGE = 320;

function isMobile() {
  return window.matchMedia(MOBILE_MQ).matches;
}

function deltas(e: WheelEvent) {
  let dx = e.deltaX;
  let dy = e.deltaY;
  if (e.deltaMode === 1) {
    dx *= 16;
    dy *= 16;
  } else if (e.deltaMode === 2) {
    dx *= window.innerWidth;
    dy *= window.innerHeight;
  }
  return { dx: dx * WHEEL_SCALE, dy: dy * WHEEL_SCALE };
}

function panelList(rail: HTMLElement) {
  return Array.from(rail.querySelectorAll<HTMLElement>(":scope > .panel"));
}

function overflowY(panel: HTMLElement) {
  return Math.max(0, panel.scrollHeight - panel.clientHeight);
}

function needsVertical(panel: HTMLElement) {
  return overflowY(panel) > OVERFLOW_MIN;
}

function syncPanelOverflow(panel: HTMLElement) {
  if (needsVertical(panel)) {
    panel.classList.remove("panel--fit");
  } else {
    panel.classList.add("panel--fit");
    panel.scrollTop = 0;
  }
}

function metricsFromX(rail: HTMLElement, x: number) {
  const panels = panelList(rail);
  const w = rail.clientWidth || 1;
  const stride = getPanelStride(rail);
  const maxIndex = Math.max(0, panels.length - 1);
  const maxLeft = maxIndex * stride;
  const clampedX = Math.min(maxLeft, Math.max(0, x));
  const iFloor = Math.min(
    maxIndex,
    Math.max(0, Math.floor(clampedX / stride)),
  );
  const left = iFloor * stride;
  const right = Math.min(maxLeft, left + stride);
  const aligned = Math.abs(clampedX - left) <= SNAP;
  return {
    panels,
    w,
    stride,
    maxLeft,
    x: clampedX,
    left,
    right,
    aligned,
    index: iFloor,
  };
}

function enterY(panel: HTMLElement, direction: number) {
  syncPanelOverflow(panel);
  if (!needsVertical(panel)) return 0;
  return direction > 0
    ? 0
    : Math.max(0, panel.scrollHeight - panel.clientHeight);
}

function processTotal(panel: HTMLElement) {
  return Number(panel.dataset.processTotal || 0);
}

function processLit(panel: HTMLElement) {
  return Number(panel.dataset.processLit || 0);
}

function processLine(panel: HTMLElement) {
  return Number(panel.dataset.processLine || 0);
}

function setProcessLit(panel: HTMLElement, lit: number) {
  const total = processTotal(panel);
  if (total <= 0) return 0;
  const next = Math.max(0, Math.min(total, lit));
  if (String(next) !== panel.dataset.processLit) {
    panel.dataset.processLit = String(next);
    panel.dispatchEvent(
      new CustomEvent("processlit", { detail: { lit: next } }),
    );
  }
  return next;
}

function setProcessLine(panel: HTMLElement, value: number) {
  const next = Math.max(0, Math.min(1, value));
  const prev = processLine(panel);
  if (Math.abs(next - prev) < 0.0005) return prev;
  panel.dataset.processLine = String(next);
  panel.dispatchEvent(
    new CustomEvent("processline", { detail: { line: next } }),
  );
  return next;
}

function initProcessLit(panel: HTMLElement, direction: number) {
  if (panel.id !== "process" || processTotal(panel) <= 0) return;
  // Entering forward → all gray / line 0; coming back → all red / line full
  setProcessLit(panel, direction > 0 ? 0 : processTotal(panel));
  setProcessLine(panel, direction > 0 ? 0 : 1);
}

function processGateOpen(panel: HTMLElement) {
  if (panel.id !== "process" || processTotal(panel) <= 0) return true;
  return processLit(panel) >= processTotal(panel) && processLine(panel) >= 0.995;
}

export function HorizontalScroll({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rail = ref.current;
    if (!rail) return;

    let targetX = rail.scrollLeft;
    let targetY = 0;
    let activePanel: HTMLElement | null = null;
    let landedIndex = -1;
    let raf = 0;
    let processAcc = 0;
    let desktop = !isMobile();

    const stopRaf = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const setLock = (on: boolean) => {
      document.documentElement.classList.toggle("hscroll-lock", on);
      document.body.classList.toggle("hscroll-lock", on);
      rail.classList.toggle("hscroll--desktop", on);
    };

    const syncAll = () => {
      for (const p of panelList(rail)) syncPanelOverflow(p);
    };

    const onMq = () => {
      desktop = !isMobile();
      setLock(desktop);
      if (!desktop) {
        stopRaf();
        targetX = 0;
        rail.scrollLeft = 0;
        for (const p of panelList(rail)) {
          p.classList.remove("panel--fit");
          p.scrollTop = 0;
        }
        // Guarantee document scroll after leaving desktop lock
        document.documentElement.classList.remove("hscroll-lock");
        document.body.classList.remove("hscroll-lock");
        return;
      }
      syncAll();
      const m = metricsFromX(rail, rail.scrollLeft);
      targetX = m.left;
      rail.scrollLeft = m.left;
    };

    const mq = window.matchMedia(MOBILE_MQ);
    onMq();
    mq.addEventListener("change", onMq);

    const ro = new ResizeObserver(() => {
      if (!desktop) return;
      syncAll();
      const m = metricsFromX(rail, targetX);
      targetX = m.left;
      rail.scrollLeft = m.left;
    });
    ro.observe(rail);
    for (const p of panelList(rail)) ro.observe(p);

    const tick = () => {
      raf = 0;
      if (!desktop) return;

      const x = rail.scrollLeft;
      const dx = targetX - x;
      if (Math.abs(dx) > 0.4) {
        rail.scrollLeft = x + dx * LERP;
      } else if (Math.abs(dx) > 0) {
        rail.scrollLeft = targetX;
      }

      if (activePanel && needsVertical(activePanel)) {
        const y = activePanel.scrollTop;
        const dy = targetY - y;
        if (Math.abs(dy) > 0.4) {
          activePanel.scrollTop = y + dy * LERP;
        } else if (Math.abs(dy) > 0) {
          activePanel.scrollTop = targetY;
        }
      }

      const movingX = Math.abs(targetX - rail.scrollLeft) > 0.4;
      const movingY =
        !!activePanel &&
        needsVertical(activePanel) &&
        Math.abs(targetY - activePanel.scrollTop) > 0.4;

      if (movingX || movingY) {
        raf = requestAnimationFrame(tick);
      } else {
        rail.scrollLeft = targetX;
        if (activePanel) activePanel.scrollTop = targetY;

        const settled = metricsFromX(rail, targetX);
        if (settled.aligned) {
          targetX = settled.left;
          rail.scrollLeft = settled.left;
          if (settled.index !== landedIndex) {
            const panel = settled.panels[settled.index];
            if (panel) {
              activePanel = panel;
              targetY = panel.scrollTop;
              landedIndex = settled.index;
            }
          }
        }
      }
    };

    const kick = () => {
      if (!desktop) return;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const landIfNeeded = (index: number, direction: number) => {
      const panels = panelList(rail);
      const panel = panels[index];
      if (!panel) return;
      if (index !== landedIndex) {
        targetY = enterY(panel, direction);
        panel.scrollTop = targetY;
        activePanel = panel;
        landedIndex = index;
        processAcc = 0;
        initProcessLit(panel, direction);
      }
    };

    /** Consume wheel into process item lighting + underline. Returns true if handled. */
    const handleProcessLit = (panel: HTMLElement, delta: number) => {
      const total = processTotal(panel);
      if (panel.id !== "process" || total <= 0) return false;

      let lit = processLit(panel);
      const line = processLine(panel);

      if (delta > 0 && lit < total) {
        processAcc += delta;
        while (processAcc >= PROCESS_LIT_THRESH && lit < total) {
          processAcc -= PROCESS_LIT_THRESH;
          lit = setProcessLit(panel, lit + 1);
        }
        return true;
      }

      if (delta > 0 && lit >= total && line < 1) {
        setProcessLine(panel, line + delta / PROCESS_LINE_RANGE);
        return true;
      }

      const atTop =
        !needsVertical(panel) ||
        targetY <= EDGE ||
        panel.scrollTop <= EDGE;

      if (delta < 0 && atTop) {
        if (line > 0) {
          setProcessLine(panel, line + delta / PROCESS_LINE_RANGE);
          return true;
        }
        if (lit > 0) {
          processAcc += delta;
          while (processAcc <= -PROCESS_LIT_THRESH && lit > 0) {
            processAcc += PROCESS_LIT_THRESH;
            lit = setProcessLit(panel, lit - 1);
          }
          return true;
        }
      }

      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (!desktop || isMobile()) return;
      if (e.ctrlKey) return;

      const { dx, dy } = deltas(e);
      const horizontalGesture = Math.abs(dx) > Math.abs(dy);
      const delta = horizontalGesture ? dx : dy;
      if (delta === 0) return;

      if (e.cancelable) e.preventDefault();

      const m = metricsFromX(rail, targetX);
      if (!m.panels.length) return;

      if (!m.aligned || horizontalGesture) {
        if (delta > 0 && m.aligned && !horizontalGesture) {
          const panel = m.panels[m.index];
          if (panel && handleProcessLit(panel, delta)) return;
          if (panel && !processGateOpen(panel)) return;
        }

        if (delta > 0) {
          const dest = m.aligned
            ? Math.min(m.maxLeft, m.left + m.stride)
            : m.right;
          targetX = Math.min(targetX + delta, dest);
        } else {
          const dest = m.aligned ? Math.max(0, m.left - m.stride) : m.left;
          targetX = Math.max(targetX + delta, dest);
        }

        const after = metricsFromX(rail, targetX);
        if (after.aligned && Math.abs(targetX - after.left) <= SNAP) {
          targetX = after.left;
          landIfNeeded(after.index, delta);
        }
        kick();
        return;
      }

      targetX = m.left;
      const panel = m.panels[m.index];
      if (!panel) return;
      activePanel = panel;
      landedIndex = m.index;
      syncPanelOverflow(panel);

      if (handleProcessLit(panel, delta)) return;

      const maxY = overflowY(panel);
      if (maxY > OVERFLOW_MIN) {
        if (Math.abs(targetY - panel.scrollTop) < 1) {
          targetY = panel.scrollTop;
        }

        if (delta > 0 && targetY < maxY - EDGE) {
          targetY = Math.min(maxY, targetY + delta);
          kick();
          return;
        }
        if (delta < 0 && targetY > EDGE) {
          targetY = Math.max(0, targetY + delta);
          kick();
          return;
        }
      } else {
        targetY = 0;
        panel.scrollTop = 0;
      }

      if (delta < 0 && handleProcessLit(panel, delta)) return;

      if (delta > 0 && !processGateOpen(panel)) {
        handleProcessLit(panel, delta);
        return;
      }

      if (delta > 0) {
        const dest = Math.min(m.maxLeft, m.left + m.stride);
        targetX = Math.min(targetX + delta, dest);
      } else {
        const dest = Math.max(0, m.left - m.stride);
        targetX = Math.max(targetX + delta, dest);
      }

      const after = metricsFromX(rail, targetX);
      if (after.aligned && Math.abs(targetX - after.left) <= SNAP) {
        targetX = after.left;
        landIfNeeded(after.index, delta);
      }
      kick();
    };

    document.addEventListener("wheel", onWheel, {
      passive: false,
      capture: true,
    });

    const onGotoPanel = (e: Event) => {
      const id = (e as CustomEvent<{ id?: string }>).detail?.id;
      if (!id) return;

      const target = document.getElementById(id);
      if (!target) return;

      if (!desktop || isMobile()) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      const panels = panelList(rail);
      const index = panels.findIndex((p) => p.id === id);
      if (index < 0) return;

      const panel = panels[index]!;
      const direction = index >= landedIndex ? 1 : -1;
      targetX = panelOffset(index, rail);
      targetY = 0;
      panel.scrollTop = 0;
      activePanel = panel;
      landedIndex = index;
      processAcc = 0;
      initProcessLit(panel, direction);
      kick();
    };

    window.addEventListener("portfolio:goto-panel", onGotoPanel);

    return () => {
      stopRaf();
      ro.disconnect();
      mq.removeEventListener("change", onMq);
      document.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("portfolio:goto-panel", onGotoPanel);
      setLock(false);
    };
  }, []);

  return (
    <div ref={ref} className="hscroll" id="portfolio-hscroll">
      {children}
    </div>
  );
}
